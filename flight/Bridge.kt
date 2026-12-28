@file:OptIn(kotlin.js.ExperimentalJsExport::class)

import kotlin.js.JsExport

// The UI calls the compiled Kotlin directly. No JavaScript approximation of
// the course, hit test, order of presses, date seed or total is needed.
@JsExport
class Flight(day: Int, practice: Boolean) {
    private val course = Course(day, practice)
    private val heat = Heat(course)
    private fun at(i: Int) = course.legs[i]
    val count = LEG_COUNT
    val empty = PASS
    val duration = course.duration
    val penalty = PENALTY
    val perfect = PERFECT
    val intro = LEAD_IN
    fun indexAt(t: Int) = course.indexAt(t)
    fun start(i: Int) = at(i).start
    fun center(i: Int) = at(i).center
    fun travel(i: Int) = at(i).travel
    fun end(i: Int) = at(i).end
    fun deadline(i: Int) = at(i).deadline
    fun width(i: Int) = at(i).window
    fun slope(i: Int) = at(i).slope
    fun direction(i: Int) = at(i).direction
    fun decoy(i: Int) = at(i).decoy
    fun veil(i: Int) = at(i).veil
    fun valid(i: Int, offset: Int) = at(i).valid(offset)
    fun points(i: Int, offset: Int) = at(i).points(offset)
    fun flag(i: Int, a: Int, l: Int) = at(i).flag(a, l)
    fun press(t: Int) = heat.press(t)
    fun offset(i: Int) = heat.tape[i]
    fun score(through: Int) = course.runScore(heat.tape, through)
}
