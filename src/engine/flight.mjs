//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
//endregion
//region block: imports
var isView = ArrayBuffer.isView;
var imul_0 = Math.imul;
//endregion
//region block: pre-declaration
class Unit {
  toString() {
    return 'kotlin.Unit';
  }
}
class Exception extends Error {
  static new_kotlin_Exception_f32mds_k$() {
    var $this = createExternalThis(this, Error, [null]);
    setPropertiesToThrowableInstance($this);
    init_kotlin_Exception($this);
    return $this;
  }
  static new_kotlin_Exception_hsqbop_k$(message) {
    var $this = createExternalThis(this, Error, [message]);
    setPropertiesToThrowableInstance($this, message);
    init_kotlin_Exception($this);
    return $this;
  }
}
class RuntimeException extends Exception {
  static new_kotlin_RuntimeException_29f9zq_k$() {
    var $this = this.new_kotlin_Exception_f32mds_k$();
    init_kotlin_RuntimeException($this);
    return $this;
  }
  static new_kotlin_RuntimeException_xu1s8h_k$(message) {
    var $this = this.new_kotlin_Exception_hsqbop_k$(message);
    init_kotlin_RuntimeException($this);
    return $this;
  }
}
class IllegalArgumentException extends RuntimeException {
  static new_kotlin_IllegalArgumentException_pv5o3f_k$() {
    var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
    init_kotlin_IllegalArgumentException($this);
    return $this;
  }
  static new_kotlin_IllegalArgumentException_sfqr8_k$(message) {
    var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
    init_kotlin_IllegalArgumentException($this);
    return $this;
  }
}
class NoSuchElementException extends RuntimeException {
  static new_kotlin_NoSuchElementException_wy3d4q_k$() {
    var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
    init_kotlin_NoSuchElementException($this);
    return $this;
  }
  static new_kotlin_NoSuchElementException_eborbh_k$(message) {
    var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
    init_kotlin_NoSuchElementException($this);
    return $this;
  }
}
class Flight {
  constructor(day, practice) {
    this.course_1 = new Course(day, practice);
    this.heat_1 = new Heat(this.course_1);
    this.count = 12;
    this.empty = -9999;
    this.duration = this.course_1.duration_1;
    this.penalty = 450;
    this.perfect = 16;
    this.intro = 1950;
  }
  get_count_ipufhi_k$() {
    return this.count;
  }
  get_empty_iqwn50_k$() {
    return this.empty;
  }
  get_duration_6a6kpp_k$() {
    return this.duration;
  }
  get_penalty_a0w4m8_k$() {
    return this.penalty;
  }
  get_perfect_9ylwws_k$() {
    return this.perfect;
  }
  get_intro_it4jer_k$() {
    return this.intro;
  }
  indexAt(t) {
    return this.course_1.indexAt_geojjh_k$(t);
  }
  start(i) {
    return at(this, i).start_1;
  }
  center(i) {
    return at(this, i).center_1;
  }
  travel(i) {
    return at(this, i).travel_1;
  }
  end(i) {
    return at(this, i).end_1;
  }
  deadline(i) {
    return at(this, i).deadline_1;
  }
  width(i) {
    return at(this, i).window_1;
  }
  slope(i) {
    return at(this, i).slope_1;
  }
  direction(i) {
    return at(this, i).direction_1;
  }
  decoy(i) {
    return at(this, i).decoy_1;
  }
  veil(i) {
    return at(this, i).veil_1;
  }
  valid(i, offset) {
    return at(this, i).valid_e31k9o_k$(offset);
  }
  points(i, offset) {
    return at(this, i).points_5rslwr_k$(offset);
  }
  press(t) {
    return this.heat_1.press_ahakp7_k$(t);
  }
  offset(i) {
    return this.heat_1.tape_1[i];
  }
  score(through) {
    return this.course_1.runScore_m44crw_k$(this.heat_1.tape_1, through);
  }
}
class Wind {
  constructor(seed) {
    this.state_1 = ((seed % 65521 | 0) + 65521 | 0) % 65521 | 0;
  }
  next_letk3f_k$(limit) {
    this.state_1 = (imul_0(this.state_1, 25173) + 13849 | 0) % 65521 | 0;
    return this.state_1 % limit | 0;
  }
}
class Leg {
  constructor(start, travel, direction, decoy, veil, slope) {
    this.start_1 = start;
    this.travel_1 = travel;
    this.direction_1 = direction;
    this.decoy_1 = decoy;
    this.veil_1 = veil;
    this.slope_1 = slope;
    this.center_1 = this.start_1 + this.travel_1 | 0;
    this.window_1 = this.travel_1 / 5 | 0;
    this.deadline_1 = this.center_1 + (imul_0(this.travel_1, 46) / 100 | 0) | 0;
    this.end_1 = (this.center_1 + this.travel_1 | 0) + 370 | 0;
  }
  valid_e31k9o_k$(offset) {
    var tmp;
    if (offset === -9999) {
      tmp = true;
    } else {
      var containsLower = -this.travel_1 | 0;
      tmp = offset <= (this.deadline_1 - this.center_1 | 0) ? containsLower <= offset : false;
    }
    return tmp;
  }
  points_5rslwr_k$(offset) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!this.valid_e31k9o_k$(offset)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString(message));
    }
    if (offset === -9999)
      return 0;
    if (this.decoy_1)
      return -450;
    var distance = abs(offset);
    if (distance > this.window_1)
      return 0;
    if (distance <= 16)
      return 1000;
    var span = this.window_1 - 16 | 0;
    return 1000 - ((imul_0(700, distance - 16 | 0) + (span / 2 | 0) | 0) / span | 0) | 0;
  }
}
class Course {
  constructor(day, practice) {
    this.wind_1 = new Wind(day);
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.traps_1 = new Int32Array([2 + this.wind_1.next_letk3f_k$(2) | 0, 5 + this.wind_1.next_letk3f_k$(2) | 0, 8 + this.wind_1.next_letk3f_k$(3) | 0]);
    this.cursor_1 = 1950;
    this.direction_1 = this.wind_1.next_letk3f_k$(2) === 0 ? 1 : -1;
    this.steady_1 = 0;
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.base_1 = new Int32Array([1240, 1060, 1110, 960, 1020, 895, 955, 840, 920, 845, 890, 805]);
    var tmp_1 = this;
    var tmp_2 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_3 = Array(12);
    while (tmp_2 < 12) {
      var tmp_4 = tmp_2;
      if (tmp_4 > 0 && (this.steady_1 > 0 || !(this.wind_1.next_letk3f_k$(4) === 0))) {
        this.direction_1 = -this.direction_1 | 0;
        this.steady_1 = 0;
      } else {
        this.steady_1 = this.steady_1 + 1 | 0;
      }
      var pace = (this.base_1[tmp_4] + this.wind_1.next_letk3f_k$(101) | 0) - 50 | 0;
      var travel = practice ? imul_0(pace, 3) / 2 | 0 : pace;
      var slope = tmp_4 < 2 ? 0 : imul_0(this.wind_1.next_letk3f_k$(5) - 2 | 0, 6);
      // Inline function 'kotlin.also' call
      var this_0 = new Leg(this.cursor_1, travel, this.direction_1, contains(this.traps_1, tmp_4), tmp_4 >= 8 && !practice, slope);
      this.cursor_1 = this_0.end_1;
      tmp_3[tmp_4] = this_0;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.legs_1 = tmp_3;
    this.duration_1 = last(this.legs_1).end_1;
  }
  indexAt_geojjh_k$(t) {
    if (t < 1950)
      return -1;
    var inductionVariable = 0;
    var last = this.legs_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (t < this.legs_1[i].end_1)
          return i;
      }
       while (inductionVariable <= last);
    return 12;
  }
  runScore_m44crw_k$(tape, through) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(tape.length === 12 && (0 <= through ? through <= 12 : false))) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString(message));
    }
    var sum = 0;
    var inductionVariable = 0;
    if (inductionVariable < through)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sum = sum + this.legs_1[i].points_5rslwr_k$(tape[i]) | 0;
      }
       while (inductionVariable < through);
    // Inline function 'kotlin.math.max' call
    var b = sum;
    return Math.max(0, b);
  }
}
class Heat {
  constructor(course) {
    this.course_1 = course;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(12);
    while (tmp_0 < 12) {
      tmp_1[tmp_0] = -9999;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.tape_1 = tmp_1;
    this.previous_1 = -1;
  }
  press_ahakp7_k$(t) {
    if (t <= this.previous_1)
      return -1;
    var index = this.course_1.indexAt_geojjh_k$(t);
    if (!(0 <= index ? index <= (this.tape_1.length - 1 | 0) : false))
      return -1;
    var leg = this.course_1.legs_1[index];
    if (t > leg.deadline_1 || !(this.tape_1[index] === -9999))
      return -1;
    this.tape_1[index] = t - leg.center_1 | 0;
    this.previous_1 = t;
    return index;
  }
}
//endregion
function contains(_this__u8e3s4, element) {
  return indexOf(_this__u8e3s4, element) >= 0;
}
function last(_this__u8e3s4) {
  // Inline function 'kotlin.collections.isEmpty' call
  if (_this__u8e3s4.length === 0)
    throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Array is empty.');
  return _this__u8e3s4[get_lastIndex(_this__u8e3s4)];
}
function indexOf(_this__u8e3s4, element) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (element === _this__u8e3s4[index]) {
        return index;
      }
    }
     while (inductionVariable <= last);
  return -1;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function toString(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function createThis(ctor, box) {
  var self_0 = Object.create(ctor.prototype);
  boxApply(self_0, box);
  return self_0;
}
function boxApply(self_0, box) {
  if (box !== VOID) {
    Object.assign(self_0, box);
  }
}
function createExternalThis(ctor, superExternalCtor, parameters, box) {
  var tmp;
  if (box === VOID) {
    tmp = ctor;
  } else {
    var newCtor = class extends ctor {}
    Object.assign(newCtor.prototype, box);
    newCtor.constructor = ctor;
    tmp = newCtor;
  }
  var selfCtor = tmp;
  return Reflect.construct(superExternalCtor, parameters, selfCtor);
}
function isUndefined(value) {
  return value === VOID;
}
function setPropertiesToThrowableInstance(this_, message, cause) {
  this_.name = Object.getPrototypeOf(this_).constructor.name;
  if (message == null) {
    var tmp;
    if (isUndefined(message)) {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    } else {
      tmp = VOID;
    }
    this_.message = tmp;
  }
}
function jsGenerateInterfaceSymbol() {
  return generateInterfaceSymbolById();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  var prototype = ctor.prototype;
  if (!(interfaces == null)) {
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      Object.assign(prototype, i.prototype);
      prototype[i.Symbol] = true;
    }
  }
  if (kind === 'interface') {
    ctor.Symbol = Symbol();
  }
}
function generateInterfaceSymbolById() {
  return '#__interface_' + generateInterfaceId();
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function init_kotlin_IllegalArgumentException(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
}
function init_kotlin_RuntimeException(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_2);
}
function init_kotlin_Exception(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_1);
}
function init_kotlin_NoSuchElementException(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
}
function abs(n) {
  return n < 0 ? -n | 0 : n;
}
function at($this, i) {
  return $this.course_1.legs_1[i];
}
//region block: post-declaration
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(Exception, 'Exception', Exception.new_kotlin_Exception_f32mds_k$);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException.new_kotlin_RuntimeException_29f9zq_k$);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException.new_kotlin_IllegalArgumentException_pv5o3f_k$);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$);
initMetadataForClass(Flight, 'Flight');
initMetadataForClass(Wind, 'Wind');
initMetadataForClass(Leg, 'Leg');
initMetadataForClass(Course, 'Course');
initMetadataForClass(Heat, 'Heat');
//endregion
//region block: init
Unit_instance = new Unit();
//endregion
//region block: exports
export {
  Flight as Flight,
};
//endregion
