import * as T from 'three';
import {Assembly, TAU, RAD, shell, blade, group, canvasTexture} from './forge.mjs';

// K-09 Kestrel. A hydroformed, pilotless racing skiff. Nose points to local
// +X. Everything that carries air is a section loft rather than a billboard.
function hull(a,m){
  a.add(shell([
    [-1.69,.07,.115,.045],[-1.58,.16,.24,.04],[-1.3,.195,.32,.02,0,.66],
    [-.93,.23,.425,.006,0,.67],[-.38,.267,.51,-.026,0,.62],
    [.25,.29,.48,-.044,0,.63],[.81,.244,.401,-.03,0,.78],
    [1.4,.19,.29,-.003,0,.73],[1.9,.118,.15,.026],
    [2.22,.028,.036,.06],[2.24,.001,.001,.066]
  ],44),m.marine);
  a.add(shell([
    [-1.52,.123,.2,.075],[-1.12,.205,.367,.07,0,.63],
    [-.85,.21,.42,.107,0,.7],[-.39,.23,.488,.132,0,.72],
    [.07,.235,.47,.116,0,.76],[.67,.203,.408,.088],
    [1.2,.147,.334,.072],[1.393,.16,.301,.064]
  ],44,-1.92,1.92),m.enamel);
  // The belly is a recessed dark monocoque and a narrow ventral runner.
  a.add(shell([[-1.45,.09,.12,-.026],[-.76,.20,.39,-.113,0,.67],
    [-.02,.18,.37,-.177,0,.79],[.82,.13,.3,-.163],[1.67,.05,.12,-.094],[1.96,.005,.02,-.05]],26,1.3,TAU-1.3),m.black);
  a.add(shell([[-.91,.015,.04,-.29],[.13,.047,.158,-.333],[.68,.039,.142,-.29],
    [1.55,.017,.051,-.136],[1.74,.002,.01,-.09]],24),m.side);
  // Yellow upper beak and a fine longitudinal black crease.
  a.add(shell([[1.393,.16,.301,.064],[1.439,.161,.297,.063]],44,-1.92,1.92),m.marine);
  a.add(shell([[1.439,.161,.297,.063],[1.62,.159,.253,.056],[1.87,.124,.184,.057],
    [2.13,.065,.094,.068],[2.253,.028,.042,.07],[2.282,.001,.001,.07]],44,-1.92,1.92),m.yolk);
  a.add(shell([[-1.21,.082,.24,.258],[-.79,.158,.265,.282],[-.22,.23,.302,.28],
    [.35,.239,.285,.28],[.98,.128,.168,.217],[1.47,.002,.035,.187]],40),m.black);
  a.add(shell([[-.9,.071,.18,.307],[-.60,.158,.238,.303],[-.21,.24,.285,.291],
    [.16,.278,.292,.285],[.48,.245,.285,.26],[.93,.166,.203,.214],
    [1.32,.044,.095,.203],[1.38,.001,.015,.20]],44),m.glass);
  // Cockpit hoop, telemetry spine and induction vents.
  a.add(shell([[-.58,.164,.245,.303],[-.52,.18,.251,.301]],26,-1.62,1.62),m.steel);
  a.add(shell([[-1.55,.018,.038,.24],[-1.33,.087,.091,.29],
    [-1.02,.113,.141,.34],[-.71,.123,.151,.357],[-.39,.062,.098,.424],[-.27,.005,.043,.469]],24),m.deep);
  a.add(shell([[-1.351,.082,.093,.294],[-1.368,.002,.002,.295]],20),m.black);
  for(let i=0;i<4;i++){
    a.block(m.black,[-1.162+.099*i,.433+i*.011,0],[.051,.019,.147],.008,[0,0,.10]);
  }
  for(const s of [-1,1]){
    a.add(shell([[-1.51,.026,.02,.09],[-.74,.093,.185,.086,0,.62],
      [.045,.085,.138,.057,0,.65],[.765,.061,.09,.055],[1.03,.002,.008,.042]],24),m.deep,[0,0,s*.38]);
    a.pipe(m.aqua,[[-.94,.078,s*.55],[-.35,.062,s*.559],[.22,.055,s*.51],[.62,.052,s*.468]],.014);
    a.pipe(m.hinge,[[1.05,.089,s*.364],[1.393,.073,s*.304],[1.62,.067,s*.26],[1.87,.066,s*.191]],.012);
    a.pipe(m.white,[[1.41,.07,s*.31],[1.63,.063,s*.26],[1.79,.064,s*.218]],.009);
    for(let i=0;i<4;i++)a.block(m.hinge,[-.64+.133*i,.111,s*.553],[.065,.035,.022],.006,[0,0,.27]);
    // independent front stabilizers
    const swept=(p,paint)=>a.add(blade(p.map(([z,...rest])=>[.78*z,...rest]),s),paint);
    swept([[.22,1.637,.94,-.088,.127],[.451,1.58,.792,-.086,.098],
      [.554,1.51,.674,-.079,.092],[.667,1.454,.617,-.072,.073],
      [.718,1.36,.79,-.07,.003]],m.enamel);
    swept([[.55,1.513,.652,-.079,.106],[.596,1.498,.63,-.077,.102]],m.deep);
    swept([[.599,1.493,.628,-.076,.097],[.656,1.469,.597,-.074,.091],
       [.668,1.439,.612,-.073,.065],[.719,1.02,.747,-.07,.005]],m.yolk);
  }
  a.rod(m.black,[-1.542,.036,0],[-1.732,.03,0],.138,.121,22);
  a.rod(m.arc,[-1.72,.03,0],[-1.742,.03,0],.087,.09,22);
}

function foils(a,m,s){
  // Swept wing with a short inboard strake feeding the nacelle. Closed tips.
  // Share normals exactly at paint seams. Independent skins at nearly the
  // same depth would sparkle in the distance.
  const wing=blade([[.18,.77,-1.35,0,.287],[.53,.784,-1.45,.027,.236],
    [.99,.685,-1.64,.05,.219],[1.26,.615,-1.737,.082,.189],
    [1.4,.543,-1.785,.099,.182],[1.745,.318,-1.85,.138,.151],
    [1.909,.21,-1.882,.151,.141],[1.984,.157,-1.896,.161,.133],
    [2.39,-.126,-1.908,.217,.115],[2.46,-.175,-1.92,.229,.104],
    [2.66,-.362,-1.929,.285,.072],[2.696,-.39,-1.89,.30,.001]],s,24);
  for(const [start,end,paint] of [[0,3,m.enamel],[3,5,m.deep],[5,6,m.enamel],
    [6,7,m.marine],[7,8,m.enamel],[8,11,m.yolk]]){
    const piece=wing.clone();
    piece.setIndex(new T.BufferAttribute(wing.index.array.slice(288*start,288*end),1));
    a.add(piece,paint);
  }
  a.add(blade([[1.286,-1.347,-1.826,.067,.121],[1.695,-1.518,-2.067,.088,.097],[2.32,-1.671,-2.122,.17,.053],[2.425,-1.75,-2.07,.193,.002]],s),m.marine);
  a.add(blade([[2.33,-1.693,-2.121,.169,.071],[2.579,-1.743,-2.093,.246,.029],[2.661,-1.822,-1.991,.282,.003]],s),m.hinge);
  // Outboard uprights and split fin caps.
  a.add(blade([[2.58,-.28,-2.02,.23,.132],[2.676,-.419,-2.047,.345,.152],
    [2.79,-.837,-2.091,.616,.122],[2.897,-1.522,-2.116,.955,.066],[2.91,-1.568,-2.11,.981,.01]],s),m.deep);
  a.add(blade([[2.876,-1.38,-2.109,.888,.093],[2.917,-1.567,-2.12,.986,.063],
    [2.955,-1.817,-2.128,1.099,.036],[2.96,-1.858,-2.127,1.11,.002]],s),m.yolk);
  a.pipe(s===1?m.led:m.arc,[[-.35,.307,2.661*s],[-.63,.474,2.747*s],[-.833,.611,2.785*s]],.03);
  // Inboard swept twin stabilizers.
  a.add(blade([[.29,-.58,-1.653,.19,.137],[.344,-.708,-1.751,.375,.153],
    [.436,-1.19,-1.914,.755,.117],[.52,-1.698,-2.021,1.122,.06],[.531,-1.74,-2.02,1.152,.004]],s),m.marine);
  a.add(blade([[.475,-1.443,-1.99,.928,.115],[.497,-1.56,-2.011,1.01,.103]],s),m.ice);
  a.add(blade([[.501,-1.575,-2.012,1.024,.1],[.533,-1.73,-2.027,1.16,.069],[.542,-1.78,-2.034,1.19,.003]],s),m.enamel);
  a.pipe(m.black,[[.35,.139,1.38*s],[.028,.176,1.86*s],[-.403,.293,2.508*s]],.012);
  a.pipe(m.hinge,[[-1.414,.16,1.39*s],[-1.524,.171,1.82*s],[-1.737,.234,2.412*s]],.018);
  for(let i=0;i<6;i++){
    const z=1.406+i*.083;
    a.block(m.black,[-.264-i*.071,.218+i*.004,z*s],[.40,.016,.041],.007,[0,-.25*s,.019]);
  }
}

function turbine(a,m,s,rotor){
  const c=[-.073,.007,.994*s];
  const duct=(material,sections,shift=0,span=TAU,div=36)=>a.add(shell(sections,div,shift,shift+span),material,c);
  duct(m.black,[[-2.069,.02],[-2.058,.264],[-1.992,.304],[-1.63,.353],[-1.271,.413],[-.83,.385],[-.27,.331],[.631,.309],[1.15,.335],[1.16,.004]]);
  duct(m.enamel,[[-1.745,.345],[-1.638,.386],[-1.313,.411],[-.884,.398],[-.365,.35],[.245,.315],[.721,.356],[1.054,.368],[1.17,.363]]);
  duct(m.hinge,[[1.112,.358],[1.148,.381],[1.207,.379],[1.229,.36],[1.23,.326],[1.168,.308],[1.137,.313]]);
  duct(m.black,[[1.179,.32],[1.093,.319],[1.089,.003]]);
  duct(m.ice,[[1.09,.367],[1.114,.386],[1.126,.384],[1.138,.373]]);
  duct(m.yolk,[[.615,.365],[.712,.377],[1.034,.388],[1.089,.367]]);
  duct(m.marine,[[.517,.346],[.532,.354],[.562,.353],[.606,.366],[.617,.365]]);
  duct(m.deep,[[-1.633,.391],[-1.32,.429],[-1.07,.43],[-.83,.406],[-.8,.399]]);
  duct(m.alloy,[[-1.803,.328],[-1.769,.376],[-1.715,.369],[-1.634,.397],[-1.617,.388]]);
  duct(m.heat,[[-2.114,.269],[-1.981,.333],[-1.802,.358],[-1.759,.346]]);
  duct(m.arc,[[-1.945,.356],[-1.871,.366]]);
  duct(m.steel,[[-2.158,.243],[-2.139,.289],[-2.076,.313],[-2.054,.309]]);
  duct(m.black,[[-2.059,.12],[-2.147,.229],[-2.151,.247]]);
  duct(m.white,[[-2.16,0],[-2.17,.158],[-2.138,.224]]);
  for(let i=0;i<14;i++){
    const p=i*TAU/14;
    duct(i%2?m.hinge:m.heat,[[-2.133,.298],[-2.101,.315],[-1.967,.35]],p,.32,4);
    duct(m.hinge,[[-1.871,.362],[-1.799,.38]],p,.38,4);
    if(i%2===0) duct(m.black,[[-1.055,.436],[-.888,.427],[-.816,.414]],p,.23,4);
  }
  // Mechanical variable inlet with fourteen twisted blades and a spinner.
  for(let i=0;i<14;i++){
    const psi=i*TAU/14;
    rotor.block(m.hinge,[.062,.194*Math.cos(psi),.194*Math.sin(psi)],[.063,.247,.035],.012,[psi,-.48,0]);
  }
  rotor.add(shell([[-.027,.128],[.003,.119],[.09,.089],[.151,.054],[.173,.005]],24),m.steel);
  rotor.add(shell([[.082,.096],[.119,.081],[.134,.072]],24),m.black);
  rotor.add(shell([[.108,.084],[.13,.077]],24),m.sun);
  for(let j=0;j<7;j++){
    const x=-.727+.093*j;
    a.block(m.marine,[x,.335,1.104*s],[.039,.055,.153],.01,[s*.293,0,-.213]);
  }
  for(let j=0;j<3;j++) {
    const ph=1.22+j*.263;
    a.rod(m.black,[-.44,.007+.354*Math.cos(ph),s*(.994+.354*Math.sin(ph))],
      [.41,.007+.328*Math.cos(ph),s*(.994+.328*Math.sin(ph))],.019);
  }
  for(const ph of [0,.6,-.6,1.23,1.8,2.45,3.14,3.78,4.45,5.1]){
    const z=ph=>.994*s+Math.sin(ph)*.37,y=.007+.37*Math.cos(ph);
    a.rod(m.black,[1.055,y,z(ph)],[1.073,y,z(ph)],.011,.012);
  }
}
function markings(a,m){
  const flag=canvasTexture(512,256,(ctx,w,h)=>{
    ctx.fillStyle='#112946';ctx.transform(1,0,-.19,1,45,0);
    ctx.beginPath();ctx.moveTo(22,18);ctx.lineTo(466,18);ctx.lineTo(405,63);ctx.lineTo(22,63);ctx.fill();
    ctx.font='900 228px Race';ctx.fillText('09',26,234);
    ctx.fillRect(255,92,26,138);ctx.fillRect(301,92,10,138);
    ctx.fillStyle='#fd6507';ctx.fillRect(331,92,51,138);
  });
  const livery=m.mat('Tail number',0xffffff,.13,.5,1,{map:flag,alphaTest:.32,alphaToCoverage:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  for(const s of [1,-1])a.add(wingNumber(s),livery);
}

// The wing on the opposite side needs a half-turn around its own decal
// center. Reflecting Z alone also reflects the lettering and the normals.
export function wingNumber(s){
  const g=new T.PlaneGeometry(.686,.348,16,6);
  const pos=g.getAttribute('position');
  for(let i=0;i<pos.count;i++){
    const z=2.188-pos.getY(i),x=s*pos.getX(i)-.745;
    const k=(z-1.984)/.406;
    const chord=(.157-.283*k-x)/(2.053-.271*k);
    const t=.133-.018*k;
    const y=.161+.056*k+.48*chord*(1-chord)*t+
      5*t*(.2969*Math.sqrt(chord)-.126*chord-.3516*chord**2+.2843*chord**3-.1036*chord**4);
    pos.setXYZ(i,x,y+.004,z*s);
  }
  g.computeVertexNormals();
  return g;
}

export function kestrel(m) {
  const root=group('K-09 Kestrel'),a=new Assembly(), rotors=[], glow=[];
  hull(a,m);
  const hot=canvasTexture(128,128,(ctx,w,h)=>{
    const grad=ctx.createRadialGradient(64,64,2,64,64,64);
    grad.addColorStop(0,'#fffffe');grad.addColorStop(.21,'rgba(28,217,255,.94)');
    grad.addColorStop(.43,'rgba(14,136,255,.38)');grad.addColorStop(1,'rgba(0,39,229,0)');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  });
  const halo=new T.SpriteMaterial({name:'Turbine glare',map:hot,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.82,toneMapped:false});
  for(const s of [1,-1]){
    foils(a,m,s);
    const fan=new Assembly();
    turbine(a,m,s,fan);
    const r=fan.finish('Variable inlet',root,{cast:false});
    r.position.set(1.046,.007,.994*s);rotors.push(r);
    const sprite=new T.Sprite(halo);
    sprite.position.set(-2.285,.007,.994*s);sprite.scale.set(1.3,1.3,1);
    root.add(sprite);glow.push(sprite);
  }
  markings(a,m);
  const body=a.finish('Airframe',root);
  // A separate set of markings and engine colours makes the false target
  // distinguishable in grayscale even before the crossed beacon is visible.
  const skin=body.children.map(q=>[q,q.material]);
  const replacements=new Map([[m.enamel,m.hinge],[m.deep,m.red],[m.yolk,m.red],
    [m.sun,m.led],[m.arc,m.led],[m.aqua,m.led],[m.white,m.led],[m.ice,m.amber]]);
  let last=false;
  return {
    root,
    update:t=>{
      rotors[0].rotation.x=t*.041;rotors[1].rotation.x=-t*.041;
      const pulse=1.14+.075*Math.sin(.0241*t)+.081*Math.sin(.0159*t);
      for(const g of glow)g.scale.set(pulse,pulse,1);
    },
    match(trap){
      if(trap===last)return;
      last=trap;
      for(const [q,original] of skin)q.material=trap&&replacements.has(original)?replacements.get(original):original;
      halo.color.setHex(trap?0xff3914:0xffffff);
    }
  };
}
