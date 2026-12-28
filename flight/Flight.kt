import kotlin.math.abs
import kotlin.math.max

// One set of rules for the live booth, the audience screen and the JVM oracle.
// All public times are integer milliseconds from the start gesture. The clock
// lives with the host, which also owns visibility, focus, and suspended frames.
const val LEG_COUNT = 12
const val PASS = -9999
const val PENALTY = 450
const val LEAD_IN = 1950
const val PERFECT = 16

/**
 * Each venue day gets the same course on every station. Only the organizer's
 * local date determines the seed. Small products stay exact on every target.
 */
private class Wind(seed: Int) {
    private var state = (seed % 65521 + 65521) % 65521

    fun next(limit: Int): Int {
        state = (state * 25173 + 13849) % 65521
        return state % limit
    }
}

class Leg(
    val start: Int,
    val travel: Int,
    val direction: Int,
    val decoy: Boolean,
    val veil: Boolean,
    val slope: Int,
) {
    val center = start + travel
    val window = travel / 5
    val deadline = center + travel * 46 / 100
    val end = center + travel + 370

    fun valid(offset: Int) = offset == PASS || offset in -travel..(deadline - center)

    // The duel compares this gate alone. An X skipped by just one pilot
    // earns that pilot the flag. Two perfect hits are a draw even at
    // different offsets. No tap order or cumulative score breaks a tie.
    fun flag(a: Int, l: Int) = points(a).compareTo(points(l))

    // 1000 in the 33-ms bullseye. Outside it, fall continuously to 300 at
    // the painted edge of the gate. The final penalty is never erased by timing.
    fun points(offset: Int): Int {
        require(valid(offset))
        if (offset == PASS) return 0
        if (decoy) return -PENALTY
        val distance = abs(offset)
        if (distance > window) return 0
        if (distance <= PERFECT) return 1000
        val span = window - PERFECT
        return 1000 - (700 * (distance - PERFECT) + span / 2) / span
    }
}

class Course(day: Int, practice: Boolean) {
    private val wind = Wind(day)
    private val traps = intArrayOf(2 + wind.next(2), 5 + wind.next(2), 8 + wind.next(3))
    private var cursor = LEAD_IN
    private var direction = if (wind.next(2) == 0) 1 else -1
    private var steady = 0
    private val base = intArrayOf(1240, 1060, 1110, 960, 1020, 895, 955, 840, 920, 845, 890, 805)
    val legs = Array(LEG_COUNT) { index ->
        if (index > 0 && (steady > 0 || wind.next(4) != 0)) {
            direction = -direction
            steady = 0
        } else {
            steady++
        }
        val pace = base[index] + wind.next(101) - 50
        val travel = if (practice) pace * 3 / 2 else pace
        val slope = if (index < 2) 0 else (wind.next(5) - 2) * 6
        Leg(cursor, travel, direction, index in traps, index >= 8 && !practice, slope)
            .also { cursor = it.end }
    }
    val duration = legs.last().end

    fun indexAt(t: Int): Int {
        if (t < LEAD_IN) return -1
        for (i in legs.indices) if (t < legs[i].end) return i
        return LEG_COUNT
    }

    fun runScore(tape: IntArray, through: Int = LEG_COUNT): Int {
        require(tape.size == LEG_COUNT && through in 0..LEG_COUNT)
        var sum = 0
        for (i in 0 until through) sum += legs[i].points(tape[i])
        return max(0, sum)
    }
}

/** First edge wins. Repeats, stale presses, and taps in a flyout cannot score. */
class Heat(val course: Course) {
    val tape = IntArray(LEG_COUNT) { PASS }
    private var previous = -1

    fun press(t: Int): Int {
        if (t <= previous) return -1
        val index = course.indexAt(t)
        if (index !in tape.indices) return -1
        val leg = course.legs[index]
        if (t > leg.deadline || tape[index] != PASS) return -1
        tape[index] = t - leg.center
        previous = t
        return index
    }
}
