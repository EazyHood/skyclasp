import kotlin.math.abs
import java.io.File

/** Build portable test vectors starting from input timestamps, not final scores. */
fun main(args: Array<String>) {
    val fixtures = File(args.single())
    var slowest = 0
    var fastest = Int.MAX_VALUE
    var contacts = 0
    fixtures.bufferedWriter().use { writer ->
        for (seed in 0 until 12000) {
            val practice = seed % 7 == 0
            val day = 20261226 + seed
            val course = Course(day, practice)
            val heat = Heat(course)
            val perfect = Heat(course)
            val spam = Heat(course)
            val empty = Heat(course)
            val incoming = ArrayList<Int>()
            val legs = course.legs
            check(legs.count { it.decoy } == 3)
            check(legs.count { it.veil } == if (practice) 0 else 4)
            check(legs.none { it.veil && practice })
            check(course.indexAt(-1) == -1 && course.indexAt(LEAD_IN - 1) == -1)
            check(course.indexAt(course.duration) == LEG_COUNT)
            check(heat.press(LEAD_IN - 1) == -1 && heat.press(course.duration) == -1)
            for ((i, leg) in legs.withIndex()) {
                check(leg.start == if (i == 0) LEAD_IN else legs[i - 1].end)
                check(course.indexAt(leg.start) == i && course.indexAt(leg.end - 1) == i)
                check(leg.points(PASS) == 0 && !leg.valid(leg.travel))
                if (!leg.decoy) {
                    check(perfect.press(leg.center) == i)
                    check(leg.points(0) == 1000 && leg.points(16) == 1000)
                    check(leg.points(-leg.window) == 300 && leg.points(leg.window) == 300)
                    check(leg.points(-leg.window - 1) == 0 && leg.points(leg.window + 1) == 0)
                    for (d in 1..leg.window) {
                        check(leg.points(-d) == leg.points(d))
                        check(leg.points(d - 1) >= leg.points(d))
                    }
                } else {
                    check(leg.points(0) == -PENALTY && leg.points(-leg.travel) == -PENALTY)
                }
                check(spam.press(leg.start) == i)
                check(spam.press(leg.center) == -1)
                val dt = ((day * (i + 1) % 739 + i * 159) % 601) - 300
                if (abs(dt) > 12 || i > 9) {
                    incoming.add(leg.center + dt)
                    val applied = heat.press(leg.center + dt)
                    check(applied == i)
                    contacts++
                    check(heat.press(leg.center + dt) == -1)
                }
                check(heat.press(leg.deadline + 1) == -1)
            }
            for ((i, leg) in legs.withIndex()) {
                val a = heat.tape[i]
                val l = perfect.tape[i]
                val result = leg.flag(a, l)
                check(result in -1..0 && result == -leg.flag(l, a))
                check(leg.flag(a, a) == 0 && leg.flag(-PERFECT, PERFECT) == 0)
                check(leg.flag(0, PASS) == if (leg.decoy) -1 else 1)
                check(leg.flag(PASS, leg.window + 1) == if (leg.decoy) 1 else 0)
            }
            val score = course.runScore(heat.tape)
            check(course.runScore(perfect.tape) == 9000)
            check(course.runScore(spam.tape) == 0)
            check(course.runScore(empty.tape) == 0 && empty.tape.all { it == PASS })
            check(score in 0..9000)
            if (!practice) {
                slowest = maxOf(slowest, course.duration)
                fastest = minOf(fastest, course.duration)
            }
            if (seed < 512) {
                val plan = legs.joinToString(",") { l ->
                    "[${l.start},${l.center},${l.direction},${l.slope},${l.decoy},${l.veil}]"
                }
                writer.appendLine("[$day,$practice,[$plan],$incoming,${heat.tape.contentToString()},$score]")
            }
        }
    }
    println("JVM: 12000 courses, 48000 runs, $contacts sampled presses, ranked duration $fastest..$slowest ms. 512 vectors.")
}
