var Nm=Object.defineProperty;var ye=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Zu=(i,t)=>{for(var e in t)Nm(i,e,{get:t[e],enumerable:!0})};function Um(i,t){return Om(i,t)>=0}function Fm(i){if(i.length===0)throw Pr.new_kotlin_NoSuchElementException_eborbh_k$("Array is empty.");return i[Bm(i)]}function Om(i,t){var e=0,n=i.length-1|0;if(e<=n)do{var s=e;if(e=e+1|0,t===i[s])return s}while(e<=n);return-1}function Bm(i){return i.length-1|0}function km(){return Oc===vi&&new Ja,Oc}function _i(){return ee(),dd}function Za(){return ee(),fd}function ju(){return ee(),pd}function zm(){return ee(),md}function ei(){return ee(),gd}function Qu(){return ee(),xd}function ro(i,t){if(ee(),ti(i,t))return 0;var e=bn(i),n=bn(t);return e&&!n?-1:!e&&n?1:bn(Dr(i,t))?-1:1}function td(i){return ee(),i.low_1}function Ps(i){return ee(),i.high_1*4294967296+Gm(i)}function Bc(i,t){if(ee(),ss(i))return"0";if(bn(i))if(ti(i,ei())){var e=Ir(t),n=is(i,e),s=td(Dr(Ui(n,e),i)),r=Bc(n,t);return r+s.toString(t)}else return"-"+Bc(Je(i),t);for(var a=t===2?31:t<=10?9:t<=21?7:t<=35?6:5,o=Ur(Math.pow(t,a)),l=i,c="";;){var h=is(l,o),u=td(Dr(l,Ui(h,o))),d=u.toString(t);if(l=h,ss(l))return d+c;for(;d.length<a;)d="0"+d;c=d+c}}function ti(i,t){return ee(),i.high_1===t.high_1&&i.low_1===t.low_1}function Ir(i){return ee(),new De(i,i<0?-1:0)}function bn(i){return ee(),i.high_1<0}function Dr(i,t){return ee(),so(i,Je(t))}function Gm(i){return ee(),i.low_1>=0?i.low_1:4294967296+i.low_1}function ss(i){return ee(),i.high_1===0&&i.low_1===0}function Ui(i,t){if(ee(),ss(i))return _i();if(ss(t))return _i();if(ti(i,ei()))return ed(t)?ei():_i();if(ti(t,ei()))return ed(i)?ei():_i();if(bn(i)){var e;return bn(t)?e=Ui(Je(i),Je(t)):e=Je(Ui(Je(i),t)),e}else if(bn(t))return Je(Ui(i,Je(t)));if(nd(i,Qu())&&nd(t,Qu()))return Ur(Ps(i)*Ps(t));var n=i.high_1>>>16|0,s=i.high_1&65535,r=i.low_1>>>16|0,a=i.low_1&65535,o=t.high_1>>>16|0,l=t.high_1&65535,c=t.low_1>>>16|0,h=t.low_1&65535,u=0,d=0,f=0,p=0;return p=p+$e(a,h)|0,f=f+(p>>>16|0)|0,p=p&65535,f=f+$e(r,h)|0,d=d+(f>>>16|0)|0,f=f&65535,f=f+$e(a,c)|0,d=d+(f>>>16|0)|0,f=f&65535,d=d+$e(s,h)|0,u=u+(d>>>16|0)|0,d=d&65535,d=d+$e(r,c)|0,u=u+(d>>>16|0)|0,d=d&65535,d=d+$e(a,l)|0,u=u+(d>>>16|0)|0,d=d&65535,u=u+((($e(n,h)+$e(s,c)|0)+$e(r,l)|0)+$e(a,o)|0)|0,u=u&65535,new De(f<<16|p,u<<16|d)}function Je(i){return ee(),so(Hm(i),new De(1,0))}function Ur(i){if(ee(),s0(i))return _i();if(i<=-9223372036854776e3)return ei();if(i+1>=9223372036854776e3)return zm();if(i<0)return Je(Ur(-i));var t=4294967296,e=i%t|0,n=i/t|0;return new De(e,n)}function so(i,t){ee();var e=i.high_1>>>16|0,n=i.high_1&65535,s=i.low_1>>>16|0,r=i.low_1&65535,a=t.high_1>>>16|0,o=t.high_1&65535,l=t.low_1>>>16|0,c=t.low_1&65535,h=0,u=0,d=0,f=0;return f=f+(r+c|0)|0,d=d+(f>>>16|0)|0,f=f&65535,d=d+(s+l|0)|0,u=u+(d>>>16|0)|0,d=d&65535,u=u+(n+o|0)|0,h=h+(u>>>16|0)|0,u=u&65535,h=h+(e+a|0)|0,h=h&65535,new De(d<<16|f,h<<16|u)}function ed(i){return ee(),(i.low_1&1)===1}function nd(i,t){return ee(),ro(i,t)<0}function Hm(i){return ee(),new De(~i.low_1,~i.high_1)}function is(i,t){if(ee(),ss(t))throw Cs.new_kotlin_Exception_hsqbop_k$("division by zero");if(ss(i))return _i();if(ti(i,ei())){if(ti(t,Za())||ti(t,ju()))return ei();if(ti(t,ei()))return Za();var e=Wm(i,1),n=Xm(is(e,t),1);if(ti(n,_i()))return bn(t)?Za():ju();var s=Dr(i,Ui(t,n));return so(n,is(s,t))}else if(ti(t,ei()))return _i();if(bn(i)){var r;return bn(t)?r=is(Je(i),Je(t)):r=Je(is(Je(i),t)),r}else if(bn(t))return Je(is(i,Je(t)));for(var a=_i(),o=i;Ym(o,t);){for(var l=Ps(o)/Ps(t),c=Math.max(1,Math.floor(l)),h=Math.ceil(Math.log(c)/Math.LN2),u=h<=48?1:Math.pow(2,h-48),d=Ur(c),f=Ui(d,t);bn(f)||qm(f,o);)c=c-u,d=Ur(c),f=Ui(d,t);ss(d)&&(d=Za()),a=so(a,d),o=Dr(o,f)}return a}function Wm(i,t){ee();var e=t&63;return e===0?i:e<32?new De(i.low_1>>>e|0|i.high_1<<(32-e|0),i.high_1>>e):new De(i.high_1>>(e-32|0),i.high_1>=0?0:-1)}function Xm(i,t){ee();var e=t&63;return e===0?i:e<32?new De(i.low_1<<e,i.high_1<<e|(i.low_1>>>(32-e|0)|0)):new De(0,i.low_1<<(e-32|0))}function qm(i,t){return ee(),ro(i,t)>0}function Ym(i,t){return ee(),ro(i,t)>=0}function Zm(i){return ee(),Md(i)&&i.$type$==="LongArray"}function $m(i){return ee(),i!=null?Zm(i):!1}function ee(){if(!id){id=!0,dd=Ir(0),fd=Ir(1),pd=Ir(-1),md=new De(-1,2147483647),gd=new De(0,-2147483648),xd=Ir(16777216);var i=Array;Vm=new Qa(i,"LongArray",$m)}}function Jm(i,t){var e;switch(typeof i){case"number":var n;typeof t=="number"?n=sd(i,t):t instanceof De?n=sd(i,Ps(t)):n=rd(i,t),e=n;break;case"string":case"boolean":case"bigint":e=rd(i,t);break;default:e=Km(i,t);break}return e}function sd(i,t){var e;if(i<t)e=-1;else if(i>t)e=1;else if(i===t){var n;if(i!==0)n=0;else{var s=1/i,r;s===1/t?r=0:s<0?r=-1:r=1,n=r}e=n}else i!==i?e=t!==t?0:1:e=-1;return e}function rd(i,t){return i<t?-1:i>t?1:0}function Km(i,t){return i.compareTo_hpufkf_k$(t)}function _d(i){var t;return i==null?t="null":i0(i)?t="[...]":typeof i.toString!="function"?t=jm(i):t=i.toString(),t}function jm(i){return Object.prototype.toString.call(i)}function Fr(i,t){Error.captureStackTrace!=null?Error.captureStackTrace(i,t):i.stack=new Error().stack}function ad(i,t,e,n){var s;if(n===vi)s=i;else{var r=class extends i{};Object.assign(r.prototype,n),r.constructor=i,s=r}var a=s;return Reflect.construct(t,e,a)}function Qm(i){return i===vi}function od(i,t,e){if(i.name=Object.getPrototypeOf(i).constructor.name,t==null){var n;if(Qm(t)){var s=e==null?null:e.toString();n=s??vi}else n=vi;i.message=n}}function t0(){throw Lr.new_kotlin_ClassCastException_zhuhe1_k$()}function e0(i,t,e,n,s,r){var a=vi;return{kind:i,simpleName:t,associatedObjectKey:n,associatedObjects:s,suspendArity:r,$kClass$:a,defaultConstructor:e}}function rn(i,t,e,n,s,r,a,o){var l="class";vd(l,i,t,e,n,s,r,a,o)}function vd(i,t,e,n,s,r,a,o,l){s!=null&&(t.prototype=Object.create(s.prototype),t.prototype.constructor=t);var c=e0(i,e,n,o,l,a);t.$metadata$=c;var h=t.prototype;if(r!=null)for(var u=0,d=r.length;u<d;){var f=r[u];u=u+1|0,Object.assign(h,f.prototype),h[f.Symbol]=!0}i==="interface"&&(t.Symbol=Symbol())}function yd(i,t,e,n,s,r,a,o){var l="object";vd(l,i,t,e,n,s,r,a,o)}function n0(i,t,e,n){yd(i,"Companion",vi,t,e,n,vi,vi)}function i0(i){return Md(i)||Dm(i)}function Md(i){return Array.isArray(i)}function s0(i){return i!==i}function ld(i){Fr(i,i.$throwableCtor_3)}function cd(i){Fr(i,i.$throwableCtor_2)}function hd(i){Fr(i,i.$throwableCtor_1)}function ud(i){Fr(i,i.$throwableCtor_3)}function a0(i){Fr(i,i.$throwableCtor_3)}function o0(i){return i<0?-i|0:i}function dn(i,t){return i.course_1.legs_1[t]}var $e,Dm,$a,Ja,De,Ka,Cs,rs,Is,Pr,Lr,ja,Qa,Nr,to,eo,no,io,Oc,dd,fd,pd,md,gd,xd,Vm,id,vi,r0,Sd=ye(()=>{typeof Math.imul>"u"&&(Math.imul=function(t,e){return(t&4294901760)*(e&65535)+(t&65535)*(e|0)|0});typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(i){return i!=null&&i.__proto__!=null&&i.__proto__.__proto__===Int8Array.prototype.__proto__});$e=Math.imul,Dm=ArrayBuffer.isView,$a=class{},Ja=class{constructor(){Oc=this,this.MIN_VALUE_1=new De(0,-2147483648),this.MAX_VALUE_1=new De(-1,2147483647),this.SIZE_BYTES_1=8,this.SIZE_BITS_1=64}},De=class i extends $a{constructor(t,e){km(),super(),this.low_1=t,this.high_1=e}compareTo_kvbqny_k$(t){return ro(this,t)}compareTo_hpufkf_k$(t){return this.compareTo_kvbqny_k$(t instanceof i?t:t0())}toString(){return Bc(this,10)}valueOf(){return Ps(this)}},Ka=class{toString(){return"kotlin.Unit"}},Cs=class extends Error{static new_kotlin_Exception_f32mds_k$(){var t=ad(this,Error,[null]);return od(t),hd(t),t}static new_kotlin_Exception_hsqbop_k$(t){var e=ad(this,Error,[t]);return od(e,t),hd(e),e}},rs=class extends Cs{static new_kotlin_RuntimeException_29f9zq_k$(){var t=this.new_kotlin_Exception_f32mds_k$();return cd(t),t}static new_kotlin_RuntimeException_xu1s8h_k$(t){var e=this.new_kotlin_Exception_hsqbop_k$(t);return cd(e),e}},Is=class extends rs{static new_kotlin_IllegalArgumentException_pv5o3f_k$(){var t=this.new_kotlin_RuntimeException_29f9zq_k$();return ld(t),t}static new_kotlin_IllegalArgumentException_sfqr8_k$(t){var e=this.new_kotlin_RuntimeException_xu1s8h_k$(t);return ld(e),e}},Pr=class extends rs{static new_kotlin_NoSuchElementException_wy3d4q_k$(){var t=this.new_kotlin_RuntimeException_29f9zq_k$();return ud(t),t}static new_kotlin_NoSuchElementException_eborbh_k$(t){var e=this.new_kotlin_RuntimeException_xu1s8h_k$(t);return ud(e),e}},Lr=class extends rs{static new_kotlin_ClassCastException_zhuhe1_k$(){var t=this.new_kotlin_RuntimeException_29f9zq_k$();return a0(t),t}},ja=class{toString(){return"class "+this.get_simpleName_r6f8py_k$()}},Qa=class extends ja{constructor(t,e,n){super(),this.jClass_1=t,this.givenSimpleName_1=e,this.isInstanceFunction_1=n}get_simpleName_r6f8py_k$(){return this.givenSimpleName_1}},Nr=class{constructor(t,e){this.course_1=new no(t,e),this.heat_1=new io(this.course_1),this.count=12,this.empty=-9999,this.duration=this.course_1.duration_1,this.penalty=450,this.perfect=16,this.intro=1950}get_count_ipufhi_k$(){return this.count}get_empty_iqwn50_k$(){return this.empty}get_duration_6a6kpp_k$(){return this.duration}get_penalty_a0w4m8_k$(){return this.penalty}get_perfect_9ylwws_k$(){return this.perfect}get_intro_it4jer_k$(){return this.intro}indexAt(t){return this.course_1.indexAt_geojjh_k$(t)}start(t){return dn(this,t).start_1}center(t){return dn(this,t).center_1}travel(t){return dn(this,t).travel_1}end(t){return dn(this,t).end_1}deadline(t){return dn(this,t).deadline_1}width(t){return dn(this,t).window_1}slope(t){return dn(this,t).slope_1}direction(t){return dn(this,t).direction_1}decoy(t){return dn(this,t).decoy_1}veil(t){return dn(this,t).veil_1}valid(t,e){return dn(this,t).valid_e31k9o_k$(e)}points(t,e){return dn(this,t).points_5rslwr_k$(e)}flag(t,e,n){return dn(this,t).flag_jz1od0_k$(e,n)}press(t){return this.heat_1.press_ahakp7_k$(t)}offset(t){return this.heat_1.tape_1[t]}score(t){return this.course_1.runScore_m44crw_k$(this.heat_1.tape_1,t)}},to=class{constructor(t){this.state_1=((t%65521|0)+65521|0)%65521|0}next_letk3f_k$(t){return this.state_1=($e(this.state_1,25173)+13849|0)%65521|0,this.state_1%t|0}},eo=class{constructor(t,e,n,s,r,a){this.start_1=t,this.travel_1=e,this.direction_1=n,this.decoy_1=s,this.veil_1=r,this.slope_1=a,this.center_1=this.start_1+this.travel_1|0,this.window_1=this.travel_1/5|0,this.deadline_1=this.center_1+($e(this.travel_1,46)/100|0)|0,this.end_1=(this.center_1+this.travel_1|0)+370|0}valid_e31k9o_k$(t){var e;if(t===-9999)e=!0;else{var n=-this.travel_1|0;e=t<=(this.deadline_1-this.center_1|0)?n<=t:!1}return e}flag_jz1od0_k$(t,e){return Jm(this.points_5rslwr_k$(t),this.points_5rslwr_k$(e))}points_5rslwr_k$(t){if(!this.valid_e31k9o_k$(t)){var e="Failed requirement.";throw Is.new_kotlin_IllegalArgumentException_sfqr8_k$(_d(e))}if(t===-9999)return 0;if(this.decoy_1)return-450;var n=o0(t);if(n>this.window_1)return 0;if(n<=16)return 1e3;var s=this.window_1-16|0;return 1e3-(($e(700,n-16|0)+(s/2|0)|0)/s|0)|0}},no=class{constructor(t,e){this.wind_1=new to(t);var n=this;n.traps_1=new Int32Array([2+this.wind_1.next_letk3f_k$(2)|0,5+this.wind_1.next_letk3f_k$(2)|0,8+this.wind_1.next_letk3f_k$(3)|0]),this.cursor_1=1950,this.direction_1=this.wind_1.next_letk3f_k$(2)===0?1:-1,this.steady_1=0;var s=this;s.base_1=new Int32Array([1240,1060,1110,960,1020,895,955,840,920,845,890,805]);for(var r=this,a=0,o=Array(12);a<12;){var l=a;l>0&&(this.steady_1>0||this.wind_1.next_letk3f_k$(4)!==0)?(this.direction_1=-this.direction_1|0,this.steady_1=0):this.steady_1=this.steady_1+1|0;var c=(this.base_1[l]+this.wind_1.next_letk3f_k$(101)|0)-50|0,h=e?$e(c,3)/2|0:c,u=l<2?0:$e(this.wind_1.next_letk3f_k$(5)-2|0,6),d=new eo(this.cursor_1,h,this.direction_1,Um(this.traps_1,l),l>=8&&!e,u);this.cursor_1=d.end_1,o[l]=d,a=a+1|0}r.legs_1=o,this.duration_1=Fm(this.legs_1).end_1}indexAt_geojjh_k$(t){if(t<1950)return-1;var e=0,n=this.legs_1.length-1|0;if(e<=n)do{var s=e;if(e=e+1|0,t<this.legs_1[s].end_1)return s}while(e<=n);return 12}runScore_m44crw_k$(t,e){if(!(t.length===12&&(0<=e&&e<=12))){var n="Failed requirement.";throw Is.new_kotlin_IllegalArgumentException_sfqr8_k$(_d(n))}var s=0,r=0;if(r<e)do{var a=r;r=r+1|0,s=s+this.legs_1[a].points_5rslwr_k$(t[a])|0}while(r<e);var o=s;return Math.max(0,o)}},io=class{constructor(t){this.course_1=t;for(var e=this,n=0,s=new Int32Array(12);n<12;)s[n]=-9999,n=n+1|0;e.tape_1=s,this.previous_1=-1}press_ahakp7_k$(t){if(t<=this.previous_1)return-1;var e=this.course_1.indexAt_geojjh_k$(t);if(!(0<=e&&e<=(this.tape_1.length-1|0)))return-1;var n=this.course_1.legs_1[e];return t>n.deadline_1||this.tape_1[e]!==-9999?-1:(this.tape_1[e]=t-n.center_1|0,this.previous_1=t,e)}};rn($a,"Number");n0(Ja);rn(De,"Long");yd(Ka,"Unit");rn(Cs,"Exception",Cs.new_kotlin_Exception_f32mds_k$);rn(rs,"RuntimeException",rs.new_kotlin_RuntimeException_29f9zq_k$);rn(Is,"IllegalArgumentException",Is.new_kotlin_IllegalArgumentException_pv5o3f_k$);rn(Pr,"NoSuchElementException",Pr.new_kotlin_NoSuchElementException_wy3d4q_k$);rn(Lr,"ClassCastException",Lr.new_kotlin_ClassCastException_zhuhe1_k$);rn(ja,"KClassImpl");rn(Qa,"PrimitiveKClassImpl");rn(Nr,"Flight");rn(to,"Wind");rn(eo,"Leg");rn(no,"Course");rn(io,"Heat");r0=new Ka});function an(i,t){let e=t*13%ao.length,n=(i-1+e)%ao.length;return ao[n]+" "+Ue(Math.floor((i-1)/ao.length)+1)}function on(i=ni(),t=!1){let e=new Nr(i,t),n=l0(e.count).map(s=>({i:s,start:e.start(s),end:e.end(s),mid:e.center(s),open:e.deadline(s),speed:e.travel(s),w:e.width(s),dir:e.direction(s),veil:e.veil(s),slope:e.slope(s),trap:e.decoy(s)}));return{f:e,day:i,legs:n,practice:t,duration:e.duration}}function c0(i=on(20000101)){let{f:t,legs:e}=i,n=e.find(s=>!s.trap);return Object.freeze({penalty:t.penalty,perfect:t.perfect,max:t.points(n.i,0),edge:t.points(n.i,n.w)})}function On(i,t){if(!Array.isArray(t)||t.length!==i.legs.length)return null;let e=on(i.day,i.practice);for(let n=0;n<t.length;n++){let s=t[n];if(!Number.isInteger(s)||Math.abs(s)>1e4||!e.f.valid(n,s)||s!==e.f.empty&&e.f.press(e.legs[n].mid+s)!==n)return null}return e}function yi(i){return i.legs.map(t=>i.f.offset(t.i))}function wd(i,t,e=i.f.offset(t.i)){let n=i.f;return t.trap?e===n.empty?"safe":"trap":e===n.empty?"pass":Math.abs(e)>t.w?e<0?"early":"late":Math.abs(e)<=n.perfect?"clean":Math.abs(e)<=t.w*.43?"great":"catch"}function Bn(i,t){let{f:e,legs:n}=i,s=e.indexAt(Math.floor(t));if(s<0)return{phase:"intro",t,i:s,score:0};if(s>=n.length)return{phase:"finish",t,i:s,score:e.score(n.length)};let r=n[s],a=t-r.mid,o=e.offset(s),l=o!==e.empty,c=l?r.mid+o:r.open+1,h=t>=c,u=a/r.speed;return{phase:"run",t,i:s,l:r,dt:a,offset:o,p:u,pressed:l,known:h,decision:c,age:t-c,score:e.score(h?s+1:s),result:h?wd(i,r,o):null,points:h?e.points(s,o):0,hidden:r.veil&&!h?Te((a/r.speed+.43)/.12)*(1-Te((a/r.speed-.065)/.07)):0}}function Or(i,t){return!t||i?.phase!=="run"?null:i.score-t.f.score(i.i+(i.known?1:0))}function fn(i,t=null){let{f:e,legs:n}=i,s=n.map(d=>({i:d.i,trap:d.trap,veil:d.veil,offset:e.offset(d.i),tap:e.offset(d.i)!==e.empty,res:wd(i,d),pts:e.points(d.i,e.offset(d.i)),total:e.score(d.i+1),rival:t?.f.offset(d.i)??null,target:t?.f.points(d.i,t.f.offset(d.i))??null,gap:t?t.f.score(d.i+1)-e.score(d.i+1):0})),r=s.filter(d=>d.tap&&!d.trap).map(d=>d.offset).sort((d,f)=>d-f),a=r.length,o=a?Math.round((r[a-1>>1]+r[a>>1])/2):null,l=s.filter(d=>!d.trap||d.res==="trap"),c=d=>(d.target??(d.trap?0:1e3))-d.pts,h=l[0];for(let d of l)c(d)>c(h)&&(h=d);let u=null;if(t){for(let d=0;d<s.length;d++){let f=d?s[d-1].gap:0,p=s[d].gap;(f>=0&&p<0||f<=0&&p>0)&&(u=d)}s.at(-1).gap===0&&(u=null)}return{rows:s,bias:o,score:e.score(n.length),hits:s.filter(d=>d.pts>0).length,avoids:s.filter(d=>d.res==="safe").length,centers:s.filter(d=>d.pts===1e3).length,presses:s.filter(d=>d.tap).length,swingRow:h,swingLoss:Math.max(0,c(h)),overtook:u}}function Ls(i,t){let e=kc(t);if(!i||i.day!==t||!bd(i.seq)||!Array.isArray(i.rows))return e;let n=new Set,s=on(t);function r(a,o){let l=[];for(let c of a.slice(0,o)){if(!bd(c?.id)||c.id<1||c.id>i.seq||n.has(c.id))continue;let h=On(s,c.tape);if(!h)continue;let u=fn(h);u.presses&&(n.add(c.id),l.push({id:c.id,tape:yi(h),score:u.score,clean:u.centers}))}return l}return e.rows=r(i.rows,as),e.rows.length===as&&Array.isArray(i.history)&&(e.history=r(i.history,as*8)),e.seq=i.seq,Td(e)}function Ad(i,t,e,n){if(!Number.isInteger(n)||n<0||n>as||e!==i.seq)return!1;let s=fn(t);if(!s.presses||i.rows.length!==Math.min(i.seq,as))return!1;let r=yi(t);if(n>0){let a=i.rows[n-1];return a?.id===e&&a.tape.every((o,l)=>r[l]===o)}return i.rows.length===as&&!i.rows.some(a=>a.id===e)&&oo({id:e,score:s.score,clean:s.centers},i.rows.at(-1))>0}function Td(i){i.rows.sort(oo);let t=i.rows.splice(as);if(!t.length&&!i.history)return i;let e=i.rows.map(({id:r})=>({id:r,left:8-i.rows.filter(a=>a.id<r).length})).filter(r=>r.left>0),n=[...t,...i.history||[]].sort(oo),s=[];for(let r of n){if(oo(r,i.rows.at(-1))<=0)continue;let a=!1;for(let o of e)o.left>0&&r.id<o.id&&(o.left--,a=!0);a&&s.push(r)}return s.length?i.history=s:delete i.history,i}var ni,Fn,l0,Kt,Te,pn,Ue,ao,ce,lo,as,kc,bd,oo,co,mn=ye(()=>{Sd();ni=(i=new Date)=>i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate(),Fn=i=>Number.isFinite(i)?Math.min(18e4,Math.max(0,Math.round(i))):0,l0=i=>Array.from({length:i},(t,e)=>e),Kt=(i,t=0,e=1)=>Math.max(t,Math.min(i,e)),Te=i=>{let t=Kt(i);return t*t*(3-2*t)},pn=i=>1-(1-Kt(i))**3,Ue=(i,t=2)=>String(i).padStart(t,"0"),ao=["OSPREY","PEREGRINE","SWIFT","FINCH","RAVEN","FALCON","HARRIER","KITE","IBIS","JAY","ROOK","HERON","TERN","MERLIN","LARK","KESTREL","KEEL","HAWK","GULL","STARLING","WREN","EGRET","DOVE","ORIOLE"];ce=c0();lo="skyclasp:wall:1",as=18,kc=i=>({day:i,seq:0,rows:[]}),bd=i=>Number.isSafeInteger(i)&&i>=0&&i<1e8;oo=(i,t)=>t.score-i.score||t.clean-i.clean||i.id-t.id;co=class{constructor(t,e=ni()){this.store=t,this.temporary=!t,this.data=kc(e),this.refresh(e)}refresh(t=ni()){if(this.data.day!==t&&(this.data=kc(t)),!this.store||this.temporary)return this.data;try{let e=this.store.getItem(lo);if(!e)return this.data;let n=e.length>4e4?null:JSON.parse(e);if(n?.day===t){let s=Ls(n,t);s.seq>=this.data.seq&&(this.data=s)}}catch(e){e instanceof SyntaxError||(this.temporary=!0)}return this.data}enter(t,e=!0){if(!e||t.practice||!fn(t).presses)return null;let n=this.refresh(t.day);if(n.seq>=99999999)return null;let s=fn(t),r=++n.seq;if(n.rows.push({id:r,tape:yi(t),score:s.score,clean:s.centers}),Td(n),!this.temporary)try{this.store.setItem(lo,JSON.stringify(n))}catch{this.temporary=!0}return{id:r,rank:n.rows.findIndex(a=>a.id===r)+1,name:an(r,n.day)}}}});function kn(i,t,e=!1){if(!i.tap)return i.trap?t?"Dej\xF3 pasar":"Skipped":t?"Sin toque":"No tap";let n=Math.abs(i.offset)+" ms";if(e&&(i.trap||i.offset!==0))return(i.offset<0?"\u2212":i.offset>0?"+":"")+n;let s=i.offset===0?t?"Centro exacto":"Dead center":n+(t?i.offset<0?" antes":" despu\xE9s":i.offset<0?" early":" late");return i.trap?(t?"Cay\xF3 en la X, ":"Hit the X, ")+s:s}function ho(i){if(i.altKey||i.ctrlKey||i.metaKey||i.isComposing||i.repeat)return null;let t=i.key?.toUpperCase();return t&&t!=="UNIDENTIFIED"?os.includes(t)?t:null:i.code==="KeyA"?"A":i.code==="KeyL"?"L":null}function Ed(i,{left:t,width:e}){let n=i-t;return Number.isFinite(n)&&Number.isFinite(e)&&n>=0&&n<e?2*n<e?"A":"L":null}function Rd(i,t){let e=i%65521,n=((t??e)+8191)%65521;return n===e&&(n=(n+8191)%65521),n}function Cd(i,t,e){let{seed:n,elapsed:s,through:r,review:a=null,a:o,l}=i??{};if(a!==null&&(t!=="finish"||!Number.isInteger(a)||a<0||a>=12)||!Number.isInteger(n)||n<0||n>=65521||!Number.isInteger(s)||s<0||!Number.isInteger(r)||r<0||r>12||!["race","pause","finish"].includes(t))return null;let c=on(n);if(s>c.duration||t==="finish"!=(s===c.duration))return null;let h=_=>Array.isArray(_)&&_.length===c.legs.length&&_.slice(r).every(m=>m===c.f.empty)?On(c,_):null,u=h(o),d=h(l);if(!u||!d)return null;let f=new Br(n,u,d),p=f.frame(s);return p.tally.through!==r?null:{duel:f,plan:u,mode:t,stamp:e,elapsed:s,review:a,frame:t==="finish"?null:p,eligible:!1,playback:!1,info:t==="finish"?f.result():null}}var zc,kr,os,h0,Br,zr=ye(()=>{mn();zc=310,kr=3e4,os=["A","L"];h0=(i,t,e,n)=>t!==n&&e!==n?i.mid+Math.max(t,e):i.open+zc+1,Br=class i{constructor(t,e=on(t),n=on(t)){this.seed=t,this.a=e,this.l=n,this.past=null}press(t,e){let n=t==="A"?this.a:t==="L"?this.l:null;if(!n||!Number.isInteger(e)||e<0||e>=this.a.duration)return-1;let s=n.f.press(e);return s>=0&&(this.past=null),s}rewind(t){let e=(n,s)=>{let r=yi(n).map((a,o)=>o<t.i||o===t.i&&t.locked&s?a:n.f.empty);return On(n,r)};return new i(this.seed,e(this.a,1),e(this.l,2))}flags(t){if(this.past?.through===t)return this.past;let{a:e,l:n}=this,s=[],r=0,a=0;for(let o=0;o<t;o++){let l=e.f.flag(o,e.f.offset(o),n.f.offset(o));l>0&&r++,l<0&&a++,s.push(l)}return this.past={through:t,flags:s,left:r,right:a}}frame(t){let{a:e,l:n}=this,s=Bn(e,t);if(s.phase!=="run"){let g=this.flags(s.phase==="finish"?e.legs.length:0);return{...s,score:g.left,tally:g,locked:0}}let r=s.l,a=r.i,o=e.f.empty,l=e.f.offset(a),c=n.f.offset(a),h=l!==o&&t>=r.mid+l,u=c!==o&&t>=r.mid+c,d=h0(r,l,c,o),f=t>=d,p=this.flags(f?a+1:a),_=f?Math.max(e.f.points(a,l),n.f.points(a,c)):0,m=r.veil&&!f?Te((s.p+.43)/.12)*(1-Te((s.p-.065)/.07)):0;return{...s,hidden:m,known:f,age:t-d,decision:d,locked:(h?1:0)+(u?2:0),pressed:!1,offset:o,points:_,score:p.left,tally:p,flag:f?p.flags[a]:null,tapA:f?l:o,tapL:f?c:o,result:f?r.trap?_===0?"safe":"trap":_===1e3?"clean":_>0?"catch":"pass":null}}result(){let t=fn(this.a),e=fn(this.l),n=this.flags(this.a.legs.length),s=0,r=null,a=null,o=1/0,l=t.rows.map((h,u)=>{let d=e.rows[u],f=n.flags[u],p=s;s+=f,Math.sign(p)!==Math.sign(s)&&(r=u);let _=Math.abs(Math.abs(h.offset)-Math.abs(d.offset));return h.pts>0&&d.pts>0&&_<o&&(a=u,o=_),{i:u,a:h,l:d,flag:f,gap:s,trap:h.trap,veil:h.veil}}),c=t.presses>0&&e.presses>0;return{...n,rows:l,turn:r,closest:a,focus:r??a??0,contested:c,winner:c?Math.sign(s):null,hitsA:t.hits,hitsL:e.hits}}packet(t,e,n=null){let s=t==="finish"?this.a.duration:Fn(e?.t),r=t==="finish"?this.a.legs.length:e.tally.through,a=o=>yi(o).map((l,c)=>c<r?l:o.f.empty);return{seed:this.seed,elapsed:s,through:r,review:t==="finish"?n:null,a:a(this.a),l:a(this.l)}}}});function Id(i,t){if(i.repeat||i.isComposing||i.altKey||i.ctrlKey||i.metaKey)return null;let e=ho(i);if(e)return t?"pin"+e:null;let n=i.key?.toLowerCase(),s=!n||n==="unidentified";return n==="r"||s&&i.code==="KeyR"?t?"roll":"photo":t?n==="0"||i.code==="Digit0"||i.code==="Numpad0"?"pinZero":i.code==="Escape"?"verdict":i.code==="Space"||i.code==="Enter"||n==="p"||s&&i.code==="KeyP"?"roll":null:null}function Vc(i,t){if(i.mode!=="finish"||!i.duel||!i.info||!Number.isFinite(t))return null;let e=i.review??i.info.focus,n=i.info.rows[e],s=i.plan.legs[e];if(!s||!n||n.i!==e)return null;let r={pinA:n.a.tap?n.a.offset:null,pinZero:0,pinL:n.l.tap?n.l.offset:null},a=Object.values(r).filter(u=>u!==null),o=135,l=Math.max(-s.speed,Math.min(-s.w,...a)-o),c=Math.min(s.speed,Math.max(s.w,...a)+o),h={...s,veil:!1};return{index:e,row:n,leg:s,rail:h,from:l,to:c,pins:r,at:i.quiet?0:l,pin:i.quiet?"pinZero":null,playing:!i.quiet,start:t}}function Gc(i,t){i?.playing&&Number.isFinite(t)&&(i.at=Kt(Math.max(i.at,i.from+(t-i.start)/uo),i.from,i.to),i.at>=i.to&&(i.playing=!1))}function Pd(i,t,e){if(!i||!Number.isFinite(e))return!1;if(Object.hasOwn(i.pins,t)){if(i.pins[t]===null)return!1;i.playing=!1,i.pin=t,i.at=i.pins[t]}else if(t==="roll")i.playing?(Gc(i,e),i.playing=!1):(i.at>=i.to&&(i.at=i.from),i.playing=!0,i.pin=null,i.start=e-(i.at-i.from)*uo);else return!1;return!0}function fo(i,t=!1){let e=i.at,n=i.rail,s=n.mid+e;return{mode:"race",quiet:t,ambient:s,frame:{phase:"run",i:i.index,l:n,t:s,dt:e,p:e/n.speed,hidden:0,known:!1,pressed:!1,points:0,age:0}}}var uo,po=ye(()=>{mn();zr();uo=8});function u0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function f0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=ea("canvas");return i.style.display="block",i}function na(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Zf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pt(...i){i=Zf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){let t=i.join(" ");t in Ld||(Ld[t]=!0,Dt(...i))}function $f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function p0(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function m0(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ah(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Wd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Ao(i,t,e,n,s,r){qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*qs.x-s*qs.y,qr.y=s*qs.x+r*qs.y):qr.copy(qs),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(tp)}function L0(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:i}}function Oo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Co),i.getVertexAttribute("position",l,Io),i.getVertexAttribute("position",c,Po);let h=L0(i,t,e,n,Co,Io,Po,jd);if(h){let u=new B;sr.getBarycoord(jd,Co,Io,Po,u),s&&(i.getVertexAttribute("uv",o,Lo),i.getVertexAttribute("uv",l,No),i.getVertexAttribute("uv",c,Do),h.uv=new bt().addScaledVector(Lo,u.x).addScaledVector(No,u.y).addScaledVector(Do,u.z)),r&&(i.getVertexAttribute("uv1",o,Lo),i.getVertexAttribute("uv1",l,No),i.getVertexAttribute("uv1",c,Do),h.uv1=new bt().addScaledVector(Lo,u.x).addScaledVector(No,u.y).addScaledVector(Do,u.z)),a&&(i.getVertexAttribute("normal",o,$d),i.getVertexAttribute("normal",l,Jd),i.getVertexAttribute("normal",c,Kd),h.normal=new B().addScaledVector($d,u.x).addScaledVector(Jd,u.y).addScaledVector(Kd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};sr.getNormal(Co,Io,Po,d.normal),h.face=d,h.barycoord=u}return h}function sf(i,t,e,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<e){let l=new B;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function of(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function U0(i,t){let e=1-i;return e*e*t}function F0(i,t){return 2*(1-i)*i*t}function O0(i,t){return i*i*t}function Jr(i,t,e,n){return U0(i,t)+F0(i,e)+O0(i,n)}function B0(i,t){let e=1-i;return e*e*e*t}function k0(i,t){let e=1-i;return 3*e*e*i*t}function z0(i,t){return 3*(1-i)*i*i*t}function V0(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return B0(i,t)+k0(i,e)+z0(i,n)+V0(i,s)}function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lf(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function np(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function q0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Y0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=np(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=q0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function eu(i,t,e,n){let s=ng(n);switch(e){case Wh:return i*t;case vr:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case Xh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case kl:case zl:case Gl:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Pa:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(i){switch(i){case cn:case zh:return{byteLength:1,components:1};case _r:case Vh:case Yn:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case qn:case Cl:case tn:return{byteLength:4,components:1};case Gh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var mf,Th,gf,xs,xf,gr,Yi,Qe,ln,_s,xr,vs,Eh,Rh,_f,ys,vf,yf,Mf,Sf,bf,wf,Af,Tf,Ch,Ih,Ef,Rf,Cf,If,Pf,Lf,Nf,Df,Uf,Zo,$o,Jo,js,Ko,jo,Qo,tl,Ph,Ff,Of,hi,Lh,Nh,Dh,wa,Uh,Fh,Oh,Bh,Pi,Zi,Aa,Ta,zi,ri,el,pe,Rl,kh,Re,Bf,Li,cn,zh,Vh,_r,Cl,qn,tn,Yn,Il,Pl,Ms,Gh,Hh,Wh,Xh,Zn,ai,ui,vr,Ll,$i,Nl,Dl,Ea,Ra,Ca,Ia,Ul,Fl,Ol,Bl,kl,zl,Vl,Gl,Hl,Pa,Wl,Xl,ql,Yl,Zl,$l,Jl,Kl,jl,Ql,tc,ec,nc,ic,sc,rc,ac,oc,lc,cc,La,hc,jr,nl,qo,xh,_h,vh,yh,kf,uc,zf,Ni,Ee,Qr,ta,ne,Yo,Vf,Gf,Hf,Wf,qh,Xf,qf,Yh,Zh,$h,Jh,An,Qs,d0,Ld,tr,Jf,oi,We,Hc,il,bt,En,B,Xc,Nd,Bt,qc,Dd,Ud,Yt,Ns,sl,g0,er,x0,Zc,ke,se,rl,je,ia,nr,jt,Ds,zn,_0,v0,Fi,mo,gn,Fd,Od,Xn,sa,y0,Bd,Us,Mi,go,Vr,M0,S0,kd,zd,Vd,Gd,b0,Fs,$c,Jc,Kc,Fe,Ti,w0,ir,Qf,Vn,ls,zt,Xe,ra,fs,Gn,Si,Qc,bi,Os,Bs,Hd,th,eh,nh,ih,sh,rh,sr,li,wi,Hn,xo,ks,zs,Vs,Oi,Bi,cs,Gr,_o,vo,hs,A0,be,yo,T0,fe,rr,ar,xe,E0,Hr,oh,Ri,R0,wn,lh,Gs,xn,Wr,ii,Mo,So,Ce,aa,Ke,or,ch,C0,I0,Wn,P0,ci,lr,Hs,Xr,Ws,Xs,qs,qr,tp,bo,Yr,wo,Xd,hh,qd,oa,Ai,uh,To,Eo,la,Vi,Yd,us,Ro,Zd,Co,Io,Po,$d,Jd,Kd,Lo,No,Do,dh,Uo,jd,Fo,Ie,ps,cr,Ys,Qd,Bo,tf,N0,Zr,$r,ca,ds,D0,ko,Gi,ef,al,hr,nf,Mh,zo,Vo,ha,ms,ua,Ci,da,fa,Hi,pa,Rn,ma,ol,rf,af,fh,ph,mh,ur,ll,cl,hl,ul,dl,ga,fl,G0,Ii,xa,ep,W0,X0,_n,pl,dr,_a,ml,gl,Wi,xl,_l,vl,yl,vn,Xi,Ml,Sl,bl,va,qi,wl,Al,ip,Tl,fr,ya,gh,uf,df,Ma,Ho,Wo,si,gs,ki,ff,pf,qe,Sh,Sa,ba,bh,pr,$s,Js,mr,El,Qh,Z0,tu,$0,J0,K0,j0,Q0,tg,eg,Xo,wh,he,ky,Ah,nu=ye(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */mf=0,Th=1,gf=2,xs=1,xf=2,gr=3,Yi=0,Qe=1,ln=2,_s=0,xr=1,vs=2,Eh=3,Rh=4,_f=5,ys=100,vf=101,yf=102,Mf=103,Sf=104,bf=200,wf=201,Af=202,Tf=203,Ch=204,Ih=205,Ef=206,Rf=207,Cf=208,If=209,Pf=210,Lf=211,Nf=212,Df=213,Uf=214,Zo=0,$o=1,Jo=2,js=3,Ko=4,jo=5,Qo=6,tl=7,Ph=0,Ff=1,Of=2,hi=0,Lh=1,Nh=2,Dh=3,wa=4,Uh=5,Fh=6,Oh=7,Bh=300,Pi=301,Zi=302,Aa=303,Ta=304,zi=1e3,ri=1001,el=1002,pe=1003,Rl=1004,kh=1005,Re=1006,Bf=1007,Li=1008,cn=1009,zh=1010,Vh=1011,_r=1012,Cl=1013,qn=1014,tn=1015,Yn=1016,Il=1017,Pl=1018,Ms=1020,Gh=35902,Hh=35899,Wh=1021,Xh=1022,Zn=1023,ai=1026,ui=1027,vr=1028,Ll=1029,$i=1030,Nl=1031,Dl=1033,Ea=33776,Ra=33777,Ca=33778,Ia=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,kl=36196,zl=37492,Vl=37496,Gl=37488,Hl=37489,Pa=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,$l=37812,Jl=37813,Kl=37814,jl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,La=36285,hc=36286,jr=2300,nl=2301,qo=2302,xh=2303,_h=2400,vh=2401,yh=2402,kf=3200,uc=0,zf=1,Ni="",Ee="srgb",Qr="srgb-linear",ta="linear",ne="srgb",Yo=7680,Vf=519,Gf=512,Hf=513,Wf=514,qh=515,Xf=516,qf=517,Yh=518,Zh=519,$h=35044,Jh="300 es",An=2e3,Qs=2001;d0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d0.Float16Array=Float16Array);Ld={},tr=null;Jf={[Zo]:Zo,[Jo]:Qo,[Ko]:Ko,[js]:jo,[$o]:$o,[Qo]:Jo,[tl]:tl,[jo]:js},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=Math.PI/180,il=180/Math.PI;bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new B,Nd=new En,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],b=s[4],y=s[7],T=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*m+o*b+l*S,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*T,r[4]=c*m+h*b+u*S,r[7]=c*g+h*y+u*x,r[2]=d*_+f*v+p*T,r[5]=d*m+f*b+p*S,r[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new Bt,Dd=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt=m0();sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=ea("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};x0=0,Zc=new B,ke=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=Re,a=Li,o=Zn,l=cn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ss(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Bh;ke.DEFAULT_ANISOTROPY=1;se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Wt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(g+1)/2,S=(h+d)/4,x=(u+_)/4,M=(p+m)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},nr=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,v0)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Fi.crossVectors(n,gn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Fi.crossVectors(n,gn)),Fi.normalize(),mo.crossVectors(gn,Fi),s[0]=Fi.x,s[4]=mo.x,s[8]=gn.x,s[1]=Fi.y,s[5]=mo.y,s[9]=gn.y,s[2]=Fi.z,s[6]=mo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],T=n[15],S=s[0],x=s[4],M=s[8],R=s[12],E=s[1],P=s[5],L=s[9],I=s[13],D=s[2],F=s[6],z=s[10],V=s[14],X=s[3],G=s[7],$=s[11],st=s[15];return r[0]=a*S+o*E+l*D+c*X,r[4]=a*x+o*P+l*F+c*G,r[8]=a*M+o*L+l*z+c*$,r[12]=a*R+o*I+l*V+c*st,r[1]=h*S+u*E+d*D+f*X,r[5]=h*x+u*P+d*F+f*G,r[9]=h*M+u*L+d*z+f*$,r[13]=h*R+u*I+d*V+f*st,r[2]=p*S+_*E+m*D+g*X,r[6]=p*x+_*P+m*F+g*G,r[10]=p*M+_*L+m*z+g*$,r[14]=p*R+_*I+m*V+g*st,r[3]=v*S+b*E+y*D+T*X,r[7]=v*x+b*P+y*F+T*G,r[11]=v*M+b*L+y*z+T*$,r[15]=v*R+b*I+y*V+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*d,b=o*f-c*u,y=o*d-l*u,T=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return e*(_*v-m*b+g*y)-n*(p*v-m*T+g*S)+s*(p*b-_*T+g*x)-r*(p*y-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,b=e*l-s*a,y=e*c-r*a,T=n*l-s*o,S=n*c-r*o,x=s*c-r*l,M=h*_-u*p,R=h*m-d*p,E=h*g-f*p,P=u*m-d*_,L=u*g-f*_,I=d*g-f*m,D=v*I-b*L+y*P+T*E-S*R+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(o*I-l*L+c*P)*F,t[1]=(s*L-n*I-r*P)*F,t[2]=(_*x-m*S+g*T)*F,t[3]=(d*S-u*x-f*T)*F,t[4]=(l*E-a*I-c*R)*F,t[5]=(e*I-s*E+r*R)*F,t[6]=(m*y-p*x-g*b)*F,t[7]=(h*x-d*y+f*b)*F,t[8]=(a*L-o*E+c*M)*F,t[9]=(n*E-e*L-r*M)*F,t[10]=(p*S-_*y+g*v)*F,t[11]=(u*y-h*S-f*v)*F,t[12]=(o*R-a*P-l*M)*F,t[13]=(e*P-n*R+s*M)*F,t[14]=(_*b-p*T-m*v)*F,t[15]=(h*T-u*b+d*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,b=l*h,y=l*u,T=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+y)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+b)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,u=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===An)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===An)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new B,zn=new jt,_0=new B(0,0,0),v0=new B(1,1,1),Fi=new B,mo=new B,gn=new B,Fd=new jt,Od=new En,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Od.setFromEuler(this),this.setFromQuaternion(Od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Bd=new B,Us=new En,Mi=new jt,go=new B,Vr=new B,M0=new B,S0=new En,kd=new B(1,0,0),zd=new B(0,1,0),Vd=new B(0,0,1),Gd={type:"added"},b0={type:"removed"},Fs={type:"childadded",child:null},$c={type:"childremoved",child:null},Jc=!0,Kc=!0,Fe=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Xn,n=new En,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Bt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(kd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Vr,go,this.up):Mi.lookAt(go,Vr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Mi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b0),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Fe.DEFAULT_UP=new B(0,1,0);Ti=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ls={h:0,s:0,l:0};zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=p0(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return Yt.workingToColorSpace(Xe.copy(this),t),Math.round(Wt(Xe.r*255,0,255))*65536+Math.round(Wt(Xe.g*255,0,255))*256+Math.round(Wt(Xe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ee){Yt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(ls),Vn.s===0&&(Vn.h=ls.h),ls.s===0&&(ls.h=Vn.h);let n=Wc(Vn.h,ls.h,e),s=Wc(Vn.s,ls.s,e),r=Wc(Vn.l,ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new zt;zt.NAMES=Qf;ra=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},fs=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new B,Si=new B,Qc=new B,bi=new B,Os=new B,Bs=new B,Hd=new B,th=new B,eh=new B,nh=new B,ih=new se,sh=new se,rh=new se,sr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),Si.subVectors(n,e),Qc.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(Si),l=Gn.dot(Qc),c=Si.dot(Si),h=Si.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),Si.subVectors(t,e),Gn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Gn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),th.subVectors(t,n);let l=Os.dot(th),c=Bs.dot(th);if(l<=0&&c<=0)return e.copy(n);eh.subVectors(t,s);let h=Os.dot(eh),u=Bs.dot(eh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Os,a);nh.subVectors(t,r);let f=Os.dot(nh),p=Bs.dot(nh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Bs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Hd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Hd,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),_o.subVectors(this.max,Gr),ks.subVectors(t.a,Gr),zs.subVectors(t.b,Gr),Vs.subVectors(t.c,Gr),!ah(A0,ks,zs,Vs,_o)))return!1;Oi.subVectors(zs,ks),Bi.subVectors(Vs,zs),cs.subVectors(ks,Vs);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-cs.y,cs.x,0];return ah(e,ks,zs,Vs,_o)?(vo.crossVectors(Oi,Bi),e=[vo.x,vo.y,vo.z],ah(e,ks,zs,Vs,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new B,new B,new B,new B,new B,new B,new B,new B],Hn=new B,xo=new li,ks=new B,zs=new B,Vs=new B,Oi=new B,Bi=new B,cs=new B,Gr=new B,_o=new B,vo=new B,hs=new B,A0=[1,0,0,0,1,0,0,0,1];be=new B,yo=new bt,T0=0,fe=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}},rr=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ar=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},xe=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},E0=new li,Hr=new B,oh=new B,Ri=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(oh)),this.expandByPoint(Hr.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,wn=new jt,lh=new Fe,Gs=new B,xn=new li,Wr=new li,ii=new B,Mo=new B,So=new B,Ce=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(u0(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,xn.min),So.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(xn.min,Wr.min),So.addVectors(xn.max,Wr.max),xn.expandByPoint(Mo),xn.expandByPoint(So)):(xn.expandByPoint(Wr.min),xn.expandByPoint(Wr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),ii.add(Gs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new B,l[R]=new B;let h=new B,u=new B,d=new B,f=new bt,p=new bt,_=new bt,m=new B,g=new B;function v(R,E,P){c[R]=c[E]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),o[R].add(m),o[E].add(m),o[P].add(m),l[R].add(g),l[E].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,E=b.length;R<E;++R){let P=b[R],L=P.start,I=P.count;for(let D=L,F=Math.min(t.count,L+I);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new B,T=new B,S=new B,x=new B;function M(R){S.fromBufferAttribute(s,R),x.copy(S);let E=o[R];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,E);let L=T.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,E=n.count;R<E;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new fe(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},aa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Ke=new B,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.data.array)}},ch=new B,C0=new B,I0=new Bt,Wn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ch.subVectors(n,e).cross(C0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P0=0,ci=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=xr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lr=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr=new B,Ws=new B,Xs=new B,qs=new bt,qr=new bt,tp=new jt,bo=new B,Yr=new B,wo=new B,Xd=new bt,hh=new bt,qd=new bt,oa=class extends Fe{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new aa(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new or(n,3,0,!1)),Hs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),tp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ao(bo.set(-.5,-.5,0),Xs,a,Ws,s,r),Ao(Yr.set(.5,-.5,0),Xs,a,Ws,s,r),Ao(wo.set(.5,.5,0),Xs,a,Ws,s,r),Xd.set(0,0),hh.set(1,0),qd.set(1,1);let o=t.ray.intersectTriangle(bo,Yr,wo,!1,Xr);if(o===null&&(Ao(Yr.set(-.5,.5,0),Xs,a,Ws,s,r),hh.set(0,1),o=t.ray.intersectTriangle(bo,wo,Yr,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:sr.getInterpolation(Xr,bo,Yr,wo,Xd,hh,qd,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};Ai=new B,uh=new B,To=new B,Eo=new B,la=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),l=-Eo.dot(To),c=Eo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uh).addScaledVector(To,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,b=n.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,M,R,E,P,L,I,D,F,z,V,X;if(y>=T&&y>=S?(R=l,L=u,F=p,X=g,l>=0?(x=c,M=h,E=d,P=f,I=_,D=m,z=v,V=b):(x=h,M=c,E=f,P=d,I=m,D=_,z=b,V=v)):T>=S?(R=c,L=d,F=_,X=v,c>=0?(x=h,M=l,E=f,P=u,I=m,D=p,z=b,V=g):(x=l,M=h,E=u,P=f,I=p,D=m,z=g,V=b)):(R=h,L=f,F=m,X=b,h>=0?(x=l,M=c,E=u,P=d,I=p,D=_,z=g,V=v):(x=c,M=l,E=d,P=u,I=_,D=p,z=v,V=g)),R===0)return null;let G=x/R,$=M/R,st=1/R,Q=E-G*L,xt=P-$*L,Y=I-G*F,at=D-$*F,ut=z-G*X,St=V-$*X,U=ut*at-St*Y,rt=Q*St-xt*ut,Ft=Y*xt-at*Q;if(s){if(U<0||rt<0||Ft<0)return null}else if((U<0||rt<0||Ft<0)&&(U>0||rt>0||Ft>0))return null;let ot=U+rt+Ft;if(ot===0)return null;let Et=st*(U*L+rt*F+Ft*X);return(ot>0?Et<0:Et>0)?null:this.at(Et/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new jt,us=new la,Ro=new Ri,Zd=new B,Co=new B,Io=new B,Po=new B,$d=new B,Jd=new B,Kd=new B,Lo=new bt,No=new bt,Do=new bt,dh=new se,Uo=new se,jd=new B,Fo=new B,Ie=class extends Fe{constructor(t=new Ce,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Uo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(dh.fromBufferAttribute(a[c],e),o?Uo.addScaledVector(dh,u):Uo.addScaledVector(dh.sub(n),u))}n.add(Uo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ro.containsPoint(us.origin)===!1&&(us.intersectSphere(Ro,Zd)===null||us.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),us.copy(t.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let S=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=Oo(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Oo(this,a,t,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let S=y,x=y+1,M=y+2;s=Oo(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,b=m+1,y=m+2;s=Oo(this,a,t,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};ps=class extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pe,h=pe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cr=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new jt,Qd=new jt,Bo=[],tf=new li,N0=new jt,Zr=new Ie,$r=new Ri,ca=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),tf.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),$r.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Qd.multiplyMatrices(n,Ys),Zr.matrixWorld=Qd,Zr.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,vr,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new Ri,D0=new bt(.5,.5),ko=new B,Gi=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-v).normalize(),s[1].setComponents(c+a,f+h,g+p,T+v).normalize(),s[2].setComponents(c+o,f+u,g+_,T+b).normalize(),s[3].setComponents(c-o,f-u,g-_,T-b).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,T-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-y).normalize(),e===An)s[5].setComponents(c+l,f+d,g+m,T+y).normalize();else if(e===Qs)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=D0.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new jt,al=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},hr=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nf=new jt,Mh=new la,zo=new Ri,Vo=new B,ha=class extends Fe{constructor(t=new Ce,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;nf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(nf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Vo.fromBufferAttribute(u,m),sf(Vo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Vo.fromBufferAttribute(u,p),sf(Vo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ms=class extends ke{constructor(t=[],e=Pi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ua=class extends ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class extends ke{constructor(t,e,n=qn,s,r,a,o=pe,l=pe,c,h=ai,u=1){if(h!==ai&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ci{constructor(t,e=qn,n=Pi,s,r,a=pe,o=pe,l,c=ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hi=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(_,m,g,v,b,y,T,S,x,M,R){let E=y/x,P=T/M,L=y/2,I=T/2,D=S/2,F=x+1,z=M+1,V=0,X=0,G=new B;for(let $=0;$<z;$++){let st=$*P-I;for(let Q=0;Q<F;Q++){let xt=Q*E-L;G[_]=xt*v,G[m]=st*b,G[g]=D,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(Q/x),u.push(1-$/M),V+=1}}for(let $=0;$<M;$++)for(let st=0;st<x;st++){let Q=d+st+F*$,xt=d+st+F*($+1),Y=d+(st+1)+F*($+1),at=d+(st+1)+F*$;l.push(Q,xt,at),l.push(xt,Y,at),X+=6}o.addGroup(f,X,R),f+=X,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pa=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function v(){let y=new B,T=new B,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let R=[],E=M/r,P=E*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,D=I*l+o,F=Math.sin(D),z=Math.cos(D);T.x=P*F,T.y=-E*n+m,T.z=P*z,u.push(T.x,T.y,T.z),y.set(F,x,z).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-E),R.push(p++)}_.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let E=_[R][M],P=_[R+1][M],L=_[R+1][M+1],I=_[R][M+1];(t>0||R!==0)&&(h.push(E,P,I),S+=3),(e>0||R!==r-1)&&(h.push(P,L,I),S+=3)}c.addGroup(g,S,0),g+=S}function b(y){let T=p,S=new bt,x=new B,M=0,R=y===!0?t:e,E=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let D=L/s*l+o,F=Math.cos(D),z=Math.sin(D);x.x=R*z,x.y=m*E,x.z=R*F,u.push(x.x,x.y,x.z),d.push(0,E,0),S.x=F*.5+.5,S.y=z*.5*E+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){let I=T+L,D=P+L;y===!0?h.push(D,D+1,I):h.push(D+1,D,I),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new jt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends ma{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};rf=new B,af=new B,fh=new Kh,ph=new Kh,mh=new Kh,ur=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(af.subVectors(s[0],s[1]).add(s[0]),c=af);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),fh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),ph.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),mh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ph.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ll=class extends Rn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Rn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Rn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Rn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Rn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Rn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(of(o,l.x,c.x,h.x,u.x),of(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},G0=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ur,CubicBezierCurve:ll,CubicBezierCurve3:cl,EllipseCurve:ma,LineCurve:hl,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:ga,SplineCurve:fl}),Ii=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;f.push(b,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xa=class i extends Ce{constructor(t=new ga(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new bt,h=new B,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);let y=a.normals[b],T=a.binormals[b];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+M*T.x,l.y=R*y.y+M*T.y,l.z=R*y.z+M*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let T=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),x=(s+1)*b+y,M=(s+1)*(b-1)+y;p.push(T,S,M),p.push(S,x,M)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new G0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};ep={clone:bs,merge:Ye},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_a=class extends dr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ml=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-n;break;case yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*n-e;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+b*a[l+T]+y*a[u+T];return r}},_l=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vl=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends Wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],b=u[g+1],y=t*d+p*2,T=h[y],S=h[y+1],x=Y0(n,e,v,T,s);r[p]=np(x,_,b,S,m)}return r}};vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Go(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Go(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Go(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=nl;Xi=class extends vn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=jr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Ml=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";Sl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";bl=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},va=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends vn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=jr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;wl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="vector";Al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new Al,Tl=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";fr=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ya=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gh=new jt,uf=new B,df=new B,Ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new B,Wo=new En,si=new B,gs=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ho,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new B,ff=new bt,pf=new bt,qe=class extends gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ff,pf),e.subVectors(pf,ff)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sh=class extends Ma{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Sa=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ba=class extends gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends Ma{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},$s=-90,Js=1,mr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe($s,Js,t,e);s.layers=this.layers,this.add(s);let r=new qe($s,Js,t,e);r.layers=this.layers,this.add(r);let a=new qe($s,Js,t,e);a.layers=this.layers,this.add(a);let o=new qe($s,Js,t,e);o.layers=this.layers,this.add(o);let l=new qe($s,Js,t,e);l.layers=this.layers,this.add(l);let c=new qe($s,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qh="\\[\\]\\.:\\/",Z0=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",$0="[^"+Qh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",tu),K0=/(WCOD+)?/.source.replace("WCOD",$0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),tg=new RegExp("^"+J0+K0+j0+Q0+"$"),eg=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],wh=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(n)||Xo.includes(e.objectIndex)||Xo.includes(s)||Xo.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=wh;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ky=new Float32Array(1),Ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Ap(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function xc(i,t,e){return new Ua(i,{minFilter:Li,generateMipmaps:t,type:Yn,colorSpace:Qr,depthBuffer:e})}function Mr(i,t,e){return new _n({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Qe,blending:_s,depthTest:!1,depthWrite:!1})}function sp(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rp(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function W_(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function q_(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Pi||x===Zi||x===Aa||x===Ta)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=t.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let M=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ru(i)),x.renderTarget=p.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(T){let S=!1,x=_(T);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new Hi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:bs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new Ii(2,2),new _n({name:"BackgroundMaterial",uniforms:bs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(pc,jh(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:g,addToRenderList:v,dispose:y}}function Y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,L,I,D,F){let z=!1,V=u(P,D,I,L);r!==V&&(r=V,c(r.object)),z=f(P,D,I,F),z&&p(P,D,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(P,L,I,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,I,D){let F=D.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let V=P.isInstancedMesh===!0?P.id:0,X=z[V];X===void 0&&(X={},z[V]=X);let G=X[I.id];G===void 0&&(G={},X[I.id]=G);let $=G[F];return $===void 0&&($=d(l()),G[F]=$),$}function d(P){let L=[],I=[],D=[];for(let F=0;F<e;F++)L[F]=0,I[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,L,I,D){let F=r.attributes,z=L.attributes,V=0,X=I.getAttributes();for(let G in X)if(X[G].location>=0){let st=F[G],Q=z[G];if(Q===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),st===void 0||st.attribute!==Q||Q&&st.data!==Q.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(P,L,I,D){let F={},z=L.attributes,V=0,X=I.getAttributes();for(let G in X)if(X[G].location>=0){let st=z[G];st===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let Q={};Q.attribute=st,st&&st.data&&(Q.data=st.data),F[G]=Q,V++}r.attributes=F,r.attributesNum=V,r.index=D}function _(){let P=r.newAttributes;for(let L=0,I=P.length;L<I;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let I=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;I[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),F[P]!==L&&(i.vertexAttribDivisor(P,L),F[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let I=0,D=L.length;I<D;I++)L[I]!==P[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function b(P,L,I,D,F,z,V){V===!0?i.vertexAttribIPointer(P,L,I,F,z):i.vertexAttribPointer(P,L,I,D,F,z)}function y(P,L,I,D){_();let F=D.attributes,z=I.getAttributes(),V=L.defaultAttributeValues;for(let X in z){let G=z[X];if(G.location>=0){let $=F[X];if($===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let st=$.normalized,Q=$.itemSize,xt=t.get($);if(xt===void 0)continue;let Y=xt.buffer,at=xt.type,ut=xt.bytesPerElement,St=at===i.INT||at===i.UNSIGNED_INT||$.gpuType===Cl;if($.isInterleavedBufferAttribute){let U=$.data,rt=U.isInterleavedBuffer===!0?U.stride:U.itemSize,Ft=$.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot,U.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ot=0;ot<G.locationSize;ot++)b(G.location+ot,Q/G.locationSize,at,st,rt*ut,(Ft+Q/G.locationSize*ot)*ut,St)}else{if($.isInstancedBufferAttribute){for(let U=0;U<G.locationSize;U++)g(G.location+U,$.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let U=0;U<G.locationSize;U++)m(G.location+U);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let U=0;U<G.locationSize;U++)b(G.location+U,Q/G.locationSize,at,st,Q*ut,Q/G.locationSize*U*ut,St)}}else if(V!==void 0){let st=V[X];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}v()}function T(){R();for(let P in n){let L=n[P];for(let I in L){let D=L[I];for(let F in D){let z=D[F];for(let V in z)h(z[V].object),delete z[V];delete D[F]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let I in L){let D=L[I];for(let F in D){let z=D[F];for(let V in z)h(z[V].object),delete z[V];delete D[F]}}delete n[P.id]}function x(P){for(let L in n){let I=n[L];for(let D in I){let F=I[D];if(F[P.id]===void 0)continue;let z=F[P.id];for(let V in z)h(z[V].object),delete z[V];delete F[P.id]}}}function M(P){for(let L in n){let I=n[L],D=P.isInstancedMesh===!0?P.id:0,F=I[D];if(F!==void 0){for(let z in F){let V=F[z];for(let X in V)h(V[X].object),delete V[X];delete F[z]}delete I[D],Object.keys(I).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Z_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==cn&&x!==tn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:S}}function J_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,b,f);for(let T=0;T!==b;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function n1(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i1(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s1(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function r1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Aa||f===Ta)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ua(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Aa||f===Ta,_=f===Pi||f===Zi;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new _c(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new _c(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Aa?d.mapping=Pi:f===Ta&&(d.mapping=Zi),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function a1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function o1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,b=m.count>=65535?ar:rr,y=new b(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,R=0;M<v;M+=3){let E=x[M+0],P=x[M+1],L=x[M+2];T[R++]=E,T[R++]=P,T[R++]=P,T[R++]=L,T[R++]=L,T[R++]=E}}else{g=m.version;for(let x=0,M=0;x<v;x+=3){let R=x+0,E=x+1,P=x+2;T[M++]=R,T[M++]=E,T[M++]=E,T[M++]=P,T[M++]=P,T[M++]=R}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function l1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*u),x=new ia(S,y,T,u);x.type=tn,x.needsUpdate=!0;let M=b*4;for(let E=0;E<u;E++){let P=m[E],L=g[E],I=v[E],D=y*T*4*E;for(let F=0;F<P.count;F++){let z=F*M;f===!0&&(s.fromBufferAttribute(P,F),S[D+z+0]=s.x,S[D+z+1]=s.y,S[D+z+2]=s.z,S[D+z+3]=0),p===!0&&(s.fromBufferAttribute(L,F),S[D+z+4]=s.x,S[D+z+5]=s.y,S[D+z+6]=s.z,S[D+z+7]=0),_===!0&&(s.fromBufferAttribute(I,F),S[D+z+8]=s.x,S[D+z+9]=s.y,S[D+z+10]=s.z,S[D+z+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new bt(y,T)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function f1(i,t,e,n,s,r){let a=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ie(h,u),f=new ba(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,b=[],y=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let x=a.width,M=a.height;b.length>0&&o===null&&(o=new je(x,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new je(x,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ci(x,M),r===!0&&(c.format=ui,c.type=Ms)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<b.length;E++){let P=b[E];P.setSize&&P.setSize(x,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===hi&&b.length===0)return!1;if(v=x,x!==null){let M=x.width,R=x.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-T)/1e3;T=x;let R=a,E=o;for(let P=0;P<b.length;P++){let L=b[P];L.enabled!==!1&&(L.render(S,E,R,M),L.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},Yt.getTransfer(p)===ne&&(u.defines.SRGB_TRANSFER="");let P=d1[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;dp.set(n),i.uniformMatrix2fv(this.addr,!1,dp),Le(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),Le(e,n)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;hp.set(n),i.uniformMatrix4fv(this.addr,!1,hp),Le(e,n)}}function M1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=Zh,i.needsUpdate=!0),i}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Ip):r=Cp,e.setTexture2D(t||r,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Np,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Pp):r=Dp,e.setTextureCube(t||r,s)}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lp,s)}function N1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return A1;case 36294:return T1;case 36295:return E1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}function D1(i,t){i.uniform1fv(this.addr,t)}function U1(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function F1(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function O1(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function B1(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k1(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V1(i,t){i.uniform1iv(this.addr,t)}function G1(i,t){i.uniform2iv(this.addr,t)}function H1(i,t){i.uniform3iv(this.addr,t)}function W1(i,t){i.uniform4iv(this.addr,t)}function X1(i,t){i.uniform1uiv(this.addr,t)}function q1(i,t){i.uniform2uiv(this.addr,t)}function Y1(i,t){i.uniform3uiv(this.addr,t)}function Z1(i,t){i.uniform4uiv(this.addr,t)}function $1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(Ip):a=Cp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function K1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Pp):a=Dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lp,r[a])}function Q1(i){switch(i){case 5126:return D1;case 35664:return U1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}function fp(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fp(e,c===void 0?new au(o,i,t):new ou(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lu(o),fp(e,u)),e=u}}}function pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function sv(i){Yt._getMatrix(mp,Yt.workingColorSpace,i);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),o)}else return r}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ov(i,t){let e=av[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function lv(){Yt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function hv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Da(i){return i!==""}function xp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _p(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function cu(i){return i.replace(dv,fv)}function fv(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}function vp(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function Sv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vv(e),u=Mv(e),d=cv(e),f=hv(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Da).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(_=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==hi?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=cu(a),a=xp(a,e),a=_p(a,e),o=cu(o),o=xp(o,e),o=_p(o,e),a=vp(a),o=vp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,b=g+m+o,y=pp(s,s.VERTEX_SHADER,v),T=pp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",D=P.trim(),F=L.trim(),z=I.trim(),V=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let G=gp(s,y,"vertex"),$=gp(s,T,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+G+`
`+$)}else D!==""?Dt("WebGLProgram: Program Info Log:",D):(F===""||z==="")&&(X=!1);X&&(E.diagnostics={runnable:V,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new yr(s,p),M=uv(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,ev)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function wv(i){return i===$i||i===Pa||i===La}function Av(i,t,e,n,s,r){let a=new sa,o=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,R,E,P,L){let I=E.fog,D=P.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||F,z),X=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=$!==void 0?$.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let xt,Y,at,ut;if(X){let vt=fi[X];xt=vt.vertexShader,Y=vt.fragmentShader}else{xt=x.vertexShader,Y=x.fragmentShader;let vt=o.getVertexShaderStage(x),Gt=o.getFragmentShaderStage(x);o.update(x,vt,Gt),at=vt.id,ut=Gt.id}let St=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),rt=P.isInstancedMesh===!0,Ft=P.isBatchedMesh===!0,ot=!!x.map,Et=!!x.matcap,Zt=!!V,Ot=Zt&&V.isPMREMTexture===!0,me=!!x.aoMap,re=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,ae=!!x.normalMap,hn=!!x.displacementMap,Be=!!x.emissiveMap,un=!!x.metalnessMap,yn=!!x.roughnessMap,Mn=x.anisotropy>0,k=x.clearcoat>0,Sn=x.diffuseRoughness>0,ue=x.dispersion>0,de=x.retroreflectivity>0,dt=x.iridescence>0,we=x.sheen>0,Lt=x.transmission>0,kt=Mn&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,w=k&&!!x.clearcoatNormalMap,H=k&&!!x.clearcoatRoughnessMap,et=Sn&&!!x.diffuseRoughnessMap,tt=dt&&!!x.iridescenceMap,ct=dt&&!!x.iridescenceThicknessMap,ft=we&&!!x.sheenColorMap,K=we&&!!x.sheenRoughnessMap,j=!!x.specularMap,ht=!!x.specularColorMap,wt=!!x.specularIntensityMap,N=Lt&&!!x.transmissionMap,J=Lt&&!!x.thicknessMap,nt=!!x.gradientMap,lt=!!x.alphaMap,gt=x.alphaTest>0,_t=!!x.alphaHash,Nt=!!x.extensions,it=hi;x.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Ot?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ct={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:Y,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ft,batchingColor:Ft&&P._colorsTexture!==null,instancing:rt,instancingColor:rt&&P.instanceColor!==null,instancingMorph:rt&&P.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:Et,envMap:Zt,envMapMode:Zt&&V.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Vt.length-1:null,envMapSize:Ot?Vt[0].width:null,aoMap:me,lightMap:re,bumpMap:Oe,normalMap:ae,displacementMap:hn,emissiveMap:Be,normalMapObjectSpace:ae&&x.normalMapType===zf,normalMapTangentSpace:ae&&x.normalMapType===uc,packedNormalMap:ae&&x.normalMapType===uc&&wv(x.normalMap.format),metalnessMap:un,roughnessMap:yn,anisotropy:Mn,anisotropyMap:kt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Sn,diffuseRoughnessMap:et,dispersion:ue,retroreflection:de,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:we,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:ht,specularIntensityMap:wt,transmission:Lt,transmissionMap:N,thicknessMap:J,gradientMap:nt,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:gt,alphaHash:_t,combine:x.combine,mapUv:ot&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:re&&f(x.lightMap.channel),bumpMapUv:Oe&&f(x.bumpMap.channel),normalMapUv:ae&&f(x.normalMap.channel),displacementMapUv:hn&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:un&&f(x.metalnessMap.channel),roughnessMapUv:yn&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:wt&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:lt&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ae||Mn),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ot||lt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ne,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=d[x.type],R;if(M){let E=fi[M];R=ep.clone(E.uniforms)}else R=x.uniforms;return R}function b(x,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Sv(i,M,x,s),c.push(R),h.set(M,R)),R}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:S}}function Tv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(d,f,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Ev),n.length>1&&n.sort(f||Mp),s.length>1&&s.sort(f||Mp)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sp,i.set(n,[a])):s>=r.length?(a=new Sp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new zt};break;case"SpotLight":e={position:new B,direction:new B,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Cv,e=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,v=0,b=0,y=0,T=0,S=0,x=0,M=0,R=0;c.sort(Lv);for(let P=0,L=c.length;P<L;P++){let I=c[P],D=I.color,F=I.intensity,z=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$i?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=V;let st=G.getViewportCount();for(let Q=0;Q<st;Q++)n.sunShadowMatrix[_+Q]=G.getMatrix(Q),n.sunShadowCascade[_+Q]=G._cascadeData[Q];_+=st,p++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=z,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let G=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,G.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=G.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=V,x++}v++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=X,b++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(F),X.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[y]=X,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==b||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=b,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=M,n.version=Pv++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bp(i){let t=new Nv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bp(i),t.set(s,[o])):r>=a.length?(o=new bp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function kv(i,t,e){let n=new Gi,s=new bt,r=new bt,a=new se,o=new ml,l=new gl,c={},h=e.maxTextureSize,u={[Yi]:Qe,[Qe]:Yi,[ln]:ln},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xf&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(_s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=S.length;D<F;D++){let z=S[D],V=z.shadow;if(V===void 0){Dt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===gr){if(z.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new je(s.x,s.y,{format:$i,type:Yn,minFilter:Re,magFilter:Re,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Ci(s.x,s.y,tn),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=pe,V.map.depthTexture.magFilter=pe}else z.isPointLight?(V.map=new Ua(s.x),V.map.depthTexture=new da(s.x,qn)):(V.map=new je(s.x,s.y),V.map.depthTexture=new Ci(s.x,s.y,qn)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=ai,this.type===xs?(V.map.depthTexture.compareFunction=G?Yh:qh,V.map.depthTexture.minFilter=Re,V.map.depthTexture.magFilter=Re):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=pe,V.map.depthTexture.magFilter=pe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,M);let st=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Q=0;Q<$;Q++){let xt=V.getCamera(Q);if(z.isPointLight){let Y=V.camera,at=V.matrix,ut=z.distance||Y.far;ut!==Y.far&&(Y.far=ut,Y.updateProjectionMatrix()),Na.setFromMatrixPosition(z.matrixWorld),Y.position.copy(Na),su.copy(Y.position),su.add(Ov[Q]),Y.up.copy(Bv[Q]),Y.lookAt(su),Y.updateMatrixWorld(),at.makeTranslation(-Na.x,-Na.y,-Na.z),wp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wp,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(Q);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(a)}n=V.getFrustum(Q),y(x,M,xt,z,st,this.type)}V.isPointLightShadow!==!0&&this.type===gr&&v(V,M),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,P)};function v(S,x){let M=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new je(s.x,s.y,{format:$i,type:Yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,_,null)}function b(S,x,M,R){let E=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,I=x.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let F=D[I];F===void 0&&(F=E.clone(),D[I]=F,x.addEventListener("dispose",T)),E=F}if(E.visible=x.visible,E.wireframe=x.wireframe,R===gr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=M}return E}function y(S,x,M,R,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=t.update(S),F=S.material;if(Array.isArray(F)){let z=D.groups;for(let V=0,X=z.length;V<X;V++){let G=z[V],$=F[G.materialIndex];if($&&$.visible){let st=b(S,$,R,P);S.onBeforeShadow(i,S,x,M,D,st,G),i.renderBufferDirect(M,null,D,st,S,G),S.onAfterShadow(i,S,x,M,D,st,G)}}}else if(F.visible){let z=b(S,F,R,P);S.onBeforeShadow(i,S,x,M,D,z,null),i.renderBufferDirect(M,null,D,z,S,null),S.onAfterShadow(i,S,x,M,D,z,null)}}let I=S.children;for(let D=0,F=I.length;D<F;D++)y(I[D],x,M,R,E,P)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function zv(i,t){function e(){let N=!1,J=new se,nt=null,lt=new se(0,0,0,0);return{setMask:function(gt){nt!==gt&&!N&&(i.colorMask(gt,gt,gt,gt),nt=gt)},setLocked:function(gt){N=gt},setClear:function(gt,_t,Nt,it,Vt){Vt===!0&&(gt*=it,_t*=it,Nt*=it),J.set(gt,_t,Nt,it),lt.equals(J)===!1&&(i.clearColor(gt,_t,Nt,it),lt.copy(J))},reset:function(){N=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,nt=null,lt=null,gt=null;return{setReversed:function(_t){if(J!==_t){let Nt=t.get("EXT_clip_control");_t?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),J=_t;let it=gt;gt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(_t){_t?U(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!N&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(J&&(_t=Jf[_t]),lt!==_t){switch(_t){case Zo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=_t}},setLocked:function(_t){N=_t},setClear:function(_t){gt!==_t&&(gt=_t,J&&(_t=1-_t),i.clearDepth(_t))},reset:function(){N=!1,nt=null,lt=null,gt=null,J=!1}}}function s(){let N=!1,J=null,nt=null,lt=null,gt=null,_t=null,Nt=null,it=null,Vt=null;return{setTest:function(Ct){N||(Ct?U(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Ct){J!==Ct&&!N&&(i.stencilMask(Ct),J=Ct)},setFunc:function(Ct,vt,Gt){(nt!==Ct||lt!==vt||gt!==Gt)&&(i.stencilFunc(Ct,vt,Gt),nt=Ct,lt=vt,gt=Gt)},setOp:function(Ct,vt,Gt){(_t!==Ct||Nt!==vt||it!==Gt)&&(i.stencilOp(Ct,vt,Gt),_t=Ct,Nt=vt,it=Gt)},setLocked:function(Ct){N=Ct},setClear:function(Ct){Vt!==Ct&&(i.clearStencil(Ct),Vt=Ct)},reset:function(){N=!1,J=null,nt=null,lt=null,gt=null,_t=null,Nt=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,y=null,T=null,S=null,x=null,M=new zt(0,0,0),R=0,E=!1,P=null,L=null,I=null,D=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=X>=2);let $=null,st={},Q=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Y=new se().fromArray(Q),at=new se().fromArray(xt);function ut(N,J,nt,lt){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(N,_t),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<nt;Nt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(J+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let St={};St[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(js),ae(!1),hn(Th),U(i.CULL_FACE),re(_s);function U(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function rt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ft(N,J){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[N]===J?!1:(i.bindFramebuffer(N,J),d[N]=J,!0)}function ot(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Et(N,J){let nt=p,lt=!1;if(N){nt=f.get(J),nt===void 0&&(nt=[],f.set(J,nt));let gt=N.textures;if(nt.length!==gt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Nt=gt.length;_t<Nt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=gt.length,lt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(nt)}function Zt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Ot={[ys]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};Ot[Mf]=i.MIN,Ot[Sf]=i.MAX;let me={[bf]:i.ZERO,[wf]:i.ONE,[Af]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Rf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function re(N,J,nt,lt,gt,_t,Nt,it,Vt,Ct){if(N===_s){m===!0&&(rt(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),N!==_f){if(N!==g||Ct!==E){if((v!==ys||T!==ys)&&(i.blendEquation(i.FUNC_ADD),v=ys,T=ys),Ct)switch(N){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",N);break}else switch(N){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",N);break}b=null,y=null,S=null,x=null,M.set(0,0,0),R=0,g=N,E=Ct}return}gt=gt||J,_t=_t||nt,Nt=Nt||lt,(J!==v||gt!==T)&&(i.blendEquationSeparate(Ot[J],Ot[gt]),v=J,T=gt),(nt!==b||lt!==y||_t!==S||Nt!==x)&&(i.blendFuncSeparate(me[nt],me[lt],me[_t],me[Nt]),b=nt,y=lt,S=_t,x=Nt),(it.equals(M)===!1||Vt!==R)&&(i.blendColor(it.r,it.g,it.b,Vt),M.copy(it),R=Vt),g=N,E=!1}function Oe(N,J){N.side===ln?rt(i.CULL_FACE):U(i.CULL_FACE);let nt=N.side===Qe;J&&(nt=!nt),ae(nt),N.blending===xr&&N.transparent===!1?re(_s):re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let lt=N.stencilWrite;o.setTest(lt),lt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),un(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function hn(N){N!==mf?(U(i.CULL_FACE),N!==L&&(N===Th?i.cullFace(i.BACK):N===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),L=N}function Be(N){N!==I&&(V&&i.lineWidth(N),I=N)}function un(N,J,nt){N?(U(i.POLYGON_OFFSET_FILL),(D!==J||F!==nt)&&(D=J,F=nt,a.getReversed()&&(J=-J,nt=-nt),i.polygonOffset(J,nt))):rt(i.POLYGON_OFFSET_FILL)}function yn(N){N?U(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function Mn(N){N===void 0&&(N=i.TEXTURE0+z-1),$!==N&&(i.activeTexture(N),$=N)}function k(N,J,nt){nt===void 0&&($===null?nt=i.TEXTURE0+z-1:nt=$);let lt=st[nt];lt===void 0&&(lt={type:void 0,texture:void 0},st[nt]=lt),(lt.type!==N||lt.texture!==J)&&($!==nt&&(i.activeTexture(nt),$=nt),i.bindTexture(N,J||St[N]),lt.type=N,lt.texture=J)}function Sn(){let N=st[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(N){Pt("WebGLState:",N)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(N){Pt("WebGLState:",N)}}function dt(){try{i.texSubImage2D(...arguments)}catch(N){Pt("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){Pt("WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Pt("WebGLState:",N)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Pt("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Pt("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Pt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Pt("WebGLState:",N)}}function et(){try{i.texImage3D(...arguments)}catch(N){Pt("WebGLState:",N)}}function tt(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ct(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function ft(N){Y.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function K(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function j(N,J){let nt=c.get(J);nt===void 0&&(nt=new WeakMap,c.set(J,nt));let lt=nt.get(N);lt===void 0&&(lt=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,lt,lt),nt.set(N,lt))}function ht(N,J,nt){let gt=c.get(J).get(N);l[gt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,nt),l[gt]=nt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,st={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,y=null,T=null,S=null,x=null,M=new zt(0,0,0),R=0,E=!1,P=null,L=null,I=null,D=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:rt,bindFramebuffer:Ft,getBoundFramebuffer:ot,drawBuffers:Et,useProgram:Zt,setBlending:re,setMaterial:Oe,setFlipSided:ae,setCullFace:hn,setLineWidth:Be,setPolygonOffset:un,setScissorTest:yn,activeTexture:Mn,bindTexture:k,unbindTexture:Sn,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:H,texImage3D:et,pixelStorei:ct,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:w,texSubImage2D:dt,texSubImage3D:we,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ft,viewport:K,reset:wt}}function Vv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):ea("canvas")}function v(C,w,H){let et=1,tt=kt(C);if((tt.width>H||tt.height>H)&&(et=H/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(et*tt.width),ft=Math.floor(et*tt.height);d===void 0&&(d=g(ct,ft));let K=w?g(ct,ft):d;return K.width=ct,K.height=ft,K.getContext("2d").drawImage(C,0,0,ct,ft),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+ft+")."),K}else return"data"in C&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function b(C){return C.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,H,et,tt,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),H===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),H===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),H===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let j=ct?ta:Yt.getTransfer(tt);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=j===ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),H===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(C,w){let H;return C?w===null||w===qn||w===Ms?H=i.DEPTH24_STENCIL8:w===tn?H=i.DEPTH32F_STENCIL8:w===_r&&(H=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===Ms?H=i.DEPTH_COMPONENT24:w===tn?H=i.DEPTH_COMPONENT32F:w===_r&&(H=i.DEPTH_COMPONENT16),H}function M(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==pe&&C.minFilter!==Re?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),_.register(C,w,w)}function E(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function P(C){I(C.target)}function L(C){D(C.target)}function I(C){C.removeEventListener("dispose",P),E(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",L),E(C),X(C)}function F(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):I(w))}p.clear(),u.clear()}function z(C){let w=n.get(C);if(w.__webglInit===void 0)return;let H=C.source,et=f.get(H);if(et){let tt=et[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&V(C),Object.keys(et).length===0&&f.delete(H)}n.remove(C)}function V(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let H=C.source,et=f.get(H);delete et[w.__cacheKey],a.memory.textures--}function X(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&I(H),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let ct=0;ct<w.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=C.textures;for(let tt=0,ct=et.length;tt<ct;tt++){let ft=n.get(et[tt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[tt])}n.remove(C)}let G=0;function $(){G=0}function st(){return G}function Q(C){G=C}function xt(){let C=G;return C>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Y(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function at(C,w){let H=n.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let et=C.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(H,C,w);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function ut(C,w){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){re(H,C,w);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function St(C,w){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){re(H,C,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function U(C,w){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Oe(H,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let rt={[zi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},Ft={[pe]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[kh]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Bf]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},ot={[Gf]:i.NEVER,[Zh]:i.ALWAYS,[Hf]:i.LESS,[qh]:i.LEQUAL,[Wf]:i.EQUAL,[Yh]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function Et(C,w){let H=w.magFilter,et=w.minFilter;if(w.type===tn&&w.format!==ai&&w.format!==ui&&t.has("OES_texture_float_linear")===!1&&((H!==pe||et!==pe&&et!==Rl)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=pe,et=et!==pe&&et!==Re&&w.mipmaps.length>0?Rl:pe),i.texParameteri(C,i.TEXTURE_WRAP_S,rt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,rt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,rt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ft[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ft[et]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pe||w.minFilter!==kh&&w.minFilter!==Li||w.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(C,w){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),R(w));let et=w.source,tt=f.get(et);tt===void 0&&(tt={},f.set(et,tt));let ct=Y(w);if(ct!==C.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[ct].usedTimes++;let ft=tt[C.__cacheKey];ft!==void 0&&(tt[C.__cacheKey].usedTimes--,ft.usedTimes===0&&V(w)),C.__cacheKey=ct,C.__webglTexture=tt[ct].texture}return H}function Ot(C,w,H){return Math.floor(Math.floor(C/H)/w)}function me(C,w,H,et){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,et,w.data);else{ct.sort((wt,N)=>wt.start-N.start);let ft=0;for(let wt=1;wt<ct.length;wt++){let N=ct[ft],J=ct[wt],nt=N.start+N.count,lt=Ot(J.start,w.width,4),gt=Ot(N.start,w.width,4);J.start<=nt+1&&lt===gt&&Ot(J.start+J.count-1,w.width,4)===lt?N.count=Math.max(N.count,J.start+J.count-N.start):(++ft,ct[ft]=J)}ct.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let wt=0,N=ct.length;wt<N;wt++){let J=ct[wt],nt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),gt=nt%w.width,_t=Math.floor(nt/w.width),Nt=lt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,Nt,it,H,et,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function re(C,w,H){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let tt=Zt(C,w),ct=w.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+H);let ft=n.get(ct);if(ct.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=Yt.getPrimaries(Yt.workingColorSpace),Vt=w.colorSpace===Ni?null:Yt.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ni||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,s.maxTextureSize);j=Lt(w,j);let ht=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),N=S(w.internalFormat,ht,wt,w.normalized,w.colorSpace,w.isVideoTexture);Et(et,w);let J,nt=w.mipmaps,lt=w.isVideoTexture!==!0,gt=ft.__version===void 0||tt===!0,_t=ct.dataReady,Nt=M(w,j);if(w.isDepthTexture)N=x(w.format===ui,w.type),gt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,ht,wt,null));else if(w.isDataTexture)if(nt.length>0){lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,N,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)J=nt[it],lt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,wt,J.data):e.texImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,ht,wt,J.data);w.generateMipmaps=!1}else lt?(gt&&e.texStorage2D(i.TEXTURE_2D,Nt,N,j.width,j.height),_t&&me(w,j,ht,wt)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,ht,wt,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){lt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,N,nt[0].width,nt[0].height,j.depth);for(let it=0,Vt=nt.length;it<Vt;it++)if(J=nt[it],w.format!==Zn)if(ht!==null)if(lt){if(_t)if(w.layerUpdates.size>0){let Ct=eu(J.width,J.height,w.format,w.type);for(let vt of w.layerUpdates){let Gt=J.data.subarray(vt*Ct/J.data.BYTES_PER_ELEMENT,(vt+1)*Ct/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,J.width,J.height,1,ht,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ht,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,J.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ht,wt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,ht,wt,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,N,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)J=nt[it],w.format!==Zn?ht!==null?lt?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,J.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,wt,J.data):e.texImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,ht,wt,J.data)}else if(w.isDataArrayTexture)if(lt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,N,j.width,j.height,j.depth),_t)if(w.layerUpdates.size>0){let it=eu(j.width,j.height,w.format,w.type);for(let Vt of w.layerUpdates){let Ct=j.data.subarray(Vt*it/j.data.BYTES_PER_ELEMENT,(Vt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,ht,wt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,ht,wt,j.data);else if(w.isData3DTexture)lt?(gt&&e.texStorage3D(i.TEXTURE_3D,Nt,N,j.width,j.height,j.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,ht,wt,j.data);else if(w.isFramebufferTexture){if(gt)if(lt)e.texStorage2D(i.TEXTURE_2D,Nt,N,j.width,j.height);else{let it=j.width,Vt=j.height;for(let Ct=0;Ct<Nt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,N,it,Vt,0,ht,wt,null),it>>=1,Vt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),u.add(w),it.onpaint=Gt=>{let Se=Gt.changedElements;for(let Dn of u)Se.includes(Dn.image)&&(Dn.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(j)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let Ct=Math.ceil(Vt.width),vt=Math.ceil(Vt.height);if(Ct===0||vt===0)return;(gt||C.__width!==Ct||C.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ct,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&gt){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,N,it.width,it.height)}for(let it=0,Vt=nt.length;it<Vt;it++)J=nt[it],lt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,wt,J):e.texImage2D(i.TEXTURE_2D,it,N,ht,wt,J);w.generateMipmaps=!1}else if(lt){if(gt){let it=kt(j);e.texStorage2D(i.TEXTURE_2D,Nt,N,it.width,it.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,N,ht,wt,j);b(w)&&w.mipmapsAutoUpdate===!0&&y(et),ft.__version=ct.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Oe(C,w,H){if(w.image.length!==6)return;let et=Zt(C,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ct=n.get(tt);if(tt.version!==ct.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ft=Yt.getPrimaries(Yt.workingColorSpace),K=w.colorSpace===Ni?null:Yt.getPrimaries(w.colorSpace),j=w.colorSpace===Ni||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let vt=0;vt<6;vt++)!ht&&!wt?N[vt]=v(w.image[vt],!0,s.maxCubemapSize):N[vt]=wt?w.image[vt].image:w.image[vt],N[vt]=Lt(w,N[vt]);let J=N[0],nt=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),gt=S(w.internalFormat,nt,lt,w.normalized,w.colorSpace),_t=w.isVideoTexture!==!0,Nt=ct.__version===void 0||et===!0,it=tt.dataReady,Vt=M(w,J);Et(i.TEXTURE_CUBE_MAP,w);let Ct;if(w.isDepthTexture){if(gt=x(w.format===ui,w.type),Nt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,J.width,J.height,0,nt,lt,null)}else if(ht){_t&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,J.width,J.height);for(let vt=0;vt<6;vt++){Ct=N[vt].mipmaps;for(let Gt=0;Gt<Ct.length;Gt++){let Se=Ct[Gt];w.format!==Zn?nt!==null?_t?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,Se.width,Se.height,nt,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,gt,Se.width,Se.height,0,Se.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,Se.width,Se.height,nt,lt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,gt,Se.width,Se.height,0,nt,lt,Se.data)}}}else{if(Ct=w.mipmaps,_t&&Nt){Ct.length>0&&Vt++;let vt=kt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,N[vt].width,N[vt].height,nt,lt,N[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,N[vt].width,N[vt].height,0,nt,lt,N[vt].data);for(let Gt=0;Gt<Ct.length;Gt++){let Dn=Ct[Gt].image[vt].image;_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,Dn.width,Dn.height,nt,lt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,gt,Dn.width,Dn.height,0,nt,lt,Dn.data)}}else{_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,lt,N[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,nt,lt,N[vt]);for(let Gt=0;Gt<Ct.length;Gt++){let Se=Ct[Gt];_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,nt,lt,Se.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,gt,nt,lt,Se.image[vt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ct.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ae(C,w,H,et,tt,ct){let ft=r.convert(H.format,H.colorSpace),K=r.convert(H.type),j=S(H.internalFormat,ft,K,H.normalized,H.colorSpace),ht=n.get(w),wt=n.get(H);if(wt.__renderTarget=w,!ht.__hasExternalTextures){let N=Math.max(1,w.width>>ct),J=Math.max(1,w.height>>ct);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,j,N,J,w.depth,0,ft,K,null):e.texImage2D(tt,ct,j,N,J,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,tt,wt.__webglTexture,0,de(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,tt,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(C,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let et=w.depthTexture,tt=et&&et.isDepthTexture?et.type:null,ct=x(w.stencilBuffer,tt),ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),ct,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{let et=w.textures;for(let tt=0;tt<et.length;tt++){let ct=et[tt],ft=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),j=S(ct.internalFormat,ft,K,ct.normalized,ct.colorSpace);dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),j,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(C,w,H){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let ct=et?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),et?U(w.depthTexture,0):at(w.depthTexture,0);let ft=tt.__webglTexture,K=de(w),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=w.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ai)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else if(w.depthTexture.format===ui)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(C){let w=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=et}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Be(w.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],C,0):Be(w.__webglFramebuffer,C,0);else if(H){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),hn(w.__webglDepthbuffer[et],C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),hn(w.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(C,w,H){let et=n.get(C);w!==void 0&&ae(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&un(C)}function Mn(C){let w=C.texture,H=n.get(C),et=n.get(w);C.addEventListener("dispose",L),R(C);let tt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[K][j]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,j=tt.length;K<j;K++){let ht=n.get(tt[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let j=tt[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ht=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),N=S(j.internalFormat,ht,wt,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),J=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Et(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ae(H.__webglFramebuffer[K][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ae(H.__webglFramebuffer[K],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=tt.length;K<j;K++){let ht=tt[K],wt=n.get(ht),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,wt.__webglTexture),Et(N,ht),ae(H.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+K,N,0),b(ht)&&y(N)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),Et(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ae(H.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,K,j);else ae(H.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,K,0);b(w)?y(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&un(C)}function k(C){let w=C.textures;for(let H=0,et=w.length;H<et;H++){let tt=w[H];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let ct=T(C),ft=n.get(tt).__webglTexture;e.bindTexture(ct,ft),y(ct),e.unbindTexture()}}}let Sn=[];function ue(C){if(C.samples>0){if(dt(C)===!1){let w=C.textures,H=C.width,et=C.height,tt=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),K=w.length>1;if(K)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let wt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,tt,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Sn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let wt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Lt(C,w){let H=C.colorSpace,et=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Qr&&H!==Ni&&(Yt.getTransfer(H)===ne?(et!==Zn||tt!==cn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",H)),w}function kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=Q,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=St,this.setTextureCube=U,this.rebindTextures=yn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=dt,this.dispose=F}function Gv(i,t){function e(n,s=Ni){let r,a=Yt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===Zn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===vr)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Ea||n===Ra||n===Ca||n===Ia)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Pa||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===zl)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===La||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function qv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Up),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,t,e,n){let s={},r={};function a(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let R=0,E=M.length;R<E;R++)h(M[R],S,R,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,T){if(d(v,b,y,T)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let E=x[R],P=_(E,!0);u(E,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,T){let S=v.value,x=b+"_"+y;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let M=T[x],R=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(R=!0);return R}return f(S,T,x)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let T=b[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let b=v.uniforms,y=0,T=16;for(let x=0,M=b.length;x<M;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,P=R.length;E<P;E++){let L=R[E],I=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[x])||Array.isArray(L.value),F=y;for(let V=0,X=I.length;V<X;V++){let G=I[V],$=_(G,D),st=y%T,Q=st%$.boundary,xt=st+Q;y+=Q,xt!==0&&T-xt<$.storage&&(y+=T-xt),V===0&&(F=y),y+=$.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((y-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}function $v(){return di===null&&(di=new ps(Zv,16,16,$i,Yn),di.name="DFG_LUT",di.minFilter=Re,di.magFilter=Re,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var cg,hg,ug,dg,fg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,wg,Ag,Tg,Eg,Rg,Cg,Ig,Pg,Lg,Ng,Dg,Ug,Fg,Og,Bg,kg,zg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,Mx,Sx,bx,wx,Ax,Tx,Ex,Rx,Cx,Ix,Px,Lx,Nx,Dx,Ux,Fx,Ox,Bx,kx,zx,Vx,Gx,Hx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,S_,b_,w_,A_,T_,E_,R_,C_,I_,P_,L_,N_,D_,U_,F_,O_,B_,k_,z_,V_,Ht,Ua,gc,G_,ap,H_,ru,yt,fi,pc,X_,Tp,op,K_,j_,Ep,Rp,Q_,t1,e1,_c,d1,Cp,Ip,Pp,Lp,Np,Dp,lp,cp,hp,up,dp,au,ou,lu,iu,yr,ev,nv,mp,av,mc,dv,pv,gv,_v,yv,bv,hu,uu,Pv,Uv,Fv,Ov,Bv,wp,Na,su,Hv,Wv,du,fu,Xv,Up,Zv,di,vc,Ji=ye(()=>{nu();nu();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ax=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ox=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_x=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,m_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,M_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,I_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,O_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:_g,begin_vertex:vg,beginnormal_vertex:yg,bsdfs:Mg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Ig,color_vertex:Pg,common:Lg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:kg,envmap_fragment:zg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Gg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:tx,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:ex,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ax,lights_fragment_begin:ox,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:_x,metalnessmap_fragment:vx,metalnessmap_pars_fragment:yx,morphinstance_vertex:Mx,morphcolor_vertex:Sx,morphnormal_vertex:bx,morphtarget_pars_vertex:wx,morphtarget_vertex:Ax,normal_fragment_begin:Tx,normal_fragment_maps:Ex,normal_pars_fragment:Rx,normal_pars_vertex:Cx,normal_vertex:Ix,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Ux,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:Bx,project_vertex:kx,dithering_fragment:zx,dithering_pars_fragment:Vx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:Yx,skinbase_vertex:Zx,skinning_pars_vertex:$x,skinning_vertex:Jx,skinnormal_vertex:Kx,specularmap_fragment:jx,specularmap_pars_fragment:Qx,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:a_,worldpos_vertex:o_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:d_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:__,equirect_frag:v_,linedashed_vert:y_,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:w_,meshlambert_frag:A_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:L_,meshphysical_frag:N_,meshtoon_vert:D_,meshtoon_frag:U_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:k_,sprite_vert:z_,sprite_frag:V_},Ua=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ms(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hi(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:_s});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Re),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ie(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};G_=256,ap=256,H_=512,ru=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dc(6/r),16),G_),o=Math.min(2*a,ap),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xc(a,!1,!1),n.texture.minFilter=Re);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=W_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),ap),H_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},fi={basic:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ye([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ye([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ye([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ye([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ye([yt.points,yt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ye([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ye([yt.common,yt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ye([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ye([yt.sprite,yt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Ye([yt.common,yt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Ye([yt.lights,yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};fi.physical={uniforms:Ye([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};pc={r:0,b:0,g:0},X_=new jt,Tp=new Bt;Tp.set(-1,0,0,0,1,0,0,0,1);op=256,K_=3,j_=20,Ep=256,Rp=16,Q_=3,t1=new B,e1=new zt,_c=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=t1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(e1));let m=new mr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(op,dc(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Zi?this._setSize(t.image.length===0?op:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-K_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n1(),this._integrationMaterial=i1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Q_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};d1={[Lh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};Cp=new ke,Ip=new Ci(1,1),Pp=new da(1),Lp=new ia,Np=new nr,Dp=new ms,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),dp=new Float32Array(4);au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N1(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);tv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};ev=37297,nv=0;mp=new Bt;av={[Lh]:"Linear",[Nh]:"Reinhard",[Dh]:"Cineon",[wa]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};mc=new B;dv=/^[ \t]*#include +<([\w\d./]+)>/gm;pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;gv={[xs]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};_v={[Zi]:"ENVMAP_MODE_REFRACTION"};yv={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};bv=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uu(t),e.set(t,n)),n}},uu=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};Pv=0;Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ov=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Bv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],wp=new jt,Na=new B,su=new B;Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:Hv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new du,g={},v=e.getContextAttributes(),b=null,y=null,T=[],S=[],x=new bt,M=null,R=null,E=new qe;E.viewport=new se;let P=new qe;P.viewport=new se;let L=[E,P],I=new El,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=T[Y];return at===void 0&&(at=new ir,T[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=T[Y];return at===void 0&&(at=new ir,T[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=T[Y];return at===void 0&&(at=new ir,T[Y]=at),at.getHandSpace()};function z(Y){let at=S.indexOf(Y.inputSource);if(at===-1)return;let ut=T[at];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||a),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<T.length;Y++){let at=S[Y];at!==null&&(S[Y]=null,T[Y].disconnect(at))}D=null,F=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,St=null,U=null;v.depth&&(U=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?ui:ai,St=v.stencil?Ms:qn);let rt={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new je(d.textureWidth,d.textureHeight,{format:Zn,type:cn,depthTexture:new Ci(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new je(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let at=0;at<Y.removed.length;at++){let ut=Y.removed[at],St=S.indexOf(ut);St>=0&&(S[St]=null,T[St].disconnect(ut))}for(let at=0;at<Y.added.length;at++){let ut=Y.added[at],St=S.indexOf(ut);if(St===-1){for(let rt=0;rt<T.length;rt++)if(rt>=S.length){S.push(ut),St=rt;break}else if(S[rt]===null){S[rt]=ut,St=rt;break}if(St===-1)break}let U=T[St];U&&U.connect(ut)}}function G(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,ut=Y.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),I.near=P.near=E.near=at,I.far=P.far=E.far=ut,(D!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,F=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let St=Y.parent,U=I.cameras;G(I,St);for(let rt=0;rt<U.length;rt++)G(U[rt],St);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,I,St)};function $(Y,at,ut){ut===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=il*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let st=null;function Q(Y,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let St=!1;ut.length!==I.cameras.length&&(I.cameras.length=0,St=!0);for(let ot=0;ot<ut.length;ot++){let Et=ut[ot],Zt=null;if(f!==null)Zt=f.getViewport(Et);else{let me=u.getViewSubImage(d,Et);Zt=me.viewport,ot===0&&(t.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(y))}let Ot=L[ot];Ot===void 0&&(Ot=new qe,Ot.layers.enable(ot),Ot.viewport=new se,L[ot]=Ot),Ot.matrix.fromArray(Et.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Et.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),ot===0&&(I.matrix.copy(Ot.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),St===!0&&I.cameras.push(Ot)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ot=u.getDepthInformation(ut[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(U&&U.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<ut.length;ot++){let Et=ut[ot].camera;if(Et){let Zt=g[Et];Zt||(Zt=new fa,g[Et]=Zt);let Ot=u.getCameraImage(Et);Zt.sourceTexture=Ot}}}}for(let ut=0;ut<T.length;ut++){let St=S[ut],U=T[ut];St!==null&&U!==void 0&&U.update(St,at,c||a)}st&&st(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let xt=new Ap;xt.setAnimationLoop(Q),this.setAnimationLoop=function(Y){st=Y},this.dispose=function(){}}},Xv=new jt,Up=new Bt;Up.set(-1,0,0,0,1,0,0,0,1);Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;vc=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Dl,Nl,Ll]),g=new Set([cn,qn,_r,Ms,Il,Pl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,L=null,I=null,D=null,F=null;this._outputColorSpace=Ee;let z=0,V=0,X=null,G=-1,$=null,st=new se,Q=new se,xt=null,Y=new zt(0),at=0,ut=e.width,St=e.height,U=1,rt=null,Ft=null,ot=new se(0,0,ut,St),Et=new se(0,0,ut,St),Zt=!1,Ot=new Gi,me=new al,re=!1,Oe=!1,ae=new jt,hn=new B,Be=new se,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function Mn(){return X===null?U:1}let k=n;function Sn(A,O){return e.getContext(A,O)}let ue,de,dt,we,Lt,kt,C,w,H,et,tt,ct,ft,K,j,ht,wt,N,J,nt,lt,gt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let O="webgl2";if(k=Sn(O,A),k===null)throw Sn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Pt("WebGLRenderer: "+A.message),A}function Nt(){ue=new a1(k),ue.init(),lt=new Gv(k,ue),de=new $_(k,ue,t,lt),dt=new zv(k,ue),de.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),D=k.createFramebuffer(),F=k.createFramebuffer(),we=new c1(k),Lt=new Tv,kt=new Vv(k,ue,dt,Lt,de,lt,we),C=new r1(E),w=new lg(k),gt=new Y_(k,w),H=new o1(k,w,we,gt),et=new u1(k,H,w,gt,we),N=new h1(k,de,kt),j=new J_(Lt),tt=new Av(E,C,ue,de,gt,j),ct=new qv(E,Lt),ft=new Rv,K=new Dv(ue),wt=new q_(E,C,dt,et,p,l),ht=new kv(E,et,de),_t=new Yv(k,we,de,dt),J=new Z_(k,ue,we),nt=new l1(k,ue,we),we.programs=tt.programs,E.capabilities=de,E.extensions=ue,E.properties=Lt,E.renderLists=ft,E.shadowMap=ht,E.state=dt,E.info=we}_!==cn&&(R=new f1(_,e.width,e.height,o,s,r));let it=new fu(E,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A===void 0||A===U||(U=A,this.setSize(ut,St,!1))},this.getSize=function(A){return A.set(ut,St)},this.setSize=function(A,O,Z=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=A,St=O,e.width=Math.floor(A*U),e.height=Math.floor(O*U),Z===!0&&(e.style.width=A+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ut*U,St*U).floor()},this.setDrawingBufferSize=function(A,O,Z){ut=A,St=O,U=Z,e.width=Math.floor(A*Z),e.height=Math.floor(O*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===cn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,O,Z,W){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,O,Z,W),dt.viewport(st.copy(ot).multiplyScalar(Mn()).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,O,Z,W){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,O,Z,W),dt.scissor(Q.copy(Et).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){dt.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){Ft=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Z=!0){let W=0;if(A){let q=!1;if(X!==null){let pt=X.texture.format;q=m.has(pt)}if(q){let pt=X.texture.type,At=g.has(pt),mt=wt.getClearColor(),Mt=wt.getClearAlpha(),It=mt.r,Ut=mt.g,qt=mt.b;At?(v[0]=It,v[1]=Ut,v[2]=qt,v[3]=Mt,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=It,b[1]=Ut,b[2]=qt,b[3]=Mt,k.clearBufferiv(k.COLOR,0,b))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),wt.dispose(),ft.dispose(),K.dispose(),kt.dispose(),Lt.dispose(),C.dispose(),et.dispose(),H.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Bu),it.removeEventListener("sessionend",ku),ts.stop()};function Vt(A){A.preventDefault(),na("WebGLRenderer: Context Lost."),P=!0}function Ct(){na("WebGLRenderer: Context Restored."),P=!1;let A=we.autoReset,O=ht.enabled,Z=ht.autoUpdate,W=ht.needsUpdate,q=ht.type;Nt(),we.autoReset=A,ht.enabled=O,ht.autoUpdate=Z,ht.needsUpdate=W,ht.type=q}function vt(A){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let O=A.target;O.removeEventListener("dispose",Gt),Se(O)}function Se(A){Dn(A),Lt.remove(A)}function Dn(A){let O=Lt.get(A).programs;O!==void 0&&(O.forEach(function(Z){tt.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Z,W,q,pt){O===null&&(O=un);let At=q.isMesh&&q.matrixWorld.determinantAffine()<0,mt=Im(A,O,Z,W,q);dt.setMaterial(W,At);let Mt=Z.index,It=1;if(W.wireframe===!0){if(Mt=H.getWireframeAttribute(Z),Mt===void 0)return;It=2}let Ut=Z.drawRange,qt=Z.attributes.position,Rt=Ut.start*It,Xt=(Ut.start+Ut.count)*It;pt!==null&&(Rt=Math.max(Rt,pt.start*It),Xt=Math.min(Xt,(pt.start+pt.count)*It)),Mt!==null?(Rt=Math.max(Rt,0),Xt=Math.min(Xt,Mt.count)):qt!=null&&(Rt=Math.max(Rt,0),Xt=Math.min(Xt,qt.count));let ge=Xt-Rt;if(ge<0||ge===1/0)return;gt.setup(q,W,mt,Z,Mt);let oe,ie=J;if(Mt!==null&&(oe=w.get(Mt),ie=nt,ie.setIndex(oe)),q.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Mn()),ie.setMode(k.LINES)):ie.setMode(k.TRIANGLES);else if(q.isLine){let Ge=W.linewidth;Ge===void 0&&(Ge=1),dt.setLineWidth(Ge*Mn()),q.isLineSegments?ie.setMode(k.LINES):q.isLineLoop?ie.setMode(k.LINE_LOOP):ie.setMode(k.LINE_STRIP)}else q.isPoints?ie.setMode(k.POINTS):q.isSprite&&ie.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ge=q._multiDrawStarts,Tt=q._multiDrawCounts,Ze=q._multiDrawCount,te=Mt?w.get(Mt).bytesPerElement:1,es=Lt.get(W).currentProgram.getUniforms();for(let He=0;He<Ze;He++)es.setValue(k,"_gl_DrawID",He),ie.render(Ge[He]/te,Tt[He])}else if(q.isInstancedMesh)ie.renderInstances(Rt,ge,q.count);else if(Z.isInstancedBufferGeometry){let Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Tt=Math.min(Z.instanceCount,Ge);ie.renderInstances(Rt,ge,Tt)}else ie.render(Rt,ge)};function Ou(A,O,Z,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),re===!0&&j.setState(A,Z,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=Qe,A.needsUpdate=!0,Cr(A,O,W),A.side=Yi,A.needsUpdate=!0,Cr(A,O,W),A.side=ln):Cr(A,O,W)}this.compile=function(A,O,Z=null){Z===null&&(Z=A),L!==null&&L.renderStart(A,O,Z),S=K.get(Z),S.init(O),M.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Oe=this.localClippingEnabled,re=j.init(this.clippingPlanes,Oe),re===!0&&j.setGlobalState(this.clippingPlanes,O),L!==null&&ht.render(S.state.shadowsArray,Z,O);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pt=q.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let mt=pt[At];Ou(mt,Z,O,q),W.add(mt)}else Ou(pt,Z,O,q),W.add(pt)}),S=M.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,O,Z=null){let W=this.compile(A,O,Z);return new Promise(q=>{function pt(){if(W.forEach(function(At){let Mt=Lt.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(At)}),W.size===0){q(A);return}setTimeout(pt,10)}ue.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Uc=null;function Rm(A){Uc&&Uc(A)}function Bu(){ts.stop()}function ku(){ts.start()}let ts=new Ap;ts.setAnimationLoop(Rm),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(A){Uc=A,it.setAnimationLoop(A),A===null?ts.stop():ts.start()},it.addEventListener("sessionstart",Bu),it.addEventListener("sessionend",ku),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,O);let Z=it.enabled===!0&&it.isPresenting===!0,W=R!==null&&(X===null||Z)&&R.begin(E,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,X),S=K.get(A,M.length),S.init(O),S.state.textureUnits=kt.getTextureUnits(),M.push(S),ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):Ot.setFromProjectionMatrix(ae,An,O.reversedDepth),Oe=this.localClippingEnabled,re=j.init(this.clippingPlanes,Oe),T=ft.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=E.xr.getDepthSensingMesh();At!==null&&Fc(At,O,-1/0,E.sortObjects)}Fc(A,O,0,E.sortObjects),T.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&T.sort(rt,Ft),yn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,yn&&wt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),re===!0&&j.beginShadows();let q=S.state.shadowsArray;if(ht.render(q,A,O),re===!0&&j.endShadows(),(W&&R.hasRenderPass())===!1){let At=T.opaque,mt=T.transmissive;if(S.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(mt.length>0)for(let It=0,Ut=Mt.length;It<Ut;It++){let qt=Mt[It];Vu(At,mt,A,qt)}yn&&wt.render(A);for(let It=0,Ut=Mt.length;It<Ut;It++){let qt=Mt[It];zu(T,A,qt,qt.viewport)}}else mt.length>0&&Vu(At,mt,A,O),yn&&wt.render(A),zu(T,A,O)}X!==null&&V===0&&(kt.updateMultisampleRenderTarget(X),kt.updateRenderTargetMipmap(X)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),gt.resetDefaultState(),G=-1,$=null,M.pop(),M.length>0?(S=M[M.length-1],kt.setTextureUnits(S.state.textureUnits),re===!0&&j.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Fc(A,O,Z,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let At=O.isArrayCamera?me:Ot;if(!A.frustumCulled||A.intersectsFrustum(At)){W&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ae);let mt=et.update(A),Mt=A.material;Mt.visible&&T.push(A,mt,Mt,Z,Be.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let At=O.isArrayCamera?me:Ot;if(!A.frustumCulled||A.intersectsFrustum(At)){let mt=et.update(A),Mt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Be.copy(mt.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(ae)),Array.isArray(Mt)){let It=mt.groups;for(let Ut=0,qt=It.length;Ut<qt;Ut++){let Rt=It[Ut],Xt=Mt[Rt.materialIndex];Xt&&Xt.visible&&T.push(A,mt,Xt,Z,Be.z,Rt,O)}}else Mt.visible&&T.push(A,mt,Mt,Z,Be.z,null,O)}}}let pt=A.children;for(let At=0,mt=pt.length;At<mt;At++)Fc(pt[At],O,Z,W)}function zu(A,O,Z,W){let{opaque:q,transmissive:pt,transparent:At}=A;S.setupLightsView(Z),re===!0&&j.setGlobalState(E.clippingPlanes,Z),W&&dt.viewport(st.copy(W)),q.length>0&&Xa(q,O,Z),pt.length>0&&Xa(pt,O,Z),At.length>0&&Xa(At,O,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Vu(A,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Rt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new je(1,1,{generateMipmaps:!0,type:Rt?Yn:cn,minFilter:Li,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let pt=S.state.transmissionRenderTarget[W.id],At=W.viewport||st;pt.setSize(At.z*E.transmissionResolutionScale,At.w*E.transmissionResolutionScale);let mt=E.getRenderTarget(),Mt=E.getActiveCubeFace(),It=E.getActiveMipmapLevel();E.setRenderTarget(pt),E.getClearColor(Y),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),yn&&wt.render(Z);let Ut=E.toneMapping;E.toneMapping=hi;let qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),re===!0&&j.setGlobalState(E.clippingPlanes,W),Xa(A,Z,W),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Xt=0,ge=O.length;Xt<ge;Xt++){let oe=O[Xt],{object:ie,geometry:Ge,material:Tt,group:Ze}=oe;if(Tt.side===ln&&ie.layers.test(W.layers)){let te=Tt.side;Tt.side=Qe,Tt.needsUpdate=!0,Gu(ie,Z,W,Ge,Tt,Ze),Tt.side=te,Tt.needsUpdate=!0,Rt=!0}}Rt===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}E.setRenderTarget(mt,Mt,It),E.setClearColor(Y,at),qt!==void 0&&(W.viewport=qt),E.toneMapping=Ut}function Xa(A,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,pt=A.length;q<pt;q++){let At=A[q],{object:mt,geometry:Mt,group:It}=At,Ut=At.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),mt.layers.test(Z.layers)&&Gu(mt,O,Z,Mt,Ut,It)}}function Gu(A,O,Z,W,q,pt){L!==null&&q.isNodeMaterial&&L.setObject(A,q),A.onBeforeRender(E,O,Z,W,q,pt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,O,Z,W,A,pt),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=Qe,q.needsUpdate=!0,E.renderBufferDirect(Z,O,W,q,A,pt),q.side=Yi,q.needsUpdate=!0,E.renderBufferDirect(Z,O,W,q,A,pt),q.side=ln):E.renderBufferDirect(Z,O,W,q,A,pt),A.onAfterRender(E,O,Z,W,q,pt)}function Hu(A){let O=0;for(let Z of A)Z.texture!==null&&O++;return O}function Cr(A,O,Z){O.isScene!==!0&&(O=un);let W=Lt.get(A),q=S.state.lights,pt=S.state.shadowsArray,At=q.state.version,mt=tt.getParameters(A,q.state,pt,O,Z,S.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(mt),It=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",Gt),It=new Map,W.programs=It,W.programVariants=new Map);let qt=It.get(Mt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===At)return Xu(A,mt),qt}else mt.uniforms=tt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Z,mt),A.onBeforeCompile(mt,E),qt=tt.acquireProgram(mt,Mt),It.set(Mt,qt),W.uniforms=mt.uniforms;let Rt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=j.uniform),Xu(A,mt),W.needsLights=Lm(A),W.lightsStateVersion=At,W.needsLights&&(Rt.ambientLightColor.value=q.state.ambient,Rt.sunLights.value=q.state.sun,Rt.sunLightShadows.value=q.state.sunShadow,Rt.directionalLights.value=q.state.directional,Rt.directionalLightShadows.value=q.state.directionalShadow,Rt.spotLights.value=q.state.spot,Rt.spotLightShadows.value=q.state.spotShadow,Rt.rectAreaLights.value=q.state.rectArea,Rt.ltc_1.value=q.state.rectAreaLTC1,Rt.ltc_2.value=q.state.rectAreaLTC2,Rt.pointLights.value=q.state.point,Rt.pointLightShadows.value=q.state.pointShadow,Rt.hemisphereLights.value=q.state.hemi,Rt.sunShadowMatrix.value=q.state.sunShadowMatrix,Rt.sunShadowCascade.value=q.state.sunShadowCascade,Rt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Rt.spotLightMatrix.value=q.state.spotLightMatrix,Rt.spotLightMap.value=q.state.spotLightMap,Rt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Hu(S.state.lightProbeGridArray),W.currentProgram=qt,W.uniformsList=null,qt}function Cm(A,O,Z,W,q){let pt=Lt.get(A),At=pt.currentProgram.id+","+W+","+q,mt=pt.programVariants.get(At);return mt===void 0?(mt=Cr(A,O,Z),pt.programVariants.set(At,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=q),mt}function Wu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=yr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Xu(A,O){let Z=Lt.get(A);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Im(A,O,Z,W,q){O.isScene!==!0&&(O=un),kt.resetTextureUnits();let pt=O.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,mt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Yt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=C.get(W.envMap||At,Mt),Ut=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!Z.morphAttributes.position,Xt=!!Z.morphAttributes.normal,ge=!!Z.morphAttributes.color,oe=hi;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(oe=E.toneMapping);let ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ge=ie!==void 0?ie.length:0,Tt=Lt.get(W),Ze=S.state.lights;if(re===!0&&(Oe===!0||A!==$)){let le=A===$&&W.id===G;j.setState(W,A,le)}let te=!1,es=!1;W.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ze.state.version||q.isBatchedMesh&&Tt.batching===!1||!q.isBatchedMesh&&Tt.batching===!0||q.isBatchedMesh&&Tt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Tt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Tt.instancing===!1||!q.isInstancedMesh&&Tt.instancing===!0||q.isSkinnedMesh&&Tt.skinning===!1||!q.isSkinnedMesh&&Tt.skinning===!0||q.isInstancedMesh&&Tt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Tt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Tt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Tt.instancingMorph===!1&&q.morphTexture!==null||Tt.envMap!==It||W.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==j.numPlanes||Tt.numIntersection!==j.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==qt||Tt.morphTargets!==Rt||Tt.morphNormals!==Xt||Tt.morphColors!==ge||Tt.morphTargetsCount!==Ge||Tt.numLightProbeGrids!==Hu(S.state.lightProbeGridArray)?te=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==oe)&&(es=!0):(te=!0,Tt.__version=W.version);let He=Tt.currentProgram;(te===!0||es===!0)&&(He=es===!0?Cm(W,O,q,mt,oe):Cr(W,O,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,He,Tt));let qa=!1,Di=!1,ns=!1,Jt=He.getUniforms(),Ne=Tt.uniforms;if(dt.useProgram(He.program)&&(qa=!0,Di=!0,ns=!0),W.id!==G&&(G=W.id,Di=!0),qa||$!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Jt.setValue(k,"projectionMatrix",A.projectionMatrix),Jt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Ae=Jt.map.cameraPosition;Ae!==void 0&&Ae.setValue(k,hn.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&Jt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Jt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Di=!0,ns=!0)}if(Tt.needsLights&&(Ze.state.sunShadowMap.length>0&&Jt.setValue(k,"sunShadowMap",Ze.state.sunShadowMap,kt),Ze.state.directionalShadowMap.length>0&&Jt.setValue(k,"directionalShadowMap",Ze.state.directionalShadowMap,kt),Ze.state.spotShadowMap.length>0&&Jt.setValue(k,"spotShadowMap",Ze.state.spotShadowMap,kt),Ze.state.pointShadowMap.length>0&&Jt.setValue(k,"pointShadowMap",Ze.state.pointShadowMap,kt)),q.isSkinnedMesh){Jt.setOptional(k,q,"bindMatrix"),Jt.setOptional(k,q,"bindMatrixInverse");let le=q.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Jt.setValue(k,"boneTexture",le.boneTexture,kt))}q.isBatchedMesh&&(Jt.setOptional(k,q,"batchingTexture"),Jt.setValue(k,"batchingTexture",q._matricesTexture,kt),Jt.setOptional(k,q,"batchingIdTexture"),Jt.setValue(k,"batchingIdTexture",q._indirectTexture,kt),Jt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Jt.setValue(k,"batchingColorTexture",q._colorsTexture,kt));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&N.update(q,Z,He),(Di||Tt.receiveShadow!==q.receiveShadow)&&(Tt.receiveShadow=q.receiveShadow,Jt.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ne.envMapIntensity.value=O.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=$v()),Di){if(Jt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Tt.needsLights&&Pm(Ne,ns),pt&&W.fog===!0&&ct.refreshFogUniforms(Ne,pt),ct.refreshMaterialUniforms(Ne,W,U,St,S.state.transmissionRenderTarget[A.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let le=y,Ae=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(le.textures[Ae]=Qn.texture,le.min[Ae]=Qn.boundingBox.min,le.max[Ae]=Qn.boundingBox.max,le.resolution[Ae]=Qn.resolution,le.intensity[Ae]=Qn.intensity,Ae++);for(let Qn in le)le[Qn].length=Ae;Ne.probesSH.value=le.textures,Ne.probesMin.value=le.min,Ne.probesMax.value=le.max,Ne.probesResolution.value=le.resolution,Ne.probesIntensity.value=le.intensity}yr.upload(k,Wu(Tt),Ne,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(yr.upload(k,Wu(Tt),Ne,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Jt.setValue(k,"center",q.center),Jt.setValue(k,"modelViewMatrix",q.modelViewMatrix),Jt.setValue(k,"normalMatrix",q.normalMatrix),Jt.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let le=W.uniformsGroups;for(let Ae=0,Qn=le.length;Ae<Qn;Ae++){let Yu=le[Ae];_t.update(Yu,He),_t.bind(Yu,He)}}return He}function Pm(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Lm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,O,Z){let W=Lt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=O,Lt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Z=Lt.get(A);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Z=0){X=A,z=O,V=Z;let W=null,q=!1,pt=!1;if(A){let mt=Lt.get(A);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,mt.__webglFramebuffer),st.copy(A.viewport),Q.copy(A.scissor),xt=A.scissorTest,dt.viewport(st),dt.scissor(Q),dt.setScissorTest(xt),G=-1;return}else if(mt.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(mt.__hasExternalTextures)kt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ut=A.depthTexture;if(mt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(A.width!==Ut.image.width||A.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let It=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[O])?W=It[O][Z]:W=It[O],q=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?W=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[Z]:W=It,st.copy(A.viewport),Q.copy(A.scissor),xt=A.scissorTest}else st.copy(ot).multiplyScalar(U).round(),Q.copy(Et).multiplyScalar(U).round(),xt=Zt;if(Z!==0&&(W=I),dt.bindFramebuffer(k.FRAMEBUFFER,W)&&dt.drawBuffers(A,W),dt.viewport(st),dt.scissor(Q),dt.setScissorTest(xt),q){let mt=Lt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,Z)}else if(pt){let mt=O;for(let Mt=0;Mt<A.textures.length;Mt++){let It=Lt.get(A.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,It.__webglTexture,Z,mt)}}else if(A!==null&&Z!==0){let mt=Lt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,Z)}G=-1};function qu(A){let O=Lt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=de.textureFormatReadable(A.format),O.__typeReadable=de.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Z,W,q,pt,At,mt=0){if(!(A&&A.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);try{let Ut=A.textures[mt],qt=Ut.format,Rt=Ut.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Xt=qu(Ut);if(Xt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&Z>=0&&Z<=A.height-q&&k.readPixels(O,Z,W,q,lt.convert(qt),lt.convert(Rt),pt)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,O,Z,W,q,pt,At,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(O>=0&&O<=A.width-W&&Z>=0&&Z<=A.height-q){let It=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);let Ut=A.textures[mt],qt=Ut.format,Rt=Ut.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Xt=qu(Ut);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(O,Z,W,q,lt.convert(qt),lt.convert(Rt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,It);let oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await $f(k,oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ge),k.deleteSync(oe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(A.image.width*W),pt=Math.floor(A.image.height*W),At=O!==null?O.x:0,mt=O!==null?O.y:0;kt.setTexture2D(A,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,At,mt,q,pt),dt.unbindTexture()},this.copyTextureToTexture=function(A,O,Z=null,W=null,q=0,pt=0){let At,mt,Mt,It,Ut,qt,Rt,Xt,ge,oe=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(Z!==null)At=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Ut=Z.min.y,qt=Z.isBox3?Z.min.z:0;else{let Jt=Math.pow(2,-q);At=Math.floor(A.width*Jt),mt=Math.floor(A.height*Jt),A.isDataArrayTexture?Mt=oe.depth:A.isData3DTexture?Mt=Math.floor(oe.depth*Jt):Mt=1,It=0,Ut=0,qt=0}W!==null?(Rt=W.x,Xt=W.y,ge=W.z):(Rt=0,Xt=0,ge=0);let ie=lt.convert(O.format),Ge=lt.convert(O.type),Tt;O.isData3DTexture?(kt.setTexture3D(O,0),Tt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(kt.setTexture2DArray(O,0),Tt=k.TEXTURE_2D_ARRAY):(kt.setTexture2D(O,0),Tt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Ze=dt.getParameter(k.UNPACK_ROW_LENGTH),te=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),es=dt.getParameter(k.UNPACK_SKIP_PIXELS),He=dt.getParameter(k.UNPACK_SKIP_ROWS),qa=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,oe.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,It),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);let Di=A.isDataArrayTexture||A.isData3DTexture,ns=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Jt=Lt.get(A),Ne=Lt.get(O),Un=Lt.get(Jt.__renderTarget),le=Lt.get(Ne.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Un.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ae=0;Ae<Mt;Ae++)Di&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,q,qt+Ae),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,pt,ge+Ae)),k.blitFramebuffer(It,Ut,It+At,Ut+mt,Rt,Xt,Rt+At,Xt+mt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Lt.has(A)){let Jt=Lt.get(A),Ne=Lt.get(O);dt.bindFramebuffer(k.READ_FRAMEBUFFER,D),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Un=0;Un<Mt;Un++)Di?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,q,qt+Un):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,q),ns?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.__webglTexture,pt,ge+Un):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ne.__webglTexture,pt),q!==0?k.blitFramebuffer(It,Ut,It+At,Ut+mt,Rt,Xt,Rt+At,Xt+mt,k.COLOR_BUFFER_BIT,k.NEAREST):ns?k.copyTexSubImage3D(Tt,pt,Rt,Xt,ge+Un,It,Ut,At,mt):k.copyTexSubImage2D(Tt,pt,Rt,Xt,It,Ut,At,mt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Tt,pt,Rt,Xt,ge,At,mt,Mt,ie,Ge,oe.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,pt,Rt,Xt,ge,oe.width,oe.height,Mt,ie,oe.data):k.texSubImage3D(Tt,pt,Rt,Xt,ge,At,mt,Mt,ie,Ge,oe):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,Rt,Xt,At,mt,ie,Ge,oe.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,Rt,Xt,oe.width,oe.height,ie,oe.data):k.texSubImage2D(k.TEXTURE_2D,pt,Rt,Xt,At,mt,ie,Ge,oe);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,es),dt.pixelStorei(k.UNPACK_SKIP_ROWS,He),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,qa),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Tt),dt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){z=0,V=0,X=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}});function Op(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Fp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Fp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Fp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new fe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Jv,Jb,Bp=ye(()=>{Ji();Jv=new Float64Array(1),Jb=new Int32Array(Jv.buffer)});function Cn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(t),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Oa,Sc,kp=ye(()=>{Ji();Oa=new B;Sc=class i extends Hi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new B,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[v+0]=Cn(_,c,"z","y",r,n),f[v+1]=1-Cn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Cn(_,c,"z","y",r,n),f[v+1]=1-Cn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Cn(_,c,"x","z",r,t),f[v+1]=Cn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Cn(_,c,"x","z",r,t),f[v+1]=1-Cn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Cn(_,c,"x","y",r,t),f[v+1]=1-Cn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Cn(_,c,"x","y",r,t),f[v+1]=1-Cn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function pu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ua(n);return s.colorSpace=Ee,s.anisotropy=4,s}function pi(i=1024){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}function bc(){let t=new Uint8Array(1048576),e=pi(8227);for(let o=0;o<512;o++){let l=(e()-.5)*12;for(let c=0;c<512;c++){let h=4*(o*512+c),u=225+l+(e()-.5)*30;t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}}let n=new ps(t,512,512);n.wrapS=n.wrapT=zi,n.repeat.set(2,1),n.generateMipmaps=!0,n.minFilter=Li,n.magFilter=Re,n.needsUpdate=!0;let s=(o,l,c,h,u=1,d={})=>new dr({name:o,color:l,metalness:c,roughness:h,envMapIntensity:u,roughnessMap:n,...d}),r=(o,l)=>new Vi({name:o,color:l,toneMapped:!1}),a=new _a({name:"Ion glass",color:1654104,metalness:.74,roughness:.14,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.07});return{enamel:s("Ceramic white",15201016,.27,.38),side:s("Pearl steel",11124690,.46,.41),yolk:s("Safety yellow",16759556,.2,.34),amber:s("Orange anodized",15754514,.5,.42),deep:s("Ultramarine blue",1264834,.36,.3),marine:s("Night lacquer",925757,.41,.39),black:s("Carbon",527897,.22,.73),rubber:s("Rubber",1317925,.05,.85),hinge:s("Exposed hinge",5861770,.82,.42,1.35),steel:s("Polished rim",12833759,.92,.285,1.45),alloy:s("Tool steel",3232112,.71,.53),heat:s("Heat shield",4997444,.68,.48),ice:s("Glacial blue",897014,.3,.37),red:s("Decoy",16725275,.29,.37),glass:a,arc:r("Arc light",10090751),sun:r("Sun light",16772196),led:r("Position light",16733225),aqua:r("Indicator",576251),white:r("White-emitting",16121855),mat:s,lamp:r}}function mu(i,t,e,n=!1,s=!1){let r=[],a=[],o=[];for(let c=0;c<i;c++)for(let h=0;h<t;h++){let u=c/(i-1),d=h/(t-1);if(r.push(...e(c,h,u,d)),a.push(u,d),c&&h){let f=(c-1)*t+h-1,p=f+1,_=f+t,m=_+1;n?o.push(f,_,p,p,_,m):o.push(f,p,_,p,m,_)}}let l=new Ce;if(l.setAttribute("position",new xe(r,3)),l.setAttribute("uv",new xe(a,2)),l.setIndex(o),l.computeVertexNormals(),s){let c=l.getAttribute("normal");for(let h=0;h<i;h++){let u=h*t,d=u+t-1,f=Ki().fromBufferAttribute(c,u).add(Ki().fromBufferAttribute(c,d)).normalize();c.setXYZ(u,f.x,f.y,f.z),c.setXYZ(d,f.x,f.y,f.z)}}return l}function Me(i,t=36,e=0,n=_e){return mu(i.length,t+1,(s,r,a,o)=>{let[l,c,h=c,u=0,d=0,f=1]=i[s],p=e+(n-e)*o;return[l,u+c*zp(Math.cos(p),f),d+h*zp(Math.sin(p),f)]},!1,Math.abs(n-e-_e)<.001)}function mi(i,t=1,e=16){return mu(i.length,e*2+1,(n,s,r,a)=>{let[o,l,c,h,u,d=.12]=i[n],f=_e*a,p=(1-Math.cos(f))*.5,_=5*u*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p*p*p-.1036*p**4);return[l+(c-l)*p,h+4*p*(1-p)*d*u+(a<.5?1:-1)*_,t*o]},t<0,!0)}function en(i,t,e,n=0,s=_e,r=.025){let a=Math.min((t-i)*.38,e*.42,r),o=e/2,l=[[i,-o+a],[i+a,-o],[t-a,-o],[t,-o+a],[t,o-a],[t-a,o],[i+a,o],[i,o-a],[i,-o+a]];return mu(l.length,Math.max(4,Math.ceil(60*s))+1,(c,h,u,d)=>{let[f,p]=l[c],_=n+d*s;return[Math.cos(_)*f,Math.sin(_)*f,p]},!1,s===_e)}var _e,nw,Ki,Ba,$n,zp,ws=ye(()=>{Ji();Bp();kp();_e=Math.PI*2,nw=Math.PI/180,Ki=(...i)=>new B(...i),Ba=(i,t)=>{let e=new Ti;return e.name=i,t?.add(e),e};$n=class{byMat=new Map;add(t,e,n=[0,0,0],s=null,r=null){return s&&t.applyMatrix4(new jt().makeRotationFromEuler(new Xn(...s))),r&&t.scale(...r),t.translate(...n),this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push(t),this}block(t,e,n,s,r){return this.add(new Sc(...n,1,s),t,e,r)}rod(t,e,n,s,r=s,a=8){let o=Ki(...n).sub(Ki(...e)),l=Ki(...e).lerp(Ki(...n),.5),c=new pa(r,s,o.length(),a);return c.applyQuaternion(new En().setFromUnitVectors(Ki(0,1,0),o.normalize())),this.add(c,t,l.toArray())}pipe(t,e,n,s=!1){return this.add(new xa(new ur(e.map(r=>Ki(...r)),s),Math.max(14,e.length*6),n,7,s),t)}finish(t,e,{cast:n=!0,receive:s=!0}={}){let r=Ba(t,e);for(let[a,o]of this.byMat){let l=o.map(u=>{if(u.getAttribute("normal")||u.computeVertexNormals(),u.getAttribute("uv")||u.setAttribute("uv",new fe(new Float32Array(u.getAttribute("position").count*2),2)),!u.index){let d=u.getAttribute("position").count,f=d>65534?new Uint32Array(d):new Uint16Array(d);for(let p=0;p<d;p++)f[p]=p;u.setIndex(new fe(f,1))}return u}),c=l.length===1?l[0]:Op(l);if(!c)throw Error("Incompatible shell in "+t);c.computeBoundingSphere();let h=new Ie(c,a);h.name=t+" \xB7 "+a.name,h.castShadow=n&&!a.isMeshBasicMaterial,h.receiveShadow=s&&!a.isMeshBasicMaterial,r.add(h)}return this.byMat.clear(),r}};zp=(i,t)=>Math.sign(i)*Math.abs(i)**t});function Vp(i,t,e){let s=new Uint8Array(32768),r=pi(9048);for(let v=0;v<s.length;v++)s[v]=Math.floor(256*r());let a=new nr(s,32,32,32);a.format=vr,a.wrapS=a.wrapT=a.wrapR=zi,a.minFilter=a.magFilter=Re,a.needsUpdate=!0;let o={field:{value:a},aspect:{value:1},wind:{value:0},amount:{value:0}},l=new _n({name:"Sunlit inversion",uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{SLICES:t==="light"?7:t==="high"?18:11},vertexShader:`
      varying vec2 xy;
      uniform float aspect;
      void main(){
        xy=position.xy;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D field;
      varying vec2 xy;
      uniform float wind;
      uniform float amount;

      float density(vec3 p) {
        vec3 q=p*vec3(.17,.088,.096)+vec3(wind,.42,.31+wind*.165);
        float n=texture(field,q).r*.57
          +texture(field,q*2.23+vec3(.57,.31,.069)).r*.27
          +texture(field,q*4.91).r*.116
          +texture(field,q*11.31).r*.044;
        float height=.104*sin(p.x*7.6+.3)+.044*sin(p.x*15.);
        vec3 local=p-vec3(0.,height,0.);
        float edge=dot(local,local*vec3(1.35,1.45,1.28));
        return clamp((.741-edge+(n-.42)*1.55)*1.65,0.,1.);
      }
      void main(){
        float edge=(1.-smoothstep(.67,.991,abs(xy.x)))*(1.-smoothstep(.61,.985,abs(xy.y)));
        if(edge<.001)discard;
        vec4 sum=vec4(0.);
        for(int i=0;i<SLICES;i++){
          float z=(float(i)+.5)*(2./float(SLICES))-1.;
          vec3 p=vec3(xy,z);
          float d=density(p);
          if(d>.002){
            float light=clamp(.36+1.1*(d-density(p+vec3(.118,.165,-.127)))+.39*p.y+.14*p.x,.04,1.);
            vec3 shade=mix(vec3(.184,.302,.509),vec3(.703,.84,1.),light);
            shade=mix(shade,vec3(1.0,.883,.728),smoothstep(.68,1.,light)*.87);
            float a=1.-exp(-d*12./float(SLICES));
            sum+=vec4(shade*a,a)*(1.-sum.a);
          }
          if(sum.a>.996)break;
        }
        gl_FragColor=vec4(sum.rgb/max(sum.a,.001),sum.a*amount*edge);
        #include <colorspace_fragment>
      }`}),c=t==="light"?380:t==="high"?1152:616,h=new je(c,Math.round(c*.47),{depthBuffer:!1,stencilBuffer:!1}),u=new fs,d=new gs,f=new Ii(2,2);l.transparent=!1,o.amount.value=1;let p=new Ie(f,l);p.frustumCulled=!1,u.add(p);let _=new _n({name:"Mist composite",transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{map:{value:h.texture},aspect:o.aspect,gain:{value:0}},vertexShader:`
      varying vec2 coord;
      uniform float aspect;
      void main(){
        coord=uv;
        gl_Position=vec4(position.x*.715,position.y*.336*aspect,0.,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D map;
      uniform float gain;
      void main(){
        gl_FragColor=texture2D(map,coord);
        gl_FragColor.a*=gain;
        #include <colorspace_fragment>
      }`}),m=new Ie(f,_);m.frustumCulled=!1,m.renderOrder=150,m.visible=!1,i.add(m);let g=-1/0;return(v,b,y,T=!1)=>{let S=v?.l?.veil?Te((v.dt/v.l.speed+.75)/.41):0,x=v?.known?Te(v.age/220):0;if(_.uniforms.gain.value=S*(1-x),o.aspect.value=y,m.visible=T||_.uniforms.gain.value>.003,m.visible&&Math.abs(b-g)>=(t==="high"?10:31)){g=b,o.wind.value=b%1e6*13e-6;let M=e.getRenderTarget(),R=e.getClearColor(new zt),E=e.getClearAlpha();e.setRenderTarget(h),e.setClearColor(0,0),e.render(u,d),e.setRenderTarget(M),e.setClearColor(R,E)}}}var Gp=ye(()=>{Ji();ws();mn()});function Kv(i,t){i.add(Me([[-1.69,.07,.115,.045],[-1.58,.16,.24,.04],[-1.3,.195,.32,.02,0,.66],[-.93,.23,.425,.006,0,.67],[-.38,.267,.51,-.026,0,.62],[.25,.29,.48,-.044,0,.63],[.81,.244,.401,-.03,0,.78],[1.4,.19,.29,-.003,0,.73],[1.9,.118,.15,.026],[2.22,.028,.036,.06],[2.24,.001,.001,.066]],44),t.marine),i.add(Me([[-1.52,.123,.2,.075],[-1.12,.205,.367,.07,0,.63],[-.85,.21,.42,.107,0,.7],[-.39,.23,.488,.132,0,.72],[.07,.235,.47,.116,0,.76],[.67,.203,.408,.088],[1.2,.147,.334,.072],[1.393,.16,.301,.064]],44,-1.92,1.92),t.enamel),i.add(Me([[-1.45,.09,.12,-.026],[-.76,.2,.39,-.113,0,.67],[-.02,.18,.37,-.177,0,.79],[.82,.13,.3,-.163],[1.67,.05,.12,-.094],[1.96,.005,.02,-.05]],26,1.3,_e-1.3),t.black),i.add(Me([[-.91,.015,.04,-.29],[.13,.047,.158,-.333],[.68,.039,.142,-.29],[1.55,.017,.051,-.136],[1.74,.002,.01,-.09]],24),t.side),i.add(Me([[1.393,.16,.301,.064],[1.439,.161,.297,.063]],44,-1.92,1.92),t.marine),i.add(Me([[1.439,.161,.297,.063],[1.62,.159,.253,.056],[1.87,.124,.184,.057],[2.13,.065,.094,.068],[2.253,.028,.042,.07],[2.282,.001,.001,.07]],44,-1.92,1.92),t.yolk),i.add(Me([[-1.21,.082,.24,.258],[-.79,.158,.265,.282],[-.22,.23,.302,.28],[.35,.239,.285,.28],[.98,.128,.168,.217],[1.47,.002,.035,.187]],40),t.black),i.add(Me([[-.9,.071,.18,.307],[-.6,.158,.238,.303],[-.21,.24,.285,.291],[.16,.278,.292,.285],[.48,.245,.285,.26],[.93,.166,.203,.214],[1.32,.044,.095,.203],[1.38,.001,.015,.2]],44),t.glass),i.add(Me([[-.58,.164,.245,.303],[-.52,.18,.251,.301]],26,-1.62,1.62),t.steel),i.add(Me([[-1.55,.018,.038,.24],[-1.33,.087,.091,.29],[-1.02,.113,.141,.34],[-.71,.123,.151,.357],[-.39,.062,.098,.424],[-.27,.005,.043,.469]],24),t.deep),i.add(Me([[-1.351,.082,.093,.294],[-1.368,.002,.002,.295]],20),t.black);for(let e=0;e<4;e++)i.block(t.black,[-1.162+.099*e,.433+e*.011,0],[.051,.019,.147],.008,[0,0,.1]);for(let e of[-1,1]){i.add(Me([[-1.51,.026,.02,.09],[-.74,.093,.185,.086,0,.62],[.045,.085,.138,.057,0,.65],[.765,.061,.09,.055],[1.03,.002,.008,.042]],24),t.deep,[0,0,e*.38]),i.pipe(t.aqua,[[-.94,.078,e*.55],[-.35,.062,e*.559],[.22,.055,e*.51],[.62,.052,e*.468]],.014),i.pipe(t.hinge,[[1.05,.089,e*.364],[1.393,.073,e*.304],[1.62,.067,e*.26],[1.87,.066,e*.191]],.012),i.pipe(t.white,[[1.41,.07,e*.31],[1.63,.063,e*.26],[1.79,.064,e*.218]],.009);for(let s=0;s<4;s++)i.block(t.hinge,[-.64+.133*s,.111,e*.553],[.065,.035,.022],.006,[0,0,.27]);let n=(s,r)=>i.add(mi(s.map(([a,...o])=>[.78*a,...o]),e),r);n([[.22,1.637,.94,-.088,.127],[.451,1.58,.792,-.086,.098],[.554,1.51,.674,-.079,.092],[.667,1.454,.617,-.072,.073],[.718,1.36,.79,-.07,.003]],t.enamel),n([[.55,1.513,.652,-.079,.106],[.596,1.498,.63,-.077,.102]],t.deep),n([[.599,1.493,.628,-.076,.097],[.656,1.469,.597,-.074,.091],[.668,1.439,.612,-.073,.065],[.719,1.02,.747,-.07,.005]],t.yolk)}i.rod(t.black,[-1.542,.036,0],[-1.732,.03,0],.138,.121,22),i.rod(t.arc,[-1.72,.03,0],[-1.742,.03,0],.087,.09,22)}function jv(i,t,e){let n=mi([[.18,.77,-1.35,0,.287],[.53,.784,-1.45,.027,.236],[.99,.685,-1.64,.05,.219],[1.26,.615,-1.737,.082,.189],[1.4,.543,-1.785,.099,.182],[1.745,.318,-1.85,.138,.151],[1.909,.21,-1.882,.151,.141],[1.984,.157,-1.896,.161,.133],[2.39,-.126,-1.908,.217,.115],[2.46,-.175,-1.92,.229,.104],[2.66,-.362,-1.929,.285,.072],[2.696,-.39,-1.89,.3,.001]],e,24);for(let[s,r,a]of[[0,3,t.enamel],[3,5,t.deep],[5,6,t.enamel],[6,7,t.marine],[7,8,t.enamel],[8,11,t.yolk]]){let o=n.clone();o.setIndex(new fe(n.index.array.slice(288*s,288*r),1)),i.add(o,a)}i.add(mi([[1.286,-1.347,-1.826,.067,.121],[1.695,-1.518,-2.067,.088,.097],[2.32,-1.671,-2.122,.17,.053],[2.425,-1.75,-2.07,.193,.002]],e),t.marine),i.add(mi([[2.33,-1.693,-2.121,.169,.071],[2.579,-1.743,-2.093,.246,.029],[2.661,-1.822,-1.991,.282,.003]],e),t.hinge),i.add(mi([[2.58,-.28,-2.02,.23,.132],[2.676,-.419,-2.047,.345,.152],[2.79,-.837,-2.091,.616,.122],[2.897,-1.522,-2.116,.955,.066],[2.91,-1.568,-2.11,.981,.01]],e),t.deep),i.add(mi([[2.876,-1.38,-2.109,.888,.093],[2.917,-1.567,-2.12,.986,.063],[2.955,-1.817,-2.128,1.099,.036],[2.96,-1.858,-2.127,1.11,.002]],e),t.yolk),i.pipe(e===1?t.led:t.arc,[[-.35,.307,2.661*e],[-.63,.474,2.747*e],[-.833,.611,2.785*e]],.03),i.add(mi([[.29,-.58,-1.653,.19,.137],[.344,-.708,-1.751,.375,.153],[.436,-1.19,-1.914,.755,.117],[.52,-1.698,-2.021,1.122,.06],[.531,-1.74,-2.02,1.152,.004]],e),t.marine),i.add(mi([[.475,-1.443,-1.99,.928,.115],[.497,-1.56,-2.011,1.01,.103]],e),t.ice),i.add(mi([[.501,-1.575,-2.012,1.024,.1],[.533,-1.73,-2.027,1.16,.069],[.542,-1.78,-2.034,1.19,.003]],e),t.enamel),i.pipe(t.black,[[.35,.139,1.38*e],[.028,.176,1.86*e],[-.403,.293,2.508*e]],.012),i.pipe(t.hinge,[[-1.414,.16,1.39*e],[-1.524,.171,1.82*e],[-1.737,.234,2.412*e]],.018);for(let s=0;s<6;s++){let r=1.406+s*.083;i.block(t.black,[-.264-s*.071,.218+s*.004,r*e],[.4,.016,.041],.007,[0,-.25*e,.019])}}function Qv(i,t,e,n){let s=[-.073,.007,.994*e],r=(a,o,l=0,c=_e,h=36)=>i.add(Me(o,h,l,l+c),a,s);r(t.black,[[-2.069,.02],[-2.058,.264],[-1.992,.304],[-1.63,.353],[-1.271,.413],[-.83,.385],[-.27,.331],[.631,.309],[1.15,.335],[1.16,.004]]),r(t.enamel,[[-1.745,.345],[-1.638,.386],[-1.313,.411],[-.884,.398],[-.365,.35],[.245,.315],[.721,.356],[1.054,.368],[1.17,.363]]),r(t.hinge,[[1.112,.358],[1.148,.381],[1.207,.379],[1.229,.36],[1.23,.326],[1.168,.308],[1.137,.313]]),r(t.black,[[1.179,.32],[1.093,.319],[1.089,.003]]),r(t.ice,[[1.09,.367],[1.114,.386],[1.126,.384],[1.138,.373]]),r(t.yolk,[[.615,.365],[.712,.377],[1.034,.388],[1.089,.367]]),r(t.marine,[[.517,.346],[.532,.354],[.562,.353],[.606,.366],[.617,.365]]),r(t.deep,[[-1.633,.391],[-1.32,.429],[-1.07,.43],[-.83,.406],[-.8,.399]]),r(t.alloy,[[-1.803,.328],[-1.769,.376],[-1.715,.369],[-1.634,.397],[-1.617,.388]]),r(t.heat,[[-2.114,.269],[-1.981,.333],[-1.802,.358],[-1.759,.346]]),r(t.arc,[[-1.945,.356],[-1.871,.366]]),r(t.steel,[[-2.158,.243],[-2.139,.289],[-2.076,.313],[-2.054,.309]]),r(t.black,[[-2.059,.12],[-2.147,.229],[-2.151,.247]]),r(t.white,[[-2.16,0],[-2.17,.158],[-2.138,.224]]);for(let a=0;a<14;a++){let o=a*_e/14;r(a%2?t.hinge:t.heat,[[-2.133,.298],[-2.101,.315],[-1.967,.35]],o,.32,4),r(t.hinge,[[-1.871,.362],[-1.799,.38]],o,.38,4),a%2===0&&r(t.black,[[-1.055,.436],[-.888,.427],[-.816,.414]],o,.23,4)}for(let a=0;a<14;a++){let o=a*_e/14;n.block(t.hinge,[.062,.194*Math.cos(o),.194*Math.sin(o)],[.063,.247,.035],.012,[o,-.48,0])}n.add(Me([[-.027,.128],[.003,.119],[.09,.089],[.151,.054],[.173,.005]],24),t.steel),n.add(Me([[.082,.096],[.119,.081],[.134,.072]],24),t.black),n.add(Me([[.108,.084],[.13,.077]],24),t.sun);for(let a=0;a<7;a++){let o=-.727+.093*a;i.block(t.marine,[o,.335,1.104*e],[.039,.055,.153],.01,[e*.293,0,-.213])}for(let a=0;a<3;a++){let o=1.22+a*.263;i.rod(t.black,[-.44,.007+.354*Math.cos(o),e*(.994+.354*Math.sin(o))],[.41,.007+.328*Math.cos(o),e*(.994+.328*Math.sin(o))],.019)}for(let a of[0,.6,-.6,1.23,1.8,2.45,3.14,3.78,4.45,5.1]){let o=c=>.994*e+Math.sin(c)*.37,l=.007+.37*Math.cos(a);i.rod(t.black,[1.055,l,o(a)],[1.073,l,o(a)],.011,.012)}}function ty(i,t){let e=pu(512,256,(s,r,a)=>{s.fillStyle="#112946",s.transform(1,0,-.19,1,45,0),s.beginPath(),s.moveTo(22,18),s.lineTo(466,18),s.lineTo(405,63),s.lineTo(22,63),s.fill(),s.font="900 228px Race",s.fillText("09",26,234),s.fillRect(255,92,26,138),s.fillRect(301,92,10,138),s.fillStyle="#fd6507",s.fillRect(331,92,51,138)}),n=t.mat("Tail number",16777215,.13,.5,1,{map:e,alphaTest:.32,alphaToCoverage:!0,side:ln,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});for(let s of[1,-1])i.add(ey(s),n)}function ey(i){let t=new Ii(.686,.348,16,6),e=t.getAttribute("position");for(let n=0;n<e.count;n++){let s=2.188-e.getY(n),r=i*e.getX(n)-.745,a=(s-1.984)/.406,o=(.157-.283*a-r)/(2.053-.271*a),l=.133-.018*a,c=.161+.056*a+.48*o*(1-o)*l+5*l*(.2969*Math.sqrt(o)-.126*o-.3516*o**2+.2843*o**3-.1036*o**4);e.setXYZ(n,r,c+.004,s*i)}return t.computeVertexNormals(),t}function wc(i){let t=Ba("K-09 Kestrel"),e=new $n,n=[],s=[];Kv(e,i);let r=pu(128,128,(u,d,f)=>{let p=u.createRadialGradient(64,64,2,64,64,64);p.addColorStop(0,"#fffffe"),p.addColorStop(.21,"rgba(28,217,255,.94)"),p.addColorStop(.43,"rgba(14,136,255,.38)"),p.addColorStop(1,"rgba(0,39,229,0)"),u.fillStyle=p,u.fillRect(0,0,d,f)}),a=new lr({name:"Turbine glare",map:r,blending:vs,depthWrite:!1,transparent:!0,opacity:.82,toneMapped:!1});for(let u of[1,-1]){jv(e,i,u);let d=new $n;Qv(e,i,u,d);let f=d.finish("Variable inlet",t,{cast:!1});f.position.set(1.046,.007,.994*u),n.push(f);let p=new oa(a);p.position.set(-2.285,.007,.994*u),p.scale.set(1.3,1.3,1),t.add(p),s.push(p)}ty(e,i);let l=e.finish("Airframe",t).children.map(u=>[u,u.material]),c=new Map([[i.enamel,i.hinge],[i.deep,i.red],[i.yolk,i.red],[i.sun,i.led],[i.arc,i.led],[i.aqua,i.led],[i.white,i.led],[i.ice,i.amber]]),h=!1;return{root:t,update:u=>{n[0].rotation.x=u*.041,n[1].rotation.x=-u*.041;let d=1.14+.075*Math.sin(.0241*u)+.081*Math.sin(.0159*u);for(let f of s)f.scale.set(d,d,1)},match(u){if(u!==h){h=u;for(let[d,f]of l)d.material=u&&c.has(f)?c.get(f):f;a.color.setHex(u?16726292:16777215)}}}}var gu=ye(()=>{Ji();ws()});function Hp(i){let t=Ba("Collet MK IX"),e=new $n,n=new $n,s=new $n,r=i.lamp("Latch perimeter",16768068);e.add(en(1.024,1.229,.18),i.marine),e.add(en(1.168,1.244,.158),i.hinge,[0,0,-.065]),e.add(en(1.036,1.116,.093),i.black,[0,0,.078]),e.add(en(1.011,1.04,.115),i.steel,[0,0,.094]),e.add(en(.999,1.014,.029),r,[0,0,.154]),e.add(en(1.094,1.119,.026),i.ice,[0,0,.142]);let a=16;for(let c=0;c<a;c++){let h=(c-.5)*_e/a,u=c*_e/a,d=_e/a,f=c%4===0;e.add(en(1.126,1.254,.227,h+.023,d-.046),f?i.deep:i.enamel,[0,0,.047]),e.add(en(1.18,1.212,.011,h+.06,d-.12),f?r:i.marine,[0,0,.163]);for(let p of[-1,1]){let _=u+p*.146;e.rod(i.hinge,Ac(1.161,_,.157),Ac(1.161,_,.173),.015,.013,8)}f?(e.add(en(1.205,1.333,.221,u-.057,.114),i.black,[0,0,-.01]),e.block(i.yolk,Ac(1.28,u,.155),[.194,.117,.09],.018,[0,0,u]),e.block(i.white,Ac(1.275,u,.203),[.11,.031,.018],.007,[0,0,u])):e.add(en(1.223,1.256,.02,u-.11,.12),i.side,[0,0,.165]),n.add(en(.93,.977,.046,u+.01,d-.036),c%4===0?r:i.steel,[0,0,.025]),n.add(en(.952,.992,.028,u+.036,.081),c%2?i.black:i.marine,[0,0,.047]),s.add(en(1.319,1.339,.032,h+.087,d-.11),c%2?i.marine:i.hinge,[0,0,-.098]),s.add(en(1.331,1.365,.064,h+.067,.063),c%4?i.enamel:i.ice,[0,0,-.08])}for(let c of[-1,1]){let h=(u,d,f)=>[c*u,d,f];e.rod(i.deep,h(.687,-1.012,-.078),h(1.229,-1.735,-.238),.083,.127,8),e.rod(i.steel,h(.796,-.973,-.228),h(1.35,-1.771,-.346),.038,.073,12),e.rod(i.marine,h(.736,-1.058,-.078),h(1.115,-1.53,-.201),.089,.117,8),e.rod(i.yolk,h(1.04,-1.436,-.175),h(1.078,-1.484,-.19),.121,.125,8),e.rod(i.enamel,h(.922,-.86,-.09),h(1.484,-1.662,-.24),.067,.112,8),e.rod(i.marine,h(1.097,-1.56,-.071),h(1.4,-1.57,-.107),.086,.081),e.block(i.hinge,h(1.315,-1.74,-.166),[.52,.206,.63],.055),e.block(i.marine,h(1.31,-1.9,-.155),[.382,.168,.55],.03),e.rod(i.steel,h(1.26,-1.835,-.16),h(1.26,-4,-.16),.09,.08),e.rod(i.black,h(1.409,-1.815,-.16),h(1.414,-4,-.16),.028,.029),e.rod(i.alloy,h(1.27,-1.81,-.16),h(2.76,-4,-.24),.018),e.rod(i.hinge,h(1.112,.532,-.17),h(6.1,3.53,-1.4),.012),e.rod(i.marine,h(.959,.793,-.17),h(6.1,3.53,-1.4),.008),e.rod(i.black,h(1.091,.629,-.17),h(1.686,.959,-.32),.047,.022),e.rod(i.ice,h(1.603,.907,-.301),h(1.74,.996,-.341),.037,.023)}e.finish("Fixed spar",t,{cast:!1});let o=n.finish("Iris",t,{cast:!1}),l=s.finish("Halo",t,{cast:!1});return{root:t,update(c,h=0,u=!1,d=!1){let f=pn(h);o.rotation.z=d?0:c*24e-5+f*.43,l.rotation.z=d?.21:-c*19e-5-f*.5;let p=.962-.101*Math.sin(Kt(h)*Math.PI);o.scale.setScalar(p),r.color.setHex(u?16744549:h>0&&h<.94?7208926:16767553)}}}function ny(i){let t=new $n,e=(n,s,r)=>[n,s,r];for(let n of[-1,1]){t.rod(i.alloy,e(.44*n,-14,.23),e(.253*n,2.29,.16),.141,.102),t.rod(i.marine,e(.46*n,-14,-.39),e(.25*n,2.36,-.27),.134,.071),t.rod(i.hinge,e(n*.35,-4,0),e(n*3.46,-15,0),.046),t.rod(i.hinge,e(n*.233,2.1,.15),e(n*3.74,-15,-.2),.025),t.rod(i.marine,e(n*.249,2.314,-.159),e(n*.18,3.553,-.2),.06,.032),t.rod(i.hinge,e(n*.187,3.26,-.16),e(n*.172,4.31,-.13),.019),t.rod(i.led,e(n*.172,4.27,-.13),e(n*.172,4.36,-.13),.029);for(let s=0;s<13;s++){let r=-2.53-s*.97;t.rod(i.side,e(n*(.318+.009*s),r,.2),e(-n*(.337+.009*s),r-1,.215),.046,.048)}}t.block(i.marine,[0,0,0],[1,4.89,.844],.129),t.block(i.deep,[0,.04,.338],[.926,4.16,.262],.086),t.block(i.enamel,[0,2.35,.01],[1.24,.456,1.119],.144),t.block(i.marine,[0,2.539,.01],[1.071,.26,1.107],.051),t.block(i.enamel,[0,-2.293,.01],[1.017,.524,1.071],.14),t.block(i.ice,[0,-2.205,.296],[1.098,.133,.528],.042),t.block(i.sun,[0,2.427,.581],[.744,.081,.041],.01);for(let n=0;n<4;n++)for(let s of[-1,1])t.block(n===0?i.yolk:i.enamel,[.174*s,.656-.5*n,.477],[.48,.148,.036],.019,[0,0,-.65*s]);return t.finish("Timing mast",null,{cast:!1,receive:!1})}function Wp(i,t){let e=ny(i),n=[],s=e.children.map(l=>{let c=new ca(l.geometry,l.material,6);return c.name="Masts \xB7 "+l.material.name,t.add(c),c});for(let l=0;l<3;l++)for(let c of[-1,1]){let h=new Fe;h.rotation.y=-c*.37,n.push({g:h,j:l,s:c})}let r=0,a=new $n;a.add(Me([[-2,.005],[-1.77,.304],[-1.24,.562],[-.46,.714],[.405,.686],[1.11,.525],[1.58,.282],[1.732,.003]],28),i.enamel),a.add(Me([[-1.34,.565],[-1.128,.655],[-.928,.656]],28),i.deep),a.add(Me([[.637,.68],[.745,.661]],28),i.yolk),a.block(i.marine,[0,-.712,0],[1.01,.31,.313],.101),a.block(i.ice,[.19,-.728,.16],[.55,.081,.06],.011);for(let l=0;l<4;l++)a.block(i.deep,[-1.682,.434*Math.cos(l*_e/4),.434*Math.sin(l*_e/4)],[.54,.657,.064],.031,[l*_e/4,0,-.32]);let o=a.finish("Marshals",t,{cast:!1,receive:!1});return(l,c,h,u,d,f=!1)=>{if(u!==r){r=u,n.forEach(({g,j:v,s:b},y)=>{let T=18+23*v+(b<0?4:0),S=Kt(u,.62,1.7)*.63,x=(h+T)/h,M=[.895,.67,.538][v]+b*.027;g.position.set(b*M*c*x,(-.29-.088*v)*c*x/u,-T),g.scale.setScalar(x*.895/(1+.72*v)*d/S),g.updateMatrix();for(let R of s)R.setMatrixAt(y,g.matrix)});for(let g of s)g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere()}let p=Math.sin(l*5e-5);o.visible=!f||u>=1.44;let _=f?.429+.037*p:.129+.202*p,m=f?.738:.68;o.position.set(_*c*5,c*5*m/u,-h*4),o.scale.setScalar(1.17*d),o.rotation.y=-.44}}var Ac,Xp=ye(()=>{Ji();ws();mn();Ac=(i,t,e)=>[i*Math.cos(t),i*Math.sin(t),e]});function Jn(i,t){let e=i.slope/58,n=xu(t/i.speed)/Math.hypot(1,e);return{x:n*i.dir,y:n*e}}function qp(i,t){let n=new Float32Array(90),s=new Float32Array(120),r=[],a=new Ce;for(let c=0;c<15;c++){let h=c/14,u=(1-h)**1.75;for(let d=0;d<2;d++){let f=c*6+d*3;n[f]=-2.2-h*3.68,n[f+1]=(d===0?-1:1)*(.158-.114*h),n[f+2]=.994*t,s.set([.33+.66*u,.84+.16*u,1,u*.74],(c*2+d)*4)}if(c){let d=c*2;r.push(d-2,d-1,d,d,d-1,d+1)}}a.setIndex(r),a.setAttribute("position",new fe(n,3)),a.setAttribute("color",new fe(s,4));let o=new Vi({name:"Exhaust",vertexColors:!0,transparent:!0,depthWrite:!1,side:ln,blending:vs,toneMapped:!1,forceSinglePass:!0}),l=new Ie(a,o);return i.add(l),o}function iy(i){let t=pi(2105),e=new Float32Array(546);for(let r=0;r<e.length;r+=3)e[r]=t()*25-12.5,e[r+1]=t()*18-9,e[r+2]=t()*6-4;let n=new Ce;n.setAttribute("position",new fe(e,3));let s=new ha(n,new hr({size:.021,color:16776426,opacity:.47,transparent:!0,depthWrite:!1,toneMapped:!1}));return s.name="Ice crystals",i.add(s),s}function sy(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i})}function ry(i){let t=new ke(i);return t.colorSpace=Ee,t.needsUpdate=!0,t}function ay(i){let t=[];for(let n=0;n<6;n++){let s=document.createElement("canvas");s.width=s.height=384;let r=s.getContext("2d");if(n===2||n===3)r.fillStyle=n===2?"#76a6ce":"#42536a",r.fillRect(0,0,384,384),n===2&&(r.fillStyle="#fff5da",r.fillRect(110,0,56,384),r.fillRect(174,0,11,384));else{r.drawImage(i,0,0,384,384);let a=n===0?70:295;r.fillStyle="rgba(11,26,42,.86)",r.fillRect(a,0,21,384),r.fillStyle="white",r.fillRect(a+22,122,7,151),r.fillRect(0,140,384,6)}t.push(s)}let e=new ms(t);return e.colorSpace=Ee,e.needsUpdate=!0,e}async function Yp(i,t="auto",e=null){let n=await sy(document.getElementById("basin").href),s=new vc({canvas:i,context:e,powerPreference:"high-performance",alpha:!1,antialias:!0,stencil:!1,depth:!0,preserveDrawingBuffer:!1});s.outputColorSpace=Ee,s.toneMapping=wa,s.toneMappingExposure=1.09,s.shadowMap.enabled=!0,s.shadowMap.type=xs,s.shadowMap.autoUpdate=!0;let r=new fs,a=new qe(38,1,.12,310),o=ry(n);r.background=o,r.environment=ay(n),r.fog=new ra(9617116,.009);let l=new ya(12377087,12043487,.69),c=new pr(16769197,3.57);c.position.set(6.2,8.6,3.4),c.castShadow=!0;let h=t==="light"?512:t==="high"?1536:768;c.shadow.mapSize.set(h,h),Object.assign(c.shadow.camera,{near:.05,far:28,left:-3.95,right:3.95,top:3.95,bottom:-3.95}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-27e-5,c.shadow.normalBias=.012,c.shadow.radius=2.1;let u=new pr(10936575,2.25);u.position.set(-4,1,-5);let d=new Sa(5627135,0,5,1.1);d.position.set(0,.4,.74),r.add(l,c,c.target,u,d);let f=bc(),p=Hp(f),_=wc(f),m=Vp(r,t,s),g=[qp(_.root,-1),qp(_.root,1)];r.add(p.root,_.root);let v=Wp(f,r),b=iy(r),y=1,T=13,S=!1,x=1,M=1,R=0,E=0,P=!1,L=1;function I(X){t!=="auto"||X===P||(P=X,D(R,E,L))}function D(X,G,$){y=X/G,S=y<1.09,R=X,E=G,L=$,M=Math.min($,2,Math.sqrt((t==="high"?3628800:t==="light"||P?97e4:1824e3)/(X*G))),s.setPixelRatio(M),s.setSize(X,G,!1);let Q=Kt(38/y*1.666,31,58);a.aspect=y,a.fov=Q,T=In/(y*Math.tan(Q*Math.PI/360)),a.position.set(0,0,T),a.updateProjectionMatrix();let xt=y/(n.width/n.height);o.repeat.set(Math.min(xt,1),Math.min(1/xt,1)),o.offset.set((1-o.repeat.x)*.5,(1-o.repeat.y)*.5);let Y=In*.2*(T-Tc)/T;p.root.scale.setScalar(Y),p.root.position.z=Tc,x=Kt(1.12/y,.62,1.48),r.fog.density=.008*Math.min(1.4,13/T)}function F(X){let{ambient:G,mode:$,quiet:st,frame:Q}=X,xt=st?0:G,Y=_.root,at=$==="home"||$==="finish"||$==="help"||$==="pair"||$==="loading",ut=$==="finish",U=Q?.phase==="run"&&!at&&Q.l,rt=!!U&&Q.l.trap,Ft=U&&Q.known&&Q.points>0?Q.age:0,ot=Ft>0?Kt(Ft/597):0;_.match(rt),_.update(xt),p.update(xt,ot,rt,st),p.root.visible=$!=="wall",p.root.rotation.set(0,0,0),p.root.position.set(0,0,Tc),p.root.scale.setScalar(In*(U?Q.l.w/Q.l.speed:.2)*(T-Tc)/T);for(let Et of g)Et.color.setHex(rt?16734037:16777215),Et.opacity=at?.64:.97;if(Y.visible=!1,c.castShadow=!0,d.intensity=ot?8*(1-Te(ot)):0,at){let Et=(S?1.51:1.394)*(ut?.677:1),Zt=S?.34:ut?.214:.05;Y.visible=!0,Y.scale.setScalar(Et*Kt(1.67/y,.77,1.09)),Y.position.set(ut?In*.514:S?-.12:In*.246,In/y*Zt+Math.sin(xt*.00142)*.088,-.24);let Ot=xt*36e-5;Y.rotation.set(-.556+Math.sin(Ot*1.8)*.087,-2.49+Math.sin(Ot)*.085,-.127+Math.cos(Ot*1.4)*.046,"YXZ"),p.root.position.set(In*1.29,-In/y*.31,-10.4),p.root.scale.setScalar(4.23),p.root.rotation.set(-.08,.52,-.11),S&&(p.root.position.set(In*.6,0,-11),p.root.scale.setScalar(5.72))}else if(U){let{l:Et,dt:Zt,hidden:Ot}=Q,me=Et.dir,re=Jn(Et,Zt),Oe=st?0:ot*ot,ae=me>0?0:Math.PI,hn=Kt(1.72/y,.58,1.52)*.573;Y.visible=Ot<.982&&Math.abs(re.x)<1.66,Y.scale.setScalar(hn*(1-Ot*.39)),Y.position.set(re.x*In,(-re.y+Oe*.69)*In,Oe*2.54),Y.rotation.set(.465*me+.086*Math.sin(xt*.00349)+Oe*1.67,-ae-.171*me,-Math.atan(Et.slope/58)+Oe*.68,"YXZ"),st&&(Y.rotation.x=me*.32)}Y.visible&&(c.target.position.copy(Y.position),c.position.set(Y.position.x+6.2,Y.position.y+8.6,Y.position.z+3.4)),b.position.set(Math.sin(xt*43e-5)*1.9,Math.cos(xt*19e-5)*.67,0),v(xt,In,T,y,x,at),m(U?Q:null,xt,y,$==="loading"),s.render(r,a)}function z(){let X=s.info;return{draws:X.render.calls,triangles:X.render.triangles,textures:X.memory.textures,geometry:X.memory.geometries,programs:X.programs?.length,canvas:[i.width,i.height],deviceScale:M}}D(Math.max(1,i.clientWidth),Math.max(1,i.clientHeight),devicePixelRatio),F({ambient:0,mode:"loading",quiet:!1}),await s.compileAsync(r,a);function V(){s.dispose(),s.getContext().isContextLost()||s.forceContextLoss()}return{render:F,size:D,stats:z,tune:I,dispose:V}}var In,Tc,xu,ka=ye(()=>{Ji();ws();Gp();gu();Xp();mn();In=8,Tc=-2.1,xu=i=>i-.32*Te((-i-.73)/.27)});function oy(i){let{width:t,height:e,rgba:n}=i,s=t,r=-1,a=e,o=-1;for(let d=0;d<e;d++){let f=0,p=t-1,_=d*t*4+3;for(;f<t&&!n[_+4*f];)f++;if(f!==t){for(;p>f&&!n[_+4*p];)p--;f<s&&(s=f),p>r&&(r=p),d<a&&(a=d),o=d}}if(r<s||o<a)throw Error("Empty airframe projection");let l=Math.max(0,Math.floor(s/2)*2-10),c=Math.max(0,Math.floor(a/2)*2-10),h=Math.min(t,Math.ceil((r+1)/2)*2+10),u=Math.min(e,Math.ceil((o+1)/2)*2+10);return{left:l,top:c,width:h-l,height:u-c}}function $p(i,t,e,n){let{left:s,top:r,fullWidth:a,fullHeight:o}=t.projection,l=e/a,c=n/o;i.drawImage(t,(s-a*.5)*l,(r-o*.5)*c,t.width*l,t.height*c)}function ly(i,t,e,n,s,r,a){let o=t.obj,l=o.geometry,c=l.index.array,h=o.matrixWorld.elements,u=o.material,d=u.color.getHex(),f=d>>16&255,p=d>>8&255,_=d&255,m=u.isMeshBasicMaterial,g=u.metalness||0,v=u.name==="Ion glass",{position:b,normal:y,uv:T}=l.attributes,S=i.width,x=i.height,M=e;for(let R=0;R<b.count;R++){let E=R*8,P=b.getX(R),L=b.getY(R),I=b.getZ(R),D=h[2]*P+h[6]*L+h[10]*I+h[14],F=s/(s-D);if(M[E]=S*r+(h[0]*P+h[4]*L+h[8]*I+h[12])*n*F,M[E+1]=x*a-(h[1]*P+h[5]*L+h[9]*I+h[13])*n*F,M[E+2]=F,t.decal){M[E+6]=T.getX(R),M[E+7]=T.getY(R);continue}if(m){M[E+3]=f,M[E+4]=p,M[E+5]=_;continue}let z=y.getX(R),V=y.getY(R),X=y.getZ(R),G=h[0]*z+h[4]*V+h[8]*X,$=h[1]*z+h[5]*V+h[9]*X,st=h[2]*z+h[6]*V+h[10]*X,Q=Math.max(0,-G*.32+$*.81+st*.49),xt=Math.max(0,G*.54+$*.51-st*.665),Y=(1-Math.abs(st))**3,at=Math.max(0,-G*.188+$*.47+st*.862)**18,ut=Math.max(0,G*.771+$*.241+st*.59)**14,St=(at+.73*ut)*(32+108*g),U=v&&Math.abs(.13+$-.285*G)<.067?92:0;M[E+3]=f*(.24+.67*Q+.41*xt)+St+Y*8+U,M[E+4]=p*(.39+.67*Q+.38*xt)+St+Y*47+U,M[E+5]=_*(.58+.56*Q+.23*xt)+St*.88+Y*75+U}for(let R=0;R<c.length;R+=3)i.facet(M,c[R]*8,c[R+1]*8,c[R+2]*8,t.decal)}function Zp(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}async function Jp(){let i=wc(bc()),t=[],e=0,n=0;i.root.traverse(p=>{if(!p.isMesh)return;e=Math.max(e,p.geometry.attributes.position.count),n+=p.geometry.index.count/3;let _=p.material.map?.image,m=_?_.getContext("2d").getImageData(0,0,_.width,_.height):null;t.push({obj:p,decal:m})});let s=new Float32Array(e*8),r=new Ec(1672,1216),a=Zp(r.width,r.height),o=a.getContext("2d");function l(p,_,m,g,v,b,y,T=.5,S=.5,x=!1){i.root.rotation.set(p,_,m,"YXZ"),i.root.updateMatrixWorld(!0),r.reset();for(let I of t)ly(r,I,s,v,g,T,S);let M=r.width,R=r.height;o.putImageData(new ImageData(r.rgba,M,R),0,0);let E=x?oy(r):{left:0,top:0,width:M,height:R},P=Zp(x?E.width/2:b,x?E.height/2:y),L=P.getContext("2d");return L.imageSmoothingQuality="high",L.drawImage(a,E.left,E.top,E.width,E.height,0,0,P.width,P.height),x&&(P.projection={left:E.left/2,top:E.top/2,fullWidth:b,fullHeight:y}),P}let c=l(-.568,-2.54,-.137,10.4,204,1155,840,.403,.553),h={left:[],right:[]},u={},d=22;async function f(p,_){let m=p*15,g=p*17,v=m/240*71;r=new Ec(m*2,g*2),a.width=m*2,a.height=g*2;for(let b of["left","right"]){let y=b==="right"?1:-1;for(let T of _){i.match(T===d);let S=T===d?.461:.461+1.701*(T/(d-1)),x=l(y*S,y===1?-.146:-Math.PI+.146,0,16,v,m,g,.5,.5,!0);T===d?u[b]=x:h[b][T]=x,(p===32||T%6===0)&&await new Promise(M=>setTimeout(M,0))}}}return await f(32,[0,1,d]),await f(20,Array.from({length:d-2},(p,_)=>_+2)),a.width=a.height=1,{show:c,poses:h,decoy:u,triangles:n}}var Ec,Kp=ye(()=>{ws();gu();Ec=class{constructor(t,e){this.width=t,this.height=e,this.rgba=new Uint8ClampedArray(t*e*4),this.depth=new Float32Array(t*e)}reset(){this.rgba.fill(0),this.depth.fill(0)}facet(t,e,n,s,r=null){let a=t[e],o=t[e+1],l=t[n]-a,c=t[n+1]-o,h=t[s]-a,u=t[s+1]-o,d=l*u-c*h;if(Math.abs(d)<1e-4)return;let f=Math.max(0,Math.ceil(a+Math.min(0,l,h)-.5)),p=Math.min(this.width-1,Math.floor(a+Math.max(0,l,h)-.5));if(p<f)return;let _=Math.max(0,Math.ceil(o+Math.min(0,c,u)-.5)),m=Math.min(this.height-1,Math.floor(o+Math.max(0,c,u)-.5)),g=u/d,v=-c/d,b=this.rgba,y=this.depth;for(let T=_;T<=m;T++){let S=T+.5-o,x=f+.5-a,M=x*g-S*h/d,R=x*v+S*l/d,E=T*this.width+f;for(let P=f;P<=p;P++,E++,M+=g,R+=v){let L=1-M-R;if(M<-1e-5||R<-1e-5||L<-1e-5)continue;let I=L*t[e+2]+M*t[n+2]+R*t[s+2];if(I<=y[E])continue;let D=E*4;if(r){let F=L*t[e+6]+M*t[n+6]+R*t[s+6],z=L*t[e+7]+M*t[n+7]+R*t[s+7],V=Math.min(r.width-1,Math.max(0,Math.floor(r.width*F))),X=Math.min(r.height-1,Math.max(0,Math.floor(r.height*(1-z)))),G=4*(V+X*r.width);if(r.data[G+3]<82)continue;b[D]=r.data[G],b[D+1]=r.data[G+1],b[D+2]=r.data[G+2]}else b[D]=L*t[e+3]+M*t[n+3]+R*t[s+3],b[D+1]=L*t[e+4]+M*t[n+4]+R*t[s+4],b[D+2]=L*t[e+5]+M*t[n+5]+R*t[s+5];y[E]=I,b[D+3]=255}}}}});function _u(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function As(i,t,...e){i.beginPath(),i.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.closePath(),i.fillStyle=t,i.fill()}function ji(i,t,e,...n){i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.lineWidth=e,i.strokeStyle=t,i.stroke()}function br(i,t,e,n,s){i.beginPath(),i.arc(t,e,n,0,_e),i.fillStyle=s,i.fill()}function wr(i,t,e,n,s){let r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,"rgba(92,204,255,0)"),br(i,t,e,n,r)}function za(i,t,e,n,s,r,a,o){i.beginPath(),i.arc(t,e,n,s,r),i.lineWidth=o,i.strokeStyle=a,i.stroke()}function Rc(i,t,e,n){let s=i.createLinearGradient(0,t,0,e);for(let[r,a]of n)s.addColorStop(r,a);return s}function vu(i,t,e,n,s,r,a){let o=pi(a),l=[],c=Math.min(e,t*.84),h=f=>n*e+c*(Math.cos(9*f-4.7)*.039+Math.sin(f*21+1.61*a)*.034-Math.abs(f-.5)**1.24*.53)-s*.035*e,u=(f,p,_,m,g)=>{if(!g){l.push([f*t,p]);return}let v=(f+_)/2,b=(p+m)/2+(o()-.52)*Math.sqrt(_-f)*c*.096;u(f,p,v,b,g-1),u(v,b,_,m,g-1)};for(let f=0;f<16;f++)u(f/16,h(f/16),(f+1)/16,h((f+1)/16),5);l.push([t,h(1)]);let d=Rc(i,(n-.24)*e,e,[[0,r[0]],[.8,r[1]]]);i.beginPath(),i.moveTo(0,e);for(let[f,p]of l)i.lineTo(f,p);i.lineTo(t,e),i.fillStyle=d,i.fill();for(let f=0;f<l.length-5;){let p=1+Math.floor(o()*5),[_,m]=l[f],[g,v]=l[f+p],b=m<v,y=c*(.013+.153*o()**2),T=m+y,S=y*(b?.37:-.69);i.globalAlpha=.2+o()*.47,As(i,b?r[2]:r[3],_,m,g,v,g+S,T),As(i,b?r[3]:r[2],_,m,g+S,T,_+S*.52,T+y*.46),b&&s<2&&o()>.16&&(i.globalAlpha=.31+o()*.48,As(i,"#cff4ff",_,m,g,v,g+y*.07,m+y*.23,_+y*.068,m+y*.166)),f+=p}i.globalAlpha=1}function cy(i,t,e){let n=pi(88451);i.fillStyle=Rc(i,0,e,[[0,"#050e31"],[.23,"#192e65"],[.475,"#50699b"],[.629,"#f89983"],[.7,"#ffcb90"],[.76,"#b77985"],[.94,"#182a51"]]),i.fillRect(0,0,t,e);for(let o=0;o<570;o++){let l=n()*t,c=n()*e*.49,h=.45+Math.pow(n(),7)*1.27;br(i,l,c,h,"rgba(220,250,255,"+(.15+.66*n())+")"),h>1.47&&wr(i,l,c,11,"#72caffb8")}i.globalCompositeOperation="lighter";for(let o=0;o<46;o++){let l=o/45,c=l*l*.076,h=Rc(i,e*.035,e*.35+e*c,[[0,"#221b6d00"],[.48,"#23688d02"],[.93,"#1e9c9105"],[1,"#3587ca01"]]);i.beginPath(),i.moveTo(0,e*.02);for(let u=0;u<=84;u++){let d=u/84,f=.206+.109*Math.sin(d*6.8-2.33)+.016*Math.cos(d*16+l*.44)+.019*Math.sin(d*29+1.72*l);i.lineTo(d*t,e*(f+c+Math.sin(d*13)*l*.047))}i.lineTo(t,0),i.fillStyle=h,i.fill()}i.globalCompositeOperation="source-over";let s=t*.781,r=e*.237,a=Math.min(t,e)*.061;wr(i,s,r,a*4.3,"#c0faff78"),br(i,s,r,a,"#e8fcff"),i.save(),i.clip();for(let o=0;o<54;o++){let l=a*(n()*.21+.025);br(i,s+(n()-.5)*a*2,r+(n()-.5)*a*2,l,"#829cca2d")}br(i,s+a*.52,r-a*.06,a,"#81aee466"),i.restore();for(let o=0;o<33;o++){let l=n(),c=l*t,h=(.28+n()*.36)*e;As(i,"#e8cfe424",c-.13*t,h,c,h-2,c+.16*t,h-1,c-t*.003,h+3)}vu(i,t,e,.705,0,["#826e9a","#3b4a76","#ada5ce","#3e4d7d"],18),vu(i,t,e,.826,1,["#4a5882","#243459","#94aed0","#1c315b"],22),vu(i,t,e,.917,2,["#1c395d","#0a1833","#3c7195","#07182e"],887);for(let o=0;o<17;o++){let l=n(),c=.945-Math.abs(l-.5)*.25,h=l*t,u=(c-.071*n())*e;for(let d=0;d<93;d++){let f=(n()-.5)*t*.162,p=h+f,_=u+f*.27+(n()-.5)*e*.039;i.fillStyle=n()>.28?"#ffbd70":"#fff1d7",i.fillRect(p,_,.85+n()*2,.68+n()*1.3),d%4===0&&wr(i,p,_,10,"#ff862666")}}i.fillStyle=Rc(i,.79*e,e,[[0,"#060e2100"],[1,"#020b21cc"]]),i.fillRect(0,.79*e,t,.21*e)}function jp(i,t,e,n){let s=n?t*.893:t/2,r=n?e*.609:e/2,a=n?Math.min(t*.232,e*.412):.1*t,o=Math.min(t,e)/800;for(let c of[-1,1]){let h=c<0?t*.081:t*.919,u=.68*e,d=s+c*a*.78,f=r-a*.78;if(ji(i,"#070e22",4*o,d,f,s+c*a*2.64,-.2*e),ji(i,"#788a9a",1*o,d,f,s+c*a*2.64,-.2*e),!n){ji(i,"#061735",5*o,h,u,d,r+a*.59),ji(i,"#58c8ff",1*o,h,u,d,r+a*.59),i.save(),i.translate(h,u),i.scale(c*o,o),As(i,"#081129",-30,500,-18,0,-3,-82,16,-73,36,500),As(i,"#155c94",-14,400,-13,-7,-5,-60,2,-59,4,450),ji(i,"#4adaff",3,-11,180,-12,-8,-5,-46);for(let p=0;p<4;p++)ji(i,"#ffd64b",4,-10,43+21*p,5,54+21*p,23,43+21*p);ji(i,"#0a233c",2,4,-73,4,-129),br(i,4,-129,3,"#ffc57b"),wr(i,4,-129,31,"#ff6b55af"),i.restore()}}n||ji(i,"#09132e",7*o,s,r+a,s,e*1.22),i.save(),i.translate(s,r),n&&(i.rotate(-.144),i.scale(.764,1));let l=(c,h,u)=>za(i,0,0,a*c,0,_e,u,a*h);l(1.153,.293,"#08132a"),l(1.221,.107,"#233c54"),l(1.302,.019,"#6a9ead"),l(1.128,.085,"#14284a"),l(1.061,.013,"#9dd8ff");for(let c=0;c<48;c++){let h=c*_e/48,u=c%6===0,d=c%3===0;za(i,0,0,a*1.184,h+.009,h+.115,u?"#ffc857":d?"#a7e8ff":"#44567c",a*(u?.15:.069)),za(i,0,0,a*1.234,h+.051,h+.084,"#0a172c",a*.057),c%3===0&&za(i,0,0,a*1.309,h+.016,h+.114,"#64e8ff",a*.028)}i.restore()}function hy(i,t,e){let n=pi(623),s=i.createImageData(t,e),r=s.data,a=new Float32Array(t*e);for(let o=0;o<6;o++){let l=101/(1<<o),c=2+Math.floor(t/l),h=2+Math.floor(e/l),u=Float32Array.from({length:c*h},()=>n()-.5),d=.827*.57**o;for(let f=0;f<e;f++){let p=f/l,_=Math.floor(p),m=Te(p-_);for(let g=0;g<t;g++){let v=g/l,b=Math.floor(v),y=Te(v-b),T=_*c+b;a[f*t+g]+=((u[T]*(1-y)+u[T+1]*y)*(1-m)+(u[T+c]*(1-y)+u[T+c+1]*y)*m)*d}}}for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=o*t+l,h=l/t*2-1,u=o/e*2-1,d=.091*Math.sin(h*7.1)+.084*Math.sin(h*14.44+.86),f=1-h*h*1.37-(u-d)**2*2.36+a[c]*.82,p=(a[Math.max(0,c-t*6+5)]||0)-a[c],_=Kt(.63-.34*u-.34*f-p*1.78+a[c]*.45),m=c*4;r[m]=104+_*139,r[m+1]=142+_*109,r[m+2]=191+_*64,r[m+3]=241*Te(f/.48)}i.putImageData(s,0,0)}function uy(i,t,e,n,s,r,a,o,l,c,h,u){let d=300*Qp,f=340*Qp,p=s*d;i.save(),i.translate(e,n),i.scale(r,1),i.rotate(Math.atan(a)-l*.6),i.globalAlpha=1-h;let _=s*(1.9+.21*Math.sin(c*.039));for(let m of[-1,1]){let g=s*(-2.139-.133*m*Math.cos(o)),v=s*Math.sin(o)*m,b=s*.186,y=i.createLinearGradient(g,v,g-_,v);y.addColorStop(0,u?"#ffad68":"#e5ffff"),y.addColorStop(.23,u?"#ff7243cf":"#49eeffff"),y.addColorStop(1,u?"#ff522500":"#31b9ff00"),As(i,y,g,v-b,g,v+b,g-_*1.35,v),wr(i,g,v,b*3.5,u?"#ff8959fa":"#7beaffd9")}i.scale(r,1),$p(i,t,p,f*s),i.restore()}async function tm(i){let{poses:t,show:e,decoy:n,triangles:s}=await Jp(),r=_u(652,359,hy),a=i.getContext("2d",{alpha:!1}),o=0,l=0,c=1,h,u,d,f=pi(9590),p=Array.from({length:37},()=>[f(),f(),.21+f()]);function _(v,b,y){c=Math.min(y||1,1.6,Math.sqrt(1036800/(v*b)));let T=Math.round(v*c),S=Math.round(b*c);if(o===T&&l===S)return;o=i.width=T,l=i.height=S;let x=Math.min(1,Math.sqrt(78e4/(T*S))),M=Math.round(T*x),R=Math.round(S*x);u=_u(M,R,cy),h=_u(M,R,(E,P,L)=>{E.drawImage(u,0,0),jp(E,P,L,!1)}),jp(u.getContext("2d"),M,R,!0),d=o*.1}function m(v){let{mode:b,frame:y,quiet:T}=v,S=T?0:v.ambient,x=o,M=l,R=b==="race"||b==="pause",E=b==="finish",P=R&&y?.phase==="run";a.drawImage(R?h:u,0,0,x,M);let L=x/M<1.09;if(R){let I=P&&y.l.trap?"#ff6140":"#4df4ff",D=d;for(let F=0;F<8;F++){let z=S*27e-5+F*_e/8;za(a,x/2,M/2,D*1.085,z,z+.31,I,D*.025)}if(P){let{l:F}=y,z=Jn(F,y.dt),V=T||!y.known||y.points<=0?0:Kt(y.age/597),X=V*V,G=F.dir===1?"right":"left",$=t[G],st=Math.round(X*($.length-1)),Q=F.trap?n[G]:$[st],xt=(1+z.x)*x/2,Y=M/2+(z.y-X*.08625)*x/2,at=x/16*Kt(1.72*M/x,.58,1.52)*.573;if(y.hidden<.992&&Math.abs(z.x)<1.62&&uy(a,Q,xt,Y,at,F.dir,F.slope/58,.461+st*1.701/($.length-1),X,S,y.hidden,F.trap),F.veil){let ut=Te((y.p+.83)/.31)*(1-Te((y.p-.14)/.52));a.globalAlpha=ut*.91;let St=x*(L?.86:.587);a.drawImage(r,x*.478-St*.5+y.p*x*.033,M*.5-St*.271,St,St*.55),a.globalAlpha=1}}}else{let D=(L?Math.min(x*1.135,M*.845):Math.min(x*.747,M*1.288))*(E?.63:1),F=L?x*.5:E?x*.768:x*.674,z=(L?M*.336:E?M*.348:M*.485)+Math.sin(S*.00153)*x*.0048;a.save(),a.translate(F,z),a.rotate(.023*Math.sin(S*98e-5)),wr(a,0,0,D*.415,"#3375a080"),a.drawImage(e,-D*.5,-D*4/11,D,D*8/11),a.restore()}a.fillStyle="#dbfaffbb";for(let[I,D,F]of p)a.fillRect(x*((I+S*13e-6*F)%1),M*((D+S*1e-5*F)%1),F*1.39,F*1.65)}_(Math.max(1,i.clientWidth),Math.max(1,i.clientHeight),devicePixelRatio);function g(){for(let v of[h,u,e,r,n.left,n.right,...t.left,...t.right])v&&(v.width=v.height=1)}return{night:!0,size:_,render:m,dispose:g,tune(){},stats:()=>({night:!0,triangles:s,canvas:[o,l],deviceScale:c})}}var Qp,em=ye(()=>{ws();mn();ka();Kp();Qp=480/300/71});function Va(i){let t=i.cloneNode(!1);return t.width=t.height=1,i.replaceWith(t),i.width=i.height=1,t}function yu(i){return tm(i).then(t=>({...t,canvas:i}))}async function Ar(i,t="auto"){if(t==="night")return yu(i);let e=null;try{e=i.getContext("webgl2",{powerPreference:"high-performance",alpha:!1,antialias:!0,stencil:!1,depth:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:t==="auto"})}catch{}if(!e)return yu(i);let n,s,r=!1,a=new Promise((o,l)=>{s=()=>l(new Error("Graphics initialization interrupted")),i.addEventListener("webglcontextlost",s,{once:!0}),n=setTimeout(s,11500)});try{let o=Yp(i,t,e);o.then(c=>{r&&c.dispose()},()=>{});let l=await Promise.race([o,a]);if(e.isContextLost())throw l.dispose(),new Error("Context lost");return{...l,canvas:i}}catch{r=!0;try{e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return yu(Va(i))}finally{i.removeEventListener("webglcontextlost",s),clearTimeout(n)}}var Mu=ye(()=>{ka();em()});function bu(i,t,e){let n=i>1e11?i-e:i;return Number.isFinite(n)&&n>0&&n<=t+1&&t-n<=im?Math.min(t,n):null}function sm(){try{let i=window.localStorage;return i.setItem("skyclasp:probe","1"),i.removeItem("skyclasp:probe"),i}catch{return null}}function fy(i){try{let t=JSON.parse(i?.getItem("skyclasp:setup")||"{}");return{muted:t?.muted===!0,lang:t?.lang==="es"?"es":"en"}}catch{return{muted:!1,lang:"en"}}}function wu(i,t){try{i?.setItem("skyclasp:setup",JSON.stringify({lang:t.lang,muted:t.muted}))}catch{}}function py(i,t){return i&&i.v===1&&Number.isFinite(i.sent)&&Math.abs(t-i.sent)<3400&&Number.isInteger(i.day)&&i.day>=20200101&&i.day<=22001231}function my(i,t=Date.now()){if(!py(i,t))return null;let e=Ls(i.wall,i.day),n={board:e,temporary:i.temporary===!0,broadcast:null,received:t};if(i.pair)return i.trace||(n.broadcast=Cd(i.pair,i.mode,i.sent)),n;let s=i.trace;if(!s||!["race","finish","pause"].includes(i.mode)||!Number.isInteger(s.id)||s.id<=0||s.id>1e8||!Number.isFinite(s.elapsed))return n;let r=s.practice===!0,a=On(on(i.day,r),s.tape);if(!a)return n;let o=i.mode==="finish",l=s.playback===!0;if(!Number.isInteger(s.elapsed)||s.elapsed<0||o&&s.elapsed<a.duration)return n;let c=s.rank==null?null:{id:s.id,rank:s.rank},h=s.eligible===!0;if(c){if(!h||r||!o&&!l||!Ad(e,a,s.id,s.rank))return n}else if(h&&(r||o||l||i.mode!=="race"||s.id!==e.seq+1))return n;let u=Fn(s.elapsed),d=s.versus&&!r&&Number.isInteger(s.rivalId)&&s.rivalId>=1&&s.rivalId<s.id?On(on(i.day),s.versus):null,f=d?an(s.rivalId,i.day):"";return n.broadcast={plan:a,mode:i.mode,rival:d,rivalName:f,practice:r,eligible:h,entry:h?an(s.id,i.day):"",receipt:c,playback:s.playback===!0,info:i.mode==="finish"?fn(a,d):null,frame:i.mode==="finish"?null:Bn(a,u),elapsed:u,stamp:i.sent},n}function Au(i){let t=i.broadcast,e=i.lang==="es",n=i.board.rows.slice(0,5).map(c=>c.score).join(" \u2022 "),s=i.board.seq,r="Skyclasp. "+s+(e?s===1?" vuelo":" vuelos":s===1?" run":" runs")+(n?" \xB7 "+n:"");if(!t)return r;if(t.duel){let c=t.info||t.frame.tally,h=t.mode==="pause"?e?"Pausa":"Paused":t.info?e?"Final":"Finished":e?"Duelo":"Duel",u=t.info?c.winner===null?e?"Sin duelo":"No contest":c.winner===0?e?"Empate":"Draw":(e?"Gana ":"Winner ")+(c.winner===1?"A":"L"):"",d=t.info?(e?"Cruce ":"Pass ")+((t.review??c.focus)+1):"",f=t.info?.rows[t.review??c.focus],p=f?"A "+kn(f.a,e)+", L "+kn(f.l,e):"";return[h,"A "+c.left,"L "+c.right,u,p,d].filter(Boolean).join(" \xB7 ")}let a=t.mode==="pause"?e?"Pausa":"Paused":t.playback?e?"Repetici\xF3n":"Replay":t.practice?e?"Pr\xE1ctica":"Practice":t.eligible===!1?e?"Sin puesto":"Unranked":t.mode==="finish"?e?"Final":"Finished":e?"En vuelo":"On course",o=t.eligible?Or(t.frame,t.rival):null,l=o===null?"":" \xB7 "+(o>0?"+":"")+o+" vs "+t.rivalName;return r+" \xB7 "+a+" "+(t.entry?t.entry+" ":"")+(t.frame?.score??t.info?.score??0)+l}function rm(i,t,e){let n=i.state,s=null;try{typeof BroadcastChannel=="function"&&(s=new BroadcastChannel(dy))}catch{}let r=0,a=-1,o="",l=0,c=0;n.connected=!1;let h=(f,p=!1)=>{if(i.hall)return;let _=[n.mode,n.frame?.i,n.frame?.known,n.frame?.score,n.frame?.tally?.right,n.review,n.entry,n.board.seq,n.board.day].join("|");if(p||f>=r||o!==_){r=f+(n.mode==="race"?270:1020),o=_;let m=i.parcel(f);if(s)s.postMessage(m);else try{t?.setItem(Su,JSON.stringify(m)),t?.removeItem(Su)}catch{}}},u=f=>{if(!i.hall){f?.ask===1?h(performance.now(),!0):f?.ack===1&&(c=Date.now(),n.connected=!0,e());return}let p=my(f);p&&(a=p.received,Object.assign(n,p),s&&s.postMessage({ack:1}),e())};return s&&(s.onmessage=f=>u(f.data)),window.addEventListener("storage",f=>{if(i.hall&&f.key===lo&&f.newValue&&f.newValue.length<4e4)try{let p=JSON.parse(f.newValue);if(p?.day===ni()){let _=Ls(p,p.day);(_.seq>n.board.seq||n.board.day!==_.day)&&(n.board=_,e())}}catch{}if(i.hall&&f.key===Su&&f.newValue&&f.newValue.length<4e4)try{u(JSON.parse(f.newValue))}catch{}}),i.hall&&s&&s.postMessage({ask:1}),{send:h,update:f=>{if(!i.hall){if(n.mode==="home"&&f-l>1800){l=f;let m=ni();m!==n.board.day&&(n.board=i.wall.refresh(m))}n.connected=Date.now()-c<3850,h(f);return}let p=Date.now(),_=n.broadcast;p-a>3450||p<a-1200?(n.broadcast=null,f-l>1450&&((!n.temporary||n.board.day!==ni())&&(n.board=i.wall.refresh()),l=f)):_?.mode==="race"&&!_.duel&&(_.frame=Bn(_.plan,Fn(_.elapsed+Kt(p-_.stamp,0,550))))},close:()=>s?.close()}}var dy,Su,Ga,nm,im,Cc,Tu=ye(()=>{mn();po();zr();dy="skyclasp-live-v1",Su="skyclasp:signal:1",Ga=16900,nm=3e4,im=zc;Cc=class{constructor(t,e=!1){this.hall=e,this.wall=new co(t),this.state={...fy(t),mode:e?"wall":"home",board:this.wall.data,camera:null,duel:null,ready:0,entry:"",temporary:this.wall.temporary,hot:"",eligible:!1,full:!1,offline:!1,toast:"",ambient:0,inMode:0,quiet:!1,playback:!1,practice:!1,frame:null,broadcast:null},this.entered=0,this.lastTap=-1e3,this.lastSwitch=0}transition(t,e){this.state.mode=t,this.state.hot="",this.entered=e,this.state.inMode=0}home(t,e=ni()){this.minTap=t,Object.assign(this.state,{camera:null,duel:null,ready:0,plan:null,rival:null,rivalId:null,rivalName:"",review:null,frame:null,receipt:null,info:null,entry:"",eligible:!1,playback:!1,practice:!1,board:this.wall.refresh(e),toast:"",broadcast:null}),this.transition("home",t)}start(t,e=!1,n=ni()){this.home(t,n);let s=this.state,r=on(n,e),a=!e&&s.board.rows[0];s.plan=r,s.practice=e,s.eligible=!e,s.rival=a?On(r,a.tape):null,s.rivalId=s.rival?a.id:null,s.rivalName=s.rival?an(a.id,n):"",s.entry=e?"":an(s.board.seq+1,n),s.frame=Bn(r,0),this.epoch=t,this.lastTap=-1e3,this.transition("race",t)}pair(t,e=ni()){this.home(t,e),this.transition("pair",t)}ready(t,e){let n=this.state;if(n.mode!=="pair"||e<this.entered||!Number.isFinite(e))return!1;if(e-this.entered>=kr)return this.home(e),!1;let s=t==="A"?1:t==="L"?2:0;if(!s||n.ready&s)return!1;if(n.ready|=s,n.ready===3){let r=Rd(n.board.day,this.lastSeed);this.lastSeed=r,n.duel=new Br(r),n.plan=n.duel.a,n.frame=n.duel.frame(0),this.epoch=e,this.minTap=e,this.transition("race",e)}return!0}nowPlaying(t){let e=this.state;return e.duel?e.duel.frame(t):Bn(e.plan,t)}interrupted(t){let e=this.state;if(e.mode!=="race"||e.playback)return!1;let n=t-this.epoch;return n<e.plan.f.intro||n-e.frame.t<=im?!1:(e.duel&&(e.duel=e.duel.rewind(e.frame),e.plan=e.duel.a),this.pause(t,this.epoch+e.frame.t),!0)}pause(t,e=t){if(this.state.mode==="race"){if(this.state.playback){this.after(t);return}if(this.state.duel&&Fn(e-this.epoch)>=this.state.plan.duration){this.finish(t);return}this.state.eligible=!1,this.state.entry="",this.stopped=t,this.freeze=e,this.state.frame=this.nowPlaying(Fn(this.freeze-this.epoch)),this.transition("pause",t)}}resume(t){if(this.state.mode==="pause"){if(t-this.stopped>=nm){this.home(t);return}this.minTap=t,this.epoch+=t-this.freeze,this.transition("race",t)}}tap(t,e=null){let n=this.state;if(n.mode!=="race"||n.playback||!Number.isFinite(t)||t<this.epoch||t<this.minTap)return-1;if(n.duel)return n.duel.press(e,Fn(t-this.epoch));if(t-this.lastTap<60)return-1;let s=Fn(t-this.epoch),r=n.plan.f.press(s);return r>=0&&(this.lastTap=t),r}after(t){this.state.playback=!1,this.state.frame=null,this.timeout=t+Ga,this.transition("finish",t)}finish(t){let e=this.state;if(e.playback){this.after(t);return}if(e.duel){e.info=e.duel.result(),this.after(t);return}e.info=fn(e.plan,e.rival),e.receipt=this.wall.enter(e.plan,e.eligible),e.board=this.wall.data,e.temporary=this.wall.temporary,e.eligible=!!e.receipt,e.entry=e.receipt?.name||"",this.after(t)}watch(t){let e=this.state;e.mode!=="finish"||e.duel||(e.playback=!0,this.epoch=t,e.frame=Bn(e.plan,0),this.transition("race",t))}inspect(t,e){let n=this.state;if(n.mode!=="finish"||!n.duel||!Number.isFinite(t))return!1;if(t>=this.timeout)return this.home(t),!1;if(e==="photo"&&!n.camera){if(n.camera=Vc(n,t),!n.camera)return!1}else if(e==="verdict"&&n.camera)n.camera=null;else if(!Pd(n.camera,e,t))return!1;return n.hot="",this.timeout=t+Ga,!0}review(t,e){let n=this.state;if(!(n.mode!=="finish"||!Number.isFinite(t)||![-1,1].includes(e))){if(t>=this.timeout){this.home(t);return}n.review=((n.review??(n.duel?n.info.focus:n.info.swingRow.i))+e+12)%12,n.camera&&(n.camera=Vc(n,t)),this.timeout=t+Ga}}expire(t){let e=this.state.mode;(e==="finish"&&t>=this.timeout||e==="pause"&&t-this.stopped>=nm||e==="pair"&&t-this.entered>=kr||e==="help"&&t-this.entered>47e3)&&this.home(t)}step(t){this.expire(t);let e=this.state;if(e.inMode=Math.max(0,t-this.entered),e.ambient=t,e.mode==="race"){let n=Fn(t-this.epoch);e.frame=this.nowPlaying(n),e.frame.phase==="finish"&&this.finish(t)}else e.mode==="finish"&&Gc(e.camera,t);return e.mode==="finish"&&(e.left=Math.max(0,this.timeout-t)),e}parcel(t,e=Date.now()){this.expire(t);let n=this.state,s=n.plan&&["race","finish","pause"].includes(n.mode);return{v:1,sent:e,day:n.board.day,wall:{day:n.board.day,seq:n.board.seq,rows:n.board.rows},temporary:n.temporary,mode:n.mode,pair:s&&n.duel?n.duel.packet(n.mode,n.frame,n.review):null,trace:s&&!n.duel?{tape:yi(n.plan),practice:n.practice,playback:n.playback,eligible:n.eligible,versus:n.rival?yi(n.rival):null,rivalId:n.rivalId,id:n.receipt?.id??n.board.seq+1,rank:n.receipt?.rank??null,elapsed:n.mode==="finish"?n.plan.duration:Fn((n.mode==="pause"?this.freeze:t)-this.epoch)}:null}}}});var Rr,Uu=ye(()=>{Rr=class{muted=!1;last="";start(t=null){if(!this.ctx){if(!t&&!window.AudioContext)return;try{let e=this.ctx=t??new AudioContext({latencyHint:"interactive"}),n=e.createDynamicsCompressor();n.threshold.value=-12,n.knee.value=8,n.ratio.value=6,n.attack.value=.003,n.release.value=.14;let s=this.main=e.createGain();s.gain.value=this.muted?0:.51,s.connect(n),n.connect(e.destination),this.out=n;let r=this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate),a=r.getChannelData(0);for(let c=0;c<a.length;c++)a[c]=Math.random()*2-1;this.air=this.loop("lowpass",412,.4,.052),this.engine=this.loop("bandpass",920,1.85,0);let o=this.motor=e.createOscillator();o.type="sine",o.frequency.value=229;let l=this.motorVolume=e.createGain();l.gain.value=0,o.connect(l),l.connect(this.engine.pan),o.start()}catch{this.ctx=null,this.muted=!0;return}}t||this.ctx.resume().catch(()=>{})}loop(t,e,n,s){let r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain(),c=r.createStereoPanner();return a.buffer=this.noise,a.loop=!0,o.type=t,o.frequency.value=e,o.Q.value=n,l.gain.value=s,a.connect(o),o.connect(l),l.connect(c),c.connect(this.main),a.start(0),{filter:o,amp:l,pan:c}}changeMute(){this.muted=!this.muted,this.start(),this.main&&this.main.gain.setTargetAtTime(this.muted?0:.51,this.ctx.currentTime,.017)}sweep(t,e,n,s,r=0,a="sine"){if(!this.ctx||this.muted)return;let o=this.ctx,l=(this.offTime??o.currentTime)+r,c=o.createGain(),h=a==="air",u=o.createOscillator(),d=u;h?(u=o.createBufferSource(),u.buffer=this.noise,d=o.createBiquadFilter(),d.type="bandpass",d.Q.value=1.1,u.connect(d)):u.type=a,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(e,l+n),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(s,l+Math.min(.009,n*.13)),c.gain.exponentialRampToValueAtTime(1e-4,l+n),d.connect(c),c.connect(this.main),u.start(l),u.stop(l+n+.03)}click(){this.sweep(2400,730,.058,.155,0,"air"),this.sweep(647,341,.083,.073,.008)}outcome(t){t==="clean"||t==="great"||t==="catch"?(this.sweep(193,49,.31,.29),this.sweep(3500,580,.381,.245,0,"air"),this.sweep(512,t==="clean"?1343:874,.196,.126,.014),t==="clean"&&this.sweep(1116,2059,.28,.056,.047)):t==="safe"?this.sweep(860,1470,.102,.105):(this.sweep(330,68,.205,.09,0,"triangle"),this.sweep(920,125,.227,.2,0,"air"),t==="trap"&&this.sweep(343,72,.192,.12,.114,"triangle"))}reset(){this.last=""}update(t,e){if(!this.ctx||!this.engine)return;let n=this.offTime??this.ctx.currentTime;if(t?.phase==="intro"&&e){let l=Math.floor(t.t/650),c="in"+l;this.last!==c&&(this.last=c,this.sweep(557,387,.112,.124),this.sweep(131,122,.16,.19))}let s=t?.phase==="run"&&e,r=s?t.p:10,a=Math.max(0,1-Math.abs(r))**1.75,o=this.engine;if(o.amp.gain.setTargetAtTime(.16*a,n,.045),o.filter.frequency.setTargetAtTime(537+794*a,n,.035),o.pan.pan.setTargetAtTime(s?Math.min(1,Math.max(-1,r*t.l.dir))*.8:0,n,.045),this.air.amp.gain.setTargetAtTime(e?.12:.035,n,.15),this.motor.frequency.setTargetAtTime(288-57*Math.tanh(r*4),n,.032),this.motorVolume.gain.setTargetAtTime(.039*a,n,.032),s){let l=t.i+(t.known?":"+t.result:":in");l!==this.last&&(this.last=l,t.known?this.outcome(t.result):t.l.trap?this.sweep(234,121,.26,.147,0,"triangle"):this.sweep(1210,840,.119,.087))}}}});function Sm(i,t,e="en"){let n=i.rows.find(R=>R.id===t);if(!n)throw Error("That run is no longer on the local board.");let{day:s}=i,r=On(on(s),n.tape);if(!r)throw Error("Unrecognized flight data.");let a=[...i.rows,...i.history||[]],o=R=>Ls({day:s,seq:R,rows:a.filter(E=>E.id<=R)},s),l=o(t-1),c=o(t),h=fn(r),u=c.rows.findIndex(R=>R.id===t)+1,d=l.rows[0],f=d?On(on(s),d.tape):null,p=fn(r,f),_=an(t,s),m={id:t,rank:u,name:_},g=4e3,v=g+r.duration,b=v+Ga,y=b+4200,T={hot:"",toast:"",lang:e,eligible:!1,fullAllowed:!0,full:!1,muted:!1,offline:!1,connected:!1,practice:!1,quiet:!1,temporary:!1,review:null},S=d?an(d.id,s):"",x=R=>{let E=Math.round(R),P=E+2101,L=E<g||E>=b?"home":E<v?"race":"finish",I=E<v?l:c,D=L==="race"?Bn(r,E-g):null,F=E>=b?E-b:E>=v?E-v:E>=g?E-g:E,z=b-E,V={...T,ambient:P,inMode:F,mode:L,board:I,plan:r,rival:f,rivalName:S,entry:_,frame:D,playback:L==="race",receipt:L==="finish"?m:null,info:L==="finish"?p:null,left:z},X=L==="home"?null:{entry:_,rival:f,rivalName:S,eligible:!0,mode:L,frame:D,receipt:V.receipt,info:V.info,playback:V.playback};return{main:V,spectator:{...T,ambient:P,inMode:F,mode:"wall",board:I,broadcast:X}}};async function M(R){let E=new OfflineAudioContext(2,Math.ceil(R*48e3),48e3),P=new Rr;if(P.start(E),!P.ctx)throw Error("The audio renderer is not available.");for(let L=0;L<R*60;L++){let I=L*1e3/60,D=Math.round(I-g);P.offTime=L/60;let F=D>=0&&D<r.duration;P.update(F?Bn(r,D):null,F)}P.offTime=g/1e3,P.click();for(let L of r.legs){let I=r.f.offset(L.i);I!==r.f.empty&&(P.offTime=(g+L.mid+I)/1e3,P.click())}return P.offTime=v/1e3,P.sweep(174,641,.37,.117),P.main.gain.setValueAtTime(.51,R-.38),P.main.gain.linearRampToValueAtTime(0,R),E.startRendering()}return{entry:_,score:h.score,view:x,mix:M,open:g,done:v,reset:b,stop:y,day:s,id:t}}var bm=ye(()=>{mn();Tu();Uu()});var wm={};Zu(wm,{openDesk:()=>by});async function by({game:i,ink:t,arena:e,world:n,hud:s,lang:r,params:a}){let o=i.state;["en","es"].includes(a.get("lang"))&&(o.lang=a.get("lang")),document.documentElement.lang=o.lang;let l=r("Replay desk","Repeticiones");document.title="Skyclasp \xB7 "+l;let{board:c}=o,h=document.createElement("section");h.id="press",h.innerHTML=`
    <header><a href="./"><img width="38" height="38" alt=""> SKYCLASP</a>
    <a class="link" href="./">${r("Back to game","Volver al juego")} \u2197</a></header>
    <h1>${l.toUpperCase()}</h1>
    <div class="bay">
      <div>
        <canvas id="picture" width="1280" height="720" aria-label="${r("Preview image","Vista previa")}"></canvas>
        <label class="scrub"><span>${r("Preview","Vista previa")}</span>
          <input type="range" id="cursor" min="0" max="55000" step="10" value="7040">
          <output id="timer" for="cursor"></output></label>
        <video controls playsinline hidden preload="metadata"></video>
      </div>
      <form>
        <label>${r("Ranked flight","Vuelo clasificado")}<select id="take"></select></label>
        <label>${r("View","C\xE1mara")}<select id="camera">
          <option value="pilot">${r("Flight deck","Cabina")}</option>
          <option value="wall">${r("Audience board","Marcador del p\xFAblico")}</option>
        </select></label>
        <label>${r("Movie size","Tama\xF1o")}<select id="size">
          <option value="720:30">HD \xB7 720p / 30</option>
          <option value="1080:30">Full HD \xB7 1080p / 30</option>
          <option value="1080:60">Full HD \xB7 1080p / 60</option>
        </select></label>
        <button id="encode" type="submit">${r("Create replay","Crear v\xEDdeo")}</button>
        <button id="halt" type="button" hidden>${r("Cancel","Cancelar")}</button>
        <progress hidden max="100"></progress>
        <span id="msg" role="status"></span>
        <a id="save" hidden></a>
      </form>
    </div>
    <p id="note"></p><a class="link" href="">${r("Reload today\u2019s board","Actualizar el marcador de hoy")} \u21BB</a>
    <p><a id="notices" class="link" target="_blank" rel="noopener" href="credits.txt">${r("Licenses and library source","Licencias y c\xF3digo de las bibliotecas")} \u2197</a></p>
  `;let u=Q=>h.querySelector(Q),d=u("#note"),f=document.getElementById("licenses");if(f){let Q=new Blob([f.textContent],{type:"text/plain;charset=utf-8"});u("#notices").href=URL.createObjectURL(Q)}for(let Q of h.querySelectorAll("header a")){let xt=new URL(location.href);xt.search="?lang="+o.lang+(a.get("quality")==="night"?"&quality=night":""),Q.href=xt.href}if(u("header img").src=document.querySelector('link[rel="icon"]').href,e.classList.add("desk"),e.append(h),document.getElementById("ready").hidden=!0,!c.rows.length){u(".bay").hidden=!0,d.textContent=o.temporary?r("Local storage is unavailable. The video desk needs access to the game\u2019s saved times in this browser.","El navegador bloque\xF3 el almacenamiento necesario para recuperar los tiempos del juego."):r("No ranked flights yet. Finish a race with at least one press, then refresh this tab in the same browser.","Todav\xEDa no hay vuelos clasificados. Termina una carrera con al menos una pulsaci\xF3n y actualiza esta pesta\xF1a en el mismo navegador.");return}d.textContent=r("Exports use the 18 best timing records saved here today. A replay includes the earlier standings saved with that flight. Sound effects are included. Nothing is uploaded.","Los v\xEDdeos usan los 18 mejores tiempos guardados aqu\xED hoy. Cada repetici\xF3n incluye la clasificaci\xF3n guardada con ese vuelo. Incluyen sonido y se guardan solo en este equipo.");let p=u("#take"),_=u("#camera"),m=u("#size"),g=u("#msg"),v=u("#halt"),b=u("#encode"),y=u("#cursor"),T=u("#timer"),S=u("#save"),x=u("#picture"),M=u("video"),R=u("progress"),E=x.getContext("2d",{alpha:!1}),P=null,L,I=null,D,F=new Image;F.src=document.getElementById("basin").href;for(let Q of c.rows)p.add(new Option(an(Q.id,c.day)+"   /   "+Q.score.toLocaleString(o.lang),String(Q.id)));function z(Q){for(let xt of[p,_,m,y,b])xt.disabled=Q}function V(Q){let xt=Q*16/9;return x.height!==Q&&(x.height=Q,x.width=xt),t.resize(xt,Q,1),P?.size(xt,Q,1),xt}function X(Q){let{main:xt,spectator:Y}=L.view(Q);if(_.value==="wall"){if(F.naturalWidth>0){let at=Math.max(x.width/F.width,x.height/F.height),ut=F.width*at,St=F.height*at;E.drawImage(F,(x.width-ut)/2,(x.height-St)/2,ut,St)}else E.fillStyle="#102945",E.fillRect(0,0,x.width,x.height);t.draw(Y)}else P.render(xt),E.drawImage(n,0,0,x.width,x.height),t.draw(xt);E.drawImage(s,0,0),T.textContent=(Q/1e3).toFixed(1)+" s"}function G(){I&&(M.pause(),M.removeAttribute("src"),M.load(),URL.revokeObjectURL(I),I=null),S.hidden=M.hidden=!0,S.removeAttribute("href"),g.textContent=""}function $(){G(),L=Sm(c,Number(p.value),o.lang),y.max=String(L.stop),X(Number(y.value))}z(!0),g.textContent=r("Setting up\u2026","Preparando\u2026");try{[P]=await Promise.all([Ar(n,a.get("quality")==="night"?"night":"auto"),F.decode().catch(()=>{})]),n=P.canvas,V(720),$()}catch(Q){g.textContent=r("Could not open the renderer. Check canvas support and reload.","No se pudo abrir la vista. Comprueba la compatibilidad con Canvas y recarga."),console.error(Q);return}let st=!1;P.night||n.addEventListener("webglcontextlost",async Q=>{Q.preventDefault(),st=!0,z(!0),D?.abort();let xt=P;try{xt.dispose(),n=Va(n),P=await Ar(n,"night"),V(720),X(Number(y.value)),st=!1,z(!!D),g.textContent=r("Night view ready. Restart any interrupted export.","Vista nocturna lista. Reinicia la exportaci\xF3n interrumpida.")}catch{g.textContent=r("Reload the desk to recover.","Recarga el escritorio para recuperar la vista.")}},{once:!0}),z(!1),p.onchange=_.onchange=m.onchange=$,y.oninput=()=>X(Number(y.value)),v.onclick=()=>{v.disabled=!0,D?.abort()},addEventListener("pagehide",Q=>{Q.persisted||(D?.abort(),G())}),u("form").onsubmit=async Q=>{if(Q.preventDefault(),D||st)return;G(),z(!0),v.hidden=!1,v.disabled=!1,b.hidden=!0,R.hidden=!1,R.value=0,g.textContent=r("Preparing sound and picture\u2026","Preparando imagen y sonido\u2026");let[xt,Y]=m.value.split(":").map(Number),at=y.value;D=new AbortController;try{let{mux:ut}=await import("./encoder.js");V(xt);let{file:St,ext:U}=await ut({canvas:x,rate:Y,draw:rt=>X(rt*1e3),duration:L.stop/1e3,sound:L.mix,signal:D.signal,tick:(rt,Ft,ot)=>{y.value=String(1e3*rt/Y);let Et=Math.floor(100*rt/Ft);R.value=Et,g.textContent=ot.toUpperCase()+" \xB7 "+Et+"%"}});I=URL.createObjectURL(St),S.href=I,S.download=["skyclasp",L.day,L.entry.toLowerCase().replace(" ","-"),_.value,xt+"p"+Y].join("-")+"."+U,S.textContent=r("Download ","Descargar ")+U.toUpperCase()+" \u2193",M.src=I,S.hidden=M.hidden=!1,g.textContent=r("Ready to save","Listo para guardar")+" \xB7 "+(St.size/1e6).toFixed(1)+" MB"}catch(ut){g.textContent=D.signal.aborted?r("Export cancelled.","V\xEDdeo cancelado."):r("Could not export. Try 720p in a current desktop browser with WebCodecs.","No se pudo exportar. Prueba a 720p en un navegador de escritorio con WebCodecs."),D.signal.aborted||console.error(ut)}finally{D=null,z(st),v.hidden=R.hidden=!0,b.hidden=!1,y.value=at,st||(V(720),X(Number(at)))}}}var Am=ye(()=>{bm();mn();Mu()});var Tm={};Zu(Tm,{setupCapture:()=>wy});function wy({getWorld:i,hud:t,arena:e,air:n,lang:s,request:r}){let a=document.createElement("aside"),o=document.createElement("button"),l=document.createElement("span"),c=document.createElement("a");a.id="rec",o.type="button",c.hidden=!0,l.setAttribute("role","status"),o.textContent=s("Record game","Grabar juego"),l.textContent=s("Game image and sound only \xB7 70 s max","Solo imagen y audio del juego \xB7 m\xE1x. 70 s"),a.append(o,l,c),e.append(a);let h=null,u=null,d=0,f="",p,_,m,g="",v=0,b=()=>{if(u){n.out.disconnect(u);for(let M of u.stream.getTracks())M.stop();u=null}_=m=null,o.textContent=s("Record game","Grabar juego"),o.disabled=!1,a.classList.remove("on")};function y(){f&&(URL.revokeObjectURL(f),f=""),c.hidden=!0}function T(M){clearTimeout(p),h?.cancel(),h=null,b(),l.textContent=s("Recording unavailable. Replays are in How to play.","Grabaci\xF3n no disponible. Ver v\xEDdeos en C\xF3mo jugar."),console.error(M)}async function S(){if(!h)return;o.disabled=!0,clearTimeout(p);let M=h;h=null,a.classList.remove("on"),l.textContent=s("Preparing download\u2026","Preparando descarga\u2026");try{let{ext:R,blob:E}=await M.stop();f=URL.createObjectURL(E),c.href=f,c.download="skyclasp-live-"+Math.floor(Date.now()/1e3)+"."+R,c.textContent=s("Save ","Guardar ")+R.toUpperCase()+" \u2193",c.hidden=!1,l.textContent=(E.size/1e6).toFixed(1)+" MB",b()}catch(R){await M.cancel(),T(R)}}async function x(){o.disabled=!0,y(),l.textContent=s("Setting up\u2026","Preparando\u2026");try{if(n.start(),!n.ctx)throw Error("Web Audio unavailable");u=n.ctx.createMediaStreamDestination(),n.out.connect(u),_=document.createElement("canvas"),_.width=1920,_.height=1080,m=_.getContext("2d",{alpha:!1});let{liveVideo:M}=await import("./encoder.js");h=await M(_,u),d=performance.now(),v=0,g="",o.textContent=s("Stop recording","Detener grabaci\xF3n"),l.textContent="0 s",o.disabled=!1,a.classList.add("on"),p=setTimeout(S,7e4),r()}catch(M){T(M)}}return o.onclick=()=>{o.blur(),h?S():x()},window.addEventListener("pagehide",M=>{M.persisted||(clearTimeout(p),h?.cancel(),h=null,y())}),{get active(){return!!h},frame(M,R){if(h){if(R.mode==="home"&&g==="finish"&&(v=M+3700),g=R.mode,v&&M>=v){S();return}if(!(!h.shouldRender(M)||t.width<32||t.height<32))try{let E=Math.max(0,Math.floor((M-d)/1e3))+" s";l.textContent!==E&&(l.textContent=E);let P=Math.min(_.width/t.width,_.height/t.height),L=t.width*P,I=t.height*P,D=(_.width-L)/2,F=(_.height-I)/2;m.fillStyle="#03162e",m.fillRect(0,0,_.width,_.height),m.drawImage(i(),D,F,L,I),m.drawImage(t,D,F,L,I),h.frame(M)}catch(E){T(E)}}}}}var Em=ye(()=>{});function $u(i,t){let e=0,n=0,s,r=!1,a=c=>{let h=performance.now();if(!(document.hidden||r)&&(c||(n=h),!(c&&(h-n<29||h-e<12))&&!(!c&&h-e<2.4))){e=h,r=!0;try{i(h,c)}finally{r=!1}}},o=()=>{requestAnimationFrame(o),a(!1)},l=()=>{let c=t()&&!document.hidden;if(document.hidden)return;let h=c?15.1:30;(c||performance.now()-n>46)&&a(!0);let u=performance.now()-e;s=setTimeout(l,Math.max(4,Math.round(h-u)))};document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(s),n=0):(clearTimeout(s),l())}),requestAnimationFrame(o),l()}function Ju(i){i.querySelector("strong").textContent="DISPLAY CHECK";let t=i.querySelector("#stage"),e=[],n=[],s=performance.now(),r=s,a=s;function o(h){let u=h.slice().sort((f,p)=>f-p),d=f=>u[Math.max(0,Math.ceil(u.length*f)-1)]?.toFixed(1)||"\u2014";return u.length+" samples \xB7 median "+d(.5)+" ms \xB7 p95 "+d(.95)+" \xB7 p99 "+d(.99)+" \xB7 >100 ms "+u.filter(f=>f>100).length}function l(h){document.hidden||(e.push(h-r),r=h,h-s<8500&&requestAnimationFrame(l))}requestAnimationFrame(l);let c=setInterval(()=>{let h=performance.now();n.push(h-a),a=h;let u=h-s>=9e3;u&&clearInterval(c),t.textContent=(u?"Complete":"Sampling")+" \xB7 "+document.visibilityState+" \xB7 "+(document.hasFocus()?"focused":"unfocused")+" / Animation "+o(e)+" / Timer (16 ms) "+o(n)},16)}var Ya=class{reset(){this.total=this.late=this.backup=this.last=this.slowStreak=0,this.compact=!1}constructor(){this.reset()}sample(t,e,n){return t.mode==="pause"?this.compact:t.mode!=="race"?((this.last||this.compact)&&this.reset(),!1):(t.frame?.phase==="intro"&&t.frame.t<1450&&!this.compact&&(this.last&&e>this.last&&(this.total++,e-this.last>22.5&&this.late++,n&&this.backup++,this.slowStreak=e-this.last>=80?this.slowStreak+1:0,(this.slowStreak>=3||this.total>=14&&(this.late*5>this.total||this.backup*3>this.total))&&(this.compact=!0)),this.last=e),this.compact)}},Ku=(i,t)=>Number.isFinite(i)&&Number.isFinite(t)&&Math.min(i,t)>=32;po();Mu();Tu();zr();mn();zr();var ve="#f3faff",Ic="#ffd144",Ru="#80e4ff",Kn="#051932",Pn="#beddef",am="#91bad6",Eu="#ff9479",om="#5affd5",Tr=i=>i===1?Ic:i===-1?Ru:ve,Ts=i=>i===1?"A":i===-1?"L":"=",Er=[Ic,Ru];function cm(i,t){return i.contested?i.winner===0?t?"EMPATE":"DRAW":t?"GANA "+Ts(i.winner):Ts(i.winner)+" WINS":t?"FALT\xD3 UN PILOTO":"NO CONTEST"}function Qi(i,t){return i===0?t?"Sin bandera":"No flag":(t?"Bandera para ":"Flag to ")+Ts(i)}function Ha(i,t){if(i.trap)return i.flag?t?Ts(i.flag)+" evit\xF3 la X":Ts(i.flag)+" skipped X":i.a.tap?t?"Dos toques":"Both tapped":t?"Sin toques":"Both skipped";if(i.a.pts===ce.max&&i.l.pts===ce.max)return"\xB1"+ce.perfect+" ms";if(!i.a.pts&&!i.l.pts)return t?"Dos fallos":"Both missed";if(!i.a.pts||!i.l.pts)return t?"Un acierto":"One hit";if(!i.flag)return t?"Iguales":"Level";let e=Math.abs(Math.abs(i.a.offset)-Math.abs(i.l.offset));return(t?"Por ":"By ")+e+" ms"}function hm(i){let t=i.lang==="es",e=i.frame;if(i.mode==="pair"){let s=t?"Duelo. Pulsa A a la izquierda o L a la derecha. Tambi\xE9n puedes tocar tu lado. Gana cada bandera el mejor acierto. Evita la X.":"Duel. Press A on the left or L on the right, or tap your side. Best hit wins each flag. Skip the X.";return i.ready===1?t?"Falta L":"Waiting for L":i.ready===2?t?"Falta A":"Waiting for A":s}if(i.mode==="pause")return t?"Duelo en pausa. Espacio para continuar.":"Duel paused. Space to resume.";if(i.mode==="finish"){let s=i.info,r=s.rows[i.review??s.focus];if(i.camera){let o=i.camera,l=o.playing?t?"A un octavo de velocidad":"One eighth speed":(o.pin==="pinA"?"A. ":o.pin==="pinL"?"L. ":"")+kn({tap:!0,offset:Math.round(o.at)},t);return[(t?"Repetici\xF3n del cruce ":"Pass replay ")+(r.i+1),r.veil?t?"Sin nube":"Cloud lifted":"",l,"A "+kn(r.a,t),"L "+kn(r.l,t),Qi(r.flag,t),Ha(r,t),t?"A o L para ver cada toque. Cero para centrar. Espacio para reproducir o pausar. Escape para el resultado.":"A or L to inspect a recorded tap. Zero for the crossing. Space to play or pause. Escape for the result."].filter(Boolean).join(". ")}let a=t?"Flechas para revisar. R para repetir el cruce. Espacio para salir.":"Arrows to review. R for a slow replay. Space to exit.";return[cm(s,t),"A "+s.left,"L "+s.right,(t?"Cruce ":"Pass ")+(r.i+1),"A "+kn(r.a,t),"L "+kn(r.l,t),Qi(r.flag,t),Ha(r,t),a].join(". ")}if(e.phase==="intro")return t?"Duelo. A y L. Preparados.":"Duel. A and L. Get ready.";let n=e.l.trap?t?"Espera":"Don't tap":t?"Rombo":"Diamond";return[e.i+1,e.known?Qi(e.flag,t):n,"A "+e.tally.left,"L "+e.tally.right].join(" \xB7 ")}function um(i,t,e,n,s){let r=i.bind("pair",i.en("1 v 1 \xB7 Two players","1 contra 1 \xB7 Dos jugadores"),t,e,n,s),a=r?4:0;i.box(t,e+7-a,n,s,"#187da6",s*.2,8),i.box(t,e-a,n,s,r?"#ccf7ff":Ru,s*.2,8),i.path([t+s*.2,e+1-a,t+n-2,e+1-a],null,ve,3),i.txt("1 V 1",t+n*.5,e+s*.37-a,s*.465,Kn,"big","center",n-s*.38),i.txt(i.en("DUEL","DUELO"),t+n*.5,e+s*.76-a,s*.202,Kn,"mono","center",n-s*.39,1.7)}function Cu(i,t=.8){let{w:e,h:n}=i;i.box(0,0,e,n,"rgba(1,15,37,"+t+")"),i.box(0,0,e,n,i.gradient(0,0,0,n,[[0,"rgba(1,15,37,.75)"],[.46,"rgba(4,30,60,.06)"],[1,"rgba(1,15,37,.91)"]]))}function Lc(i,t,e,n,s=1){i.path([t-13*s,e+16*s,t-10*s,e-15*s],null,n,s*3.2),i.path([t-10*s,e-15*s,t+17*s,e-15*s,t+9*s,e-7*s,t+15*s,e+1*s,t-12*s,e+1*s],n)}function dm(i,t){let{w:e,h:n,portrait:s,c:r}=i,a=e/2,o=s?31:Math.max(54,(e-1340)/2),l=e-2*o,c=s?Math.min(1.14,n/1110):Math.min(1.2,n/880),h=s?Math.min(1560,n):Math.min(n,1150),u=(n-h)/2;Cu(i,.61),i.brand(o,39,.72),i.txt("SKYCLASP   /   1 V 1",o+78,60,s?22:18,ve,"mono","left",l-202,2),i.key("home",i.en("Back to start","Volver al inicio"),e-o-85,27,85,72,"close"),i.txt(i.en("WING TO WING","ALA CON ALA"),a,u+h*.205,s?90:116*c,ve,"big","center",l-16,-1.8),i.txt(i.en("12 passes. Most flags wins.","12 cruces. Gana quien sume m\xE1s banderas."),a,u+h*.306,s?31:27*c,Pn,"text","center",l);let d=u+h*.39,f=h*(s?.325:.341),p=l/2-12;for(let b of[0,1]){let y=t.ready&1<<b,T=os[b],S=Er[b],x=o+b*(p+24),M=i.bind("pilot"+T,i.en("Press "+T+" to get ready","Pulsa "+T+" para empezar"),x,d,p,f),R=x+p/2,E=d+f*.5,P=y?Kn:S;r.save();let L=t.quiet?1:pn((t.inMode-b*66)/350);r.translate((b?1:-1)*(1-L)*58,0),i.box(x,d,p,f,y?S:M?"#143f65":"#081f3ee8",0,21),i.box(x,d,p,7,S);let I=b?x+p:x;for(let F=0;F<3;F++){let z=I+(b?-1:1)*(10+F*20);i.path([z,E-30,z+(b?-1:1)*17,E,z,E+30],null,P,4.5)}i.txt(T,R,E-(s?29:18),s?171*c:169*c,P,"big","center",p*.51);let D=i.en("Press "+T+" or tap here","Pulsa "+T+" o toca aqu\xED");y&&i.icon("tick",R-(s?73:75),d+f*.816,s?37:35,Kn,3),i.txt(y?i.en("READY","LISTO"):D,R+(y?16:0),d+f*.815,s?30:29*c,y?Kn:ve,"text","center",p-28),r.restore()}let _=u+h*.817,m=(b,y,T,S,x)=>{i.diamond(b+20,y,s?21:19,S),i.txt(x,b+61,y,s?27:24*c,ve,"text","left",T-69)};m(o+9,_-(s?33:0),s?l-10:p-12,!1,i.en("Best hit wins a flag. Ties score none.","Mejor acierto, una bandera. Empate, cero.")),m(s?o+9:a+24,_+(s?30:0),s?l-10:p-12,!0,i.en("Skip the X. A lone tap loses the flag.","Evita la X. Si solo t\xFA pulsas, pierdes la bandera."));let g=t.ready===1?"L":t.ready===2?"A":null,v=g?i.en("Waiting for ","Falta ")+g:i.en("Each pilot presses once to start","Cada piloto pulsa una vez para empezar");i.txt(v+"   \xB7   "+Math.ceil((kr-t.inMode)/1e3)+" s",a,u+h*.94,s?23:20*c,g?Er[g==="A"?0:1]:Pn,"mono","center",l)}function Pc(i,t,e,n,s,r,a=-1){let o=s/12;for(let l=0;l<12;l++){let c=t.flags[l],h=l===a,u=Tr(c),d=e+(l+.5)*o,f=c===void 0?"":Ts(c),p=e+l*o+2,_=o-4;i.box(p,n,_,r,f?u:h?"#41647d":"#284766",.135*r,2),f?i.txt(f,d,n+r*.52,r*.67,Kn,"mono","center",_-6):h&&i.circle(d,n+r/2,r*.13,ve),h&&i.path([d-10,n+r+13,d,n+r+4,d+10,n+r+13],ve)}}function fm(i,t,e,n,s,r){for(let a of[0,1]){let o=a?e+s:e,l=a?-1:1,c=Er[a],h=r/60,u=o+l*.56*r;i.box(u-.5*r,n,r,r,c,.131*r,4),i.txt(os[a],u,n+r*.486,.84*r,Kn,"big","center"),i.txt(String(a?t.right:t.left),u+l*1.21*r,n+r*.497,1.12*r,ve,"big","center",r*1.06),Lc(i,u+l*2.26*r,n+r*.51,c,h*.82)}}function lm(i,t,e,n,s,r,a){let o=t.frame,l=!!(o.locked&1<<e),c=Er[e],h=os[e],u=i.bind("pilot"+h,i.en("Pilot ","Piloto ")+h,n,s,r,a),d=o.l?.trap&&!o.known,f=o.known&&o.flag===(e?-1:1),p=l&&!o.known&&!d,_=f||p,m=_?Kn:c;i.box(n,s,r,a,_?c:u&&!d?"#10416b":"#051a34ec",0,12),i.box(n,s,r,5,c);let g=n+r*(e?.827:.173),v=n+r*(e?.35:.65);i.txt(h,g,s+a*.465,a*.692,m,"big","center",r*.25);let b=o.known?l&&o.l.trap?i.en("Hit the X","Cay\xF3 en la X"):kn({trap:o.l.trap,tap:l,offset:e?o.tapL:o.tapA},i.es):p?i.en("Locked","Recibido"):o.phase==="intro"?i.en("Wait","Espera"):o.t>o.l.open?i.en("Closed","Cerrado"):o.l.trap?i.en("Don't tap","Espera"):i.en("Tap here","Toca aqu\xED");i.txt(b,v,s+a*.527,i.portrait?29:26,_?Kn:ve,"text","center",r*.604),f&&Lc(i,g+(e?-1:1)*r*.105,s+a*.245,Kn,.67)}function pm(i,t){let{w:e,h:n,portrait:s}=i,r=t.frame,a=e/2,o=s?26:44,l=s?68:56;i.base(),i.box(0,0,e,s?300:197,i.gradient(0,0,0,s?300:197,[[0,"#031731ed"],[.52,"#061a37bb"],[1,"rgba(2,20,40,0)"]])),i.top(t,!0);let c=s?o:o+5;i.brand(c,s?37:40,.61),i.txt("1 V 1",c+66,60,s?40:34,ve,"big","left");let h=s?138:32,u=s?o:Math.max(225,(e-1110)/2);if(fm(i,r.tally,u,h,e-u*2,l),s)Pc(i,r.tally,o,232,e-2*o,31,r.i);else{let v=Math.min(569,e-u*2-416);Pc(i,r.tally,a-v/2,h+9,v,32,r.i)}let d=r.i<0?i.en("READY","LISTOS"):Ue(r.i+1)+" / 12";i.txt(d,a,s?174:109,s?27:19,ve,"mono","center",s?192:384);let f=s?143:107,p=n-f-(s?36:30),_=s?a-o-8:Math.min(e*.276,456);if(lm(i,t,0,o,p,_,f),lm(i,t,1,e-o-_,p,_,f),r.phase==="intro"){let v=t.quiet?0:1-pn(r.t%650/215);i.circle(a,n/2,s?92:105,"#041c39de"),i.txt(String(3-Math.floor(r.t/650)),a,n/2,(s?113:140)+16*v,Ic,"big","center");let b=s?p-83:p+f/2;s&&i.box(a-204,b-40,408,80,"#071937d9",14),i.diamond(a-143,b,21),i.txt(i.en("TAP","PULSA"),a-102,b,28,ve,"text"),i.diamond(a+34,b,18,!0),i.txt(i.en("SKIP","PASA"),a+68,b,28,ve,"text");return}i.marker(t,r);let m=s?p-78:p+f/2,g=s?e-2*o:Math.min(514,e-2*(o+_)-36);if(i.box(a-g/2,m-50,g,100,"#041b36eb",10,11),r.known){let v=Tr(r.flag),b=r.flag?Qi(r.flag,i.es):i.en("NO FLAG","SIN BANDERA"),y=r.l.trap?i.en("DECOY","SE\xD1UELO"):r.flag===0&&r.points===1e3?i.en("BOTH PERFECT","AMBOS AL CENTRO"):r.flag===0&&!r.points?i.en("BOTH MISSED","FALLARON LOS DOS"):r.flag?i.en("BETTER HIT","MEJOR ACIERTO"):i.en("EVEN","EMPATE");i.txt(b.toUpperCase(),a,m-16,s?47:42,v,"big","center",g-47),i.txt(y,a,m+23,s?22:17,ve,"mono","center",g-50)}else if(r.t>r.l.open)i.txt(i.en("GATE CLOSED","ARO CERRADO"),a,m,s?39:31,Pn,"big","center",g-50);else{let v=r.l.trap?i.en("SKIP THE X","EVITA LA X"):r.l.veil?i.en("PREDICT THE CROSSING","ANTICIPA EL CRUCE"):i.en("AIM FOR CENTER","APUNTA AL CENTRO");i.diamond(a-g*.388,m,21,r.l.trap),i.txt(v,a+23,m,s?45:39,r.l.trap?Eu:Ic,"big","center",g-110)}}function gy(i,t,e,n,s,r,a){let o=i.portrait,l=o?Math.min(r*.42,313):Math.min(337,r*.29),c=n+r/2,h=(r-l-48)*.5,u=n+l+h,d=h*.89;if(i.box(n,s,r,a,"#071b37ef",0,16),!t.trap){let f=d*ce.perfect/e.w;i.box(u-d,s+8,d*2,a-16,"#123558"),i.box(u-f,s+8,f*2,a-16,"#205760"),i.path([u,s+9,u,s+a-9],null,om,2);for(let p of[-1,1]){let _=u+d*p;i.path([_,s+8,_,s+a-8],null,am,1.45)}}for(let f of[0,1]){let p=f?t.l:t.a,_=Er[f],m=s+a*(f?.692:.308),g=t.flag===(f?-1:1),v=kn(p,i.es,o||t.trap);if(i.txt(os[f],n+42,m,o?42:41,_,"big","center"),i.txt(v,n+82,m,o?25:22,ve,"mono","left",l-97),t.trap){let b=p.tap?Eu:om;i.icon(p.tap?"close":"tick",c+22,m,39,b,3),i.txt(p.tap?i.en("Decoy hit","Se\xF1uelo"):i.en("Clear","A salvo"),c+59,m,o?24:23,b,"text","left",r/2-124)}else if(p.tap){let b=p.offset/e.w,y=u+Kt(b,-1,1)*d,T=Math.abs(b)<=1?_:Eu;i.path([u,m,y,m],null,T,4),Math.abs(b)>1?i.icon(b<0?"prev":"next",y,m,31,T,3.2):i.circle(y,m,11,T,Kn,3)}else i.path([u-13,m,u+13,m],null,am,4);g&&Lc(i,n+r-28,m,_,.88)}if(i.txt(Ha(t,i.es),n+83,s+a*.5,o?23:19,Tr(t.flag),"text","left",l-100),!t.trap){let f=i.en("early","antes"),p=i.en("late","despu\xE9s");i.txt("\u2212 "+f,u-d,s+a-15,o?22:19,Pn,"text","left",d*.84),i.txt(p+" +",u+d,s+a-15,o?22:19,Pn,"text","right",d*.84)}}function xy(i,t){if(!i.contested)return t?"Ambos deben jugar para disputar el duelo.":"Both pilots must play for a result.";if(i.turn===null)return t?"Los doce cruces terminaron en empate.":"All twelve passes were tied.";let e=Ue(i.turn+1);return i.winner===0?(t?"Volvieron a empatar en el cruce ":"Level again on pass ")+e+".":Ts(i.winner)+(t?" tom\xF3 la delantera en el cruce ":" took the lead on pass ")+e+"."}function Iu(i,t,e=!1){let{w:n,h:s,portrait:r}=i,a=t.info,o=n/2,l=t.review??a.focus,c=a.rows[l],h=t.plan.legs[l],u=r?33:Math.max(92,(n-1315)/2),d=n-u*2,f=Math.min(s,r?1450:1040),p=(s-f)/2,_=z=>p+f*z;Cu(i,.81);let m=a.contested?Tr(a.winner):ve,g=r?u:u+d*.045,v=_(r?.193:.17),b=r?74:85,y=_(r?.09:.13),T=cm(a,i.es);i.txt(T,o,y,r?87:106,m,"big","center",r?d:d-660,-1),fm(i,a,g,r?v-b*.5:y-b*.5,n-2*g,b),r&&i.txt("1 V 1",o,v,32,ve,"big","center",121),i.txt(xy(a,i.es),o,_(r?.279:.232),r?28:26,ve,"text","center",d-12),r||(i.brand(45,32,.62),i.txt("1 V 1",116,51,28,Pn,"big")),Pc(i,a,u,_(r?.337:.308),d,r?43:48,l);let S=_(r?.474:.461);e||(i.key("prev",i.en("Previous pass","Cruce anterior"),u,S-36,86,72,"prev"),i.key("next",i.en("Next pass","Siguiente cruce"),n-u-86,S-36,86,72,"next"));let x=(c.trap?i.en("DECOY","SE\xD1UELO"):c.veil?i.en("CLOUD","NUBE"):i.en("PASS","CRUCE"))+" "+Ue(l+1),M=Qi(c.flag,i.es),R=x+"   /   "+M.toUpperCase();i.txt(R,o,S,r?37:43,Tr(c.flag),"big","center",d-(e?0:198));let E=_(r?.538:.539);if(gy(i,c,h,u,E,d,f*(r?.241:.244)),e){i.txt(i.en("SKYCLASP    /    LOCAL DUEL","SKYCLASP    /    DUELO LOCAL"),o,_(.891),r?26:24,Pn,"mono","center",d,2);return}let P=_(.839),L=r?90:74;i.cta("pair",i.en("REMATCH","REVANCHA"),u,P,d*(r?.375:.26),L);let I=u+d*(r?.397:.283);i.key("photo",i.en("Review this pass in slow motion","Repetir este cruce a c\xE1mara lenta"),I,P,d*(r?.345:.245),L,"again",r?i.en("Replay","Repetir"):i.en("Slow replay  \xB7  R","C\xE1mara lenta  \xB7  R"));let D=u+d*(r?.764:.563);i.mini("home",r?i.en("Exit","Salir"):i.en("Back to start","Volver al inicio"),"arrow",D,P,d*(r?.236:.21),L);let F=i.en("Reset in ","Reinicio en ")+Math.ceil((t.left??16900)/1e3)+" s";r?i.txt(F,o,_(.969),21,Pn,"mono","center",d):i.txt(F,n-u,P+L/2,19,Pn,"mono","right",d*.24)}function mm(i,t){if(t.mode==="finish"){Iu(i,t,!0);return}let{w:e,h:n,portrait:s}=i,r=t.frame,a=e/2,o=r.tally,l=s?34:Math.max(95,(e-1380)/2),c=e-2*l;Cu(i,.81),i.brand(l,39,.72),i.txt(i.en("SKYCLASP   /   LOCAL DUEL","SKYCLASP   /   DUELO LOCAL"),l+79,59,s?21:20,Pn,"mono","left",c-102,2);let h=t.mode==="pause"?i.en("PAUSED","PAUSA"):r.phase==="intro"?i.en("GET READY","PREP\xC1RENSE"):i.en("PASS ","CRUCE ")+Ue(r.i+1)+" / 12";i.txt(h,a,n*.223,s?58:77,ve,"big","center",c);for(let u of[0,1]){let d=l+c*(u?.777:.223),f=Er[u];i.txt(os[u],d,n*.362,s?64:74,f,"big","center"),i.txt(String(u?o.right:o.left),d,n*.515,s?167:194,ve,"big","center",c*.32),r.known&&r.flag===(u?-1:1)&&Lc(i,d+(u?-1:1)*c*.14,n*.355,f,1.45)}if(i.txt("VS",a,n*.495,s?59:96,Pn,"big","center"),Pc(i,o,l,n*.721,c,s?44:68,r.i),r.phase==="run"){let u=12-o.through,d=Math.abs(o.left-o.right),f=o.left>o.right?"A":"L",p=o.left>o.right?"L":"A",_=d===0?i.en("Tied","Empate"):i.en(f+" leads by ",f+" lleva ventaja de ")+d,g=[t.duel.a,t.duel.l].every(b=>b.legs.some(y=>y.i<o.through&&b.f.offset(y.i)!==b.f.empty))?d===u&&d>0?i.en(p+" needs all remaining flags to tie",p+" necesita todas las banderas restantes para empatar"):d>u?i.en("Uncatchable lead for ","Ventaja inalcanzable para ")+f:u===1&&d===0?i.en("One flag can decide it","Una bandera puede decidir el duelo"):_+"   /   "+u+i.en(" left"," por disputar"):i.en("Both pilots need a tap for a result","Ambos pilotos deben pulsar para que haya resultado");i.txt(g,a,n*.657,s?27:23,Pn,"text","center",c-22);let v=r.known?Qi(r.flag,i.es):r.l.trap?i.en("Decoy","Se\xF1uelo"):r.l.veil?i.en("Behind the cloud","Tras la nube"):i.en("On approach","En vuelo");i.txt(v,a,n*.88,s?38:48,r.known?Tr(r.flag):ve,"text","center",c)}}mn();mn();ka();po();var Wa="#ffd144",Nc="#82e6ff",Es="#f5fbff",Pu="#c0e4f6",jn="#04152e",xm="#5affd5",_y="#ff9a89",_m=i=>{let t=Math.round(i);return(t<0?"\u2212":t>0?"+":"")+Math.abs(t)+" ms"};function vy(i,t,e,n,s,r="A"){let a=Jn(i,t),o=e*(1+a.x)/2,l=s?51:60,c=o<0?-1:o>e?1:0,h=Kt(o,0,e),u=r==="A"?-1:1,d=i.dir*i.slope/58,f=y=>n/2+(y-e/2)*d,p=s?265:202,_=n-(s?304:192),m=s?79:75,g=Kt(o,l,e-l),v=u<0?p+m:_-m;d&&(f(g)-v)*u>0&&(g=Kt(e/2+(v-n/2)/d,l,e-l));let b=Kt(f(g)+u*(s?122:134),p,_);return{x:g,tip:h,y:f(h),edge:c,hy:b}}function gm(i,t,e){let n=e==="A",s=n?Wa:Nc,r=n?-1:1,a=t.pins["pin"+e];if(a===null)return;let{w:o,h:l,portrait:c}=i,{edge:h,x:u,tip:d,y:f,hy:p}=vy(t.leg,a,o,l,c,e),_=Math.abs(a-t.at)<1,m=t.pin==="pin"+e,g=c?47:41,v=f+r*(c?39:34),b=p-r*g*.49;if(Math.abs(u-d)>.1||(b-v)*r>3){let T=[d,v,d,v+r*11,u,b];i.path(T,null,jn,7),i.path(T,null,s,3)}if(!h){let T=f+r*(c?37:32);i.path([d,T,d-8,T+r*12,d+8,T+r*12],s,jn,1.8)}let y=_||m?jn:s;i.box(u-g*.5-2,p-g*.5-2,g+4,g+4,jn,5,3),i.box(u-g*.5,p-g*.5,g,g,_||m?s:"#0b2a50",5,3),i.txt(e,u,p,g*.81,y,"big","center",g*.72),h&&i.icon(h<0?"prev":"next",u+h*(g/2+12),p,23,s,4)}function yy(i,t,e,n,s,r,a){let o=e==="pinA",l=e==="pinZero",c=o?Wa:l?xm:Nc,h=t.pins[e],u=h===null,d=l?null:o?t.row.a:t.row.l,f=l?"0":o?"A":"L",p=l?i.en("Center","Centro"):u?t.row.trap?i.en("Skipped","Evit\xF3 X"):i.en("No tap","Sin toque"):_m(h),_=l?i.en("Jump to the crossing","Ir al centro"):i.en("Inspect tap ","Ver toque ")+f+" \xB7 "+p,m=t.pin===e,g=!u&&i.bind(e,_,n,s,r,a),v=u?Pu:c,b=g||m?jn:v;i.box(n,s,r,a,g||m?c:u?"#0b1c33":"#071d3bf5",0,11);let y=!u&&!l&&d.pts<=0;u||i.box(n,s,r,5,y?_y:c),i.portrait?(i.txt(f,n+r/2,s+a*.292,38,b,"big","center",r-12),i.txt(p,n+r/2,s+a*.714,25,g||m?jn:Es,l||u?"text":"mono","center",r-16)):(i.txt(f,n+36,s+a*.5,45,b,"big","center",44),i.txt(p,n+65,s+a*.534,25,g||m?jn:Es,l||u?"text":"mono","left",r-85))}function My(i,t,e,n,s){let r=Math.max(-t.from,t.to),a=d=>e+s*.5*(1+d/r),o=i.portrait?22:18,{row:l,leg:c}=t;i.box(e,n-o/2-3,s,o+6,"#041326ef"),l.trap||(i.box(a(-c.w),n-o/2,a(c.w)-a(-c.w),o,"#315c84"),i.box(a(-ce.perfect),n-o/2,a(ce.perfect)-a(-ce.perfect),o,"#217163"));let h=a(0),u=a(t.at);i.path([h,n-o,h,n+o],null,xm,2.8);for(let[d,f,p]of[["pinA",Wa,-1],["pinL",Nc,1]]){if(t.pins[d]===null)continue;let _=a(t.pins[d]);i.circle(_,n+p*(o/2+1),8,f,jn,2.7)}i.path([u,n-o-4,u,n+o+4],null,jn,6),i.path([u,n-o-4,u,n+o+4],null,Es,2.7)}function vm(i,t){let e=t.camera,{row:n,leg:s}=e,{w:r,h:a,portrait:o}=i,l=r/2,c=o?31:Math.max(59,(r-1390)/2),h=r-2*c,u=n.flag===1?Wa:n.flag===-1?Nc:Es,d=o?305:223;i.box(0,0,r,d,i.gradient(0,0,0,d,[[0,"#02142df9"],[.55,"#03152de1"],[1,"rgba(3,24,50,0)"]]));let f=a-(o?295:193);i.box(0,f,r,a-f,i.gradient(0,f,0,a,[[0,"rgba(4,19,43,0)"],[o?.115:.32,"#041833ee"],[1,"#04152eff"]])),i.marker(t,fo(e,t.quiet).frame),gm(i,e,"A"),gm(i,e,"L");let p=o?24:25,_=o?78:64;i.key("verdict",i.en("Back to the result","Volver al resultado"),c,p,o?83:203,_,"close",o?"":i.en("Result","Resultado"));for(let[F,z]of[["prev",2],["next",1]]){let V=o?76:82;i.key(F,F==="next"?i.en("Next pass","Siguiente cruce"):i.en("Previous pass","Cruce anterior"),r-c-z*(V+12)+12,p,V,_,F)}let m=i.en("REPLAY","REPETICI\xD3N")+"   "+Ue(e.index+1)+" / 12",g=o?c+106:l;i.txt(m,g,p+_*.48,o?37:42,Es,"big",o?"left":"center",o?h-292:h-469);let v=_m(e.at),b=e.at>=-s.speed&&Math.abs(Jn(s,e.at).x)<=1,y=t.left<=4900?i.en("Reset in ","Reinicio en ")+Math.ceil(t.left/1e3)+" s":b?n.trap?i.en("Skip the X","Evita la X"):n.veil?i.en("Cloud lifted","Sin la nube"):i.en("Time from center","Desde el centro"):i.en("Before entry","Antes de entrar"),T=Qi(n.flag,i.es)+"   /   "+Ha(n,i.es);o?(i.txt(v,l,147,45,Es,"mono","center",h*.51),i.txt(y,l,196,26,Pu,"text","center",h),i.txt(T,l,a-247,30,u,"text","center",h-30)):(i.txt(v,l,126,42,Es,"mono","center",375),i.txt(y,c,128,25,Pu,"text","left",h*.315),i.txt(T,r-c,128,25,u,"text","right",h*.335));let S=a-(o?143:105),x=o?110:78,M=o?10:16,R=(h-3*M)/4;My(i,e,c+12,S-(o?43:38),h-24);for(let[F,z]of["pinA","pinZero","pinL"].entries())yy(i,e,z,c+F*(R+M),S,R,x);let E=e.at>=e.to,P=e.playing?"pause":E?"again":"play",L=e.playing?i.en("Pause","Pausa"):E?i.en("Replay","Repetir"):i.en("Play","Ver"),I="1/"+uo+"\xD7",D=r-c-R;if(o){let F=i.bind("roll",L+" \xB7 "+I,D,S,R,x);i.box(D,S,R,x,F?"#fff198":Wa,9,8),i.icon(P,D+R/2,S+x*.312,36,jn,3.1),i.txt(I,D+R/2,S+x*.734,26,jn,"mono","center",R-25)}else i.key("roll",L+" \xB7 "+I,D,S,R,x,P,L+"  "+I,!0)}ka();var $t="#f3faff",Qt="#ffcf35",Ln="#071c33",Lu="#03152c",ze="#8bdfff",nn="#cce5f6",Nn="#55f4d8",Rs="#ff765d",ym=Math.PI*2,Sy={play:"M5 2 L21 12 5 22 Z",speaker:"M2 9H6L11.5 4V20L6 15H2Z M15 8Q19 12 15 16 M18 5Q25 12 18 19",moon:"M21 15A9.5 9.5 0 0 1 9 3A9.5 9.5 0 1 0 21 15Z M17 4V10 M14 7H20",sun:"M17 12A5 5 0 1 1 7 12A5 5 0 0 1 17 12Z M12 1V4 M12 20V23 M1 12H4 M20 12H23 M4 4L6 6 M18 18L20 20 M4 20L6 18 M18 6L20 4",silent:"M2 9H6L11.5 4V20L6 15H2Z M16 9L22 15 M16 15L22 9",pause:"M8 5V19 M16 5V19",screen:"M3 9V4H9 M15 4H21V9 M21 15V20H15 M9 20H3V15",compact:"M9 4V9H3 M21 9H15V4 M15 20V15H21 M3 15H9V20",board:"M2 4H22V17H2Z M12 17V21 M7 21H17 M7 13V11 M12 13V7 M17 13V9",help:"M8 8C8 3 17 3 17 8S12 11 12 15 M12 19V19.4 M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12",close:"M5 5L19 19M5 19L19 5",arrow:"M3 12H21M13 4L21 12L13 20",again:"M4 11A8 8 0 1 1 6.6 18 M4 4V11H11",award:"M6 3H18L17 10Q16 15 12 15Q8 15 7 10Z M18 5H22Q22 12 17 12 M6 5H2Q2 12 7 12 M12 15V21M8 21H16",prev:"M16 4L8 12L16 20",next:"M8 4L16 12L8 20",clock:"M12 7V12L15 14M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12",tick:"M4 12L10 18L20 6",replay:"M4 9A9 9 0 1 1 4 16 M4 3V9H10 M10 9L15 12L10 15Z",move:"M4 8H12V20H2V8H4 M11 4H22V15H16M15 10L22 4M16 4H22V10",download:"M12 3V16L7 11M12 16L17 11M3 16V21H21V16"},Nu=Object.fromEntries(Object.entries(Sy).map(([i,t])=>[i,new Path2D(t)])),gi=i=>String(i).replace(/\B(?=(\d{3})+(?!\d))/g,","),Mm={clean:["DEAD CENTER","AL CENTRO"],great:["SHARP","PRECISO"],catch:["CAUGHT","ATRAPADO"],early:["TOO EARLY","MUY PRONTO"],late:["TOO LATE","MUY TARDE"],pass:["MISSED","SE ESCAP\xD3"],trap:["DECOY","SE\xD1UELO"],safe:["LET THROUGH","BIEN VISTO"]},Du=(i,t)=>new Date(Math.floor(i/1e4),Math.floor(i/100)%100-1,i%100).toLocaleDateString(t==="es"?"es-CO":"en-GB",{day:"numeric",month:"short"}).replace(".","").toUpperCase(),Dc=class{constructor(t){this.canvas=t,this.c=t.getContext("2d"),this.buttons=[],this.book=new Map}resize(t,e,n){let s=Math.sqrt(39e5/(t*e)),r=Math.min(n,2.5,s);this.portrait=t/e<1.09,this.scale=this.portrait?Math.min(t/715,e/980):Math.min(t/1440,e/810),this.w=t/this.scale,this.h=e/this.scale,this.d=r*this.scale,this.canvas.width=t*r,this.canvas.height=e*r,this.c.setTransform(this.d,0,0,this.d,0,0),this.book.clear()}txt(t,e,n,s,r=$t,a="text",o="left",l=1/0,c=0){let h=this.c;this.enlarge&&(s=Math.max(s,this.enlarge)),h.font=a==="big"?"900 "+s+"px Race":a==="mono"?"600 "+s+"px Code":(a==="book"?500:700)+" "+s+"px Signal",h.fillStyle=r,h.textAlign=o,h.textBaseline="middle",c&&(h.letterSpacing=c+"px"),l===1/0?h.fillText(t,e,n):h.fillText(t,e,n,l),c&&(h.letterSpacing="0px")}instruction(t,e,n,s){let r=this.c,a=27;if(r.font="500 "+a+"px Signal",r.measureText(t).width<=s){this.txt(t,e,n,a,nn,"book","left",s);return}let o=t.split(" "),l=1,c=1/0;for(let h=1;h<o.length;h++){let u=Math.max(r.measureText(o.slice(0,h).join(" ")).width,r.measureText(o.slice(h).join(" ")).width);u<c&&(l=h,c=u)}this.txt(o.slice(0,l).join(" "),e,n,a,nn,"book","left",s),this.txt(o.slice(l).join(" "),e,n+33,a,nn,"book","left",s)}path(t,e,n=null,s=1){let r=this.c;r.beginPath(),r.moveTo(t[0],t[1]);for(let a=2;a<t.length;a+=2)r.lineTo(t[a],t[a+1]);e&&(r.closePath(),r.fillStyle=e,r.fill()),n&&(r.strokeStyle=n,r.lineWidth=s,r.stroke())}box(t,e,n,s,r,a=0,o=0){this.path([t+a,e,t+n,e,t+n-a,e+s-o,t+n-a-o,e+s,t,e+s,t+a,e],r)}circle(t,e,n,s,r=null,a=1){if(n<=0)return;let o=this.c;o.beginPath(),o.arc(t,e,n,0,ym),s&&(o.fillStyle=s,o.fill()),r&&(o.lineWidth=a,o.strokeStyle=r,o.stroke())}gradient(t,e,n,s,r){let a=this.c.createLinearGradient(t,e,n,s);for(let[o,l]of r)a.addColorStop(o,l);return a}icon(t,e,n,s,r,a=2.1){let o=this.c;Nu[t]&&(o.save(),o.translate(e-s/2,n-s/2),o.scale(s/24,s/24),o.lineWidth=a,o.lineJoin="round",o.lineCap="round",o.strokeStyle=r,o.fillStyle=r,t==="play"?o.fill(Nu[t]):o.stroke(Nu[t]),o.restore())}brand(t,e,n=1,s=Qt){let r=this.c;r.save(),r.translate(t,e),r.scale(n,n),this.path([0,9,37,26,79,0,62,29,37,41],s),this.path([14,33,36,44,61,32,37,65],s),this.path([25,6,50,7,37,19],$t),r.restore()}diamond(t,e,n,s=!1,r=Ln){let a=this.c;if(!s)this.path([t,e-n,t+n,e,t,e+n,t-n,e,t,e-n],Qt,r,n*.15),this.circle(t,e,n*.26,Ln);else{a.save(),a.lineCap="square";for(let[o,l]of[[.72,Ln],[.42,Rs]])this.path([t-n*.68,e-n*.68,t+n*.68,e+n*.68],null,l,n*o),this.path([t-n*.68,e+n*.68,t+n*.68,e-n*.68],null,l,n*o);a.restore()}}en(t,e){return this.es?e:t}bind(t,e,n,s,r,a){return this.buttons.push({id:t,label:e,left:n*this.scale,top:s*this.scale,w:r*this.scale,h:a*this.scale}),this.view.hot===t}key(t,e,n,s,r,a,o,l="",c=!1){let h=this.bind(t,e,n,s,r,a),u=c?Ln:h?Qt:$t;this.box(n,s,r,a,c?h?"#ffe788":Qt:h?"#092c4a":"rgba(4,21,45,.79)",a*.131,4),o&&this.icon(o,n+(l?a*.55:r*.52),s+a*.5,a*.45,u,o==="pause"?3.7:2),l&&this.txt(l,n+r*.5+(o?a*.24:0),s+a*.51,a*.33,u,"text","center",r-(o?1.35:.4)*a)}top(t,e=!1){let n=this.es,s=this.portrait,r=s?28:32,a=s?74:this.scale<.58?69:54,o=this.w-(s?28:44),l=(c,h,u,d="",f=a*1.22)=>{o-=f,this.key(c,h,o,r,f,a,u,d),o-=9};e?l("pause",this.en("Pause","Pausar"),"pause"):t.fullAllowed&&l("full",this.en("Fullscreen","Pantalla completa"),t.full?"compact":"screen"),l("audio",t.muted?this.en("Enable sound","Activar audio"):this.en("Mute sound","Silenciar"),t.muted?"silent":"speaker"),e||(l("lang",n?"English":"Espa\xF1ol",null,n?"EN":"ES"),t.canCycle&&l("light",t.night?this.en("Day circuit (N)","Circuito diurno (N)"):this.en("Night circuit \xB7 no WebGL (N)","Circuito nocturno sin WebGL (N)"),t.night?"sun":"moon"),l("wall",this.en("Open spectator wall","Abrir marcador de p\xFAblico"),"board",s?"":this.en("Live board","Marcador"),s?a*1.2:this.scale<.57?217:173),t.connected&&this.circle(o+20,r+9,6,Nn,Lu,2))}cta(t,e,n,s,r,a,o=!1){let l=this.bind(t,e,n,s,r,a),c=l?4:0,h=l?"#ffe581":Qt,u=this.c;if(u.save(),u.translate(0,-c),this.box(n,s+7,r,a,"#be6508",a*.2,8),this.box(n,s,r,a,h,a*.2,8),this.path([n+a*.2,s+1,n+r-2,s+1],null,"#fff1a9",3),this.icon("play",n+a*.59,s+a*.51,a*.383,Ln),this.txt(e,n+a*.93,s+a*.49,a*.47,Ln,"big","left",r-a*(o?2.51:1.35)),o){let d=this.en("SPACE","ESPACIO"),f=r-a*1.49;this.box(n+f,s+a*.306,a*1.137,a*.405,"rgba(7,28,51,.13)",5),this.txt(d,n+f+.569*a,s+a*.508,a*.186,Ln,"mono","center",a*.997)}u.restore()}mini(t,e,n,s,r,a,o=55){let l=this.bind(t,e,s,r,a,o),c=l?Qt:$t;this.icon(n,s+.35*o,r+.5*o,.463*o,c),this.txt(e,s+.736*o,r+.5*o,o*.358,c,"text","left",a-.9*o),l&&this.box(s+.74*o,r+o*.807,a-.93*o,2.5,Qt)}markTitle(t,e,n){let s=this.c;s.save(),s.translate(t,e),s.scale(n,n),this.txt("SKY",1,-23,146,$t,"big","left",234,-2);for(let r=0;r<3;r++)this.box(236+r*44,-65,42,34,r===2?Qt:"#effaff",10);this.txt("CLASP",-2,105,181,Qt,"big","left",479,-5),s.restore()}base(){let t=this.w,e=this.h,n=this.gradient(0,0,0,e,[[0,"rgba(1,16,42,.45)"],[.19,"rgba(1,29,61,0)"],[.65,"rgba(1,27,59,0)"],[1,"rgba(2,14,32,.80)"]]);this.box(0,0,t,e,n)}home(t){let e=this.w,n=this.h,s=this.portrait,r=this.c,a=s?39:Math.max(69,e*.062),o=t.board,l=o.rows[0],c=t.quiet?1700:t.inMode;this.base();let h=s?this.gradient(0,n*.27,0,n*.895,[[0,"rgba(4,21,43,0)"],[.38,"rgba(3,25,54,.55)"],[.69,"rgba(1,18,41,.92)"],[1,"rgba(0,15,36,.99)"]]):this.gradient(0,n*.28,e*.59,n*.36,[[0,"rgba(2,18,43,.96)"],[.45,"rgba(3,25,54,.86)"],[.74,"rgba(2,30,60,.55)"],[1,"rgba(2,29,58,0)"]]);this.box(0,0,e,n,h);let u=this.en("DAILY RACE","CARRERA DEL D\xCDA");s?this.brand(33,36,.78):(this.brand(47,36,.68),this.txt("KESTREL BASIN",117,57,17,$t,"mono","left",212,1.4),this.box(342,46,1.4,21,"rgba(193,228,246,.5)"),this.txt(Du(o.day,t.lang),366,57,16,nn,"mono")),this.top(t);let d=s?n*.502:n*.287,f=s?Math.min(1.25,(n-490)/606):Math.min(n/795,e/1540,1.4),p=s?e-2*a:Math.min(477*f,e*.362),_=s?d+139*f:d+199*f;r.save(),r.translate(-34*(1-pn(c/550)),0),r.globalAlpha=.5+.5*pn(c/430),s?(this.txt("SKY",a-4,d,124*f,$t,"big","left",193*f,-4),this.txt("CLASP",a+194*f,d,124*f,Qt,"big","left",e-2*a-194*f,-4)):this.markTitle(a,d,f),r.restore();let m=s?57:42*f,g=s?_-30*f:_,v=s?32:Math.max(25,22*f);this.diamond(a+v*.56,g,v*.65,!1,"#071932"),this.txt(this.en("Tap as the diamond crosses the ring.","Pulsa cuando el rombo cruce el aro."),a+v*1.82,g,v,$t,"text","left",p-v*1.94),this.diamond(a+v*.56,g+m,v*.64,!0),this.txt(this.en("Let the decoys pass.","Deja pasar las equis."),a+v*1.82,g+m,v,$t,"text","left",p-v*1.93);let b=s?g+m+49:g+m+56*f,y=s?108:92*f,T=p*.647;this.cta("race","SOLO",a,b,T,y,!s&&this.scale>.61),um(this,a+T+9,b,p-T-9,y);let S=s?75:Math.max(66,59*f);this.mini("practice",this.en("Practice","Practicar"),"clock",a+4,b+y+17,p*.47,S),this.mini("help",this.en("How to play","C\xF3mo jugar"),"help",a+p*.5,b+y+17,p*.5,S);let x=s?a:e-427,M=s?n-97:n-99;if(!s||M>b+y+S+43){s||this.box(x-30,M-3,e-x+45,76,"rgba(3,20,45,.76)",15),this.icon(l?"award":"clock",x+11,M+31,s?49:40,Qt,1.9);let R=l?this.en("TODAY\u2019S LEADER","L\xCDDER DEL D\xCDA"):this.en("RACE FORMAT","FORMATO");this.txt(s&&!l?u+"   /   "+Du(o.day,t.lang):R,x+52,M+15,s?19:13,ze,"mono","left",e-x-64,1.7),this.txt(l?an(l.id,o.day)+"    "+gi(l.score):this.en("12 passes   /   30 seconds","12 cruces   /   30 segundos"),x+52,M+47,s?29:22,$t,"text","left",e-x-65)}if(!s){let R=t.temporary?this.en("Scores in memory","Resultados temporales"):t.offline?this.en("Ready offline","Disponible sin conexi\xF3n"):this.en("Local leaderboard","Marcador local");this.circle(58,n-39,4,t.temporary?Qt:Nn),this.txt(R,73,n-40,15,nn,"text")}}lapBar(t,e){let n=this.w,s=this.h,r=this.portrait,a=this.c,{plan:o}=t,l=r?148:52,c=o.legs,h=r?42:35,u=n*.5-h*c.length*.5;this.txt(t.playback?this.en("REPLAY","REPETICI\xD3N"):t.practice?this.en("PRACTICE","PR\xC1CTICA"):this.en("SCORE","PUNTOS"),r?34:56,r?34:40,r?21:15,ze,"mono","left",240,1.6),this.txt(gi(e.score),r?31:53,r?85:89,r?74:67,$t,"big","left",r?235:250);for(let f of c){let p=u+f.i*h,_=f.i===e.i,m=f.i<e.i||_&&e.known,g=_?Qt:"rgba(215,237,255,.34)";if(m){let v=o.f.offset(f.i),b=o.f.points(f.i,v);g=b>0?Qt:f.trap&&b===0?Nn:Rs}this.box(p,l+(_?0:3),h-4,_?13:7,g,3)}let d=Math.min(o.duration,Math.max(0,e.t))/o.duration;if(this.box(0,0,n,4,"#061b37"),this.box(0,0,n*d,4,Qt),e.i>=0){let p=(!t.eligible&&!t.practice&&!t.playback?this.en("UNRANKED","SIN PUESTO"):e.l?.veil?this.en("CLOUD RUN","ENTRE NUBES"):this.en("PASS","CRUCE"))+"   "+Ue(Math.min(12,1+e.i))+" / 12";this.txt(p,n/2,l+40,r?22:16,$t,"mono","center",380,1.3)}if(t.playback?this.key("back",this.en("Back","Volver"),n-(r?125:106),30,r?95:67,r?76:52,"close"):this.top(t,!0),t.rival&&e.i>=0){let f=Or(e,t.rival)??0,p=r?35:56,_=r?225:151,m=this.en("vs ","vs ")+t.rivalName,g=f>0?"+"+gi(f):f===0?"\xB10":"\u2212"+gi(-f);this.box(p-12,_-18,r?300:258,37,"rgba(3,21,46,.65)",5),this.txt(m,p,_,r?19.5:15.4,$t,"mono","left",r?178:162),this.txt(g,p+(r?267:224),_,r?21:17,f<0?"#ffad95":Nn,"mono","right",77)}t.entry&&!r&&this.txt(t.entry,n-45,s-40,17,nn,"mono","right",310,1)}marker(t,e){let n=this.c,s=this.w,r=this.h,a=this.portrait,o=e.l,l=s/2,c=r/2,h=l*o.w/o.speed,u=Jn(o,e.dt),d=l*(1+u.x),f=c+l*u.y,p=e.age,_=o.trap?Rs:Qt,m=e.known&&e.points>0,g=t.quiet?0:.5+.5*Math.cos(e.t*.009);n.save(),n.translate(l,c),n.rotate(Math.atan(o.dir*o.slope/58));let v=s*.43;n.setLineDash([7,13]),this.path([-v,0,-h,0],null,"rgba(239,252,255,.5)",2),this.path([h,0,v,0],null,"rgba(239,252,255,.5)",2),n.setLineDash([]);let b=m?Nn:_;o.trap||(this.path([0,-h*.68,0,-h*.26],null,"rgba(0,20,42,.60)",3.5),this.path([0,h*.26,0,h*.68],null,"rgba(0,20,42,.60)",3.5),this.path([0,-h*.69,0,-h*.24],null,"#fbfdff",1.5),this.path([0,h*.24,0,h*.69],null,"#fbfdff",1.5)),this.circle(0,0,h,o.trap?"rgba(244,73,37,.105)":m?"rgba(48,239,215,.16)":"rgba(255,216,23,.104)",Ln,7),this.circle(0,0,h,null,b,3);for(let y of[-1,1])this.path([y*(h+11),-14,y*(h-1),0,y*(h+11),14],b);if(m&&p>=0&&p<540&&!t.quiet){let y=p/540;n.globalAlpha=(1-y)**2,this.circle(0,0,h*(1+.94*pn(y)),null,Nn,10*(1-y));for(let T=0;T<31;T++){let S=T*ym/31+Math.sin(T*17.9)*.12,x=Math.cos(S),M=Math.sin(S),R=h*(.8+pn(y)*(.44+.61*(.5+.5*Math.sin(T*5.72))));this.path([x*R,M*R,x*(R+10+13*Math.sin(T*7)),M*(R+10+13*Math.sin(T*7))],null,T%2?$t:Qt,3)}}if(n.restore(),e.known){if(e.pressed){let y=Jn(o,e.offset),T=l*(1+y.x),S=c+l*y.y,x=m?Nn:Rs;this.circle(T,S,17,Ln,x,3),this.icon(m?"tick":"close",T,S,24,x,3),Math.abs(T-l)>23&&(this.path([T,S+22,T,c+h*.54,l,c+h*.54],null,Ln,5),this.path([T,S+22,T,c+h*.54,l,c+h*.54],null,x,2))}}else{let y=a?29:24;if(n.save(),n.globalAlpha=1-e.hidden,this.circle(d,f,y+6,"rgba(1,18,41,.9)",$t,2),this.diamond(d,f,y,o.trap),n.restore(),!t.camera&&e.p<-.68){let T=Te((-e.p-.68)/.19);n.save(),n.globalAlpha=T,this.icon(o.dir>0?"next":"prev",l-o.dir*s*.433,c+l*Jn(o,-.87*o.speed).y+60,41,_,3.5),n.restore()}}}race(t){let e=this.w,n=this.h,s=this.c,r=this.portrait,a=t.frame;if(this.base(),this.box(0,0,e,r?300:202,this.gradient(0,0,0,r?300:202,[[0,"rgba(0,18,46,.65)"],[1,"rgba(0,14,35,0)"]])),this.lapBar(t,a),a.phase==="intro"){let u=Math.max(0,Math.floor(a.t/(t.plan.f.intro/3))),d=3-u,f=t.quiet?0:a.t%650/650;this.circle(e/2,n/2,r?63:107,"rgba(4,22,47,.91)"),this.txt(String(d),e/2,n/2,r?99:140+12*(1-pn(f*3)),Qt,"big","center");let p=n*(r?.69:.828);this.diamond(e*.5-120,p,21),this.txt(this.en("TAP","PULSA"),e*.5-87,p,27,$t,"text"),this.diamond(e*.5+53,p,19,!0),this.txt(this.en("SKIP","PASA"),e*.5+86,p,27,$t,"text"),t.playback&&this.txt(this.en("Recorded timing","Tiempos grabados"),e*.5,p+52,19,ze,"text","center");return}if(a.phase!=="run")return;this.marker(t,a);let o=e/2,l=r?n*.743:Math.max(.823*n,n/2+e*.139+31),c=r?76:55,h=r?30:25;if(a.known){let u=a.result==="safe"||a.points>0,d=u?Nn:Rs,f=Mm[a.result][this.es?1:0],p=a.points!==0?"  "+(a.points>0?"+":"\u2212")+Math.abs(a.points):"",_=t.quiet?1:pn((a.age+23)/152);s.save(),s.translate(0,12*(1-_)),this.box(o-230,l-39,460,79,"rgba(1,19,39,.83)",15,9),this.txt(f+p,o,l-1,r?60:53,d,"big","center",393),s.restore();let m=a.l.trap?u?this.en("Good read","Bien le\xEDdo"):this.en("Skip every X","Deja pasar la X"):a.pressed?a.offset===0?this.en("Exactly on time","Justo a tiempo"):Math.abs(a.offset)+this.en(" ms "+(a.offset<0?"early":"late"),a.offset<0?" ms antes":" ms despu\xE9s"):this.en("One tap per diamond","Un toque por rombo");this.txt(m,o,l+c+3,r?24:20,$t,"mono","center",598)}else{let u=a.l.trap?this.en("LET IT PASS","D\xC9JALO PASAR"):a.l.veil?this.en("PREDICT THE CROSSING","ANTICIPA EL CRUCE"):this.en("TAP INSIDE THE RING","PULSA DENTRO DEL ARO"),d=a.l.trap?this.en("Decoy  /  \u2212"+ce.penalty+" if tapped","Se\xF1uelo  /  \u2212"+ce.penalty+" si pulsas"):a.l.veil?this.en("The jet fades before the ring","El avi\xF3n se ocultar\xE1 antes del aro"):this.en("One tap or spacebar","Un toque o barra espaciadora");this.box(o-237,l-35,474,71,"rgba(2,19,42,.86)",15,10),this.diamond(o-193,l,19,a.l.trap),this.txt(u,o+17,l,r?43:39,a.l.trap?"#ff997c":Qt,"big","center",339),this.txt(d,o,l+c,r?h-5:19,$t,"text","center",624)}if(t.playback&&t.rival){let u=t.rival.f.offset(a.i);if(u!==t.rival.f.empty&&a.dt>=u){let d=Jn(a.l,u),f=o*(1+d.x),p=n/2+o*d.y;this.path([f-8,p-51,f+8,p-51,f,p-35],ze,Ln,2)}}}strip(t,e,n,s,r,a=-1){let o=this.portrait,l=s/t.rows.length,c=n+r*.48;this.box(e,n,s,r,"rgba(0,14,34,.55)"),this.path([e,c,e+s,c],null,"#6594b0",1.3);for(let h of t.rows){let u=h.i,d=e+(u+.5)*l,f=h.pts>0||h.res==="safe",p=f?h.trap?Nn:Qt:Rs,_=c+(h.tap?Kt(h.offset/200,-1,1):0)*r*.335;if(u===a&&this.box(e+l*u,n,l,r,"rgba(139,223,255,.18)"),h.trap?this.icon(f?"tick":"close",d,c,o?25:20,p,2.7):h.tap?(this.path([d,c,d,_],null,p,2.9),this.circle(d,_,o?6.4:5.5,p)):this.icon("close",d,c,o?24:17,Rs,2.9),!h.trap&&h.rival!==null&&h.rival>-9999){let m=c+Kt(h.rival/200,-1,1)*r*.335;this.path([d-6,m-7,d+6,m-7,d,m+5,d-6,m-7],ze,"#092342",1.2)}this.txt(String(u+1),d,n+r+(o?17:13),o?17:13,u===a?Qt:nn,"mono","center")}}result(t){let{info:e,receipt:n,rival:s,rivalName:r,playback:a,practice:o}=t;if(!e)return;let l=this.w,c=this.h,h=this.portrait;this.base();let u=h?38:Math.max(70,l*.063),d=h?44:47,f=h?l:u+Math.min(l*.556,798);this.box(0,0,f+53,c,this.gradient(0,0,f+53,c*.12,[[0,"#03162e"],[.68,"rgba(3,23,49,.974)"],[1,"rgba(2,26,52,.86)"]]),0,h?0:128);let p=h?Kt(c/1255,.83,1.24):Kt(c/841,.953,1.45),_=h?l-2*u:f-u-69,m=n?n.name:o?this.en("PRACTICE","PR\xC1CTICA"):this.en("UNRANKED","SIN PUESTO");this.brand(u,d,.669),this.txt(m,u+72,d+21,h?27:22,$t,"mono","left",_*.58);let g=n?.rank===1?this.en("LEADER","L\xCDDER"):n?n.rank?"#"+Ue(n.rank):this.en("FINISHED","FINAL"):this.en("FREE RUN","VUELO LIBRE"),v=h?181:159;this.box(u+_-v,d-4,v,51,n?.rank===1?Qt:"#173957",11),this.txt(g,u+_-v/2,d+20,h?26:22,n?.rank===1?Lu:$t,"big","center",v-39,1.1);let b=d+(h?169:146)*p,y=t.quiet?1:Kt(t.inMode/440),T=1-.15*(1-pn(y*1.8))+.046*Math.sin(Math.PI*y)**2;this.txt(gi(e.score),u-3,b,(h?171:157)*p*T,Qt,"big","left",_*.64),this.txt(this.en("OUT OF 9,000","DE 9.000"),u+_,b+20,h?20:17,nn,"mono","right",_*.31);let S=b+(h?134:110)*p;this.box(u,S-36,_,1,"rgba(178,221,248,.33)");let x=[[e.hits+"/9",this.en("Caught","Aciertos")],[e.avoids+"/3",this.en("X skipped","X evitadas")],[e.bias===null?"\u2014":(e.bias>0?"+":"")+e.bias+" ms",this.en("Median tap","Mediana")]];for(let X=0;X<x.length;X++){let G=u+X*_/3;this.txt(x[X][0],G,S+3,(h?53:47)*p,$t,"big","left",_/3-20),this.txt(x[X][1],G,S+(h?51:42)*p,h?24:19,nn,"text","left",_/3-13)}S+=(h?115:97)*p;let M=t.review??e.swingRow.i;this.txt(this.en("EARLY","ANTES"),u,S+1,h?18:13,nn,"mono"),s&&this.txt("\u25BC  "+r,u+_,S+1,h?19:14,ze,"mono","right",_/2);let R=(h?156:94)*p;this.strip(e,u,S+22,_,R,M);let E=S+22+R+54*p;this.txt(this.en("LATE","DESPU\xC9S"),u,E-5,h?18:13,nn,"mono");let P=e.rows[M],L="",I="";if(e.presses===0?(L=this.en("No inputs recorded","No hubo pulsaciones"),I=this.en("Tap once inside the ring. Try practice for a slower run.","Pulsa dentro del aro. La pr\xE1ctica es m\xE1s lenta.")):P.res==="trap"?(L=this.en("Hold back on the X","Espera ante la X"),I=this.en("Letting this decoy through saves "+ce.penalty+" points.","Dejar pasar este se\xF1uelo ahorra "+ce.penalty+" puntos.")):P.res==="safe"?(L=this.en("Clean read","Buena lectura"),I=this.en("You let a decoy go. No penalty.","Dejaste pasar el se\xF1uelo. Sin penalizaci\xF3n.")):P.tap?(L=P.pts===1e3?this.en("Dead center","Al centro"):Math.abs(P.offset)+this.en(P.offset<0?" ms early":" ms late",P.offset<0?" ms antes":" ms despu\xE9s"),I=P.pts===1e3?this.en("Within the "+ce.perfect+" ms center window.","Dentro del margen de "+ce.perfect+" ms."):P.offset<0?this.en("Let the jet fly a little farther.","Deja que avance un poco m\xE1s."):this.en("Start the tap a little sooner.","Anticipa un poco la pulsaci\xF3n.")):(L=this.en("A diamond slipped away","Se escap\xF3 un rombo"),I=P.veil?this.en("Keep counting its speed once the cloud rolls in.","Mant\xE9n el ritmo cuando aparezca la nube."):this.en("Catch it anywhere inside the ring.","Pulsa en cualquier punto dentro del aro.")),s&&P.rival!==null){let X=P.rival===t.plan.f.empty?this.en("skipped","pas\xF3"):P.rival+" ms";I=r+"  "+X+"    /    "+this.en("You ","T\xFA ")+(P.tap?P.offset+" ms":this.en("skipped","pasaste"))}let D=E+(h?51:32)*p;this.txt(this.en("Pass ","Cruce ")+Ue(M+1)+"   /   "+L,u,D,h?32:27,$t,"text","left",_-(h?151:121)),this.txt(I,u,D+(h?47:35)*p,h?24:19,ze,"book","left",_-14),this.key("prev",this.en("Previous pass","Cruce anterior"),u+_-(h?136:113),D-(h?34:24),h?67:53,h?62:48,"prev"),this.key("next",this.en("Next pass","Cruce siguiente"),u+_-(h?67:55),D-(h?34:24),h?67:53,h?62:48,"next");let F=c-(h?173:137)*p,z=_*(h?.566:.578);this.cta("home",this.en("NEXT PILOT","SIGUIENTE"),u,F,z,(h?95:77)*p,!1),this.key("again",this.en("Replay run","Ver repetici\xF3n"),u+z+14,F,_-z-14,(h?95:77)*p,"replay",this.en("Replay","Ver vuelo")),this.txt(this.en("Resets in ","Reinicio en ")+Math.max(0,Math.ceil(t.left/1e3))+" s",u,c-28,h?22:15,nn,"mono"),t.temporary&&this.txt(this.en("In memory only","Solo en memoria"),u+_,c-28,h?22:16,Qt,"text","right",_*.44);let V=D+47*p+33;if(!h||F-V>=120){let X=h?u+14:f+89,G=h?_-28:l-X-54,$=h?(F+V)*.5-39:c*.657;h?(this.box(u,$-24,_,126,"rgba(1,18,41,.83)",13,11),this.box(u+6,$-15,5,100,ze,0)):(this.box(X-23,$-33,G+43,174,"rgba(1,18,41,.83)",17,15),this.txt(s?this.en("LEAD TRACE","DUELO"):this.en("FLIGHT NOTE","NOTA DE VUELO"),X+8,$+1,16,ze,"mono","left",G-15,1.5));let st=n?.id>1?this.en("Earlier time unavailable","Sin registro anterior"):this.en("No rival yet","Todav\xEDa sin rival"),Q=this.en("Your run sets a target for the next pilot.","Tu vuelo marca el reto para el siguiente.");n?s&&(st=e.overtook===null?this.en("Tied on points","Empate en puntos"):(e.rows.at(-1).gap>0?r:this.en("You","T\xFA"))+this.en(" led from #"," al frente desde #")+Ue(e.overtook+1),Q=e.swingLoss>0?this.en("Largest loss: ","Mayor diferencia de ")+e.swingLoss+this.en(" points on pass "," puntos en el cruce ")+Ue(e.swingRow.i+1)+".":this.en("You matched or beat them on every pass.","Igualaste o superaste cada cruce del rival.")):(st=o?this.en("Clear skies","Cielo despejado"):this.en("No score saved","Sin guardar"),Q=o?this.en("Practice stays off the board.","La pr\xE1ctica queda fuera del marcador."):this.en("Return to race for a place on the board.","Vuelve a competir por un puesto.")),this.txt(st,X+8,$+(h?15:50),h?42:41,Qt,"big","left",G-15),this.txt(Q,X+8,$+(h?65:99),h?24:18,$t,"text","left",G-15)}}curtain(t){let e=this.w,n=this.h,s=this.portrait,r=t.mode==="pause";this.box(0,0,e,n,"rgba(1,18,39,.84)");let a=s?e-72:938,o=s?Math.min(n-71,1050):Math.min(n-63,715),l=(e-a)*.5,c=(n-o)*.5;this.box(l,c,a,o,"#071d36",0,39),this.box(l,c,a,5,Qt),this.txt(r?this.en("PAUSED","EN PAUSA"):this.en("FLIGHT SCHOOL","ESCUELA DE VUELO"),l+40,c+75,s?61:69,Qt,"big","left",a-(r?128:s?232:351)),this.key(r?"unpause":"back",this.en("Close","Cerrar"),l+a-93,c+32,68,62,"close"),r||this.key("desk",this.en("Save replays","Guardar v\xEDdeos"),l+a-(s?184:292),c+32,s?79:190,62,"download",s?"":this.en("Replays","V\xEDdeos"));let h=r&&t.duel?[[this.en("Both pilots are on hold.","Ambos pilotos en pausa."),this.en("A on the left, L on the right. Your flags are safe.","A a la izquierda y L a la derecha. Conservan sus banderas.")],[this.en("Leaving the booth?","\xBFSe van del puesto?"),this.en("A reset clears both sides. Duels never change the daily board.","Reiniciar borra el duelo. Ning\xFAn duelo cambia la clasificaci\xF3n diaria.")]]:r?[[this.en("Your turn is on hold.","Tu turno est\xE1 en pausa."),this.en("A paused race finishes off the leaderboard.","Una carrera pausada queda fuera de la clasificaci\xF3n.")],[this.en("Need a new pilot?","\xBFCambia el piloto?"),this.en("Return to the start to reset the booth.","Vuelve al inicio para reiniciar el puesto.")]]:[[this.en("One press per pass","Una pulsaci\xF3n por cruce"),this.en("Tap anywhere or press Space when the gold diamond is inside the ring.","Toca o pulsa Espacio con el rombo dorado dentro del aro.")],[this.en("Closer is better","Apunta al centro"),this.en("Score "+ce.edge+"\u2013"+gi(ce.max)+". Within "+ce.perfect+" ms of center earns the full "+gi(ce.max)+".","De "+ce.edge+" a "+ce.max.toLocaleString("es-CO")+" puntos. A "+ce.perfect+" ms del centro o menos ganas el m\xE1ximo.")],[this.en("Ignore every X","Deja pasar cada X"),this.en("Three decoys cost "+ce.penalty+" points each if tapped.","Pulsar un se\xF1uelo cuesta "+ce.penalty+" puntos. Hay tres por vuelo.")],[this.en("Read the clouds","Lee las nubes"),this.en("The final four jets fade out. Follow their pace to predict the crossing.","Los \xFAltimos cuatro se ocultan. Sigue su ritmo y anticipa el cruce.")],[this.en("Slow practice","Pr\xE1ctica lenta"),this.en("A clear sky and more time to learn. Only uninterrupted races rank.","Cielo despejado. Solo se clasifican carreras sin pausa.")]],u=(o-277)/h.length;h.forEach(([f,p],_)=>{let m=c+147+_*u;this.txt(Ue(_+1),l+41,m,s?24:21,ze,"mono"),this.txt(f,l+99,m,s?29:24,$t,"text","left",a-142),s?this.instruction(p,l+41,m+42,a-82):this.txt(p,l+99,m+35,20,nn,"book","left",a-142)});let d=r?this.en("RESUME","CONTINUAR"):this.en("RACE","COMPETIR");this.cta(r?"resume":"race",d,l+38,c+o-109,a*.499,73),this.mini(r?"home":"practice",r?this.en("Start over","Reiniciar"):this.en("Practice","Practicar"),r?"again":"clock",l+a*.604,c+o-107,a*.36,68)}wall(t){let e=this.w,n=this.h,s=this.portrait;this.box(0,0,e,n,this.gradient(0,0,e,n,[[0,"rgba(2,14,36,.98)"],[.42,"rgba(6,31,62,.92)"],[1,"rgba(5,32,66,.69)"]]));let r=t.board,a=t.broadcast,o=s?34:65,l=s?39:47;this.brand(o,l,.841),this.txt("SKYCLASP",o+84,l+28,58,$t,"big","left",264),s||this.txt(this.en("KESTREL BASIN","KESTREL BASIN")+"   /   "+Du(r.day,t.lang),o+341,l+31,18,ze,"mono","left",396,1.6);let c=s?68:56,h=e-(s?243:336);this.key("lang",this.en("Espa\xF1ol","English"),h,l,c*1.24,c,null,this.es?"EN":"ES"),t.fullAllowed&&this.key("full",this.en("Fullscreen","Pantalla completa"),h+c*1.34,l,c*1.24,c,t.full?"compact":"screen");let u=s?e-2*o:e*.5,d=s?139:151,f=s?Math.max(455,n*.46):n-d-72;this.txt(this.en("TODAY\u2019S TOP PILOTS","MEJORES DE HOY"),o,d+22,s?49:54,$t,"big","left",u*.65),this.txt(r.seq+"   "+this.en(r.seq===1?"RUN":"RUNS",r.seq===1?"VUELO":"VUELOS"),o+u-10,d+26,s?17:19,ze,"mono","right",u*.3);let p=Math.min(8,Math.floor((f-70)/53)),_=Math.min(89,(f-70)/Math.max(1,p));for(let y=0;y<p;y++){let T=r.rows[y],S=y===0&&T,x=!!T&&T.id===a?.receipt?.id,M=d+72+y*_;this.box(o,M,u,_-6,S?Qt:x?"#125378":"rgba(3,19,40,.69)",9);let R=S?Lu:$t;this.txt(Ue(y+1),o+28,M+_*.454,_*.41,S?Ln:ze,"big"),T?(this.txt(an(T.id,r.day),o+91,M+_*.452,_*.51,R,"big","left",u*.54),this.txt(gi(T.score),o+u-32,M+_*.452,_*.481,R,"mono","right",u*.29)):this.txt(this.en("Open spot","Puesto libre"),o+94,M+_*.45,s?22:19,"#8ba8c2","text")}let m=s?o:u+o+65,g=s?d+f+18:d+9,v=e-m-o,b=n-g-46;if(this.box(m-8,g,v+8,b,"rgba(2,21,42,.82)",0,36),!a)this.icon("award",m+v/2,g+b*.28,Math.min(b*.245,123),Qt,1.58),this.txt(this.en("STEP UP TO FLY","TU TURNO"),m+v/2,g+b*.51,Math.min(66,b*.153),$t,"big","center",v-50),this.txt(this.en("Start a race on the game screen.","Inicia una carrera en la pantalla de juego."),m+v/2,g+b*.7,s?25:23,nn,"text","center",v-43),this.txt(this.en("The live score will appear here.","Aqu\xED ver\xE1s el marcador en vivo."),m+v/2,g+b*.8,s?23:21,ze,"book","center",v-51);else{let{frame:y,info:T,entry:S,mode:x,practice:M,playback:R}=a,E=T&&a.eligible&&a.rival?T.overtook:null,P=R?this.en("REPLAY","REPETICI\xD3N"):x==="pause"?this.en("PAUSED","PAUSA"):M?this.en("PRACTICE","PR\xC1CTICA"):a.eligible===!1?this.en("UNRANKED","SIN PUESTO"):x==="finish"?this.en("FINISHED","FINAL"):this.en("ON COURSE","EN VUELO");if(this.circle(m+34,g+b*.089,6,x==="finish"?Qt:Nn),this.txt(P,m+53,g+b*.09,s?20:17,ze,"mono","left",v*.54,1.3),y?.phase==="run"&&this.txt(Ue(y.i+1)+" / 12",m+v-31,g+b*.09,20,$t,"mono","right"),E!==null){let L=T.rows.at(-1).gap<0,I=(L?this.en("LED FROM #","L\xCDDER DESDE #"):this.en("BEHIND FROM #","DETR\xC1S DESDE #"))+Ue(E+1);this.txt(I,m+v-29,g+b*.09,s?19:17,L?Nn:$t,"mono","right",v*.46)}if(this.txt(S||this.en("PILOT","PILOTO"),m+v*.5,g+b*.227,Math.min(63,b*.12),$t,"big","center",v-44),this.txt(gi(y?.score??T?.score??0),m+v*.5,g+b*.428,Math.min(139,b*.25),Qt,"big","center",v-36),y?.phase==="run"&&x!=="finish"){let L=a.eligible?Or(y,a.rival):null,I=xu(y.p),D=g+b*(L===null?.674:.64),F=Math.min(v*.395,b*.453),z=F*(y.l.w/y.l.speed);if(L!==null){let X=L>0?"+":L<0?"\u2212":"\xB1";this.txt(X+gi(Math.abs(L))+"   vs   "+a.rivalName,m+v/2,g+b*.79,Math.min(25,b*.054),L<0?"#ffad95":Nn,"mono","center",v-58)}this.path([m+v*.1,D,m+v*.9,D],null,"#6890aa",3),this.circle(m+v*.5,D,z,"#193857",Qt,4),!y.known&&y.hidden<.75&&this.diamond(m+v*.5+F*I*y.l.dir,D,Math.min(21,b*.05),y.l.trap);let V=y.known?Mm[y.result][this.es?1:0]:y.l.veil?this.en("CLOUD RUN","ENTRE NUBES"):this.en("WATCH THE RING","MIRA EL ARO");this.txt(V,m+v/2,g+b*.888,Math.min(46,b*.116),$t,"big","center",v-51)}else T?(this.strip(T,m+29,g+b*.57,v-56,b*.21,E??T.swingRow.i),this.txt(T.hits+"/9   "+this.en("caught","aciertos")+"    "+T.avoids+"/3   "+this.en("skipped","evitadas"),m+v/2,g+b*.902,23,ze,"text","center",v-52)):this.txt(this.en("GET READY","PREP\xC1RATE"),m+v/2,g+b*.73,52,ze,"big","center",v-42)}this.txt(this.en("This browser only","En este navegador")+"    /    "+(t.offline?this.en("Ready offline","Disponible sin conexi\xF3n"):this.en("Local board","Marcador local")),o,n-25,s?18:14,nn,"mono","left",e-2*o)}draw(t){this.view=t,this.es=t.lang==="es",this.buttons=[];let e=t.duel||t.broadcast?.duel||t.mode==="pair";switch(this.enlarge=e||t.mode==="home"?Math.min(27,10.5/this.scale):0,this.c.clearRect(0,0,this.w+1,this.h+1),t.mode){case"home":this.home(t);break;case"pair":dm(this,t);break;case"wall":t.broadcast?.duel?mm(this,t.broadcast):this.wall(t);break;case"finish":t.camera?vm(this,t):t.duel?Iu(this,t):this.result(t);break;case"race":t.duel?pm(this,t):this.race(t);break;case"pause":case"help":this.curtain(t);break}if(t.toast){let n=this.h-96;this.box(this.w/2-327,n,654,69,"#082b49",12,8),this.txt(t.toast,this.w/2,n+34,22,$t,"text","center",588)}return this.buttons}};Uu();var sn=i=>document.getElementById(i),xi=new URL(location.href).searchParams,Ve=xi.has("wall"),Ay=()=>[sn("arena").clientWidth,sn("arena").clientHeight,devicePixelRatio||1],Ty=["localhost","127.0.0.1","[::1]"].includes(location.hostname);async function Ey(){if(xi.has("timing")){Ju(sn("ready"));return}let i=sn("world"),t=!1,e=sn("arena"),n=sn("overlay"),s=sn("controls"),r=sn("live"),a=sm(),o=new Cc(a,Ve),l=o.state,c=new Dc(n),h=new Rr,u=(U,rt)=>l.lang==="es"?rt:U;if(["en","es"].includes(xi.get("lang"))&&(l.lang=xi.get("lang")),document.documentElement.lang=l.lang,l.fullAllowed=document.fullscreenEnabled===!0,l.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,h.muted=l.muted,await Promise.all(["900 90px Race","600 20px Signal","600 14px Code"].map(U=>document.fonts.load(U))),xi.has("desk")){let{openDesk:U}=await Promise.resolve().then(()=>(Am(),wm));await U({game:o,ink:c,air:h,arena:e,world:i,hud:n,controls:s,live:r,lang:u,params:xi});return}document.documentElement.hasAttribute("data-portable")&&(l.offline=!0);let d;if(Ve)document.title="Skyclasp \xB7 Live board",i.style.background='url("'+sn("basin").href+'") center center / cover';else{let U=xi.get("quality")||"auto";d=await Ar(i,U),i=d.canvas,l.night=!!d.night,l.canCycle=!l.night||U==="night"}let f="",p=!0,_=0,m="",g="",v=0,b=0,y=xi.has("meter")?new Fu:null,T=new Ya,S=()=>{p=!0,Ve&&(r.textContent=Au(l))},x;if(!Ve&&xi.has("capture")){e.classList.add("capture");let{setupCapture:U}=await Promise.resolve().then(()=>(Em(),Tm));x=U({getWorld:()=>i,hud:n,arena:e,air:h,lang:u,request:S})}let M=rm(o,a,S),R=!0,E="",P=()=>{R=!1;let U=Ay();!Ku(...U)||U.join("-")===f||(f=U.join("-"),d?.size(...U),c.resize(U[0],U[1],Math.min(U[2],U[0]>1250?1.3:2.25)))},L=()=>{R=!0,S()};window.addEventListener("resize",L),document.addEventListener("fullscreenchange",()=>{l.full=!!document.fullscreenElement,L()}),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",U=>{l.quiet=U.matches,l.quiet&&l.camera?.playing&&o.inspect(performance.now(),"pinZero"),S()});function I(U){U!==g&&(g=U,r.textContent=U)}function D(U){l.toast=U,v=performance.now()+3100,S()}let F=()=>{let U=l.frame;if(l.mode==="pair"||l.duel){I(hm(l));return}l.mode==="home"&&I(u("Skyclasp. Tap or press Space as the gold diamond crosses the ring. Skip the X. Choose 1 v 1 for two pilots.","Skyclasp. Pulsa o usa Espacio cuando el rombo cruce el aro. Evita las equis. Elige 1 contra 1 para dos pilotos.")),l.mode==="help"&&I(u("One press per pass. Up to 1,000 for the center. Skip the three X decoys. The final four planes vanish briefly. Try practice for slower passes without clouds.","Una pulsaci\xF3n por cruce. Hasta mil puntos por el centro. Evita las tres equis. Los \xFAltimos cuatro se ocultan. Practica m\xE1s despacio y sin nubes.")),l.mode==="race"&&U?.phase==="run"&&I(U.i+1+" / 12   "+(U.l.trap?u("Skip","Espera"):u("Diamond","Rombo"))+(U.known?"  "+U.score+"   "+u("points","puntos"):"")),l.mode==="finish"&&I((l.entry||(l.practice?u("Practice","Pr\xE1ctica"):u("Unranked","Sin puesto")))+" "+l.info.score+" / 9000. "+l.info.hits+" / 9. "+u("Space for next pilot.","Espacio para otro piloto.")),l.mode==="pause"&&I(u("Paused. Resume unranked or return to start.","Pausa. Contin\xFAa sin ranking o vuelve al inicio.")),l.mode==="wall"&&I(Au(l))},z=U=>{if(t)return;let rt=performance.now();if(U==="lang"){l.lang=l.lang==="es"?"en":"es",document.documentElement.lang=l.lang,Ve||wu(a,l),m="",S();return}if(U==="light"&&l.mode==="home"&&l.canCycle){ut(l.night?"auto":"night");return}if(U==="desk"){let Ft=new URL(location.href);Ft.search="?desk&lang="+l.lang+(l.night?"&quality=night":""),window.open(Ft,"skyclasp_desk","noopener");return}if(U==="full"){(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>D(u("Use the browser\u2019s fullscreen shortcut.","Usa la pantalla completa del navegador.")));return}if(U==="wall"){let Ft=new URL(location.href);Ft.search="?wall&lang="+l.lang;let ot=window.open(Ft,"skyclasp_wall","popup,width=1180,height=716");D(ot?u("Move the board window to your second screen.","Mueve el marcador a la segunda pantalla."):u("Allow popups or open ?wall in a separate window.","Abre ?wall en otra ventana o habilita las ventanas emergentes."));return}if(!Ve){if(U==="audio"){h.changeMute(),l.muted=h.muted,wu(a,l),m="",S();return}if((U==="race"||U==="practice"||U==="again"||U==="resume"||U==="unpause")&&(h.start(),h.reset()),U==="pair")o.pair(rt),b=rt;else if(U==="race"||U==="practice")o.start(rt,U==="practice"),y?.reset();else if(U==="pause")o.interrupted(rt)||o.pause(rt);else if(U==="resume"||U==="unpause")o.resume(rt),b=rt;else if(["photo","roll","verdict","pinA","pinL","pinZero"].includes(U)){if(!o.inspect(rt,U)){S();return}}else if(U==="again")o.watch(rt);else if(U==="help")o.transition("help",rt);else if(U==="prev"||U==="next")o.review(rt,U==="prev"?-1:1);else if(U==="back"&&l.playback)o.after(rt);else if(U==="home"||U==="back")o.home(rt);else return;h.click(),l.toast="",S()}};function V(U){return o.interrupted(U)?(D(u("Display interrupted. Your run is safe to resume.","Imagen interrumpida. Puedes reanudar la partida.")),!0):!1}function X(U,rt){if(Ve||l.mode!=="pair")return;let Ft=performance.now(),ot=bu(rt.timeStamp,Ft,performance.timeOrigin);ot===null||ot<b||!o.ready(U,Ft)||(h.start(),h.click(),l.duel&&(y?.reset(),h.reset(),b=Ft),S())}function G(U,rt=null){if(Ve||l.mode!=="race"||l.playback)return;let Ft=performance.now();if(V(Ft))return;let ot=bu(U.timeStamp,Ft,performance.timeOrigin);if(ot===null||ot<b)return;o.tap(ot,rt)>=0&&(l.duel||h.click(),S())}let $=U=>U==="pilotA"||U==="pilotL";function st(U,rt){!U||Ve||t||(l.mode==="pair"?X(U,rt):l.duel&&G(rt,U))}e.addEventListener("pointerdown",U=>{if(t||U.button!==0||Ve)return;let rt=U.target.closest("button");if(l.mode==="pair"||l.mode==="race"&&l.duel){if(rt&&!$(rt.dataset.action)||!U.isPrimary&&U.pointerType!=="touch")return;U.preventDefault(),st(Ed(U.clientX,e.getBoundingClientRect()),U);return}l.mode==="race"&&!rt&&U.isPrimary&&(U.preventDefault(),G(U))}),e.addEventListener("contextmenu",U=>U.preventDefault()),window.addEventListener("keydown",U=>{if(!(t||U.altKey||U.ctrlKey||U.metaKey)){if(l.mode==="pair"||l.duel&&l.mode==="race"){let rt=ho(U);if(rt){U.preventDefault(),st(rt,U);return}}if(U.target.closest?.("button")&&["Enter","Space"].includes(U.code)){U.repeat&&U.preventDefault();return}if(["Space","Enter","Escape","KeyP","KeyM","KeyF","ArrowLeft","ArrowRight"].includes(U.code)&&U.preventDefault(),!(U.repeat||U.isComposing)){if(l.mode==="finish"&&l.duel){let rt=Id(U,!!l.camera);if(rt){U.preventDefault(),z(rt);return}}U.code==="KeyN"&&l.mode==="home"&&l.canCycle?z("light"):U.code==="KeyF"?z("full"):U.code==="KeyM"?z("audio"):U.code==="Escape"||U.code==="KeyP"?l.mode==="race"?z(l.playback?"back":"pause"):l.mode==="pause"?z("resume"):(l.mode==="finish"||l.mode==="help"||l.mode==="pair")&&z("home"):l.mode==="finish"&&U.code==="ArrowLeft"?z("prev"):l.mode==="finish"&&U.code==="ArrowRight"?z("next"):["Space","Enter"].includes(U.code)&&(l.mode==="race"&&!l.duel?G(U):l.mode==="home"||l.mode==="help"?z("race"):l.mode==="finish"&&l.inMode>650?z("home"):l.mode==="pause"&&z("resume"))}}});let Q=(U,rt)=>Object.assign(U.style,{left:rt.left+"px",top:rt.top+"px",width:rt.w+"px",height:rt.h+"px"});function xt(U){let rt=l.mode+"-"+l.lang+"-"+U.map(ot=>ot.id+"|"+ot.label).join(".");if(rt===m){E!==f&&U.forEach((ot,Et)=>Q(s.children[Et],ot)),E=f;return}E=f;let Ft=document.activeElement?.dataset?.action;m=rt,s.replaceChildren();for(let ot of U){let Et=document.createElement("button");Et.type="button",Et.title=ot.label,Et.dataset.action=ot.id,Et.setAttribute("aria-label",ot.label),Q(Et,ot),$(ot.id)&&Et.setAttribute("aria-keyshortcuts",ot.id.at(-1));let Zt={photo:"R",roll:"R Space",pinA:"A",pinL:"L",pinZero:"0",verdict:"Escape",prev:"ArrowLeft",next:"ArrowRight"}[ot.id];Zt&&Et.setAttribute("aria-keyshortcuts",Zt),Et.addEventListener("click",Ot=>{if(!(rt!==m||l.mode!==rt.split("-")[0])){if($(ot.id)){Ot.detail===0&&st(ot.id.at(-1),Ot);return}Et.blur(),z(ot.id)}}),Et.addEventListener("pointerenter",()=>{l.hot=ot.id,S()}),Et.addEventListener("pointerleave",()=>{l.hot===ot.id&&(l.hot=""),S()}),s.append(Et),Ft===ot.id&&Et.focus({preventScroll:!0})}}function Y(){if(l.mode==="pair"&&o.home(performance.now()),l.mode==="race"){let U=performance.now();o.interrupted(U)||o.pause(U),h.update(null,!1)}h.ctx?.suspend().catch(()=>{}),M.send(performance.now(),!0),S()}document.addEventListener("visibilitychange",()=>{document.hidden?Y():(h.ctx?.resume().catch(()=>{}),L())}),window.addEventListener("blur",()=>{!Ve&&(l.mode==="pair"||l.mode==="race"&&!l.playback)&&Y()}),window.addEventListener("focus",()=>{document.hidden||h.ctx?.resume().catch(()=>{})}),window.addEventListener("pageshow",L),window.addEventListener("pagehide",()=>{Y()});function at(U){U.preventDefault(),!(t||i!==U.target||l.night)&&(Y(),ut("night",!0))}async function ut(U,rt=!1){if(t||Ve)return;t=!0;let Ft=sn("ready");Ft.hidden=!1;let ot=rt?u("Graphics interrupted. Switching to night\u2026","Imagen interrumpida. Activando la noche\u2026"):u("Preparing the circuit\u2026","Preparando el circuito\u2026");sn("stage").textContent=ot,I(ot),s.inert=!0,i.removeEventListener("webglcontextlost",at);try{d.dispose(),d=null,i=Va(i),d=await Ar(i,U),i=d.canvas,l.night=!!d.night,l.canCycle=!l.night||U==="night",l.night||i.addEventListener("webglcontextlost",at),l.night&&U!=="night"&&D(u("Daylight needs WebGL 2. Night is ready.","El d\xEDa requiere WebGL 2. Sigue en modo nocturno.")),f="",m="",L(),s.inert=!1,Ft.hidden=!0,t=!1,b=performance.now()}catch(Et){let Zt=u("Could not load the circuit. Reload to try again.","No se pudo cargar el circuito. Recarga para volver a intentar.");sn("stage").textContent=Zt,I(Zt),console.error(Et)}}!Ve&&!l.night&&i.addEventListener("webglcontextlost",at),location.protocol!=="file:"&&!document.documentElement.hasAttribute("data-portable")&&"serviceWorker"in navigator&&(!Ty||xi.has("offline"))&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(()=>navigator.serviceWorker.ready).then(()=>{l.offline=!0,S()}).catch(()=>{l.offline=!1});let St=(U,rt)=>{if(document.hidden||t||!p&&U<_&&!x?.active)return;R&&P(),V(U);let Ft=l.mode;o.step(U),l.toast&&U>v&&(l.toast=""),M.update(U),l.mode==="finish"&&Ft==="race"&&(h.sweep(174,641,.37,.117),y?.report(d?.stats())),l.mode==="race"&&l.frame?.phase==="run"&&!l.playback&&y?.sample(U,d?.stats(),rt);let ot=l.mode==="race"||l.camera?.playing||Ve&&l.broadcast?.mode==="race";_=U+(ot?0:Ve?93:l.quiet||l.mode==="pause"||l.mode==="help"?140:28),p=!1,d?.tune(T.sample(l,U,rt)),d?.render(l.camera?fo(l.camera,l.quiet):l);let Et=c.draw(l);xt(Et),Ve||h.update(l.frame,l.mode==="race"),F(),x?.frame(U,l)};sn("ready").hidden=!0,$u(St,()=>l.mode==="race"||l.camera?.playing||Ve&&l.broadcast?.mode==="race"||x?.active)}var Fu=class{constructor(){this.el=document.createElement("output"),this.el.style.cssText="position:absolute;inset:auto 12px 8px auto;z-index:4;background:#021426db;color:white;font:600 12px Code;padding:7px;pointer-events:none",sn("arena").append(this.el),this.reset()}reset(){this.arr=[],this.last=0,this.backup=0,this.offFocus=0,this.slow=0,this.unfocusedStalls=0,this.el.textContent="Race frame meter ready"}sample(t,e,n){if(n&&this.backup++,this.last){let s=t-this.last;this.arr.push(s),document.hasFocus()||this.offFocus++,s>100&&(this.slow++,document.hasFocus()||this.unfocusedStalls++)}this.last=t,this.arr.length%121===0&&this.report(e)}report(t){let e=this.arr.slice().sort((s,r)=>s-r);if(!e.length)return;let n=s=>e[Math.min(e.length-1,Math.ceil(s*e.length)-1)].toFixed(1);this.el.textContent=e.length+" frames / p50 "+n(.5)+" p95 "+n(.95)+" p99 "+n(.99)+" ms / "+(t?.night?"Canvas 2D":(t?.draws||0)+" draws")+" / "+(t?.canvas?.join("x")||"")+" / unfocused "+this.offFocus+" / stalls "+this.slow+" ("+this.unfocusedStalls+" unfocused) / timer "+this.backup}};Ey().catch(i=>{sn("stage").textContent="Could not start the display. Reload in a recent browser with canvas enabled. "+i.message,console.error(i)});
