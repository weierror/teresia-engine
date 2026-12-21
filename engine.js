/* 特蕾西婭的箱庭引擎 */
(function(){const h=document.getElementById('tr')||document.body,l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap";document.head.appendChild(l);h.insertAdjacentHTML('beforeend',"<style>\n#gm{font-family:'DotGothic16',monospace}\n#gm .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}\n#gm .card{flex:1 1 140px;text-align:left;padding:6px 10px;border:1px solid rgba(128,128,128,.35);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px;line-height:1.6;cursor:pointer}\n#gm .card.on{border-color:#c9a54a;box-shadow:0 0 0 1px #c9a54a inset}\n#gm .card.night{cursor:default;letter-spacing:1px}\n#gm .card.warn{border-color:#e05a5a;color:#e88a8a}\n#gm .card.ally{flex:0 1 120px}\n#gm .card:disabled{cursor:default;opacity:1}\n#gm .hpb{height:8px;margin-top:6px;background:rgba(128,128,128,.3);border-radius:4px;overflow:hidden}\n#gm .hpb i{display:block;height:100%;background:#d06a6a}\n#gm .tag{font-size:11px;margin-left:6px;opacity:.6}\n#gm #panel{margin-top:8px;padding:10px;border:1px solid rgba(128,128,128,.35);border-radius:8px;min-height:96px}\n#gm .ph{display:flex;justify-content:space-between;align-items:center;gap:8px}\n#gm .desc{margin:6px 0 8px;color:var(--text-secondary);font-size:14px;line-height:1.6}\n#gm .acts{display:flex;flex-direction:column;gap:6px}\n#gm .acts.wrap{flex-direction:row;flex-wrap:wrap}\n#gm .act,#gm .chip,#gm .mini{font:inherit;font-size:14px;text-align:left}\n#gm .act small{opacity:.65;margin-left:6px}\n#gm .push{border-color:#e05a5a}\n#gm .luck{border-color:#7cc46a}\n#gm #bag{margin-top:8px;font-size:13px;line-height:2}\n#gm .it{display:inline-block;padding:0 8px;margin-right:4px;border-radius:6px;background:var(--bg-neutral)}\n#gm .none{opacity:.5}\n#gm #noteBox{margin-top:8px;border:1px dashed rgba(201,165,74,.6);border-radius:8px;padding:6px 10px}\n#gm #noteBox summary{cursor:pointer;font-size:14px;color:#c9a54a}\n#gm #note{width:100%;box-sizing:border-box;margin-top:6px;min-height:84px;font:inherit;font-size:14px;line-height:1.6;resize:vertical}\n#gm #noteBox small{display:block;opacity:.6;font-size:12px;margin-top:2px}\n#gm #log{margin-top:8px;max-height:200px;overflow:auto;padding:8px 10px;border:1px solid rgba(128,128,128,.35);border-radius:8px;font-size:14px;line-height:1.7}\n#gm .l.roll{color:var(--text-secondary);font-size:12px}\n#gm .l.say{color:#c98aa0}\n#gm .l.lsay{color:#d88ad8}\n#gm #bub.lg{border-color:#d0508f}\n#gm .leg{border-color:#d0508f}\n#gm .rel{border-color:#C2AE4A;color:#C2AE4A}\n#gm .it.rel{border:1px solid #C2AE4A}\n#gm .it.used{color:#8a8a8a;border:1px solid #8a8a8a}\n#gm .px{display:inline-block;width:16px;height:16px;vertical-align:-3px}\n#gm .px svg{display:block;width:100%;height:100%}\n#gm .it.used .px{filter:grayscale(1);opacity:.55}\n#gm .fxr{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px}\n#gm .hunt{font-size:12px;color:#7fdc9a}\n#gm .fxi{display:inline-flex;align-items:center;justify-content:center;flex:none;width:22px;height:22px;box-sizing:border-box;border:2px solid;border-radius:4px;background:#4b443a;color:#f1e6cf;font-size:14px;line-height:1}\n#gm .fxl{margin-top:10px;padding-top:8px;border-top:1px dashed rgba(128,128,128,.45);font-size:13px;line-height:1.6}\n#gm .fxl div{display:flex;gap:8px;align-items:center;margin-top:4px}\n#gm .l.get{color:#c9a54a}\n#gm .l.rel{color:#C2AE4A}\n#gm .l.san{color:#a487d6}\n#gm .l.event{color:#d06a6a}\n#gm #dice{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,8,12,.45);z-index:5;pointer-events:none}\n#gm .dn{font-size:64px;color:#fff;text-shadow:4px 4px 0 #000;line-height:1}\n#gm .dl{font-size:18px;color:#ddd;margin-top:8px;text-shadow:2px 2px 0 #000}\n#gm #hud{position:absolute;left:10px;top:8px;z-index:4;font-size:13px;color:#f1e6cf;text-shadow:2px 2px 0 #000;pointer-events:none}\n#gm input{flex:1;min-width:180px;font:inherit}\n#gm #vb{justify-content:center}\n#gm #vb button{font:inherit;font-size:14px}\n#gm #vb button[aria-pressed=\"true\"]{background:var(--bg-neutral)}\n#gm #bub{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);max-width:82%;display:none;z-index:4;padding:8px 14px;background:rgba(20,14,18,.88);border:2px solid #c9a54a;color:#f1e6cf;font-size:15px;line-height:1.5;text-align:center;box-shadow:3px 3px 0 #000;pointer-events:none}\n</style>\n<div id=\"gm\">\n<div id=\"c\" style=\"height:430px;position:relative;cursor:grab;touch-action:none\"><div id=\"hud\"></div><div id=\"dice\"></div><div id=\"bub\" role=\"status\"></div></div>\n<div class=\"row\" id=\"vb\"><button id=\"bTalk\"><i class=\"ti ti-message-circle\" aria-hidden=\"true\"></i> 說句話</button><button data-v=\"t\" aria-pressed=\"false\"><i class=\"ti ti-zoom-in\" aria-hidden=\"true\"></i> 看特蕾西婭</button><button data-v=\"m\" aria-pressed=\"false\"><i class=\"ti ti-user\" aria-hidden=\"true\"></i> 看主人</button><span id=\"vL\" style=\"display:contents\"></span><button data-v=\"a\" id=\"vA\" aria-pressed=\"false\" hidden><i class=\"ti ti-paw\" aria-hidden=\"true\"></i> 看夥伴</button><button data-v=\"x\" id=\"vX\" aria-pressed=\"false\" hidden><i class=\"ti ti-skull\" aria-hidden=\"true\"></i> 看怪物</button><button data-v=\"room\" aria-pressed=\"true\"><i class=\"ti ti-refresh\" aria-hidden=\"true\"></i> 回到原本視角</button></div>\n<div class=\"row\" id=\"pcs\"></div>\n<div id=\"panel\"></div>\n<div id=\"bag\"></div>\n<details id=\"noteBox\"><summary><i class=\"ti ti-notebook\" aria-hidden=\"true\"></i> 推理筆記（不影響遊戲，結局時才會比對）</summary><textarea id=\"note\" aria-label=\"推理筆記\" placeholder=\"寫下主人的推理：真相是什麼？誰在說謊？那東西想要什麼？\"></textarea><small>自動保存，會跟著進度帶到下一個房間。特蕾西婭在結局之前不會偷看。</small></details>\n<div id=\"log\" aria-live=\"polite\"></div>\n<div class=\"row\"><input id=\"free\" placeholder=\"自由行動：例如「敲敲看牆壁」，或貼上「追加：…」\" aria-label=\"自由行動\"><button id=\"bFree\"><i class=\"ti ti-pencil\" aria-hidden=\"true\"></i> 交給特蕾西婭判定</button></div>\n</div>");})();
const ROOM=window.ROOM;
const $=i=>document.getElementById(i),el=$('c');
const REAL=false,PX=3,Q=0.45,H=430;let W=el.clientWidth||680;
const R=new THREE.WebGLRenderer({antialias:false,alpha:true});R.setPixelRatio(1);R.domElement.style.imageRendering='pixelated';el.appendChild(R.domElement);
const S=new THREE.Scene();let VS=17.5;const cam=new THREE.OrthographicCamera(-1,1,1,-1,-200,200);
function proj(){const a=W/H;cam.left=-VS*a/2;cam.right=VS*a/2;cam.top=VS/2;cam.bottom=-VS/2;cam.updateProjectionMatrix();}
function size(){W=el.clientWidth||W;R.setSize(Math.max(1,Math.round(W/PX)),Math.round(H/PX),false);R.domElement.style.width=W+'px';R.domElement.style.height=H+'px';proj();}
size();window.addEventListener('resize',size);
const gd=new THREE.DataTexture(new Uint8Array([90,170,255]),3,1,THREE.LuminanceFormat);gd.minFilter=gd.magFilter=THREE.NearestFilter;gd.needsUpdate=true;
function M(c,o){o=o||{};const m=new THREE.MeshToonMaterial({color:c,gradientMap:gd,side:THREE.DoubleSide,map:o.map||null});if(o.e){m.emissive=new THREE.Color(o.e);if(o.em)m.emissiveMap=o.em;}if(o.op!=null){m.transparent=true;m.opacity=o.op;m.depthWrite=false;}return m;}
const V=(x,y,z)=>new THREE.Vector3(x,y,z),UP=V(0,1,0);
const room=new THREE.Group();S.add(room);let DEF=room;
function add(geo,mat,par,p,s){const m=new THREE.Mesh(geo,mat);if(p)m.position.set(p[0],p[1],p[2]);if(s)m.scale.set(s[0],s[1],s[2]);(par||DEF).add(m);return m;}
function bx(x0,y0,z0,x1,y1,z1,mat){return add(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),mat,null,[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2]);}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;return t;}
function plane(w,h,mat,p,ry,rx){const m=add(new THREE.PlaneGeometry(w,h),mat,null,p);if(ry)m.rotation.y=ry;if(rx)m.rotation.x=rx;return m;}
function interp(P,x){if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i],t=(x-a[0])/(b[0]-a[0]),s=t*t*(3-2*t)*0.35+t*0.65;return a[1]+(b[1]-a[1])*s;}return P[P.length-1][1];}
function surf(nu,nv,f){nu=Math.max(6,Math.round(nu*Q));nv=Math.max(2,Math.round(nv*Q));const pos=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);pos.push(p[0],p[1],p[2]);uv.push(i/nu,j/nv);}
for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,c,b,b,c,d);}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
const sg=r=>new THREE.SphereGeometry(r,Math.round(32*Q)+4,Math.round(24*Q)+3);
function sph(r,mat,par,p,s){return add(sg(r),mat,par,p,s);}
function cyl(a,b,r1,r2,mat,par){const d=b.clone().sub(a),L=d.length(),m=add(new THREE.CylinderGeometry(r2,r1,L,Math.round(20*Q)+4,1,false),mat,par);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,d.normalize());return m;}
function ring(c,dir,Rr,r,mat,par){const m=add(new THREE.TorusGeometry(Rr,r,Math.round(10*Q)+3,Math.round(32*Q)+6),mat,par);m.position.copy(c);m.quaternion.setFromUnitVectors(V(0,0,1),dir.clone().normalize());return m;}
function bow(pos,nrm,s,mat,par){const g=new THREE.Group();[-1,1].forEach(k=>{const l=add(new THREE.TorusGeometry(.085,.052,Math.round(10*Q)+3,Math.round(20*Q)+6),mat,g,[k*.115,0,0],[1.15,.65,.6]);l.rotation.z=k*.25;const t=add(new THREE.BoxGeometry(.065,.2,.016),mat,g,[k*.06,-.13,0]);t.rotation.z=k*.35;});sph(.046,mat,g,[0,0,.01],[1,1,.7]);g.scale.setScalar(s);g.position.copy(pos);(par||DEF).add(g);g.lookAt(pos.clone().add(nrm));return g;}
const L=(a,b,t)=>a.clone().lerp(b,t);

const MT={skin:M('#f3d3c3'),hair:M('#1c2036'),white:M('#f3f1ec'),black:M('#1b1b22'),satin:M('#17171d'),gold:M('#c9a54a'),lacq:M('#111115'),velvet:M('#5e1b2c'),silver:M('#dcdce2'),lace:M('#ffffff'),dark:M('#0e0e14')};
const baseP=[[0,0],[1.62,0],[1.66,.04],[1.66,.16],[1.58,.2],[1.52,.26],[1.46,.36],[1.38,.44],[1.3,.5],[1.28,.56],[0,.56]];
// ===== 房間積木：依 ROOM.room 組出三面箱庭 =====
let SEED=(ROOM.seed||7)>>>0;
function rnd(){SEED=SEED+0x6D2B79F5|0;let t=Math.imul(SEED^SEED>>>15,1|SEED);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}
const F=.35,PXU=20,RM=ROOM.room||{};
// v1.0 房間大小：room.size = [寬(x), 深(z)]，預設 10×10；後牆固定在 z=-5、左牆固定在 x=-5
const RSZ=Array.isArray(RM.size)?RM.size:[10,10],RW=Math.max(4,Math.min(10,+RSZ[0]||10)),RD=Math.max(4,Math.min(10,+RSZ[1]||10)),X1=-5+RW,Z1=-5+RD;
const lamps=[],GLOW=[],WIN=[],steam=[];
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')];}
function T(c){const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return t;}
function shade(hex,k){const c=new THREE.Color(hex);if(k<0)c.lerp(new THREE.Color('#000'),-k);else c.lerp(new THREE.Color('#fff'),k);return '#'+c.getHexString();}
function specks(x,W,H,col,n){x.fillStyle=col;for(let i=0;i<n;i++)x.fillRect(Math.floor(rnd()*W),Math.floor(rnd()*H),1,1);}
// --- 地板 ---
const FLOOR={
tatami(x,W,c){const u=W/10;x.fillStyle='#a49d66';x.fillRect(0,0,W,W);for(let j=0;j<10;j++){const off=j%2?u:0;for(let i=-1;i<6;i++){const X=off+i*2*u,Y=j*u;x.fillStyle=c||'#cfc88e';x.fillRect(X+1,Y+1,2*u-2,u-2);x.fillStyle=shade(c||'#cfc88e',-.08);for(let k=X+3;k<X+2*u-2;k+=3)x.fillRect(k,Y+1,1,u-2);x.fillStyle='#4f6b45';x.fillRect(X+1,Y+1,2*u-2,2);x.fillRect(X+1,Y+u-3,2*u-2,2);}}},
wood(x,W,c){c=c||'#9b6a40';const u=W/20;x.fillStyle=shade(c,-.35);x.fillRect(0,0,W,W);for(let j=0;j<20;j++){let X=-rnd()*40;while(X<W){const L=40+rnd()*70;x.fillStyle=shade(c,(rnd()-.5)*.18);x.fillRect(X,j*u,L-1,u-1);X+=L;}}x.fillStyle=shade(c,-.35);for(let j=0;j<20;j++)x.fillRect(0,j*u+u-1,W,1);},
stone(x,W,c){c=c||'#8c8c86';x.fillStyle=shade(c,-.45);x.fillRect(0,0,W,W);const n=8,u=W/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){x.fillStyle=shade(c,(rnd()-.5)*.25);x.fillRect(i*u+2+rnd()*3,j*u+2+rnd()*3,u-4-rnd()*4,u-4-rnd()*4);}specks(x,W,W,'rgba(0,0,0,.15)',300);},
tile(x,W,c){const u=W/10;for(let j=0;j<10;j++)for(let i=0;i<10;i++){x.fillStyle=(i+j)%2?(c||'#2a2a30'):'#e8e2d4';x.fillRect(i*u,j*u,u,u);}},
carpet(x,W,c){c=c||'#7a2632';x.fillStyle=shade(c,-.3);x.fillRect(0,0,W,W);x.fillStyle=c;x.fillRect(12,12,W-24,W-24);x.strokeStyle='#c9a54a';x.lineWidth=3;x.strokeRect(20,20,W-40,W-40);x.beginPath();x.ellipse(W/2,W/2,W*.18,W*.12,0,0,7);x.stroke();for(let i=0;i<40;i++){x.fillStyle='rgba(201,165,74,.35)';x.fillRect(30+rnd()*(W-60),30+rnd()*(W-60),2,2);}},
dirt(x,W,c){c=c||'#6b5640';x.fillStyle=c;x.fillRect(0,0,W,W);specks(x,W,W,shade(c,-.25),900);specks(x,W,W,shade(c,.15),500);},
concrete(x,W,c){c=c||'#8a8a88';x.fillStyle=c;x.fillRect(0,0,W,W);specks(x,W,W,'rgba(0,0,0,.12)',700);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();let px=rnd()*W,py=rnd()*W;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(rnd()-.5)*40;py+=(rnd()-.5)*40;x.lineTo(px,py);}x.stroke();}}};
// --- 牆面底紋 ---
const WALL={
plaster(x,W,H,c){x.fillStyle=c||'#efe6d2';x.fillRect(0,0,W,H);specks(x,W,H,'rgba(0,0,0,.05)',220);},
wood(x,W,H,c){c=c||'#7a5638';for(let X=0;X<W;X+=10){x.fillStyle=shade(c,(rnd()-.5)*.16);x.fillRect(X,0,9,H);}x.fillStyle=shade(c,-.4);for(let X=9;X<W;X+=10)x.fillRect(X,0,1,H);},
shoji(x,W,H){x.fillStyle='#fff6dc';x.fillRect(0,0,W,H);x.fillStyle='#c39a68';for(let X=0;X<W;X+=12)x.fillRect(X,0,2,H);for(let Y=0;Y<H;Y+=15)x.fillRect(0,Y,W,2);},
brick(x,W,H,c){c=c||'#8a4a3a';x.fillStyle=shade(c,.35);x.fillRect(0,0,W,H);for(let j=0;j*6<H;j++)for(let i=-1;i*14<W;i++){x.fillStyle=shade(c,(rnd()-.5)*.2);x.fillRect(i*14+(j%2)*7+1,j*6+1,12,4);}},
stone(x,W,H,c){c=c||'#7d7a72';x.fillStyle=shade(c,-.45);x.fillRect(0,0,W,H);for(let j=0;j*12<H;j++){let X=-rnd()*10;while(X<W){const L=14+rnd()*16;x.fillStyle=shade(c,(rnd()-.5)*.25);x.fillRect(X+1,j*12+1,L-2,10);X+=L;}}},
wallpaper(x,W,H,c){c=c||'#5c3346';x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle=shade(c,.18);for(let j=0;j*12<H;j++)for(let i=0;i*12<W;i++){const X=i*12+(j%2)*6,Y=j*12;x.fillRect(X+5,Y+2,2,8);x.fillRect(X+2,Y+5,8,2);}const wh=Math.round(H*.3);x.fillStyle='#5a3c26';x.fillRect(0,H-wh,W,wh);x.fillStyle='#3e2818';for(let X=0;X<W;X+=16)x.fillRect(X,H-wh,1,wh);x.fillStyle='#7a5636';x.fillRect(0,H-wh,W,2);},
concrete(x,W,H,c){c=c||'#8f8d88';x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,'rgba(0,0,0,.1)',500);for(let i=0;i<5;i++){x.fillStyle='rgba(40,30,20,.12)';x.fillRect(rnd()*W,0,2+rnd()*6,H*(.3+rnd()*.5));}}};
// --- 牆上的開口（門、窗）：x 畫顏色，e 畫會發光的部分 ---
const OPEN={
door(x,e,X,Y,w,h,o){x.fillStyle='#3a2a1e';x.fillRect(X-2,Y-2,w+4,h+2);x.fillStyle=o.c||'#6a4a30';x.fillRect(X,Y,w,h);x.fillStyle=shade(o.c||'#6a4a30',-.25);x.fillRect(X+3,Y+4,w-6,h*.4);x.fillRect(X+3,Y+h*.5,w-6,h*.45);x.fillStyle='#c9a54a';x.fillRect(X+w-6,Y+h*.5,2,2);},
fusuma(x,e,X,Y,w,h,o){x.fillStyle='#5a3e28';x.fillRect(X-2,Y-2,w+4,h+2);const c=o.c||'#f0e6cc';[0,1].forEach(i=>{const px=X+i*w/2;x.fillStyle=c;x.fillRect(px+1,Y,w/2-2,h);x.fillStyle=shade(c,-.15);for(let k=0;k<6;k++)x.fillRect(px+3+rnd()*(w/2-10),Y+5+rnd()*(h-14),4,2);x.fillStyle='#3a2f27';x.fillRect(i?px+4:px+w/2-6,Y+h*.5,2,4);});},
shoji(x,e,X,Y,w,h){x.fillStyle='#fff6dc';x.fillRect(X,Y,w,h);e.fillStyle='#fff';e.fillRect(X,Y,w,h);x.fillStyle='#c39a68';e.fillStyle='#000';for(let i=0;i<=w;i+=8){x.fillRect(X+i,Y,2,h);e.fillRect(X+i,Y,2,h);}for(let j=0;j<=h;j+=10){x.fillRect(X,Y+j,w,2);e.fillRect(X,Y+j,w,2);}x.fillRect(X-2,Y-2,w+4,3);x.fillRect(X-2,Y-2,3,h+2);x.fillRect(X+w-1,Y-2,3,h+2);},
window(x,e,X,Y,w,h,o){x.fillStyle='#4a3424';x.fillRect(X-3,Y-3,w+6,h+6);x.fillStyle=o.c||'#9fb8c8';x.fillRect(X,Y,w,h);e.fillStyle='#fff';e.fillRect(X,Y,w,h);x.fillStyle='#4a3424';e.fillStyle='#000';x.fillRect(X+w/2-1,Y,2,h);x.fillRect(X,Y+h/2-1,w,2);e.fillRect(X+w/2-1,Y,2,h);e.fillRect(X,Y+h/2-1,w,2);x.fillStyle='#e8e0cc';x.fillRect(X-4,Y+h+2,w+8,3);},
round(x,e,X,Y,w,h,o){const cx=X+w/2,cy=Y+h/2,r=Math.min(w,h)/2;x.fillStyle='#8a6440';x.beginPath();x.arc(cx,cy,r+3,0,7);x.fill();x.fillStyle=o.c||'#dcead0';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();e.fillStyle='#fff';e.beginPath();e.arc(cx,cy,r,0,7);e.fill();x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle='#c39a68';for(let i=-r;i<r;i+=8){x.fillRect(cx+i,cy-r,2,2*r);x.fillRect(cx-r,cy+i,2*r,2);}x.restore();},
barred(x,e,X,Y,w,h,o){x.fillStyle='#2a2a2a';x.fillRect(X-2,Y-2,w+4,h+4);x.fillStyle=o.c||'#2c3a4c';x.fillRect(X,Y,w,h);e.fillStyle='#777';e.fillRect(X,Y,w,h);x.fillStyle='#1a1a1a';e.fillStyle='#000';for(let i=4;i<w;i+=6){x.fillRect(X+i,Y,2,h);e.fillRect(X+i,Y,2,h);}},
noren(x,e,X,Y,w,h,o){x.fillStyle='#14100c';x.fillRect(X,Y,w,h);x.fillStyle='#6b4a30';x.fillRect(X-2,Y-3,w+4,3);const c=o.c||'#5f7a4f',nh=h*.42;[0,1].forEach(i=>{x.fillStyle=c;x.fillRect(X+i*w/2+1,Y,w/2-2,nh);});if(o.txt){x.fillStyle='#efe6cf';x.font='bold '+Math.round(nh*.45)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt,X+w/2,Y+nh*.55);}},
arch(x,e,X,Y,w,h){x.fillStyle='#0c0a0a';x.beginPath();x.moveTo(X,Y+h);x.lineTo(X,Y+w/2);x.arc(X+w/2,Y+w/2,w/2,Math.PI,0);x.lineTo(X+w,Y+h);x.fill();},
stairs(x,e,X,Y,w,h){x.fillStyle='#0a0a0c';x.fillRect(X,Y,w,h);for(let i=0;i<7;i++){const yy=Y+h-6-i*7,s=i*2;x.fillStyle=`rgb(${60-i*7},${54-i*6},${50-i*6})`;x.fillRect(X+3+s,yy,w-6-2*s,3);}}};
// --- 牆上的裝飾 ---
const DECO={
scroll(x,X,Y,w,h,o){x.fillStyle='#6b5a44';x.fillRect(X,Y,w,h);x.fillStyle='#f1ead8';x.fillRect(X+2,Y+4,w-4,h-9);x.fillStyle='#8c9a8a';x.beginPath();x.moveTo(X+2,Y+h*.6);x.lineTo(X+w*.35,Y+h*.38);x.lineTo(X+w*.6,Y+h*.52);x.lineTo(X+w-2,Y+h*.34);x.lineTo(X+w-2,Y+h*.7);x.lineTo(X+2,Y+h*.7);x.fill();if(o.txt){x.fillStyle='#222';x.font=Math.round(w*.5)+'px serif';x.textAlign='center';x.fillText(o.txt,X+w/2,Y+h*.3);}},
picture(x,X,Y,w,h,o){x.fillStyle='#8a6a48';x.fillRect(X,Y,w,h);x.fillStyle=o.c||'#f1ead8';x.fillRect(X+2,Y+2,w-4,h-4);x.fillStyle='#7f9669';x.fillRect(X+2,Y+h*.6,w-4,h*.4-2);x.fillStyle='#d4573a';x.fillRect(X+w*.6,Y+h*.25,3,3);},
portrait(x,X,Y,w,h,o){x.fillStyle='#b08a3a';x.fillRect(X,Y,w,h);x.fillStyle='#2a2420';x.fillRect(X+2,Y+2,w-4,h-4);x.fillStyle='#d8c0a8';x.beginPath();x.ellipse(X+w/2,Y+h*.4,w*.18,h*.16,0,0,7);x.fill();x.fillStyle=o.c||'#3a3040';x.fillRect(X+w*.25,Y+h*.6,w*.5,h*.4-2);if(o.eyes){x.fillStyle='#e03030';x.fillRect(X+w*.42,Y+h*.38,1,1);x.fillRect(X+w*.56,Y+h*.38,1,1);}},
clock(x,X,Y,w,h){const r=Math.min(w,h)/2;x.fillStyle='#4a3424';x.beginPath();x.arc(X+w/2,Y+h/2,r,0,7);x.fill();x.fillStyle='#efe6d2';x.beginPath();x.arc(X+w/2,Y+h/2,r-2,0,7);x.fill();x.fillStyle='#222';x.fillRect(X+w/2,Y+h/2-r*.6,1,r*.6);x.fillRect(X+w/2,Y+h/2,r*.4,1);},
mirror(x,X,Y,w,h){x.fillStyle='#b08a3a';x.fillRect(X,Y,w,h);x.fillStyle='#9fb4bf';x.fillRect(X+2,Y+2,w-4,h-4);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(X+4,Y+4,2,h*.5);},
ofuda(x,X,Y,w,h){for(let i=0;i<3;i++){const px=X+i*(w/3);x.fillStyle='#efe2c0';x.fillRect(px+1,Y+i*2,w/3-2,h-i*3);x.fillStyle='#b02a1a';x.fillRect(px+2,Y+i*2+3,w/3-4,2);x.fillRect(px+w/6-1,Y+i*2+7,2,h*.5);}},
shelf(x,X,Y,w,h){x.fillStyle='#8a6440';x.fillRect(X,Y+h-3,w,3);for(let i=2;i<w-4;i+=5){x.fillStyle=['#5c6f5a','#8a5a3a','#3e4a5c','#a08a5a'][Math.floor(rnd()*4)];x.fillRect(X+i,Y+h-3-(6+rnd()*5),4,6+rnd()*5);}},
map(x,X,Y,w,h){x.fillStyle='#e6d6aa';x.fillRect(X,Y,w,h);x.strokeStyle='#7a5a3a';x.lineWidth=1;x.strokeRect(X+2,Y+2,w-4,h-4);for(let i=0;i<5;i++){x.beginPath();x.moveTo(X+rnd()*w,Y+rnd()*h);x.lineTo(X+rnd()*w,Y+rnd()*h);x.stroke();}x.fillStyle='#b02a1a';x.fillRect(X+w*.6,Y+h*.4,2,2);},
stain(x,X,Y,w,h,o){x.fillStyle=o.c||'rgba(90,10,14,.75)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(X+w/2+(rnd()-.5)*w*.6,Y+h*.3+(rnd()-.5)*h*.3,2+rnd()*w*.2,2+rnd()*h*.15,0,0,7);x.fill();}for(let i=0;i<5;i++)x.fillRect(X+w*.2+rnd()*w*.6,Y+h*.35,1+rnd()*2,h*(.3+rnd()*.5));},
scratch(x,X,Y,w,h){x.strokeStyle='rgba(30,20,20,.75)';x.lineWidth=1;for(let k=0;k<3;k++)for(let i=0;i<4;i++){const sx=X+k*w/3+i*3;x.beginPath();x.moveTo(sx,Y+rnd()*4);x.lineTo(sx+2,Y+h-rnd()*6);x.stroke();}},
writing(x,X,Y,w,h,o){x.fillStyle=o.c||'#8a1414';x.font='bold '+Math.round(h*.8)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt||'帰',X+w/2,Y+h/2);}};
// ===== v0.3 題材積木：地板、牆面、門窗、牆飾 =====
const ANIM=[];let NX=null,NUSE=false,WSIDE='B';
// 開口預設尺寸 [寬, 高, 離地]
const OD={drape:[1.8,4.2,0],moorarch:[1.9,2.7,0],mashrabiya:[3.6,2.4,3.2],stained:[1.8,3.4,1.9],screen:[6,3,2.3],neon:[3,1,3.7],glassdoor:[1.8,3.3,0],void:[1.6,3.3,0]};
const NEONIMG={
lady(n,w,h){const P=(a)=>{n.beginPath();a.forEach((q,i)=>i?n.lineTo(q[0]*w,q[1]*h):n.moveTo(q[0]*w,q[1]*h));n.stroke();};
n.beginPath();n.arc(.52*w,.1*h,.075*h,0,7);n.stroke();P([[.47,.05],[.36,.1],[.33,.22],[.38,.3]]);
P([[.5,.18],[.62,.25],[.72,.33],[.6,.44],[.74,.58],[.66,.78],[.64,.97],[.7,.97]]);P([[.5,.18],[.42,.26],[.38,.36],[.46,.46],[.4,.58],[.5,.64],[.42,.8],[.36,.97],[.42,.97]]);
P([[.62,.25],[.8,.13],[.62,.04]]);P([[.42,.27],[.26,.42],[.44,.52]]);n.fillRect(Math.round(.6*w),Math.round(.33*h),1,1);},
glass(n,w,h){const P=(a)=>{n.beginPath();a.forEach((q,i)=>i?n.lineTo(q[0]*w,q[1]*h):n.moveTo(q[0]*w,q[1]*h));n.stroke();};P([[.12,.1],[.88,.1],[.5,.55],[.12,.1]]);P([[.5,.55],[.5,.9]]);P([[.3,.92],[.7,.92]]);P([[.62,.02],[.42,.36]]);n.beginPath();n.arc(.42*w,.36*h,1.5,0,7);n.fill();}};
function neonTxt(n,t,cx,cy,sz,col){n.font='bold '+sz+'px "DotGothic16",monospace';n.textAlign='center';n.textBaseline='middle';n.fillStyle=shade(col,-.35);[[-1,0],[1,0],[0,-1],[0,1]].forEach(d=>n.fillText(t,cx+d[0],cy+d[1]));n.fillStyle=shade(col,.55);n.fillText(t,cx,cy);}
Object.assign(FLOOR,{
grass(x,W,c){c=c||'#5f8a45';x.fillStyle=c;x.fillRect(0,0,W,W);specks(x,W,W,shade(c,-.2),1400);specks(x,W,W,shade(c,.18),900);for(let i=0;i<60;i++){x.fillStyle=['#e8e0f0','#f0d860','#f4a0b0'][i%3];x.fillRect(rnd()*W,rnd()*W,2,2);}},
water(x,W,c){c=c||'#1f5a6a';x.fillStyle=shade(c,-.25);x.fillRect(0,0,W,W);for(let j=0;j<W;j+=6){let X=-rnd()*30;while(X<W){const L=8+rnd()*26;x.fillStyle=rnd()<.5?c:shade(c,.25);x.fillRect(X,j+rnd()*3,L,1);X+=L+6+rnd()*20;}}specks(x,W,W,shade(c,.5),160);},
marble(x,W,c){c=c||'#e6e2da';const n=5,u=W/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){x.fillStyle=(i+j)%2?c:shade(c,-.12);x.fillRect(i*u,j*u,u,u);}x.strokeStyle='rgba(90,90,100,.35)';x.lineWidth=1;for(let k=0;k<18;k++){x.beginPath();let px=rnd()*W,py=rnd()*W;x.moveTo(px,py);for(let s=0;s<5;s++){px+=(rnd()-.3)*30;py+=(rnd()-.5)*20;x.lineTo(px,py);}x.stroke();}x.fillStyle='rgba(0,0,0,.25)';for(let i=1;i<n;i++){x.fillRect(i*u,0,1,W);x.fillRect(0,i*u,W,1);}},
pooltile(x,W,c){c=c||'#eef4f4';const u=W/32;x.fillStyle='#8cc8d4';x.fillRect(0,0,W,W);for(let j=0;j<32;j++)for(let i=0;i<32;i++){x.fillStyle=shade(c,(rnd()-.5)*.06);x.fillRect(i*u+1,j*u+1,u-1,u-1);}},
cinema(x,W,c){c=c||'#2a1a4a';x.fillStyle=c;x.fillRect(0,0,W,W);const cols=['#e04a8a','#3ac8d8','#f0c040','#7ad04a'];for(let i=0;i<120;i++){x.fillStyle=cols[i%4];const X=rnd()*W,Y=rnd()*W;if(i%3===0){x.beginPath();x.moveTo(X,Y);x.lineTo(X+6,Y+2);x.lineTo(X+2,Y+7);x.fill();}else if(i%3===1){x.fillRect(X,Y,7,2);x.fillRect(X+5,Y+2,2,3);}else{x.beginPath();x.arc(X,Y,2.5,0,7);x.fill();}}},
pastel(x,W,c){const u=W/8,a=c||'#f6c8d8',b='#c8ecdc';for(let j=0;j<8;j++)for(let i=0;i<8;i++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*u,j*u,u,u);}specks(x,W,W,'rgba(255,255,255,.4)',300);}
});
Object.assign(WALL,{
glass(x,W,H,c,e){c=c||'#9cc8bc';const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,shade(c,.25));g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,W,H);e.fillStyle='#6a6a6a';e.fillRect(0,0,W,H);for(let i=0;i<34;i++){x.fillStyle=i%2?'#4f7a45':'#6a9a52';x.beginPath();x.ellipse(rnd()*W,H-14-rnd()*10,8+rnd()*8,6+rnd()*10,0,0,7);x.fill();}x.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<W;i+=20){x.fillRect(i+4,0,2,H);x.fillRect(i+9,0,1,H);}x.fillStyle='#f2f2ee';e.fillStyle='#000';for(let X=0;X<=W;X+=20){x.fillRect(X-1,0,3,H);e.fillRect(X-1,0,3,H);}for(let Y=H;Y>0;Y-=24){x.fillRect(0,Y-2,W,3);e.fillRect(0,Y-2,W,3);}x.fillStyle='#6a7a6a';x.fillRect(0,H-14,W,14);e.fillRect(0,H-14,W,14);},
cave(x,W,H,c){c=c||'#4a4640';x.fillStyle=shade(c,-.5);x.fillRect(0,0,W,H);for(let i=0;i<140;i++){const r=4+rnd()*12;x.fillStyle=shade(c,(rnd()-.5)*.3);x.beginPath();x.ellipse(rnd()*W,rnd()*H,r,r*.7,rnd()*3,0,7);x.fill();}for(let i=0;i<40;i++){x.fillStyle='rgba(140,200,210,.25)';x.fillRect(rnd()*W,rnd()*H,1,2+rnd()*4);}const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.5,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);},
panel(x,W,H,c){c=c||'#3aa8a0';const lh=Math.round(H*.36);x.fillStyle='#f4ead4';x.fillRect(0,0,W,H);x.fillStyle=c;x.fillRect(0,H-lh,W,lh);x.fillStyle=shade(c,-.2);for(let X=0;X<W;X+=16)x.fillRect(X,H-lh,1,lh);x.fillStyle='#d8dce0';x.fillRect(0,H-lh-4,W,4);x.fillStyle='#ffffff';x.fillRect(0,H-lh-4,W,1);for(let i=0;i*6<W;i++){x.fillStyle=i%2?'#1a1a1a':'#f4f4f4';x.fillRect(i*6,H-lh-10,6,6);}x.fillStyle='#d03a3a';x.fillRect(0,14,W,3);},
curtain(x,W,H,c){c=c||'#8a1424';for(let X=0;X<W;X+=8){const k=Math.sin(X/8*1.7);x.fillStyle=shade(c,k*.18);x.fillRect(X,0,4,H);x.fillStyle=shade(c,-.3+k*.1);x.fillRect(X+4,0,4,H);}x.fillStyle='#c9a54a';x.fillRect(0,0,W,4);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,H-8,W,8);},
tilewall(x,W,H,c){c=c||'#e8eef0';const u=6;x.fillStyle=shade(c,-.25);x.fillRect(0,0,W,H);for(let Y=0;Y<H;Y+=u)for(let X=0;X<W;X+=u){x.fillStyle=shade(c,(rnd()-.5)*.06);x.fillRect(X,Y,u-1,u-1);}},
sky(x,W,H,c){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c||'#9ec8f0');g.addColorStop(1,'#f6d8e8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#ffffff';for(let i=0;i<7;i++){const cx=rnd()*W,cy=10+rnd()*H*.55;for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+(k-2)*7,cy-(k%2)*3,8,5,0,0,7);x.fill();}}},
liminal(x,W,H,c){c=c||'#c8b870';x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle=shade(c,-.08);for(let X=0;X<W;X+=10)for(let Y=(X/10%2)*5;Y<H;Y+=10)x.fillRect(X+4,Y+2,2,5);for(let i=0;i<6;i++){x.fillStyle='rgba(90,70,20,.12)';x.beginPath();x.ellipse(rnd()*W,rnd()*H,6+rnd()*14,4+rnd()*10,0,0,7);x.fill();}x.fillStyle=shade(c,-.3);x.fillRect(0,H-5,W,5);}
});
Object.assign(OPEN,{
stained(x,e,X,Y,w,h,o){x.fillStyle='#3a3440';x.beginPath();x.moveTo(X-2,Y+h+2);x.lineTo(X-2,Y+w/2);x.arc(X+w/2,Y+w/2,w/2+2,Math.PI,0);x.lineTo(X+w+2,Y+h+2);x.fill();const cols=o.cols||['#c83a3a','#3a5ac8','#e0b030','#3a9a5a','#8a3ac8'];[x,e].forEach(q=>{q.save();q.beginPath();q.moveTo(X,Y+h);q.lineTo(X,Y+w/2);q.arc(X+w/2,Y+w/2,w/2,Math.PI,0);q.lineTo(X+w,Y+h);q.clip();});const u=5;for(let j=0;j<h;j+=u)for(let i=0;i<w;i+=u){const col=cols[Math.floor(rnd()*cols.length)];x.fillStyle=col;x.fillRect(X+i,Y+j,u-1,u-1);e.fillStyle=col;e.fillRect(X+i,Y+j,u-1,u-1);}x.fillStyle='#2a2430';e.fillStyle='#000';x.fillRect(X+w/2-1,Y,2,h);e.fillRect(X+w/2-1,Y,2,h);x.fillStyle=o.c||'#f0e0a0';x.beginPath();x.arc(X+w/2,Y+w/2,w*.22,0,7);x.fill();e.fillStyle='#fff';e.beginPath();e.arc(X+w/2,Y+w/2,w*.22,0,7);e.fill();if(o.broken){const nb=o.broken===true?6:o.broken;x.fillStyle=o.hc||'#141820';e.fillStyle='#000';for(let i=0;i<nb;i++){const cx=X+rnd()*w,cy=Y+w*.3+rnd()*(h-w*.3),r=3+rnd()*6;[x,e].forEach(q=>{q.beginPath();q.moveTo(cx,cy-r);for(let k=1;k<7;k++){const an=k/7*Math.PI*2,rr=r*(.4+rnd()*.8);q.lineTo(cx+Math.sin(an)*rr,cy-Math.cos(an)*rr);}q.fill();});}x.strokeStyle='#2a2430';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();let px=X+rnd()*w,py=Y+rnd()*h;x.moveTo(px,py);for(let k=0;k<4;k++){px+=(rnd()-.5)*12;py+=rnd()*10;x.lineTo(px,py);}x.stroke();}}x.restore();e.restore();},
screen(x,e,X,Y,w,h,o){x.fillStyle='#111';x.fillRect(X-4,Y-4,w+8,h+8);NUSE=true;const n=NX,col=o.c||'#cfe0ff',g=n.createLinearGradient(X,Y,X,Y+h);g.addColorStop(0,col);g.addColorStop(1,shade(col,-.3));n.fillStyle=g;n.fillRect(X,Y,w,h);if(o.img!==false){n.fillStyle='rgba(20,20,40,.55)';n.beginPath();n.ellipse(X+w*.62,Y+h*.42,w*.035,h*.13,0,0,7);n.fill();n.fillRect(X+w*.585,Y+h*.55,w*.07,h*.45);}if(o.txt)neonTxt(n,o.txt,X+w/2,Y+h*.2,Math.round(h*.16),'#ffffff');},
neon(x,e,X,Y,w,h,o){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,Y,w,h);NUSE=true;const col=o.c||'#ff4aa8',t=o.txt==null?'OPEN':o.txt;NX.strokeStyle=col;NX.lineWidth=1;if(o.frame!==false)NX.strokeRect(X+1.5,Y+1.5,w-3,h-3);let tx=X,tw=w;if(o.img&&NEONIMG[o.img]){const iw=t?Math.min(w*.5,h*.62):w,ih=h-6;NX.save();NX.translate(t?X+3:X+(w-iw)/2,Y+3);NX.strokeStyle=o.c2||'#ff5ac8';NX.fillStyle=o.c2||'#ff5ac8';NX.lineWidth=1;NX.lineJoin='round';NEONIMG[o.img](NX,iw,ih);NX.restore();tx=X+iw+2;tw=w-iw-4;}if(t)neonTxt(NX,t,tx+tw/2,Y+h/2+1,Math.max(6,Math.round(Math.min(h*.62,tw/(t.length*.62)))),col);},
glassdoor(x,e,X,Y,w,h,o){x.fillStyle='#b8bcc4';x.fillRect(X-2,Y-2,w+4,h+2);x.fillStyle=o.c||'#9fc0d0';x.fillRect(X+2,Y+2,w-4,h-4);e.fillStyle='#fff';e.fillRect(X+2,Y+2,w-4,h-4);x.fillStyle='#8a8e96';e.fillStyle='#000';x.fillRect(X+w/2-1,Y,2,h);e.fillRect(X+w/2-1,Y,2,h);x.fillRect(X,Y+h*.55,w,2);e.fillRect(X,Y+h*.55,w,2);x.fillStyle='#e8e8e8';x.fillRect(X+w/2-5,Y+h*.5,3,6);x.fillRect(X+w/2+2,Y+h*.5,3,6);},
void(x,e,X,Y,w,h,o){x.fillStyle='#000';x.fillRect(X,Y,w,h);NUSE=true;NX.fillStyle='#000';NX.fillRect(X,Y,w,h);NX.strokeStyle=o.c||'#d8e8ff';NX.lineWidth=1;NX.strokeRect(X-.5,Y-.5,w+1,h+1);if(o.eyes){NX.fillStyle='#fff';NX.fillRect(Math.round(X+w*.38),Math.round(Y+h*.35),2,1);NX.fillRect(Math.round(X+w*.58),Math.round(Y+h*.35),2,1);}}
});
Object.assign(DECO,{
poster(x,X,Y,w,h,o){const c=o.c||['#2a3a8a','#8a1a2a','#1a5a3a','#4a1a6a'][Math.floor(rnd()*4)];x.fillStyle='#d8d0c0';x.fillRect(X,Y,w,h);x.fillStyle=c;x.fillRect(X+1,Y+1,w-2,h-2);x.fillStyle=shade(c,.4);x.beginPath();x.arc(X+w/2,Y+h*.42,w*.28,0,7);x.fill();x.fillStyle='#111';x.fillRect(X+w*.38,Y+h*.5,w*.24,h*.24);x.fillStyle='#f0e0b0';x.fillRect(X+3,Y+3,w-6,1);if(o.txt){x.font='bold '+Math.max(5,Math.round(w*.22))+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt,X+w/2,Y+h*.86);}else x.fillRect(X+w*.2,Y+h*.84,w*.6,2);},
menu(x,X,Y,w,h,o){x.fillStyle='#8a8e96';x.fillRect(X,Y,w,h);x.fillStyle='#1a1a1e';x.fillRect(X+1,Y+1,w-2,h-2);x.fillStyle=o.c||'#f04a4a';x.fillRect(X+2,Y+2,w-4,Math.max(3,h*.18));x.fillStyle='#e8e4d8';for(let y=Y+h*.3;y<Y+h-3;y+=4){x.fillRect(X+3,y,(w-12)*(.4+rnd()*.5),1);x.fillRect(X+w-7,y,3,1);}},
cross(x,X,Y,w,h,o){const t=Math.max(2,Math.round(w*.18));x.fillStyle=o.c||'#5a3a22';x.fillRect(X+w/2-t/2,Y,t,h);x.fillRect(X,Y+h*(o.inv?.68:.25),w,t);},
eye(x,X,Y,w,h,o){x.fillStyle='#f4f0e8';x.beginPath();x.ellipse(X+w/2,Y+h/2,w/2,h/2,0,0,7);x.fill();x.strokeStyle='#111';x.lineWidth=1;x.stroke();x.fillStyle=o.c||'#3a7ac8';x.beginPath();x.arc(X+w/2,Y+h/2,h*.38,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(X+w/2,Y+h/2,h*.18,0,7);x.fill();x.fillStyle='#fff';x.fillRect(X+w/2+h*.1,Y+h*.3,1,1);},
sign(x,X,Y,w,h,o){x.fillStyle=o.bg||'#f4f4f0';x.fillRect(X,Y,w,h);x.fillStyle=o.c||'#111';const L=(o.txt||'這裡不是你的家').split('\n');x.font=Math.max(5,Math.round(Math.min(h*.8/L.length,w/Math.max(...L.map(s=>s.length))*.95)))+'px sans-serif';x.textAlign='center';x.textBaseline='middle';L.forEach((s,i)=>x.fillText(s,X+w/2,Y+h*(i+1)/(L.length+1)));},
vent(x,X,Y,w,h){x.fillStyle='#d8d8d0';x.fillRect(X,Y,w,h);x.fillStyle='#3a3a36';for(let y=Y+2;y<Y+h-1;y+=3)x.fillRect(X+2,y,w-4,1);}
});
function wallMesh(side,cfg,ops,decs){WSIDE=side;const WL=side==='L'?RD:RW,W=Math.round(WL*PXU),H=121,[c,x]=cvs(W,H),[ec,e]=cvs(W,H),[nc,n]=cvs(W,H);NX=n;NUSE=false;e.fillStyle='#000';e.fillRect(0,0,W,H);
(WALL[cfg.k]||WALL.plaster)(x,W,H,cfg.c,e);if(cfg.k==='shoji'){e.fillStyle='#bbb';e.fillRect(0,0,W,H);}
x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,H-3,W,3);
const isL=side==='L',U=a=>isL?(Z1-a)*PXU:(a+5)*PXU,VY=yy=>H-yy*PXU;
const isWin=k=>k==='window'||k==='round'||k==='barred';
ops.forEach(o=>{if(!OPEN[o.k])return;const dd=OD[o.k]||(isWin(o.k)?[1.6,1.6,2.4]:[1.6,3.3,0]),w=(o.w||dd[0])*PXU,h=(o.h||dd[1])*PXU,y0b=o.y!=null?o.y:dd[2];OPEN[o.k](x,e,Math.round(U(o.at||0)-w/2),Math.round(VY(y0b)-h),Math.round(w),Math.round(h),o);});
decs.forEach(d=>{if(!DECO[d.k])return;const w=(d.w||.9)*PXU,h=(d.h||1.4)*PXU,yb=d.y!=null?d.y:2.6;DECO[d.k](x,Math.round(U(d.at||0)-w/2),Math.round(VY(yb)-h),Math.round(w),Math.round(h),d);});
const mat=M('#ffffff',{map:T(c),e:'#ffffff',em:T(ec)});if(cfg.k==='nightsky'&&cfg.pylons)skyWall(mat,c);else WIN.push(mat);
const m=plane(WL,6.05,mat,isL?[-4.99,F+3.025,(Z1-5)/2]:[(X1-5)/2,F+3.025,-4.99],isL?Math.PI/2:0);
if(NUSE){const nm=new THREE.MeshBasicMaterial({map:T(nc),transparent:true,depthWrite:false,side:THREE.DoubleSide});plane(WL,6.05,nm,isL?[-4.975,F+3.025,(Z1-5)/2]:[(X1-5)/2,F+3.025,-4.975],isL?Math.PI/2:0);ANIM.push(()=>{nm.opacity=Math.random()<.03?.6+Math.random()*.3:1;});}
if(TK.length)tankOverlay(side);return m;}
// ===== v0.5 博物館積木 =====
Object.assign(WALL,{
gallery(x,W,H,c){c=c||'#e8dcc4';x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,shade(c,-.05),300);const wh=Math.round(H*.24);x.fillStyle='#5a3a24';x.fillRect(0,H-wh,W,wh);x.fillStyle='#6a4a30';for(let X=4;X<W;X+=24)x.fillRect(X,H-wh+5,18,wh-10);x.fillStyle='#c9a54a';x.fillRect(0,H-wh-3,W,3);x.fillStyle=shade(c,-.15);x.fillRect(0,8,W,3);x.fillStyle=shade(c,.12);x.fillRect(0,4,W,3);},
forest(x,W,H,c){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c||'#9ec4d8');g.addColorStop(.7,'#e8e4c8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#8a9ab0';for(let X=0;X<W;X+=2){const y=H*.42+Math.sin(X*.05)*10+Math.sin(X*.13)*5;x.fillRect(X,y,2,H-y);}x.fillStyle='#4f7a50';for(let X=0;X<W;X+=2){const y=H*.6+Math.sin(X*.09+1)*6;x.fillRect(X,y,2,H-y);}for(let i=0;i<22;i++){const X=rnd()*W,h=20+rnd()*26,y=H-6-rnd()*8;x.fillStyle=i%2?'#2f5a3a':'#3a6a42';for(let k=0;k<4;k++){const w=(4-k)*3.2;x.fillRect(X-w/2,y-h*(k+1)/4,w,h/4+1);}x.fillStyle='#4a3020';x.fillRect(X-1,y,2,6);}x.fillStyle='#6a5a3a';x.fillRect(0,H-6,W,6);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,W,3);},
deep(x,W,H,c){c=c||'#0e2a40';const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,shade(c,.1));g.addColorStop(1,shade(c,-.4));x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(120,200,230,.12)';for(let i=0;i<50;i++){const X=rnd()*W,Y=rnd()*H;x.fillRect(X,Y,6+rnd()*10,1);}x.fillStyle='#1a1a20';x.fillRect(0,H-8,W,8);}
});
const TK=[];
Object.assign(OD,{tank:[6,3.4,1.0],banner:[1,3,2]});
Object.assign(OPEN,{
tank(x,e,X,Y,w,h,o){x.fillStyle='#2a2a30';x.fillRect(X-4,Y-4,w+8,h+8);x.fillStyle='#4a4a52';x.fillRect(X-4,Y+h,w+8,4);TK.push({X,Y,w,h,o});}
});
Object.assign(DECO,{
banner(x,X,Y,w,h,o){const c=o.c||'#7a1a24';x.fillStyle='#c9a54a';x.fillRect(X-1,Y,w+2,2);x.fillStyle=c;x.fillRect(X,Y+2,w,h-6);x.beginPath();x.moveTo(X,Y+h-4);x.lineTo(X+w/2,Y+h);x.lineTo(X+w,Y+h-4);x.fill();x.fillStyle=o.tc||'#f4ead4';const t=o.txt||'特展';const fs=Math.max(5,Math.min(w*.8,(h-10)/t.length));x.font='bold '+Math.round(fs)+'px "DotGothic16",sans-serif';x.textAlign='center';x.textBaseline='middle';[...t].forEach((ch,i)=>x.fillText(ch,X+w/2,Y+6+fs*(i+.5)));},
plaque(x,X,Y,w,h,o){x.fillStyle='#c9a54a';x.fillRect(X,Y,w,h);x.fillStyle=o.c||'#2a2420';x.fillRect(X+1,Y+1,w-2,h-2);x.fillStyle='#e8dcc4';for(let y=Y+3;y<Y+h-2;y+=3)x.fillRect(X+3,y,(w-6)*(.5+rnd()*.5),1);}
});
function tankOverlay(side){TK.forEach(k=>{const{X,Y,w,h,o}=k,[cx,c2]=cvs(w,h),tx=T(cx);const isL=side==='L',H=121;const cxp=X+w/2,cyp=Y+h/2;
const wx=isL?-4.97:cxp/PXU-5,wz=isL?Z1-cxp/PXU:-4.97,wy=F+(H-cyp)/PXU;plane(w/PXU,h/PXU,new THREE.MeshBasicMaterial({map:tx}),[wx,wy,wz],isL?Math.PI/2:0);
const col=o.c||'#1a6a9a',fish=[];const nF=o.fish!=null?o.fish:7,big=o.big;for(let i=0;i<nF;i++)fish.push({y:4+rnd()*(h-14),sp:(rnd()<.5?-1:1)*(4+rnd()*8),x:rnd()*w,c:['#f0a040','#f0e060','#e04a5a','#a0e0f0','#d0d0e0'][i%5],s:1+Math.floor(rnd()*2)});
const kelp=[];for(let i=0;i<Math.round(w/14);i++)kelp.push({x:4+rnd()*(w-8),h:h*(.3+rnd()*.4),p:rnd()*6});
const bub=[];for(let i=0;i<10;i++)bub.push({x:rnd()*w,y:rnd()*h,s:6+rnd()*10});
const pl=new THREE.PointLight(col,.9,7,1.4);pl.position.set(isL?-3.8:wx,wy,isL?wz:-3.8);DEF.add(pl);
let acc=-1;ANIM.push(t=>{if(t-acc<.09)return;acc=t;const g=c2.createLinearGradient(0,0,0,h);g.addColorStop(0,shade(col,.35));g.addColorStop(1,shade(col,-.45));c2.fillStyle=g;c2.fillRect(0,0,w,h);
c2.fillStyle='rgba(200,240,255,.10)';for(let i=0;i<5;i++){const bx0=((i*w/5+t*3)%(w+20))-10;c2.beginPath();c2.moveTo(bx0,0);c2.lineTo(bx0+8,0);c2.lineTo(bx0+18,h);c2.lineTo(bx0+12,h);c2.fill();}
if(big){const bxp=((t*5)%(w+60))-30,by=h*.4;c2.fillStyle='rgba(10,20,30,.55)';c2.beginPath();c2.ellipse(bxp,by,22,6,0,0,7);c2.fill();c2.beginPath();c2.moveTo(bxp-20,by);c2.lineTo(bxp-30,by-6);c2.lineTo(bxp-30,by+6);c2.fill();if(o.eye!==false&&Math.sin(t*.7)>.6){c2.fillStyle='#ffe080';c2.fillRect(Math.round(bxp+14),by-2,2,2);}}
c2.fillStyle='#c8b888';c2.fillRect(0,h-5,w,5);c2.fillStyle='#a89868';for(let i=0;i<w;i+=7)c2.fillRect(i,h-5,3,1);
kelp.forEach(k=>{c2.fillStyle='#2f7a4a';for(let y=0;y<k.h;y+=2){const sx=Math.round(k.x+Math.sin(t*1.3+k.p+y*.12)*2);c2.fillRect(sx,h-5-y,2,2);}});
fish.forEach(f=>{let fx=(f.x+f.sp*t)%(w+10);if(fx<0)fx+=w+10;fx-=5;const fy=Math.round(f.y+Math.sin(t*2+f.x)*1.5);c2.fillStyle=f.c;c2.fillRect(Math.round(fx),fy,3*f.s,2*f.s);c2.fillRect(Math.round(fx)+(f.sp>0?-1:3*f.s),fy+(f.s>1?1:0),1,f.s);});
c2.fillStyle='rgba(230,250,255,.7)';bub.forEach(b=>{const by=(b.y-b.s*t)%h;c2.fillRect(Math.round(b.x+Math.sin(t+b.s)),Math.round(by<0?by+h:by),1,1);});
c2.fillStyle='rgba(255,255,255,.12)';c2.fillRect(2,2,w*.3,1);tx.needsUpdate=true;pl.intensity=.7+.2*Math.sin(t*.9);});});TK.length=0;}
// ===== v0.6 中式餐館、加油站、商場積木 =====
Object.assign(FLOOR,{
asphalt(x,W,c){c=c||'#2e2e32';x.fillStyle=c;x.fillRect(0,0,W,W);specks(x,W,W,shade(c,-.25),1600);specks(x,W,W,shade(c,.2),900);for(let i=0;i<7;i++){x.fillStyle='rgba(10,10,14,.5)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,6+rnd()*14,4+rnd()*8,rnd()*3,0,7);x.fill();}x.strokeStyle='rgba(15,15,18,.8)';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();let px=rnd()*W,py=rnd()*W;x.moveTo(px,py);for(let k=0;k<4;k++){px+=(rnd()-.5)*24;py+=(rnd()-.5)*24;x.lineTo(px,py);}x.stroke();}const rd=(RM.floor||{}).road;if(rd!=null&&rd!==false){const z0=rd===true?-5:rd,zc=(z0+Z1)/2;[[z0+.35,'#d8d4c8'],[Z1-.45,'#d8d4c8'],[zc-.14,'#c89a28'],[zc+.1,'#c89a28']].forEach(q=>{x.fillStyle=q[1];for(let i=0;i<W;i++)for(let j=0;j<3;j++)if(rnd()<.8)x.fillRect(i,Math.round((q[0]+5)/RD*W)+j,1,1);});return;}x.fillStyle='#d8b030';const u=W/10;for(let i=1;i<10;i+=3)x.fillRect(i*u,W*.08,2,W*.3);x.fillRect(W*.55,W*.62,W*.4,2);x.fillStyle='#e8e4d8';for(let i=0;i<W;i+=u)x.fillRect(i,W*.48,u*.5,2);}
});
Object.assign(WALL,{
lacquer(x,W,H,c){c=c||'#8a1a1e';x.fillStyle=c;x.fillRect(0,0,W,H);for(let X=0;X<W;X+=25){x.fillStyle=shade(c,-.15);x.fillRect(X,22,1,H-50);}const wh=Math.round(H*.22);x.fillStyle='#3a1a10';x.fillRect(0,H-wh,W,wh);x.fillStyle='#4a2414';for(let X=3;X<W;X+=14)x.fillRect(X,H-wh+4,10,wh-8);x.fillStyle='#c9a54a';x.fillRect(0,H-wh-2,W,2);x.fillRect(0,8,W,2);x.fillRect(0,18,W,2);for(let X=0;X<W;X+=10){x.fillRect(X,10,2,8);x.fillRect(X,10,6,2);x.fillRect(X+4,10,2,5);x.fillRect(X+4,15,4,2);}},
storefront(x,W,H,c,e){c=c||'#c8c0b0';x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle=shade(c,-.12);for(let Y=0;Y<H;Y+=5)x.fillRect(0,Y,W,1);const y0=Math.round(H*.3),y1=H-10;x.fillStyle='#2a2a2e';x.fillRect(4,y0-3,W-8,y1-y0+6);x.fillStyle='#f4f0dc';x.fillRect(6,y0,W-12,y1-y0);e.fillStyle='#b0b0a8';e.fillRect(6,y0,W-12,y1-y0);const cols=['#e04a4a','#4a8ae0','#f0c040','#4ac06a','#e08a2a','#c04ac0','#f4f4f4'];for(let Y=y0+8;Y<y1-4;Y+=12){x.fillStyle='#8a8a90';x.fillRect(6,Y+7,W-12,2);for(let X=8;X<W-10;X+=3){x.fillStyle=cols[Math.floor(rnd()*cols.length)];const hh=3+Math.floor(rnd()*4);x.fillRect(X,Y+7-hh,2,hh);}}x.fillStyle='#2a2a2e';for(let X=6;X<W;X+=40)x.fillRect(X,y0,3,y1-y0);e.fillStyle='#000';for(let X=6;X<W;X+=40)e.fillRect(X,y0,3,y1-y0);x.fillStyle='#5a5a60';x.fillRect(0,H-10,W,10);},
nightsky(x,W,H,c){if(((WSIDE==='L'?RM.wallL:RM.wallB)||{}).pylons)return farsky(x,W,H,c);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c||'#0a0c1e');g.addColorStop(.75,c?shade(c,.1):'#2a1e3a');g.addColorStop(1,c?shade(c,.2):'#4a2a30');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#e8e8ff';for(let i=0;i<60;i++)x.fillRect(rnd()*W,rnd()*H*.6,1,1);x.fillStyle='#e8e0c8';x.beginPath();x.arc(W*.78,20,6,0,7);x.fill();x.fillStyle='#0a0a12';for(let X=0;X<W;X+=2){const y=H*.72+Math.sin(X*.04)*6+Math.sin(X*.17)*3;x.fillRect(X,y,2,H-y);}for(let i=0;i<14;i++){const X=rnd()*W,h=8+rnd()*14;for(let k=0;k<4;k++){const w=(4-k)*2.5;x.fillRect(X-w/2,H*.72-h*(k+1)/4,w,h/4+1);}}x.fillStyle='#14141c';x.fillRect(W*.15,H*.35,2,H*.4);x.fillRect(W*.15-6,H*.37,14,1);x.strokeStyle='#14141c';x.beginPath();x.moveTo(0,H*.42);x.quadraticCurveTo(W*.08,H*.46,W*.15,H*.37);x.quadraticCurveTo(W*.5,H*.45,W,H*.4);x.stroke();x.fillStyle='#ffd080';for(let i=0;i<4;i++)x.fillRect(W*.3+i*W*.15,H*.7,1,1);},
shops(x,W,H,c,e){c=c||'#d8d4cc';x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle=shade(c,-.1);x.fillRect(0,0,W,14);x.fillStyle='#8a8e96';x.fillRect(0,12,W,3);for(let X=0;X<W;X+=3)x.fillRect(X,4,1,8);const sc=['#e04a6a','#3a8ad8','#f0b030','#4ab08a','#a04ad8'];let k=0;for(let X=4;X<W-30;X+=50){const w=44,y0=34,sg=sc[k%sc.length];x.fillStyle='#2a2a30';x.fillRect(X,y0-12,w,H-y0+2);x.fillStyle=sg;x.fillRect(X+2,y0-10,w-4,8);e.fillStyle=sg;e.fillRect(X+2,y0-10,w-4,8);x.fillStyle='#f4f0e8';x.fillRect(X+6,y0-8,w-12,2);if(k%2){x.fillStyle='#8a8e94';x.fillRect(X+2,y0,w-4,H-y0-8);x.fillStyle='#6a6e74';for(let Y=y0;Y<H-8;Y+=3)x.fillRect(X+2,Y,w-4,1);}else{x.fillStyle='#e8ecf0';x.fillRect(X+2,y0,w-4,H-y0-8);e.fillStyle='#909090';e.fillRect(X+2,y0,w-4,H-y0-8);x.fillStyle=shade(sg,-.1);for(let i=0;i<5;i++){x.fillRect(X+5+i*8,H-30-rnd()*14,4,12);x.fillRect(X+4+i*8,H-38,6,6);}}k++;}x.fillStyle='#4a4a50';x.fillRect(0,H-8,W,8);}
});
// ===== v0.7 英倫宅邸、廢棄教堂、霓虹夜店積木 =====
Object.assign(FLOOR,{
parquet(x,W,c){c=c||'#8a5a32';const u=W/16;x.fillStyle=shade(c,-.4);x.fillRect(0,0,W,W);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const hz=(i+j)%2;for(let k=0;k<4;k++){x.fillStyle=shade(c,(rnd()-.5)*.2+(hz?.04:-.04));if(hz)x.fillRect(i*u,j*u+k*u/4,u,u/4-1);else x.fillRect(i*u+k*u/4,j*u,u/4-1,u);}}x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<=16;i++){x.fillRect(i*u,0,1,W);x.fillRect(0,i*u,W,1);}},
dance(x,W,c){const cols=c?[c,shade(c,.3),shade(c,-.3)]:['#ff3ab0','#3ad8ff','#f0e040','#8a4aff','#3aff8a'],u=W/8;x.fillStyle='#0a0810';x.fillRect(0,0,W,W);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const lit=rnd()<.55,col=cols[Math.floor(rnd()*cols.length)];x.fillStyle=lit?col:shade(col,-.75);x.fillRect(i*u+2,j*u+2,u-4,u-4);if(lit){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(i*u+4,j*u+4,u*.3,2);}}}
});
Object.assign(WALL,{
ruin(x,W,H,c){c=c||'#77736a';WALL.stone(x,W,H,c);for(let i=0;i<9;i++){const X=rnd()*W,L=H*(.25+rnd()*.6),g=x.createLinearGradient(0,0,0,L);g.addColorStop(0,'rgba(20,24,20,.45)');g.addColorStop(1,'rgba(20,24,20,0)');x.fillStyle=g;x.fillRect(X,0,3+rnd()*8,L);}
for(let i=0;i<4;i++){const X=rnd()*(W-30),Y=10+rnd()*(H-40),pw=14+rnd()*24,ph=10+rnd()*18;x.fillStyle='#c8bca8';x.fillRect(X-2,Y-2,pw+4,ph+4);x.fillStyle='#7a4a3a';for(let r=0;r*5<ph;r++)for(let k=-1;k*10<pw;k++)x.fillRect(X+k*10+(r%2)*5+1,Y+r*5+1,8,3);}
for(let i=0;i<3;i++){const X=rnd()*(W-12),Y=rnd()*(H*.6);x.fillStyle='#0e0c10';x.fillRect(X,Y,6+rnd()*8,4+rnd()*6);}
x.strokeStyle='rgba(15,12,10,.8)';x.lineWidth=1;for(let i=0;i<6;i++){x.beginPath();let px=rnd()*W,py=rnd()*H*.5;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(rnd()-.5)*14;py+=4+rnd()*10;x.lineTo(px,py);}x.stroke();}
for(let i=0;i<5;i++){let px=rnd()*W,py=H;for(let k=0;k<26;k++){px+=(rnd()-.5)*5;py-=2+rnd()*3;x.fillStyle=rnd()<.5?'#3e5a2a':'#5a7a36';x.fillRect(px,py,2+rnd()*3,2);}}x.fillStyle='rgba(70,100,50,.6)';for(let i=0;i<220;i++)x.fillRect(rnd()*W,H-rnd()*rnd()*30,1,1);},
velvet(x,W,H,c){c=c||'#3a1438';x.fillStyle=c;x.fillRect(0,0,W,H);const u=12;x.strokeStyle=shade(c,-.35);x.lineWidth=1;for(let k=-H;k<W;k+=u){x.beginPath();x.moveTo(k,0);x.lineTo(k+H,H);x.stroke();x.beginPath();x.moveTo(k+H,0);x.lineTo(k,H);x.stroke();}x.fillStyle=shade(c,.15);for(let j=0;j*u/2<H;j++)for(let i=0;i*u<W+u;i++){x.fillRect(i*u+(j%2)*u/2-1,j*u/2-1,2,2);}x.fillStyle='#1a0a18';x.fillRect(0,H-10,W,10);x.fillStyle='#c9a54a';x.fillRect(0,H-11,W,1);x.fillRect(0,6,W,1);}
});
Object.assign(DECO,{
cobweb(x,X,Y,w,h,o){const fx=o.flip?-1:1,ox=o.flip?X+w:X;x.strokeStyle=o.c||'rgba(225,225,230,.6)';x.lineWidth=1;const R=Math.min(w,h);for(let k=0;k<=5;k++){const an=k/5*Math.PI/2;x.beginPath();x.moveTo(ox,Y);x.lineTo(ox+fx*Math.cos(an)*R,Y+Math.sin(an)*R);x.stroke();}for(let r=R*.25;r<=R;r+=R*.22){x.beginPath();for(let k=0;k<=5;k++){const an=k/5*Math.PI/2,rr=r*(k%2?.85:1);const px=ox+fx*Math.cos(an)*rr,py=Y+Math.sin(an)*rr;k?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();}}
});
// ===== v0.8 觀測站、雪地、化學工廠、鑽井平台、葡萄園積木 =====
Object.assign(OD,{stormwin:[4,2.2,2],archwin:[1.3,2.3,1.5]});
Object.assign(FLOOR,{
metal(x,W,c){c=c||'#6a6e74';x.fillStyle=c;x.fillRect(0,0,W,W);for(let j=0;j<W;j+=6)for(let i=(j/6%2)*3;i<W;i+=6){x.fillStyle=shade(c,.22);x.fillRect(i,j,2,1);x.fillStyle=shade(c,-.2);x.fillRect(i+1,j+1,2,1);}const u=W/8;x.fillStyle=shade(c,-.4);for(let i=0;i<=8;i++){x.fillRect(i*u,0,1,W);x.fillRect(0,i*u,W,1);}for(let i=0;i<14;i++){x.fillStyle='rgba(90,50,20,.22)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,4+rnd()*10,3+rnd()*6,0,0,7);x.fill();}},
snow(x,W,c){c=c||'#eef2f8';x.fillStyle=c;x.fillRect(0,0,W,W);for(let i=0;i<40;i++){x.fillStyle='rgba(150,170,210,.18)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,10+rnd()*30,5+rnd()*12,rnd()*3,0,7);x.fill();}specks(x,W,W,'rgba(255,255,255,.9)',500);specks(x,W,W,'rgba(140,160,200,.35)',400);let px=W*.25,py=W;x.fillStyle='rgba(120,140,180,.45)';for(let k=0;k<16;k++){x.fillRect(px+(k%2)*6,py,3,4);py-=W/16;px+=(rnd()-.4)*6;}},
deck(x,W,c){c=c||'#5a5e64';FLOOR.metal(x,W,c);for(let i=0;i<8;i++){x.fillStyle='rgba(150,175,200,.22)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,8+rnd()*18,4+rnd()*8,0,0,7);x.fill();}x.fillStyle='#1a1a1a';x.fillRect(0,0,W,7);x.fillRect(0,0,7,W);x.fillStyle='#e0b020';for(let i=0;i<W;i+=12){x.beginPath();x.moveTo(i,0);x.lineTo(i+6,0);x.lineTo(i,7);x.fill();x.beginPath();x.moveTo(0,i);x.lineTo(0,i+6);x.lineTo(7,i);x.fill();}
x.strokeStyle='#e0b020';x.lineWidth=4;x.beginPath();x.arc(W*.62,W*.62,W*.27,0,7);x.stroke();x.fillStyle='#e8e4d8';const cx=W*.62,cy=W*.62,k=W*.11;x.fillRect(cx-k,cy-k,k*.4,2*k);x.fillRect(cx+k*.6,cy-k,k*.4,2*k);x.fillRect(cx-k,cy-k*.2,2*k,k*.4);}
});
Object.assign(WALL,{
station(x,W,H,c){c=c||'#c8ccd0';x.fillStyle=c;x.fillRect(0,0,W,H);for(let X=0;X<W;X+=25){x.fillStyle=shade(c,-.25);x.fillRect(X,0,1,H);x.fillStyle=shade(c,.15);x.fillRect(X+1,0,1,H);for(let Y=20;Y<H-10;Y+=12){x.fillStyle=shade(c,-.35);x.fillRect(X+3,Y,1,1);x.fillRect(X+21,Y,1,1);}}x.fillStyle=shade(c,-.18);x.fillRect(0,Math.round(H*.45),W,2);
x.fillStyle='#4a4e56';x.fillRect(0,9,W,5);x.fillStyle='#7a8088';x.fillRect(0,9,W,1);for(let X=6;X<W;X+=40)x.fillRect(X,7,3,9);x.fillStyle='#8a4a2a';x.fillRect(0,16,W,3);
const hb=7;x.fillStyle='#1a1a1a';x.fillRect(0,H-hb,W,hb);x.fillStyle='#e0b020';for(let X=-hb;X<W;X+=hb*2){x.beginPath();x.moveTo(X,H);x.lineTo(X+hb,H);x.lineTo(X+hb*2,H-hb);x.lineTo(X+hb,H-hb);x.fill();}
for(let i=0;i<6;i++){x.fillStyle='rgba(60,40,20,.15)';x.fillRect(rnd()*W,H*.5+rnd()*H*.3,2,10+rnd()*20);}},
snowwood(x,W,H,c){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c||'#1a2440');g.addColorStop(.8,'#5a6a8a');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#e8eef8';for(let i=0;i<40;i++)x.fillRect(rnd()*W,rnd()*H*.5,1,1);
for(let L=0;L<2;L++){const base=H*(.72+L*.12),col=L?'#1e3028':'#34483f',sn=L?'#dfe8f2':'#b8c6d8';for(let i=0;i<(L?16:24);i++){const X=rnd()*W,h=(L?30:18)+rnd()*14;for(let k=0;k<4;k++){const w=(4-k)*(L?4:3),y=base-h*(k+1)/4;x.fillStyle=col;x.fillRect(X-w/2,y,w,h/4+1);x.fillStyle=sn;x.fillRect(X-w/2,y,w,2);}}}x.fillStyle='#eef2f8';x.fillRect(0,Math.round(H*.9),W,H);},
factory(x,W,H,c){c=c||'#6a6058';for(let X=0;X<W;X+=4){x.fillStyle=shade(c,X%8?.08:-.12);x.fillRect(X,0,4,H);}for(let i=0;i<26;i++){const X=rnd()*W,L=10+rnd()*H*.6,Y=rnd()*H*.4,g=x.createLinearGradient(0,Y,0,Y+L);g.addColorStop(0,'rgba(140,60,20,.6)');g.addColorStop(1,'rgba(140,60,20,0)');x.fillStyle=g;x.fillRect(X,Y,2+rnd()*4,L);}
const wy=14,wh=22;x.fillStyle='#2a2a2e';x.fillRect(0,wy-2,W,wh+4);for(let X=4;X<W-10;X+=22){x.fillStyle='#141a22';x.fillRect(X,wy,18,wh);x.fillStyle='rgba(160,180,190,.35)';for(let k=0;k<4;k++)if(rnd()<.55)x.fillRect(X+(k%2)*9+1,wy+Math.floor(k/2)*11+1,8,10);x.fillStyle='#2a2a2e';x.fillRect(X+8,wy,2,wh);x.fillRect(X,wy+10,18,2);}
x.fillStyle='#3a3430';x.fillRect(0,H-12,W,12);for(let i=0;i<4;i++){x.fillStyle='#0c0a0c';const X=rnd()*W,Y=H*.5+rnd()*H*.3;x.beginPath();x.moveTo(X,Y);x.lineTo(X+6+rnd()*6,Y+3);x.lineTo(X+3,Y+10);x.fill();}},
seasky(x,W,H,c){const g=x.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,c||'#14181f');g.addColorStop(1,'#3a4450');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<14;i++){x.fillStyle=`rgba(${20+rnd()*30|0},${24+rnd()*30|0},${30+rnd()*30|0},.7)`;x.beginPath();x.ellipse(rnd()*W,rnd()*H*.45,20+rnd()*30,6+rnd()*8,0,0,7);x.fill();}
const hz=Math.round(H*.62);x.fillStyle='#0e1a22';x.fillRect(0,hz,W,H-hz);for(let j=hz+2;j<H;j+=3)for(let X=-rnd()*20;X<W;X+=10+rnd()*18){x.fillStyle=rnd()<.25?'rgba(200,220,230,.6)':'rgba(40,70,90,.8)';x.fillRect(X,j,3+rnd()*6,1);}},
villa(x,W,H,c){c=c||'#d8b888';x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,shade(c,-.1),600);for(let i=0;i<5;i++){x.fillStyle='rgba(90,70,40,.12)';x.beginPath();x.ellipse(rnd()*W,rnd()*H,10+rnd()*20,6+rnd()*14,0,0,7);x.fill();}
x.fillStyle='#8a3e22';x.fillRect(0,0,W,9);for(let X=0;X<W;X+=5){x.fillStyle='#b85a34';x.beginPath();x.arc(X+2.5,9,2.5,0,Math.PI);x.fill();}x.fillStyle=shade(c,-.3);x.fillRect(0,H-8,W,8);}
});
Object.assign(OPEN,{
stormwin(x,e,X,Y,w,h,o){x.fillStyle=o.fc||'#3a3e46';x.fillRect(X-4,Y-4,w+8,h+8);x.fillStyle='#22252a';x.fillRect(X-5,Y+h+2,w+10,3);
if(o.shutters){const sw=Math.round(w*.24),sc=o.sc||'#c8c8b8';[X-sw-7,X+w+7].forEach(sx=>{x.fillStyle=shade(sc,-.35);x.fillRect(sx-1,Y-4,sw+2,h+8);x.fillStyle=sc;x.fillRect(sx,Y-3,sw,h+6);x.fillStyle=shade(sc,-.4);for(let yy=Y;yy<Y+h+2;yy+=3)x.fillRect(sx+2,yy,sw-4,1);x.fillStyle=shade(sc,.2);x.fillRect(sx,Y-3,sw,1);});}
const isL=WSIDE==='L',H=121,cx=X+w/2,cy=Y+h/2,wx=isL?-4.97:cx/PXU-5,wz=isL?Z1-cx/PXU:-4.97,wy=F+(H-cy)/PXU,[cc,c2]=cvs(w,h),tx=T(cc);
plane(w/PXU,h/PXU,new THREE.MeshBasicMaterial({map:tx}),[wx,wy,wz],isL?Math.PI/2:0);
const snow=o.kind==='snow',fog=o.kind==='fog',sky=o.c||(snow?'#2a3448':fog?'#8a9098':'#1a2028'),P=[];for(let i=0;i<(fog?0:snow?50:70);i++)P.push({x:rnd()*w,y:rnd()*h,s:.5+rnd()});
const FT=[],TR=[],HO=[],LV=[];if(o.forest)for(let Lr=0;Lr<3;Lr++)for(let X=-4+Lr*3;X<w+6;X+=5+Lr*2)FT.push([Lr,X,(8+Lr*5)+rnd()*6]);
if(o.tree){const b0=w*.66;for(let i=0;i<130;i++){const yr=.04+rnd()*.62,a=rnd()*6.28,rr=(.25+.75*(1-Math.abs(yr-.33)/.45))*w*.26*Math.sqrt(rnd());TR.push([b0+Math.cos(a)*rr,h*yr+Math.sin(a)*rr*.45,1.2+rnd()*2.2,rnd()*6,rnd()<.3]);}let hx=-rnd()*10;while(hx<w){const hw=14+rnd()*20,hh=4+rnd()*8;HO.push([hx,hw,hh,rnd()<.4]);hx+=hw+2+rnd()*6;}for(let i=0;i<7;i++)LV.push([rnd()*w,rnd()*h,rnd()]);}
const pl=new THREE.PointLight('#c8d8ff',0,8,1.4);pl.position.set(isL?-3.6:wx,wy,isL?wz:-3.6);DEF.add(pl);
let acc=-1,fl=0;ANIM.push(t=>{if(t-acc<.07)return;const dt=acc<0?.07:Math.min(.2,t-acc);acc=t;if(!snow&&!fog&&o.bolt!==false&&Math.random()<.008)fl=1;fl=Math.max(0,fl-dt*4);
const gg=c2.createLinearGradient(0,0,0,h);gg.addColorStop(0,shade(sky,fl*.6));gg.addColorStop(1,shade(sky,.12+fl*.4));c2.fillStyle=gg;c2.fillRect(0,0,w,h);
if(FT.length){FT.forEach(q=>{const by=h*(.5+q[0]*.14),th=q[2];c2.fillStyle=shade(['#3a4650','#26323a','#141c22'][q[0]],fl*.3);for(let k=0;k<4;k++){const ww=(4-k)*(1.6+q[0]*.7);c2.fillRect(Math.round(q[1]-ww/2),Math.round(by-th*(k+1)/4),Math.round(ww),Math.ceil(th/4)+1);}});c2.fillRect(0,Math.round(h*.78),w,h);}
if(HO.length){const hz=Math.round(h*.9);c2.fillStyle=shade('#101218',fl*.3);HO.forEach(q=>{c2.fillRect(Math.round(q[0]),hz-q[2],Math.round(q[1]),h);c2.beginPath();c2.moveTo(q[0]-2,hz-q[2]);c2.lineTo(q[0]+q[1]/2,hz-q[2]-q[1]*.3);c2.lineTo(q[0]+q[1]+2,hz-q[2]);c2.fill();});HO.forEach(q=>{if(q[3]){c2.fillStyle='rgba(255,210,120,.55)';c2.fillRect(Math.round(q[0]+q[1]*.3),hz-q[2]+2,2,2);}});}
if(o.sea){const hz=Math.round(h*.6);c2.fillStyle=shade('#0e1a22',fl*.3);c2.fillRect(0,hz,w,h-hz);for(let j=hz+1;j<h;j+=2){const off=(t*(6+j%3*2))%14;for(let X=off-14;X<w;X+=14){c2.fillStyle=(j*3+Math.round(X))%5?'rgba(40,70,90,.9)':'rgba(200,220,230,.55)';c2.fillRect(Math.round(X+Math.sin(j)*4),j,5,1);}}}
else if(fog){c2.fillStyle='rgba(70,76,84,.45)';for(let X=2;X<w;X+=11){const th=8+((X*13)%9);c2.fillRect(X,Math.round(h*.8)-th,3,th);}c2.fillStyle='rgba(215,220,225,.4)';for(let j=0;j<4;j++){const yy=Math.round(h*(.3+j*.17)),ox=(t*(3+j)*2)%w;c2.fillRect(Math.round(ox)-w,yy,w*.7,3);c2.fillRect(Math.round(ox),yy,w*.7,3);}}
else if(snow){c2.fillStyle='#d8e0ec';c2.fillRect(0,Math.round(h*.78),w,h);c2.fillStyle='#1a2a30';for(let X=2;X<w;X+=9){const th=6+((X*13)%7);c2.fillRect(X,Math.round(h*.78)-th,3,th);}}
if(fl>.3){c2.strokeStyle='#eef0ff';c2.lineWidth=1;c2.beginPath();let px=w*.62,py=0;c2.moveTo(px,py);while(py<h*.55){px+=(Math.random()-.5)*8;py+=3+Math.random()*4;c2.lineTo(px,py);}c2.stroke();}
if(TR.length){const sw=.45+Math.sin(t*1.3)*.35+Math.sin(t*3.1)*.2,b0=w*.66,tc=shade('#0a100e',fl*.25),bend=y=>Math.pow(1-y/h,2)*sw*w*.13;c2.strokeStyle=tc;c2.fillStyle=tc;c2.lineWidth=4;c2.beginPath();c2.moveTo(b0+2,h);c2.quadraticCurveTo(b0+bend(h*.5)*.5,h*.5,b0+bend(h*.1),h*.1);c2.stroke();c2.lineWidth=1.5;
[[.62,-.22],[.5,.2],[.38,-.18],[.28,.16],[.2,-.1]].forEach(q=>{const y=h*q[0];c2.beginPath();c2.moveTo(b0+bend(y)*.8,y);c2.lineTo(b0+q[1]*w+bend(y-h*.1),y-h*.1);c2.stroke();});c2.lineWidth=1;
TR.forEach(q=>{const dx=bend(q[1])+Math.sin(t*7+q[3])*1.3*sw;c2.fillStyle=q[4]?shade('#2a3a30',fl*.3):tc;c2.beginPath();c2.ellipse(q[0]+dx,q[1],q[2]*1.5,q[2],sw*.4,0,7);c2.fill();});c2.fillStyle=tc;LV.forEach(q=>{q[0]+=dt*(40+q[2]*50)*(.4+sw);q[1]+=Math.sin(t*3+q[2]*9)*.6;if(q[0]>w){q[0]=-3;q[1]=Math.random()*h*.8;}c2.fillRect(Math.round(q[0]),Math.round(q[1]),2,1);});}
P.forEach(q=>{if(snow){q.x+=dt*(28+q.s*20);q.y+=dt*(6+q.s*8);c2.fillStyle='rgba(240,245,255,.9)';c2.fillRect(Math.round(q.x%w),Math.round(q.y%h),1,1);}else{q.y+=dt*(90+q.s*40);q.x+=dt*12;c2.fillStyle='rgba(170,190,215,.55)';c2.fillRect(Math.round(q.x%w),Math.round(q.y%h),1,3);}});
c2.fillStyle='rgba(180,200,220,.15)';for(let i=3;i<w;i+=11)c2.fillRect(i,0,1,h);c2.fillStyle=o.fc||'#3a3e46';c2.fillRect(Math.round(w/2)-1,0,2,h);tx.needsUpdate=true;pl.intensity=fl*2.5;});},
archwin(x,e,X,Y,w,h,o){const col=o.c||'#ffc870',lit=o.lit!==false;x.fillStyle='#5a4a3a';x.beginPath();x.moveTo(X-2,Y+h+2);x.lineTo(X-2,Y+w/2);x.arc(X+w/2,Y+w/2,w/2+2,Math.PI,0);x.lineTo(X+w+2,Y+h+2);x.fill();
[x,e].forEach((q,i)=>{q.fillStyle=i?(lit?'#ffffff':'#000'):(lit?col:'#1a1a24');q.beginPath();q.moveTo(X,Y+h);q.lineTo(X,Y+w/2);q.arc(X+w/2,Y+w/2,w/2,Math.PI,0);q.lineTo(X+w,Y+h);q.fill();q.fillStyle=i?'#000':'#4a3a2a';q.fillRect(X+w/2-1,Y,2,h);q.fillRect(X,Y+Math.round(h*.55),w,2);});
const sc=o.sc||'#3a5a3a',sw=Math.round(w*.45);[X-sw-3,X+w+3].forEach(sx=>{x.fillStyle=sc;x.fillRect(sx,Y+Math.round(w*.2),sw,h-Math.round(w*.2));x.fillStyle=shade(sc,-.3);for(let y=Y+Math.round(w*.2)+2;y<Y+h-1;y+=3)x.fillRect(sx+1,y,sw-2,1);});}
});
Object.assign(DECO,{
hazard(x,X,Y,w,h,o){const s=Math.min(w,h),cx=X+w/2,my=Y+s*.58;x.fillStyle=o.c||'#e8c020';x.beginPath();x.moveTo(cx,Y);x.lineTo(cx+s/2,Y+s*.88);x.lineTo(cx-s/2,Y+s*.88);x.closePath();x.fill();x.strokeStyle='#1a1a1a';x.lineWidth=1;x.stroke();x.fillStyle='#1a1a1a';const k=o.sym||'volt';
if(k==='volt'){x.beginPath();x.moveTo(cx+2,my-s*.3);x.lineTo(cx-s*.13,my+1);x.lineTo(cx,my);x.lineTo(cx-2,my+s*.24);x.lineTo(cx+s*.13,my-2);x.lineTo(cx,my-1);x.fill();}
else if(k==='skull'){x.beginPath();x.arc(cx,my-2,s*.14,0,7);x.fill();x.fillRect(cx-s*.08,my,s*.16,s*.12);x.fillStyle=o.c||'#e8c020';x.fillRect(cx-s*.08,my-3,2,2);x.fillRect(cx+s*.03,my-3,2,2);}
else{x.fillRect(cx-1,my-s*.28,3,s*.14);x.beginPath();x.moveTo(cx-2,my-s*.14);x.lineTo(cx+3,my-s*.14);x.lineTo(cx+s*.17,my+s*.2);x.lineTo(cx-s*.16,my+s*.2);x.fill();}
if(o.txt){x.fillStyle=o.tc||'#1a1a1a';x.font='bold '+Math.max(5,Math.round((h-s*.88)*.9))+'px sans-serif';x.textAlign='center';x.textBaseline='top';x.fillText(o.txt,cx,Y+s*.9);}}
});
// ===== v0.9 地鐵月台、游泳池、植物聖殿、南亞飯店積木 =====
// 垂掛的藤蔓（牆面畫布用）
function ivyPx(x,X,Y,w,h,n){const G=['#2e5a2a','#3e7a34','#5a9a40','#264a22'];for(let i=0;i<n;i++){let px=X+rnd()*w,py=Y;const L=h*(.3+rnd()*.7);for(let k=0;k<L;k+=2){px+=(rnd()-.5)*1.6;x.fillStyle=G[Math.floor(rnd()*4)];x.fillRect(Math.round(px),Math.round(py+k),2,2);if(rnd()<.35)x.fillRect(Math.round(px+(rnd()<.5?-2:2)),Math.round(py+k),2,1);}}}
Object.assign(FLOOR,{
paving(x,W,c){c=c||'#7a7a78';x.fillStyle=shade(c,-.4);x.fillRect(0,0,W,W);const u=20;for(let j=0;j<W;j+=u){const off=(j/u%2)*u/2;for(let i=-u;i<W;i+=u){x.fillStyle=shade(c,(rnd()-.5)*.22);x.fillRect(i+off+1,j+1,u-1,u-1);}}specks(x,W,W,'rgba(0,0,0,.18)',500);},
mosaic(x,W,c){c=c||'#c8b89a';x.fillStyle=shade(c,-.35);x.fillRect(0,0,W,W);for(let j=0;j<W;j+=8)for(let i=0;i<W;i+=8){x.fillStyle=shade(c,(rnd()-.5)*.07);x.fillRect(i+1,j+1,7,7);}
const key=(X,Y,L,vt)=>{for(let k=0;k<L;k+=12){const px=vt?X:X+k,py=vt?Y+k:Y;x.fillStyle='#4a2e22';x.fillRect(px,py,12,12);x.fillStyle='#e8dcc0';if(vt){x.fillRect(px+2,py+2,2,8);x.fillRect(px+2,py+2,8,2);x.fillRect(px+8,py+2,2,6);x.fillRect(px+5,py+6,5,2);}else{x.fillRect(px+2,py+8,8,2);x.fillRect(px+2,py+2,2,8);x.fillRect(px+2,py+2,6,2);x.fillRect(px+6,py+2,2,5);}}};
key(0,0,W,0);key(0,W-12,W,0);key(0,0,W,1);key(W-12,0,W,1);
const med=(cx,cy,r)=>{for(let yy=-r;yy<=r;yy+=3)for(let xx=-r;xx<=r;xx+=3){const d=Math.hypot(xx,yy);if(d>r)continue;const rg=Math.floor(d/(r/5));x.fillStyle=d>r-4?'#3a2a20':d>r-8?'#c9a54a':['#e8dcc0','#b8562e','#d89a48','#4a6a8a','#e8dcc0'][rg%5];x.fillRect(cx+xx,cy+yy,2,2);}};
med(W*.5,W*.45,56);med(W*.2,W*.5,34);med(W*.8,W*.5,34);},
zellige(x,W,c){c=c||'#f2f0ea';x.fillStyle='#c8c8c0';x.fillRect(0,0,W,W);const u=32;for(let j=0;j<W;j+=u)for(let i=0;i<W;i+=u){x.fillStyle=shade(c,(rnd()-.5)*.05);x.fillRect(i+1,j+1,u-1,u-1);}
for(let j=0;j<=W;j+=u)for(let i=0;i<=W;i+=u){x.fillStyle=(i/u+j/u)%2?'#2a6a4a':'#1a1a1a';x.save();x.translate(i,j);x.rotate(Math.PI/4);x.fillRect(-4,-4,8,8);x.fillStyle='#f4f2ec';x.fillRect(-1,-1,2,2);x.restore();}}
});
Object.assign(WALL,{
subway(x,W,H,c){WALL.brick(x,W,H,c||'#7a4030');x.fillStyle='#c8c4bc';x.fillRect(0,0,W,8);x.fillStyle='#8a8680';x.fillRect(0,8,W,2);
for(let i=0;i<3;i++){const aw=38,X=18+i*62,top=26,cx=X+aw/2;x.save();x.beginPath();x.moveTo(X,H);x.lineTo(X,top+aw/2);x.arc(cx,top+aw/2,aw/2,Math.PI,0);x.lineTo(X+aw,H);x.closePath();x.clip();const g=x.createLinearGradient(X,0,X+aw,0);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.25,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(X,0,aw,H);x.restore();
x.strokeStyle=shade(c||'#7a4030',.25);x.lineWidth=2;x.beginPath();x.moveTo(X-1,H);x.lineTo(X-1,top+aw/2);x.arc(cx,top+aw/2,aw/2+1,Math.PI,0);x.lineTo(X+aw+1,H);x.stroke();}
ivyPx(x,0,10,W,H*.55,34);},
cliff(x,W,H,c){c=c||'#6a6458';x.fillStyle=shade(c,-.45);x.fillRect(0,0,W,H);for(let i=0;i<90;i++){const r=6+rnd()*16,X=rnd()*W,Y=rnd()*H;x.fillStyle=shade(c,(rnd()-.5)*.3);x.beginPath();x.ellipse(X,Y,r,r*.7,rnd()*3,0,7);x.fill();x.fillStyle='rgba(255,255,240,.1)';x.beginPath();x.ellipse(X-r*.3,Y-r*.25,r*.5,r*.3,0,0,7);x.fill();}
for(let i=0;i<26;i++){x.fillStyle=rnd()<.5?'rgba(80,120,50,.55)':'rgba(60,100,40,.5)';x.beginPath();x.ellipse(rnd()*W,rnd()*H*.8,4+rnd()*12,2+rnd()*6,0,0,7);x.fill();}ivyPx(x,0,0,W,H*.85,40);},
riad(x,W,H,c){c=c||'#eeeae4';x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,'rgba(0,0,0,.05)',300);const bh=20;for(let Y=H-bh;Y<H;Y+=4)for(let X=0;X<W;X+=4){x.fillStyle=((X+Y)/4)%2?'#2a7a5a':'#f4f2ec';x.fillRect(X,Y,4,4);}x.fillStyle='#1a3a2a';x.fillRect(0,H-bh-2,W,2);
const fy=Math.round(H*.47);x.fillStyle=shade(c,-.1);x.fillRect(0,fy,W,6);x.fillStyle=shade(c,-.22);for(let X=0;X<W;X+=6){x.fillRect(X+1,fy+1,2,2);x.fillRect(X+3,fy+3,2,2);}x.fillStyle=shade(c,-.15);x.fillRect(0,0,W,4);}
});
Object.assign(OPEN,{
drape(x,e,X,Y,w,h,o){x.fillStyle='#0c1014';x.fillRect(X-2,Y-2,w+4,h+2);const c=o.c||'#4a5058';x.fillStyle='#8a8e96';x.fillRect(X-3,Y,w+6,2);for(let i=0;i<w;i+=4){const k=Math.sin(i/4*1.9);x.fillStyle=shade(c,k*.22);x.fillRect(X+i,Y+2,2,h-2);x.fillStyle=shade(c,-.35+k*.1);x.fillRect(X+i+2,Y+2,2,h-2);}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X+Math.round(w*.46),Y+2,Math.round(w*.08),h-2);},
moorarch(x,e,X,Y,w,h,o){const cx=X+w/2,r=w/2,cy=Y+r,lit=o.lit!==false,col=o.c||'#c87a4a',sx=r*.89;
const P=(q,g)=>{q.beginPath();q.moveTo(cx-sx-g,Y+h);q.lineTo(cx-sx-g,cy+r*.45);q.arc(cx,cy,r+g,Math.PI*.85,Math.PI*2.15);q.lineTo(cx+sx+g,Y+h);q.closePath();};
x.fillStyle=shade(o.fc||'#f6f4ee',-.28);P(x,5);x.fill();x.fillStyle=o.fc||'#f6f4ee';P(x,4);x.fill();x.fillStyle=shade(o.fc||'#f6f4ee',-.12);P(x,2);x.fill();
const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,shade(col,-.55));g.addColorStop(1,lit?col:shade(col,-.4));x.fillStyle=g;P(x,0);x.fill();if(lit){e.fillStyle='#5a5a5a';P(e,0);e.fill();}
x.fillStyle=shade(o.fc||'#f6f4ee',-.12);for(let a=Math.PI*.9;a<Math.PI*2.12;a+=Math.PI/7){x.beginPath();x.arc(cx+Math.cos(a)*(r-1),cy+Math.sin(a)*(r-1),2.5,0,7);x.fill();}
if(lit){x.fillStyle='#ffd890';x.fillRect(cx-2,cy-2,4,5);e.fillStyle='#fff';e.fillRect(cx-2,cy-2,4,5);x.fillStyle='#5a3a1a';x.fillRect(cx,Y+2,1,cy-Y-2);}
if(o.rail){const ry=Y+h-Math.round(h*.32);[x,e].forEach((q,i)=>{q.fillStyle=i?'#000':'#f4f2ec';q.fillRect(cx-sx,ry,sx*2,2);q.fillRect(cx-sx,Y+h-2,sx*2,2);for(let k=cx-sx;k<cx+sx;k+=6){q.fillRect(k,ry,1,Y+h-ry);q.beginPath();q.arc(k+3,(ry+Y+h)/2,2.2,0,7);q.fill();}});}},
mashrabiya(x,e,X,Y,w,h,o){const c=o.c||'#6a3a2a',rh=Math.round(h*.16);x.fillStyle='#1a1010';x.fillRect(X+2,Y+rh,w-4,h-rh);
for(let i=0;i<w+6;i+=3){x.fillStyle=i%6?'#7a8a84':'#5a6a66';x.fillRect(X-3+i,Y,3,rh);}x.fillStyle='#3a4a46';x.fillRect(X-3,Y+rh-1,w+6,2);
const pw=Math.round((w-4)/4);for(let k=0;k<4;k++){const px=X+2+k*pw;x.fillStyle=c;x.fillRect(px,Y+rh,pw-1,h-rh);x.fillStyle='#140c0a';x.fillRect(px+2,Y+rh+3,pw-5,Math.round((h-rh)*.48));x.fillStyle=shade(c,.15);for(let yy=Y+rh+4;yy<Y+rh+3+(h-rh)*.48;yy+=3)for(let xx=px+3;xx<px+pw-3;xx+=3)x.fillRect(xx+((yy/3)%2?1:0),yy,1,1);x.fillStyle=shade(c,-.25);x.fillRect(px+2,Y+rh+Math.round((h-rh)*.58),pw-5,Math.round((h-rh)*.32));}
x.fillStyle=shade(c,-.4);x.fillRect(X,Y+h-2,w,2);}
});
// ===== v1.0 夜行列車、咖啡廳、頂樓房、溫泉浴場積木 =====
// 冒出的熱氣（茶杯、咖啡機用）：p 是熱氣起點
function steamAt(p,n){const st=(function(){const[c,x]=cvs(4,4);x.fillStyle='#fff';x.fillRect(1,0,2,4);x.fillRect(0,1,4,2);return T(c);})();const g=new THREE.Group();g.position.set(p[0],p[1]-.4,p[2]);DEF.add(g);for(let i=0;i<(n||6);i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false,opacity:0}));room.add(sp);steam.push({sp,t:i/(n||6),ox:rnd()*.2-.1,g});}}
// 柔邊的霧團貼圖（溫泉熱氣、霧用）
let PUFF=null;function puffTex(){if(PUFF)return PUFF;const[c,x]=cvs(32,32),g=x.createRadialGradient(16,16,1,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);PUFF=T(c);return PUFF;}
Object.assign(OD,{trainwin:[1.8,1.5,2.2],compdoor:[1.5,3.4,0],dormer:[1.8,2,2.6]});
Object.assign(FLOOR,{
runner(x,W,c){const fo=RM.floor||{},wc=fo.wc||'#6a4428',u=W/20;x.fillStyle=shade(wc,-.4);x.fillRect(0,0,W,W);for(let j=0;j<20;j++){let X=-rnd()*40;while(X<W){const L=40+rnd()*70;x.fillStyle=shade(wc,(rnd()-.5)*.18);x.fillRect(X,j*u,L-1,u-1);X+=L;}}x.fillStyle=shade(wc,-.35);for(let j=0;j<20;j++)x.fillRect(0,j*u+u-1,W,1);
c=c||'#7a1e2a';const rw=Math.round((fo.rw||3)*32),p0=Math.round(((fo.at||0)+5)*32-rw/2);x.save();let Y0=p0;if(fo.dir==='z'){x.translate(W,0);x.rotate(Math.PI/2);Y0=W-p0-rw;}
x.fillStyle=shade(c,-.4);x.fillRect(0,Y0,W,rw);x.fillStyle=c;x.fillRect(0,Y0+3,W,rw-6);x.fillStyle='#c9a54a';x.fillRect(0,Y0+6,W,2);x.fillRect(0,Y0+rw-8,W,2);
const m=Y0+rw/2,hs=Math.max(6,rw/2-14);for(let X=16;X<W;X+=32){x.fillStyle=shade(c,.3);x.beginPath();x.moveTo(X,m-hs);x.lineTo(X+hs*.8,m);x.lineTo(X,m+hs);x.lineTo(X-hs*.8,m);x.fill();x.fillStyle=shade(c,-.2);x.fillRect(X-2,m-2,4,4);x.fillStyle='#c9a54a';x.fillRect(X+15,m-1,2,2);}
x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<8;i++)x.fillRect(rnd()*W,Y0+4+rnd()*(rw-8),4+rnd()*10,1);x.restore();}
});
Object.assign(WALL,{
traincar(x,W,H,c,e){c=c||'#7a4a2a';x.fillStyle='#e4d8bc';x.fillRect(0,0,W,H);specks(x,W,H,'rgba(120,90,50,.08)',300);const wy=Math.round(H-2.3*PXU);
for(let X=0;X<W;X+=4){x.fillStyle=shade(c,(rnd()-.5)*.1);x.fillRect(X,wy,4,H-wy);}x.strokeStyle=shade(c,.25);x.lineWidth=1;for(let X=4;X<W;X+=33)x.strokeRect(X+.5,wy+6.5,26,H-wy-20);
x.fillStyle=shade(c,-.45);x.fillRect(0,H-9,W,9);x.fillStyle='#c9a54a';x.fillRect(0,wy-3,W,2);x.fillStyle='#8a6a2a';x.fillRect(0,wy-1,W,1);
const g=x.createLinearGradient(0,0,0,24);g.addColorStop(0,'rgba(60,40,20,.6)');g.addColorStop(1,'rgba(60,40,20,0)');x.fillStyle=g;x.fillRect(0,0,W,24);x.fillStyle=shade(c,-.15);x.fillRect(0,22,W,3);
for(let X=25;X<W;X+=50){x.fillStyle='#c9a54a';x.fillRect(X-3,28,6,2);x.fillStyle='#ffe6b0';x.fillRect(X-2,30,4,3);e.fillStyle='#fff';e.fillRect(X-2,30,4,3);}},
attic(x,W,H,c,e){c=c||'#b08458';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},yk=Math.round(H-(cf.knee||1.8)*PXU),dk=shade(c,-.45);
const planks=(y0,y1,k)=>{for(let Y=y0;Y<y1;Y+=8){let X=-Math.floor(rnd()*60);while(X<W){const L=50+Math.floor(rnd()*80);x.fillStyle=shade(c,(rnd()-.5)*.12+k);x.fillRect(X,Y,L,7);x.fillStyle=shade(c,-.3+k);x.fillRect(X+L-1,Y,1,7);X+=L;}x.fillStyle=shade(c,-.35+k);x.fillRect(0,Y+7,W,1);}};
if(cf.gable){planks(0,H,-.5);
x.save();x.beginPath();x.moveTo(0,H);x.lineTo(0,yk);x.lineTo(W/2,3);x.lineTo(W,yk);x.lineTo(W,H);x.closePath();x.clip();planks(0,H,0);x.restore();
x.strokeStyle=dk;x.lineWidth=5;x.beginPath();x.moveTo(-2,yk+2);x.lineTo(W/2,1);x.lineTo(W+2,yk+2);x.stroke();x.lineWidth=4;const cy=Math.round(H*.36),cw=(yk-cy)/(yk-3)*W/2;x.beginPath();x.moveTo(W/2-cw,cy);x.lineTo(W/2+cw,cy);x.stroke();x.fillStyle=shade(c,.12);x.fillRect(W/2-cw,cy-3,cw*2,1);}
else{planks(yk,H,0);const g=x.createLinearGradient(0,0,0,yk);g.addColorStop(0,shade(c,-.5));g.addColorStop(1,shade(c,-.05));x.fillStyle=g;x.fillRect(0,0,W,yk);for(let Y=0;Y<yk;Y+=8){x.fillStyle=g;x.fillRect(0,Y,W,7);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,Y+7,W,1);}
for(let X=12;X<W;X+=40){x.fillStyle=dk;x.fillRect(X,0,7,yk);x.fillStyle=shade(c,-.25);x.fillRect(X,0,2,yk);}x.fillStyle=dk;x.fillRect(0,yk-4,W,6);x.fillStyle=shade(c,.1);x.fillRect(0,yk-4,W,1);}
x.fillStyle=shade(c,-.5);x.fillRect(0,H-6,W,6);},
bamboo(x,W,H,c){c=c||'#a89a5a';const sy=Math.round(H*.34),g=x.createLinearGradient(0,0,0,sy);g.addColorStop(0,'#2a3048');g.addColorStop(1,'#8a7a8a');x.fillStyle=g;x.fillRect(0,0,W,sy);x.fillStyle='#f0e8d8';for(let i=0;i<14;i++)x.fillRect(rnd()*W,rnd()*sy*.6,1,1);
x.fillStyle='#1e2a24';for(let i=0;i<9;i++){const X=rnd()*W,h=14+rnd()*16;for(let k=0;k<3;k++){const w=(3-k)*6+rnd()*4;x.beginPath();x.ellipse(X,sy-h*(k+.6)/3,w,4,0,0,7);x.fill();}x.fillRect(X-1,sy-h*.4,2,h*.4);}
for(let i=0;i<4;i++){x.fillStyle=['#8a2a20','#a8401e'][i%2];const X=rnd()*W;for(let k=0;k<6;k++){x.beginPath();x.arc(X+(rnd()-.5)*14,sy-6-rnd()*10,3+rnd()*3,0,7);x.fill();}}
for(let X=0;X<W;X+=5){const k=(rnd()-.5)*.16;x.fillStyle=shade(c,k);x.fillRect(X,sy-4,4,H-sy+4);x.fillStyle=shade(c,k+.18);x.fillRect(X,sy-4,1,H-sy+4);x.fillStyle=shade(c,-.35);x.fillRect(X+4,sy-4,1,H-sy+4);const off=Math.floor(rnd()*10);for(let Y=sy+off;Y<H;Y+=18+Math.floor(rnd()*4))x.fillRect(X,Y,4,1);}
x.fillStyle=shade(c,-.25);x.fillRect(0,sy-6,W,4);[.4,.75].forEach(f=>{const Y=Math.round(sy+(H-sy)*f);x.fillStyle=shade(c,-.3);x.fillRect(0,Y,W,3);x.fillStyle='#1a1410';for(let X=10;X<W;X+=25){x.fillRect(X,Y-1,3,5);x.fillRect(X+3,Y+3,1,3);}});x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,H-6,W,6);}
});
Object.assign(OPEN,{
trainwin(x,e,X,Y,w,h,o){const fc=o.fc||'#4a2e1a';x.fillStyle=fc;x.fillRect(X-4,Y-4,w+8,h+8);x.fillStyle='#c9a54a';x.fillRect(X-2,Y-2,w+4,1);x.fillRect(X-2,Y+h+1,w+4,1);x.fillStyle=shade(fc,-.3);x.fillRect(X-6,Y+h+3,w+12,3);
const isL=WSIDE==='L',H=121,cx=X+w/2,cy=Y+h/2,wx=isL?-4.97:cx/PXU-5,wz=isL?Z1-cx/PXU:-4.97,wy=F+(H-cy)/PXU,[cc,c2]=cvs(w,h),tx=T(cc);plane(w/PXU,h/PXU,new THREE.MeshBasicMaterial({map:tx}),[wx,wy,wz],isL?Math.PI/2:0);
const k=o.kind||'night',day=k==='day',fog=k==='fog',SK={night:['#0a1020','#24304a'],day:['#7aaee0','#d8e8f0'],fog:['#7a8088','#a8adb2'],rain:['#141a24','#2e3644'],snow:['#1e2638','#4a5670']}[k]||['#0a1020','#24304a'];
const spd=o.stop?0:(o.speed||1),hz=Math.round(h*.68),hill=[],house=[],P=[];for(let i=0;i<6;i++)hill.push([rnd()*6,.03+rnd()*.05,2+rnd()*5]);for(let i=0;i<5;i++)house.push(rnd()*200);for(let i=0;i<(k==='rain'||k==='snow'?40:0);i++)P.push({x:rnd()*w,y:rnd()*h,s:.5+rnd()});
const pl=new THREE.PointLight('#ffd890',0,7,1.4);pl.position.set(isL?-3.8:wx,wy,isL?wz:-3.8);DEF.add(pl);let acc=-1,fl=0,off=rnd()*500;
ANIM.push(t=>{if(t-acc<.07)return;const dt=acc<0?.07:Math.min(.2,t-acc);acc=t;off+=dt*spd;if(spd&&Math.random()<.006*spd)fl=1;fl=Math.max(0,fl-dt*1.6);
const gg=c2.createLinearGradient(0,0,0,h);gg.addColorStop(0,SK[0]);gg.addColorStop(1,SK[1]);c2.fillStyle=gg;c2.fillRect(0,0,w,h);
if(k==='night'){c2.fillStyle='#e8e0c8';c2.fillRect(Math.round(w*.75),4,3,3);c2.fillStyle='#c8d0f0';for(let i=0;i<8;i++)c2.fillRect((i*37+5)%w,(i*13)%Math.max(1,hz-12)+2,1,1);}
c2.fillStyle=day?'#6a8aa0':fog?'rgba(110,116,124,.5)':'#141c2c';for(let i=0;i<w;i++){let y=hz-6;hill.forEach(q=>y-=Math.sin((i+off*6)*q[1]+q[0])*q[2]*.5);c2.fillRect(i,Math.round(y),1,h);}
if(!day&&!fog){c2.fillStyle='#ffd070';house.forEach(q=>{const px=Math.round((q-off*14)%(w+40)+(w+40))%(w+40)-20;c2.fillRect(px,hz-2,2,1);});}
c2.fillStyle=day?'#4a7a3a':fog?'#8a8e94':'#0a0e14';c2.fillRect(0,hz,w,h-hz);if(day){c2.fillStyle='#5a8a44';for(let X=0;X<w;X+=6)c2.fillRect((X-off*40%6+6)%w,hz+3,3,1);}
const pc=day?'#3a2e24':fog?'rgba(60,64,70,.55)':'#05070a',ps=60;for(let n=-1;n<=Math.ceil(w/ps);n++){const px=Math.round(n*ps-(off*55)%ps);c2.fillStyle=pc;c2.fillRect(px,4,2,h);c2.fillRect(px-4,7,10,1);}
c2.strokeStyle=pc;c2.lineWidth=1;c2.beginPath();for(let X=0;X<=w;X+=2){const s=((X+off*55)%ps)/ps;c2.lineTo(X,8+Math.sin(s*Math.PI)*5);}c2.stroke();
if(fog){c2.fillStyle='rgba(200,205,210,.35)';c2.fillRect(0,0,w,h);}
P.forEach(q=>{if(k==='snow'){q.x-=dt*(40+q.s*30)*(spd||.2);q.y+=dt*(8+q.s*6);c2.fillStyle='rgba(240,245,255,.9)';c2.fillRect(Math.round((q.x%w+w)%w),Math.round(q.y%h),1,1);}else{q.y+=dt*(40+q.s*30);q.x-=dt*30*spd;c2.fillStyle='rgba(170,190,215,.6)';const px=Math.round((q.x%w+w)%w),py=Math.round(q.y%h);c2.fillRect(px,py,1,2);c2.fillRect(px+1,py+2,1,1);}});
if(fl>0){c2.fillStyle=`rgba(255,220,150,${fl*.45})`;c2.fillRect(0,0,w,h);}
if(o.blind){const bh=Math.round(h*Math.min(1,o.blind===true?.35:o.blind));c2.fillStyle=o.bc||'#c8b890';c2.fillRect(0,0,w,bh);c2.fillStyle=shade(o.bc||'#c8b890',-.2);for(let y=3;y<bh;y+=3)c2.fillRect(0,y,w,1);c2.fillStyle='#8a6a2a';c2.fillRect(Math.round(w/2)-2,bh-2,4,2);}
c2.fillStyle='rgba(255,255,255,.08)';c2.fillRect(2,2,Math.round(w*.3),1);tx.needsUpdate=true;pl.intensity=fl*1.4;});},
compdoor(x,e,X,Y,w,h,o){const c=o.c||'#7a4a2a';x.fillStyle='#2a1a10';x.fillRect(X-3,Y-3,w+6,h+3);const op=o.open?Math.round(w*.45):0;if(op){x.fillStyle='#08060a';x.fillRect(X,Y,op,h);}
const dx=X+op,dw=w-op;x.fillStyle=c;x.fillRect(dx,Y,dw,h);x.fillStyle=shade(c,-.2);x.fillRect(dx+3,Y+Math.round(h*.52),dw-6,Math.round(h*.4));x.strokeStyle=shade(c,.2);x.lineWidth=1;x.strokeRect(dx+4.5,Y+Math.round(h*.55)+.5,dw-9,Math.round(h*.34));
const gx=dx+4,gy=Y+6,gw=dw-8,gh=Math.round(h*.4);x.fillStyle='#e8dcb8';x.fillRect(gx,gy,gw,gh);e.fillStyle='#bbb';e.fillRect(gx,gy,gw,gh);x.fillStyle='rgba(160,140,100,.45)';for(let i=0;i<gw;i+=4)for(let j=(i/4%2)*2;j<gh;j+=4)x.fillRect(gx+i,gy+j,1,1);x.fillStyle='#c9a54a';x.strokeStyle='#c9a54a';x.strokeRect(gx-.5,gy-.5,gw+1,gh+1);
x.fillRect(dx+dw-5,Y+Math.round(h*.45),2,Math.round(h*.14));if(o.txt!==''){const t=o.txt||'7';x.fillStyle='#c9a54a';x.fillRect(X+w/2-6,Y-11,12,7);x.fillStyle='#2a1a10';x.font='bold 6px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,X+w/2,Y-7);}},
dormer(x,e,X,Y,w,h,o){const fc=o.fc||'#5a3a22',col=o.c||'#9ab8d8',ty=Math.round(w*.38);const P=(q,g)=>{q.beginPath();q.moveTo(X-g,Y+h+g);q.lineTo(X-g,Y+ty);q.lineTo(X+w/2,Y-g);q.lineTo(X+w+g,Y+ty);q.lineTo(X+w+g,Y+h+g);q.closePath();};
x.fillStyle=fc;P(x,4);x.fill();x.fillStyle=col;P(x,0);x.fill();e.fillStyle='#fff';P(e,0);e.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X+3,Y+ty,2,h*.4);
x.fillStyle=fc;e.fillStyle='#000';[x,e].forEach(q=>{q.fillStyle=q===x?fc:'#000';q.fillRect(X+w/2-1,Y,2,h);q.fillRect(X,Y+Math.round(h*.55),w,2);});x.fillStyle=shade(fc,.2);x.fillRect(X-6,Y+h+3,w+12,3);}
});
Object.assign(DECO,{
chalkboard(x,X,Y,w,h,o){x.fillStyle=o.fc||'#6a4428';x.fillRect(X,Y,w,h);x.fillStyle=o.bg||'#22302a';x.fillRect(X+2,Y+2,w-4,h-4);x.fillStyle='rgba(230,230,220,.12)';for(let i=0;i<6;i++)x.fillRect(X+3+rnd()*(w-10),Y+3+rnd()*(h-8),4+rnd()*6,1);
const L=(o.txt||'本日咖啡\n手沖  80\n拿鐵  90\n蛋糕  60').split('\n'),fs=Math.max(5,Math.round(Math.min((h-6)/L.length*.8,(w-6)/Math.max(...L.map(s=>s.length))*1.05)));x.font=fs+'px "DotGothic16",sans-serif';x.textBaseline='middle';
L.forEach((s,i)=>{x.fillStyle=i?(o.c||'#ece8dc'):(o.tc||'#f0c870');x.textAlign=i?'left':'center';x.fillText(s,i?X+4:X+w/2,Y+3+(h-6)*(i+.5)/L.length);});},
rack(x,X,Y,w,h,o){x.fillStyle='#8a6a2a';for(let X2=X+2;X2<X+w;X2+=Math.max(10,w/4))x.fillRect(X2,Y,2,h);x.strokeStyle='rgba(60,50,40,.6)';x.lineWidth=1;for(let i=-h;i<w;i+=4){x.beginPath();x.moveTo(X+Math.max(0,i),Y+Math.max(0,-i)+2);x.lineTo(X+Math.min(w,i+h),Y+Math.min(h,w-i)-1);x.stroke();}
x.fillStyle='#c9a54a';x.fillRect(X,Y,w,2);x.fillRect(X,Y+h-2,w,2);if(o.bag!==false){const bw=Math.round(w*.34);x.fillStyle=o.c||'#6a3a22';x.fillRect(X+Math.round(w*.12),Y-9,bw,9);x.fillStyle=shade(o.c||'#6a3a22',-.3);x.fillRect(X+Math.round(w*.12)+4,Y-9,2,9);x.fillRect(X+Math.round(w*.12)+bw-6,Y-9,2,9);x.fillStyle='#c9a54a';x.fillRect(X+Math.round(w*.12)+bw/2-2,Y-11,4,2);}}
});
// 露天頂樓：茂密的垂藤（牆面畫布用）
function ivyThick(x,X,Y,w,h,n){const G=['#2e5220','#3e6a24','#5a8a2e','#7aaa3a','#9ac84a'];for(let i=0;i<n;i++){let px=X+rnd()*w;const L=h*(.35+rnd()*.65);for(let k=0;k<L;k+=2){px+=(rnd()-.5)*2.2;for(let j=0;j<3;j++){x.fillStyle=G[Math.floor(rnd()*5)];x.fillRect(Math.round(px+(rnd()-.5)*6),Math.round(Y+k+(rnd()-.5)*2),2,2);}}}}
Object.assign(FLOOR,{
decking(x,W,c){c=c||'#b8875a';x.fillStyle=shade(c,-.28);x.fillRect(0,0,W,W);const u=16;for(let Y=0;Y<W;Y+=u){let X=-Math.floor(rnd()*80);while(X<W){const L=60+Math.floor(rnd()*100);x.fillStyle=shade(c,(rnd()-.5)*.14);x.fillRect(X,Y,L-1,u-1);x.fillStyle=shade(c,.08);x.fillRect(X,Y,L-1,1);for(let k=0;k<2;k++){x.fillStyle=shade(c,-.07);x.fillRect(X+4+Math.floor(rnd()*(L-20)),Y+4+Math.floor(rnd()*(u-8)),14,1);}X+=L;}}}
});
Object.assign(WALL,{
lattice(x,W,H,c){c=c||'#c8925a';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},bg=cf.bg||'#1c2650',g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,shade(bg,-.35));g.addColorStop(1,shade(bg,.15));x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(230,230,255,.7)';for(let i=0;i<W/6;i++)x.fillRect(Math.floor(rnd()*W),Math.floor(rnd()*H*.8),1,1);
const sp=cf.gap||16;[[1,shade(c,-.25)],[-1,c]].forEach(([s,col])=>{[[4,shade(col,-.4)],[3,col]].forEach(([lw,cc])=>{x.strokeStyle=cc;x.lineWidth=lw;for(let k=-H;k<W+H;k+=sp){x.beginPath();x.moveTo(k,0);x.lineTo(k+s*H,H);x.stroke();}});});
x.fillStyle=shade(c,-.2);x.fillRect(0,0,W,6);x.fillStyle=shade(c,.15);x.fillRect(0,0,W,2);x.fillStyle=shade(c,-.25);x.fillRect(0,H-10,W,10);x.fillStyle=shade(c,.1);x.fillRect(0,H-10,W,2);}
});
Object.assign(DECO,{
ivy(x,X,Y,w,h,o){(o.thick?ivyThick:ivyPx)(x,X,Y,w,h,o.n||Math.max(4,Math.round(w/(o.thick?3.5:2.5))));}
});
// ===== v1.1 破舊公寓樓梯間、夜間洗衣店、塗鴉公廁積木 =====
// 塗鴉：一個一個的噴漆字（牆飾 graffiti 和廁所隔間的門都會用到）
function tagPaint(x,X,Y,w,h,n,cols){cols=cols||['#e8c020','#3a9ae0','#e04a9a','#1e1e22','#e8602a','#9a4ae0','#3ab060','#e83a3a'];const AB='AEKMNORSWXZ0',FN=['italic bold','bold','italic 900'];
for(let i=0;i<n;i++){const th=Math.max(6,Math.min(16,h*(.25+rnd()*.25))),L=2+Math.floor(rnd()*4);let t='';for(let k=0;k<L;k++)t+=AB[Math.floor(rnd()*AB.length)];x.font=FN[Math.floor(rnd()*3)]+' '+Math.round(th)+'px sans-serif';
const mw=x.measureText(t).width,tw=Math.min(w-2,Math.max(th*1.2,mw)),sx=tw/mw,tx=X+1+rnd()*Math.max(0,w-tw-2),ty=Y+th+rnd()*Math.max(0,h-th*1.3),col=cols[Math.floor(rnd()*cols.length)];
x.save();x.translate(tx,ty);x.rotate((rnd()-.5)*.35);x.scale(sx,1);x.textBaseline='alphabetic';x.textAlign='left';x.lineJoin='round';x.lineWidth=th>9?3:2;x.strokeStyle=col==='#1e1e22'?'rgba(240,240,240,.6)':'rgba(12,12,16,.85)';x.strokeText(t,0,0);x.fillStyle=col;x.fillText(t,0,0);x.restore();
if(rnd()<.5){x.strokeStyle=col;x.lineWidth=1;x.beginPath();x.moveTo(tx,ty+2);x.quadraticCurveTo(tx+tw*.5,ty+5,tx+tw+3,ty-th*.6);x.stroke();}if(rnd()<.45){x.fillStyle=col;for(let k=0;k<3;k++)x.fillRect(Math.round(tx+rnd()*tw),Math.round(ty),1,2+Math.floor(rnd()*5));}}}
Object.assign(OD,{streetwin:[4.4,2.8,.6]});
Object.assign(FLOOR,{
terrazzo(x,W,c){c=c||'#b4a890';x.fillStyle=c;x.fillRect(0,0,W,W);const C=['#f0ece0','#2a2824','#8a5a40','#6a6a64','#d8c8a0','#4a5a50'];for(let i=0;i<3600;i++){x.fillStyle=C[Math.floor(rnd()*C.length)];const s=rnd()<.8?1:2;x.fillRect(Math.floor(rnd()*W),Math.floor(rnd()*W),s,s);}
x.fillStyle='rgba(170,150,110,.8)';for(let i=64;i<W;i+=64){x.fillRect(i,0,1,W);x.fillRect(0,i,W,1);}for(let i=0;i<9;i++){const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(40,30,20,.28)');g.addColorStop(1,'rgba(40,30,20,0)');x.save();x.translate(rnd()*W,rnd()*W);x.scale(20+rnd()*50,12+rnd()*30);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore();}specks(x,W,W,'rgba(0,0,0,.12)',400);},
wettile(x,W,c){c=c||'#a8a092';const u=32;for(let j=0;j<W/u;j++)for(let i=0;i<W/u;i++){x.fillStyle=shade(c,(rnd()-.5)*.12);x.fillRect(i*u,j*u,u,u);}x.fillStyle=shade(c,-.45);for(let i=0;i<W;i+=u){x.fillRect(i,0,1,W);x.fillRect(0,i,W,1);}specks(x,W,W,'rgba(40,30,30,.18)',700);
for(let i=0;i<7;i++){const cx=rnd()*W,cy=rnd()*W,rx=20+rnd()*45,ry=10+rnd()*25;x.save();x.translate(cx,cy);x.rotate(rnd()*3);x.fillStyle='rgba(70,80,120,.32)';x.beginPath();x.ellipse(0,0,rx,ry,0,0,7);x.fill();x.fillStyle='rgba(255,120,210,.28)';x.fillRect(-rx*.5,-1,rx*.7,2);x.fillStyle='rgba(120,220,255,.25)';x.fillRect(-rx*.2,ry*.3,rx*.5,1);x.restore();}},
smalltile(x,W,c){c=c||'#2e5a4a';const u=8;for(let j=0;j<W/u;j++)for(let i=0;i<W/u;i++){x.fillStyle=shade(c,(rnd()-.5)*.16);x.fillRect(i*u,j*u,u-1,u-1);}x.fillStyle=shade(c,-.5);for(let i=u-1;i<W;i+=u){x.fillRect(i,0,1,W);x.fillRect(0,i,W,1);}
for(let i=0;i<10;i++){const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(20,20,10,.3)');g.addColorStop(1,'rgba(20,20,10,0)');x.save();x.translate(rnd()*W,rnd()*W);x.scale(20+rnd()*40,20+rnd()*40);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore();}
const dx=W*.55,dy=W*.6;x.fillStyle='#4a4e50';x.beginPath();x.arc(dx,dy,7,0,7);x.fill();x.fillStyle='#1a1c1e';for(let k=-4;k<=4;k+=2)x.fillRect(dx-4,dy+k,8,1);}
});
Object.assign(WALL,{
stairwell(x,W,H,c){c=c||'#3e7a6a';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},up=cf.up||'#d2c8a4',dy=Math.round(H-(cf.dado||1.9)*PXU),g=x.createLinearGradient(0,0,0,dy);g.addColorStop(0,shade(up,-.35));g.addColorStop(1,up);x.fillStyle=g;x.fillRect(0,0,W,dy);specks(x,W,dy,'rgba(60,50,30,.12)',400);
for(let X=0;X<W;X+=3){x.fillStyle=shade(c,(rnd()-.5)*.14);x.fillRect(X,dy,3,H-dy);}for(let i=0;i<8;i++){x.fillStyle=shade(up,-.05);const px=rnd()*W,py=dy+4+rnd()*(H-dy-14);x.beginPath();x.ellipse(px,py,3+rnd()*7,2+rnd()*4,rnd()*3,0,7);x.fill();}
x.fillStyle=shade(c,-.45);x.fillRect(0,dy,W,2);x.fillStyle='#5a2620';x.fillRect(0,H-6,W,6);x.fillStyle='#7a3a2a';x.fillRect(0,H-6,W,1);
for(let i=0;i<W/18;i++){x.fillStyle='rgba(70,56,36,.16)';const px=rnd()*W;x.fillRect(px,0,1+rnd()*3,dy*(.2+rnd()*.6));}
x.lineWidth=1;for(let i=0;i<Math.round(W/40);i++){const cx=rnd()*W,cy=rnd()<.6?dy+10+rnd()*(H-dy-20):12+rnd()*(dy-20),r=3+rnd()*6,top=cy<dy;x.strokeStyle=top?'rgba(80,60,40,.45)':'rgba(236,230,210,.55)';x.beginPath();for(let a=0;a<12+rnd()*14;a+=.4)x.lineTo(cx+Math.cos(a)*r*(1+a*.04)+a*.6,cy+Math.sin(a)*r*.6);x.stroke();}
x.strokeStyle='rgba(30,26,20,.35)';for(let i=0;i<Math.round(W/60);i++){let px=rnd()*W,py=dy-20+rnd()*30;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++){px+=3+rnd()*4;py+=(rnd()-.5)*6;x.lineTo(px,py);}x.stroke();}},
laundromat(x,W,H,c){c=c||'#b4bcc6';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},tc=cf.tc||'#5a8aa8',nc=cf.nc||'#ff5ad8',ty=Math.round(H-1.5*PXU);x.fillStyle=c;x.fillRect(0,0,W,ty);for(let X=0;X<W;X+=24){x.fillStyle=shade(c,-.08);x.fillRect(X,14,1,ty-14);}specks(x,W,ty,'rgba(40,40,60,.1)',400);
for(let i=0;i<W/14;i++){x.fillStyle='rgba(60,50,60,.14)';x.fillRect(rnd()*W,14,1+rnd()*2,(ty-14)*(.2+rnd()*.7));}
for(let j=ty;j<H;j+=6)for(let i=-(j/6%2)*4;i<W;i+=8){x.fillStyle=shade(tc,(rnd()-.5)*.16);x.fillRect(i,j,7,5);}x.fillStyle=shade(tc,-.4);x.fillRect(0,ty,W,2);x.fillStyle='rgba(20,20,30,.4)';x.fillRect(0,H-5,W,5);
x.fillStyle=shade(c,-.3);x.fillRect(0,6,W,8);x.fillStyle='#d8d8d8';x.fillRect(0,13,W,1);for(let X0=4;X0<W-50;X0+=56)if(rnd()<.45)tagPaint(x,X0,ty-24,48,20,1,['#2a2a30','#3a3a8a','#8a2a5a']);
const gg=x.createLinearGradient(0,6,0,40);gg.addColorStop(0,'rgba(255,90,216,.35)');gg.addColorStop(1,'rgba(255,90,216,0)');x.fillStyle=gg;x.fillRect(0,6,W,34);
NUSE=true;NX.fillStyle=nc;NX.fillRect(0,9,W,2);NX.fillStyle='rgba(255,255,255,.7)';NX.fillRect(0,9,W,1);}
});
Object.assign(OPEN,{
streetwin(x,e,X,Y,w,h,o){const fc=o.fc||'#3a3e46';x.fillStyle=fc;x.fillRect(X-4,Y-4,w+8,h+8);x.fillStyle=shade(fc,.3);x.fillRect(X-4,Y-4,w+8,1);
const isL=WSIDE==='L',H=121,cx=X+w/2,cy=Y+h/2,wx=isL?-4.97:cx/PXU-5,wz=isL?Z1-cx/PXU:-4.97,wy=F+(H-cy)/PXU,[cc,c2]=cvs(w,h),tx=T(cc);plane(w/PXU,h/PXU,new THREE.MeshBasicMaterial({map:tx}),[wx,wy,wz],isL?Math.PI/2:0);
const rain=o.rain!==false,sky=o.c||'#140e28',hz=Math.round(h*.62),BD=[],BK=[],DP=[],np=Math.max(2,Math.round(w/40));let bx0=0;while(bx0<w){const bw=10+rnd()*22,bh=hz*(.35+rnd()*.6),L=[];for(let k=0;k<12;k++)L.push([rnd()*(bw-4)+2,rnd()*bh*.8+4,rnd()<.5]);BD.push([bx0,bw,bh,L]);bx0+=bw+1;}
const NC=['#ff4ab0','#4ae0ff','#ffd04a','#ff5a3a','#a85aff','#5aff9a'];for(let i=0;i<18;i++)BK.push([rnd()*w,hz*(.3+rnd()*.9),2+rnd()*4,NC[Math.floor(rnd()*NC.length)],rnd()*6]);for(let i=0;i<(rain?26:0);i++)DP.push([rnd()*w,rnd()*h,.3+rnd()]);
const pl=new THREE.PointLight('#ffe0b0',0,8,1.4);pl.position.set(isL?-3.6:wx,wy,isL?wz:-3.6);DEF.add(pl);let acc=-1,car=-1,cd=o.dir||1;
ANIM.push(t=>{if(t-acc<.08)return;const dt=acc<0?.08:Math.min(.2,t-acc);acc=t;const gg=c2.createLinearGradient(0,0,0,h);gg.addColorStop(0,sky);gg.addColorStop(1,shade(sky,.18));c2.fillStyle=gg;c2.fillRect(0,0,w,h);
BD.forEach(q=>{c2.fillStyle='#0a0814';c2.fillRect(q[0],hz-q[2],q[1],q[2]);q[3].forEach(l=>{if(l[2]){c2.fillStyle='#ffd890';c2.fillRect(Math.round(q[0]+l[0]),Math.round(hz-q[2]+l[1]),2,2);}});});
c2.fillStyle='#1a1624';c2.fillRect(0,hz,w,h-hz);c2.fillStyle='rgba(255,120,200,.18)';for(let i=0;i<w;i+=7)c2.fillRect(i,hz+4+(i*13%9),4,1);
BK.forEach(q=>{const a=.35+.25*Math.sin(t*1.5+q[4]);c2.fillStyle=q[3];c2.globalAlpha=a;c2.beginPath();c2.arc(q[0],q[1],q[2],0,7);c2.fill();c2.globalAlpha=a*.4;c2.fillRect(q[0]-1,hz+2,2,Math.max(2,(h-hz)*.5));});c2.globalAlpha=1;
if(car<0&&Math.random()<.012){car=0;cd=Math.random()<.5?1:-1;}let fl=0;if(car>=0){car+=dt*.6;const px=cd>0?car*(w+60)-30:w+30-car*(w+60);c2.fillStyle='#fff0c0';c2.fillRect(Math.round(px),hz+6,3,2);c2.fillRect(Math.round(px+cd*-8),hz+6,3,2);c2.fillStyle='rgba(255,240,190,.18)';c2.fillRect(Math.round(px)-14,hz+3,28,8);fl=Math.sin(car*Math.PI);if(car>1)car=-1;}
DP.forEach(q=>{q[1]+=dt*(4+q[2]*10);if(q[1]>h){q[1]=-4;q[0]=Math.random()*w;}c2.fillStyle='rgba(200,220,255,.45)';c2.fillRect(Math.round(q[0]),Math.round(q[1]),1,3);c2.fillStyle='rgba(200,220,255,.18)';c2.fillRect(Math.round(q[0]),Math.round(q[1])-6,1,6);});
if(rain){c2.fillStyle='rgba(160,170,200,.08)';c2.fillRect(0,0,w,h);}c2.fillStyle=fc;for(let i=1;i<np;i++)c2.fillRect(Math.round(i*w/np)-1,0,3,h);c2.fillRect(0,Math.round(h*.18),w,2);c2.fillStyle='rgba(255,255,255,.07)';c2.fillRect(3,3,Math.round(w*.25),1);tx.needsUpdate=true;pl.intensity=fl*1.2;});}
});
Object.assign(DECO,{
meter(x,X,Y,w,h,o){const c=o.c||'#8a9a86';x.fillStyle='#3a3a34';x.fillRect(X+w*.3,0,2,Y);x.fillRect(X+w*.62,0,1,Y);x.fillStyle=shade(c,-.4);x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle=c;x.fillRect(X,Y,w,h);x.fillStyle=shade(c,.15);x.fillRect(X,Y,w,2);x.fillStyle=shade(c,-.2);x.fillRect(X+w-3,Y,3,h);
const n=o.n||4,cols=n>2?2:1,rows=Math.ceil(n/cols),cw=(w-8)/cols,rh=(h*.62)/rows;for(let i=0;i<n;i++){const mx=Math.round(X+4+(i%cols)*cw+cw*.2),my=Math.round(Y+h*.32+Math.floor(i/cols)*rh),mw=Math.round(cw*.55),mh=Math.round(rh*.6);x.fillStyle='#1a1a18';x.fillRect(mx-1,my-1,mw+2,mh+2);x.fillStyle=i%3===2?'#8a7a6a':'#c8c0a8';x.fillRect(mx,my,mw,mh);x.fillStyle='#2a2420';x.fillRect(mx+1,my+Math.round(mh/2),mw-2,1);}
x.strokeStyle='rgba(30,30,30,.6)';x.lineWidth=1;x.beginPath();x.moveTo(X+w*.2,Y+h);x.quadraticCurveTo(X+w*.1,Y+h+8,X+w*.3,Y+h+14);x.stroke();},
switch(x,X,Y,w,h,o){x.fillStyle='#8a8070';x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle=o.c||'#e8e0cc';x.fillRect(X,Y,w,h);const n=o.n||2;for(let i=0;i<n;i++){x.fillStyle='#b8ae98';x.fillRect(Math.round(X+w*(i+.5)/n-1),Math.round(Y+h*.3),2,Math.round(h*.4));}},
graffiti(x,X,Y,w,h,o){tagPaint(x,X,Y,w,h,o.n||Math.max(2,Math.round(w*h/700)),o.cols);},
posters(x,X,Y,w,h,o){const n=o.n||5,C=o.cols||['#e8d040','#40a0a0','#e04a3a','#2a6a3a','#f0ece0','#e87ab0','#3a3a8a'];for(let i=0;i<n;i++){const pw=w*(.35+rnd()*.3),ph=h*(.35+rnd()*.35),px=X+rnd()*(w-pw),py=Y+rnd()*(h-ph),col=C[Math.floor(rnd()*C.length)];
x.fillStyle=col;x.beginPath();x.moveTo(px,py);for(let k=0;k<=6;k++)x.lineTo(px+pw*k/6,py+(rnd()-.5)*2);for(let k=0;k<=6;k++)x.lineTo(px+pw+(rnd()-.5)*2,py+ph*k/6);for(let k=6;k>=0;k--)x.lineTo(px+pw*k/6,py+ph+(rnd()-.5)*3);x.closePath();x.fill();
x.fillStyle=shade(col,-.45);x.fillRect(px+2,py+3,pw*.6,2);x.fillStyle=shade(col,rnd()<.5?.4:-.3);x.fillRect(px+3,py+ph*.35,pw-6,ph*.35);x.fillStyle='rgba(20,20,20,.5)';for(let k=0;k<3;k++)x.fillRect(px+3,py+ph*.78+k*2,pw*(.3+rnd()*.5),1);
if(rnd()<.6){x.fillStyle='#f4f0e4';x.beginPath();const tx=px+pw*rnd(),ty=py+ph*rnd();x.moveTo(tx,ty);x.lineTo(tx+4+rnd()*6,ty+2+rnd()*5);x.lineTo(tx+rnd()*4,ty+6+rnd()*6);x.fill();}}},
longmirror(x,X,Y,w,h,o){x.fillStyle='#a8acb0';x.fillRect(X-2,Y-2,w+4,h+4);const g=x.createLinearGradient(X,Y,X+w,Y+h);g.addColorStop(0,'#3a4a50');g.addColorStop(.5,'#5a6e74');g.addColorStop(1,'#2a3236');x.fillStyle=g;x.fillRect(X,Y,w,h);
x.fillStyle='rgba(20,30,30,.55)';x.fillRect(X+w*.55,Y+h*.25,w*.12,h*.75);x.fillRect(X+w*.1,Y+h*.55,w*.3,h*.45);x.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<4;i++)x.fillRect(X+w*(.15+i*.22),Y+3,2,h*.5);
if(o.crack){x.strokeStyle='rgba(240,250,255,.7)';x.lineWidth=1;const cx=X+w*(.3+rnd()*.4),cy=Y+h*(.3+rnd()*.4);for(let k=0;k<7;k++){let px=cx,py=cy;x.beginPath();x.moveTo(px,py);const a=rnd()*6.28;for(let s=0;s<4;s++){px+=Math.cos(a+(rnd()-.5)*.6)*(3+rnd()*6);py+=Math.sin(a+(rnd()-.5)*.6)*(3+rnd()*6);x.lineTo(px,py);}x.stroke();}}
if(o.tags!==false)tagPaint(x,X,Y,w,h,Math.max(2,Math.round(w/50)));}
});
// ===== v1.2 溫室、冷凍血庫、深夜醫院、90 年代遊戲廳積木 =====
Object.assign(OD,{stripdoor:[2,3.6,0]});
Object.assign(FLOOR,{
terracotta(x,W,c){c=c||'#c08458';const u=32;x.fillStyle=(RM.floor||{}).grout||'#d8c4a0';x.fillRect(0,0,W,W);for(let j=0;j<W/u;j++)for(let i=0;i<W/u;i++){x.fillStyle=shade(c,(rnd()-.5)*.2);x.fillRect(i*u+1,j*u+1,u-2,u-2);x.fillStyle='rgba(255,230,190,.12)';x.fillRect(i*u+1,j*u+1,u-2,2);}
specks(x,W,W,'rgba(60,40,20,.25)',900);for(let i=0;i<6;i++){x.fillStyle='rgba(70,50,30,.35)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,6+rnd()*14,3+rnd()*7,rnd()*3,0,7);x.fill();}},
vinyl(x,W,c){c=c||'#c8ccc0';const fo=RM.floor||{};x.fillStyle=c;x.fillRect(0,0,W,W);const C=[shade(c,-.25),shade(c,.15),shade(c,-.12),'#8a9a8a'];for(let i=0;i<5000;i++){x.fillStyle=C[i%4];x.fillRect(Math.floor(rnd()*W),Math.floor(rnd()*W),rnd()<.2?2:1,1);}
x.fillStyle=shade(c,-.18);for(let i=64;i<W;i+=64){x.fillRect(i,0,1,W);x.fillRect(0,i,W,1);}
if(fo.line!==false){x.fillStyle=fo.line||'#3a8a7a';const Y=Math.round(W*(fo.lineAt!=null?fo.lineAt:.62));x.fillRect(0,Y,W,6);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,Y,W,1);}
const g=x.createLinearGradient(0,0,W,W);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.06)');x.fillStyle=g;x.fillRect(0,0,W,W);},
arcadecarpet(x,W,c){c=c||'#120c1e';x.fillStyle=c;x.fillRect(0,0,W,W);specks(x,W,W,shade(c,.15),1500);const C=['#ff3ab0','#3ae0ff','#ffe03a','#9a5aff','#3aff8a'];
for(let i=0;i<70;i++){const col=C[i%5],X=rnd()*W,Y=rnd()*W,s=4+rnd()*7,k=Math.floor(rnd()*4);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2;x.beginPath();
if(k===0){x.arc(X,Y,s*.6,0,7);x.stroke();}else if(k===1){x.moveTo(X,Y-s);x.lineTo(X+s,Y+s*.7);x.lineTo(X-s,Y+s*.7);x.closePath();x.stroke();}
else if(k===2){x.moveTo(X-s,Y);for(let q=0;q<4;q++)x.quadraticCurveTo(X-s+q*s*.5+s*.25,Y+(q%2?-1:1)*s*.6,X-s+(q+1)*s*.5,Y);x.stroke();}else{x.fillRect(X-1,Y-s*.5,2,s);x.fillRect(X-s*.5,Y-1,s,2);}}}
});
Object.assign(WALL,{
// 溫室：白色舊木框的玻璃牆，下方一段矮石牆，玻璃外是金色的午後花園，框上爬著藤葉
greenhouse(x,W,H,c,e){c=c||'#d4ccb8';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},sky=cf.sky||'#e8c070',bh=24,tr=Math.round(H-3.8*PXU);
const g=x.createLinearGradient(0,0,0,H-bh);g.addColorStop(0,shade(sky,.25));g.addColorStop(.6,sky);g.addColorStop(1,shade(sky,-.25));x.fillStyle=g;x.fillRect(0,0,W,H-bh);
for(let i=0;i<W/10;i++){x.fillStyle=`rgba(${60+rnd()*40|0},${90+rnd()*40|0},${40+rnd()*20|0},.35)`;x.beginPath();x.ellipse(rnd()*W,H-bh-10-rnd()*40,8+rnd()*14,10+rnd()*22,0,0,7);x.fill();}
e.fillStyle='#8a8a7a';e.fillRect(0,0,W,H-bh);x.fillStyle='rgba(255,255,240,.18)';for(let X=6;X<W;X+=40){x.fillRect(X,4,3,H-bh-8);x.fillRect(X+6,4,1,H-bh-8);}
const fr=(X,Y,w,h)=>{x.fillStyle=c;x.fillRect(X,Y,w,h);e.fillStyle='#000';e.fillRect(X,Y,w,h);x.fillStyle=shade(c,-.25);x.fillRect(X+w-1,Y,1,h);x.fillRect(X,Y+h-1,w,1);};
for(let X=0;X<=W;X+=40)fr(X-2,0,5,H);fr(0,0,W,4);fr(0,tr-2,W,4);fr(0,H-bh-4,W,5);for(let X=20;X<W;X+=40)fr(X-1,tr,3,H-bh-tr);specks(x,W,H-bh,'rgba(90,80,60,.25)',300);
for(let j=H-bh;j<H;j+=6)for(let i=-(j/6%2)*7;i<W;i+=14){x.fillStyle=shade(cf.base||'#8a8678',(rnd()-.5)*.2);x.fillRect(i,j,13,5);}x.fillStyle='rgba(60,90,40,.5)';for(let i=0;i<W/6;i++)x.fillRect(rnd()*W,H-bh+rnd()*bh,2+rnd()*4,1+rnd()*2);
if(cf.ivy!==false){const G=['#2e5a2a','#3e7a34','#5a9a40','#4a8a3a'];for(let k=0;k<Math.round(W/30);k++){let px=rnd()*W,py=rnd()*(H-bh-20);for(let s=0;s<14+rnd()*14;s++){px+=(rnd()-.5)*5;py+=rnd()*3.5;x.fillStyle=G[Math.floor(rnd()*4)];e.fillStyle='#000';x.fillRect(px-2,py-1,4,2);x.fillRect(px-1,py-2,2,4);e.fillRect(px-2,py-2,4,4);}}}},
// 冷凍庫：白灰色隔熱板，接縫和鉚釘，上下兩端結了一層白霜，頂上掛著細冰柱
freezer(x,W,H,c){c=c||'#c8d0d4';for(let X=0;X<W;X+=24){const g=x.createLinearGradient(X,0,X+24,0);g.addColorStop(0,shade(c,.08));g.addColorStop(1,shade(c,-.08));x.fillStyle=g;x.fillRect(X,0,24,H);x.fillStyle=shade(c,-.35);x.fillRect(X,0,1,H);x.fillStyle=shade(c,.2);x.fillRect(X+1,0,1,H);for(let Y=8;Y<H;Y+=28){x.fillStyle=shade(c,-.3);x.fillRect(X+3,Y,1,1);x.fillRect(X+20,Y,1,1);}}
x.fillStyle=shade(c,-.25);x.fillRect(0,H-10,W,10);x.fillStyle='#8a9096';x.fillRect(0,H-11,W,1);
const tg=x.createLinearGradient(0,0,0,26);tg.addColorStop(0,'rgba(245,250,255,.95)');tg.addColorStop(1,'rgba(245,250,255,0)');x.fillStyle=tg;x.fillRect(0,0,W,26);
for(let i=0;i<W*3;i++){x.fillStyle=`rgba(248,252,255,${(.4+rnd()*.5).toFixed(2)})`;x.fillRect(rnd()*W,Math.pow(rnd(),1.6)*30,rnd()<.3?2:1,1);}
for(let X=2;X<W;X+=3+rnd()*6){x.fillStyle='rgba(235,245,255,.85)';x.fillRect(X,8,1,2+rnd()*9);}
const bg=x.createLinearGradient(0,H-26,0,H);bg.addColorStop(0,'rgba(240,248,255,0)');bg.addColorStop(1,'rgba(240,248,255,.85)');x.fillStyle=bg;x.fillRect(0,H-26,W,26);
x.fillStyle='rgba(120,140,150,.12)';for(let i=0;i<W/10;i++)x.fillRect(rnd()*W,20+rnd()*30,1,10+rnd()*40);},
// 醫院走廊：上半段米白、下半段淡綠，一條木色扶手，底部深色踢腳板
hospital(x,W,H,c){c=c||'#9ac4b4';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},up=cf.up||'#e8e6dc',dy=Math.round(H-1.7*PXU);x.fillStyle=up;x.fillRect(0,0,W,dy);specks(x,W,dy,'rgba(80,80,60,.08)',300);for(let i=0;i<W/30;i++){x.fillStyle='rgba(120,110,80,.08)';x.fillRect(rnd()*W,0,2+rnd()*4,dy*(.2+rnd()*.5));}
x.fillStyle=c;x.fillRect(0,dy,W,H-dy);specks(x,W,H,shade(c,-.1),200);x.fillStyle=shade(c,-.3);x.fillRect(0,H-5,W,5);x.fillStyle=shade(c,.2);x.fillRect(0,dy,W,1);
const ry=Math.round(H-1.9*PXU),rc=cf.rail||'#c8b48a';x.fillStyle='#8a8e90';for(let X=10;X<W;X+=40)x.fillRect(X,ry,3,6);x.fillStyle=rc;x.fillRect(0,ry-3,W,4);x.fillStyle=shade(rc,.25);x.fillRect(0,ry-3,W,1);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,ry+1,W,1);x.fillStyle='#d8dcd8';x.fillRect(0,6,W,4);},
// 90 年代遊戲廳：深紫黑底、霓虹幾何小圖案、黑白棋盤腰帶、上下兩條霓虹燈管
arcadewall(x,W,H,c){c=c||'#1c1230';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},nc=cf.nc||'#3ae0ff',nc2=cf.nc2||'#ff3ab0',by=Math.round(H-2.2*PXU),C=['#ff3ab0','#3ae0ff','#ffe03a','#9a5aff'];x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,shade(c,.12),600);
for(let i=0;i<W/9;i++){const X=rnd()*W,Y=16+rnd()*(by-26),k=i%3;x.fillStyle=C[i%4];x.globalAlpha=.55;if(k===0)x.fillRect(X,Y,6,2);else if(k===1){x.beginPath();x.moveTo(X,Y);x.lineTo(X+5,Y+6);x.lineTo(X-5,Y+6);x.fill();}else{x.beginPath();x.arc(X,Y,2.5,0,7);x.fill();}}x.globalAlpha=1;
for(let i=0;i*8<W;i++)for(let j=0;j<3;j++){x.fillStyle=(i+j)%2?'#f0f0f0':'#18181c';x.fillRect(i*8,by+j*8,8,8);}x.fillStyle='#0c0a12';x.fillRect(0,by+24,W,H-by-24);x.fillStyle='#2a2440';x.fillRect(0,H-6,W,6);
NUSE=true;NX.fillStyle=nc;NX.fillRect(0,9,W,2);NX.fillStyle=nc2;NX.fillRect(0,by-4,W,2);NX.fillStyle='rgba(255,255,255,.6)';NX.fillRect(0,9,W,1);NX.fillRect(0,by-4,W,1);}
});
Object.assign(OPEN,{
// 冷凍庫的塑膠條門簾：鐵框、裡面一片黑，半透明的條狀門簾
stripdoor(x,e,X,Y,w,h,o){x.fillStyle='#8a9096';x.fillRect(X-4,Y-6,w+8,h+6);x.fillStyle=o.c||'#0c1418';x.fillRect(X,Y,w,h);const n=Math.max(4,Math.round(w/7));for(let i=0;i<n;i++){const sx=X+i*w/n,sw=w/n-1;x.fillStyle='rgba(200,225,235,.42)';x.fillRect(sx,Y,sw,h-(i%3?1:3));x.fillStyle='rgba(255,255,255,.35)';x.fillRect(sx,Y,1,h);}
x.fillStyle='#5a6066';x.fillRect(X-4,Y-6,w+8,4);x.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<w;i+=2)if(rnd()<.6)x.fillRect(X+i,Y-2+rnd()*4,1,1);}
});
Object.assign(DECO,{
// 冷凍庫的溫度顯示器：紅色數字會發光
tempdisplay(x,X,Y,w,h,o){x.fillStyle='#d8dcde';x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle='#1a1c1e';x.fillRect(X+2,Y+2,w-4,h*.62);NUSE=true;neonTxt(NX,o.txt||'-30°C',X+w/2,Y+2+h*.31,Math.max(6,Math.round(h*.42)),o.c||'#ff3a2a');x.fillStyle='#3ab04a';x.fillRect(X+3,Y+h*.8,3,2);x.fillStyle='#8a8e90';x.fillRect(X+w-10,Y+h*.78,6,3);},
// 緊急出口標示：綠底白色奔跑小人，會發光
exitsign(x,X,Y,w,h,o){x.fillStyle='#e8e8e0';x.fillRect(X-1,Y-1,w+2,h+2);NUSE=true;NX.fillStyle=o.c||'#1ec85a';NX.fillRect(X,Y,w,h);NX.fillStyle='#ffffff';const p=X+h*.5,q=Y+h*.5,s=h/10;NX.beginPath();NX.arc(p+s*1.5,q-s*3,s*1.1,0,7);NX.fill();
NX.fillRect(p,q-s*2,s*1.6,s*3.2);NX.fillRect(p-s*2,q-s*.6,s*2.5,s);NX.fillRect(p+s,q+s*.8,s,s*3);NX.fillRect(p-s*1.5,q+s,s,s*3);NX.fillRect(p+s*1.5,q-s*1.5,s*2.2,s);if(o.txt!==false)neonTxt(NX,o.txt||'EXIT',X+(w+h)/2,Y+h*.52,Math.max(5,Math.round(h*.5)),'#ffffff');}
});
// ===== v1.8 遊樂園、小鎮廚房、森林瞭望塔積木 =====
Object.assign(WALL,{
// 深夜的遊樂園：紫黑夜空、遠處雲霄飛車的軌道和支架、馬戲團帳篷的剪影、樹林，一串串小燈泡（會閃）
funfair(x,W,H,c){const sky=c||'#16122e',g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,sky);g.addColorStop(.72,shade(sky,.2));g.addColorStop(1,'#2a1e34');x.fillStyle=g;x.fillRect(0,0,W,H);
for(let i=0;i<W/4;i++){x.fillStyle=`rgba(255,255,240,${(.3+rnd()*.6).toFixed(2)})`;x.fillRect(rnd()*W,rnd()*H*.45,1,1);}
const hz=Math.round(H*.72),S='#0b0916';x.fillStyle='#0e0c1a';for(let X=0;X<W;X+=3){const y=hz-4-Math.abs(Math.sin(X*.11))*6-rnd()*3;x.fillRect(X,y,3,H-y);}
const c0=W*(.08+rnd()*.12),cw=W*.5,ty=X=>{const u=(X-c0)/cw;return hz-14-16*Math.abs(Math.sin(u*Math.PI*1.5))*(1-u*.5)-5*Math.sin(u*Math.PI*6);};
x.strokeStyle=S;x.lineWidth=2;x.beginPath();for(let X=c0;X<c0+cw;X+=2){const y=ty(X);if(X===c0)x.moveTo(X,y);else x.lineTo(X,y);}x.stroke();x.lineWidth=1;
for(let X=c0;X<c0+cw;X+=6){const y=ty(X);x.fillStyle=S;x.fillRect(Math.round(X),y,1,hz-y);if(Math.round(X/6)%2){x.beginPath();x.moveTo(X,y+2);x.lineTo(X+6,hz);x.stroke();}}
for(let k=0;k<2;k++){const tx=W*(.66+k*.18)+rnd()*8,tw=22+rnd()*10,th=18+rnd()*6;x.fillStyle=S;x.beginPath();x.moveTo(tx-tw/2,hz);x.lineTo(tx-tw/2+3,hz-th*.45);x.lineTo(tx,hz-th);x.lineTo(tx+tw/2-3,hz-th*.45);x.lineTo(tx+tw/2,hz);x.fill();
x.fillStyle='rgba(140,30,60,.4)';for(let s=-2;s<=2;s+=2){x.beginPath();x.moveTo(tx,hz-th);x.lineTo(tx+s*tw/6-2,hz);x.lineTo(tx+s*tw/6+2,hz);x.fill();}x.fillStyle=S;x.fillRect(tx,hz-th-5,1,5);}
x.fillStyle='#120e1a';x.fillRect(0,hz,W,H-hz);x.fillStyle='#2a2430';for(let X=0;X<W;X+=6)x.fillRect(X,H-22,1,14);x.fillRect(0,H-22,W,1);x.fillRect(0,H-15,W,1);
NUSE=true;const BC=['#ffd04a','#ff5a8a','#5ae0ff','#fff0c0'];for(let X=2;X<W;X+=5)if(rnd()<.8){const u=(X%50)/50;NX.fillStyle=BC[Math.floor(X/5)%4];NX.fillRect(X,Math.round(hz-30+Math.sin(u*Math.PI)*6),1,1);}
for(let X=c0;X<c0+cw;X+=4)if(rnd()<.45){NX.fillStyle=BC[Math.floor(X)%4];NX.fillRect(Math.round(X),Math.round(ty(X))-1,1,1);}},
// 美國小鎮的老廚房：褪色的橄欖綠壁紙（細直紋和小花點）、流理台高度的一圈米白小磁磚、深色下半段，牆頂一條米白線板
kitchen(x,W,H,c){c=c||'#7e8a5e';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},tc=cf.tc||'#d8d4c0',y1=Math.round(H-1.5*PXU),y2=Math.round(H-2.6*PXU);
x.fillStyle=c;x.fillRect(0,0,W,y2);for(let X=0;X<W;X+=10){x.fillStyle=shade(c,-.07);x.fillRect(X,0,2,y2);}for(let Y=6;Y<y2;Y+=12)for(let X=(Y/12%2)*5;X<W;X+=10){x.fillStyle=shade(c,.14);x.fillRect(X+4,Y,2,2);}
specks(x,W,y2,'rgba(40,40,20,.15)',500);for(let i=0;i<W/25;i++){x.fillStyle='rgba(70,60,30,.18)';x.fillRect(rnd()*W,0,1+rnd()*4,y2*(.2+rnd()*.7));}
for(let i=0;i<4;i++){x.fillStyle='rgba(50,44,20,.2)';x.beginPath();x.ellipse(rnd()*W,rnd()*y2*.5,8+rnd()*16,6+rnd()*12,0,0,7);x.fill();}
for(let j=y2;j<y1;j+=6)for(let i=0;i<W;i+=6){x.fillStyle=shade(tc,(rnd()-.5)*.12);x.fillRect(i,j,5,5);}x.fillStyle=shade(tc,-.45);for(let j=y2;j<y1;j+=6)x.fillRect(0,j+5,W,1);for(let i=5;i<W;i+=6)x.fillRect(i,y2,1,y1-y2);
x.fillStyle=shade(c,-.38);x.fillRect(0,y1,W,H-y1);specks(x,W,H,'rgba(0,0,0,.12)',200);x.fillStyle='#e8e0c8';x.fillRect(0,0,W,4);x.fillStyle=shade(c,-.5);x.fillRect(0,4,W,1);x.fillStyle='#3a2a22';x.fillRect(0,H-5,W,5);},
// 瞭望塔外：紫灰色的霧夜天空，遠山，底下一層層的林海樹梢，一條淡淡的霧帶
skyview(x,W,H,c){const sky=c||'#6a5a8e',g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,shade(sky,-.4));g.addColorStop(.6,sky);g.addColorStop(1,shade(sky,.15));x.fillStyle=g;x.fillRect(0,0,W,H);
for(let i=0;i<12;i++){x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.ellipse(rnd()*W,rnd()*H*.6,20+rnd()*40,3+rnd()*5,0,0,7);x.fill();}
x.fillStyle=shade(sky,-.14);for(let X=0;X<W;X+=2){const y=H*.55+Math.sin(X*.03)*6+Math.sin(X*.11)*3;x.fillRect(X,y,2,H-y);}
for(let L=0;L<3;L++){const by=H*(.72+L*.1);x.fillStyle=shade(sky,-.3-L*.17);for(let X=-3;X<W+4;X+=4+L*2){const th=6+L*5+rnd()*5;for(let k=0;k<4;k++){const ww=(4-k)*(1.3+L*.6);x.fillRect(Math.round(X-ww/2),Math.round(by-th*(k+1)/4),Math.round(ww),Math.ceil(th/4)+1);}}x.fillRect(0,Math.round(by),W,H);
x.fillStyle='rgba(225,215,245,.14)';x.fillRect(0,Math.round(by-6),W,4);}}
});
// ===== v1.9 農場積木 =====
// 鄉間夜景（nightsky 的 pylons: true）：左牆和後牆接成同一幅全景。由後往前三層：
// 天空（銀河、月暈、地平線的光害）→ 慢慢飄的薄雲 → 地景剪影（遠山、樹林、農舍、由遠到近的高壓電塔）；天空自己發光，不受牆面受光方向影響，轉角才不會斷開
const SKYM=[];
function farsky(x,W,H,c){const isL=WSIDE==='L',off=isL?0:Math.round(RD*PXU),PW=Math.round((RD+RW)*PXU),hz=Math.round(H*.6),sd=(ROOM.seed||7)%97;
const hs=n=>{const v=Math.sin(n*12.9898+sd*1.37)*43758.5453;return v-Math.floor(v);},sm=k=>k*k*(3-2*k),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),rgb=h=>{const q=new THREE.Color(h);return[q.r*255,q.g*255,q.b*255];},css=a=>`rgb(${a.map(v=>Math.round(v)).join()})`;
const n1=u=>{const i=Math.floor(u),k=sm(u-i);return hs(i)*(1-k)+hs(i+1)*k;},n2=(u,v,p)=>{const i=Math.floor(u),j=Math.floor(v),a=sm(u-i),b=sm(v-j),g=(m,n)=>hs((p?((m%p)+p)%p:m)+n*57.31);return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b;},fb=(u,v,p)=>n2(u,v,p)*.55+n2(u*2,v*2,p&&p*2)*.3+n2(u*4,v*4,p&&p*4)*.15;
const base=rgb(c||'#0c202f'),top=mix(base,[3,7,18],.5),low=mix(base,[124,160,176],.74),warm=[150,112,70],mw=[120,140,176],MX=PW*.7,MY=19;
// 天空：越靠近地平線越亮、帶一點霧氣；遠方小鎮的燈光把低空染成暖色
const im=x.createImageData(W,H);for(let Y=0;Y<H;Y++)for(let i=0;i<W;i++){const X=i+off,v=Math.min(1,Y/hz);let q=v<.35?mix(top,base,v/.35):mix(base,low,Math.pow((v-.35)/.65,1.15));
const tg=Math.exp(-Math.pow((X-PW*.27)/(PW*.11),2))*Math.pow(v,7);q=mix(q,warm,tg*.42);
const bd=Math.abs((Y-H*.1)-(X-PW*.12)*.17)/(17+9*n1(X*.03)),mk=Math.max(0,1-bd*bd)*(.3+.7*fb(X*.06,Y*.09))*(1-v*v);q=mix(q,mw,Math.max(0,mk-.2)*.5);
const d=Math.hypot(X-MX,Y-MY);q=mix(q,[150,172,196],.5*Math.exp(-d/8)+.14*Math.exp(-d/34));const n=(hs(X*3.1+Y*71.7)-.5)*3,o=(Y*W+i)*4;for(let k=0;k<3;k++)im.data[o+k]=q[k]+n;im.data[o+3]=255;}x.putImageData(im,0,0);
// 星星：大多很暗，少數亮星帶藍或橘；銀河裡比較密
for(let i=0;i<PW*1.5;i++){let X=hs(i+.3)*PW,Y=Math.pow(hs(i+900.7),1.25)*hz*.94;if(i%3===0)Y=H*.1+(X-PW*.12)*.17+(hs(i+50.1)+hs(i+77.7)-1)*20;if(Y<0||Y>hz*.94||Math.hypot(X-MX,Y-MY)<13)continue;const b=Math.pow(hs(i+300.9),5),t=hs(i+611.3);x.fillStyle=`rgba(${t<.2?'255,214,176':t<.55?'190,212,255':'240,244,255'},${((.16+b*.84)*(1-.75*Math.pow(Y/hz,4))).toFixed(2)})`;const s=b>.55?2:1;x.fillRect(Math.round(X-off),Math.round(Y),s,s);}
// 月亮：表面有淡淡的月海，左下方在陰影裡
for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>6.6)continue;const sh=Math.hypot(i+3.6,j-2.4)<6?.0:1,ma=n2(i*.35+40,j*.35+9);x.fillStyle=sh?css(mix([238,234,214],[176,178,172],ma*.75)):'rgba(96,112,128,.35)';x.fillRect(Math.round(MX+i-off),MY+j,1,1);}
// 地景剪影
const[gc,g]=cvs(W,H),haze=low,P=[[.05,24],[.16,34],[.29,50],[.44,66],[.6,78],[.86,84]].map(q=>({X:q[0]*PW,h:q[1]*hz/92,b:hz+1+q[1]*.07,k:Math.max(0,Math.min(1,(q[1]-20)/60))}));
const ridge=(f,col)=>{g.fillStyle=col;for(let i=0;i<W;i++){const y=Math.round(f(i+off));g.fillRect(i,y,1,H-y);}};
ridge(X=>hz-9-11*fb(X*.013+3,1.5),css(mix(haze,base,.3)));ridge(X=>hz-4-9*fb(X*.022+20,4.5),css(mix(haze,base,.72)));
// 遠處的電塔先畫，樹林再蓋住塔腳；越近顏色越深、桁架越粗
const ln=(a,b,d,e)=>{g.beginPath();g.moveTo(a-off,b);g.lineTo(d-off,e);g.stroke();},arms=q=>[[.95,.15],[.8,.27],[.64,.21]].map(a=>[q.b-q.h*a[0],q.h*a[1]]);
const tower=q=>{const col=css(mix(mix(haze,base,.5),[4,9,15],q.k*.9+.1)),top=q.b-q.h,wd=y=>{const k=(y-top)/q.h;return q.h*(k<.4?.022+k*.05:.042+(k-.4)*.17);};g.strokeStyle=g.fillStyle=col;g.lineCap='round';g.lineWidth=1.3+q.k*1.5;[-1,1].forEach(s=>{ln(q.X,top-q.h*.03,q.X+s*wd(top),top);ln(q.X+s*wd(top),top,q.X+s*wd(top+q.h*.4),top+q.h*.4);ln(q.X+s*wd(top+q.h*.4),top+q.h*.4,q.X+s*wd(q.b),q.b);});
g.lineWidth=.8+q.k*.5;let y=top;while(y<q.b-2){const st=Math.max(4,wd(y)*2.3),y1=Math.min(q.b,y+st);ln(q.X-wd(y),y,q.X+wd(y1),y1);ln(q.X+wd(y),y,q.X-wd(y1),y1);y=y1;}
arms(q).forEach(a=>{[-1,1].forEach(s=>{g.beginPath();g.moveTo(q.X-off,a[0]-q.h*.05);g.lineTo(q.X+s*a[1]-off,a[0]);g.lineTo(q.X-off,a[0]+q.h*.022);g.fill();g.fillRect(q.X+s*a[1]-off-.5-q.k*.4,a[0],1+q.k*.8,q.h*.045);});});};
const wires=(a,b)=>{const A=arms(a),B=arms(b);for(let k=0;k<3;k++)[-1,1].forEach(s=>{const x0=a.X+s*A[k][1],y0=A[k][0]+a.h*.045,x1=b.X+s*B[k][1],y1=B[k][0]+b.h*.045,kk=(a.k+b.k)/2;g.strokeStyle=`rgba(${s>0?'108,136,156':'8,16,24'},${(.28+kk*.34).toFixed(2)})`;g.lineWidth=.6+kk*.5;g.beginPath();g.moveTo(x0-off,y0);g.quadraticCurveTo((x0+x1)/2-off,Math.max(y0,y1)+(a.h+b.h)*.07,x1-off,y1);g.stroke();});};
const ext={X:PW*1.2,h:100,b:hz+8,k:1};[...P,ext].forEach((q,i,A)=>{if(i)wires(A[i-1],q);});P.forEach(tower);
// 地平線上的霧
const fgr=g.createLinearGradient(0,hz-9,0,hz+5);fgr.addColorStop(0,'rgba(120,150,164,0)');fgr.addColorStop(.75,'rgba(120,150,164,.2)');fgr.addColorStop(1,'rgba(120,150,164,0)');g.fillStyle=fgr;g.fillRect(0,hz-9,W,14);
// 樹林：一叢叢圓圓的樹冠，高低疏密不一
const trees=(y0,s,dn,col,lit)=>{for(let i=-6;i<PW/s+6;i++){if(n1(i*.16*dn+y0)<.36)continue;const X=i*s+hs(i+y0)*s,r=s*(.75+hs(i*2.3+y0)*.8),hh=r*(1+1.5*n1(i*.3+y0*2));if(X+r*2<off||X-r*2>off+W)continue;g.fillStyle=col;for(let k=0;k<6;k++){g.beginPath();g.ellipse(X+(hs(i*7+k)-.5)*r*1.5-off,y0-hh*(.25+k*.14),r*(.8-k*.09),r*(.62-k*.05),0,0,7);g.fill();}g.fillRect(X-r*.9-off,y0-hh*.4,r*1.8,hh*.5+2);if(lit){g.fillStyle=lit;g.beginPath();g.ellipse(X+r*.25-off,y0-hh*.95,r*.35,r*.18,.3,0,7);g.fill();}}};
trees(hz+1,5,.7,css(mix(haze,[6,14,20],.72)));
// 農舍、筒倉和水塔：一扇還亮著的窗
const sil=css([6,12,18]),fx=PW*.225-off;g.fillStyle=sil;g.fillRect(fx,hz-7,14,9);g.beginPath();g.moveTo(fx-1.5,hz-7);g.lineTo(fx+7,hz-13);g.lineTo(fx+15.5,hz-7);g.fill();g.fillRect(fx+10,hz-14,2,5);g.fillRect(fx+20,hz-15,6,17);g.beginPath();g.arc(fx+23,hz-15,3,Math.PI,0);g.fill();const wx=PW*.34-off;g.fillRect(wx-4,hz-21,9,6);g.beginPath();g.moveTo(wx-5,hz-21);g.lineTo(wx+.5,hz-25);g.lineTo(wx+6,hz-21);g.fill();[-3,0,3].forEach(d=>g.fillRect(wx+d,hz-15,1,17));
g.fillStyle='#ffc46a';g.fillRect(fx+3,hz-4,3,3);g.fillStyle='rgba(255,190,100,.16)';g.beginPath();g.ellipse(fx+4.5,hz-2,10,6,0,0,7);g.fill();
trees(hz+3,7,1.3,css([5,11,15]),'rgba(84,112,122,.22)');
// 田野：往前越來越暗，壟溝順著透視收向遠方
const fg=g.createLinearGradient(0,hz,0,H);fg.addColorStop(0,css(mix(haze,[12,24,26],.6)));fg.addColorStop(.35,'#0c1a1c');fg.addColorStop(1,'#070e10');g.fillStyle=fg;g.fillRect(0,hz+1,W,H);g.lineWidth=1;for(let i=-34;i<34;i++){g.strokeStyle=i%2?'rgba(60,88,84,.2)':'rgba(0,0,0,.28)';g.beginPath();g.moveTo(PW*.5+i*9-off,hz+2);g.lineTo(PW*.5+i*34-off,H);g.stroke();}
// 疊成圖層
const at=(X,Y,w,h,m,e,ro)=>{const p=plane(w/PXU,h/PXU,m,isL?[-4.985+e,F+(H-Y)/PXU,Z1-X/PXU]:[X/PXU-5,F+(H-Y)/PXU,-4.985+e],isL?Math.PI/2:0);p.renderOrder=ro;return p;},mb=(t,op)=>new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:op,depthWrite:false});
const CW=256,CH=48,[cc,cx]=cvs(CW,CH),ci=cx.createImageData(CW,CH);for(let Y=0;Y<CH;Y++)for(let X=0;X<CW;X++){const d=fb(X/CW*10,Y*.16+6,10),a=Math.max(0,d-.53)*2.6*Math.sin(Math.PI*Y/(CH-1)),o=(Y*CW+X)*4;ci.data[o]=122;ci.data[o+1]=146;ci.data[o+2]=166;ci.data[o+3]=Math.min(84,a*170);}cx.putImageData(ci,0,0);
const ct=smooth(T(cc)),cm=mb(ct,.5);ct.wrapS=THREE.RepeatWrapping;ct.repeat.x=W/PW;at(W/2,H*.36,W,H*.6,cm,.004,-4);const lm=mb(smooth(T(gc)),1);at(W/2,H/2,W,H,lm,.008,-3);SKYM.push(cm,lm);
const BC=P.filter(q=>q.X>off+2&&q.X<off+W-2).map(q=>{const r=1.2+q.k*1.3,y=q.b-q.h*1.04,m=glowM('#ff3a22',1),hl=glowM('#ff3a22',.3);at(q.X-off,y,r*1.4,r*1.4,m,.012,-2);at(q.X-off,y,r*4,r*4,hl,.011,-2);return[m,hl,q.k];}),TW=[];
for(let i=0;i<14;i++){const X=hs(i*5.5+off)*W,Y=hs(i*9.1+off)*hz*.55;if(Math.hypot(X+off-MX,Y-MY)<14)continue;const m=glowM(i%3?'#dce8ff':'#ffe0c0',.8);at(X,Y,2,2,m,.002,-5);TW.push([m,hs(i)*9]);}
ANIM.push(t=>{ct.offset.x=off/PW+t*.0022;const p=Math.pow(.5+.5*Math.sin(t*2.1),3);BC.forEach(q=>{q[0].opacity=.2+.8*p;q[1].opacity=(.12+.2*q[2])*p;});TW.forEach((q,i)=>q[0].opacity=.35+.4*Math.sin(t*(1.3+i*.17)+q[1])*Math.sin(t*.7+i));});}
const smooth=t=>{t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;return t;};
// 天空自己發光：亮度只跟著環境光微微變化
function skyWall(mat,c){mat.color.set('#000000');mat.emissiveMap=smooth(T(c));mat.map=null;ANIM.push(()=>{const k=Math.max(.72,Math.min(1.25,.7+(amb.color.r+amb.color.g+amb.color.b)*.38));mat.emissiveIntensity=k;SKYM.forEach(m=>m.color.setScalar(k));});}
Object.assign(FLOOR,{
// 稻草地板：壓實的泥土上鋪滿一層乾草，深淺不一，有幾塊被踩到露出底下的土
straw(x,W,c){c=c||'#c09a4c';x.fillStyle=shade(c,-.42);x.fillRect(0,0,W,W);const C=[shade(c,-.28),shade(c,-.14),c,shade(c,.16),shade(c,.34)];x.lineWidth=1;
for(let i=0;i<4200;i++){const X=rnd()*W,Y=rnd()*W,a=rnd()*6.28,l=3+rnd()*7;if(Math.sin(X*.045+1)*Math.sin(Y*.05+2)>.78&&rnd()<.8)continue;x.strokeStyle=C[Math.floor(rnd()*5)];x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();}}
});
Object.assign(WALL,{
// 穀倉裡：原木色的直木板，木頭色的柱子、橫桿和斜撐；少數地方留著斑駁的黑藍色油漆，大部分已經褪回木頭的顏色
barnwood(x,W,H,c){c=c||'#9c7248';const cf=(WSIDE==='L'?RM.wallL:RM.wallB)||{},pc=cf.pc||'#1c3a62',u=9;
for(let X=0;X<W;X+=u){const b=shade(c,(rnd()-.5)*.2);x.fillStyle=b;x.fillRect(X,0,u-1,H);for(let k=0;k<3;k++){x.fillStyle=shade(b,-.12);x.fillRect(X+1+rnd()*(u-3),0,1,H);}
if(rnd()<.35){x.fillStyle=shade(b,-.35);x.beginPath();x.ellipse(X+u/2,rnd()*H,1.5,2.5,0,0,7);x.fill();}x.fillStyle=shade(c,-.62);x.fillRect(X+u-1,0,1,H);
if(rnd()<.3){const y0=rnd()*H*.75,h=12+rnd()*34;for(let Y=y0;Y<y0+h;Y++){const e=Math.min(Y-y0,y0+h-Y)/8;for(let k=0;k<u-1;k++)if(rnd()<.25+e*.55&&rnd()<.82){x.fillStyle=rnd()<.8?pc:shade(pc,.14);x.fillRect(X+k,Y,1,1);}}}}
for(let i=0;i<W*H/60;i++){x.fillStyle=rnd()<.5?'rgba(40,24,10,.16)':'rgba(255,220,160,.1)';x.fillRect(Math.floor(rnd()*W),Math.floor(rnd()*H),1,2+rnd()*4);}
const bm=shade(c,-.24),hi=shade(c,.12),lo=shade(c,-.6),hb=(y,h)=>{x.fillStyle=bm;x.fillRect(0,y,W,h);x.fillStyle=hi;x.fillRect(0,y,W,1);x.fillStyle=lo;x.fillRect(0,y+h,W,1);for(let i=0;i<W/8;i++){x.fillStyle=shade(bm,-.14);x.fillRect(rnd()*W,y+1+rnd()*(h-2),4+rnd()*10,1);}};
const n=Math.max(1,Math.round(W/50)),pw=W/n,ym=Math.round(H*.5);x.strokeStyle=lo;for(let i=0;i<n;i++){const s=i%2?1:0,A=[i*pw+(s?pw-2:2),ym],B=[i*pw+(s?2:pw-2),H-5];x.strokeStyle=lo;x.lineWidth=7;x.beginPath();x.moveTo(A[0],A[1]+1);x.lineTo(B[0],B[1]+1);x.stroke();x.strokeStyle=bm;x.lineWidth=5;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.stroke();}
hb(0,6);hb(ym-3,6);hb(H-7,7);for(let i=0;i<=n;i++){const X=Math.round(Math.min(W-6,Math.max(0,i*pw-3)));x.fillStyle=lo;x.fillRect(X-1,0,8,H);x.fillStyle=bm;x.fillRect(X,0,6,H);x.fillStyle=hi;x.fillRect(X,0,1,H);for(let k=0;k<10;k++){x.fillStyle=shade(bm,-.15);x.fillRect(X+1+rnd()*4,rnd()*H,1,5+rnd()*12);}}}
});
// ===== v2.1 雜貨店、地下避難所、包廂房、燒臘店積木 =====
const cf0=()=>(WSIDE==='L'?RM.wallL:RM.wallB)||{};
Object.assign(OD,{citywin:[5,4.9,.1],pvcdoor:[2,3.6,0]});
Object.assign(FLOOR,{
// 燒臘店的白色方磚：磚縫發黑，一灘灘半透明的黃褐色油漬，上面有反光；oil 是油漬多寡
oiltile(x,W,c){c=c||'#e6e8e2';const n=14,u=W/n;x.fillStyle='#8c8a7c';x.fillRect(0,0,W,W);for(let j=0;j<n;j++)for(let i=0;i<n;i++){x.fillStyle=rnd()<.04?shade(c,-.16):shade(c,(rnd()-.6)*.07);x.fillRect(Math.round(i*u)+1,Math.round(j*u)+1,Math.ceil(u)-2,Math.ceil(u)-2);}
const k=Math.round(16*((RM.floor||{}).oil==null?1:RM.floor.oil));for(let i=0;i<k;i++){const X=rnd()*W,Y=rnd()*W,r=7+rnd()*17;for(let q=0;q<5;q++){x.fillStyle=q?'rgba(120,84,26,.17)':'rgba(70,46,16,.22)';x.beginPath();x.ellipse(X+(rnd()-.5)*r,Y+(rnd()-.5)*r*.8,r*(.35+rnd()*.5),r*(.25+rnd()*.4),rnd()*3,0,7);x.fill();}x.fillStyle='rgba(255,250,214,.75)';x.fillRect(X-r*.3,Y-r*.2,3+rnd()*5,1);x.fillRect(X,Y+r*.1,2+rnd()*3,1);for(let q=0;q<5;q++){x.fillStyle='rgba(84,56,18,.4)';x.fillRect(X+(rnd()-.5)*r*2.6,Y+(rnd()-.5)*r*2.6,2,2);}}},
// 老雜貨店的塑膠地磚：米白和灰綠的格子，走道中間被踩得發黃
storetile(x,W,c){c=c||'#7c8676';const n=10,u=W/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){x.fillStyle=shade((i+j)%2?c:'#c8c2aa',(rnd()-.5)*.08);x.fillRect(i*u,j*u,u,u);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(i*u,j*u,u,1);x.fillRect(i*u,j*u,1,u);}for(let i=0;i<34;i++){x.fillStyle=i%3?'rgba(70,56,30,.1)':'rgba(20,20,20,.14)';x.beginPath();x.ellipse(rnd()*W,rnd()*W,5+rnd()*22,3+rnd()*11,rnd()*3,0,7);x.fill();}x.strokeStyle='rgba(30,26,20,.35)';x.lineWidth=1;for(let i=0;i<14;i++){const X=rnd()*W,Y=rnd()*W;x.beginPath();x.moveTo(X,Y);x.lineTo(X+8+rnd()*16,Y+(rnd()-.5)*8);x.stroke();}}
});
Object.assign(WALL,{
// 小鎮雜貨店：泛黃的米色牆、一紅一綠的腰帶、下半段直條木壁板
grocery(x,W,H,c){c=c||'#cdc09a';x.fillStyle=c;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,'rgba(70,52,24,.4)');g.addColorStop(1,'rgba(70,52,24,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.5);for(let i=0;i<7;i++){x.fillStyle='rgba(110,82,36,.13)';x.fillRect(rnd()*W,0,2+rnd()*7,H*(.1+rnd()*.35));}specks(x,W,H,'rgba(60,44,20,.12)',260);
const y=H-40;x.fillStyle='#8a2e26';x.fillRect(0,y-9,W,3);x.fillStyle='#3e6a4a';x.fillRect(0,y-5,W,3);for(let X=0;X<W;X+=6){x.fillStyle=shade('#6e5236',(rnd()-.5)*.14);x.fillRect(X,y,5,40);x.fillStyle='#3a281a';x.fillRect(X+5,y,1,40);}x.fillStyle='#8a6a48';x.fillRect(0,y,W,2);x.fillStyle='#2e2018';x.fillRect(0,H-6,W,6);},
// 地下避難所：一格格灌漿的水泥，鋼骨和鉚釘，往下流的鏽水和潮濕的黴斑；txt 是噴漆編號
bunker(x,W,H,c){c=c||'#7a7c70';const cf=cf0();for(let Y=0;Y<H;Y+=24)for(let X=0;X<W;X+=40){x.fillStyle=shade(c,(rnd()-.5)*.13);x.fillRect(X,Y,40,24);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(X,Y+23,40,1);x.fillRect(X+39,Y,1,24);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X+5,Y+5,2,2);x.fillRect(X+33,Y+5,2,2);}specks(x,W,H,'rgba(0,0,0,.14)',700);specks(x,W,H,'rgba(255,255,240,.08)',300);
for(let i=0;i<9;i++){const X=rnd()*W,Y=rnd()*H*.4,l=18+rnd()*50,g=x.createLinearGradient(0,Y,0,Y+l);g.addColorStop(0,'rgba(116,58,24,.6)');g.addColorStop(1,'rgba(116,58,24,0)');x.fillStyle=g;x.fillRect(X,Y,1+rnd()*4,l);}
for(let i=0;i<26;i++){x.fillStyle='rgba(24,38,24,.17)';x.beginPath();x.ellipse(rnd()*W,H-rnd()*20,5+rnd()*15,3+rnd()*10,0,0,7);x.fill();}
for(let X=66;X<W;X+=67){x.fillStyle='#4e463c';x.fillRect(X,0,7,H);x.fillStyle='#6e6252';x.fillRect(X,0,2,H);x.fillStyle='#2a241e';for(let Y=5;Y<H;Y+=12)x.fillRect(X+3,Y,2,2);}x.fillStyle='#4e463c';x.fillRect(0,0,W,6);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,H-5,W,5);
if(cf.txt){x.fillStyle='rgba(226,184,60,.8)';x.font='bold 17px "Courier New",monospace';x.textAlign='center';x.fillText(cf.txt,W*(cf.tx==null?.5:cf.tx),H*.55);}},
// 便宜的包廂：暗紅油漆一片片剝落，露出灰泥，更深的地方露出磚頭；水漬從天花板流下來
peeling(x,W,H,c){c=c||'#8a3a3e';x.fillStyle=c;x.fillRect(0,0,W,H);specks(x,W,H,shade(c,-.2),600);const B=[];for(let i=0;i<24;i++)B.push([rnd()*W,rnd()*H,4+rnd()*15,rnd()*9]);
for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){let v=0;for(const b of B){const dx=X-b[0],dy=(Y-b[1])*.8;if(Math.abs(dx)>27||Math.abs(dy)>27)continue;const a=Math.atan2(dy,dx);v=Math.max(v,b[2]*(1+.24*Math.sin(a*3+b[3])+.16*Math.sin(a*7+b[3]*2))-Math.hypot(dx,dy));}if(v<=0)continue;
if(v<1.2)x.fillStyle=shade(c,.34);else if(v<7.5)x.fillStyle=(X*7+Y*13)%11<2?'#a09684':'#b8ae9a';else{const j=Math.floor(Y/5),o=(X+(j%2)*5)%10;x.fillStyle=Y%5===0||o===0?'#8c8274':j%3?'#8a4a36':'#7a3e2e';}x.fillRect(X,Y,1,1);}
for(let i=0;i<8;i++){x.fillStyle='rgba(40,24,14,.2)';x.fillRect(rnd()*W,0,3+rnd()*9,H*(.2+rnd()*.5));}x.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<30;i++){x.beginPath();x.ellipse(rnd()*W,H-rnd()*9,4+rnd()*10,2+rnd()*6,0,0,7);x.fill();}x.fillStyle='#3a2420';x.fillRect(0,H-6,W,6);},
// 八十年代的港式燒臘店：白色小方磚貼到七分高，一條綠磚腰帶，上面是被油煙燻黃的白牆
hktile(x,W,H,c){c=c||'#e4eae6';const tc=cf0().tc||'#3a7a5e';x.fillStyle='#d8d0b4';x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,34);g.addColorStop(0,'rgba(120,86,34,.5)');g.addColorStop(1,'rgba(120,86,34,.1)');x.fillStyle=g;x.fillRect(0,0,W,34);const y0=33;x.fillStyle='#9a9c8e';x.fillRect(0,y0,W,H-y0);for(let Y=y0;Y<H;Y+=8)for(let X=0;X<W;X+=8){const r=(Y-y0)/8;x.fillStyle=r===0||r===7?shade(tc,(rnd()-.5)*.14):shade(c,(rnd()-.6)*.08);x.fillRect(X,Y+1,7,7);if(rnd()<.03){x.fillStyle='rgba(60,50,30,.35)';x.fillRect(X+2,Y+2,1,5);}}
for(let i=0;i<10;i++){const X=rnd()*W,l=12+rnd()*40;x.fillStyle='rgba(150,104,32,.24)';x.fillRect(X,y0-6,2+rnd()*3,l);}for(let i=0;i<18;i++){x.fillStyle='rgba(90,70,36,.13)';x.beginPath();x.ellipse(rnd()*W,H-rnd()*14,6+rnd()*14,3+rnd()*8,0,0,7);x.fill();}x.fillStyle='#5a6a62';x.fillRect(0,H-4,W,4);}
});
Object.assign(OPEN,{
// 落地玻璃窗外的都市夜景：三層高樓、成排的窗燈（偶爾亮暗）、直式霓虹招牌、頂樓航空警示燈、底下的車流
citywin(x,e,X,Y,w,h,o){const fc=o.fc||'#26222a';x.fillStyle=fc;x.fillRect(X-4,Y-4,w+8,h+8);const isL=WSIDE==='L',H=121,K=2,cw=w*K,ch=h*K,[bc,b]=cvs(cw,ch),[cc,q]=cvs(cw,ch),tx=T(cc),cx=X+w/2,wx=isL?-4.97:cx/PXU-5,wz=isL?Z1-cx/PXU:-4.97,wy=F+(H-Y-h/2)/PXU;plane(w/PXU,h/PXU,new THREE.MeshBasicMaterial({map:tx}),[wx,wy,wz],isL?Math.PI/2:0);
const sky=o.c||'#101a3c',g=b.createLinearGradient(0,0,0,ch);g.addColorStop(0,shade(sky,-.45));g.addColorStop(.5,sky);g.addColorStop(.8,'#5c3a6a');g.addColorStop(1,'#b0604e');b.fillStyle=g;b.fillRect(0,0,cw,ch);b.fillStyle='#dfe4ff';for(let i=0;i<26;i++)b.fillRect(Math.floor(rnd()*cw),Math.floor(rnd()*ch*.4),1,1);
const TW=[],RED=[],NE=[],WC=['#ffd88a','#ffe9b8','#9ad0ff','#ffb060'],NC=['#ff3a8a','#3ae0ff','#ffd03a','#5aff8a','#ff5a3a'];
[[.36,.36,9,14,'#2c2c58',.28],[.5,.34,15,16,'#1a1a3c',.36],[.72,.24,20,20,'#0c0c20',.42]].forEach((l,n)=>{let bx0=-rnd()*10;while(bx0<cw){const bw=Math.round(l[2]+rnd()*l[3]),top=Math.round(ch*(l[0]+(rnd()-.45)*l[1]));b.fillStyle=l[4];b.fillRect(bx0,top,bw,ch-top);b.fillStyle=shade(l[4],.16);b.fillRect(bx0,top,1,ch-top);if(rnd()<.5){b.fillStyle=l[4];b.fillRect(bx0+bw/2-1,top-8,2,8);RED.push([Math.round(bx0+bw/2-1),top-9,rnd()*6]);}
for(let yy=top+3;yy<ch-2;yy+=4)for(let xx=Math.round(bx0)+2;xx<bx0+bw-2;xx+=3+(n>1?1:0)){if(rnd()>l[5])continue;const k=WC[Math.floor(rnd()*4)];b.fillStyle=n?k:shade(k,-.35);b.fillRect(xx,yy,n>1?2:1,2);if(rnd()<.06)TW.push([xx,yy,n>1?2:1,l[4],rnd()*30]);}
if(n&&rnd()<.6)NE.push([Math.round(bx0+bw*.3),top+6+Math.floor(rnd()*14),5,16+Math.floor(rnd()*18),NC[Math.floor(rnd()*5)],rnd()*6]);bx0+=bw+(rnd()<.3?3:0);}});
const pl=new THREE.PointLight(o.lc||'#7a8cff',.7,6,1.5);pl.position.set(isL?-3.8:wx,wy-.8,isL?wz:-3.8);DEF.add(pl);const cars=Array.from({length:7},(_,i)=>[rnd(),i%2,.05+rnd()*.06]),np=Math.max(2,Math.round(w/34));let acc=-1;
ANIM.push(t=>{if(t-acc<.12)return;acc=t;q.drawImage(bc,0,0);TW.forEach(k=>{if(Math.sin(t*.35+k[4])<0){q.fillStyle=k[3];q.fillRect(k[0],k[1],k[2],2);}});NE.forEach((k,i)=>{const on=i%4||Math.sin(t*9+k[5])>-.5;q.globalAlpha=on?.2:.05;q.fillStyle=k[4];q.fillRect(k[0]-3,k[1]-3,k[2]+6,k[3]+6);q.globalAlpha=on?1:.25;q.fillRect(k[0],k[1],k[2],k[3]);q.fillStyle='#1a0e1c';for(let y=2;y<k[3]-2;y+=5)q.fillRect(k[0]+1,k[1]+y,3,3);q.globalAlpha=1;});
RED.forEach(k=>{if(Math.sin(t*2.4+k[2])>0){q.fillStyle='#ff3a2a';q.fillRect(k[0],k[1],2,2);}});cars.forEach(k=>{const u=(k[0]+t*k[2])%1,px=k[1]?u*cw:cw-u*cw;q.fillStyle=k[1]?'#ff5a3a':'#fff0c0';q.fillRect(Math.round(px),ch-4-k[1]*3,3,2);});
q.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<np;i++){const a=i*cw/np;q.beginPath();q.moveTo(a+6,ch);q.lineTo(a+26,0);q.lineTo(a+34,0);q.lineTo(a+14,ch);q.fill();}q.fillStyle=fc;for(let i=1;i<np;i++)q.fillRect(Math.round(i*cw/np)-2,0,4,ch);q.fillRect(0,Math.round(ch*.74),cw,3);tx.needsUpdate=true;});},
// 防止冷氣跑掉的塑膠幕簾：門框外是夜裡的街道，一條條半透明的厚塑膠片輕輕晃
pvcdoor(x,e,X,Y,w,h,o){const isL=WSIDE==='L',H=121,fc=o.fc||'#8e989a';x.fillStyle=fc;x.fillRect(X-4,Y-5,w+8,h+5);x.fillStyle=o.c||'#141a30';x.fillRect(X,Y,w,h);const NC=['#ff4a5a','#ffd04a','#4ae0c8','#ff8ad0'];for(let i=0;i<9;i++){x.fillStyle=e.fillStyle=NC[i%4];const a=X+2+rnd()*(w-9),b=Y+5+rnd()*h*.45,k=2+rnd()*3,l=4+rnd()*9;x.fillRect(a,b,k,l);e.fillRect(a,b,k,l);}x.fillStyle='#2c2c3a';x.fillRect(X,Y+h*.72,w,h*.28);x.fillStyle='rgba(255,180,90,.35)';for(let i=0;i<8;i++)x.fillRect(X+rnd()*(w-5),Y+h*.74+rnd()*h*.2,5,1);
const g=new THREE.Group();g.position.set(isL?-4.82:(X+w/2)/PXU-5,F+(H-Y)/PXU,isL?Z1-(X+w/2)/PXU:-4.82);if(isL)g.rotation.y=Math.PI/2;DEF.add(g);const ww=w/PXU,hh=h/PXU,n=Math.max(5,Math.round(ww/.28)),sw=ww/n,ST=[];add(new THREE.BoxGeometry(ww+.3,.16,.2),M('#a8b0b2'),g,[0,.02,0]);
for(let i=0;i<n;i++){const p=new THREE.Group();p.position.set(-ww/2+(i+.5)*sw,-.05,(i%2)*.05);g.add(p);const L0=hh-.1-(i%3)*.05;add(new THREE.PlaneGeometry(sw*1.12,L0),new THREE.MeshBasicMaterial({color:i%2?'#cfe6dc':'#e2f2ec',transparent:true,opacity:.36,depthWrite:false,side:THREE.DoubleSide}),p,[0,-L0/2,0]);add(new THREE.PlaneGeometry(.035,L0),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}),p,[-sw*.46,-L0/2,.01]);ST.push(p);}
ANIM.push(t=>ST.forEach((p,i)=>{p.rotation.x=-.05-.05*Math.sin(t*1.3-i*.55)-.03*Math.sin(t*3.1+i);p.rotation.z=.015*Math.sin(t*1.7+i);}));}
});
// 地板與牆
const trimC=RM.trim||'#8a6440',MTR=M(trimC),MTRd=M(shade(trimC,-.3));
// v2.0 exit.reveal.k='hatch'：先把井口的洞挖好、用原本的地板蓋住（HT.plug），房間完成時才掀開；沒寫的房間和以前完全一樣
const HT=(function(){const r=(ROOM.exit||{}).reveal||{};if(r.k!=='hatch'||r.show===false)return null;const R=r.r||.9,x=r.x||0,z=r.z||0,tr=r.kind==='trapdoor',P=[];
if(tr)P.push([x-R,z-R],[x+R,z-R],[x+R,z+R],[x-R,z+R]);else for(let i=0;i<20;i++){const a=i/20*Math.PI*2;P.push([x+Math.cos(a)*R,z+Math.sin(a)*R]);}return{x,z,r:R,trap:tr,P,plug:null};})();
const hole=h=>{const q=new THREE.Path();h.P.forEach((v,i)=>i?q.lineTo(v[0],-v[1]):q.moveTo(v[0],-v[1]));q.closePath();return q;};
function slab(x0,y0,z0,x1,y1,z1,mat){if(!HT)return bx(x0,y0,z0,x1,y1,z1,mat);const s=new THREE.Shape();s.moveTo(x0,-z1);s.lineTo(x1,-z1);s.lineTo(x1,-z0);s.lineTo(x0,-z0);s.closePath();s.holes.push(hole(HT));const m=add(new THREE.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false}),mat,null,[0,y0,0]);m.rotation.x=-Math.PI/2;return m;}
slab(-5.5,-.9,-5.5,X1+.5,0,Z1+.5,MTRd);bx(-5.55,-.95,-5.55,X1+.55,-.85,Z1+.55,M('#1a1614'));
// v0.9 凹陷：track、swimpool、lilypond 所在的地板會挖出一個坑，坑裡的道具一起往下沉
const PITK={track:.33,swimpool:.33,lilypond:.3,onsen:.45};
const PITS=(RM.props||[]).filter(o=>PITK[o.k]).map(o=>{const q=Math.abs(Math.round((o.ry||0)/(Math.PI/2)))%2,sc=o.s||1,w=(o.w||(o.k==='track'?10:o.k==='swimpool'?5:o.k==='onsen'?4:3))*sc,d=(o.d||(o.k==='track'?2.4:o.k==='swimpool'?3:o.k==='onsen'?2.6:2))*sc,hw=(q?d:w)/2,hd=(q?w:d)/2,x=o.x||0,z=o.z||0;return{o,pd:PITK[o.k],x0:Math.max(-4.98,x-hw),x1:Math.min(X1-.02,x+hw),z0:Math.max(-4.98,z-hd),z1:Math.min(Z1-.02,z+hd)};});
const PDM=PITS.reduce((m,p)=>Math.max(m,p.pd),0);
(function(){const fl=RM.floor||{k:'wood'},[c,x]=cvs(320,320);(FLOOR[fl.k]||FLOOR.wood)(x,320,fl.c);
const ft=T(c);ft.repeat.set(RW/10,RD/10);ft.offset.set(0,1-RD/10);
if(!PITS.length&&!HT){bx(-5,0,-5,X1,F,Z1,MTR);plane(RW,RD,M('#ffffff',{map:ft}),[(X1-5)/2,F+.002,(Z1-5)/2],0,-Math.PI/2);return;}
slab(-5,-.85,-5,X1,F-PDM,Z1,MTR);const sh=new THREE.Shape();sh.moveTo(-5,-Z1);sh.lineTo(X1,-Z1);sh.lineTo(X1,5);sh.lineTo(-5,5);sh.lineTo(-5,-Z1);
PITS.forEach(p=>{const h=new THREE.Path();h.moveTo(p.x0,-p.z1);h.lineTo(p.x1,-p.z1);h.lineTo(p.x1,-p.z0);h.lineTo(p.x0,-p.z0);h.lineTo(p.x0,-p.z1);sh.holes.push(h);});if(HT)sh.holes.push(hole(HT));
if(PDM){const sl=add(new THREE.ExtrudeGeometry(sh,{depth:PDM,bevelEnabled:false}),MTR,null,[0,F-PDM,0]);sl.rotation.x=-Math.PI/2;}
const flat=sp=>{const fg=new THREE.ShapeGeometry(sp),uv=fg.attributes.uv,ps=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+5)/10,(ps.getY(i)+5)/10);
const fm=add(fg,M('#ffffff',{map:T(c)}),null,[0,F+.002,0]);fm.rotation.x=-Math.PI/2;return fm;};flat(sh);if(HT)HT.plug=flat(new THREE.Shape(HT.P.map(v=>new THREE.Vector2(v[0],-v[1]))));
PITS.forEach(p=>{const k=p.o.k,wc=k==='track'?'#3a3430':k==='swimpool'?(p.o.rim==='zellige'?'#1e6a5e':shade(p.o.c||'#3ae0e0',-.45)):k==='onsen'?shade(p.o.rc||'#7a7872',-.25):'#4a443a',wm=M(wc),y=F-p.pd/2+.001,h=p.pd,W=p.x1-p.x0,D=p.z1-p.z0,cx=(p.x0+p.x1)/2,cz=(p.z0+p.z1)/2;
plane(W,h,wm,[cx,y,p.z0+.003],0);plane(W,h,wm,[cx,y,p.z1-.003],Math.PI);plane(D,h,wm,[p.x0+.003,y,cz],Math.PI/2);plane(D,h,wm,[p.x1-.003,y,cz],-Math.PI/2);
if(k!=='track'){const lm=M(shade(wc,.25));[[cx,p.z0+.01,W,0],[cx,p.z1-.01,W,Math.PI]].forEach(q=>plane(q[2],.04,lm,[q[0],F-.02,q[1]],q[3]));}});})();
bx(-5,0,Z1-.15,X1,F+.12,Z1+.05,MTRd);bx(X1-.15,0,-5,X1+.05,F+.12,Z1+.05,MTRd);
bx(-5.45,0,-5.45,-5.0,6.4,Z1,MTRd);bx(-5.45,0,-5.45,X1,6.4,-5.0,MTRd);
const OPS=RM.openings||[],DECS=RM.deco||[];
wallMesh('L',RM.wallL||{k:'plaster'},OPS.filter(o=>o.wall==='L'),DECS.filter(o=>o.wall==='L'));
wallMesh('B',RM.wallB||{k:'plaster'},OPS.filter(o=>o.wall==='B'),DECS.filter(o=>o.wall==='B'));
if(RM.posts!==false){const pp=L=>{const n=Math.max(1,Math.round(L/3.3)),a=[];for(let i=0;i<=n;i++)a.push(-5+i*(L-.3)/n);return a;};pp(RD).forEach(z=>bx(-5.02,0,z,-4.86,6.4,z+.3,MTR));pp(RW).forEach(xx=>bx(xx,0,-5.02,xx+.3,6.4,-4.86,MTR));}
bx(-5.1,6.1,-5.1,-4.8,6.45,Z1+.05,MTR);bx(-5.1,6.1,-5.1,X1+.05,6.45,-4.8,MTR);
// --- 道具 ---
const PROP={
lowtable(o){const w=o.w||2.4,d=o.d||1.6,c=M(o.c||'#c4925e'),k=M(shade(o.c||'#c4925e',-.3));bx(-w/2,.62,-d/2,w/2,.8,d/2,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const X=p[0]*(w/2-.15),Z=p[1]*(d/2-.15);bx(X-.07,0,Z-.07,X+.07,.62,Z+.07,k);});},
table(o){const w=o.w||2.4,d=o.d||1.4,c=M(o.c||'#6a4a30'),k=M(shade(o.c||'#6a4a30',-.3));bx(-w/2,1.38,-d/2,w/2,1.5,d/2,c);if(o.cloth)bx(-w/2-.05,1.2,-d/2-.05,w/2+.05,1.52,d/2+.05,M(o.cloth));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const X=p[0]*(w/2-.12),Z=p[1]*(d/2-.12);bx(X-.06,0,Z-.06,X+.06,1.38,Z+.06,k);});},
desk(o){const w=o.w||2.2,d=o.d||1.1,c=M(o.c||'#5a3c26'),k=M(shade(o.c||'#5a3c26',-.3));bx(-w/2,1.35,-d/2,w/2,1.47,d/2,c);bx(w/2-.8,0,-d/2+.05,w/2-.05,1.35,d/2-.05,k);[0,1,2].forEach(i=>bx(w/2-.75,.15+i*.4,d/2-.04,w/2-.1,.48+i*.4,d/2-.02,c));bx(-w/2+.05,0,-d/2+.05,-w/2+.17,1.35,-d/2+.17,k);bx(-w/2+.05,0,d/2-.17,-w/2+.17,1.35,d/2-.05,k);},
chair(o){const c=M(o.c||'#5a3c26');bx(-.4,.8,-.4,.4,.9,.4,c);bx(-.4,.9,-.4,.4,1.9,-.32,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*.33-.05,0,p[1]*.33-.05,p[0]*.33+.05,.8,p[1]*.33+.05,c));},
cushion(o){bx(-.55,0,-.55,.55,.16,.55,M(o.c||'#7f9a6e'));},
bed(o){const c=M(o.c||'#7a2632');bx(-1,0,-1.7,1,.55,1.7,M('#4a3424'));bx(-.95,.55,-1.65,.95,.8,1.65,M('#efe6d2'));bx(-1,.75,-.6,1,.85,1.7,c);bx(-.6,.8,-1.55,.6,1.0,-1.0,M('#f6f2e8'));bx(-1,0,-1.85,1,1.8,-1.7,M('#4a3424'));},
futon(o){bx(-.9,0,-1.6,.9,.16,1.6,M('#f2ede0'));bx(-.92,.12,-.6,.92,.26,1.62,M(o.c||'#4a5a7a'));bx(-.45,.16,-1.5,.45,.32,-1.05,M('#efe6d2'));},
bookshelf(o){const w=o.w||2,h=o.h||3.6,d=.7,c=M(o.c||'#5a3c26');bx(-w/2,0,-d/2,w/2,.1,d/2,c);bx(-w/2,h-.1,-d/2,w/2,h,d/2,c);bx(-w/2,0,-d/2,-w/2+.1,h,d/2,c);bx(w/2-.1,0,-d/2,w/2,h,d/2,c);bx(-w/2,0,-d/2,w/2,h,-d/2+.06,c);const n=4,sh=(h-.1)/n;for(let s=0;s<n;s++){const y=.1+s*sh;if(s)bx(-w/2,y-.05,-d/2,w/2,y,d/2,c);let X=-w/2+.12;while(X<w/2-.25){const bw=.1+rnd()*.12,bh=sh*(.55+rnd()*.35);if(rnd()<.85)bx(X,y,-.25,X+bw,y+bh,.25,M(['#5c6f5a','#8a5a3a','#3e4a5c','#a08a5a','#6d3a3a','#2f3a2f'][Math.floor(rnd()*6)]));X+=bw+.01;}}},
cabinet(o){const w=o.w||1.8,h=o.h||1.8,d=.8,c=o.c||'#7a4a2a',m=M(c),k=M(shade(c,-.25));bx(-w/2,0,-d/2,w/2,h,d/2,m);const n=Math.max(2,Math.round(h/.45));for(let i=0;i<n;i++){const y0=.06+i*(h-.1)/n,y1=y0+(h-.1)/n-.06;bx(-w/2+.06,y0,d/2,w/2-.06,y1,d/2+.03,k);bx(-.12,(y0+y1)/2-.03,d/2+.03,.12,(y0+y1)/2+.03,d/2+.06,M('#2a2420'));}},
chest(o){const c=M(o.c||'#6a4a30'),b=M('#2a2420');bx(-.7,0,-.45,.7,.75,.45,c);bx(-.72,.75,-.47,.72,.9,.47,c);[-.4,.4].forEach(X=>bx(X-.05,0,-.485,X+.05,.92,.485,b));bx(-.08,.6,.45,.08,.78,.5,M('#c9a54a'));},
crate(o){const c=o.c||'#9a7a4a';bx(-.5,0,-.5,.5,1,.5,M(c));const k=M(shade(c,-.3));[0,.45,.9].forEach(y=>bx(-.52,y,.5,.52,y+.1,.52,k));bx(-.52,0,.5,-.42,1,.52,k);bx(.42,0,.5,.52,1,.52,k);},
barrel(o){const c=M(o.c||'#7a5230');add(new THREE.CylinderGeometry(.45,.4,1.2,10),c,null,[0,.6,0]);[.15,1.05].forEach(y=>add(new THREE.CylinderGeometry(.47,.47,.07,10),M('#2a2420'),null,[0,y,0]));},
andon(o){const pd=DEF,g=DEF;bx(-.3,0,-.3,.3,.08,.3,M('#6b4a30'));const MPA=M('#ffe2a8',{e:'#ffb850'});GLOW.push(MPA);[0,1,2,3].forEach(i=>{const a=i*Math.PI/2;plane(.56,.95,MPA,[Math.cos(a)*.31,.6,Math.sin(a)*.31],-a+Math.PI/2);});[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>bx(p[0]-.035,0,p[1]-.035,p[0]+.035,1.12,p[1]+.035,M('#6b4a30')));const pl=new THREE.PointLight(o.lc||'#ffc070',.6,6,1.6);pl.position.set(0,.6,0);g.add(pl);lamps.push(pl);},
candle(o){const n=o.n||1;for(let i=0;i<n;i++){const X=(i-(n-1)/2)*.3;cyl(V(X,0,0),V(X,.9,0),.06,.03,M('#2a2420'));cyl(V(X,.9,0),V(X,1.2,0),.045,.045,M('#efe6d2'));const fm=M('#ffd27a',{e:'#ffb040'});GLOW.push(fm);sph(.04,fm,null,[X,1.27,0],[1,1.6,1]);}const pl=new THREE.PointLight(o.lc||'#ffb060',.6,5,1.6);pl.position.set(0,1.3,0);DEF.add(pl);lamps.push(pl);},
lamp(o){add(new THREE.CylinderGeometry(.25,.3,.12,8),M('#3a3030'),null,[0,.06,0]);cyl(V(0,.1,0),V(0,1.6,0),.04,.04,M('#3a3030'));const gm=M('#ffe6b0',{e:'#ffc060'});GLOW.push(gm);add(new THREE.CylinderGeometry(.16,.2,.4,8),gm,null,[0,1.8,0]);add(new THREE.ConeGeometry(.24,.2,8),M('#3a3030'),null,[0,2.1,0]);const pl=new THREE.PointLight(o.lc||'#ffc070',.6,6,1.6);pl.position.set(0,1.8,0);DEF.add(pl);lamps.push(pl);},
lantern(o){const s=M('#9c9c95');add(new THREE.CylinderGeometry(.35,.4,.2,6),s,null,[0,.1,0]);cyl(V(0,.2,0),V(0,1.1,0),.12,.12,s);bx(-.32,1.1,-.32,.32,1.2,.32,s);const gm=M('#ffe2a8',{e:'#ffb850'});GLOW.push(gm);bx(-.22,1.2,-.22,.22,1.6,.22,gm);add(new THREE.ConeGeometry(.5,.35,6),s,null,[0,1.78,0]);const pl=new THREE.PointLight(o.lc||'#ffc070',.6,5,1.6);pl.position.set(0,1.4,0);DEF.add(pl);lamps.push(pl);},
plant(o){add(new THREE.CylinderGeometry(.25,.2,.45,8),M(o.c||'#6d7c74'),null,[0,.22,0]);for(let i=0;i<7;i++)sph(.18,M(i%2?'#5f8a45':'#86ad5c'),null,[Math.sin(i*2.4)*.18,.6+i*.07,Math.cos(i*2.4)*.18]);},
bush(o){for(let i=0;i<7;i++)sph(.2,M(i%2?'#5f8a45':'#86ad5c'),null,[Math.sin(i*2.4)*.3,.18+i*.06,Math.cos(i*2.4)*.3],[1,1.1,1]);},
rock(o){const r=o.r||.4,m=add(new THREE.IcosahedronGeometry(r,0),M(o.c||(rnd()<.5?'#9c9c95':'#7c7c76')),null,[0,r*.45,0],[1,.75,1]);m.rotation.set(rnd(),rnd()*3,rnd());},
altar(o){const k=M('#1c1614'),g=M('#c9a54a');bx(-.8,0,-.4,.8,2.2,.4,k);bx(-.65,.6,.38,.65,2.0,.41,M('#3a2a14'));bx(-.4,1.0,.3,.4,1.6,.4,g);add(new THREE.ConeGeometry(.15,.3,6),g,null,[0,1.75,.3]);bx(-.9,2.2,-.45,.9,2.3,.45,k);},
statue(o){const s=M(o.c||'#8c8c86');add(new THREE.CylinderGeometry(.4,.45,.3,8),s,null,[0,.15,0]);sph(.3,s,null,[0,.75,0],[1,1.4,.9]);sph(.22,s,null,[0,1.3,0]);add(new THREE.ConeGeometry(.28,.3,8),M('#b02a1a'),null,[0,1.02,.05]);},
well(o){add(new THREE.CylinderGeometry(.75,.8,.8,12,1,true),M('#8c8c86'),null,[0,.4,0]);add(new THREE.CircleGeometry(.7,12),M('#0a1012'),null,[0,.5,0]).rotation.x=-Math.PI/2;add(new THREE.TorusGeometry(.75,.08,6,12),M('#7c7c76'),null,[0,.8,0]).rotation.x=Math.PI/2;},
rug(o){if(o.round){const r=o.r||2,col=o.c||'#2e6a6a',[c,x]=cvs(64,64);x.fillStyle=shade(col,-.25);x.fillRect(0,0,64,64);x.fillStyle=col;x.beginPath();x.arc(32,32,29,0,7);x.fill();x.strokeStyle=shade(col,.25);x.lineWidth=2;x.beginPath();x.arc(32,32,25,0,7);x.stroke();x.strokeStyle=shade(col,-.2);x.beginPath();x.arc(32,32,14,0,7);x.stroke();add(new THREE.CircleGeometry(r,32),M('#ffffff',{map:T(c)}),null,[0,.01,0]).rotation.x=-Math.PI/2;return;}const w=o.w||3,d=o.d||2,[c,x]=cvs(64,48);const col=o.c||'#7a2632';x.fillStyle=shade(col,-.3);x.fillRect(0,0,64,48);x.fillStyle=col;x.fillRect(4,4,56,40);x.strokeStyle='#c9a54a';x.strokeRect(7,7,50,34);plane(w,d,M('#ffffff',{map:T(c)}),[0,.01,0],0,-Math.PI/2);},
papers(o){for(let i=0;i<(o.n||5);i++){const m=bx(-.18,0,-.25,.18,.01,.25,M('#efe9da'));m.position.set((rnd()-.5)*(o.r||1),(o.y0||0)+i*.006,(rnd()-.5)*(o.r||1));m.rotation.y=rnd()*3;}},
bottles(o){['#3a5a3a','#5a3a2a','#2a3a5a'].forEach((c,i)=>{cyl(V(i*.18-.18,0,0),V(i*.18-.18,.3,0),.06,.06,M(c));cyl(V(i*.18-.18,.3,0),V(i*.18-.18,.42,0),.025,.025,M(c));});},
teapot(o){sph(.2,M(o.c||'#8fa58a'),null,[0,.17,0],[1,.85,1]);cyl(V(.17,.15,0),V(.32,.28,0),.04,.025,M(o.c||'#8fa58a'));bx(-.05,.32,-.05,.05,.36,.05,M(o.c||'#8fa58a'));if(o.steam){const st=(function(){const[c,x]=cvs(4,4);x.fillStyle='#fff';x.fillRect(1,0,2,4);x.fillRect(0,1,4,2);return T(c);})();const base=new THREE.Vector3();DEF.updateMatrixWorld();for(let i=0;i<8;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false,opacity:0}));room.add(sp);steam.push({sp,t:i/8,ox:rnd()*.2-.1,g:DEF});}}},
cups(o){[[-.25,0],[.25,0],[0,.25],[0,-.25]].forEach(p=>cyl(V(p[0],0,p[1]),V(p[0],.12,p[1]),.065,.075,M(o.c||'#f4ecd8')));},
katana(o){bx(-.6,0,-.15,.6,.08,.15,M('#2a2420'));[-.5,.5].forEach(X=>bx(X-.04,0,-.04,X+.04,.6,.04,M('#2a2420')));[.35,.57].forEach(y=>{const m=bx(-.7,y,-.03,.7,y+.05,.03,M('#1a1414'));});},
mirror(o){bx(-.45,0,-.15,.45,.1,.15,M('#4a3424'));bx(-.4,.1,-.06,.4,1.9,.06,M('#b08a3a'));const mm=M('#a9c0cc',{e:'#304050'});bx(-.33,.18,.06,.33,1.82,.07,mm);},
clock(o){bx(-.35,0,-.25,.35,2.6,.25,M(o.c||'#4a3424'));add(new THREE.CircleGeometry(.24,12),M('#efe6d2'),null,[0,2.15,.26]);bx(-.2,.6,.25,.2,1.6,.26,M('#2a1e14'));},
pillar(o){bx(-.2,0,-.2,.2,6.05,.2,M(o.c||trimC));},
stairs(o){const w=o.w||1.6,d=o.d||2.2;add(new THREE.PlaneGeometry(w,d),M('#050506'),null,[0,.012,0]).rotation.x=-Math.PI/2;for(let i=0;i<4;i++)bx(-w/2+.05,.013,-d/2+i*d/4,w/2-.05,.02,-d/2+i*d/4+.05,M(shade('#3a3632',-i*.15)));},
coffin(o){const c=M(o.c||'#3a2418');bx(-.5,0,-1.1,.5,.7,1.1,c);bx(-.52,.7,-1.12,.52,.8,1.12,M(shade(o.c||'#3a2418',.1)));bx(-.05,.8,-.5,.05,.82,.5,M('#c9a54a'));bx(-.25,.8,-.25,.25,.82,-.15,M('#c9a54a'));},
doll(o){add(new THREE.ConeGeometry(.18,.4,8),M(o.c||'#b02a2a'),null,[0,.2,0]);sph(.1,M('#f6eee6'),null,[0,.48,0]);sph(.11,M('#151515'),null,[0,.52,-.02],[1,1,.9]);},
pool(o){const r=o.r||1.4,wm=M(o.c||'#2f8fa6',{e:o.c||'#2f8fa6'});GLOW.push(wm);add(new THREE.CircleGeometry(r,16),wm,null,[0,.02,0]).rotation.x=-Math.PI/2;for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const m=add(new THREE.IcosahedronGeometry(.18+rnd()*.12,0),M('#6c6c66'),null,[Math.cos(a)*r,.08,Math.sin(a)*r]);m.rotation.set(rnd(),rnd(),rnd());}},
box(o){bx(-(o.w||1)/2,0,-(o.d||1)/2,(o.w||1)/2,o.h||1,(o.d||1)/2,M(o.c||'#7a5638'));}};
// 這些道具自己用 y 決定懸掛高度，擺放時不再墊高
const SELFY={whale:1,redlantern:1,chandelier:1,discoball:1,brasslamp:1,pendant:1,garland:1};
const PGS=[];// 擺好的道具 [群組, 設定]
function placeProp(o){if(!PROP[o.k])return null;const g=new THREE.Group(),px=o.x||0,pz=o.z||0,pt=(typeof PITS!=='undefined'?PITS:[]).find(p=>px>p.x0-.01&&px<p.x1+.01&&pz>p.z0-.01&&pz<p.z1+.01);o._pd=pt?pt.pd:0;g.position.set(px,F-o._pd+(SELFY[o.k]?0:(o.y||0)),pz);g.rotation.y=o.ry||0;g.scale.setScalar(o.s||1);room.add(g);const pd=DEF;DEF=g;PROP[o.k](o);DEF=pd;PGS.push([g,o]);return g;}
// ===== v0.3 題材道具 =====
function glowM(c,op){return new THREE.MeshBasicMaterial(op!=null?{color:c,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}:{color:c});}
function bz(x0,y0,za,x1,y1,zb,m){return bx(x0,y0,Math.min(za,zb),x1,y1,Math.max(za,zb),m);}
function canvasTex(w,h){const[c,x]=cvs(w,h);return[x,T(c)];}
Object.assign(PROP,{
// 溫室、花園
planter(o){const w=o.w||2.4,d=o.d||.8,h=o.h||.7;bx(-w/2,0,-d/2,w/2,h,d/2,M(o.c||'#7a5638'));bx(-w/2+.06,h-.02,-d/2+.06,w/2-.06,h+.02,d/2-.06,M('#4a3626'));const fc=o.fc||['#f4a0b0','#f0d860','#e8e0f0','#c86ad8'];for(let X=-w/2+.25;X<w/2-.1;X+=.35){sph(.2,M(rnd()<.5?'#5f8a45':'#86ad5c'),null,[X,h+.18,(rnd()-.5)*.2],[1,1.3,1]);if(rnd()<.6)sph(.08,M(fc[Math.floor(rnd()*fc.length)]),null,[X+(rnd()-.5)*.15,h+.42,(rnd()-.5)*.2]);}},
palm(o){const h=o.h||2.6;add(new THREE.CylinderGeometry(.35,.27,.6,8),M(o.c||'#b0663a'),null,[0,.3,0]);cyl(V(0,.5,0),V(.08,h,0),.09,.06,M('#7a5a3a'));for(let i=0;i<7;i++){const lf=new THREE.Group();lf.position.set(.08,h,0);lf.rotation.y=i/7*Math.PI*2;DEF.add(lf);const m=add(new THREE.BoxGeometry(.22,.04,1.1),M(i%2?'#4f8a3a':'#6aa84a'),lf,[0,-.2,.5]);m.rotation.x=.45;}},
flowers(o){add(new THREE.CylinderGeometry(.22,.16,.4,8),M(o.c||'#e8e0d0'),null,[0,.2,0]);const fc=o.fc||['#e0405a','#f0d860','#f4a0c0','#8a6ad8'];for(let i=0;i<6;i++){const a=i*2.4,r=.1+rnd()*.06,X=Math.sin(a)*r,Z=Math.cos(a)*r,Y=.6+rnd()*.35;cyl(V(0,.35,0),V(X,Y,Z),.015,.015,M('#4f7a3a'));sph(.08,M(fc[i%fc.length]),null,[X,Y,Z]);}},
// 美式 diner
counter(o){const w=o.w||4,d=o.d||.9,h=1.5,c=o.c||'#c8323a';bx(-w/2,0,-d/2,w/2,h-.1,d/2,M(c));bx(-w/2,.05,d/2,w/2,.25,d/2+.02,M('#d8dce0'));for(let X=-w/2+.2;X<w/2-.1;X+=.4)bx(X,.3,d/2,X+.04,h-.15,d/2+.02,M(shade(c,-.15)));bx(-w/2-.05,h-.1,-d/2-.08,w/2+.05,h,d/2+.08,M(o.top||'#f0ece2'));bx(-w/2-.05,h-.12,d/2+.08,w/2+.05,h-.02,d/2+.1,M('#c8ccd4'));},
stool(o){const ch=M('#c8ccd4');add(new THREE.CylinderGeometry(.3,.34,.06,10),ch,null,[0,.03,0]);cyl(V(0,.05,0),V(0,.95,0),.05,.05,ch);add(new THREE.CylinderGeometry(.36,.36,.12,12),M(o.c||'#c8323a'),null,[0,1.02,0]);add(new THREE.TorusGeometry(.3,.025,4,12),ch,null,[0,.45,0]).rotation.x=Math.PI/2;},
booth(o){const c=M(o.c||'#c8323a'),cd=M(shade(o.c||'#c8323a',-.2)),ch=M('#c8ccd4'),w=o.w||2;[-1,1].forEach(s=>{const z=s*1.15;bx(-w/2,0,z-.4,w/2,.75,z+.4,cd);bx(-w/2,.75,z-.4,w/2,.9,z+.4,c);bz(-w/2,.9,z+s*.28,w/2,2.1,z+s*.42,c);bz(-w/2-.01,2.05,z+s*.25,w/2+.01,2.15,z+s*.45,ch);});bx(-w/2+.1,1.38,-.5,w/2-.1,1.48,.5,M(o.top||'#f0ece2'));bx(-w/2+.08,1.34,-.52,w/2-.08,1.4,.52,ch);cyl(V(0,0,0),V(0,1.36,0),.07,.07,ch);},
jukebox(o){const c=M(o.c||'#8a3a2a'),tb=glowM('#ff6ad0');bx(-.55,0,-.35,.55,1.7,.35,c);add(new THREE.CylinderGeometry(.55,.55,.7,14),c,null,[0,1.7,0]).rotation.x=Math.PI/2;add(new THREE.TorusGeometry(.47,.05,6,16,Math.PI),tb,null,[0,1.7,.37]);[-1,1].forEach(s=>bx(s*.47-.05,.25,.35,s*.47+.05,1.7,.39,tb));bx(-.3,1.15,.35,.3,1.85,.37,glowM('#ffe8b0'));bx(-.35,.3,.35,.35,1.0,.37,M('#2a2020'));for(let y=.38;y<1;y+=.1)bx(-.33,y,.37,.33,y+.03,.38,M('#c8ccd4'));const pl=new THREE.PointLight('#ff6ad0',.7,5,1.6);pl.position.set(0,1.4,.8);DEF.add(pl);ANIM.push(t=>{tb.color.setHSL((t*.08)%1,.85,.6);pl.color.copy(tb.color);});},
// 鐘乳石洞窟
stalagmite(o){const h=o.h||2.4,c=o.c||'#a8a090',n=o.n||3;add(new THREE.IcosahedronGeometry(.6,0),M(shade(c,-.15)),null,[0,.1,0],[1,.35,1]);for(let i=0;i<n;i++){const s=i?.4+rnd()*.4:1,X=i?(rnd()-.5)*.9:0,Z=i?(rnd()-.5)*.9:0;add(new THREE.ConeGeometry(.45*s,h*s,7),M(shade(c,(rnd()-.5)*.2)),null,[X,h*s/2,Z]);}},
stalactite(o){const h=o.h||1.8,c=o.c||'#a8a090',n=o.n||4,top=6.3;add(new THREE.IcosahedronGeometry(.9,0),M(shade(c,-.25)),null,[0,top,0],[1.2,.45,1.2]);for(let i=0;i<n;i++){const s=i?.35+rnd()*.4:1,X=i?(rnd()-.5)*1.1:0,Z=i?(rnd()-.5)*1.1:0;add(new THREE.ConeGeometry(.32*s,h*s,7),M(shade(c,(rnd()-.5)*.2)),null,[X,top-.2-h*s/2,Z]).rotation.x=Math.PI;}},
crystal(o){const c=o.c||'#7ad8f0',gm=M(c,{e:c});for(let i=0;i<(o.n||5);i++){const h=.5+rnd()*.9,m=add(new THREE.OctahedronGeometry(.18,0),gm,null,[(rnd()-.5)*.6,h*.4,(rnd()-.5)*.6],[1,h*2.5,1]);m.rotation.set((rnd()-.5)*.6,rnd()*3,(rnd()-.5)*.6);}const pl=new THREE.PointLight(c,.8,5,1.6);pl.position.set(0,.8,0);DEF.add(pl);ANIM.push(t=>{pl.intensity=.7+.2*Math.sin(t*1.3);});},
// 教堂
pew(o){const w=o.w||3,c=M(o.c||'#5a3a22'),k=M(shade(o.c||'#5a3a22',-.25));if(o.broken){bx(-w/2-.06,0,-.45,-w/2+.06,1.6,.38,k);bx(w/2-.06,0,-.45,w/2+.06,.7,.38,k);const st=add(new THREE.BoxGeometry(w,.12,.7),c,null,[0,.55,0]);st.rotation.z=-.16;bx(-w/2,.87,-.42,-w/2+w*.45,1.9,-.32,c);const pk=add(new THREE.BoxGeometry(w*.5,.1,.3),c,null,[w*.2,.06,.7]);pk.rotation.y=.4;return;}bx(-w/2,.75,-.35,w/2,.87,.35,c);bx(-w/2,.87,-.42,w/2,1.9,-.32,c);[-1,1].forEach(s=>bx(s*w/2-.06,0,-.45,s*w/2+.06,1.6,.38,k));bx(-w/2,1.15,-.55,w/2,1.25,-.42,k);},
lectern(o){const c=M(o.c||'#5a3a22');bx(-.3,0,-.3,.3,.1,.3,c);bx(-.12,.1,-.12,.12,1.6,.12,c);const t=add(new THREE.BoxGeometry(.8,.08,.6),c,null,[0,1.72,0]);t.rotation.x=.35;const b=add(new THREE.BoxGeometry(.6,.04,.44),M('#efe6d2'),null,[0,1.78,.02]);b.rotation.x=.35;},
cross(o){const h=o.h||3.2,c=M(o.c||'#5a3a22');bx(-.4,0,-.4,.4,.25,.4,M('#6c6c66'));bx(-.1,.25,-.1,.1,h,.1,c);const y=o.inv?h*.35:h*.7;bx(-.65,y,-.1,.65,y+.2,.1,c);},
// 90 年代電影院
seats(o){const n=o.n||5,rows=o.rows||1,c=M(o.c||'#a01a2a'),k=M('#2a2228'),sp=.85;for(let r=0;r<rows;r++){const z=r*1.5,y0=r*(o.step||0);if(y0>0)bx(-n*sp/2-.1,0,z-.75,n*sp/2+.1,y0,z+.75,M('#2a1a3a'));for(let i=0;i<n;i++){const X=(i-(n-1)/2)*sp;bx(X-.36,y0+.55,z-.3,X+.36,y0+.75,z+.3,c);bx(X-.36,y0+.75,z+.22,X+.36,y0+1.9,z+.38,c);bx(X-.37,y0+1.85,z+.2,X+.37,y0+1.95,z+.4,k);}for(let i=0;i<=n;i++){const X=(i-n/2)*sp;bx(X-.05,y0,z-.3,X+.05,y0+1.05,z+.35,k);}}},
projector(o){const k=M('#2a2a30');bx(-.12,0,-.12,.12,1.6,.12,k);bx(-.4,1.6,-.6,.4,2.2,.4,M(o.c||'#4a4a52'));[-1,1].forEach(s=>add(new THREE.CylinderGeometry(.3,.3,.1,12),k,null,[0,2.5,s*.3]).rotation.z=Math.PI/2);cyl(V(0,1.9,-.6),V(0,1.9,-.8),.12,.12,k);const L=o.len||7,rise=o.rise!=null?o.rise:1.2,ph=Math.atan2(rise,L),bm=glowM(o.lc||'#dfe8ff',.1),b=add(new THREE.ConeGeometry(L*.3,L,12,1,true),bm,null,[0,1.9+Math.sin(ph)*L/2,-.8-Math.cos(ph)*L/2]);b.rotation.x=Math.PI/2+ph;ANIM.push(t=>{bm.opacity=.08+.03*Math.sin(t*23)+(Math.random()<.03?.06:0);});},
popcorn(o){const[x,tx]=canvasTex(8,8);for(let i=0;i<8;i+=2){x.fillStyle='#d8283a';x.fillRect(i,0,1,8);x.fillStyle='#f4f0e8';x.fillRect(i+1,0,1,8);}add(new THREE.CylinderGeometry(.26,.18,.6,8,1,true),M('#ffffff',{map:tx}),null,[0,.3,0]);for(let i=0;i<9;i++)sph(.08,M('#f4e08a'),null,[(rnd()-.5)*.3,.6+rnd()*.12,(rnd()-.5)*.3]);},
arcade(o){const c=M(o.c||'#2a2a4a');bx(-.5,0,-.45,.5,2.6,.45,c);const[sx,st]=canvasTex(16,12);plane(.7,.55,new THREE.MeshBasicMaterial({map:st}),[0,1.9,.46]);bx(-.5,1.0,.2,.5,1.4,.65,c);bx(-.45,1.4,.25,.45,1.43,.6,M('#1a1a1a'));sph(.05,M('#e03030'),null,[-.2,1.47,.45]);sph(.04,M('#3060e0'),null,[.1,1.46,.45]);sph(.04,M('#f0c030'),null,[.25,1.46,.4]);bx(-.5,2.3,.45,.5,2.6,.5,glowM(o.lc||'#ff4aa8'));const pl=new THREE.PointLight(o.lc||'#ff4aa8',.5,4,1.6);pl.position.set(0,2,1);DEF.add(pl);let acc=-1;ANIM.push(t=>{if(t-acc<.15)return;acc=t;sx.fillStyle='#0a0a20';sx.fillRect(0,0,16,12);const k=Math.floor(t*4)%16;sx.fillStyle='#f0e040';sx.fillRect(k,6,2,2);sx.fillStyle='#e04a8a';sx.fillRect(15-k,3,2,2);sx.fillStyle='#4ae0e0';for(let i=0;i<16;i+=3)sx.fillRect(i,10,2,1);st.needsUpdate=true;});},
// 夢核、怪核
tv(o){const c=M(o.c||'#6a5a4a'),y=o.stand===false?0:.9;if(y)bx(-.5,0,-.4,.5,y,.4,M('#4a3424'));bx(-.55,y,-.45,.55,y+.95,.45,c);const[sx,st]=canvasTex(16,12);plane(.8,.62,new THREE.MeshBasicMaterial({map:st}),[0,y+.5,.46]);cyl(V(-.1,y+.95,0),V(-.35,y+1.5,-.1),.015,.015,M('#222'));cyl(V(.1,y+.95,0),V(.35,y+1.5,-.1),.015,.015,M('#222'));const pl=new THREE.PointLight('#b8c8ff',.5,4,1.6);pl.position.set(0,y+.5,1);DEF.add(pl);let acc=-1;ANIM.push(t=>{if(t-acc<.08)return;acc=t;for(let j=0;j<12;j++)for(let i=0;i<16;i++){const v=Math.floor(Math.random()*200+40);sx.fillStyle=`rgb(${v},${v},${v+10})`;sx.fillRect(i,j,1,1);}st.needsUpdate=true;pl.intensity=.35+Math.random()*.25;});},
fdoor(o){const fr=M(o.fc||'#f4f0e8');bx(-.75,0,-.1,-.6,3.3,.1,fr);bx(.6,0,-.1,.75,3.3,.1,fr);bx(-.75,3.3,-.1,.75,3.45,.1,fr);plane(1.2,3.3,o.glow?M(o.glow,{e:o.glow}):M('#050508'),[0,1.65,0]);const dg=new THREE.Group();dg.position.set(-.6,0,.05);dg.rotation.y=-(o.open!=null?o.open:.6);DEF.add(dg);add(new THREE.BoxGeometry(1.2,3.25,.08),M(o.c||'#e8a0b0'),dg,[.6,1.63,0]);add(new THREE.SphereGeometry(.05,6,4),M('#c9a54a'),dg,[1.08,1.6,.06]);return dg;},
balloons(o){const cols=o.cols||['#f4a0c0','#a0d8f0','#f0e080','#c0a0f0'],n=o.n||4,bs=[];for(let i=0;i<n;i++){const X=(i-(n-1)/2)*.3+(rnd()-.5)*.15,Y=2.2+rnd()*.7,Z=(rnd()-.5)*.3;bs.push([sph(.28,M(cols[i%cols.length]),null,[X,Y,Z],[1,1.2,1]),Y,i]);cyl(V(0,.05,0),V(X,Y-.33,Z),.008,.008,M('#eeeeee'));}bx(-.1,0,-.1,.1,.1,.1,M('#888'));ANIM.push(t=>bs.forEach(q=>q[0].position.y=q[1]+Math.sin(t*1.2+q[2])*.06));}
});
// ===== v0.5 博物館道具 =====
Object.assign(PROP,{
// 博物館大廳
dino(o){const bn=M(o.c||'#e4dac4'),bd=M(shade(o.c||'#e4dac4',-.15)),pd=M('#5a5650');bx(-2.2,0,-.9,2.2,.45,.9,pd);bx(-2.25,.45,-.95,2.25,.5,.95,M('#3a3632'));
const S=k=>{const u=k;return V(-1.9+u*3.6,2.3+Math.sin(u*Math.PI)*.5-(u>.75?(u-.75)*1.6:0)-(u<.25?(.25-u)*2.2:0),0);};
for(let i=0;i<22;i++){const u=i/21,p=S(u);sph(.2-u*.08,bn,null,[p.x,p.y,p.z],[1,1.25,1]);if(i%2&&u>.2&&u<.8)add(new THREE.BoxGeometry(.06,.3,.06),bn,null,[p.x,p.y+.28,0]);}
for(let i=5;i<13;i++){const p=S(i/19),r=.55-Math.abs(i-9)*.05;const rb=add(new THREE.TorusGeometry(r*1.15,.06,4,12,Math.PI*1.2),bn,null,[p.x,p.y-r*.85,0]);rb.rotation.set(0,Math.PI/2,Math.PI*.4);}
const sk=S(1);const hd=new THREE.Group();hd.position.set(sk.x+.35,sk.y+.25,0);hd.scale.setScalar(1.5);DEF.add(hd);
add(new THREE.BoxGeometry(.9,.42,.42),bn,hd,[.3,0,0]);add(new THREE.BoxGeometry(.75,.14,.36),bd,hd,[.32,-.3,0]).rotation.z=-.15;[-1,1].forEach(s=>add(new THREE.CircleGeometry(.09,8),M('#2a2420'),hd,[.12,.06,s*.215]).rotation.y=s>0?0:Math.PI);
for(let i=0;i<6;i++)add(new THREE.ConeGeometry(.025,.1,4),M('#f4f0e4'),hd,[.05+i*.13,-.24,.16]).rotation.x=Math.PI;
[[-.5,1],[.5,1]].forEach((q,i)=>{const hp=S(.33+i*.05);[-1,1].forEach(s=>{const z=s*.28;cyl(V(hp.x,hp.y-.1,z),V(hp.x+.25,hp.y-1.0,z),.17,.11,bn);cyl(V(hp.x+.25,hp.y-1.0,z),V(hp.x-.1,.55,z),.11,.08,bn);sph(.14,bn,null,[hp.x+.25,hp.y-1.0,z]);add(new THREE.BoxGeometry(.35,.08,.16),bn,null,[hp.x+.02,.54,z]);});});
const ch=S(.8);[-1,1].forEach(s=>{cyl(V(ch.x,ch.y-.3,s*.2),V(ch.x+.25,ch.y-.7,s*.25),.04,.03,bn);});
[-1.2,1.2].forEach(X=>cyl(V(X,.5,0),V(X,S((X+1.9)/3.6).y-.1,0),.03,.03,M('#6a6a70')));
bx(-.4,.2,.9,.4,.42,.95,M('#c9a54a'));},
vitrine(o){const pd=M(o.c||'#3a2a20');bx(-.45,0,-.45,.45,1.2,.45,pd);bx(-.5,1.2,-.5,.5,1.28,.5,M('#c9a54a'));
const gl=new THREE.MeshBasicMaterial({color:'#cfe8f0',transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide});add(new THREE.BoxGeometry(.9,.95,.9),gl,null,[0,1.76,0]);
const ed=M('#c9a54a');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>bx(q[0]*.45-.02,1.28,q[1]*.45-.02,q[0]*.45+.02,2.24,q[1]*.45+.02,ed));bx(-.47,2.22,-.47,.47,2.26,.47,ed);
const it=o.item||'idol',Y=1.3;const g=new THREE.Group();g.position.set(0,Y,0);DEF.add(g);
if(it==='skull'){sph(.2,M('#e8dcc4'),g,[0,.25,0],[1,.95,1.1]);add(new THREE.BoxGeometry(.22,.12,.2),M('#e8dcc4'),g,[0,.1,.05]);[-1,1].forEach(s=>sph(.05,M('#1a1410'),g,[s*.08,.27,.18]));}
else if(it==='vase'){add(new THREE.LatheGeometry([[.0,0],[.12,0],[.18,.1],[.2,.25],[.12,.42],[.08,.5],[.11,.56]].map(p=>new THREE.Vector2(p[0],p[1])),10),M(o.ic||'#3a6aa8'),g);}
else if(it==='book'){const b=add(new THREE.BoxGeometry(.42,.08,.32),M(o.ic||'#5a1a1a'),g,[0,.06,0]);b.rotation.y=.3;add(new THREE.BoxGeometry(.38,.07,.3),M('#e8dcb8'),g,[0,.065,0]).rotation.y=.3;}
else if(it==='gem'){const m=add(new THREE.OctahedronGeometry(.16,0),M(o.ic||'#c83a5a',{e:o.ic||'#c83a5a'}),g,[0,.3,0]);ANIM.push(t=>{m.rotation.y=t;});}
else if(it==='fossil'){add(new THREE.BoxGeometry(.5,.08,.36),M('#8a7a62'),g,[0,.04,0]);add(new THREE.TorusGeometry(.1,.03,5,14,Math.PI*1.7),M('#d8c8a0'),g,[0,.1,0]).rotation.x=-Math.PI/2;}
else if(it==='egg'){sph(.16,M(o.ic||'#d8d0b0'),g,[0,.2,0],[1,1.3,1]);}
else{add(new THREE.BoxGeometry(.2,.06,.2),M('#3a3a30'),g,[0,.03,0]);sph(.11,M(o.ic||'#6a8a5a'),g,[0,.32,0],[1,1.3,.9]);add(new THREE.CylinderGeometry(.08,.11,.2,6),M(o.ic||'#6a8a5a'),g,[0,.15,0]);[-1,1].forEach(s=>sph(.025,M('#e0c060',{e:'#a08020'}),g,[s*.04,.35,.09]));}
if(o.glow){const pl=new THREE.PointLight(o.glow,.6,3,1.6);pl.position.set(0,1.9,0);DEF.add(pl);}},
rope(o){const w=o.w||3,n=Math.max(2,Math.round(w/1.4)+1),pm=M('#c9a54a'),rm=M(o.c||'#8a1a24');for(let i=0;i<n;i++){const X=-w/2+i*w/(n-1);add(new THREE.CylinderGeometry(.18,.2,.06,10),pm,null,[X,.03,0]);cyl(V(X,0,0),V(X,1.1,0),.04,.04,pm);sph(.07,pm,null,[X,1.14,0]);
if(i<n-1){const X2=X+w/(n-1),pts=[];for(let k=0;k<=8;k++){const u=k/8;pts.push(V(X+(X2-X)*u,1.05-Math.sin(u*Math.PI)*.28,0));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.035,5,false),rm);}}},
bench(o){const w=o.w||2.4,c=M(o.c||'#5a3a24'),l=M('#2a2a2e');bx(-w/2,.75,-.35,w/2,.88,.35,c);[-1,1].forEach(s=>bx(s*(w/2-.2)-.06,0,-.3,s*(w/2-.2)+.06,.75,.3,l));},
// 生態展區
tree(o){const h=o.h||4,c=o.c||'#3a6a42',tr=M('#5a3a24');cyl(V(0,0,0),V(0,h*.55,0),.22,.15,tr);if(o.kind==='pine'){for(let i=0;i<4;i++)add(new THREE.ConeGeometry(1.1-i*.2,1.2,8),M(shade(c,i*.05)),null,[0,h*.35+i*.6,0]);}else{[[0,h*.7,0,.95],[.5,h*.6,.2,.7],[-.45,h*.62,-.2,.7],[0,h*.9,.1,.65]].forEach(q=>sph(q[3],M(shade(c,(rnd()-.5)*.15)),null,[q[0],q[1],q[2]]));}},
stuffed(o){const k=o.kind||'bear',pd=M('#4a3a2a');bx(-.7,0,-.6,.7,.35,.6,pd);add(new THREE.BoxGeometry(1.3,.04,1.1),M('#5f7a45'),null,[0,.37,0]);const y=.38;
if(k==='owl'){cyl(V(0,y,0),V(0,y+.9,0),.08,.08,M('#5a3a24'));const b=M('#8a6a4a');sph(.32,b,null,[0,y+1.3,0],[1,1.3,.9]);sph(.22,M('#d8c8a8'),null,[0,y+1.22,.12],[1,1.2,.8]);const hd=new THREE.Group();hd.position.set(0,y+1.75,0);DEF.add(hd);sph(.25,b,hd);[-1,1].forEach(s=>{sph(.08,M('#f0c040'),hd,[s*.1,.02,.2]);sph(.035,M('#111'),hd,[s*.1,.02,.27]);add(new THREE.ConeGeometry(.05,.15,4),b,hd,[s*.15,.25,0]);});add(new THREE.ConeGeometry(.03,.08,4),M('#3a2a1a'),hd,[0,-.06,.25]).rotation.x=Math.PI*.8;ANIM.push(t=>{hd.rotation.y=(t%6)<.4?.8:Math.sin(t*.3)*.1;});}
else if(k==='fox'){const c=M('#c8642a'),w=M('#f0e8dc');sph(.35,c,null,[0,y+.55,0],[.8,.7,1.4]);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>cyl(V(q[0]*.15,y+.4,q[1]*.32),V(q[0]*.15,y,q[1]*.34),.06,.05,M('#3a2a20')));sph(.22,c,null,[0,y+.85,.45]);sph(.12,w,null,[0,y+.76,.6],[1,.8,1.2]);add(new THREE.ConeGeometry(.08,.22,8),c,null,[0,y+.8,.72]).rotation.x=Math.PI/2;[-1,1].forEach(s=>{add(new THREE.ConeGeometry(.07,.2,4),c,null,[s*.12,y+1.06,.42]);sph(.03,M('#111'),null,[s*.08,y+.9,.62]);});const tl=add(new THREE.ConeGeometry(.16,.7,8),c,null,[0,y+.5,-.65]);tl.rotation.x=-1.9;sph(.08,w,null,[0,y+.42,-.98]);}
else{const c=M(o.c||'#4a3224');sph(.6,c,null,[0,y+1.2,0],[.95,1.25,.8]);sph(.36,c,null,[0,y+2.15,.08]);sph(.16,M('#6a5040'),null,[0,y+2.05,.38]);sph(.05,M('#111'),null,[0,y+2.08,.52]);[-1,1].forEach(s=>{sph(.12,c,null,[s*.26,y+2.45,0]);sph(.045,M('#111'),null,[s*.13,y+2.22,.32]);cyl(V(s*.5,y+1.65,.1),V(s*.65,y+1.1,.55),.17,.14,c);sph(.15,c,null,[s*.65,y+1.05,.6]);cyl(V(s*.28,y+.7,.1),V(s*.3,y,.2),.22,.2,c);});}},
terrarium(o){const w=o.w||1.6,d=o.d||.8,pd=M('#2a2a2e');bx(-w/2,0,-d/2,w/2,.9,d/2,pd);const gl=new THREE.MeshBasicMaterial({color:'#cfe8f0',transparent:true,opacity:.15,depthWrite:false,side:THREE.DoubleSide});add(new THREE.BoxGeometry(w,.9,d),gl,null,[0,1.35,0]);bx(-w/2,.9,-d/2,w/2,1.0,d/2,M('#6a5a3a'));for(let i=0;i<6;i++)sph(.12+rnd()*.1,M(rnd()<.5?'#4f8a45':'#6aa84a'),null,[(rnd()-.5)*(w-.3),1.1,(rnd()-.5)*(d-.2)]);add(new THREE.IcosahedronGeometry(.15,0),M('#8a8478'),null,[w*.25,1.05,0]);bx(-w/2,1.78,-d/2,w/2,1.82,d/2,M('#2a2a2e'));},
// 海洋展區
whale(o){const bn=M(o.c||'#e4dac4'),Y=o.y||5.2,L=o.len||6,wm=M('#6a6a70');const S=u=>V(-L/2+u*L,Y-Math.sin(u*Math.PI)*.35,0);
for(let i=0;i<26;i++){const u=i/25,p=S(u);sph(.16*(1-u*.6),bn,null,[p.x,p.y,p.z],[1,1.1,1]);}
for(let i=3;i<12;i++){const u=i/25,p=S(u),r=.7-Math.abs(i-7)*.05;const rb=add(new THREE.TorusGeometry(r,.04,4,14,Math.PI*1.3),bn,null,[p.x,p.y-r*.8,0]);rb.rotation.set(0,Math.PI/2,Math.PI*.35);}
const h=S(0);const sk=add(new THREE.ConeGeometry(.45,1.6,6),bn,null,[h.x-.75,h.y-.1,0]);sk.rotation.z=Math.PI/2;add(new THREE.BoxGeometry(1.5,.1,.6),bn,null,[h.x-.75,h.y-.45,0]);
const f=S(.22);[-1,1].forEach(s=>{const fl=add(new THREE.BoxGeometry(.9,.06,.25),bn,null,[f.x+.1,f.y-.9,s*.6]);fl.rotation.set(s*.5,0,-.4);});
const tl=S(1);[-1,1].forEach(s=>{const fl=add(new THREE.BoxGeometry(.5,.05,.7),bn,null,[tl.x+.2,tl.y,s*.35]);fl.rotation.y=s*.4;});
[-L*.3,L*.15,L*.4].forEach(X=>cyl(V(X,S((X+L/2)/L).y,0),V(X,6.3,0),.015,.015,wm));},
jelly(o){const h=o.h||3,c=o.c||'#f0a0d8',pd=M('#2a2a30');bx(-.55,0,-.55,.55,.4,.55,pd);bx(-.55,h-.1,-.55,.55,h+.1,.55,pd);
const wm=new THREE.MeshBasicMaterial({color:o.wc||'#1a4a7a',transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});add(new THREE.CylinderGeometry(.48,.48,h-.5,16,1,true),wm,null,[0,h/2+.15,0]);
const js=[];const jm=M(c,{e:c});jm.transparent=true;jm.opacity=.8;for(let i=0;i<(o.n||3);i++){const g=new THREE.Group();DEF.add(g);add(new THREE.SphereGeometry(.15,10,6,0,Math.PI*2,0,Math.PI/2),jm,g);for(let k=0;k<4;k++){const a=k/4*Math.PI*2;cyl(V(Math.sin(a)*.08,0,Math.cos(a)*.08),V(Math.sin(a)*.1,-.35,Math.cos(a)*.1),.012,.008,jm,g);}js.push({g,p:rnd()*6,x:(rnd()-.5)*.4,z:(rnd()-.5)*.4});}
const pl=new THREE.PointLight(c,.6,4,1.6);pl.position.set(0,h*.6,.6);DEF.add(pl);
ANIM.push(t=>js.forEach(j=>{const u=(Math.sin(t*.4+j.p)+1)/2;j.g.position.set(j.x+Math.sin(t*.3+j.p)*.05,.8+u*(h-1.6),j.z);j.g.scale.y=1+.15*Math.sin(t*3+j.p);}));},
coral(o){const cols=o.cols||['#e8604a','#f0a040','#c84a8a','#f0e0c0'];add(new THREE.IcosahedronGeometry(.5,0),M('#8a8478'),null,[0,.1,0],[1.3,.4,1.1]);for(let i=0;i<7;i++){const a=rnd()*6.28,r=rnd()*.45,X=Math.sin(a)*r,Z=Math.cos(a)*r,h=.4+rnd()*.7,m=M(cols[i%cols.length]);cyl(V(X,.2,Z),V(X+(rnd()-.5)*.3,.2+h,Z+(rnd()-.5)*.3),.06,.03,m);if(i%2)sph(.1,m,null,[X,.25+h*.6,Z]);}}
});

// ===== v0.6 =====
Object.assign(PROP,{
// 中式餐館
roundtable(o){const r=o.r||1.1,n=o.n||5,wd=M('#3a1e12'),cl=M(o.c||'#c8283a'),cu=M('#d8b048');add(new THREE.CylinderGeometry(.12,.3,1.2,8),wd,null,[0,.6,0]);add(new THREE.CylinderGeometry(r,r,.08,20),cl,null,[0,1.24,0]);add(new THREE.CylinderGeometry(r+.04,r+.1,.32,20,1,true),cl,null,[0,1.1,0]);
add(new THREE.CylinderGeometry(r*.45,r*.45,.04,18),new THREE.MeshBasicMaterial({color:'#e0f0f0',transparent:true,opacity:.35}),null,[0,1.32,0]);
const dc=['#f4f0e4','#e8d8a8','#c8e0e8'];for(let i=0;i<5;i++){const a=i/5*Math.PI*2,R=i<3?r*.25:r*.7;add(new THREE.CylinderGeometry(.18,.12,.05,10),M(dc[i%3]),null,[Math.sin(a)*R,1.32,Math.cos(a)*R]);sph(.1,M(['#c87a3a','#6a9a3a','#a83a2a','#e0c060','#7a4a2a'][i]),null,[Math.sin(a)*R,1.38,Math.cos(a)*R],[1,.5,1]);}
for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.3,ch=new THREE.Group();ch.position.set(Math.sin(a)*(r+.45),0,Math.cos(a)*(r+.45));ch.rotation.y=a;DEF.add(ch);add(new THREE.BoxGeometry(.5,.08,.5),wd,ch,[0,.82,0]);add(new THREE.BoxGeometry(.44,.06,.44),cu,ch,[0,.88,0]);add(new THREE.BoxGeometry(.5,.9,.07),wd,ch,[0,1.3,.24]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>add(new THREE.BoxGeometry(.05,.8,.05),wd,ch,[q[0]*.21,.4,q[1]*.21]));}},
redlantern(o){const y=o.y||4.6,g=new THREE.Group();g.position.set(0,6.3,0);DEF.add(g);cyl(V(0,0,0),V(0,y-6.3+.42,0),.012,.012,M('#2a2a2a'),g);const lm=M(o.c||'#d8202a',{e:o.c||'#c01818'});sph(.42,lm,g,[0,y-6.3,0],[1,.82,1]);
[.34,-.34].forEach(d=>add(new THREE.CylinderGeometry(.18,.18,.08,10),M('#d8a830'),g,[0,y-6.3+d,0]));for(let k=-2;k<=2;k++)add(new THREE.TorusGeometry(.42*Math.cos(k*.3),.01,3,16),M('#a01010'),g,[0,y-6.3+Math.sin(k*.3)*.34,0]).rotation.x=Math.PI/2;
add(new THREE.ConeGeometry(.07,.35,6),M('#e8c040'),g,[0,y-6.3-.55,0]).rotation.x=Math.PI;if(o.light!==false){const pl=new THREE.PointLight(o.lc||'#ff5a3a',.55,4.5,1.6);pl.position.set(0,y-6.3,0);g.add(pl);}const ph=rnd()*6;ANIM.push(t=>{g.rotation.z=Math.sin(t*.8+ph)*.03;g.rotation.x=Math.sin(t*.6+ph)*.02;});},
luckycat(o){const Wt=M('#f4f0e8'),Rd=M('#c8283a'),Gd=M('#e0b030');sph(.3,Wt,null,[0,.32,0],[1,1.05,.85]);sph(.26,Wt,null,[0,.78,.02]);[-1,1].forEach(s=>{add(new THREE.ConeGeometry(.08,.16,4),Wt,null,[s*.15,1.02,0]).rotation.z=-s*.3;sph(.03,M('#111'),null,[s*.09,.82,.23]);});add(new THREE.TorusGeometry(.22,.035,4,14),Rd,null,[0,.58,.02]).rotation.x=Math.PI/2;sph(.06,Gd,null,[0,.53,.24]);
add(new THREE.BoxGeometry(.24,.32,.06),Gd,null,[.12,.32,.27]);const ar=new THREE.Group();ar.position.set(-.24,.62,.05);DEF.add(ar);cyl(V(0,0,0),V(-.04,.3,.08),.07,.07,Wt,ar);sph(.08,Wt,ar,[-.04,.33,.08]);ANIM.push(t=>{ar.rotation.x=-.3+Math.sin(t*3)*.35;});},
// 加油站
pump(o){const c=M(o.c||'#e8e4dc'),k=M('#2a2a2e'),st=M(o.sc||'#c8283a');bx(-.6,0,-.45,.6,.25,.45,M('#8a8a86'));bx(-.45,.25,-.3,.45,2.5,.3,c);bx(-.46,1.6,-.31,.46,1.8,.31,st);
const[dc,dx]=(()=>{const cc=document.createElement('canvas');cc.width=16;cc.height=10;return[cc,cc.getContext('2d')];})();dx.fillStyle='#0a140a';dx.fillRect(0,0,16,10);dx.fillStyle='#6aff6a';dx.font='7px monospace';dx.fillText(o.txt||'0.99',1,7);const dt=new THREE.CanvasTexture(dc);dt.magFilter=dt.minFilter=THREE.NearestFilter;
plane(.6,.38,new THREE.MeshBasicMaterial({map:dt}),[0,2.05,.31]);bx(-.5,2.5,-.35,.5,2.85,.35,new THREE.MeshBasicMaterial({color:o.lc||'#f4f0e0'}));bx(-.12,1.0,.3,.12,1.3,.42,k);
const pts=[V(.1,1.15,.42),V(.4,.7,.6),V(.55,.25,.4),V(.5,1.1,.25)];add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),14,.035,5,false),k);},
car(o){const c=M(o.c||'#3a5a8a'),k=M('#141416'),gl=M('#5a7088',{e:'#1a2430'});bx(-1.9,.35,-.85,1.9,1.0,.85,c);bx(-.9,1.0,-.75,.8,1.6,.75,c);bx(-.85,1.05,-.77,.75,1.52,.77,gl);bx(-.95,1.05,-.7,.85,1.55,.7,gl);
[[-1.2,-.85],[1.2,-.85],[-1.2,.85],[1.2,.85]].forEach(q=>add(new THREE.CylinderGeometry(.36,.36,.24,12),k,null,[q[0],.36,q[1]]).rotation.x=Math.PI/2);bx(-1.95,.4,-.86,-1.88,.55,.86,M('#9a9a9a'));bx(1.88,.4,-.86,1.95,.55,.86,M('#9a9a9a'));
const hl=o.lights?new THREE.MeshBasicMaterial({color:'#fff4c0'}):M('#d8d8c0');[-.55,.55].forEach(z=>{bx(1.9,.65,z-.18,1.93,.82,z+.18,hl);bx(-1.93,.65,z-.18,-1.9,.82,z+.18,new THREE.MeshBasicMaterial({color:'#c01818'}));});
if(o.lights){const sl=new THREE.SpotLight('#fff0c0',1.2,9,.5,.6,1.2);sl.position.set(2,.75,0);sl.target.position.set(6,0,0);DEF.add(sl,sl.target);}},
streetlamp(o){const h=o.h||5.5,k=M('#3a3a40');add(new THREE.CylinderGeometry(.2,.25,.3,8),k,null,[0,.15,0]);cyl(V(0,0,0),V(0,h,0),.07,.08,k);cyl(V(0,h,0),V(.9,h+.15,0),.05,.05,k);bx(.75,h,-.18,1.25,h+.2,.18,k);bx(.8,h-.04,-.14,1.2,h,.14,new THREE.MeshBasicMaterial({color:o.c||'#ffb060'}));const pl=new THREE.PointLight(o.c||'#ffb060',o.i||1.1,9,1.3);pl.position.set(1,h-.4,0);DEF.add(pl);if(o.flicker)ANIM.push(()=>{pl.intensity=Math.random()<.04?.1:(o.i||1.1);});},
vending(o){const c=M(o.c||'#c8283a');bx(-.55,0,-.4,.55,2.4,.4,c);const cc=document.createElement('canvas');cc.width=12;cc.height=16;const x=cc.getContext('2d');x.fillStyle='#e8f0f4';x.fillRect(0,0,12,16);const cl=['#e04a4a','#4a8ae0','#f0c040','#4ac06a','#f4f4f4','#e08a2a'];for(let r=0;r<4;r++)for(let i=0;i<5;i++){x.fillStyle=cl[(r*5+i)%6];x.fillRect(1+i*2,1+r*3,1,2);}x.fillStyle='#2a2a2e';x.fillRect(0,13,12,3);const t=new THREE.CanvasTexture(cc);t.magFilter=t.minFilter=THREE.NearestFilter;plane(.85,1.6,new THREE.MeshBasicMaterial({map:t}),[-.05,1.4,.41]);bx(.33,.9,.4,.48,1.5,.43,M('#2a2a2e'));const pl=new THREE.PointLight('#e8f4ff',.5,3.5,1.6);pl.position.set(0,1.4,.9);DEF.add(pl);},
pricesign(o){const h=o.h||4.2,k=M('#3a3a40');cyl(V(0,0,0),V(0,h,0),.1,.1,k);const cc=document.createElement('canvas');cc.width=24;cc.height=20;const x=cc.getContext('2d');x.fillStyle='#f4f0e8';x.fillRect(0,0,24,20);x.fillStyle=o.c||'#c8283a';x.fillRect(0,0,24,6);x.fillStyle='#fff';x.font='bold 5px sans-serif';x.fillText(o.name||'GAS',2,5);x.fillStyle='#111';x.fillRect(2,8,20,5);x.fillRect(2,14,20,5);x.fillStyle='#ff4a3a';x.font='5px monospace';x.fillText(o.p1||'0.89',4,12.5);x.fillText(o.p2||'0.99',4,18.5);const t=new THREE.CanvasTexture(cc);t.magFilter=t.minFilter=THREE.NearestFilter;const m=new THREE.MeshBasicMaterial({map:t});[-1,1].forEach(s=>{const p=plane(1.5,1.25,m,[0,h+.55,s*.06]);if(s<0)p.rotation.y=Math.PI;});bx(-.78,h-.1,-.05,.78,h,.05,k);},
// 商場
fountain(o){const r=o.r||1.8,st=M(o.c||'#d8d4c8'),wt=M('#3a9ac0',{e:'#164a60'});wt.transparent=true;wt.opacity=.85;add(new THREE.CylinderGeometry(r,r+.1,.6,24,1,true),st,null,[0,.3,0]);add(new THREE.TorusGeometry(r+.05,.1,5,28),st,null,[0,.6,0]).rotation.x=Math.PI/2;add(new THREE.CircleGeometry(r,24),wt,null,[0,.45,0]).rotation.x=-Math.PI/2;
cyl(V(0,.45,0),V(0,2.1,0),.18,.14,st);add(new THREE.CylinderGeometry(.85,.35,.25,16),st,null,[0,1.3,0]);add(new THREE.CircleGeometry(.8,16),wt,null,[0,1.43,0]).rotation.x=-Math.PI/2;add(new THREE.CylinderGeometry(.5,.2,.2,14),st,null,[0,2.1,0]);sph(.12,st,null,[0,2.35,0]);
const dm=new THREE.MeshBasicMaterial({color:'#bfe8f8',transparent:true,opacity:.85});const D=[];for(let i=0;i<36;i++){const m=add(new THREE.BoxGeometry(.05,.09,.05),dm);D.push({m,a:i/36*Math.PI*2,p:(i*.37)%1,tier:i%3});}
const jm=glowM('#cfeeff',.35);add(new THREE.CylinderGeometry(.03,.05,1.0,6),jm,null,[0,2.85,0]);const pl=new THREE.PointLight('#8ad8ff',.6,5,1.6);pl.position.set(0,1.2,0);DEF.add(pl);
ANIM.push(t=>D.forEach(d=>{const u=(t*.7+d.p)%1;let x0,y0,x1,y1;if(d.tier===0){x0=0;y0=3.3;x1=.75;y1=1.45;}else if(d.tier===1){x0=.45;y0=2.1;x1=.82;y1=1.45;}else{x0=.82;y0=1.4;x1=1.4;y1=.45;}const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+(d.tier===0?1.2*u*(1-u):-.3*u*u);d.m.position.set(Math.sin(d.a)*x,y,Math.cos(d.a)*x);}));},
escalator(o){const L=o.len||4,h=o.h||2.6,w=o.w||1,k=M('#2a2a2e'),sv=M('#b8bcc4'),gl=new THREE.MeshBasicMaterial({color:'#cfe8f0',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});const n=Math.round(L/.4);
for(let i=0;i<n;i++){const x=-L/2+i*L/n;bx(x,0,-w/2,x+L/n,(i+1)*h/n,w/2,i%2?M('#5a5a60'):M('#6a6a72'));}bx(-L/2-.6,0,-w/2,-L/2,.06,w/2,sv);bx(L/2,h-.06,-w/2,L/2+.6,h,w/2,sv);
const ang=Math.atan2(h,L),len=Math.hypot(L,h);[-1,1].forEach(s=>{const p=add(new THREE.BoxGeometry(len,.9,.04),gl,null,[0,h/2+.45,s*(w/2+.02)]);p.rotation.z=ang;const hr=add(new THREE.BoxGeometry(len+.6,.07,.1),k,null,[0,h/2+.95,s*(w/2+.02)]);hr.rotation.z=ang;bx(-L/2-.4,0,s*(w/2+.02)-.06,-L/2-.25,1.0,s*(w/2+.02)+.06,sv);bx(L/2+.25,h-.1,s*(w/2+.02)-.06,L/2+.4,h+.9,s*(w/2+.02)+.06,sv);});}
});

// ===== v0.7 =====
Object.assign(PROP,{
// 英倫宅邸
fireplace(o){const W=o.w||2.8,c=M(o.c||'#b8ae9c'),cd=M(shade(o.c||'#b8ae9c',-.3)),dk=M('#141010'),wd=M(o.wc||'#4a2e1c');bx(-W/2-.25,0,-.46,W/2+.25,.12,.85,cd);
bx(-W/2,0,-.45,-W/2+.5,1.75,.42,c);bx(W/2-.5,0,-.45,W/2,1.75,.42,c);bx(-W/2,1.55,-.45,W/2,2.0,.42,c);bx(-W/2-.2,2.0,-.55,W/2+.2,2.14,.58,wd);bx(-W/2+.15,2.14,-.45,W/2-.15,o.h||6,-.05,cd);
bx(-W/2+.5,.12,-.45,W/2-.5,1.55,-.3,dk);bx(-W/2+.5,.12,-.45,-W/2+.56,1.55,.4,dk);bx(W/2-.56,.12,-.45,W/2-.5,1.55,.4,dk);bx(-W/2+.5,1.5,-.44,W/2-.5,1.56,.4,dk);
const gr=M('#2a2a2e');for(let X=-W/2+.75;X<W/2-.6;X+=.2)bx(X,.12,.22,X+.04,.5,.26,gr);[[-.25,.0,.5],[.25,.05,-.4]].forEach(q=>{const m=add(new THREE.CylinderGeometry(.11,.11,1.1,7),M('#5a3a22'),null,[q[0]*.3,.24+q[1],0]);m.rotation.z=Math.PI/2;m.rotation.y=q[2];});
if(o.lit===false)return;const F1=glowM('#ff9a2a',.85),F2=glowM('#ffe070',.9),fl=[];for(let i=0;i<5;i++){const X=(i-2)*.22,big=i%2===0,m=add(new THREE.ConeGeometry(big?.2:.13,big?.75:.5,5),big?F1:F2,null,[X,.55,.02]);fl.push({m,p:rnd()*6,b:big?.75:.5,X});}
const pl=new THREE.PointLight(o.lc||'#ff8a3a',.9,8,1.4);pl.position.set(0,.6,1.1);DEF.add(pl);ANIM.push(t=>{fl.forEach(f=>{const k=.8+.3*Math.sin(t*9+f.p)+.15*Math.sin(t*23+f.p*2);f.m.scale.set(1,k,1);f.m.position.y=.3+f.b*k/2;});pl.intensity=.8+.2*Math.sin(t*11)+.1*Math.sin(t*27);});},
armchair(o){const w=o.w||1.15,c=o.c||'#6a2222',m=M(c),k=M(shade(c,-.25)),lg=M('#2a1a12');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>bx(q[0]*(w/2-.1)-.05,0,q[1]*.38-.05,q[0]*(w/2-.1)+.05,.18,q[1]*.38+.05,lg));
bx(-w/2,.18,-.45,w/2,.62,.45,k);bx(-w/2+.15,.62,-.3,w/2-.15,.8,.42,m);bx(-w/2,.62,-.5,w/2,2.05,-.28,m);[-1,1].forEach(s=>{bx(s*w/2-.17,.62,-.42,s*w/2+.02,1.12,.45,m);sph(.12,m,null,[s*(w/2-.08),1.12,.38],[1,.8,1]);if(w<1.6)bx(s*w/2-.14,1.12,-.48,s*w/2+.02,1.85,-.05,m);});
for(let X=-w/2+.25;X<w/2-.15;X+=.3)for(let Y=1.0;Y<2.0;Y+=.3)sph(.025,k,null,[X,Y,-.27]);},
chandelier(o){const y=o.y||4.7,top=6.3,br=M(o.c||'#c9a54a'),g=new THREE.Group();g.position.set(0,y,0);DEF.add(g);cyl(V(0,top-y,0),V(0,.3,0),.02,.02,br,g);sph(.18,br,g,[0,0,0],[1,1.4,1]);
add(new THREE.TorusGeometry(.75,.035,5,18),br,g,[0,-.15,0]).rotation.x=Math.PI/2;const n=o.n||6,lit=o.lit!==false,fm=lit?M('#ffe2a8',{e:'#ffb850'}):M('#d8d0c0');if(lit)GLOW.push(fm);const cr=M('#e8f0ff',{e:lit?'#405060':null});
for(let i=0;i<n;i++){const a=i/n*Math.PI*2,X=Math.cos(a)*.75,Z=Math.sin(a)*.75;cyl(V(0,0,0),V(X,-.15,Z),.02,.02,br,g);cyl(V(X,-.15,Z),V(X,.08,Z),.03,.03,M('#efe6d2'),g);sph(.04,fm,g,[X,.14,Z],[1,1.6,1]);add(new THREE.OctahedronGeometry(.05,0),cr,g,[X*.8,-.32,Z*.8]);}
add(new THREE.OctahedronGeometry(.1,0),cr,g,[0,-.4,0],[1,1.6,1]);if(o.web)for(let i=0;i<3;i++){const a=rnd()*6;add(new THREE.PlaneGeometry(.5,.6),glowM('#d8d8e0',.18),g,[Math.cos(a)*.4,-.4,Math.sin(a)*.4]).rotation.y=a;}
if(lit){const pl=new THREE.PointLight(o.lc||'#ffc070',.7,9,1.3);pl.position.set(0,-.2,0);g.add(pl);lamps.push(pl);}const ph=rnd()*6;ANIM.push(t=>{g.rotation.z=Math.sin(t*.5+ph)*(o.sway||.015);});},
// 廢棄教堂
rubble(o){const r=o.r||1,c=o.c||'#8a8478',n=o.n||9;for(let i=0;i<n;i++){const s=.15+rnd()*.3,a=rnd()*6,d=rnd()*r*.8,m=add(new THREE.IcosahedronGeometry(s,0),M(shade(c,(rnd()-.5)*.3)),null,[Math.cos(a)*d,s*.6,Math.sin(a)*d],[1,.7,1]);m.rotation.set(rnd()*3,rnd()*3,rnd()*3);}
if(o.planks!==false)for(let i=0;i<2;i++){const m=add(new THREE.BoxGeometry(1.6,.08,.22),M(o.wc||'#5a3a22'),null,[(rnd()-.5)*r,.2+i*.12,(rnd()-.5)*r]);m.rotation.set(0,rnd()*3,(rnd()-.5)*.5);}},
// 霓虹夜店
bar(o){const w=o.w||4,d=o.d||.9,h=1.55,c=o.c||'#2a1a1a',m=M(c),k=M(shade(c,-.3)),bs=M('#c9a54a');bx(-w/2,0,-d/2,w/2,h-.1,d/2,m);for(let X=-w/2+.1;X<w/2-.2;X+=.5)bx(X+.05,.2,d/2,X+.4,h-.3,d/2+.03,k);
bx(-w/2-.08,h-.1,-d/2-.1,w/2+.08,h,d/2+.2,M(o.top||'#141014'));const led=glowM(o.lc||'#ff3ab0');bx(-w/2,h-.18,d/2+.12,w/2,h-.12,d/2+.17,led);bx(-w/2,.02,d/2+.02,w/2,.06,d/2+.06,led);
const rl=add(new THREE.CylinderGeometry(.035,.035,w,8),bs,null,[0,.3,d/2+.3]);rl.rotation.z=Math.PI/2;[-1,0,1].forEach(s=>bx(s*(w/2-.2)-.02,.05,d/2,s*(w/2-.2)+.02,.3,d/2+.32,bs));
const pl=new THREE.PointLight(o.lc||'#ff3ab0',.5,4,1.6);pl.position.set(0,.4,d/2+.6);DEF.add(pl);},
backbar(o){const w=o.w||3.6,h=o.h||3.4,c=M(o.c||'#2a1a1a'),lc=o.lc||'#ffb070';bx(-w/2,0,-.3,w/2,1.2,.3,c);bx(-w/2,1.2,-.3,w/2,1.28,.3,M('#141014'));bx(-w/2+.08,1.28,-.3,w/2-.08,h,-.24,M('#3a4a5a',{e:'#141c28'}));[-1,1].forEach(s=>bx(s*w/2-.08,1.28,-.3,s*w/2+.08,h,.28,c));bx(-w/2-.08,h,-.3,w/2+.08,h+.15,.3,c);
const sm=glowM(lc,.5),bc=['#c88a2a','#5a8a3a','#e8e4d8','#8a2a3a','#3a6aa8','#d8b040'];for(let r=0;r<3;r++){const y=1.65+r*.6;bx(-w/2+.08,y-.03,-.24,w/2-.08,y,.2,glowM('#c8e0f0',.35));bx(-w/2+.08,y-.05,-.24,w/2-.08,y-.03,-.2,sm);
for(let X=-w/2+.25;X<w/2-.2;X+=.24+rnd()*.06){const bh=.25+rnd()*.15,bm=M(bc[Math.floor(rnd()*bc.length)],{e:'#201810'});add(new THREE.CylinderGeometry(.06,.07,bh,6),bm,null,[X,y+bh/2,-.05]);cyl(V(X,y+bh,-.05),V(X,y+bh+.12,-.05),.025,.025,bm);}}
const pl=new THREE.PointLight(lc,.5,4,1.6);pl.position.set(0,2.3,.6);DEF.add(pl);},
discoball(o){const y=o.y||4.9,g=new THREE.Group();g.position.set(0,y,0);DEF.add(g);cyl(V(0,6.3-y,0),V(0,.45,0),.015,.015,M('#2a2a2e'),g);const[cx,tx]=canvasTex(32,16);for(let j=0;j<16;j++)for(let i=0;i<32;i++){const v=150+Math.floor(rnd()*105);cx.fillStyle=`rgb(${v},${v},${v+10})`;cx.fillRect(i,j,1,1);}
const b=add(new THREE.SphereGeometry(.45,16,10),new THREE.MeshBasicMaterial({map:tx}),g);const cols=o.cols||['#ff3ab0','#3ad8ff','#f0e040'],L=cols.map((c,i)=>{const p=new THREE.PointLight(c,.9,7,1.4);DEF.add(p);return p;});
const sp=[];for(let i=0;i<30;i++){const m=add(new THREE.PlaneGeometry(.08,.08),glowM(cols[i%cols.length],.7),null,[0,0,0]);sp.push({m,a:rnd()*6,r:1.5+rnd()*2.5,h:rnd()*y});}
ANIM.push(t=>{b.rotation.y=t*.8;L.forEach((p,i)=>{const a=t*.9+i/L.length*Math.PI*2;p.position.set(Math.cos(a)*2.2,y-1.6,Math.sin(a)*2.2);});sp.forEach(s=>{const a=s.a+t*.8;s.m.position.set(Math.cos(a)*s.r,.05+s.h*.15,Math.sin(a)*s.r);s.m.rotation.x=-Math.PI/2;});});}
});
// ===== v0.8 =====
Object.assign(PROP,{
// 北極觀測站、控制室
console(o){const w=o.w||2.4,c=M(o.c||'#5a6068'),k=M('#2a2e34'),dead=o.dead;bx(-w/2,0,-.45,w/2,1.0,.45,c);bx(-w/2-.02,1.0,-.47,w/2+.02,1.1,.5,k);bx(-w/2,1.1,-.45,w/2,2.2,-.3,c);
const n=Math.max(1,Math.round(w/.9)),scr=[];for(let i=0;i<n;i++){const[cc,cx]=cvs(16,12),tx=T(cc),X=(i-(n-1)/2)*(w/n);bx(X-.4,1.3,-.3,X+.4,2.0,-.28,k);plane(.68,.55,new THREE.MeshBasicMaterial({map:tx}),[X,1.65,-.275]);scr.push({cx,tx,p:rnd()*9});}
const bc=['#ff3a2a','#3aff6a','#f0c020','#3ac8ff'];for(let X=-w/2+.15;X<w/2-.15;X+=.22)for(let r=0;r<2;r++){const on=!dead||rnd()<.12;bx(X,1.1,-.1+r*.25,X+.1,1.15,0+r*.25,on?glowM(bc[Math.floor(rnd()*4)]):M('#3a3a3a'));}
let acc=-1;ANIM.push(t=>{if(t-acc<.12)return;acc=t;scr.forEach(q=>{const x=q.cx;if(dead){x.fillStyle='#050608';x.fillRect(0,0,16,12);if(Math.random()<.04)for(let i=0;i<40;i++){x.fillStyle=Math.random()<.5?'#8a9a8a':'#2a2a2a';x.fillRect(Math.random()*16|0,Math.random()*12|0,1,1);}}
else{x.fillStyle='#04140a';x.fillRect(0,0,16,12);x.fillStyle=o.sc||'#3aff8a';for(let j=0;j<5;j++)x.fillRect(1,1+j*2,((j*7+Math.floor(t*3+q.p))%11)+3,1);if((t*2|0)%2)x.fillRect(1,11,2,1);}q.tx.needsUpdate=true;});});},
locker(o){const n=o.n||3,c=o.c||'#6a7a8a',m=M(c),d=M(shade(c,-.12)),k=M('#141418');for(let i=0;i<n;i++){const X=(i-(n-1)/2)*.62;bx(X-.3,0,-.3,X+.3,2.9,.3,m);const op=o.open===i;if(op)plane(.52,2.75,k,[X,1.45,.305]);
const dr=new THREE.Group();dr.position.set(X-.27,0,.31);DEF.add(dr);add(new THREE.BoxGeometry(.54,2.78,.04),d,dr,[.27,1.45,0]);for(let v=0;v<4;v++)add(new THREE.BoxGeometry(.3,.03,.01),k,dr,[.27,2.55-v*.09,.025]);add(new THREE.BoxGeometry(.04,.18,.04),M('#c8ccd4'),dr,[.46,1.4,.04]);if(op)dr.rotation.y=-1.2;}},
generator(o){const c=M(o.c||'#5a6a4a'),k=M('#2a2a2e'),y=M('#e0b020');bx(-1.1,0,-.6,1.1,.15,.6,k);bx(-1,.15,-.55,.7,1.5,.55,c);add(new THREE.CylinderGeometry(.5,.5,1.1,14),c,null,[.95,.8,0]).rotation.z=Math.PI/2;for(let X=-.8;X<.6;X+=.15)bx(X,1.5,-.4,X+.06,1.6,.4,k);
bx(-.9,.4,.55,-.3,1.0,.58,k);bx(-.85,1.1,.55,-.35,1.3,.58,y);cyl(V(-.5,1.6,0),V(-.5,2.4,0),.12,.12,k);for(let i=0;i<3;i++)sph(.06,glowM(i?'#3a3a3a':'#ff3a2a'),null,[.2+i*.15,1.2,.57]);if(o.broken===false)return;
const sp=[];for(let i=0;i<12;i++)sp.push({m:add(new THREE.BoxGeometry(.05,.05,.05),glowM('#ffe08a'),null,[0,-9,0]),v:V(0,0,0),l:0});const pl=new THREE.PointLight('#a8d8ff',0,4,1.6);pl.position.set(-.6,1.1,.9);DEF.add(pl);let last=-1;
ANIM.push(t=>{const dt=last<0?0:Math.min(.1,t-last);last=t;const burst=Math.random()<.025;sp.forEach(q=>{if(burst&&q.l<=0){q.l=.4+Math.random()*.4;q.m.position.set(-.6,1.0,.6);q.v.set((Math.random()-.5)*2,1+Math.random()*2,.8+Math.random());}if(q.l>0){q.l-=dt;q.v.y-=dt*6;q.m.position.addScaledVector(q.v,dt);q.m.visible=true;}else q.m.visible=false;});pl.intensity=burst?2:pl.intensity*.85;});},
alarm(o){const y=0,c=o.lc||'#ff2a1a';bx(-.2,y,-.2,.2,y+.12,.2,M('#2a2a2e'));sph(.18,M(c,{e:c,op:.85}),null,[0,y+.27,0],[1,1.2,1]);const rot=new THREE.Group();rot.position.set(0,y+.27,0);DEF.add(rot);const b=add(new THREE.ConeGeometry(.7,2.6,10,1,true),glowM(c,.18),rot,[1.3,0,0]);b.rotation.z=Math.PI/2;
const pl=new THREE.PointLight(c,1,7,1.4);pl.position.set(0,y+.3,0);DEF.add(pl);ANIM.push(t=>{rot.rotation.y=t*3.5;pl.intensity=.5+.6*Math.max(0,Math.sin(t*7));});},
// 雪地與木屋
snowpine(o){const h=o.h||4.2,k=h/4.2,gm=M(o.c||'#1e3a2e'),sn=M('#eef2f8');cyl(V(0,0,0),V(0,h*.3,0),.14*k,.12*k,M('#4a3020'));add(new THREE.CircleGeometry(1.1*k,12),sn,null,[0,.02,0]).rotation.x=-Math.PI/2;
for(let i=0;i<4;i++){const r=(1.25-i*.27)*k,y=h*.18+i*h*.2,ch=h*.32;add(new THREE.ConeGeometry(r,ch,8),gm,null,[0,y+ch/2,0]);add(new THREE.ConeGeometry(r*.72,ch*.45,8),sn,null,[0,y+ch*.775,0]);}},
cabin(o){const w=o.w||3.4,d=o.d||2.8,h=2.4,c=o.c||'#6a4428',lg=M(c),ld=M(shade(c,-.25)),sn=M('#eef2f8'),rf=M('#3a2a22');bx(-w/2-.1,0,-d/2-.1,w/2+.1,.3,d/2+.1,M('#5a5a5a'));bx(-w/2+.1,.3,-d/2+.1,w/2-.1,h,d/2-.1,ld);
for(let y=.3;y<h-.1;y+=.28){[-1,1].forEach(s=>{const m=add(new THREE.CylinderGeometry(.15,.15,w+.3,8),(Math.round(y*10)%2)?lg:ld,null,[0,y+.14,s*d/2]);m.rotation.z=Math.PI/2;const m2=add(new THREE.CylinderGeometry(.15,.15,d+.3,8),lg,null,[s*w/2,y+.28,0]);m2.rotation.x=Math.PI/2;});}
const gs=new THREE.Shape();gs.moveTo(-d/2-.1,0);gs.lineTo(d/2+.1,0);gs.lineTo(0,1.3);gs.lineTo(-d/2-.1,0);[-1,1].forEach(s=>add(new THREE.ShapeGeometry(gs),ld,null,[s*(w/2-.02),h,0]).rotation.y=Math.PI/2);
const run=d/2+.45,a=Math.atan2(1.3,run),L=Math.hypot(run,1.3)+.1;[-1,1].forEach(s=>{const r=add(new THREE.BoxGeometry(w+.7,.14,L),rf,null,[0,h+.62,s*run/2]);r.rotation.x=s*a;const sw=add(new THREE.BoxGeometry(w+.75,.1,L),sn,null,[0,h+.73,s*run/2]);sw.rotation.x=s*a;});
bx(-.45,.3,d/2+.1,.45,2.05,d/2+.17,M('#3a2414'));sph(.05,MT.gold,null,[.3,1.2,d/2+.2]);const lit=o.lit!==false,wm=lit?M('#ffd080',{e:'#ff9a30'}):M('#1a1a24');if(lit)GLOW.push(wm);
[-1,1].forEach(s=>{const X=s*(w/2-.75);bx(X-.38,1.0,d/2+.1,X+.38,1.75,d/2+.16,wm);bx(X-.03,1.0,d/2+.16,X+.03,1.75,d/2+.19,ld);bx(X-.38,1.35,d/2+.16,X+.38,1.41,d/2+.19,ld);bx(X-.45,.92,d/2+.1,X+.45,1.0,d/2+.3,sn);});
if(lit){const pl=new THREE.PointLight('#ffb060',.8,6,1.5);pl.position.set(0,1.4,d/2+.9);DEF.add(pl);lamps.push(pl);}
bx(w/2-1,h+.2,-.35,w/2-.45,h+2.1,.2,M('#6a6a66'));bx(w/2-1.05,h+2.1,-.4,w/2-.4,h+2.2,.25,sn);for(let i=0;i<5;i++)sph(.35+rnd()*.25,sn,null,[(rnd()-.5)*w,.25,(rnd()<.5?-1:1)*(d/2+.25)],[1.2,.45,.8]);
if(o.smoke!==false&&lit){const sm=[];for(let i=0;i<5;i++)sm.push({m:sph(.22,M('#9a9aa0',{op:.5}),null,[w/2-.72,h+2.3,-.07]),p:i/5});ANIM.push(t=>sm.forEach(q=>{const u=(t*.25+q.p)%1;q.m.position.set(w/2-.72-u*.8,h+2.3+u*2.2,-.07);q.m.scale.setScalar(.6+u*1.6);q.m.material.opacity=.5*(1-u);}));}},
woodpile(o){const w=o.w||1.6,c=M('#7a5030'),e=M('#c8a070');for(let r=0;r<3;r++)for(let i=0;i<Math.round(w/.3)-r;i++){const X=-w/2+.15+i*.3+r*.15,m=add(new THREE.CylinderGeometry(.14,.14,.9,7),c,null,[X,.15+r*.26,0]);m.rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.13,7),e,null,[X,.15+r*.26,.451]);}
if(o.snow!==false)bx(-w/2+.3,.74,-.45,w/2-.3,.84,.45,M('#eef2f8'));if(o.axe!==false){cyl(V(w/2+.25,0,.2),V(w/2+.15,1.1,.3),.04,.04,M('#6a4a2a'));bx(w/2+.05,.95,.25,w/2+.35,1.15,.33,M('#9a9aa0'));}},
// 化學工廠
chempool(o){const w=o.w||3.2,d=o.d||2.2,c=o.c||'#6aff3a',rim=M(o.rc||'#7a7a76');bx(-w/2-.25,0,-d/2-.25,w/2+.25,.4,-d/2,rim);bx(-w/2-.25,0,d/2,w/2+.25,.4,d/2+.25,rim);bx(-w/2-.25,0,-d/2,-w/2,.4,d/2,rim);bx(w/2,0,-d/2,w/2+.25,.4,d/2,rim);
const[cx,tx]=canvasTex(32,24),sf=add(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx}),null,[0,.28,0]);sf.rotation.x=-Math.PI/2;const SH=[];for(let i=0;i<8;i++)SH.push(shade(c,-.5+i*.09));const B=[];for(let i=0;i<7;i++)B.push({x:rnd()*32,y:rnd()*24,p:rnd()*3});
const pl=new THREE.PointLight(c,1.3,8,1.3);pl.position.set(0,1.1,0);DEF.add(pl);const mi=[];for(let i=0;i<4;i++)mi.push({m:sph(.4,M(c,{op:.18}),null,[0,0,0]),x:(rnd()-.5)*w*.7,z:(rnd()-.5)*d*.6,p:i/4});
let acc=-1;ANIM.push(t=>{mi.forEach(q=>{const u=(t*.15+q.p)%1;q.m.position.set(q.x,.4+u*1.6,q.z);q.m.scale.setScalar(.6+u*1.5);q.m.material.opacity=.2*(1-u);});pl.intensity=1.15+.2*Math.sin(t*1.7);if(t-acc<.1)return;acc=t;
for(let j=0;j<24;j++)for(let i=0;i<32;i++){const k=.5+.5*Math.sin(i*.45+t*1.8)*Math.sin(j*.55-t*1.2);cx.fillStyle=SH[Math.min(7,Math.floor(k*8))];cx.fillRect(i,j,1,1);}
B.forEach(q=>{const u=(t*.6+q.p)%1;if(u>.8){q.x=Math.random()*32;q.y=Math.random()*24;}cx.strokeStyle='rgba(240,255,220,'+(1-u)+')';cx.beginPath();cx.arc(q.x,q.y,.5+u*2.5,0,7);cx.stroke();});tx.needsUpdate=true;});},
silo(o){const h=o.h||4.5,r=o.r||1,c=M(o.c||'#b8b4a8'),k=M('#4a4a4e');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>bx(q[0]*r*.6-.06,0,q[1]*r*.6-.06,q[0]*r*.6+.06,.8,q[1]*r*.6+.06,k));add(new THREE.CylinderGeometry(r,r,h-.8,16),c,null,[0,.8+(h-.8)/2,0]);sph(r,c,null,[0,h,0],[1,.35,1]);
add(new THREE.CylinderGeometry(r+.02,r+.02,.35,16,1,true),M('#e0b020'),null,[0,h*.6,0]);[-.18,.18].forEach(X=>bx(X-.03,.8,r,X+.03,h,r+.06,k));for(let y=1;y<h;y+=.3)bx(-.18,y,r+.01,.18,y+.04,r+.05,k);
for(let i=0;i<6;i++){const a=rnd()*6.28,L=.6+rnd()*1.5,y=h-.3-rnd()*1.5,m=add(new THREE.BoxGeometry(.08,L,.02),M('#8a4a20'),null,[Math.sin(a)*(r+.01),y-L/2,Math.cos(a)*(r+.01)]);m.rotation.y=a;}
const[lx,lt]=canvasTex(12,12);lx.fillStyle='#b8b4a8';lx.fillRect(0,0,12,12);lx.fillStyle='#e8781a';lx.beginPath();lx.moveTo(6,0);lx.lineTo(12,6);lx.lineTo(6,12);lx.lineTo(0,6);lx.fill();lx.fillStyle='#111';lx.fillRect(5,3,2,4);lx.fillRect(5,8,2,1);plane(.6,.6,M('#ffffff',{map:lt}),[.6,h*.42,r*.8],Math.atan2(.6,r*.8));},
drum(o){const c=o.c||'#2a5a9a',m=M(c),k=M(shade(c,-.3)),tip=o.tipped,g=new THREE.Group();DEF.add(g);if(tip){g.rotation.z=Math.PI/2;g.position.set(.6,.45,0);}add(new THREE.CylinderGeometry(.45,.45,1.2,12),m,g,[0,.6,0]);[.2,.6,1.0].forEach(y=>add(new THREE.TorusGeometry(.455,.025,4,14),k,g,[0,y,0]).rotation.x=Math.PI/2);add(new THREE.CircleGeometry(.45,12),k,g,[0,1.201,0]).rotation.x=-Math.PI/2;
const[lx,lt]=canvasTex(8,8);lx.fillStyle=c;lx.fillRect(0,0,8,8);lx.fillStyle='#f0c020';lx.beginPath();lx.moveTo(4,0);lx.lineTo(8,4);lx.lineTo(4,8);lx.lineTo(0,4);lx.fill();lx.fillStyle='#111';lx.fillRect(3,2,2,3);lx.fillRect(3,6,2,1);add(new THREE.PlaneGeometry(.4,.4),M('#ffffff',{map:lt}),g,[0,.65,.456]);
if(o.spill||tip){const sc=o.spill||'#6aff3a';add(new THREE.CircleGeometry(.85,14),M(sc,{e:sc}),null,[tip?-1.2:1.1,.02,.2],[1,1.3,1]).rotation.x=-Math.PI/2;}},
pipes(o){const w=o.w||4,h=o.h||2.6,k=M('#3a3a40'),cs=o.cols||['#8a8a86','#a8582a','#3a6a8a'];[-w/2,w/2].forEach(X=>{bx(X-.08,0,-.08,X+.08,h+.4,.08,k);bx(X-.08,h-.1,-.6,X+.08,h,.6,k);});
cs.forEach((c,i)=>{const z=-.4+i*.4,m=add(new THREE.CylinderGeometry(.14,.14,w+.4,10),M(c),null,[0,h+.15,z]);m.rotation.z=Math.PI/2;[-w/4,w/4].forEach(X=>add(new THREE.CylinderGeometry(.19,.19,.08,10),k,null,[X,h+.15,z]).rotation.z=Math.PI/2);});
if(o.drip!==false){const d=add(new THREE.SphereGeometry(.05,5,4),glowM(o.dc||'#6aff3a',.9),null,[w/4,h,.4]);ANIM.push(t=>{const u=(t*.8)%1;d.position.y=h-u*h;d.visible=u<.97;});}},
// 鑽井平台
railing(o){const w=o.w||4,c=M(o.c||'#e0b020');for(let X=-w/2;X<=w/2+.01;X+=w/Math.max(1,Math.round(w)))cyl(V(X,0,0),V(X,1.3,0),.05,.05,c);[.65,1.3].forEach(y=>add(new THREE.CylinderGeometry(.045,.045,w,8),c,null,[0,y,0]).rotation.z=Math.PI/2);bx(-w/2,0,-.05,w/2,.15,.05,c);},
derrick(o){const h=o.h||6.2,b=o.b||1.5,top=.35,c=M(o.c||'#c84a2a'),k=M('#3a3a40'),pts=[[-1,-1],[1,-1],[1,1],[-1,1]];bx(-b-.2,0,-b-.2,b+.2,.15,b+.2,k);pts.forEach(q=>cyl(V(q[0]*b,0,q[1]*b),V(q[0]*top,h,q[1]*top),.06,.05,c));
for(let i=0;i<6;i++){const y0=i*h/6,y1=(i+1)*h/6,r0=b+(top-b)*i/6,r1=b+(top-b)*(i+1)/6;for(let s=0;s<4;s++){const a=pts[s],q=pts[(s+1)%4];cyl(V(a[0]*r0,y0,a[1]*r0),V(q[0]*r1,y1,q[1]*r1),.025,.025,c);cyl(V(a[0]*r1,y1,a[1]*r1),V(q[0]*r1,y1,q[1]*r1),.03,.03,c);}}
cyl(V(0,.15,0),V(0,h*.55,0),.12,.12,k);const lt=sph(.1,new THREE.MeshBasicMaterial({color:'#ff2a1a'}),null,[0,h+.1,0]);ANIM.push(t=>{lt.visible=(t%1.4)<.7;});},
// 葡萄園莊園
vine(o){const w=o.w||4,gc=o.c||'#4a2a5a',wd=M('#5a3e26'),lf=[M('#3a6a2a'),M('#4f8a34'),M('#2e5a24')],gp=M(gc),gp2=M(shade(gc,.2)),n=Math.max(1,Math.round(w/1.6));
for(let i=0;i<=n;i++){const X=-w/2+i*w/n;bx(X-.06,0,-.06,X+.06,1.9,.06,wd);}[1.0,1.6].forEach(y=>add(new THREE.CylinderGeometry(.012,.012,w,4),M('#8a8a86'),null,[0,y,0]).rotation.z=Math.PI/2);
for(let X=-w/2+.2;X<w/2-.1;X+=.32){cyl(V(X,0,0),V(X+.05,1.0,0),.05,.04,wd);for(let k=0;k<3;k++)sph(.2+rnd()*.08,lf[Math.floor(rnd()*3)],null,[X+(rnd()-.5)*.3,1.05+rnd()*.75,(rnd()-.5)*.3],[1.2,.8,1]);
if(rnd()<.7){const gx=X+(rnd()-.5)*.2,gz=(rnd()<.5?-1:1)*.24,gy=.95+rnd()*.3;for(let r=0;r<4;r++)for(let i=0;i<4-r;i++)sph(.045,(r+i)%2?gp:gp2,null,[gx+(i-(3-r)/2)*.08,gy-r*.08,gz]);}}},
torch(o){const h=o.h||2.2;cyl(V(0,0,0),V(0,h,0),.05,.06,M('#4a3020'));add(new THREE.CylinderGeometry(.14,.08,.3,8),M('#3a3a3a'),null,[0,h+.1,0]);const f1=add(new THREE.ConeGeometry(.15,.55,6),glowM('#ff8a20',.9),null,[0,h+.5,0]),f2=add(new THREE.ConeGeometry(.08,.35,6),glowM('#ffe070',.95),null,[0,h+.42,0]);
const pl=new THREE.PointLight(o.lc||'#ff9040',1,7,1.4);pl.position.set(0,h+.5,0);DEF.add(pl);const ph=rnd()*6;ANIM.push(t=>{const k=.85+.25*Math.sin(t*12+ph)+.1*Math.sin(t*29+ph);f1.scale.set(1,k,1);f1.position.y=h+.25+.275*k;f2.scale.set(1,k*1.1,1);f2.position.y=h+.25+.17*k;f1.rotation.z=Math.sin(t*3+ph)*.12;pl.intensity=.85+.25*Math.sin(t*13+ph);});},
cask(o){const n=o.n||2,wd=M(o.c||'#6a4428'),k=M('#2a2420'),rk=M('#3a2a1a');bx(-n*.55,0,-.55,n*.55,.25,-.4,rk);bx(-n*.55,0,.4,n*.55,.25,.55,rk);
for(let i=0;i<n;i++){const X=(i-(n-1)/2)*1.05;add(new THREE.CylinderGeometry(.48,.48,1.0,12),wd,null,[X,.72,0]).rotation.x=Math.PI/2;[-.32,.32].forEach(z=>add(new THREE.TorusGeometry(.49,.03,4,14),k,null,[X,.72,z]));add(new THREE.CircleGeometry(.44,12),M('#5a3a22'),null,[X,.72,.501]);cyl(V(X,.55,.5),V(X,.55,.65),.04,.04,MT.gold);}}
});
Object.assign(PROP,{
track(o){const w=o.w||10,d=o.d||2.4,[cx,tx]=canvasTex(160,40);cx.fillStyle='#2a2622';cx.fillRect(0,0,160,40);for(let i=0;i<900;i++){const v=40+Math.floor(rnd()*50);cx.fillStyle=`rgb(${v},${v-4},${v-8})`;cx.fillRect(Math.floor(rnd()*160),Math.floor(rnd()*40),1,1);}for(let i=2;i<160;i+=8){cx.fillStyle='#4a3a2c';cx.fillRect(i,7,4,26);}cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(0,0,160,3);cx.fillRect(0,37,160,3);
const bed=add(new THREE.PlaneGeometry(w,d),M('#ffffff',{map:tx}),null,[0,.012,0]);bed.rotation.x=-Math.PI/2;const rl=M('#b8bcc0');[-.5,.5].forEach(z=>bx(-w/2,.012,z-.05,w/2,.11,z+.05,rl));
if(o.edge!==false){const[ex,et]=canvasTex(160,6);ex.fillStyle='#e0b020';ex.fillRect(0,0,160,6);ex.fillStyle='#a87e10';for(let i=1;i<160;i+=3)for(let j=1;j<6;j+=3)ex.fillRect(i,j,1,1);const up=o._pd||0,eg=add(new THREE.PlaneGeometry(w,.4),M('#ffffff',{map:et}),null,[0,up+.016,d/2+.22]);eg.rotation.x=-Math.PI/2;bx(-w/2,up,d/2-.02,w/2,up+.035,d/2+.02,M('#c8c4bc'));}},
train(o){const L=o.len||6.6,W2=.95,y0=.38,h=1.85,lit=o.lit!==false,[rx,rt]=canvasTex(4,32);for(let j=0;j<32;j++){rx.fillStyle=shade(o.c||'#6a7480',j%2?-.12:.08);rx.fillRect(0,j,4,1);}
const body=M('#ffffff',{map:rt}),k=M('#18181c'),dk=M(shade(o.c||'#6a7480',-.45)),win=lit?M('#ffe6a8',{e:'#c89a50'}):M('#2a3038');if(lit)GLOW.push(win);
[-L/2+1.1,L/2-1.1].forEach(X=>{bx(X-.8,.11,-.75,X+.8,y0,.75,k);[-.5,.5].forEach(dx=>[-.62,.62].forEach(z=>add(new THREE.CylinderGeometry(.22,.22,.08,10),M('#3a3a40'),null,[X+dx,.24,z]).rotation.x=Math.PI/2));});
bx(-L/2+.2,y0-.04,-W2+.1,L/2-.2,y0+.2,W2-.1,k);bx(-L/2,y0+.2,-W2,L/2,y0+h,W2,body);const rf=add(new THREE.CylinderGeometry(W2,W2,L,14,1,false,0,Math.PI),body,null,[0,y0+h,0]);rf.rotation.z=Math.PI/2;rf.scale.set(.42,1,1);
const doors=[-L*.27,L*.27];[-1,1].forEach(s=>{const z=s*(W2+.012),ry=s>0?0:Math.PI;doors.forEach(X=>{plane(.95,1.6,dk,[X,y0+.2+.8,z],ry);[-.22,.22].forEach(dx=>plane(.3,.55,win,[X+dx,y0+1.2,z+s*.002],ry));});
for(let X=-L/2+.65;X<L/2-.5;X+=.95){if(doors.some(d=>Math.abs(d-X)<.75))continue;plane(.72,.62,win,[X,y0+1.2,z],ry);}plane(L,.06,dk,[0,y0+.82,z+s*.003],ry);});
const fx=L/2+.012;plane(1.5,.75,win,[fx,y0+1.25,0],Math.PI/2);plane(.6,.18,M('#ff9a30',{e:'#ff7a10'}),[fx,y0+1.78,0],Math.PI/2);plane(.7,1.2,dk,[fx+.002,y0+.75,0],Math.PI/2);
[-.62,.62].forEach(z=>{const hl=add(new THREE.CircleGeometry(.1,10),new THREE.MeshBasicMaterial({color:'#fff6d0'}),null,[fx+.004,y0+.5,z]);hl.rotation.y=Math.PI/2;});const pl=new THREE.PointLight('#fff0c0',.9,6,1.4);pl.position.set(fx+.9,y0+.6,0);DEF.add(pl);lamps.push(pl);
plane(1.5,.75,lit?win:dk,[-fx,y0+1.25,0],-Math.PI/2);if(lit){const il=new THREE.PointLight('#ffd890',.5,4,1.5);il.position.set(0,y0+1.3,W2+.7);DEF.add(il);lamps.push(il);}},
ticketm(o){const c=M(o.c||'#3a3e44');bx(-.42,0,-.3,.42,1.9,.3,c);bx(-.46,1.9,-.32,.46,2.05,.32,M('#1e2024'));const sc=M('#7ad0f0',{e:'#3a90b0'});GLOW.push(sc);plane(.52,.4,sc,[0,1.4,.302]);bx(-.3,.85,.29,.3,1.0,.36,M('#24262a'));const sl=M('#f0c040',{e:'#a07010'});GLOW.push(sl);plane(.2,.04,sl,[.18,1.12,.302]);plane(.7,.14,M('#d83a2a'),[0,1.97,.322]);},
bin(o){const c=M(o.c||'#2a5a3a');add(new THREE.CylinderGeometry(.3,.27,.9,12),c,null,[0,.45,0]);add(new THREE.CylinderGeometry(.33,.33,.08,12),M(shade(o.c||'#2a5a3a',-.3)),null,[0,.92,0]);add(new THREE.TorusGeometry(.3,.02,4,14),M('#c8c4bc'),null,[0,.6,0]).rotation.x=Math.PI/2;},
steps(o){const L=o.len||3.6,h=o.h||2.6,w=o.w||1.6,n=o.n||Math.max(4,Math.round(h/.3)),c=o.c||'#8a8478';for(let i=0;i<n;i++){bx(-L/2+i*L/n,0,-w/2,-L/2+(i+1)*L/n,(i+1)*h/n,w/2,M(shade(c,(rnd()-.5)*.12-i*.01)));if(o.moss!==false&&rnd()<.4)add(new THREE.SphereGeometry(.18,6,4),M('#4a7a34'),null,[-L/2+i*L/n+.15,(i+1)*h/n,(rnd()-.5)*w*.8]).scale.set(1.4,.25,1);}
if(o.rail){const rm=M(o.rc||'#2a2a2e');cyl(V(-L/2,1,w/2),V(L/2,h+1,w/2),.03,.03,rm);for(let i=0;i<=3;i++){const X=-L/2+i*L/3,Y=i*h/3;cyl(V(X,Y,w/2),V(X,Y+1,w/2),.025,.025,rm);}}},
swimpool(o){const w=o.w||5,d=o.d||3,c=o.c||'#3ae0e0',cw=Math.round(w*12),ch=Math.round(d*12),[cx,tx]=canvasTex(cw,ch),deep=shade(c,-.35),SH=[];for(let i=0;i<6;i++)SH.push(shade(c,-.5+i*.17));
const sf=add(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx}),null,[0,.018,0]);sf.rotation.x=-Math.PI/2;
const mz=o.rim==='zellige',[rx,rt]=canvasTex(16,4);for(let i=0;i<16;i++)for(let j=0;j<4;j++){rx.fillStyle=mz?((i+j)%2?'#2a7a5a':'#f4f2ec'):((i+j)%2?'#d8e8e8':'#f0f6f6');rx.fillRect(i,j,1,1);}rt.wrapS=rt.wrapT=THREE.RepeatWrapping;
const rm=M('#ffffff',{map:rt}),rw=mz?.45:.3,up=o._pd||0;[[-w/2-rw,-d/2-rw,w/2+rw,-d/2],[-w/2-rw,d/2,w/2+rw,d/2+rw],[-w/2-rw,-d/2,-w/2,d/2],[w/2,-d/2,w/2+rw,d/2]].forEach(q=>bx(q[0],up,q[1],q[2],up+.05,q[3],rm));
const[hx,ht]=canvasTex(32,32),hg=hx.createRadialGradient(16,16,2,16,16,16);hg.addColorStop(0,'rgba(255,255,255,.3)');hg.addColorStop(1,'rgba(255,255,255,0)');hx.fillStyle=hg;hx.fillRect(0,0,32,32);const hm=new THREE.MeshBasicMaterial({map:ht,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});const hl=add(new THREE.PlaneGeometry(w+3,d+3),hm,null,[0,(o._pd||0)+.06,0]);hl.rotation.x=-Math.PI/2;
const pl=new THREE.PointLight(c,1.3,10,1.2);pl.position.set(0,1,0);DEF.add(pl);
let acc=-1;ANIM.push(t=>{pl.intensity=1.2+.12*Math.sin(t*1.3);if(t-acc<.1)return;acc=t;for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const a=Math.sin(i*.42+t*1.4+Math.sin(j*.3+t)*1.5),b=Math.sin(j*.5-t*1.1+Math.sin(i*.25-t*.8)*1.5),v=Math.abs(a*b),ed=Math.min(i,j,cw-1-i,ch-1-j);let k=v<.12?5:v<.3?4:ed<2?3:2;if(j<3)k=Math.max(k,4);if((i%6===0||j%6===0)&&k<4)k=Math.max(0,k-1);cx.fillStyle=SH[k];cx.fillRect(i,j,1,1);}tx.needsUpdate=true;});},
poolladder(o){const ch=M('#e0e4e8');[-.3,.3].forEach(X=>{cyl(V(X,0,-.15),V(X,.9,-.15),.03,.03,ch);cyl(V(X,.9,.25),V(X,.02,.25),.03,.03,ch);const tr=add(new THREE.TorusGeometry(.2,.03,5,10,Math.PI),ch,null,[X,.9,.05]);tr.rotation.y=Math.PI/2;});},
lounger(o){const fb=M(o.c||'#3a3e44'),k=M('#1e1e22');[[-.33,-.15],[.33,-.15],[-.33,.65],[.33,.65]].forEach(q=>cyl(V(q[0],0,q[1]),V(q[0],.36,q[1]),.025,.025,k));bx(-.36,.34,-.2,.36,.38,.75,fb);const b=add(new THREE.BoxGeometry(.72,.04,.85),fb,null,[0,.74,-.43]);b.rotation.x=1.0;cyl(V(-.33,.36,-.2),V(-.33,1.05,-.62),.025,.025,k);cyl(V(.33,.36,-.2),V(.33,1.05,-.62),.025,.025,k);},
orbstatue(o){const c=M(o.c||'#6a9a96');sph(.6,c,null,[0,.55,0],[1,.9,1]);sph(.32,c,null,[0,1.32,0]);add(new THREE.TorusGeometry(.18,.04,5,12),M(shade(o.c||'#6a9a96',-.2)),null,[0,1.03,0]).rotation.x=Math.PI/2;},
portico(o){const w=o.w||2.8,h=o.h||4.2,c=o.c||'#e8e2d4',cm=M(c),cd=M(shade(c,-.15));bx(-w/2-.35,0,-.7,w/2+.35,.15,.8,cd);bx(-w/2-.15,.15,-.7,w/2+.15,.3,.6,cm);
bx(-w/2+.45,.3,-.7,w/2-.45,h-.6,-.42,cm);bx(-.85,.3,-.43,.85,3.1,-.4,M('#2a1a12'));const ins=M('#ffb868',{e:'#c86a20'});GLOW.push(ins);plane(1.5,2.7,ins,[0,1.65,-.425]);bx(-.78,.3,-.42,-.04,3.0,-.36,M(o.dc||'#8a2a1e'));const rd=new THREE.Group();rd.position.set(.78,.3,-.39);rd.rotation.y=-.9;DEF.add(rd);add(new THREE.BoxGeometry(.74,2.7,.06),M(o.dc||'#8a2a1e'),rd,[-.37,1.35,0]);
[-1,1].forEach(s=>{const X=s*(w/2-.15);bx(X-.25,.3,.0,X+.25,.5,.5,cd);add(new THREE.CylinderGeometry(.17,.19,h-1.3,10),cm,null,[X,.5+(h-1.3)/2,.25]);bx(X-.27,h-.8,0,X+.27,h-.6,.5,cd);});
bx(-w/2-.1,h-.6,-.7,w/2+.1,h-.25,.55,cm);bx(-w/2-.25,h-.25,-.7,w/2+.25,h-.1,.68,cd);for(let X=-w/2;X<=w/2;X+=.25)bx(X-.05,h-.4,.55,X+.05,h-.3,.62,cd);
const pl=new THREE.PointLight('#ffb060',.8,6,1.4);pl.position.set(.2,1.6,.4);DEF.add(pl);lamps.push(pl);},
orchid(o){add(new THREE.CylinderGeometry(.22,.17,.4,10),M(o.pc||'#b8683a'),null,[0,.2,0]);const lf=M('#2e5a2a'),fl=M(o.c||'#f6f2ee'),ct=M('#d85a8a');for(let i=0;i<4;i++){const m=sph(.2,lf,null,[Math.sin(i*1.6)*.15,.45,Math.cos(i*1.6)*.15],[1.6,.25,.7]);m.rotation.y=i*1.6;}
const n=o.n||3;for(let s=0;s<n;s++){const a=s/n*Math.PI*2+.4;let px=0,py=.4,pz=0;for(let k=0;k<7;k++){const nx=px+Math.sin(a)*.1,ny=py+(k<4?.22:-.02),nz=pz+Math.cos(a)*.1;cyl(V(px,py,pz),V(nx,ny,nz),.012,.012,lf);px=nx;py=ny;pz=nz;if(k>=3){sph(.09,fl,null,[px,py,pz],[1,.75,.6]);sph(.03,ct,null,[px+Math.sin(a)*.05,py,pz+Math.cos(a)*.05]);}}}},
fern(o){const h=o.h||1,[fx,ft]=canvasTex(8,24);fx.clearRect(0,0,8,24);for(let j=1;j<24;j++){const L=Math.round(3.5*Math.sin(j/24*Math.PI));fx.fillStyle=j%2?'#3e7a34':'#5a9a40';fx.fillRect(4-L,j,L*2,1);}fx.fillStyle='#2a4a22';fx.fillRect(3,0,2,24);
const fm=M('#ffffff',{map:ft});fm.alphaTest=.5;if(o.pot!==false)add(new THREE.CylinderGeometry(.25,.2,.35,10),M(o.pc||'#8a6a4a'),null,[0,.17,0]);const n=o.n||9;for(let i=0;i<n;i++){const g=new THREE.Group();g.position.set(0,o.pot!==false?.35:.05,0);g.rotation.y=i/n*Math.PI*2+rnd()*.3;DEF.add(g);const m=add(new THREE.PlaneGeometry(.35,1.1*h),fm,g,[0,.45*h,.3*h]);m.rotation.x=.75+rnd()*.3;}},
redshrub(o){const h=o.h||1.6,c=o.c||'#b8402a',tr=M('#5a3a24');cyl(V(0,0,0),V(0,h*.55,0),.06,.04,tr);if(o.pot)add(new THREE.CylinderGeometry(.35,.28,.5,10),M(o.pc||'#b8683a'),null,[0,.25,0]);for(let i=0;i<24;i++){const a=rnd()*6.28,r=rnd()*.6*h,y=h*.45+rnd()*h*.55,m=add(new THREE.IcosahedronGeometry(.16+rnd()*.12,0),M(shade(c,(rnd()-.5)*.35)),null,[Math.cos(a)*r*.7,y,Math.sin(a)*r*.7]);m.rotation.set(rnd()*3,rnd()*3,0);}},
lilypond(o){const w=o.w||3,d=o.d||2,cw=Math.round(w*12),ch=Math.round(d*12),[cx,tx]=canvasTex(cw,ch),c=o.c||'#1e4a3a';const sf=add(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx}),null,[0,.02,0]);sf.rotation.x=-Math.PI/2;
for(let i=0;i<Math.round((w+d)*3);i++){const t=i/Math.round((w+d)*3)*4,side=Math.floor(t),u=t-side,X=side===0?-w/2+u*w:side===1?w/2:side===2?w/2-u*w:-w/2,Z=side===0?-d/2:side===1?-d/2+u*d:side===2?d/2:d/2-u*d;const m=add(new THREE.IcosahedronGeometry(.2+rnd()*.15,0),M(rnd()<.3?'#5a7a44':shade('#8a8478',(rnd()-.5)*.3)),null,[X,(o._pd||0)+.05,Z]);m.rotation.set(rnd()*3,rnd()*3,0);m.scale.y=.6;}
const lp=M('#3e7a34'),pk=M(o.fc||'#f08ab0');for(let i=0;i<(o.n||7);i++){const X=(rnd()-.5)*w*.75,Z=(rnd()-.5)*d*.7,m=add(new THREE.CircleGeometry(.2+rnd()*.12,10,0,5.6),lp,null,[X,.035,Z]);m.rotation.x=-Math.PI/2;m.rotation.z=rnd()*6;if(rnd()<.5){add(new THREE.ConeGeometry(.08,.12,6),pk,null,[X,.09,Z]);}}
const kf=[{a:0,r:.3,s:.5},{a:2.5,r:.25,s:.7}];let acc=-1;ANIM.push(t=>{if(t-acc<.12)return;acc=t;for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const v=.5+.5*Math.sin(i*.35+t*.9)*Math.sin(j*.45-t*.7);cx.fillStyle=shade(c,v*.25-.1);cx.fillRect(i,j,1,1);}
kf.forEach(q=>{const a=q.a+t*q.s,X=cw/2+Math.cos(a)*cw*q.r,Y=ch/2+Math.sin(a)*ch*q.r;cx.fillStyle='#f07a2a';cx.fillRect(Math.round(X)-1,Math.round(Y)-1,3,2);cx.fillStyle='#f4f0e8';cx.fillRect(Math.round(X-Math.cos(a+1.57)*2),Math.round(Y-Math.sin(a+1.57)*2),1,1);});tx.needsUpdate=true;});},
urn(o){const n=o.n||1,c=o.c||'#b8683a';for(let i=0;i<n;i++){const X=(i-(n-1)/2)*.75,s=i%2?.8:1,m=M(shade(c,(i%2)*-.1));sph(.32*s,m,null,[X,.38*s,0],[1,1.15,1]);add(new THREE.CylinderGeometry(.13*s,.17*s,.25*s,10),m,null,[X,.8*s,0]);add(new THREE.TorusGeometry(.14*s,.035*s,5,12),m,null,[X,.92*s,0]).rotation.x=Math.PI/2;}},
brasslamp(o){const y=o.y||0,br=M(o.c||'#b8902a'),gm=M('#ffe0a0',{e:'#ffb050'});GLOW.push(gm);add(new THREE.CylinderGeometry(.16,.2,.08,6),br,null,[0,y+.04,0]);add(new THREE.CylinderGeometry(.17,.17,.45,6),gm,null,[0,y+.32,0]);for(let i=0;i<6;i++){const a=i/6*Math.PI*2+Math.PI/6;cyl(V(Math.cos(a)*.18,y+.08,Math.sin(a)*.18),V(Math.cos(a)*.18,y+.56,Math.sin(a)*.18),.015,.015,br);}add(new THREE.ConeGeometry(.2,.22,6),br,null,[0,y+.66,0]);add(new THREE.TorusGeometry(.05,.012,4,8),br,null,[0,y+.8,0]);
const pl=new THREE.PointLight(o.lc||'#ffb860',.7,5,1.5);pl.position.set(0,y+.35,0);DEF.add(pl);lamps.push(pl);const ph=rnd()*6;ANIM.push(t=>{pl.intensity=.65+.08*Math.sin(t*7+ph)+.05*Math.sin(t*13);});},
daybed(o){const w=o.w||2.6,d=o.d||.9,[sx,st]=canvasTex(16,2);for(let i=0;i<16;i++){sx.fillStyle=i%4<2?(o.c||'#2a6a4a'):'#f4f2ec';sx.fillRect(i,0,1,2);}bx(-w/2,0,-d/2,w/2,.28,d/2,M('#e8e4dc'));bx(-w/2+.05,.28,-d/2+.05,w/2-.05,.5,d/2-.05,M('#ffffff',{map:st}));
const cols=o.cols||['#d8b0a0','#4a7a9a','#e8e0d0','#c86a4a'];for(let i=0;i<Math.max(2,Math.round(w/.8));i++){const X=-w/2+.45+i*.8;if(X>w/2-.3)break;const m=sph(.22,M(cols[i%cols.length]),null,[X,.68,-d/2+.2],[1.3,.9,.55]);m.rotation.x=-.3;}},
potplant(o){const h=o.h||2,c=o.c||'#5a3428',lc=o.lc||'#3e7a34';sph(.4,M(c),null,[0,.55,0],[1,1.45,1]);add(new THREE.CylinderGeometry(.25,.3,.2,10),M(shade(c,-.15)),null,[0,1.15,0]);const lm=M(lc),sm=M('#3a5a2a');
for(let i=0;i<(o.n||7);i++){const a=i/(o.n||7)*Math.PI*2+rnd()*.4,r=.35+rnd()*.35,Y=1.2+h*.35+rnd()*h*.4,tip=V(Math.cos(a)*r,Y,Math.sin(a)*r);cyl(V(0,1.15,0),tip,.02,.02,sm);const m=sph(.32,M(shade(lc,(rnd()-.5)*.2)),null,[tip.x*1.25,tip.y+.05,tip.z*1.25],[.5,.1,1]);m.rotation.y=-a+Math.PI/2;m.rotation.x=.4;}}
});
// ===== v1.0 道具 =====
Object.assign(PROP,{
// 夜行列車
bunk(o){const w=o.w||2.4,d=o.d||1,wd=M(o.c||'#6a4228'),bl=M(o.bc||'#7a2a30'),sh=M('#f2eee4'),cc=o.cc||'#2e3a5a',br=M('#c9a54a');
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*w/2-.06,0,p[1]*d/2-.06,p[0]*w/2+.06,2.9,p[1]*d/2+.06,wd));bx(-w/2,2.78,-d/2,w/2,2.9,d/2,wd);
[.5,1.85].forEach(y=>{bx(-w/2,y-.12,-d/2,w/2,y,d/2,wd);bx(-w/2+.05,y,-d/2+.05,w/2-.05,y+.16,d/2-.05,sh);bx(-w/2+.75,y+.16,-d/2+.06,w/2-.06,y+.24,d/2-.04,bl);sph(.2,sh,null,[-w/2+.38,y+.27,0],[1,.45,1.7]);
const lm=M('#ffe6b0',{e:'#ffcc80'});GLOW.push(lm);bx(-w/2+.07,y+.62,-d/2+.06,-w/2+.12,y+.7,-d/2+.2,br);sph(.06,lm,null,[-w/2+.16,y+.66,-d/2+.13]);});
bx(-w/2+.3,2.02,d/2-.04,w/2-.5,2.12,d/2+.03,wd);const lx=w/2-.3;[lx-.16,lx+.16].forEach(X=>cyl(V(X,0,d/2+.12),V(X,2.2,d/2+.12),.025,.025,br));for(let y=.35;y<2.2;y+=.35)cyl(V(lx-.16,y,d/2+.12),V(lx+.16,y,d/2+.12),.018,.018,br);
cyl(V(-w/2,2.7,d/2+.1),V(w/2,2.7,d/2+.1),.02,.02,br);cyl(V(-w/2,1.4,d/2+.1),V(w/2,1.4,d/2+.1),.02,.02,br);
const cur=(x0,x1,y0,y1)=>{let i=0;for(let X=x0;X<x1-.01;X+=.12,i++)bx(X,y0,d/2+.07,Math.min(x1,X+.12),y1,d/2+.12+(i%2)*.04,M(shade(cc,i%2?-.15:.05)));};
cur(-w/2+.04,-w/2+.5,1.75,2.68);cur(w/2-.62,w/2-.04,1.75,2.68);if(o.closed)cur(-w/2+.04,w/2-.04,.32,1.38);else cur(-w/2+.04,-w/2+.44,.32,1.38);},
suitcase(o){const n=o.n||2,cols=o.cols||['#6a3a22','#3a4a3a','#8a6a3a'],S=[[1,.32,.66],[.84,.28,.56],[.66,.24,.46]],br=M('#c9a54a');let y=0;
for(let i=0;i<Math.min(3,n);i++){const[w,h,d]=S[i],c=cols[i%cols.length],g=new THREE.Group();g.position.set((rnd()-.5)*.1,y,(rnd()-.5)*.08);g.rotation.y=(rnd()-.5)*.3;DEF.add(g);
add(new THREE.BoxGeometry(w,h,d),M(c),g,[0,h/2,0]);[-w*.28,w*.28].forEach(X=>add(new THREE.BoxGeometry(.06,h+.01,d+.01),M(shade(c,-.35)),g,[X,h/2,0]));
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>add(new THREE.BoxGeometry(.06,h*.5,.06),br,g,[p[0]*(w/2-.02),h/2,p[1]*(d/2-.02)]));add(new THREE.TorusGeometry(.08,.018,4,10,Math.PI),M('#2a1a10'),g,[0,h/2+.04,d/2+.01]);y+=h;}},
tablelamp(o){const br=M(o.bc||'#c9a54a');add(new THREE.CylinderGeometry(.13,.15,.05,10),br,null,[0,.025,0]);cyl(V(0,.05,0),V(0,.46,0),.022,.022,br);
const sm=M(o.c||'#f0d8a0',{e:o.c||'#d09040'});GLOW.push(sm);add(new THREE.CylinderGeometry(.11,.21,.26,10,1,true),sm,null,[0,.5,0]);const pl=new THREE.PointLight(o.lc||'#ffcf8a',.6,4,1.5);pl.position.set(0,.45,0);DEF.add(pl);lamps.push(pl);},
trolley(o){const w=o.w||1,d=o.d||.6,ch=M('#c8ccd0'),tr=M(o.c||'#6a4228');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(V(p[0]*(w/2-.04),.1,p[1]*(d/2-.04)),V(p[0]*(w/2-.04),1.05,p[1]*(d/2-.04)),.018,.018,ch);add(new THREE.CylinderGeometry(.07,.07,.04,8),M('#2a2a2e'),null,[p[0]*(w/2-.04),.07,p[1]*(d/2-.04)]).rotation.x=Math.PI/2;});
[.35,1.0].forEach(y=>bx(-w/2,y-.04,-d/2,w/2,y,d/2,tr));cyl(V(-w/2-.15,1.15,-d/2+.06),V(-w/2-.15,1.15,d/2-.06),.02,.02,ch);[-1,1].forEach(s=>cyl(V(-w/2,1.02,s*(d/2-.06)),V(-w/2-.15,1.15,s*(d/2-.06)),.018,.018,ch));
const pc=M('#f4f0e8');sph(.13,M('#e8e4dc'),null,[-.15,1.13,0],[1,.85,1]);cyl(V(-.03,1.1,0),V(.05,1.2,0),.025,.018,M('#e8e4dc'));[.22,.38].forEach((X,i)=>{add(new THREE.CylinderGeometry(.09,.09,.015,10),pc,null,[X,1.01,i?.12:-.1]);add(new THREE.CylinderGeometry(.05,.04,.07,8),pc,null,[X,1.05,i?.12:-.1]);});
for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.18,.18,.02,12),pc,null,[0,.37+i*.025,0]);if(o.steam!==false)steamAt([-.05,1.24,0],5);},
// 咖啡廳
espresso(o){const c=o.c||'#b83a2a',ch=M('#d8dce0'),bd=M(c),bk=M('#1a1a1e');bx(-.48,0,-.3,.48,.06,.3,ch);bx(-.45,.06,-.28,.45,.62,.28,bd);bx(-.48,.62,-.3,.48,.68,.3,ch);bx(-.36,.04,.2,.36,.08,.4,M('#3a3a3e'));
[-.18,.18].forEach(X=>{add(new THREE.CylinderGeometry(.07,.08,.08,10),ch,null,[X,.4,.33]);bx(X-.03,.34,.33,X+.03,.37,.6,bk);add(new THREE.CylinderGeometry(.045,.035,.06,8),M('#f4f0e8'),null,[X,.11,.33]);});
const gm=add(new THREE.CircleGeometry(.07,12),M('#f4f0e8'),null,[0,.5,.281]);[0,1,2].forEach(i=>add(new THREE.CylinderGeometry(.045,.035,.07,8),M('#f4f0e8'),null,[-.25+i*.2,.72,-.05]));
cyl(V(.4,.45,.2),V(.46,.15,.32),.012,.012,ch);if(o.steam!==false)steamAt([.46,.2,.34],6);},
pendant(o){const y=o.y||4.4,g=new THREE.Group();g.position.set(0,6.3,0);DEF.add(g);cyl(V(0,0,0),V(0,y-6.3+.3,0),.012,.012,M('#1a1a1a'),g);const c=o.c||'#2a4a3a';add(new THREE.CylinderGeometry(.06,.34,.32,14,1,true),M(c),g,[0,y-6.3+.14,0]);
const bm=M('#fff0c0',{e:'#ffd080'});GLOW.push(bm);sph(.08,bm,g,[0,y-6.3,0]);const cn=add(new THREE.ConeGeometry(1.1,y-.1,18,1,true),glowM(o.lc||'#ffd890',.05),g,[0,(y-6.3)-(y-.1)/2,0]);
const pl=new THREE.PointLight(o.lc||'#ffcf8a',.9,6,1.4);pl.position.set(0,y-6.3-.2,0);g.add(pl);lamps.push(pl);const ph=rnd()*6;ANIM.push(t=>{g.rotation.z=Math.sin(t*.8+ph)*(o.sway!=null?o.sway:.015);});},
cafetable(o){const r=o.r||.55,tp=1.3,ir=M('#1e1e22'),wd=M(o.wc||'#5a3420');add(new THREE.CylinderGeometry(r,r,.06,20),M(o.c||'#ece8e0'),null,[0,tp,0]);cyl(V(0,.04,0),V(0,tp-.03,0),.05,.05,ir);add(new THREE.CylinderGeometry(.3,.32,.05,14),ir,null,[0,.025,0]);
const n=o.n!=null?o.n:2;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(o.a||0),g=new THREE.Group();g.position.set(Math.cos(a)*(r+.5),0,Math.sin(a)*(r+.5));g.rotation.y=-a-Math.PI/2;DEF.add(g);
add(new THREE.CylinderGeometry(.26,.26,.06,14),wd,g,[0,.9,0]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(V(p[0]*.2,.9,p[1]*.2),V(p[0]*.25,0,p[1]*.25),.02,.025,wd,g));
cyl(V(-.19,.9,-.18),V(-.19,1.55,-.2),.02,.02,wd,g);cyl(V(.19,.9,-.18),V(.19,1.55,-.2),.02,.02,wd,g);add(new THREE.TorusGeometry(.2,.022,5,14,Math.PI),wd,g,[0,1.5,-.2]);}
if(o.cups!==false){const pc=M('#f4f0e8');for(let i=0;i<Math.max(1,n);i++){const a=i/Math.max(1,n)*Math.PI*2+(o.a||0),X=Math.cos(a)*r*.55,Z=Math.sin(a)*r*.55;add(new THREE.CylinderGeometry(.1,.1,.015,10),pc,null,[X,tp+.04,Z]);add(new THREE.CylinderGeometry(.055,.045,.08,8),pc,null,[X,tp+.09,Z]);add(new THREE.CircleGeometry(.045,8),M('#4a2a18'),null,[X,tp+.131,Z]).rotation.x=-Math.PI/2;}if(o.steam)steamAt([Math.cos(o.a||0)*r*.55,tp+.14,Math.sin(o.a||0)*r*.55],5);}},
cakecase(o){const w=o.w||1.8,d=o.d||.8,c=o.c||'#6a4228';bx(-w/2,0,-d/2,w/2,1.0,d/2,M(c));bx(-w/2+.08,.12,d/2,w/2-.08,.9,d/2+.02,M(shade(c,.15)));bx(-w/2-.03,1.0,-d/2-.03,w/2+.03,1.04,d/2+.03,M('#d8dce0'));
add(new THREE.BoxGeometry(w,.7,d),M('#d8eef4',{op:.22}),null,[0,1.39,0]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*w/2-.015,1.04,p[1]*d/2-.015,p[0]*w/2+.015,1.74,p[1]*d/2+.015,M('#d8dce0')));bx(-w/2-.03,1.74,-d/2-.03,w/2+.03,1.78,d/2+.03,M('#d8dce0'));
const lm=M('#fff6e0',{e:'#fff0d0'});GLOW.push(lm);plane(w-.1,d-.1,lm,[0,1.735,0],0,Math.PI/2);const K=['#f4e0c8','#5a3020','#f0b0c0','#f4f0e0','#e8c060'],rd=M('#d82a3a'),cr=M('#fff8f0');
let i=0;for(let X=-w/2+.22;X<w/2-.1;X+=.36,i++){const k=K[i%K.length];add(new THREE.CylinderGeometry(.14,.14,.14,10),M(k),null,[X,1.13,-.12]);add(new THREE.CylinderGeometry(.14,.14,.03,10),cr,null,[X,1.215,-.12]);if(i%2===0)sph(.04,rd,null,[X,1.25,-.12]);
add(new THREE.BoxGeometry(.18,.12,.16),M(K[(i+2)%K.length]),null,[X+.05,1.1,.18]);}},
// 頂樓房
rafters(o){const w=o.w||9.4,n=o.n||5,len=o.len||3.2,drop=o.drop||1.9,h0=o.h||6.25,c=M(o.c||'#5a3a22'),cd=M(shade(o.c||'#5a3a22',-.25)),a=Math.atan2(drop,len),L=Math.hypot(len,drop);
for(let i=0;i<n;i++){const X=n>1?-w/2+i*w/(n-1):0,m=add(new THREE.BoxGeometry(.26,.3,L),c,null,[X,h0-drop/2,len/2]);m.rotation.x=a;}
bx(-w/2-.15,h0-.25,.02,w/2+.15,h0+.08,.4,cd);const pm=add(new THREE.BoxGeometry(w+.3,.24,.26),cd,null,[0,h0-drop*.62-.1,len*.62]);pm.rotation.x=a;},
garland(o){const w=o.w||6,y=o.y||4.6,sag=o.sag!=null?o.sag:.6,n=o.n||Math.round(w*(o.big?1.1:1.4)),cols=o.cols||['#ffe6a0'],wm=M('#2a2a2a'),Y=X=>y-sag*(1-Math.pow(2*X/w,2));let px=-w/2;
for(let s=1;s<=24;s++){const nx=-w/2+s*w/24;cyl(V(px,Y(px),0),V(nx,Y(nx),0),.01,.01,wm);px=nx;}const B=[],br=o.r||(o.big?.2:.1);for(let i=0;i<n;i++){const X=-w/2+(i+.5)*w/n,col=cols[i%cols.length],b=add(new THREE.SphereGeometry(br,6,4),glowM(col),null,[X,Y(X)-br,0]);B.push([b,rnd()*6]);if(o.big){const hs=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85}));hs.scale.set(1.3,1.3,1);hs.position.set(X,Y(X)-br,0);DEF.add(hs);B.push([hs,rnd()*6,1.3]);}}
const pl=new THREE.PointLight(o.lc||'#ffd890',o.big?1.3:.5,o.big?9:5,1.5);pl.position.set(0,y-sag,.3);DEF.add(pl);lamps.push(pl);ANIM.push(t=>B.forEach(q=>{const k=.8+.35*Math.max(0,Math.sin(t*2+q[1]));if(q[2])q[0].scale.set(q[2]*k,q[2]*k,1);else q[0].scale.setScalar(k);}));},
// 溫泉浴場
onsen(o){const w=o.w||4,d=o.d||2.6,c=o.c||'#8ac8c0',up=o._pd||0,wl=up-.09,cw=Math.round(w*12),ch=Math.round(d*12),[cx,tx]=canvasTex(cw,ch);const sf=add(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx}),null,[0,wl,0]);sf.rotation.x=-Math.PI/2;
const nr=Math.round((w+d)*3.4);for(let i=0;i<nr;i++){const t=i/nr*4,s=Math.floor(t),u=t-s,X=s===0?-w/2+u*w:s===1?w/2:s===2?w/2-u*w:-w/2,Z=s===0?-d/2:s===1?-d/2+u*d:s===2?d/2:d/2-u*d;const m=add(new THREE.IcosahedronGeometry(.26+rnd()*.16,0),M(shade(o.rc||'#7a7872',(rnd()-.5)*.3)),null,[X,up+.04,Z]);m.rotation.set(rnd()*3,rnd()*3,0);m.scale.y=.55;}
const pl=new THREE.PointLight(c,.6,7,1.3);pl.position.set(0,up+.6,0);DEF.add(pl);
const pm=puffTex(),PF=[];for(let i=0;i<(o.steam!=null?o.steam:14);i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:pm,color:'#f4f2ee',transparent:true,depthWrite:false,opacity:0}));DEF.add(sp);PF.push({sp,x:(rnd()-.5)*w*.85,z:(rnd()-.5)*d*.8,t:rnd(),v:.12+rnd()*.1,s:1+rnd()*1.2});}
let acc=-1,last=-1;ANIM.push(t=>{const dt=last<0?0:Math.min(.1,t-last);last=t;PF.forEach(q=>{q.t+=dt*q.v;if(q.t>1){q.t-=1;q.x=(Math.random()-.5)*w*.85;q.z=(Math.random()-.5)*d*.8;}q.sp.position.set(q.x+Math.sin(t*.6+q.s*3)*.25,wl+.2+q.t*2,q.z);const s=q.s*(.6+q.t*.9);q.sp.scale.set(s,s*.7,1);q.sp.material.opacity=Math.sin(Math.PI*q.t)*.3;});
if(t-acc<.12)return;acc=t;for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const v=Math.sin(i*.3+t*.8+Math.sin(j*.25+t*.5))*Math.sin(j*.4-t*.6),k=v>.55?.28:v>.2?.12:v<-.5?-.08:0;cx.fillStyle=shade(c,k);cx.fillRect(i,j,1,1);}tx.needsUpdate=true;});},
kakei(o){const h=o.h||1.3,len=o.len||.9,bm=M(o.c||'#6a8a3a'),nd=M(shade(o.c||'#6a8a3a',-.25));cyl(V(0,0,0),V(0,h,0),.09,.09,bm);for(let y=.3;y<h;y+=.35)add(new THREE.TorusGeometry(.09,.015,4,10),nd,null,[0,y,0]).rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.09,10),M('#c8c080'),null,[0,h+.001,0]).rotation.x=-Math.PI/2;
cyl(V(0,h-.15,-.05),V(0,h-.12,len),.055,.05,bm);const to=o.to!=null?o.to:-.08,wm=glowM('#d8eef4',.55),st=add(new THREE.CylinderGeometry(.025,.03,h-.17-to,6),wm,null,[0,(h-.17+to)/2,len+.02]);
const sp=add(new THREE.RingGeometry(.05,.14,10),glowM('#e8f4f8',.5),null,[0,to+.02,len+.02]);sp.rotation.x=-Math.PI/2;ANIM.push(t=>{st.scale.x=st.scale.z=.85+.3*Math.random();sp.scale.setScalar(.8+.4*Math.abs(Math.sin(t*9)));});},
oke(o){const wd=M(o.c||'#c8a070'),dk=M('#3a2a1e');bx(-.3,.36,-.2,.3,.44,.2,wd);[-.24,.24].forEach(X=>bx(X-.04,0,-.18,X+.04,.36,.18,wd));
const b=o.bucket===false?null:new THREE.Group();if(b){b.position.set(o.onStool===false?.6:0,o.onStool===false?0:.44,0);DEF.add(b);add(new THREE.CylinderGeometry(.22,.19,.28,12),wd,b,[0,.14,0]);[.06,.22].forEach(y=>add(new THREE.TorusGeometry(.205,.012,4,14),dk,b,[0,y,0]).rotation.x=Math.PI/2);add(new THREE.CircleGeometry(.2,12),M('#a8d0d8'),b,[0,.2,0]).rotation.x=-Math.PI/2;}}
});
// 露天頂樓
Object.assign(PROP,{
paperlamp(o){const h=o.h||1.3,w=o.w||.46,c=o.c||'#ff9a50',[px,pt]=canvasTex(16,32);px.fillStyle=c;px.fillRect(0,0,16,32);px.fillStyle=shade(c,.25);px.fillRect(3,4,10,22);px.fillStyle=shade(c,-.5);for(let i=0;i<=16;i+=5)px.fillRect(i,0,1,32);for(let j=0;j<=32;j+=6)px.fillRect(0,j,16,1);
const pm=M('#ffffff',{map:pt,e:'#ffffff',em:pt});GLOW.push(pm);const fm=M(o.fc||'#4a2a1a');bx(-w/2-.04,0,-w/2-.04,w/2+.04,.12,w/2+.04,fm);[0,1,2,3].forEach(i=>{const a=i*Math.PI/2;plane(w,h-.2,pm,[Math.sin(a)*w/2,.12+(h-.2)/2,Math.cos(a)*w/2],a);});
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*w/2-.03,0,p[1]*w/2-.03,p[0]*w/2+.03,h+.04,p[1]*w/2+.03,fm));bx(-w/2-.04,h-.08,-w/2-.04,w/2+.04,h+.04,w/2+.04,fm);
const pl=new THREE.PointLight(o.lc||'#ffa060',.7,5,1.5);pl.position.set(0,h*.55,0);DEF.add(pl);lamps.push(pl);},
zaisu(o){const c=o.c||'#d8503a',m=M(c);sph(.5,m,null,[0,.15,0],[1,.32,1]);const b=sph(.5,m,null,[0,.66,-.36],[.95,.95,.3]);b.rotation.x=-.3;sph(.05,M(shade(c,-.3)),null,[0,.32,0]);},
sideboard(o){const w=o.w||3,d=o.d||.8,h=o.h||1.15,c=o.c||'#8a4a2a',m=M(c),dk=M(shade(c,-.25)),hole=M(shade(c,-.6)),cw=w/4;bx(-w/2,.08,-d/2,w/2,h-.06,d/2,m);bx(-w/2-.05,h-.06,-d/2-.04,w/2+.05,h,d/2+.04,M(shade(c,.12)));[-1,1].forEach(s=>bx(s*(w/2-.1)-.06,0,-d/2+.06,s*(w/2-.1)+.06,.08,d/2-.06,dk));
[-1,1].forEach(s=>{const cx=s*(w/2-cw/2);[0,1].forEach(r=>{const y0=.16+r*(h-.28)/2,y1=y0+(h-.28)/2-.06;bx(cx-cw/2+.06,y0,d/2,cx+cw/2-.06,y1,d/2+.03,dk);sph(.035,MT.gold,null,[cx,(y0+y1)/2,d/2+.05]);});});
[[-.5,0],[.5,0],[-.5,1],[.5,1]].forEach(([u,r])=>{const cx=u*cw,y0=.16+r*(h-.28)/2,y1=y0+(h-.28)/2-.06;bx(cx-cw/2+.05,y0,d/2-.5,cx+cw/2-.05,y1,d/2+.005,hole);});
const bc=['#3a6a8a','#c8a040','#8a3a3a'];for(let i=0;i<3;i++)bx(-cw+.12+i*.11,.18,-.09,-cw+.21+i*.11,.52-i*.03,d/2-.05,M(bc[i]));},
candles(o){const n=o.n||3,wm=M(o.c||'#f4ecd8'),FL=[];for(let i=0;i<n;i++){const a=i*2.4,r=i?.17:0,X=Math.cos(a)*r,Z=Math.sin(a)*r,h=.22+((i*37)%5)*.06;add(new THREE.CylinderGeometry(.07,.07,h,8),wm,null,[X,h/2,Z]);FL.push([add(new THREE.ConeGeometry(.035,.1,5),glowM('#ffd070'),null,[X,h+.06,Z]),rnd()*6]);}
const pl=new THREE.PointLight(o.lc||'#ffb860',.45,3.5,1.6);pl.position.set(0,.45,0);DEF.add(pl);lamps.push(pl);ANIM.push(t=>FL.forEach(q=>q[0].scale.set(1,.8+.35*Math.abs(Math.sin(t*9+q[1])),1)));},
sakura(o){const h=o.h||1.3,pc=o.c||'#f4a0c0',pk=[M(pc),M(shade(pc,.25)),M(shade(pc,-.15))],tr=M('#4a3020');add(new THREE.CylinderGeometry(.32,.24,.3,12),M(o.pc||'#2a3a5a'),null,[0,.15,0]);add(new THREE.CircleGeometry(.3,12),M('#4a3a2a'),null,[0,.301,0]).rotation.x=-Math.PI/2;
const P=[V(0,.3,0),V(.12,h*.4,.05),V(-.08,h*.7,0),V(.05,h,-.04)];for(let i=0;i<3;i++)cyl(P[i],P[i+1],.07-i*.015,.06-i*.015,tr);const br=[[P[1],V(.5,h*.78,.1)],[P[2],V(-.45,h*.95,.05)],[P[2],V(.25,h*1.1,-.15)]];br.forEach(b=>cyl(b[0],b[1],.035,.02,tr));
[P[3],...br.map(b=>b[1])].forEach(c=>{for(let i=0;i<16;i++){const m=add(new THREE.IcosahedronGeometry(.07+rnd()*.05,0),pk[i%3],null,[c.x+(rnd()-.5)*.5,c.y+(rnd()-.3)*.3,c.z+(rnd()-.5)*.4]);m.rotation.set(rnd()*3,rnd()*3,0);}});},
sushi(o){const wd=M('#d8b080');bx(-.4,.04,-.18,.4,.08,.18,wd);[-.25,.25].forEach(X=>bx(X-.03,0,-.16,X+.03,.04,.16,wd));const rc=M('#f4f2ea'),tp=['#f08a50','#d83a3a','#f0d050','#f08a50','#e8e0d0','#d83a3a'];for(let i=0;i<6;i++){const X=-.27+(i%3)*.27,Z=i<3?-.08:.08;bx(X-.08,.08,Z-.045,X+.08,.14,Z+.045,rc);bx(X-.09,.14,Z-.05,X+.09,.17,Z+.05,M(tp[i]));}},
books(o){const n=o.n||3,cols=o.cols||['#3a6a8a','#c8a040','#4a7a4a','#8a3a3a'];let y=0;for(let i=0;i<n;i++){const t=.07+((i*13)%3)*.02,b=add(new THREE.BoxGeometry(.5-i*.03,t,.36-i*.02),M(cols[i%cols.length]),null,[(rnd()-.5)*.05,y+t/2,0]);b.rotation.y=(rnd()-.5)*.4;y+=t;}},
slippers(o){const c=M(o.c||'#e8d8c0'),s=M(o.sc||'#c8a070');[-.13,.13].forEach(X=>{sph(.1,s,null,[X,.03,0],[1,.25,2.2]);sph(.09,c,null,[X,.06,.08],[1.05,.55,1]);});},
cat(o){const c=M(o.c||'#1e1e24');sph(.2,c,null,[0,.2,0],[1,1.15,1.1]);sph(.15,c,null,[0,.5,.06]);[-1,1].forEach(s=>{const e=add(new THREE.ConeGeometry(.055,.12,4),c,null,[s*.08,.65,.05]);e.rotation.z=-s*.25;add(new THREE.BoxGeometry(.035,.03,.01),glowM(o.ec||'#f0d040'),null,[s*.055,.52,.205]);});
const tg=new THREE.Group();tg.position.set(0,.06,-.2);DEF.add(tg);const tl=add(new THREE.CylinderGeometry(.035,.03,.45,6),c,tg,[0,.22,0]);tl.rotation.x=-.3;ANIM.push(t=>{tg.rotation.z=Math.sin(t*1.6)*.4;});}
});
// ===== v1.1 道具 =====
Object.assign(SELFY,{bulb:1,ceilingfan:1});
Object.assign(PROP,{
// 破舊公寓的樓梯間
bulb(o){const y=o.y||4.8,top=6.05,pv=new THREE.Group();pv.position.set(0,top,0);DEF.add(pv);cyl(V(0,0,0),V(0,y-top+.22,0),.015,.015,M('#1a1a1a'),pv);add(new THREE.CylinderGeometry(.06,.07,.16,8),M('#3a3430'),pv,[0,y-top+.14,0]);
const gm=M('#fff2c0',{e:'#ffd878'});GLOW.push(gm);sph(.13,gm,pv,[0,y-top-.02,0],[1,1.25,1]);const hl=sph(.36,glowM(o.lc||'#ffe0a0',.16),pv,[0,y-top-.02,0]);const pl=new THREE.PointLight(o.lc||'#ffe6a8',.8,9,1.5);pl.position.set(0,y-top-.15,0);pv.add(pl);
if(o.blink){const sw=o.sway==null?1:o.sway,sp=o.blink===true?1:o.blink;let nx=0,on=0,k=1;ANIM.push(t=>{pv.rotation.z=Math.sin(t*.9)*.04*sw;pv.rotation.x=Math.cos(t*.7)*.03*sw;if(t>=nx){on=1-on;nx=t+(on?.9+Math.random()*1.3:.35+Math.random()*.7)/sp;}k+=(on-k)*.3;const q=on&&Math.random()<.05?k*.5:k;pl.intensity=(o.power||1.3)*(.04+.96*q);gm.emissiveIntensity=q;gm.color.set('#4a3c28').lerp(new THREE.Color('#fff2c0'),q);hl.visible=q>.5;});}
else if(o.flicker){let off=0;ANIM.push(t=>{pv.rotation.z=Math.sin(t*.9)*.04*(o.sway==null?1:o.sway);pv.rotation.x=Math.cos(t*.7)*.03*(o.sway==null?1:o.sway);if(off>0)off-=.016;else if(Math.random()<.012)off=.05+Math.random()*.2;const k=off>0?.15:1;pl.intensity=1.1*k;gm.emissiveIntensity=k;hl.visible=off<=0;});}
else{lamps.push(pl);ANIM.push(t=>{pv.rotation.z=Math.sin(t*.9)*.04*(o.sway==null?1:o.sway);pv.rotation.x=Math.cos(t*.7)*.03*(o.sway==null?1:o.sway);});}},
doormat(o){const w=o.w||1.4,d=o.d||.9,cols=o.cols||['#2e3a30','#5a4a3a','#3a3a2a'],[c,x]=cvs(28,18);for(let j=0;j<3;j++)for(let i=0;i<4;i++){x.fillStyle=cols[(i+j)%cols.length];x.fillRect(2+i*6,2+j*4.7,6,5);}x.fillStyle='#1a1a16';x.fillRect(0,0,28,2);x.fillRect(0,16,28,2);x.fillRect(0,0,2,18);x.fillRect(26,0,2,18);specks(x,28,18,'rgba(0,0,0,.2)',40);
add(new THREE.BoxGeometry(w,.04,d),[M('#1a1a16'),M('#1a1a16'),M('#ffffff',{map:T(c)}),M('#1a1a16'),M('#1a1a16'),M('#1a1a16')],null,[0,.02,0]);},
banister(o){const w=o.w||3,h=o.h||1.9,mc=M(o.c||'#2e3a32'),rc=M(o.rc||'#7a3a26');[-w/2,w/2].forEach(X=>bx(X-.07,0,-.07,X+.07,h+.05,.07,mc));for(let X=-w/2+.2;X<w/2-.1;X+=.2)cyl(V(X,.08,0),V(X,h-.1,0),.022,.022,mc);
bx(-w/2,.06,-.04,w/2,.12,.04,mc);bx(-w/2-.08,h-.1,-.09,w/2+.08,h+.06,.09,rc);bx(-w/2-.08,h+.06,-.06,w/2+.08,h+.1,.06,M(shade(o.rc||'#7a3a26',.15)));},
// 夜間的洗衣機店
washer(o){const n=o.n||1,w=o.w||1.4,h=1.8,d=1.3,stack=!!o.stack,C=o.c||'#5ab4cc',open=o.open==null?-1:o.open,spin=o.spin==null?[0]:(o.spin===true?[...Array(n*(stack?2:1)).keys()]:o.spin===false?[]:[].concat(o.spin));let idx=0;
for(let r=0;r<(stack?2:1);r++)for(let i=0;i<n;i++,idx++){const g=new THREE.Group();g.position.set((i-(n-1)/2)*w,r*h,0);DEF.add(g);const c=shade(C,(rnd()-.5)*.08+(r?.06:0)),bm=M(c),dk=M(shade(c,-.35));
add(new THREE.BoxGeometry(w-.04,h-.02,d),bm,g,[0,h/2,0]);add(new THREE.BoxGeometry(w-.04,.3,.06),dk,g,[0,h-.2,d/2+.02]);const dm=M('#2a3a2a',{e:'#4aff8a'});GLOW.push(dm);add(new THREE.BoxGeometry(.3,.1,.02),dm,g,[-w*.22,h-.2,d/2+.06]);
[.1,.3].forEach(X=>add(new THREE.CylinderGeometry(.05,.05,.04,8),M('#d8d8d8'),g,[X,h-.2,d/2+.07]).rotation.x=Math.PI/2);add(new THREE.BoxGeometry(w-.04,.08,.02),M(shade(c,.25)),g,[0,.1,d/2+.01]);
const cy=h*.47,dr=new THREE.Group();dr.position.set(0,cy,d/2+.005);g.add(dr);add(new THREE.CircleGeometry(.4,18),M('#0e1418'),dr,[0,0,.01]);
const isOpen=idx===open,dg=new THREE.Group();dg.position.set(-.48,0,.08);g.add(dg);dg.position.y=cy;dg.position.z=d/2+.04;const ring=add(new THREE.TorusGeometry(.42,.07,6,20),M('#d4d8dc'),dg,[.48,0,0]);
const gl=new THREE.MeshBasicMaterial({color:'#9ac8d8',transparent:true,opacity:.25,depthWrite:false});add(new THREE.CircleGeometry(.4,18),gl,dg,[.48,0,.02]);if(isOpen)dg.rotation.y=-1.6;
if(spin.indexOf(idx)>=0&&!isOpen){const cl=new THREE.Group();dr.add(cl);const CC=['#e05a7a','#f0e8d8','#4a7ae0','#e8c040'];for(let k=0;k<5;k++){const a=k/5*6.28;sph(.12,M(CC[k%4]),cl,[Math.cos(a)*.22,Math.sin(a)*.22,.02],[1.4,.8,.3]);}const ph=rnd()*6;ANIM.push(t=>{cl.rotation.z=t*(3+Math.sin(t*.3+ph)*1.5);g.position.x=(i-(n-1)/2)*w+Math.sin(t*41+ph)*.006;});}
if(o.note&&idx===(o.noteAt||0)){const[nc,nx]=cvs(32,20);nx.fillStyle='#f0e070';nx.fillRect(0,0,32,20);nx.fillStyle='#2a2a2a';nx.font='bold 8px sans-serif';nx.textAlign='center';nx.textBaseline='middle';nx.fillText(o.note,16,10);const pn=add(new THREE.PlaneGeometry(.62,.4),M('#ffffff',{map:T(nc)}),g,[.15,cy+.62,d/2+.04]);pn.rotation.z=.12;}}},
cart(o){const ch=M(o.c||'#b8bcc4'),[c,x]=cvs(32,16);x.strokeStyle='#ffffff';x.lineWidth=1;for(let i=0;i<=32;i+=4){x.beginPath();x.moveTo(i+.5,0);x.lineTo(i+.5,16);x.stroke();}for(let j=0;j<=16;j+=4){x.beginPath();x.moveTo(0,j+.5);x.lineTo(32,j+.5);x.stroke();}
const wm=M(o.c||'#b8bcc4',{map:T(c)});wm.transparent=true;wm.alphaTest=.5;const W=1.2,D=.8,y0=.5,y1=1.15;plane(W,y1-y0,wm,[0,(y0+y1)/2,D/2]);plane(W,y1-y0,wm,[0,(y0+y1)/2,-D/2]);plane(D,y1-y0,wm,[W/2,(y0+y1)/2,0],Math.PI/2);plane(D,y1-y0,wm,[-W/2,(y0+y1)/2,0],Math.PI/2);plane(W,D,wm,[0,y0,0],0,-Math.PI/2);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(V(p[0]*W/2,.12,p[1]*D/2),V(p[0]*W/2,y1,p[1]*D/2),.025,.025,ch);sph(.07,M('#2a2a2a'),null,[p[0]*W/2,.07,p[1]*D/2]);});cyl(V(-W/2,y1,D/2),V(W/2,y1,D/2),.02,.02,ch);cyl(V(-W/2,y1,-D/2),V(W/2,y1,-D/2),.02,.02,ch);
if(o.rack!==false){[-1,1].forEach(s=>cyl(V(s*W/2,y1,-D/2),V(s*W/2,2.1,-D/2),.025,.025,ch));cyl(V(-W/2,2.1,-D/2),V(W/2,2.1,-D/2),.025,.025,ch);}
if(o.load){const CC=['#e05a7a','#f0e8d8','#4a7ae0','#8ad0c0'];for(let k=0;k<5;k++)sph(.2,M(CC[k%4]),null,[(rnd()-.5)*.7,y0+.2,(rnd()-.5)*.4],[1.3,.6,1]);}},
shellchair(o){const n=o.n||3,cols=o.cols||['#3a8aa0','#c85a8a'],mc=M('#8a8e94'),sp=.9,L=n*sp;bx(-L/2,.62,-.08,L/2,.7,.08,mc);[-L/2+.25,L/2-.25].forEach(X=>{bx(X-.04,0,-.04,X+.04,.66,.04,mc);bx(X-.04,0,-.35,X+.04,.04,.35,mc);});
for(let i=0;i<n;i++){const X=(i-(n-1)/2)*sp,m=M(cols[i%cols.length]),g=new THREE.Group();g.position.set(X,.7,0);DEF.add(g);add(new THREE.BoxGeometry(.76,.07,.72),m,g,[0,.1,.04]);add(new THREE.BoxGeometry(.78,.1,.1),m,g,[0,.12,.4]);
const bk=add(new THREE.BoxGeometry(.74,.85,.07),m,g,[0,.6,-.34]);bk.rotation.x=-.18;add(new THREE.BoxGeometry(.76,.08,.12),m,g,[0,1.02,-.42]);}},
ceilingfan(o){const y=o.y||5.5,top=6.05,mc=M(o.c||'#5a4a3a');cyl(V(0,top,0),V(0,y+.15,0),.035,.035,mc);add(new THREE.CylinderGeometry(.2,.24,.22,12),mc,null,[0,y,0]);const bl=new THREE.Group();bl.position.y=y-.04;DEF.add(bl);
for(let i=0;i<(o.n||4);i++){const a=i/(o.n||4)*6.28,p=new THREE.Group();p.rotation.y=a;bl.add(p);add(new THREE.BoxGeometry(.08,.03,.3),M('#9a9a96'),p,[.28,0,0]);const bd=add(new THREE.BoxGeometry(1.3,.03,.3),M(o.bc||'#3a3430'),p,[1.0,0,0]);bd.rotation.x=.12;}
if(o.light!==false){const gm=M('#fff4dc',{e:'#ffe0b0'});GLOW.push(gm);sph(.18,gm,null,[0,y-.22,0],[1,.6,1]);}const sp=o.speed==null?1:o.speed;ANIM.push(t=>{bl.rotation.y=t*4.5*sp;});},
detergent(o){const n=o.n||3,cols=o.cols||['#e84a8a','#3ab0e0','#f0d040','#7ad04a'];for(let i=0;i<n;i++){const g=new THREE.Group(),c=cols[i%cols.length];DEF.add(g);const tip=o.tipped&&i===0;g.position.set((i-(n-1)/2)*.42+(tip?.15:0),tip?.17:0,tip?.25:(rnd()-.5)*.15);if(tip){g.rotation.z=Math.PI/2;g.rotation.y=.4;}
add(new THREE.BoxGeometry(.3,.5,.22),M(c),g,[0,.25,0]);add(new THREE.BoxGeometry(.3,.06,.22),M(shade(c,.2)),g,[0,.53,0]);add(new THREE.TorusGeometry(.08,.025,4,8,Math.PI),M(c),g,[.06,.56,0]);add(new THREE.CylinderGeometry(.05,.05,.08,8),M('#f0f0f0'),g,[-.08,.6,0]);add(new THREE.BoxGeometry(.2,.18,.01),M('#f4f0e8'),g,[0,.26,.115]);
if(tip){const sm=M(o.spill||'#5ac8f0',{e:shade(o.spill||'#5ac8f0',-.5)});sm.transparent=true;sm.opacity=.75;add(new THREE.CircleGeometry(.45,14),sm,null,[(i-(n-1)/2)*.42-.35,.012,.5],[1.4,1,1]).rotation.x=-Math.PI/2;}}},
// 被塗鴉的公共廁所
sink(o){const n=o.n||1,sp=o.sp||1.5,cer=M(o.c||'#eef2f2'),ch=M('#c8ccd0'),wt=new THREE.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:.75});if(o.ledge!==false)bx(-n*sp/2-.1,1.55,-.55,n*sp/2+.1,1.65,-.25,M(o.lc||'#e8ece8'));
for(let i=0;i<n;i++){const X=(i-(n-1)/2)*sp,g=new THREE.Group();g.position.set(X,0,0);DEF.add(g);add(new THREE.LatheGeometry([[.1,.95],[.3,1.0],[.42,1.18],[.46,1.38],[.44,1.42],[.36,1.4],[.3,1.22],[.06,1.12],[0,1.12]].map(q=>new THREE.Vector2(q[0],q[1])),16),cer,g,[0,0,0],[1.1,1,.85]);
bx(-.5,1.3,-.45,.5,1.42,-.3,cer);cyl(V(0,.95,0),V(0,.6,0),.04,.04,ch,g);cyl(V(0,.6,0),V(0,.6,-.45),.04,.04,ch,g);cyl(V(0,1.42,-.32),V(0,1.62,-.32),.035,.035,ch,g);cyl(V(0,1.62,-.32),V(0,1.6,-.1),.03,.025,ch,g);add(new THREE.BoxGeometry(.04,.06,.14),ch,g,[.08,1.66,-.33]);
if(o.drip!==false){const dp=sph(.025,wt,g,[0,1.55,-.1]);const ph=rnd()*2;ANIM.push(t=>{const k=((t+ph)%1.6)/1.6;dp.position.y=k<.5?1.56:1.56-(k-.5)/.5*(1.56-1.14);dp.visible=k>.2;});}}},
stalls(o){const n=o.n||3,sw=o.w||1.6,d=o.d||2.2,h=o.h||3.0,c=o.c||'#8a9aa8',op=o.open==null?1:o.open,pm=M(c),wm=M(shade(c,-.22)),ch=M('#c8ccd0'),y0=.3,cer=M('#eef2f2');
for(let i=0;i<=n;i++){const X=-n*sw/2+i*sw;bx(X-.04,y0,-d/2,X+.04,h,d/2-.04,wm);bx(X-.05,h,-d/2,X+.05,h+.05,d/2,ch);bx(X-.06,0,d/2-.1,X+.06,y0,d/2,ch);}bx(-n*sw/2,h-.06,d/2-.08,n*sw/2,h,d/2,ch);
for(let i=0;i<n;i++){const X0=-n*sw/2+i*sw,[cc,cx]=cvs(32,64);cx.fillStyle=shade(c,(rnd()-.5)*.08);cx.fillRect(0,0,32,64);specks(cx,32,64,'rgba(0,0,0,.1)',60);if(o.tags!==false)tagPaint(cx,1,4,30,52,2+Math.floor(rnd()*3));
const dg=new THREE.Group();dg.position.set(X0+.06,0,d/2-.02);DEF.add(dg);const dw=sw-.12,dm=add(new THREE.BoxGeometry(dw,h-y0-.12,.05),[pm,pm,pm,pm,M('#ffffff',{map:T(cc)}),pm],dg,[dw/2,(h+y0-.12)/2,0]);
add(new THREE.BoxGeometry(.1,.06,.03),M(i===op?'#3ab04a':'#c83a3a'),dg,[dw-.2,1.8,.04]);if(i===op)dg.rotation.y=.9;
const t=new THREE.Group();t.position.set(X0+sw/2,0,-d/2+.45);DEF.add(t);add(new THREE.CylinderGeometry(.26,.2,.6,12),cer,t,[0,.3,.25]);add(new THREE.TorusGeometry(.25,.05,5,12),M('#e0e4e4'),t,[0,.62,.25]).rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.6,.55,.22),cer,t,[0,.95,-.12]);}
bx(-n*sw/2,y0,-d/2,n*sw/2,h,-d/2+.04,wm);}
});
// ===== v1.2 道具 =====
Object.assign(SELFY,{sunrays:1});
const GLASS=()=>new THREE.MeshBasicMaterial({color:'#d8f0ff',transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide});
Object.assign(PROP,{
// 溫室
pottingbench(o){const w=o.w||3.6,d=o.d||1.1,h=1.7,c=o.c||'#7a5a3a',wm=M(c),dk=M(shade(c,-.3)),tc=M('#b8643a'),soil=M('#3a2a1e'),lf=M('#5a9a40');
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*(w/2-.1)-.07,0,p[1]*(d/2-.08)-.07,p[0]*(w/2-.1)+.07,h-.04,p[1]*(d/2-.08)+.07,dk));
for(let Z=-d/2;Z<d/2-.05;Z+=.22){bx(-w/2,h-.08,Z,w/2,h,Z+.17,M(shade(c,(rnd()-.5)*.15)));bx(-w/2+.1,.5,Z,w/2-.1,.56,Z+.17,M(shade(c,(rnd()-.5)*.15-.05)));}bx(-w/2,h,-d/2,w/2,h+.5,-d/2+.06,wm);
const np=o.pots==null?3:o.pots;for(let i=0;i<np;i++){const X=-w/2+.4+i*.4,Z=(rnd()-.5)*.4;add(new THREE.CylinderGeometry(.14,.1,.24,10),tc,null,[X,h+.12,Z]);add(new THREE.CircleGeometry(.12,10),soil,null,[X,h+.235,Z]).rotation.x=-Math.PI/2;for(let k=0;k<3;k++){const a=rnd()*6.28;cyl(V(X,h+.24,Z),V(X+Math.cos(a)*.1,h+.42+rnd()*.12,Z+Math.sin(a)*.1),.012,.008,lf);}}
const tx=-w/2+.4+np*.4;if(o.tray!==false){bx(tx,h,-.3,tx+.7,h+.1,.25,M('#2a2a2a'));for(let i=0;i<4;i++)for(let j=0;j<3;j++)sph(.05,lf,null,[tx+.1+i*.16,h+.14,-.2+j*.18],[1,.6,1]);}
if(o.box!==false){const X=w/2-.6;bx(X-.5,h,-.25,X+.5,h+.42,.25,M('#5a3e28'));bx(X-.46,h+.4,-.21,X+.46,h+.41,.21,soil);for(let i=0;i<4;i++){const px=X-.36+i*.24,ht=.8+rnd()*.7;cyl(V(px,h+.4,0),V(px+(rnd()-.5)*.15,h+.4+ht,(rnd()-.5)*.1),.02,.012,M('#4a8a34'));for(let k=0;k<3;k++){const l=add(new THREE.BoxGeometry(.18,.02,.06),lf,null,[px+.06,h+.6+k*ht/3.5,0]);l.rotation.z=.6*(k%2?1:-1);}}}},
wheelbarrow(o){const c=M(o.c||'#2e5a3a'),k=M('#2a2a2a'),hd=M('#6a4a30'),tub=new THREE.Group();tub.position.set(0,.5,0);tub.rotation.x=-.12;DEF.add(tub);
add(new THREE.CylinderGeometry(.7,.42,.55,4,1,true),c,tub,[0,.27,0],[1,1,1.35]).rotation.y=Math.PI/4;add(new THREE.CylinderGeometry(.42,.42,.02,4),c,tub,[0,0,0],[1,1,1.35]).rotation.y=Math.PI/4;
add(new THREE.TorusGeometry(.32,.09,6,16),k,null,[0,.4,1.05]).rotation.y=Math.PI/2;add(new THREE.CylinderGeometry(.1,.1,.2,8),M('#c8c8c8'),null,[0,.4,1.05]).rotation.z=Math.PI/2;
[-1,1].forEach(s=>{cyl(V(s*.12,.55,.55),V(s*.06,.4,1.05),.03,.03,k);cyl(V(s*.36,.5,.7),V(s*.44,.95,-1.3),.035,.03,k);add(new THREE.CylinderGeometry(.045,.045,.3,8),hd,null,[s*.44,.95,-1.2]).rotation.x=Math.PI/2-.25;cyl(V(s*.33,.5,-.35),V(s*.36,0,-.5),.03,.03,k);});
if(o.load!==false){add(new THREE.CircleGeometry(.62,4),M('#3a2a1e'),tub,[0,.45,0],[1,1.35,1]).rotation.set(-Math.PI/2,0,Math.PI/4);const b=add(new THREE.BoxGeometry(.6,.25,.45),M('#1e1e20'),tub,[.05,.58,-.05]);b.rotation.set(.3,.4,.1);}},
soilbag(o){const n=o.n||2,[lx,lt]=canvasTex(16,16);lx.fillStyle='#f0ece0';lx.fillRect(0,0,16,16);lx.fillStyle='#4a8a3a';lx.beginPath();lx.ellipse(8,7,4,5,.5,0,7);lx.fill();lx.fillStyle='#2a2a2a';lx.fillRect(2,13,12,1);const bm=M(o.c||'#1e1e22'),lm=M('#ffffff',{map:lt});
for(let i=0;i<n;i++){const g=new THREE.Group();g.position.set((i-(n-1)/2)*.75,i%2?.05:0,(rnd()-.5)*.2);g.rotation.y=(rnd()-.5)*.5;if(i%2)g.rotation.x=-.25;DEF.add(g);sph(.42,bm,g,[0,.32,0],[.9,.75,.55]);add(new THREE.BoxGeometry(.64,.5,.4),bm,g,[0,.3,0]);add(new THREE.PlaneGeometry(.3,.3),lm,g,[0,.36,.205]);}},
wateringcan(o){const c=o.c||'#c8a030',m=M(c);add(new THREE.CylinderGeometry(.26,.3,.5,14),m,null,[0,.25,0]);add(new THREE.CylinderGeometry(.27,.27,.03,14),M(shade(c,-.25)),null,[0,.5,0]);cyl(V(0,.12,.25),V(0,.6,.8),.05,.035,m);add(new THREE.CylinderGeometry(.08,.04,.1,10),m,null,[0,.63,.84]).rotation.x=-.8;add(new THREE.TorusGeometry(.22,.035,6,14,Math.PI),m,null,[0,.5,-.05]).rotation.y=Math.PI/2;},
rattanchair(o){const c=o.c||'#c8904a',m=M(c),dk=M(shade(c,-.25));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(V(p[0]*.38,0,p[1]*.38),V(p[0]*.28,.9,p[1]*.28),.03,.03,dk));add(new THREE.TorusGeometry(.55,.04,6,24),m,null,[0,.92,0]).rotation.x=Math.PI/2;
const bk=new THREE.Group();bk.position.set(0,.92,-.1);bk.rotation.x=-.35;DEF.add(bk);add(new THREE.TorusGeometry(.75,.045,6,28,Math.PI),m,bk,[0,0,0]);for(let i=1;i<10;i++){const a=i/10*Math.PI;cyl(V(Math.cos(a)*.75,Math.sin(a)*.75,0),V(Math.cos(a)*.25,Math.sin(a)*.12,.1),.018,.018,m,bk);}
add(new THREE.CylinderGeometry(.5,.5,.12,18),M(o.cc||'#d8c090'),null,[0,1.0,.05]);sph(.04,dk,null,[0,1.07,.05]);},
// 斜斜照進來的光束，會慢慢明暗起伏（站在光裡不會擋到）
sunrays(o){const n=o.n||4,c=o.c||'#ffd890',R=[],tilt=o.tilt==null?.55:o.tilt;for(let i=0;i<n;i++){const m=glowM(c,.06+rnd()*.05),w=.5+rnd()*.7;[0,Math.PI/2].forEach(ry=>{const p=add(new THREE.PlaneGeometry(w,8.5),m,null,[(i-(n-1)/2)*1.1,(o.y||3.2),0]);p.rotation.set(0,ry,tilt);});R.push([m,m.opacity,rnd()*6]);}
ANIM.push(t=>R.forEach(q=>q[0].opacity=q[1]*(.75+.25*Math.sin(t*.4+q[2]))));},
// 冷凍血庫
bloodrack(o){const w=o.w||2.4,d=o.d||.7,h=o.h||4,ns=o.n||4,st=M('#6a767e'),fz=M('#eef4f8'),dk=M('#7a0a10'),tube=M('#9a1018'),[lx,lt]=canvasTex(8,12);lx.fillStyle='#8a0a12';lx.fillRect(0,0,8,12);lx.fillStyle='#f4f4f0';lx.fillRect(1,3,6,5);lx.fillStyle='#2a2a2a';lx.fillRect(2,4,4,1);lx.fillRect(2,6,3,1);const bm=M('#ffffff',{map:lt}),ic=o.ice?['#bfe6f4','#9fd2ea','#dff3fa'].map(q=>M(q)):0,tg=o.ice&&M('#f4f4f0');
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*w/2-.04,0,p[1]*d/2-.04,p[0]*w/2+.04,h,p[1]*d/2+.04,st));
for(let s=0;s<ns;s++){const y=.25+s*(h-.4)/(ns-1);bx(-w/2,y,-d/2,w/2,y+.05,d/2,st);bx(-w/2,y+.05,-d/2,w/2,y+.08,d/2,fz);if(s===ns-1)continue;if(o.ice){const nc=Math.floor((w-.1)/.3);for(let i=0;i<nc;i++){if(rnd()<.12)continue;const X=-w/2+.2+i*.3,Y=y+.2,c=add(new THREE.CylinderGeometry(.11,.11,d*.9,8),ic[Math.floor(rnd()*3)],null,[X,Y,0]);c.rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.12,.09,.01),tg,null,[X,Y,d*.45+.01]);}continue;}const nb=Math.floor((w-.1)/.26);for(let i=0;i<nb;i++){if(rnd()<.12)continue;const X=-w/2+.18+i*.26,ht=.5+rnd()*.12,b=add(new THREE.BoxGeometry(.2,ht,.42),[bm,bm,dk,dk,bm,bm],null,[X,y+.08+ht/2,(rnd()-.5)*.08]);b.rotation.z=(rnd()-.5)*.12;cyl(V(X,y+.08+ht,0),V(X+.05,y+.2+ht,.12),.012,.012,tube);}}},
bloodbin(o){const n=o.n||2,c=o.c||'#8a98a4',[fx,ft]=canvasTex(16,12);fx.fillStyle=c;fx.fillRect(0,0,16,12);for(let i=0;i<60;i++){fx.fillStyle=`rgba(255,255,255,${(.3+rnd()*.6).toFixed(2)})`;fx.fillRect(Math.floor(rnd()*16),Math.floor(rnd()*12),1,1);}fx.fillStyle=shade(c,-.45);fx.fillRect(0,0,16,1);fx.fillRect(0,11,16,1);fx.fillRect(0,0,1,12);fx.fillRect(15,0,1,12);fx.fillRect(5,3,6,2);fx.fillStyle='rgba(255,255,255,.75)';fx.fillRect(1,1,14,1);
const bm=M('#ffffff',{map:ft}),rd=M('#8a0a12'),lb=M('#f0f0ea'),inner=M('#5a0810'),rim=M('#f4f8fa'),stack=Math.max(1,o.stack==null?Math.min(2,n):o.stack),cols=Math.ceil(n/stack);let i=0;
for(let r=0;r<cols;r++)for(let s=0;s<stack&&i<n;s++,i++){const g=new THREE.Group();g.position.set((r-(cols-1)/2)*1.15,s*.72,0);g.rotation.y=(rnd()-.5)*.12;DEF.add(g);add(new THREE.BoxGeometry(1.05,.7,.75),bm,g,[0,.35,0]);
const top=s===stack-1||i===n-1;if(top){add(new THREE.BoxGeometry(.94,.02,.64),inner,g,[0,.7,0]);[[0,.36,1.07,.05],[0,-.36,1.07,.05]].forEach(q=>add(new THREE.BoxGeometry(q[2],.05,q[3]),rim,g,[0,.7,q[1]]));for(let k=0;k<4;k++){const b=add(new THREE.BoxGeometry(.18,.3,.36),rd,g,[-.33+k*.22,.75,(rnd()-.5)*.1]);b.rotation.z=(rnd()-.5)*.5;add(new THREE.BoxGeometry(.12,.1,.005),lb,g,[-.33+k*.22,.78,.185]);}}}},
vials(o){const n=o.n||2,C=['#8a0a12','#a8141c','#5a0608'],caps=['#e8e8e8','#5a8ae0','#e05a5a','#9a5ae0','#f0c040'],gl=new THREE.MeshBasicMaterial({color:'#e8f0f4',transparent:true,opacity:.35,depthWrite:false}),wm=M('#e8ecee'),BL=C.map(c=>M(c)),CP=caps.map(c=>M(c));
for(let r=0;r<n;r++){const g=new THREE.Group();g.position.set((r-(n-1)/2)*.95,0,0);DEF.add(g);add(new THREE.BoxGeometry(.85,.12,.36),wm,g,[0,.18,0]);add(new THREE.BoxGeometry(.85,.04,.36),wm,g,[0,.02,0]);[-1,1].forEach(s=>add(new THREE.BoxGeometry(.04,.22,.36),wm,g,[s*.41,.11,0]));
for(let i=0;i<8;i++)for(let j=0;j<3;j++){if(rnd()<.1)continue;const px=-.35+i*.1,pz=-.11+j*.11,ht=.32+rnd()*.06,lv=.4+rnd()*.5;add(new THREE.CylinderGeometry(.03,.03,ht,8),gl,g,[px,.06+ht/2,pz]);add(new THREE.CylinderGeometry(.026,.026,ht*lv,6),BL[(i+j)%3],g,[px,.06+ht*lv/2,pz]);add(new THREE.CylinderGeometry(.034,.034,.05,8),CP[j===1&&rnd()<.3?i%5:r%5],g,[px,.08+ht,pz]);}}},
// 深夜的醫院
hospbed(o){const st=M('#c8ccd0'),dk=M('#4a4e52'),wh=M('#f2f2ee'),bd=M('#d8d4c8');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(V(p[0]*.8,.18,p[1]*1.6),V(p[0]*.8,.9,p[1]*1.6),.04,.04,st);sph(.09,dk,null,[p[0]*.8,.09,p[1]*1.6]);});
bx(-.85,.85,-1.7,.85,.98,1.7,st);bx(-.8,.98,-1.65,.8,1.28,1.65,wh);bx(-.9,.85,-1.85,.9,2.2,-1.75,bd);bx(-.9,.85,1.75,.9,1.7,1.85,bd);if(o.blanket!==false)bx(-.84,1.26,-.4,.84,1.38,1.7,M(o.c||'#9ab8d0'));bx(-.55,1.28,-1.55,.55,1.5,-1.05,wh);
if(o.rail!==false)[-1,1].forEach(s=>{cyl(V(s*.9,1.65,-1.3),V(s*.9,1.65,.3),.025,.025,st);cyl(V(s*.9,1.3,-1.3),V(s*.9,1.65,-1.3),.025,.025,st);cyl(V(s*.9,1.3,.3),V(s*.9,1.65,.3),.025,.025,st);});
if(o.stain)add(new THREE.CircleGeometry(.35,10),M('#6a0a10'),null,[.2,1.395,.4],[1,1.4,1]).rotation.x=-Math.PI/2;},
ivpole(o){const st=M('#c8ccd0'),dk=M('#3a3e42'),bc=o.blood?'#8a0a12':'#d8eef4',bg=GLASS();bg.opacity=.4;for(let i=0;i<5;i++){const a=i/5*6.28;cyl(V(0,.15,0),V(Math.cos(a)*.45,.1,Math.sin(a)*.45),.03,.03,st);sph(.06,dk,null,[Math.cos(a)*.45,.06,Math.sin(a)*.45]);}
cyl(V(0,.1,0),V(0,4.3,0),.03,.025,st);cyl(V(-.3,4.25,0),V(.3,4.25,0),.02,.02,st);add(new THREE.BoxGeometry(.32,.5,.1),bg,null,[.25,3.85,0]);const lv=o.level==null?.7:o.level;add(new THREE.BoxGeometry(.28,.46*lv,.07),M(bc),null,[.25,3.62+.46*lv/2,0]);
add(new THREE.CylinderGeometry(.035,.035,.18,8),bg,null,[.25,3.45,0]);const dp=sph(.018,M(bc),null,[.25,3.5,0]);add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.25,3.36,0),V(.3,2.6,.15),V(.2,1.6,.3),V(.45,1.3,.6)]),16,.012,4,false),new THREE.MeshBasicMaterial({color:o.blood?'#8a1018':'#d8e4e8',transparent:true,opacity:.7}));
ANIM.push(t=>{const k=(t*.9)%1;dp.position.y=3.52-k*.12;dp.visible=k<.85;});},
wheelchair(o){const st=M('#b8bcc2'),sc=M(o.c||'#2a3a5a'),dk=M('#222222');[-1,1].forEach(s=>{add(new THREE.TorusGeometry(.5,.05,6,20),dk,null,[s*.45,.55,-.1]).rotation.y=Math.PI/2;add(new THREE.TorusGeometry(.44,.015,4,20),st,null,[s*.5,.55,-.1]).rotation.y=Math.PI/2;
sph(.08,dk,null,[s*.32,.08,.55]);cyl(V(s*.32,.12,.55),V(s*.34,.85,.45),.02,.02,st);cyl(V(s*.36,.85,-.4),V(s*.36,1.9,-.5),.025,.025,st);cyl(V(s*.36,1.9,-.5),V(s*.36,1.95,-.75),.03,.03,dk);cyl(V(s*.38,1.2,-.35),V(s*.38,1.2,.35),.03,.03,dk);cyl(V(s*.38,.85,.3),V(s*.38,1.2,.3),.02,.02,st);cyl(V(s*.15,.85,.45),V(s*.15,.25,.65),.02,.02,st);});
bx(-.36,.82,-.45,.36,.9,.42,sc);bx(-.36,.9,-.5,.36,1.75,-.44,sc).rotation.x=-.08;bx(-.3,.22,.55,.3,.26,.8,dk);},
monitor(o){const st=M('#c8ccd0'),up=o.stand!==false;if(up){for(let i=0;i<5;i++){const a=i/5*6.28;cyl(V(0,.12,0),V(Math.cos(a)*.4,.08,Math.sin(a)*.4),.03,.03,st);}cyl(V(0,.1,0),V(0,2.6,0),.04,.04,st);}const y0=up?2.6:0;bx(-.5,y0,-.25,.5,y0+.75,.2,M('#dcdcd4'));
const[sx,stx]=canvasTex(40,24);plane(.82,.55,new THREE.MeshBasicMaterial({map:stx}),[0,y0+.4,.205]);const pl=new THREE.PointLight(o.flat?'#ff5a5a':'#5aff8a',.35,3,1.6);pl.position.set(0,y0+.4,.7);DEF.add(pl);let acc=-1;
ANIM.push(t=>{if(t-acc<.06)return;acc=t;const flat=o.flat,col=flat?'#ff3a3a':'#4aff7a';sx.fillStyle='#04100a';sx.fillRect(0,0,40,24);const sh=Math.floor(t*20);for(let i=0;i<30;i++){const k=(i+sh)%22,Y=flat?12:k===8?3:k===9?19:k===10?9:k===14?10:12;sx.fillStyle=col;sx.globalAlpha=.25+.75*i/30;sx.fillRect(i,Y,1,1);if(!flat&&k===8)sx.fillRect(i,3,1,9);if(!flat&&k===9)sx.fillRect(i,12,1,7);}sx.globalAlpha=1;
sx.font='7px monospace';sx.fillStyle=col;sx.fillText(flat?'--':String(o.bpm||72+Math.round(Math.sin(t)*3)),31,9);sx.fillStyle='#4ae0ff';sx.fillText(flat?'--':'98',31,19);stx.needsUpdate=true;pl.intensity=flat?(Math.sin(t*6)>0?.5:.1):.35;});},
privacy(o){const w=o.w||3,h=o.h||5,c=o.c||'#a8c8d4',top=5.9,m=M(c),m2=M(shade(c,-.12)),L=w*(o.open==null?1:o.open),n=Math.max(2,Math.round(L/.25));cyl(V(-w/2-.1,top,0),V(w/2+.1,top,0),.03,.03,M('#c8ccd0'));
for(let i=0;i<n;i++){const X0=-w/2+i*L/n,p=plane((L/n)/Math.cos(.45),h,i%2?m:m2,[X0+L/n/2,top-.15-h/2,i%2?.06:-.06]);p.rotation.y=i%2?.45:-.45;}},
// 90 年代遊戲廳
fighter(o){const n=o.n||1,sp=1.25,C=o.cols||[o.c||'#e8e4dc','#2a2a3a'],LC=['#ff3ab0','#3ae0ff','#ffe03a'];for(let i=0;i<n;i++){const g=new THREE.Group();g.position.set((i-(n-1)/2)*sp,0,0);DEF.add(g);const bm=M(C[i%C.length]),dk=M('#141418');
add(new THREE.BoxGeometry(1.15,1.25,1.0),bm,g,[0,.62,-.1]);add(new THREE.BoxGeometry(1.15,.18,.55),bm,g,[0,1.33,.3]).rotation.x=.12;add(new THREE.BoxGeometry(1.1,.03,.5),dk,g,[0,1.43,.3]).rotation.x=.12;add(new THREE.BoxGeometry(1.15,1.1,.9),bm,g,[0,1.95,-.35]);add(new THREE.BoxGeometry(1.15,.35,.6),bm,g,[0,2.65,-.25]);
add(new THREE.BoxGeometry(1.0,.25,.02),glowM(o.lc||LC[i%3]),g,[0,2.65,.06]);[-.42,.12].forEach((X,p)=>{cyl(V(X,1.45,.32),V(X,1.6,.34),.015,.015,M('#c8c8c8'),g);sph(.05,M(p?'#3060e0':'#e03030'),g,[X,1.62,.34]);for(let k=0;k<6;k++)add(new THREE.CylinderGeometry(.03,.03,.03,8),M(['#e03030','#f0c030','#3060e0'][k%3]),g,[X+.13+(k%3)*.09,1.46,.24+Math.floor(k/3)*.1]);});
const[sx,stx]=canvasTex(32,24),scr=add(new THREE.PlaneGeometry(.92,.7),new THREE.MeshBasicMaterial({map:stx}),g,[0,1.95,.105]);scr.rotation.x=-.1;if(o.stool!==false){add(new THREE.CylinderGeometry(.24,.24,.1,12),M('#c83a3a'),g,[0,.95,.95]);cyl(V(0,0,.95),V(0,.9,.95),.04,.04,M('#8a8e94'),g);add(new THREE.CylinderGeometry(.25,.28,.04,12),M('#8a8e94'),g,[0,.02,.95]);}
const ph=rnd()*10,off=o.off===i,pl=new THREE.PointLight('#8ac0ff',off?0:.45,4,1.6);pl.position.set(0,1.9,.9);g.add(pl);let acc=-1;
const fig=(X,Y,c1,face,hit)=>{sx.fillStyle='#f0c8a0';sx.fillRect(X,Y-10,2,2);sx.fillStyle=c1;sx.fillRect(X-1,Y-8,3,4);sx.fillRect(X-1,Y-4,1,4);sx.fillRect(X+1,Y-4,1,4);sx.fillRect(hit?(face>0?X+2:X-4):(face>0?X+1:X-2),hit?Y-7:Y-6,hit?3:2,1);};
ANIM.push(t=>{if(t-acc<.1)return;acc=t;if(off){sx.fillStyle='#08080c';sx.fillRect(0,0,32,24);sx.fillStyle='rgba(255,255,255,.06)';sx.fillRect(2,2,10,1);stx.needsUpdate=true;return;}const T2=t+ph,gg=sx.createLinearGradient(0,0,0,24);gg.addColorStop(0,'#ff8a4a');gg.addColorStop(1,'#4a1a6a');sx.fillStyle=gg;sx.fillRect(0,0,32,24);sx.fillStyle='#2a1a3a';sx.fillRect(0,19,32,5);
const r=Math.floor(T2*2)%24;sx.fillStyle='#3a3a3a';sx.fillRect(1,1,12,2);sx.fillRect(19,1,12,2);sx.fillStyle='#f0e040';sx.fillRect(1,1,Math.max(1,12-(r%13)),2);const h2=Math.max(1,12-((r+6)%13));sx.fillRect(31-h2,1,h2,2);
const a=Math.sin(T2*5),j=Math.round(Math.max(0,Math.sin(T2*2.3))*4),x1=10+Math.round(Math.sin(T2*1.3)*2),x2=21-Math.round(Math.sin(T2*1.7+1)*2);fig(x1,19-j,'#e04a3a',1,a>.55);fig(x2,19,'#3a7ae0',-1,a<-.55);if(Math.abs(a)>.55){sx.fillStyle='#ffffff';sx.fillRect(a>0?x1+5:x2-6,12-(a>0?j:0),2,2);}
if(r>21){sx.fillStyle='#ff3a3a';sx.font='bold 7px monospace';sx.fillText('K.O.',9,11);}stx.needsUpdate=true;pl.intensity=.4+.08*Math.sin(t*9);});}},
clawmachine(o){const c=o.c||'#ff5aa8',bm=M(c),wh=M('#f4f4f0'),W=1.4,D=1.4,gl=GLASS();bx(-W/2,0,-D/2,W/2,1.55,D/2,bm);bx(-W/2-.02,1.5,-D/2-.02,W/2+.02,1.6,D/2+.02,wh);bx(.15,.5,D/2,.55,.95,D/2+.05,M('#141418'));bx(-.55,1.15,D/2,-.05,1.45,D/2+.12,M('#e8e8e8'));sph(.05,M('#e03030'),null,[-.18,1.5,D/2+.06]);cyl(V(-.4,1.45,D/2+.06),V(-.4,1.6,D/2+.06),.015,.015,M('#c8c8c8'));sph(.04,M('#3060e0'),null,[-.4,1.62,D/2+.06]);
[[0,D/2,0],[0,-D/2,0],[W/2,0,1],[-W/2,0,1]].forEach(q=>plane(q[2]?D:W,2,gl,[q[0],2.6,q[1]],q[2]?Math.PI/2:0));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*W/2-.04,1.6,p[1]*D/2-.04,p[0]*W/2+.04,3.6,p[1]*D/2+.04,bm));bx(-W/2-.05,3.6,-D/2-.05,W/2+.05,4.1,D/2+.05,bm);add(new THREE.BoxGeometry(W-.1,.3,.02),glowM(o.lc||'#ffe03a'),null,[0,3.85,D/2+.06]);
const PC=['#f0a0c0','#a0d0f0','#f0e080','#c0a0f0','#a0f0b0','#f0b080','#f4f4f0'],ey=M('#1a1a1a');for(let i=0;i<22;i++){const m=M(PC[i%PC.length]),X=(rnd()-.5)*(W-.35),Z=(rnd()-.5)*(D-.35),Y=1.75+rnd()*.35;sph(.15,m,null,[X,Y,Z]);if(i%2){sph(.06,m,null,[X-.09,Y+.13,Z]);sph(.06,m,null,[X+.09,Y+.13,Z]);}sph(.02,ey,null,[X-.05,Y+.03,Z+.14]);sph(.02,ey,null,[X+.05,Y+.03,Z+.14]);}
const cl=new THREE.Group();DEF.add(cl);const ch=M('#d8d8dc');add(new THREE.BoxGeometry(.2,.12,.2),ch,cl,[0,0,0]);const cab=add(new THREE.CylinderGeometry(.01,.01,1,4),M('#888888'),cl,[0,0,0]),pr=new THREE.Group();cl.add(pr);add(new THREE.CylinderGeometry(.06,.08,.1,8),ch,pr,[0,0,0]);const P=[];
for(let k=0;k<3;k++){const a=k/3*6.28,f=new THREE.Group();f.position.set(Math.cos(a)*.06,-.04,Math.sin(a)*.06);f.rotation.y=-a;pr.add(f);add(new THREE.BoxGeometry(.03,.22,.03),ch,f,[.03,-.1,0]);P.push(f);}const pl=new THREE.PointLight(o.lc||'#ffe0f0',.6,4,1.6);pl.position.set(0,3.3,0);DEF.add(pl);
ANIM.push(t=>{const T2=t%9,mv=T2<5,tt=mv?t:t-(T2-5);let d=0;if(!mv){const k=T2-5;d=k<1.2?k/1.2:k<2.4?1:Math.max(0,1-(k-2.4)/1.2);}cl.position.set(Math.sin(tt*.37)*.4,3.5,Math.cos(tt*.29)*.4);const drop=d*1.25;pr.position.y=-.2-drop;cab.scale.y=.2+drop;cab.position.y=-(.2+drop)/2;const op=mv||T2<6.2?.6:.15;P.forEach(f=>f.rotation.z=op);});},
prizecounter(o){const w=o.w||3.2,d=.9,h=1.5,c=o.c||'#2a2440',bm=M(c),PC=['#f0a0c0','#a0d0f0','#f0e080','#c0a0f0','#a0f0b0','#e05a5a','#5a8ae0'];bx(-w/2,0,-d/2,w/2,.45,d/2,bm);bx(-w/2,h-.1,-d/2,w/2,h,d/2,M('#e8e4f0'));[-w/2,w/2].forEach(X=>bx(X-.05,.45,-d/2,X+.05,h-.1,d/2,bm));bx(-w/2,.45,-d/2,w/2,h-.1,-d/2+.04,bm);
plane(w-.1,h-.55,GLASS(),[0,(h+.35)/2,d/2]);bx(-w/2+.05,.45,-d/2+.05,w/2-.05,.47,d/2-.05,M('#f4f4f0'));add(new THREE.BoxGeometry(w-.2,.03,.05),glowM('#fff4e0',.5),null,[0,h-.14,d/2-.1]);
const ni=Math.round(w*3);for(let i=0;i<ni;i++){const X=-w/2+.25+i*(w-.5)/Math.max(1,ni-1),m=M(PC[i%7]);if(i%3===0){sph(.13,m,null,[X,.62,0]);sph(.05,m,null,[X-.08,.74,0]);sph(.05,m,null,[X+.08,.74,0]);}else if(i%3===1)bx(X-.12,.47,-.12,X+.12,.67+rnd()*.25,.12,m);else{sph(.09,m,null,[X,.58,0]);cyl(V(X,.47,0),V(X,.5,0),.02,.02,m);}}
if(o.token!==false){bx(w/2-.75,h,-.25,w/2-.25,h+.6,.15,M('#c8323a'));bx(w/2-.65,h+.15,.15,w/2-.35,h+.3,.2,M('#141418'));add(new THREE.BoxGeometry(.4,.12,.02),glowM('#ffe03a'),null,[w/2-.5,h+.48,.16]);}add(new THREE.CylinderGeometry(.12,.14,.1,12),M('#d8d8dc'),null,[-w/2+.5,h+.05,0]);sph(.08,M('#c9a54a'),null,[-w/2+.5,h+.14,0],[1,.6,1]);}
});
// ===== v1.8 道具 =====
const STRIPE=(a,b,n,h)=>{const[c,x]=cvs(n*4,h||4);for(let i=0;i<n;i++){x.fillStyle=i%2?b:a;x.fillRect(i*4,0,4,h||4);}return T(c);};
Object.assign(PROP,{
// 深夜無人的遊樂園
carousel(o){const r=o.r||2.4,cc=o.c||'#c83a4a',gold=M('#d8b048'),lit=o.lit!==false,rot=new THREE.Group();DEF.add(rot);
add(new THREE.CylinderGeometry(r+.15,r+.25,.3,24),M('#3a2a3a'),null,[0,.15,0]);add(new THREE.CylinderGeometry(r,r,.12,24),M('#8a6a4a'),rot,[0,.36,0]);
const pm=M('#ffffff',{map:STRIPE(cc,'#f0e6d0',24)});add(new THREE.CylinderGeometry(.18,r+.25,1.1,24,1,true),pm,rot,[0,4.65,0]);add(new THREE.CylinderGeometry(r+.25,r+.25,.4,24,1,true),pm,rot,[0,3.9,0]);
add(new THREE.CircleGeometry(r+.25,24),M(shade(cc,-.4)),rot,[0,4.1,0]).rotation.x=Math.PI/2;cyl(V(0,.4,0),V(0,4.1,0),.22,.22,gold,rot);sph(.2,gold,rot,[0,5.3,0]);cyl(V(0,5.3,0),V(0,5.75,0),.02,.02,gold,rot);add(new THREE.BoxGeometry(.02,.2,.3),M(cc),rot,[0,5.62,.16]);
const bm=lit?M('#fff2c0',{e:'#ffd878'}):M('#8a8070');if(lit)GLOW.push(bm);for(let i=0;i<24;i++){const a=i/24*6.28;sph(.07,bm,rot,[Math.cos(a)*(r+.27),3.72,Math.sin(a)*(r+.27)]);}
const n=o.n||6,HC=['#f4efe4','#e8d8c0','#3a3030','#f4efe4'],SC=['#c83a4a','#3a7ac8','#d8b048','#4aa86a'],HZ=[];
for(let i=0;i<n;i++){const a=i/n*6.28,R=r*.7,hp=new THREE.Group();hp.position.set(Math.cos(a)*R,0,Math.sin(a)*R);rot.add(hp);cyl(V(0,.42,0),V(0,3.75,0),.035,.035,gold,hp);
const h=new THREE.Group();h.rotation.y=-a-Math.PI/2;hp.add(h);const hm=M(HC[i%4]),sm=M(SC[i%4]);
sph(.3,hm,h,[0,0,0],[1.7,.85,.75]);cyl(V(.35,.08,0),V(.55,.45,0),.12,.09,hm,h);sph(.13,hm,h,[.68,.5,0],[1.5,.85,.75]);add(new THREE.BoxGeometry(.06,.3,.05),sm,h,[.48,.42,0]).rotation.z=-.6;
[-1,1].forEach(s=>{cyl(V(.3,-.1,s*.1),V(.6,-.42,s*.1),.05,.04,hm,h);cyl(V(-.3,-.1,s*.1),V(-.55,-.5,s*.1),.055,.04,hm,h);add(new THREE.ConeGeometry(.04,.1,4),M('#2a2020'),h,[.74,.55,s*.06]);});
cyl(V(-.46,.05,0),V(-.72,-.3,0),.06,.02,M('#3a2a22'),h);add(new THREE.BoxGeometry(.36,.08,.46),sm,h,[0,.25,0]);HZ.push([h,i*1.3]);}
if(lit){const pl=new THREE.PointLight('#ffd8a0',1,9,1.6);pl.position.set(0,3.2,0);DEF.add(pl);lamps.push(pl);}
const sp=o.speed==null?.25:o.speed;ANIM.push(t=>{rot.rotation.y=t*sp;HZ.forEach(q=>{q[0].position.y=1.55+(sp?Math.sin(t*2+q[1])*.25:0);});});},
ferris(o){const R=o.r||2.6,cy=R+1,st=M(o.c||'#c8ccd4'),lit=o.lit!==false;
[-1,1].forEach(z=>{[-1,1].forEach(s=>cyl(V(s*1.7,0,z*.75),V(0,cy,z*.62),.1,.08,st));bx(-2,0,z*.75-.15,2,.2,z*.75+.15,M('#4a4a52'));});cyl(V(0,cy,-.8),V(0,cy,.8),.12,.12,M('#6a6a72'));
const wh=new THREE.Group();wh.position.set(0,cy,0);DEF.add(wh);const ns=o.n||16,bm=lit?M('#fff0c0',{e:'#ffcf70'}):M('#8a8070');if(lit)GLOW.push(bm);
[-.45,.45].forEach(z=>{const rg=add(new THREE.TorusGeometry(R,.05,4,40),st,wh,[0,0,z]);for(let i=0;i<ns;i++){const a=i/ns*6.28;cyl(V(0,0,z),V(Math.cos(a)*R,Math.sin(a)*R,z),.025,.025,st,wh);sph(.07,bm,wh,[Math.cos(a)*(R+.08),Math.sin(a)*(R+.08),z]);}});
add(new THREE.TorusGeometry(R*.45,.04,4,24),st,wh,[0,0,.45]);add(new THREE.TorusGeometry(R*.45,.04,4,24),st,wh,[0,0,-.45]);
const ng=o.cars||8,GC=['#c83a4a','#3a7ac8','#d8b048','#4aa86a'],GD=[];for(let i=0;i<ng;i++){const a=i/ng*6.28,p=new THREE.Group();p.position.set(Math.cos(a)*R,Math.sin(a)*R,0);wh.add(p);cyl(V(0,0,-.45),V(0,0,.45),.03,.03,st,p);
const g=new THREE.Group();p.add(g);const gm=M(GC[i%4]);cyl(V(0,0,0),V(0,-.35,0),.02,.02,st,g);add(new THREE.BoxGeometry(.64,.3,.72),gm,g,[0,-.7,0]);add(new THREE.BoxGeometry(.7,.06,.78),M(shade(GC[i%4],-.3)),g,[0,-.33,0]);[-1,1].forEach(s=>cyl(V(s*.3,-.55,0),V(s*.3,-.36,0),.02,.02,st,g));GD.push(g);}
const bl=[];if(lit)wh.children.forEach(m=>{if(m.material===bm&&Math.random()<.2)bl.push(m);});
const sp=o.speed==null?.1:o.speed;ANIM.push(t=>{wh.rotation.z=t*sp;GD.forEach(g=>g.rotation.z=-wh.rotation.z);bl.forEach((m,i)=>{m.visible=Math.sin(t*(3+i)+i*7)>-.6;});});},
ticketbooth(o){const c=o.c||'#c83a4a',w=1.7,d=1.5,h=2.5,lit=o.lit!==false,body=M('#ffffff',{map:STRIPE(c,'#f0e6d0',10,4)});
bx(-w/2,0,-d/2,w/2,h,d/2,body);bx(-w/2-.05,0,-d/2-.05,w/2+.05,.3,d/2+.05,M('#3a2a2a'));const wm=lit?M('#ffe6a8',{e:'#ffc860'}):M('#2a2a30');if(lit)GLOW.push(wm);bx(-.55,1.15,d/2-.01,.55,2.1,d/2+.01,wm);
bx(-.62,1.08,d/2,.62,1.15,d/2+.06,M('#d8b048'));bx(-.62,2.1,d/2,.62,2.17,d/2+.06,M('#d8b048'));for(let X=-.3;X<.4;X+=.3)bx(X-.015,1.15,d/2+.02,X+.015,2.1,d/2+.04,M('#d8b048'));bx(-.7,1.05,d/2,.7,1.12,d/2+.35,M('#6a4a30'));
const rf=add(new THREE.ConeGeometry(Math.hypot(w,d)/2+.35,1,4,1),M('#ffffff',{map:STRIPE(c,'#f0e6d0',8,4)}),null,[0,h+.5,0]);rf.rotation.y=Math.PI/4;sph(.12,M('#d8b048'),null,[0,h+1.05,0]);
const[sc,sx]=cvs(64,16);sx.fillStyle='#1a1418';sx.fillRect(0,0,64,16);sx.fillStyle='#ffd04a';sx.font='bold 11px monospace';sx.textAlign='center';sx.textBaseline='middle';sx.fillText(o.txt||'TICKETS',32,9);const sm=M('#ffffff',{map:T(sc),e:lit?'#ffffff':'#000000',em:T(sc)});if(lit)GLOW.push(sm);add(new THREE.PlaneGeometry(1.5,.38),sm,null,[0,2.32,d/2+.02]);
if(lit){const pl=new THREE.PointLight('#ffd890',.7,5,1.6);pl.position.set(0,1.6,d/2+.6);DEF.add(pl);lamps.push(pl);}},
// 窗外颳大風的小鎮廚房
fridge(o){const c=o.c||'#e8e2d0',w=1.25,d=1.05,h=3.2,bm=M(c),ch=M('#c8ccd0'),dk=M(shade(c,-.35));bx(-w/2,.12,-d/2,w/2,h,d/2-.05,bm);bx(-w/2+.05,0,-d/2+.05,w/2-.05,.12,d/2-.1,M('#2a2a2a'));
const top=new THREE.Group();top.position.set(-w/2,0,d/2-.05);DEF.add(top);add(new THREE.BoxGeometry(w,.95,.08),bm,top,[w/2,h-.5,.04]);bx(-w/2,h-1.0,d/2-.05,w/2,h-.97,d/2+.06,dk);
const dr=new THREE.Group();dr.position.set(-w/2,0,d/2-.05);DEF.add(dr);add(new THREE.BoxGeometry(w,h-1.15,.08),bm,dr,[w/2,(h-1.15)/2+.15,.04]);add(new THREE.BoxGeometry(.06,.5,.08),ch,top,[w-.15,h-.7,.12]);add(new THREE.BoxGeometry(.06,.8,.08),ch,dr,[w-.15,h-1.6,.12]);
const PC=['#f4f0e4','#e8d040','#e05a5a','#5a8ae0','#7ad04a'];for(let i=0;i<5;i++){const pp=add(new THREE.BoxGeometry(.24+rnd()*.12,.3+rnd()*.12,.01),M(PC[i]),dr,[.2+rnd()*.7,1.3+rnd()*1.1,.09]);pp.rotation.z=(rnd()-.5)*.3;sph(.03,M(PC[(i+2)%5]),dr,[pp.position.x,pp.position.y+.15,.1]);}
if(o.open){dr.rotation.y=-1.1;const lm=M('#fff8e0',{e:'#fff0c8'});GLOW.push(lm);bx(-w/2+.08,.2,-d/2+.08,w/2-.08,h-1.1,d/2-.12,lm);for(let k=0;k<3;k++)bx(-w/2+.08,.6+k*.6,-d/2+.1,w/2-.08,.63+k*.6,d/2-.12,M('#d8e0e0'));
const FC=['#e05a3a','#f0e8d0','#5a9a40','#c8a050'];for(let k=0;k<5;k++)bx(-w/2+.15+k*.2,.63+(k%3)*.6,-.25,-w/2+.3+k*.2,.85+(k%3)*.6+rnd()*.15,0,M(FC[k%4]));const pl=new THREE.PointLight('#fff0d0',.6,4,1.8);pl.position.set(.3,1.2,d/2+.4);DEF.add(pl);lamps.push(pl);}},
stove(o){const c=o.c||'#e8e4dc',w=1.45,d=1.15,h=1.5,bm=M(c),k=M('#1a1a1c'),ch=M('#c8ccd0');bx(-w/2,.08,-d/2,w/2,h-.04,d/2,bm);bx(-w/2+.05,0,-d/2+.05,w/2-.05,.08,d/2-.05,k);bx(-w/2,h-.04,-d/2,w/2,h,d/2,M('#2a2a2c'));
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const X=p[0]*.33,Z=p[1]*.26-.04;add(new THREE.CylinderGeometry(.19,.19,.03,12),k,null,[X,h+.015,Z]);add(new THREE.TorusGeometry(.12,.015,4,12),M('#4a4a4a'),null,[X,h+.04,Z]).rotation.x=Math.PI/2;});
bx(-w/2,h,-d/2,w/2,h+.55,-d/2+.12,bm);for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.05,.05,.05,8),k,null,[-.45+i*.3,h+.25,-d/2+.15]).rotation.x=Math.PI/2;
const wm=o.lit?M('#ffa050',{e:'#ff7a2a'}):M('#141416');if(o.lit)GLOW.push(wm);bx(-w/2+.15,.35,d/2,w/2-.15,1.15,d/2+.02,M(shade(c,-.15)));bx(-.4,.55,d/2+.02,.4,.98,d/2+.03,wm);bx(-.5,1.12,d/2+.04,.5,1.17,d/2+.12,ch);
if(o.pot!==false){add(new THREE.CylinderGeometry(.2,.17,.28,12),M('#8a8e94'),null,[.33,h+.17,.22]);add(new THREE.CylinderGeometry(.21,.21,.03,12),M('#6a6e74'),null,[.33,h+.33,.22]);}},
microwave(o){const c=o.c||'#d8d2c4',w=1,d=.65,h=.6,on=o.on!==false,bm=M(c);bx(-w/2,0,-d/2,w/2-.28,.04,d/2,bm);bx(-w/2,h-.04,-d/2,w/2-.28,h,d/2,bm);bx(-w/2,0,-d/2,w/2-.28,h,-d/2+.04,bm);bx(-w/2,0,-d/2,-w/2+.04,h,d/2,bm);
const im=on?M('#ffd070',{e:'#ffb040'}):M('#2a2a2a');if(on)GLOW.push(im);bx(-w/2+.05,.06,-d/2+.04,w/2-.3,h-.06,-d/2+.06,im);bx(-w/2+.05,.04,-d/2+.04,w/2-.3,.06,d/2-.05,M(on?'#c89050':'#3a3a3a'));
const pl8=new THREE.Group();pl8.position.set(-.13,.08,-.03);DEF.add(pl8);add(new THREE.CylinderGeometry(.22,.22,.02,14),M('#f0f0f0'),pl8,[0,0,0]);const fd=o.food||'#b8743a';sph(.12,M(fd),pl8,[.05,.07,0],[1.3,.6,1]);sph(.06,M(shade(fd,.2)),pl8,[-.07,.06,.05],[1.2,.6,1]);
const gl=new THREE.MeshBasicMaterial({color:on?'#ffe0a0':'#1a1a20',transparent:true,opacity:on?.28:.6,depthWrite:false});add(new THREE.PlaneGeometry(w-.4,h-.14),gl,null,[-.15,h/2,d/2+.005]);bx(-w/2,0,d/2-.01,w/2-.28,.05,d/2+.01,bm);bx(-w/2,h-.05,d/2-.01,w/2-.28,h,d/2+.01,bm);bx(-w/2,0,d/2-.01,-w/2+.06,h,d/2+.01,bm);bx(w/2-.34,0,d/2-.01,w/2-.28,h,d/2+.01,bm);
bx(w/2-.28,0,-d/2,w/2,h,d/2+.01,M(shade(c,-.2)));const[dc,dx]=cvs(32,12),dt=T(dc),dm=new THREE.MeshBasicMaterial({map:dt});add(new THREE.PlaneGeometry(.2,.08),dm,null,[w/2-.14,h-.14,d/2+.02]);for(let i=0;i<6;i++)bx(w/2-.22+(i%2)*.09,.12+Math.floor(i/2)*.08,d/2+.01,w/2-.15+(i%2)*.09,.17+Math.floor(i/2)*.08,d/2+.03,M('#9a9a9a'));
let sec=o.time==null?42:o.time,acc=-1;const draw=()=>{dx.fillStyle='#0c140c';dx.fillRect(0,0,32,12);dx.fillStyle=on?'#4aff6a':'#1a3a1a';dx.font='bold 10px monospace';dx.textAlign='center';dx.textBaseline='middle';dx.fillText(on?`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`:'--:--',16,7);dt.needsUpdate=true;};draw();
let pl=null;if(on){pl=new THREE.PointLight('#ffc070',.8,4.5,1.6);pl.position.set(-.15,h/2,d/2+.5);DEF.add(pl);}
ANIM.push(t=>{if(!on)return;pl8.rotation.y=t*1.2;pl.intensity=.75+.08*Math.sin(t*23);if(t-acc>1){acc=t;sec=sec>0?sec-1:(o.time==null?42:o.time);draw();}});},
kcounter(o){const w=o.w||3.6,d=o.d||.95,h=1.5,c=o.c||'#c8c070',bm=M(c),dk=M(shade(c,-.3)),top=M(o.top||'#7a4a3a'),kn=M('#c8ccd0');bx(-w/2,.1,-d/2,w/2,h-.08,d/2-.05,bm);bx(-w/2+.05,0,-d/2,w/2-.05,.1,d/2-.12,M('#1a1614'));bx(-w/2-.03,h-.08,-d/2,w/2+.03,h,d/2+.03,top);
const nd=Math.max(1,Math.round(w/.9)),dw=w/nd;for(let i=0;i<nd;i++){const X=-w/2+i*dw;bx(X+.06,.25,d/2-.06,X+dw-.06,1.0,d/2-.03,dk);bx(X+.12,.31,d/2-.04,X+dw-.12,.94,d/2-.02,bm);bx(X+.06,1.07,d/2-.06,X+dw-.06,1.36,d/2-.03,dk);bx(X+.1,1.1,d/2-.04,X+dw-.1,1.33,d/2-.02,bm);
add(new THREE.BoxGeometry(.18,.04,.04),kn,null,[X+dw/2,1.22,d/2]);add(new THREE.CylinderGeometry(.03,.03,.05,6),kn,null,[X+dw-.2,.8,d/2]).rotation.x=Math.PI/2;}
if(o.sink){const sx=o.sinkAt||0;bx(sx-.45,h-.02,-.3,sx+.45,h+.01,.3,M('#a8acb0'));bx(sx-.4,h-.01,-.25,sx+.4,h+.02,.25,M('#4a4e52'));cyl(V(sx,h,-.38),V(sx,h+.4,-.38),.03,.03,kn);cyl(V(sx,h+.4,-.38),V(sx,h+.36,-.15),.025,.025,kn);}
if(o.upper){const ud=.6,z0=-d/2,y0=3.4,y1=4.9;bx(-w/2,y0,z0,w/2,y1,z0+ud,bm);for(let i=0;i<nd;i++){const X=-w/2+i*dw;bx(X+.06,y0+.08,z0+ud,X+dw-.06,y1-.08,z0+ud+.03,dk);bx(X+.12,y0+.14,z0+ud+.02,X+dw-.12,y1-.14,z0+ud+.04,bm);add(new THREE.CylinderGeometry(.03,.03,.05,6),kn,null,[X+dw-.2,y0+.3,z0+ud+.05]).rotation.x=Math.PI/2;}}},
trash(o){const r=o.r||1.6,n=o.n||16,BC=['#c83a3a','#c8ccd0','#e8c040','#3a7ac8'];for(let i=0;i<n;i++){const a=rnd()*6.28,rr=Math.sqrt(rnd())*r,X=Math.cos(a)*rr,Z=Math.sin(a)*rr,k=i%7,ry=rnd()*6.28;let m;
if(k===0){m=add(new THREE.CylinderGeometry(.06,.06,.18,8),M(BC[Math.floor(rnd()*4)]),null,[X,.06,Z]);m.rotation.z=Math.PI/2;m.rotation.y=ry;m.scale.set(1,1-rnd()*.4,1);}
else if(k===1){const g=M('#1a1a1e');sph(.38,g,null,[X,.28,Z],[1,.75,.9]);sph(.08,g,null,[X,.6,Z],[1,1.4,1]);}
else if(k===2){m=add(new THREE.BoxGeometry(.32,.22,.26),M('#f0ece0'),null,[X,.11,Z]);m.rotation.y=ry;}
else if(k===3){m=add(new THREE.BoxGeometry(.8,.06,.8),M('#c8a060'),null,[X,.03,Z]);m.rotation.y=ry;}
else if(k===4){m=add(new THREE.CylinderGeometry(.05,.07,.4,8),M('#3a6a3a',{op:.85}),null,[X,.07,Z]);m.rotation.z=Math.PI/2;m.rotation.y=ry;}
else if(k===5){m=add(new THREE.PlaneGeometry(.35,.45),M('#e8e4d8'),null,[X,.01+i*.0005,Z]);m.rotation.x=-Math.PI/2;m.rotation.z=ry;}
else{m=add(new THREE.CircleGeometry(.25+rnd()*.3,10),M('#2a2016',{op:.55}),null,[X,.008+i*.0005,Z]);m.rotation.x=-Math.PI/2;}}},
radio(o){const c=o.c||'#6a3a22',bm=M(c),on=o.on!==false,w=.9,h=.55,d=.38;bx(-w/2,0,-d/2,w/2,h,d/2,bm);add(new THREE.CylinderGeometry(d/2,d/2,w,12,1,false,0,Math.PI),bm,null,[0,h,0]).rotation.z=Math.PI/2;
const[gc,gx]=cvs(16,12);gx.fillStyle='#c8b890';gx.fillRect(0,0,16,12);gx.fillStyle='#8a7a5a';for(let i=0;i<16;i+=2)gx.fillRect(i,0,1,12);for(let j=0;j<12;j+=2)gx.fillRect(0,j,16,1);add(new THREE.PlaneGeometry(.38,.36),M('#ffffff',{map:T(gc)}),null,[-.2,.3,d/2+.005]);
const dm=on?M('#ffd890',{e:'#ffb050'}):M('#8a7a5a');if(on)GLOW.push(dm);add(new THREE.PlaneGeometry(.3,.14),dm,null,[.22,.4,d/2+.006]);add(new THREE.BoxGeometry(.01,.12,.01),M('#c83a2a'),null,[.2,.4,d/2+.01]);
[.13,.32].forEach(X=>add(new THREE.CylinderGeometry(.05,.05,.05,10),M('#2a1a14'),null,[X,.16,d/2+.02]).rotation.x=Math.PI/2);cyl(V(.3,h+.12,-.05),V(.65,h+.9,-.1),.012,.008,M('#c8ccd0'));
if(on){const nd=add(new THREE.BoxGeometry(.01,.12,.01),M('#c83a2a'),null,[.2,.4,d/2+.012]);ANIM.push(t=>{nd.position.x=.22+Math.sin(t*.3)*.1;dm.emissiveIntensity=.8+.2*Math.sin(t*7)*Math.sin(t*1.3);});}},
// 森林的瞭望塔
lookout(o){const w=o.w||4.2,d=o.d||3.6,h=3.4,c=o.c||'#5a4a3a',wm=M(c),dk=M(shade(c,-.35)),lit=o.lit!==false,gm=lit?M('#ffe0a0',{e:'#ffc070'}):M('#1a1e26');if(lit)GLOW.push(gm);
bx(-w/2,0,-d/2,w/2,1.25,d/2,wm);for(let X=-w/2;X<w/2;X+=.25)bx(X,0,d/2,X+.02,1.25,d/2+.02,dk);bx(-w/2-.02,h-.45,-d/2-.02,w/2+.02,h,d/2+.02,wm);
const pane=(cx,cz,ry,L)=>{const p=plane(L,h-1.75,gm,[cx,1.25+(h-1.7)/2,cz],ry);return p;};pane(0,d/2-.06,0,w-.1);pane(0,-d/2+.06,Math.PI,w-.1);pane(w/2-.06,0,Math.PI/2,d-.1);pane(-w/2+.06,0,-Math.PI/2,d-.1);
const mul=(x0,z0,x1,z1)=>{const n=Math.round(Math.hypot(x1-x0,z1-z0)/.8);for(let i=0;i<=n;i++){const X=x0+(x1-x0)*i/n,Z=z0+(z1-z0)*i/n;bx(X-.05,1.25,Z-.05,X+.05,h-.45,Z+.05,dk);}};mul(-w/2,d/2,w/2,d/2);mul(-w/2,-d/2,w/2,-d/2);mul(-w/2,-d/2,-w/2,d/2);mul(w/2,-d/2,w/2,d/2);
const dx0=o.door==null?w/2-.8:o.door;bx(dx0-.45,0,d/2-.02,dx0+.45,2.7,d/2+.06,M(shade(c,-.15)));bx(dx0-.36,1.35,d/2+.04,dx0+.36,2.5,d/2+.07,gm);sph(.05,M('#c8b060'),null,[dx0+.3,1.2,d/2+.08]);
const ov=.45,rf=add(new THREE.ConeGeometry(1,1.3,4,1),M(o.rc||'#2a2830'),null,[0,h+.65,0]);rf.rotation.y=Math.PI/4;rf.scale.set((w/2+ov)*Math.SQRT2,1,(d/2+ov)*Math.SQRT2);
cyl(V(0,h+1.2,0),V(0,h+2.3,0),.03,.03,M('#8a8a8a'));const an=new THREE.Group();an.position.set(0,h+2.2,0);DEF.add(an);for(let i=0;i<3;i++){const a=i/3*6.28;cyl(V(0,0,0),V(Math.cos(a)*.3,0,Math.sin(a)*.3),.012,.012,M('#8a8a8a'),an);sph(.06,M('#c8c8c8'),an,[Math.cos(a)*.3,0,Math.sin(a)*.3],[1,1,.5]);}
if(lit){const pl=new THREE.PointLight('#ffd090',.9,7,1.6);pl.position.set(0,2,d/2+.8);DEF.add(pl);lamps.push(pl);}ANIM.push(t=>{an.rotation.y=t*(4+2*Math.sin(t*.7));});},
stilts(o){const ld=o.h||9,tc=M(o.c||'#4a3e34'),x0=-4.7,x1=X1-.3,z0=-4.7,z1=Z1-.3,sp=1.4,yb=-.9;const C=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]],cx=(x0+x1)/2,cz=(z0+z1)/2,low=y=>(yb-y)/ld;
const at=(p,y)=>{const k=low(y)*sp;return V(p[0]+Math.sign(p[0]-cx)*k,y,p[1]+Math.sign(p[1]-cz)*k);};C.forEach(p=>cyl(at(p,yb),at(p,yb-ld),.16,.2,tc));
const lv=[yb-2.6,yb-5.4,yb-8.2];[[C[2],C[3]],[C[1],C[3]],[C[0],C[2]],[C[0],C[1]]].forEach(e=>{lv.forEach((y,i)=>{cyl(at(e[0],y),at(e[1],y),.07,.07,tc);const y2=i?lv[i-1]:yb;cyl(at(e[0],y2),at(e[1],y),.05,.05,tc);cyl(at(e[1],y2),at(e[0],y),.05,.05,tc);});});
if(o.trees!==false){const TC=['#1e2e2a','#24362e','#18241f'];for(let i=0;i<34;i++){const a=rnd()*6.28,rr=6.5+rnd()*5,X=cx+Math.cos(a)*rr,Z=cz+Math.sin(a)*rr,hh=2.5+rnd()*2.5,y=-3.5-rnd()*4.5;if(X<x0-3&&Z<z0-3)continue;const m=M(TC[i%3]);for(let k=0;k<3;k++)add(new THREE.ConeGeometry((3-k)*.45,hh/2,7),m,null,[X,y+k*hh*.28,Z]);}}
const fm=new THREE.MeshBasicMaterial({color:o.fc||'#9a8ac0',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});[-3,-4.6,-6.2].forEach((y,i)=>{const f=add(new THREE.CircleGeometry(13+i*2,24),fm,null,[cx,y,cz]);f.rotation.x=-Math.PI/2;});},
woodrail(o){const w=o.w||4,h=o.h||1.5,c=o.c||'#6a5a48',pm=M(c),rm=M(shade(c,.12));const n=Math.max(1,Math.round(w/1.4));for(let i=0;i<=n;i++){const X=-w/2+i*w/n;bx(X-.07,0,-.07,X+.07,h+.08,.07,pm);}
bx(-w/2,h-.06,-.06,w/2,h+.04,.06,rm);bx(-w/2,h*.45,-.04,w/2,h*.45+.08,.04,rm);for(let X=-w/2+.2;X<w/2-.1;X+=.28)bx(X-.025,.05,-.025,X+.025,h-.06,.025,pm);},
radiorig(o){const w=o.w||2.6,c=o.c||'#5a4a3a',d=1.1,h=1.5,tm=M(c),mc=M('#4a5048'),dk=M('#1e2220');bx(-w/2,h-.08,-d/2,w/2,h,d/2,tm);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(p[0]*(w/2-.1)-.06,0,p[1]*(d/2-.1)-.06,p[0]*(w/2-.1)+.06,h-.08,p[1]*(d/2-.1)+.06,M(shade(c,-.3))));
const[sc,sx]=cvs(96,40),st=T(sc),sm=M('#ffffff',{map:st,e:'#ffffff',em:st});GLOW.push(sm);const uw=w*.78;bx(-uw/2,h,-d/2,uw/2,h+1.15,-d/2+.55,mc);add(new THREE.PlaneGeometry(uw-.1,1.05),sm,null,[0,h+.58,-d/2+.56]);bx(-uw/2,h+1.15,-d/2+.01,uw/2,h+1.2,-d/2+.58,dk);
bx(w/2-.55,h,-d/2,w/2-.05,h+1.9,-d/2+.6,mc);const LED=[];for(let i=0;i<6;i++){const lm=glowM(i%3?'#ff4a3a':'#4aff6a');LED.push(add(new THREE.BoxGeometry(.05,.05,.02),lm,null,[w/2-.45+(i%3)*.16,h+1.6-Math.floor(i/3)*.18,-d/2+.61]));}for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.06,.06,.04,10),dk,null,[w/2-.3,h+.3+i*.25,-d/2+.62]).rotation.x=Math.PI/2;
const mg=new THREE.Group();mg.position.set(-w/2+.4,h,.15);DEF.add(mg);add(new THREE.CylinderGeometry(.14,.16,.04,10),dk,mg,[0,.02,0]);cyl(V(0,.04,0),V(0,.45,0),.015,.015,M('#9a9a9a'),mg);sph(.07,M('#2a2a2a'),mg,[0,.5,.03],[1,1.4,1]);
add(new THREE.TorusGeometry(.15,.02,4,10,Math.PI),dk,null,[.2,h+.05,.2]).rotation.x=-Math.PI/2;[.05,.35].forEach(X=>sph(.06,dk,null,[X,h+.05,.2],[1,.5,1]));
const N=[0,0,0];let acc=-1;ANIM.push(t=>{LED.forEach((m,i)=>m.visible=Math.sin(t*(2+i*.7)+i)>0);if(t-acc<.1)return;acc=t;sx.fillStyle='#1a1e1a';sx.fillRect(0,0,96,40);
for(let i=0;i<3;i++){const X=6+i*30,Y=4;sx.fillStyle='#e8dcb0';sx.fillRect(X,Y,24,16);sx.fillStyle='#3a2a1a';for(let k=0;k<7;k++)sx.fillRect(X+2+k*3,Y+3+Math.abs(k-3),1,2);sx.fillStyle='#c83a2a';sx.fillRect(X+17,Y+3,5,2);N[i]+=(Math.random()-.5)*.6;N[i]*=.85;const a=-1.1+(.9+Math.sin(t*(1.3+i))*.5+N[i])*1.1;sx.strokeStyle='#1a1a1a';sx.beginPath();sx.moveTo(X+12,Y+15);sx.lineTo(X+12+Math.cos(a-Math.PI/2)*11,Y+15+Math.sin(a-Math.PI/2)*11);sx.stroke();}
sx.fillStyle='#0c1a10';sx.fillRect(6,24,54,12);sx.fillStyle='#4aff6a';for(let X=7;X<59;X++){const y=30+Math.sin(X*.5+t*9)*3*Math.sin(t*.7+X*.05);sx.fillRect(X,Math.round(y),1,1);}sx.fillStyle='#ffb040';sx.font='bold 9px monospace';sx.textBaseline='middle';sx.fillText('146.52',63,31);st.needsUpdate=true;});},
trophy(o){const wd=M(o.c||'#5a3a24'),fur=M(o.fc||'#7a5a3a'),dkf=M('#4a3424'),ant=M('#d8ccb0');add(new THREE.BoxGeometry(.9,1.1,.1),wd,null,[0,0,.05]);add(new THREE.BoxGeometry(.75,.95,.04),M(shade(o.c||'#5a3a24',.15)),null,[0,0,.11]);
cyl(V(0,-.25,.12),V(0,0,.5),.22,.18,fur);sph(.24,fur,null,[0,.05,.55],[.9,1,1.1]);sph(.14,fur,null,[0,-.02,.82],[.9,.85,1.3]);sph(.07,M('#1a1414'),null,[0,-.02,.98],[1.2,.8,.6]);sph(.1,M('#e8e0d0'),null,[0,-.15,.6],[1.2,.6,1]);
const ey=o.glow?glowM('#ff2a1a'):M('#0c0a0a');[-1,1].forEach(s=>{sph(.04,ey,null,[s*.16,.12,.72]);const e=add(new THREE.ConeGeometry(.09,.26,5),dkf,null,[s*.25,.28,.45]);e.rotation.z=-s*.9;e.scale.z=.5;
const P=[V(s*.1,.25,.5),V(s*.3,.55,.45),V(s*.45,.95,.35),V(s*.42,1.3,.3)];for(let i=0;i<3;i++)cyl(P[i],P[i+1],.035,.03,ant);[[1,V(s*.5,.85,.6)],[2,V(s*.62,1.2,.45)],[2,V(s*.28,1.35,.38)],[1,V(s*.15,.85,.42)]].forEach(q=>cyl(P[q[0]],q[1],.025,.015,ant));});},
gunrack(o){const wd=M(o.c||'#5a3a24'),st=M('#6a4228'),mt=M('#2a2a2e'),n=o.n||1;add(new THREE.BoxGeometry(1.9,.35+n*.35,.08),wd,null,[0,(n-1)*-.18,.04]);
for(let i=0;i<n;i++){const y=-i*.4;[-.6,.6].forEach(X=>{bx(X-.04,y-.12,.08,X+.04,y-.04,.3,wd);bx(X-.04,y-.12,.26,X+.04,y+.02,.3,wd);});const g=new THREE.Group();g.position.set(0,y,.2);DEF.add(g);
add(new THREE.BoxGeometry(.6,.14,.07),st,g,[-.55,.02,0]).rotation.z=.08;add(new THREE.BoxGeometry(.5,.09,.07),st,g,[.05,.04,0]);cyl(V(.25,.06,0),V(1,.06,0),.025,.025,mt,g);cyl(V(-.2,.08,0),V(.35,.12,0),.035,.035,mt,g);add(new THREE.BoxGeometry(.08,.08,.06),mt,g,[-.1,-.04,0]);}}
});
// ===== v1.9 農場道具 =====
// 合併零件：P = [[幾何體, 顏色, 矩陣]…]，合成一個帶頂點顏色的幾何體；一整片作物再用 InstancedMesh 一次畫完，才不會慢
const MTX=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),V(sx||1,sy||sx||1,sz||sx||1));
function mergeP(P){const p=[],n=[],k=[];P.forEach(q=>{const g=q[0].index?q[0].toNonIndexed():q[0].clone();if(q[2])g.applyMatrix4(q[2]);const c=new THREE.Color(q[1]),a=g.attributes.position.array,b=g.attributes.normal.array;for(let i=0;i<a.length;i+=3){p.push(a[i],a[i+1],a[i+2]);n.push(b[i],b[i+1],b[i+2]);k.push(c.r,c.g,c.b);}});
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));return g;}
const VCM=()=>{const m=M('#ffffff');m.vertexColors=true;return m;};
const bxG=(x0,y0,z0,x1,y1,z1)=>new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
// 一整片會搖曳的作物：G 幾種植株、sp 間距、amp 搖晃幅度；風從左邊一波一波吹過去
function crops(G,w,d,sp,amp,smin){const A=G.map(()=>[]);for(let Z=-d/2+sp/2;Z<d/2;Z+=sp)for(let X=-w/2+sp/2;X<w/2;X+=sp)A[Math.floor(rnd()*G.length)].push([X+(rnd()-.5)*sp*.6,Z+(rnd()-.5)*sp*.6,rnd()*6.28,smin+rnd()*(1-smin),rnd()*.8]);
const mt=VCM(),IM=A.map((a,i)=>{const m=new THREE.InstancedMesh(G[i],mt,a.length);m.frustumCulled=false;DEF.add(m);return m;}),q=new THREE.Quaternion(),q2=new THREE.Quaternion(),e=new THREE.Euler(),mm=new THREE.Matrix4(),p=V(0,0,0),s=V(1,1,1);let last=-1;
const put=t=>IM.forEach((m,i)=>{A[i].forEach((c,j)=>{const g=Math.sin(t*1.5-c[0]*.7-c[1]*.35+c[4]),k=amp*(.45+.55*g+.18*Math.sin(t*4.3+c[4]*9));e.set(k*.35*Math.sin(c[4]*7),0,-k);q.setFromEuler(e);q2.setFromAxisAngle(UP,c[2]);q.multiply(q2);p.set(c[0],0,c[1]);s.setScalar(c[3]);mm.compose(p,q,s);m.setMatrixAt(j,mm);});m.instanceMatrix.needsUpdate=true;});
put(0);if(amp)ANIM.push(t=>{if(t-last<.04)return;last=t;put(t);});}
// 破碎邊緣的地面圖：f(x,y,離邊緣的距離) 回傳顏色或 null（透明）
function ragged(w,d,ppu,rough,f){const W=Math.round(w*ppu),H=Math.round(d*ppu),[c,x]=cvs(W,H),a=rnd()*9,b=rnd()*9;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const ed=Math.min(i,j,W-1-i,H-1-j)/ppu,n=rough*(.5+.28*Math.sin((i-j)/ppu*2.3+a)+.2*Math.sin((i+j)/ppu*4.1+b)+.22*Math.sin(i/ppu*7+j/ppu*5)+(rnd()-.5)*.3),col=f(i,j,ed-n);if(col){x.fillStyle=col;x.fillRect(i,j,1,1);}}return T(c);}
// 往上飄的火星子
function sparks(w,d,n,h){const P=[],C=['#ffd27a','#ff9a3a','#ff5a1a'];for(let i=0;i<n;i++){const m=add(new THREE.BoxGeometry(.07,.07,.07),new THREE.MeshBasicMaterial({color:C[i%3],transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));P.push({m,x:(rnd()-.5)*w,z:(rnd()-.5)*d,o:rnd(),v:.16+rnd()*.16,a:rnd()*6});}
ANIM.push(t=>P.forEach(q=>{const k=(t*q.v+q.o)%1;q.m.position.set(q.x+Math.sin(k*7+q.a)*.35+k*.5,.1+k*h,q.z+Math.cos(k*5+q.a)*.25);q.m.material.opacity=Math.min(1,k*8)*(1-k)*(.65+.35*Math.sin(t*17+q.a));q.m.scale.setScalar(1.2-k*.7);}));}
const peelTex=(c,u)=>{const[k,x]=cvs(32,32);x.fillStyle=c;x.fillRect(0,0,32,32);for(let i=0;i<26;i++){x.fillStyle=i%3?u:shade(u,-.3);x.fillRect(Math.floor(rnd()*32),Math.floor(rnd()*32),1+rnd()*3,2+rnd()*7);}return T(k);};
// 牲畜：頭朝 +x、腳踩 y=0；rot 為真時皮膚腐爛變色。側躺的屍體和漂浮的乳牛都用這一個
function beast(k,par,rot){const cow=k==='cow',pig=k==='pig',ln=cow?1.2:pig?.95:.85,r=cow?.6:pig?.5:.48,by=cow?1.55:pig?.9:1.08,g=new THREE.Group();par.add(g);
const[c,x]=cvs(64,32),bc=cow?'#ece8de':pig?(rot?'#c08c82':'#e0a89c'):(rot?'#b8b09a':'#d8d2c0');x.fillStyle=bc;x.fillRect(0,0,64,32);if(cow){x.fillStyle='#17151a';for(let i=0;i<5;i++){const X=i*13+rnd()*5,Y=7+(i%2)*13+rnd()*5;for(let j=0;j<5;j++){x.beginPath();x.ellipse(X+(rnd()-.5)*7,Y+(rnd()-.5)*7,3+rnd()*3.5,2.5+rnd()*3,rnd()*3,0,7);x.fill();}}}
if(rot)for(let i=0;i<16;i++){x.fillStyle=['rgba(84,92,50,.5)','rgba(80,30,34,.55)','rgba(50,40,44,.45)'][i%3];x.beginPath();x.ellipse(rnd()*64,rnd()*32,1.5+rnd()*4,1+rnd()*3,0,0,7);x.fill();}
const hd=M('#ffffff',{map:T(c)}),sk=M(cow?'#ece8de':pig?bc:'#2c2828'),hf=M('#2a2220'),pk=M(rot?'#a8807a':'#e8a8a0'),ey=M(rot?'#c8ccb8':'#0c0a0c');
sph(1,hd,g,[0,by,0],[ln,r,r*.92]);sph(.8,hd,g,[ln*.5,by+.04,0],[ln*.62,r*1.12,r]);
if(!cow&&!pig)for(let i=0;i<46;i++){const a=rnd()*6.28,v=rnd()*1.7-.85,q=Math.sqrt(1-v*v);sph(.15+rnd()*.06,i%4?hd:M(shade(bc,-.12)),g,[v*ln*1.02,by+Math.sin(a)*q*r*1.02,Math.cos(a)*q*r]);}
const hg=new THREE.Group(),hy=cow?by+.42:by+.22;hg.position.set(ln*(cow?1.15:1.05),hy,0);g.add(hg);cyl(V(ln*.75,by+.1,0),V(ln*(cow?1.12:1.02),hy-.02,0),r*.62,cow?.26:.28,hd,g);
if(pig){sph(.3,sk,hg,[0,0,0],[1.15,.95,.9]);cyl(V(.2,-.06,0),V(.46,-.1,0),.17,.15,sk,hg);cyl(V(.46,-.1,0),V(.5,-.1,0),.16,.16,pk,hg);[-1,1].forEach(s=>{sph(.03,hf,hg,[.5,-.09,s*.06]);const e=add(new THREE.ConeGeometry(.13,.28,4),pk,hg,[-.02,.28,s*.2]);e.rotation.set(s*.5,0,-.9);sph(.04,ey,hg,[.2,.1,s*.2]);});}
else{sph(cow?.27:.22,sk,hg,[0,0,0],[1.15,1,.85]);cyl(V(.08,-.02,0),V(cow?.5:.38,cow?-.2:-.16,0),cow?.21:.16,cow?.15:.1,sk,hg);sph(cow?.17:.11,cow?pk:sk,hg,[cow?.54:.4,cow?-.22:-.17,0],[.8,.85,1]);
[-1,1].forEach(s=>{const e=sph(.12,cow?M('#17151a'):sk,hg,[-.06,.1,s*(cow?.36:.28)],[.6,.5,1.35]);e.rotation.x=s*.35;sph(.045,ey,hg,[.14,.09,s*.2]);if(cow){const h=add(new THREE.ConeGeometry(.06,.3,6),M('#d8ccaa'),hg,[-.05,.32,s*.17]);h.rotation.x=s*.55;}});if(!cow)for(let i=0;i<6;i++)sph(.12,hd,hg,[-.1+rnd()*.12,.16+rnd()*.06,(i-2.5)*.08]);}
if(rot)sph(.07,M('#8a3444'),hg,[pig?.42:cow?.5:.36,pig?-.26:cow?-.38:-.28,.06],[1.7,.4,.8]);
const LG=[];[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(q=>{const p=new THREE.Group();p.position.set(q[0]*ln*.62,by-r*.55,q[1]*r*.55);g.add(p);const y=-(by-r*.55),lr=cow?.13:pig?.12:.075,m=cow||pig?hd:sk;cyl(V(0,0,0),V(q[0]*.04,y*.5,0),lr*1.35,lr,m,p);cyl(V(q[0]*.04,y*.5,0),V(0,y+.12,0),lr,lr*.8,cow?sk:m,p);cyl(V(0,y+.14,0),V(.02,y,0),lr*.95,lr*1.1,hf,p);LG.push(p);});
const tp=new THREE.Group();tp.position.set(-ln*.97,by+.18,0);g.add(tp);if(pig)add(new THREE.TorusGeometry(.09,.028,5,12,5),sk,tp,[-.07,.03,0]);else if(cow){cyl(V(0,0,0),V(-.16,-.85,0),.04,.03,sk,tp);sph(.09,hf,tp,[-.17,-.95,0],[1,1.7,1]);}else sph(.12,hd,tp,[-.02,-.1,0],[.8,1.6,.8]);
if(cow){sph(.24,pk,g,[-ln*.42,by-r*.92,0],[1.1,.7,1]);[[-1,-1],[1,1],[-1,1],[1,-1]].forEach(q=>sph(.045,pk,g,[-ln*.42+q[0]*.1,by-r*.92-.18,q[1]*.1],[1,1.7,1]));}
return{g,hg,LG,tp,ln,r,by};}
// 一灘血：破碎的邊緣，中間深，上面幾道濕濕的反光
function gore(w,d,c,x,z,y){c=c||'#6a0a10';const W=w*10,H=d*10,tx=ragged(w,d,10,Math.min(w,d)*.16,(i,j,e)=>{const u=(i/W-.5)*2,v=(j/H-.5)*2,a=Math.atan2(v,u),q=1-Math.hypot(u,v)-(.13+.07*Math.sin(a*5+1)+.06*Math.sin(a*9));if(q<0||e<-.4)return null;return q<.05?shade(c,-.3):q>.2&&Math.sin(i*.9+j*.35)*Math.sin(j*.8)>.86?shade(c,.34):shade(c,(rnd()-.5)*.14-(q>.4?.16:0));}),m=M('#ffffff',{map:tx});m.alphaTest=.5;const p=add(new THREE.PlaneGeometry(w,d),m,null,[x||0,y||.014,z||0]);p.rotation.x=-Math.PI/2;return p;}
Object.assign(SELFY,{chain:1,floater:1});
Object.assign(PROP,{
// 道路旁的玉米田
cornfield(o){const w=o.w||10,d=o.d||2.5,h=o.h||4,G=[];add(new THREE.BoxGeometry(w,.08,d),M('#33281a'),null,[0,.04,0]);
const blade=(l,wd,up)=>{const p=[],id=[],n=4;for(let i=0;i<=n;i++){const t=i/n,X=.03+l*Math.sin(t*1.5),Y=up*Math.sin(t*2.5)-t*t*up*.75,q=wd*(1-t*.92)*(.6+Math.min(1,t*3)*.4);p.push(X,Y,-q/2,X,Y+.02,q/2);if(i<n)id.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g;};
const GC=o.dry?[['#9a8448','#b89c58','#7a6636'],['#8a7440','#a88c4c','#6a5830']]:[['#5c7a34','#7a9a42','#46622a'],['#6e7e34','#94a04a','#52602a'],['#8a8640','#b0a454','#646a30']];
GC.forEach(c=>{const P=[[new THREE.CylinderGeometry(.04,.065,h,5),c[2],MTX(0,h/2,0)]];for(let i=0;i<9;i++)P.push([blade(.8+rnd()*.45,.17,.42+rnd()*.25),c[i%3],MTX(0,h*(.12+i*.088),0,0,i*2.4+rnd()*.8,0)]);
[[.42,.5],[.52,3.4]].forEach(q=>{const C=Math.cos(q[1]),s=Math.sin(q[1]);P.push([new THREE.ConeGeometry(.12,.55,6),c[1],MTX(C*.13,h*q[0],s*.13,0,-q[1],-.35)],[new THREE.SphereGeometry(.085,6,5),'#e8bc40',MTX(C*.2,h*q[0]+.2,s*.2,0,-q[1],-.35,1,2.1,1)],[new THREE.ConeGeometry(.04,.16,4),'#7a4a2a',MTX(C*.27,h*q[0]+.42,s*.27,0,-q[1],-.35)]);});
for(let i=0;i<5;i++)P.push([new THREE.ConeGeometry(.026,.5,4),'#d0b468',MTX(Math.cos(i*1.26)*.1,h+.18,Math.sin(i*1.26)*.1,Math.sin(i*1.26)*.45,0,-Math.cos(i*1.26)*.45)]);G.push(mergeP(P));});crops(G,w-.2,d-.2,.46,o.still?0:.055,.84);},
// 開著遠光燈的車：只做車頭，後半段卡在牆裡（切面在 z=0），車頭朝 +z
carfront(o){const c=o.c||'#7a2a2a',bm=M('#ffffff',{map:peelTex(c,shade(c,-.28))}),dk=M('#131316'),ch=M('#c4c8ce'),gl=M('#33465a',{e:'#0c141c'}),w=2.5;
const ex=(P,hw,m)=>{const s=new THREE.Shape(P.map(q=>new THREE.Vector2(q[0],q[1]))),g=new THREE.ExtrudeGeometry(s,{depth:hw*2,bevelEnabled:false});g.translate(0,0,-hw);g.rotateY(-Math.PI/2);const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*.3,a.getY(i)*.3);m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;return add(g,m);};
ex([[0,.4],[1.25,.4],[1.35,.8],[1.75,1.0],[2.15,.8],[2.25,.4],[2.95,.45],[3.0,1.15],[2.85,1.3],[1.55,1.45],[0,1.45]],w/2,bm);ex([[0,1.45],[1.5,1.45],[.85,2.25],[0,2.32]],w/2-.2,bm);
const ws=plane(w-.66,.9,gl,[0,1.87,1.2]);ws.rotation.x=-.69;[-1,1].forEach(s=>{const X=s*(w/2-.19),sh=new THREE.ShapeGeometry(new THREE.Shape([[.06,1.52],[1.22,1.52],[.74,2.14],[.06,2.2]].map(q=>new THREE.Vector2(q[0],q[1])))),m=add(sh,gl,null,[X,0,0]);m.rotation.y=-Math.PI/2;bx(X-.03,1.45,.62,X+.03,2.2,.68,bm);
const wl=add(new THREE.CylinderGeometry(.44,.44,.28,16),dk,null,[s*(w/2-.13),.44,1.8]);wl.rotation.z=Math.PI/2;const hc=add(new THREE.CylinderGeometry(.22,.22,.3,12),ch,null,[s*(w/2-.13),.44,1.8]);hc.rotation.z=Math.PI/2;bx(s*(w/2+.12)-.12,1.5,1.2,s*(w/2+.12)+.12,1.68,1.28,dk);bx(s*w/2-.015,1.02,.1,s*w/2+.015,1.08,2.9,ch);});
bx(-w/2-.06,.42,2.95,w/2+.06,.62,3.14,ch);bx(-.62,.72,2.97,.62,1.1,3.03,dk);for(let i=0;i<7;i++)bx(-.56+i*.18,.74,3.02,-.52+i*.18,1.08,3.05,ch);bx(-.28,.44,3.13,.28,.62,3.16,M('#e8e2c8'));
const on=o.lit!==false,lm=M('#fffdf0',{e:'#fff6d0'}),A=[],ad=(op,tx)=>{const m=new THREE.MeshBasicMaterial({color:o.lc||'#fff0c0',map:tx||null,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});A.push([m,op]);return m;};
// 光束：越遠越淡；路面的光斑：靠車頭窄、越遠越寬
const bt=(()=>{const[k,x]=cvs(2,32);for(let j=0;j<32;j++){x.fillStyle=`rgba(255,255,255,${Math.pow(1-j/31,1.5).toFixed(3)})`;x.fillRect(0,j,2,1);}return T(k);})(),pt=(()=>{const[k,x]=cvs(24,48);for(let j=0;j<48;j++)for(let i=0;i<24;i++){const v=j/47,u=Math.abs(i/23-.5)*2,e=.3+v*.7,q=Math.max(0,1-Math.pow(u/e,2))*Math.min(1,v*5)*(1-v);x.fillStyle=`rgba(255,255,255,${(Math.round(q*7)/7).toFixed(3)})`;x.fillRect(i,j,1,1);}return T(k);})();
const bl=o.len||5.2;[-1,1].forEach(s=>{const X=s*.92;add(new THREE.CylinderGeometry(.23,.23,.1,14),ch,null,[X,.92,3.0]).rotation.x=Math.PI/2;sph(.19,lm,null,[X,.92,3.04],[1,1,.45]);if(!on)return;
[[1.15,.2],[.62,.26]].forEach(q=>{const m=add(new THREE.ConeGeometry(q[0],bl,18,1,true).translate(0,-bl/2,0),ad(q[1],bt));m.position.set(X,.92,3.02);m.rotation.set(-Math.PI/2+.07,0,-s*.03);m.renderOrder=6;});
add(new THREE.CircleGeometry(.62,16),ad(.34),null,[X,.92,3.16]);add(new THREE.PlaneGeometry(2.9,bl+.6),ad(.5,pt),null,[X*1.1,.03+.004*s,3.1+bl/2]).rotation.x=-Math.PI/2;});
if(!on){lm.emissiveIntensity=0;lm.color.set('#8a8a80');return;}const sp=new THREE.SpotLight(o.lc||'#fff0c8',1.7,13,.62,.6,1);sp.position.set(0,1.1,2.8);sp.target.position.set(0,.4,9);DEF.add(sp,sp.target);
let nx=0,k=1;ANIM.push(t=>{if(o.blink){if(t>=nx){k=k>.5?0:1;nx=t+(k?.25+Math.random()*1.1:.12+Math.random()*.55);}}else k=.96+.04*Math.sin(t*19)*Math.sin(t*3.1);sp.intensity=1.7*k;lm.emissiveIntensity=.12+k*.88;A.forEach(q=>q[0].opacity=q[1]*k);});},
trafficcone(o){const g=new THREE.Group(),c=M(o.c||'#e8581c'),wh=M('#f0ece0');DEF.add(g);add(new THREE.BoxGeometry(.8,.08,.8),M('#2a2624'),g,[0,.04,0]);const R=y=>.3-.24*y/1.25;[[0,.4,c],[.4,.62,wh],[.62,.84,c],[.84,1.0,wh],[1.0,1.25,c]].forEach(q=>cyl(V(0,.08+q[0],0),V(0,.08+q[1],0),R(q[0]),R(q[1]),q[2],g));if(o.tipped){g.rotation.z=-1.34;g.position.y=.38;}},
// 殘破的白漆木柵欄：沿 x 軸，有幾片斷掉、歪掉或不見了
oldfence(o){const w=o.w||4,h=o.h||1.6,pm=M('#ffffff',{map:peelTex(o.c||'#e4e0d4','#7a6450')}),wd=M('#6e5a46'),n=Math.max(1,Math.round(w/1.9));
for(let i=0;i<=n;i++){const p=add(new THREE.BoxGeometry(.18,h+.15,.18),pm,null,[-w/2+i*w/n,(h+.15)/2,-.1]);p.rotation.z=(rnd()-.5)*.12;p.rotation.x=(rnd()-.5)*.14;}
for(let i=0;i<n;i++)[.36,.78].forEach(k=>{const brk=rnd()<.28,l=w/n*(brk?.62:1),r=add(new THREE.BoxGeometry(l,.13,.07),pm,null,[-w/2+i*w/n+l/2,h*k-(brk?.16:0),0]);r.rotation.z=brk?-.28:(rnd()-.5)*.05;});
for(let X=-w/2+.2;X<w/2-.1;X+=.34){const q=rnd();if(q<.13)continue;const b=q<.32,H=b?h*(.35+rnd()*.3):h*(.94+rnd()*.1),g=new THREE.Group();g.position.set(X,0,.07);g.rotation.z=q>.85?(rnd()-.5)*.7:(rnd()-.5)*.08;DEF.add(g);add(new THREE.BoxGeometry(.2,H,.05),pm,g,[0,H/2,0]);if(b)[-.06,.03].forEach((u,i)=>add(new THREE.ConeGeometry(.04,.2+i*.1,4),wd,g,[u,H+.06,0]));else add(new THREE.ConeGeometry(.14,.16,4),pm,g,[0,H+.07,0],[1,1,.25]);}
add(new THREE.BoxGeometry(1.2,.05,.2),pm,null,[w*.2,.03,.6]).rotation.y=.5;},
// 飛舞的蒼蠅：黑點和一閃一閃的翅膀，繞著中心亂飛
flies(o){const n=o.n||14,r=o.r||1,h=o.h||1.3,bm=M(o.c?shade(o.c,-.72):'#101410'),gm=o.c?M(shade(o.c,-.5),{e:shade(o.c,-.85)}):M('#2e5a3a',{e:'#0c2414'}),wm=new THREE.MeshBasicMaterial({color:o.c||'#dfe8ee',transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide}),P=[];
for(let i=0;i<n;i++){const g=new THREE.Group();DEF.add(g);sph(.07,i%3?bm:gm,g,[0,0,0],[1.4,1,1]);const W=[-1,1].map(s=>{const m=add(new THREE.PlaneGeometry(.1,.16),wm,g,[-.02,.05,s*.08]);m.rotation.x=Math.PI/2;return m;});P.push({g,W,a:rnd()*6.28,s:(rnd()<.5?-1:1)*(1.4+rnd()*1.8),R:.25+rnd()*.75,y:.2+rnd()*.8,f:rnd()*9});}
ANIM.push(t=>P.forEach(q=>{const a=q.a+t*q.s+Math.sin(t*1.7+q.f)*.9,R=r*q.R*(.75+.35*Math.sin(t*2.3+q.f*2));q.g.position.set(Math.cos(a)*R+Math.sin(t*7+q.f)*.07,h*q.y+Math.sin(t*3.1+q.f)*.22+Math.sin(t*11+q.f)*.04,Math.sin(a)*R+Math.cos(t*6+q.f)*.07);q.g.rotation.y=-a-Math.sign(q.s)*1.57;q.W.forEach((m,i)=>m.rotation.y=(i?1:-1)*Math.sin(t*60+q.f)*.7);}));},
// 路上的死動物：側躺，肚子破開朝 +z，腸子流了一地；kind 是 pig、cow、sheep
carcass(o){const k=o.kind||'cow',g=new THREE.Group();DEF.add(g);const b=beast(k,g,true);g.rotation.x=-Math.PI/2;g.position.set(0,b.r*.84,b.by);b.hg.rotation.z=-.35;b.hg.rotation.x=.2;b.LG.forEach((p,i)=>{p.rotation.z=(i<2?.22:-.16)+(i%2?.14:-.06);if(i%2)p.rotation.x=-.12;});b.tp.rotation.z=-.5;
const r=b.r,y0=r*.84,fl=M('#8a1c26',{e:'#1c0204'}),dk=M('#3a060c'),gt=[M('#c8707a'),M('#a84c5a'),M('#b88a80')],bo=M('#d8ccb0');gore(b.ln*2.8,r*4.2+.8,o.bc,.05,r*1.5);
sph(1,fl,null,[0,y0+.03,r*.72],[b.ln*.5,r*.66,r*.4]);sph(1,dk,null,[0,y0+.05,r*.86],[b.ln*.4,r*.5,r*.32]);for(let i=0;i<5;i++)add(new THREE.TorusGeometry(r*.56,.035,5,10,1.9),bo,null,[b.ln*(-.36+i*.18),y0-.04,r*.62]).rotation.y=-Math.PI/2+(i-2)*.08;
const gut=(x0,n,sx,c,tr)=>{const P=[V(x0,y0*.9,r*.85),V(x0+sx*.1,y0*.45,r*1.22)];for(let i=0;i<n;i++)P.push(V(x0+sx*(.1+i*.12)+Math.sin(i*2.1)*.24,tr+(i%2)*.05,r*1.32+i*.13+Math.cos(i*2.1)*.2));add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),n*6,tr,6,false),c);};gut(-.2,8,-.75,gt[0],.085);gut(.15,9,.7,gt[1],.075);gut(0,7,.1,gt[0],.095);
[[-.3,.55,gt[2]],[.34,.4,fl],[.05,.95,gt[1]]].forEach(q=>sph(.15,q[2],null,[q[0],.11,r*1.25+q[1]],[1.3,.75,1]));const gs=sph(.14,M('#b0787e'),null,[-.05,y0*.7,r*1.08],[1.4,1,1]);ANIM.push(t=>{const s=1+.05*Math.sin(t*1.1);gs.scale.set(1.4*s,s,s);});},
// 穀倉外的田間小路。穀倉的弧形山牆和門朝 +z
barn(o){const w=o.w||5.6,d=o.d||3.4,h=o.h||4,rs=o.rise||1.85,c=o.c||'#c8642a',rc=o.rc||'#18202e',wc=o.wc||'#ece6d6',wt=M('#ffffff',{map:peelTex(wc,shade(wc,-.22))}),dk=M('#08070a'),zf=d/2,arc=X=>h+rs*Math.sqrt(Math.max(0,1-Math.pow(X/(w/2),2)));
const P=[],u=.26,n=Math.round(w/u),us=w/n,bc=()=>rnd()<.1?shade('#8a6a4a',(rnd()-.5)*.2):shade(c,(rnd()-.5)*.24);for(let i=0;i<n;i++){const X=-w/2+i*us,H=Math.min(arc(X+.01),arc(X+us-.01));P.push([bxG(X,0,-.06,X+us-.03,H,0),bc(),MTX(0,0,zf)],[bxG(X,0,-.1,X+us,H,-.06),shade(c,-.65),MTX(0,0,zf)]);}
const ns=Math.round(d/u);for(let i=0;i<ns;i++)[-1,1].forEach(s=>P.push([bxG(-.05,0,i*d/ns,.05,h,(i+1)*d/ns-.03),bc(),MTX(s*(w/2-.05),0,-zf)],[bxG(-.03,0,i*d/ns,.03,h,(i+1)*d/ns),shade(c,-.65),MTX(s*(w/2-.06),0,-zf)]));add(mergeP(P),VCM());
const band=(R0,R1,z0,z1,m)=>{const s=new THREE.Shape(),N=24;for(let i=0;i<=N;i++){const a=Math.PI*i/N,X=Math.cos(a)*(w/2+R1),Y=h+Math.sin(a)*(rs+R1);i?s.lineTo(X,Y):s.moveTo(X,Y);}for(let i=N;i>=0;i--){const a=Math.PI*i/N;s.lineTo(Math.cos(a)*(w/2+R0),h+Math.sin(a)*(rs+R0));}return add(new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false}),m,null,[0,0,z0]);};
band(0,.16,-zf-.05,zf+.35,M(rc));for(let Z=-zf+.2;Z<zf+.3;Z+=.5)band(.14,.2,Z,Z+.07,M(shade(rc,.13)));band(-.16,.04,zf,zf+.1,wt);[-1,1].forEach(s=>{bx(s*(w/2+.08)-.12,h-.12,-zf-.05,s*(w/2+.08)+.12,h+.02,zf+.35,M(rc));
[-zf+.1,0,zf].forEach(Z=>bx(s*w/2-.1,0,Z-.1,s*w/2+.1,h,Z+.1,wt));bx(s*w/2-.07,h*.5-.07,-zf,s*w/2+.07,h*.5+.07,zf,wt);bx(s*w/2-.07,0,-zf,s*w/2+.07,.16,zf,wt);});
bx(-w/2,h-.09,zf,w/2,h+.09,zf+.09,wt);const dw=o.dw||2.7,dh=h-.3,bar=(x0,y0,x1,y1,par,z)=>{const m=add(new THREE.BoxGeometry(Math.hypot(x1-x0,y1-y0),.12,.06),wt,par,[(x0+x1)/2,(y0+y1)/2,z]);m.rotation.z=Math.atan2(y1-y0,x1-x0);};
bx(-dw/2-.14,0,zf,-dw/2,dh+.14,zf+.12,wt);bx(dw/2,0,zf,dw/2+.14,dh+.14,zf+.12,wt);bx(-dw/2,dh,zf,dw/2,dh+.14,zf+.12,wt);bx(-dw/2,0,zf+.005,dw/2,dh,zf+.02,dk);bx(-w/2,0,zf,-dw/2-.1,.16,zf+.07,wt);bx(dw/2+.1,0,zf,w/2,.16,zf+.07,wt);[-1,1].forEach(s=>{const X=s*(w/2+dw/2+.14)/2,a=(w/2-dw/2-.14)/2;bar(X-a,s>0?.2:h-.15,X+a,s>0?h-.15:.2,null,zf+.04);});
[-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(s*dw/2,0,zf+.06);DEF.add(g);if(o.open)g.rotation.y=s>0?1.9:-.3;const l=dw/2-.03,X0=s>0?-l:0,Q=[];for(let i=0;i<4;i++)Q.push([bxG(X0+i*l/4,.04,-.03,X0+(i+1)*l/4-.025,dh-.03,.03),bc()]);add(mergeP(Q),VCM(),g);[[.04,.2],[dh*.5-.07,dh*.5+.07],[dh-.17,dh-.03]].forEach(q=>add(bxG(X0,q[0],-.05,X0+l,q[1],.07),wt,g));[X0,X0+l-.12].forEach(X=>add(bxG(X,.04,-.05,X+.12,dh-.03,.07),wt,g));bar(X0+.08,s>0?.2:dh*.5,X0+l-.08,s>0?dh*.5:.2,g,.05);bar(X0+.08,s>0?dh*.5:dh-.15,X0+l-.08,s>0?dh-.15:dh*.5,g,.05);add(bxG(s>0?-l+.16:l-.24,dh*.5-.35,.07,s>0?-l+.24:l-.16,dh*.5-.1,.14),M('#1a1a1c'),g);});
const ly=h+rs*.42;bx(-.56,ly-.5,zf,.56,ly+.5,zf+.08,wt);bx(-.44,ly-.38,zf+.07,.44,ly+.38,zf+.1,dk);bx(-.05,ly-.38,zf+.09,.05,ly+.38,zf+.13,wt);bx(-.44,ly-.05,zf+.09,.44,ly+.05,zf+.13,wt);
if(o.bulb!==false){const by=h+.02,b1=zf+.62,k=M('#1c1c1e');cyl(V(0,by+.22,zf+.08),V(0,by+.3,zf+.4),.03,.03,k);cyl(V(0,by+.3,zf+.4),V(0,by+.12,b1),.03,.03,k);add(new THREE.ConeGeometry(.24,.18,10,1,true),k,null,[0,by+.07,b1]);const gm=M('#fff2c0',{e:'#ffd878'});sph(.13,gm,null,[0,by-.08,b1],[1,1.2,1]);const hl=sph(.42,glowM('#ffe0a0',.2),null,[0,by-.08,b1]),pl=new THREE.PointLight('#ffdc98',1.2,7,1.4);pl.position.set(0,by-.2,b1+.15);DEF.add(pl);
let off=0;ANIM.push(()=>{if(o.flicker===false)return;if(off>0)off-=.016;else if(Math.random()<.02)off=.04+Math.random()*.3;const q=off>0?.1:1;pl.intensity=1.2*q;gm.emissiveIntensity=q;hl.visible=off<=0;});}},
dirtpath(o){const w=o.w||2.2,d=o.d||6,c=o.c||'#7a6040',tx=ragged(w,d,9,.3,(i,j,e)=>{if(i>3&&i<w*9-4&&(j<3||j>d*9-4))e=1;if(e<0)return null;const u=Math.abs(Math.abs(i/(w*9)-.5)-.24);return shade(c,(rnd()-.5)*.16+(u<.07?-.24:0)+(e<.1?-.2:0)+(rnd()<.03?.3:0));}),m=M('#ffffff',{map:tx});m.alphaTest=.5;add(new THREE.PlaneGeometry(w,d),m,null,[0,.012,0]).rotation.x=-Math.PI/2;for(let i=0;i<d*1.6;i++){const s=add(new THREE.IcosahedronGeometry(.05+rnd()*.07,0),M(shade('#8a8278',(rnd()-.5)*.3)),null,[(rnd()<.5?-1:1)*w*(.3+rnd()*.16),.03,(rnd()-.5)*d*.95]);s.rotation.set(rnd()*3,rnd()*3,0);}},
// 小麥田；burnt 是燒盡的版本：黑色餘燼、火紅的邊緣、飄著火星
wheat(o){const w=o.w||2.6,d=o.d||9,h=o.h||1.5,tilt=(a,l,X,Z)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(a)*l,0,-Math.cos(a)*l)).setPosition(X,0,Z);if(!o.burnt){add(new THREE.BoxGeometry(w,.06,d),M('#6a5226'),null,[0,.03,0]);const c=o.c||'#d0a044',G=[0,1,2].map(v=>{const P=[],cc=[c,shade(c,.12),shade(c,-.14)][v];for(let i=0;i<6;i++){const a=i*1.05+rnd(),r=.05+rnd()*.12,H=h*(.82+rnd()*.18),m=tilt(a,.1+rnd()*.14,Math.cos(a)*r,Math.sin(a)*r);
P.push([new THREE.BoxGeometry(.035,H,.035).translate(0,H/2,0),shade(cc,-.22),m],[new THREE.SphereGeometry(.06,5,4).scale(1,3,1).translate(.02,H+.06,0),shade(cc,.2),m],[new THREE.ConeGeometry(.03,.24,3).translate(.03,H+.3,0),shade(cc,.4),m]);}P.push([new THREE.BoxGeometry(.03,.6,.1).translate(.08,.4,0),shade(cc,-.3),MTX(0,0,0,0,v,-.3)]);return mergeP(P);});crops(G,w-.1,d-.1,.31,o.still?0:.16,.82);return;}
const W=Math.round(w*9),H=Math.round(d*9),[ec,ex]=cvs(W,H),tx=ragged(w,d,9,.42,(i,j,e)=>{if(e<0)return null;const g=e<.12?'#ffc24a':e<.26?'#ff5a1a':e<.42&&rnd()<.75?'#b81c0c':e<.8&&rnd()<.14?'#8a1408':rnd()<.012?'#ff6a20':null;if(g){ex.fillStyle=g;ex.fillRect(i,j,1,1);return shade(g,-.3);}return shade('#141214',rnd()<.2?.16:rnd()*.05);});ex.globalCompositeOperation='destination-over';ex.fillStyle='#000';ex.fillRect(0,0,W,H);
const m=M('#ffffff',{map:tx,e:'#ffffff',em:T(ec)});m.alphaTest=.5;add(new THREE.PlaneGeometry(w,d),m,null,[0,.02,0]).rotation.x=-Math.PI/2;
const G=[0,1].map(v=>{const P=[];for(let i=0;i<5;i++){const a=i*1.3+v,H2=h*(.14+rnd()*.3);P.push([new THREE.BoxGeometry(.045,H2,.045).translate(0,H2/2,0),i%2?'#0e0c0e':'#262226',tilt(a,.15+rnd()*.4,Math.cos(a)*.12,Math.sin(a)*.12)]);}return mergeP(P);});crops(G,w-.9,d-.9,.42,0,.7);
for(let i=0;i<5;i++)sph(.2+rnd()*.2,M('#1c191b'),null,[(rnd()-.5)*(w-1.2),.02,(rnd()-.5)*(d-1.2)],[1.5,.35,1.2]);const FL=[],fm=[glowM('#ff5a1a',.75),glowM('#ffc24a',.8)];for(let i=0;i<Math.round((w+d)*.8);i++){const s=.4,k=Math.floor(rnd()*4),X=(rnd()-.5)*(w-s*2),Z=(rnd()-.5)*(d-s*2),e=rnd()*(w+d)<w,v=k%2?1:-1,g=new THREE.Group();g.position.set(e?X:v*(w/2-s),.02,e?v*(d/2-s):Z);DEF.add(g);add(new THREE.ConeGeometry(.1,.42,5),fm[0],g,[0,.2,0]);add(new THREE.ConeGeometry(.05,.24,5),fm[1],g,[0,.12,0]);FL.push([g,rnd()*9]);}
const pl=new THREE.PointLight('#ff6a2a',.9,6,1.4);pl.position.set(0,.7,d*.15);DEF.add(pl);sparks(w,d,o.n||26,3.6);ANIM.push(t=>{m.emissiveIntensity=.85+.2*Math.sin(t*2.1)+.1*Math.sin(t*7.3);pl.intensity=.8+.2*Math.sin(t*5)*Math.sin(t*1.7);FL.forEach(q=>{const s=.75+.35*Math.sin(t*9+q[1])+.2*Math.sin(t*15+q[1]*2);q[0].scale.set(1,Math.max(.25,s),1);q[0].rotation.z=Math.sin(t*6+q[1])*.15;});});},
// 漂浮在空中的東西：kind 是 shade（垂直漂浮的黑色人影屍體）或 cow（乳牛）；y 是腳底離地的高度
floater(o){const cow=o.kind==='cow',y=o.y==null?(cow?2.2:1.5):o.y,g=new THREE.Group();DEF.add(g);add(new THREE.CircleGeometry(cow?1.1:.6,16),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.4,depthWrite:false}),null,[0,.03,0]).rotation.x=-Math.PI/2;
if(cow){const b=beast('cow',g,false);b.g.position.y=-.2;b.hg.rotation.z=-.35;b.LG.forEach((p,i)=>p.rotation.z=i<2?.3:-.35);ANIM.push(t=>{g.position.y=y+Math.sin(t*.8)*.18;g.rotation.y=t*.22;g.rotation.z=.16+Math.sin(t*.6)*.08;g.rotation.x=Math.sin(t*.47)*.12;b.LG.forEach((p,i)=>p.rotation.x=Math.sin(t*1.1+i*1.7)*.16);b.hg.rotation.y=Math.sin(t*.7)*.2;b.tp.rotation.z=-.4+Math.sin(t*1.3)*.3;});return;}
const k=M('#0b0b10'),k2=M('#16161e'),b=new THREE.Group();g.add(b);
add(surf(22,14,(u,v)=>{const a=u*6.283,Y=2.42-v*1.35,r=interp([[1.05,.25],[1.4,.22],[1.9,.28],[2.3,.34],[2.42,.14]],Y);return[Math.cos(a)*r*1.12,Y,Math.sin(a)*r*.66];}),k,b);
const hd=new THREE.Group();hd.position.set(0,2.44,.03);b.add(hd);cyl(V(0,-.05,0),V(0,.14,.06),.1,.09,k,hd);sph(.25,k,hd,[0,.32,.12],[.88,1.1,.95]);for(let i=0;i<9;i++){const a=i/8*3.6-.23,m=add(new THREE.ConeGeometry(.06,.5,4),k2,hd,[Math.cos(a)*.2,.2,.1-Math.sin(a)*.14]);m.rotation.x=Math.PI;}
const AR=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.36,2.28,0);b.add(p);cyl(V(0,0,0),V(s*.06,-.6,.02),.1,.08,k,p);cyl(V(s*.06,-.6,.02),V(s*.04,-1.15,.1),.08,.06,k,p);for(let i=0;i<4;i++)cyl(V(s*.04+(i-1.5)*.035,-1.12,.1),V(s*.04+(i-1.5)*.05,-1.42,.12),.024,.012,k,p);return p;});
const LE=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.14,1.2,0);b.add(p);cyl(V(0,0,0),V(s*.02,-.55,.03),.14,.1,k,p);cyl(V(s*.02,-.55,.03),V(0,-1.05,-.02),.1,.065,k,p);add(new THREE.ConeGeometry(.075,.3,6),k,p,[0,-1.16,.03]).rotation.x=Math.PI-.25;return p;});
const TT=[];for(let i=0;i<12;i++){const a=i/12*6.28,m=add(new THREE.ConeGeometry(.07,.5+rnd()*.45,4),i%2?k:k2,b,[Math.cos(a)*.24,.98,Math.sin(a)*.16]);m.rotation.x=Math.PI;TT.push([m,rnd()*6]);}
// 身後一層淡淡的藍光襯出輪廓，腳邊往下滲的黑煙
const pm=puffTex(),SM=[];for(let i=0;i<11;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:pm,color:i<4?'#5a6c9a':'#05050a',transparent:true,depthWrite:false,opacity:0}));g.add(s);SM.push({s,o:i/11,a:rnd()*6.28,hl:i<4});}
ANIM.push(t=>{g.position.y=y+Math.sin(t*.7)*.14;b.rotation.y=Math.sin(t*.23)*.5;b.rotation.z=Math.sin(t*.5)*.05;hd.rotation.x=.55+Math.sin(t*.6)*.06;hd.rotation.z=.2+Math.sin(t*.43)*.08;AR.forEach((p,i)=>{p.rotation.x=Math.sin(t*.9+i*2)*.08;p.rotation.z=(i?1:-1)*(.08+Math.sin(t*.7+i)*.04);});LE.forEach((p,i)=>p.rotation.x=Math.sin(t*.8+i*1.9)*.09);TT.forEach(q=>q[0].rotation.z=Math.sin(t*1.6+q[1])*.16);
SM.forEach(q=>{if(q.hl){q.s.position.set(Math.cos(q.a)*.25-.4,.7+q.o*6,-.5);q.s.scale.setScalar(2.1);q.s.material.opacity=.2+.05*Math.sin(t+q.a);}else{const e=(t*.16+q.o)%1;q.s.position.set(Math.cos(q.a)*(.1+e*.3),.7-e*1.6,Math.sin(q.a)*(.1+e*.3));q.s.scale.setScalar(.35+e*.7);q.s.material.opacity=.75*Math.min(1,e*5)*(1-e);}});});},
// 穀倉裡面
haypile(o){const r=o.r||1.3,h=o.h||1.2,c=o.c||'#d0aa54',P=[],[k,x]=cvs(64,48);x.fillStyle=shade(c,-.25);x.fillRect(0,0,64,48);for(let i=0;i<420;i++){x.strokeStyle=shade(c,(rnd()-.55)*.55);x.beginPath();const X=rnd()*64,Y=rnd()*48,a=rnd()*6.28;x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*6,Y+Math.sin(a)*4);x.stroke();}
const a0=rnd()*6,f=(a,v)=>{const q=r*(1+.1*Math.sin(a*3+a0)+.07*Math.sin(a*5))*Math.sin(v*Math.PI/2);return[Math.cos(a)*q,h*(Math.pow(Math.max(0,Math.cos(v*Math.PI/2)),.85)+.2*Math.sin(a*4+v*6)*v*(1-v)),Math.sin(a)*q];};add(surf(46,20,(u,v)=>f(u*6.283,v)),M('#ffffff',{map:T(k)}));
const sg1=new THREE.BoxGeometry(.035,.5,.035);for(let i=0;i<r*95;i++){const a=rnd()*6.28,v=Math.sqrt(rnd()),p=f(a,v),e=v>.93;P.push([sg1,shade(c,(rnd()-.4)*.55),MTX(p[0]*(e?1.08:1),Math.max(.04,p[1]),p[2]*(e?1.08:1),e?1.5:(rnd()-.5)*2.2,rnd()*6,(rnd()-.5)*2.4,1,.6+rnd()*.6,1)]);}add(mergeP(P),VCM());},
pitchfork(o){const g=new THREE.Group(),st=M('#8a9098'),w=M(o.c||'#8a6238');DEF.add(g);cyl(V(0,.75,0),V(0,3.3,0),.05,.045,w,g);cyl(V(0,.6,0),V(0,.95,0),.07,.06,st,g);cyl(V(-.27,.62,0),V(.27,.62,0),.035,.035,st,g);for(let i=0;i<4;i++){const X=-.27+i*.18;cyl(V(X,.62,0),V(X,.3,.05),.03,.027,st,g);cyl(V(X,.3,.05),V(X,0,-.02),.027,.008,st,g);}if(o.stuck){g.rotation.set(.12,.4,.28);g.position.y=-.2;}else if(o.lie){g.rotation.set(-Math.PI/2,0,1.2);g.position.y=.07;}else{g.rotation.x=-.24;g.position.z=.4;}},
// 從天花板垂下來的鐵鏈：n 條、y 是最下面的高度、hook 掛鉤
chain(o){const n=o.n||1,y=o.y==null?2.2:o.y,c=o.c||'#7a7674',m=M(c),rs=M('#7a4a30'),lk=new THREE.TorusGeometry(.085,.028,5,8).scale(.72,1.25,1);for(let i=0;i<n;i++){const l=5.95-y-(n>1?rnd()*1.1:0),p=new THREE.Group(),P=[],N=Math.max(2,Math.round(l/.155)),a=rnd()*6;p.position.set((i-(n-1)/2)*.6,5.95,n>1?(rnd()-.5)*.5:0);DEF.add(p);for(let k=0;k<N;k++)P.push([lk,rnd()<.22?'#7a4a30':shade(c,(rnd()-.5)*.2),MTX(0,-k*l/N,0,0,k%2?Math.PI/2:0,0)]);add(mergeP(P),VCM(),p);add(new THREE.BoxGeometry(.22,.1,.22),rs,p,[0,.05,0]);
if(o.hook!==false&&i%2===0){add(new THREE.TorusGeometry(.15,.04,5,12,4.1),m,p,[0,-l-.2,0]).rotation.z=2.3;cyl(V(0,-l+.02,0),V(0,-l-.08,0),.04,.04,m,p);}ANIM.push(t=>{p.rotation.z=Math.sin(t*.9+a)*.035;p.rotation.x=Math.cos(t*.7+a)*.028;});}},
// 馬廄隔間：背貼牆，門朝 +z；n 間，open 第幾間的門開著（從 0 算）
horsestall(o){const n=o.n||2,sw=o.w||2.4,d=o.d||2.4,h=o.h||2.1,c=o.c||'#8a6238',W=n*sw,P=[],pl=(a,b,e,f,g,i,s)=>P.push([bxG(a,b,e,f,g,i),shade(c,s==null?(rnd()-.5)*.2:s)]);
for(let i=0;i<=n;i++){const X=-W/2+i*sw;pl(X-.11,0,d/2-.22,X+.11,h+1.1,d/2,-.28);pl(X-.1,0,-d/2,X+.1,h+.5,-d/2+.2,-.28);for(let k=0;k<5;k++)pl(X-.05,.08+k*h/5,-d/2+.15,X+.05,.08+(k+1)*h/5-.06,d/2-.15);pl(X-.08,h+.04,-d/2,X+.08,h+.16,d/2,-.18);}
pl(-W/2-.1,h+.95,d/2-.2,W/2+.1,h+1.15,d/2,-.2);for(let i=0;i<n;i++){const x0=-W/2+i*sw+.12,l=sw-.24,g=new THREE.Group(),Q=[],dh=h*.72,q=(a,b,e,f,k,m,s)=>Q.push([bxG(a,b,e,f,k,m),shade(c,s)]);g.position.set(x0,0,d/2-.1);if(o.open===i)g.rotation.y=-1.25;DEF.add(g);for(let k=0;k<6;k++)q(k*l/6+.01,.14,-.04,(k+1)*l/6-.02,dh,.02,(rnd()-.5)*.2);[[.14,.3],[dh-.16,dh]].forEach(y=>q(0,y[0],.02,l,y[1],.08,-.3));
Q.push([new THREE.BoxGeometry(Math.hypot(l,dh-.4),.13,.05),shade(c,-.3),MTX(l/2,dh/2+.07,.05,0,0,Math.atan2(dh-.4,l))]);add(mergeP(Q),VCM(),g);const ir=M('#2a2828');add(new THREE.BoxGeometry(.3,.06,.04),ir,g,[l-.12,dh*.68,.1]);[.3,dh-.1].forEach(y=>add(new THREE.BoxGeometry(.4,.05,.03),ir,g,[.2,y-.05,.1]));
for(let k=0;k<26;k++)P.push([new THREE.BoxGeometry(.03,.02,.45),shade('#d0aa54',(rnd()-.5)*.4),MTX(x0+rnd()*l,.03+rnd()*.06,-d/2+.2+rnd()*(d-.5),0,rnd()*6,0)]);}add(mergeP(P),VCM());},
// 雞舍的巢箱：一格一格的木箱，裡面鋪稻草，有幾格有蛋；背貼牆，開口朝 +z
nestbox(o){const n=o.n||4,rw=o.rows||2,u=.85,d=.85,y0=.7,c=o.c||'#a07a4a',W=n*u,H=rw*u,P=[],pl=(a,b,e,f,g,i,s)=>P.push([bxG(a,b,e,f,g,i),shade(c,s==null?(rnd()-.5)*.18:s)]);
[-1,1].forEach(s=>[-1,1].forEach(q=>pl(s*(W/2-.08)-.07,0,q*(d/2-.09)-.07,s*(W/2-.08)+.07,y0,q*(d/2-.09)+.07,-.32)));pl(-W/2,y0,-d/2,W/2,y0+H,-d/2+.05,-.55);for(let i=0;i<=n;i++)pl(-W/2+i*u-.04,y0,-d/2,-W/2+i*u+.04,y0+H,d/2);for(let j=0;j<=rw;j++)pl(-W/2-.04,y0+j*u-.04,-d/2,W/2+.04,y0+j*u+.04,d/2,j===rw?-.2:null);
for(let j=0;j<rw;j++){pl(-W/2,y0+j*u,d/2-.05,W/2,y0+j*u+.2,d/2+.01,-.12);pl(-W/2-.06,y0+j*u-.03,d/2+.16,W/2+.06,y0+j*u+.04,d/2+.23,-.3);for(let i=0;i<n;i++){const X=-W/2+(i+.5)*u,Y=y0+j*u+.06;for(let k=0;k<18;k++)P.push([new THREE.BoxGeometry(.035,.035,.4),shade('#d8b45c',(rnd()-.5)*.4),MTX(X+(rnd()-.5)*.55,Y+.06+rnd()*.14,(rnd()-.5)*.5+.05,(rnd()-.5)*.7,rnd()*6,0)]);const e=rnd()<.6?1+Math.floor(rnd()*3):0;for(let k=0;k<e;k++)P.push([new THREE.SphereGeometry(.09,8,6),k%2?'#d8b090':'#f4ecdc',MTX(X-.14+k*.15,Y+.24,.1+(k%2)*.1,0,0,0,1,1.2,1)]);}}
P.push([bxG(-W/2-.12,-.04,-d/2-.02,W/2+.12,.04,d/2+.2),shade(c,-.36),MTX(0,y0+H+.16,.02,.2,0,0)]);add(mergeP(P),VCM());},
// 地上一大片血泊：r 大小，drag 加上一道拖行的血痕（往 +x）
bloodpool(o){const r=o.r||1.8;gore(r*2.2,r*1.8,o.c);[[r*1.05,r*.5,.5],[-r*.9,r*.75,.4],[r*.5,-r*.95,.36],[-r*1.1,-r*.4,.3]].forEach((q,i)=>gore(q[2]*2,q[2]*1.5,o.c,q[0],q[1],.016+i*.001));if(o.drag){const l=o.drag===true?2.6:o.drag,tx=ragged(l,.9,10,.16,(i,j,e)=>e<0||rnd()<.12+i/(l*10)*.6||(j%3===1&&rnd()<.5)?null:shade(o.c||'#6a0a10',(rnd()-.5)*.2)),m=M('#ffffff',{map:tx});m.alphaTest=.5;add(new THREE.PlaneGeometry(l,.9),m,null,[r*.8+l/2,.013,0]).rotation.x=-Math.PI/2;}},
// 被釘在十字架上、還在呼吸的人：頭垂著，胸口起伏，偶爾抬一下頭；正面朝 +z
crucified(o){const wc=o.c||'#6e4c30',sc=o.sc||'#d8b49c',wd=M('#ffffff',{map:peelTex(wc,shade(wc,-.35))}),sk=M(sc),skd=M(shade(sc,-.2)),hr=M('#2a1e18'),pt=M('#5a5648'),bl=M('#7a0c12'),ir=M('#3a3a3e'),CY=3.62;bx(-.17,0,-.3,.17,4.9,-.04,wd);bx(-1.85,CY-.16,-.28,1.85,CY+.16,-.02,wd);bx(-.3,.86,-.05,.3,.98,.2,wd);for(let i=0;i<5;i++)add(new THREE.IcosahedronGeometry(.2+rnd()*.12,0),M('#5a5650'),null,[Math.cos(i*1.26)*.4,.08,-.15+Math.sin(i*1.26)*.4]);
const b=new THREE.Group();b.position.set(0,0,.16);DEF.add(b);const ch=new THREE.Group();ch.position.set(0,2.75,0);b.add(ch);
add(surf(24,14,(u,v)=>{const a=u*6.283,Y=.62-v*.72,r=interp([[-.1,.24],[.1,.25],[.38,.33],[.56,.31],[.62,.16]],Y);return[Math.sin(a)*r*1.12,Y,Math.cos(a)*r*.72];}),sk,ch);for(let i=0;i<3;i++)[-1,1].forEach(s=>add(new THREE.TorusGeometry(.16,.014,4,8,1.7),skd,ch,[s*.13,.12+i*.1,.16-i*.005]).rotation.z=s>0?-.5:2);
cyl(V(0,2.72,0),V(0,2.38,.02),.27,.25,sk,b);sph(.28,pt,b,[0,2.32,.01],[1,.75,.8]);sph(.05,bl,ch,[.2,.12,.21],[1,1.5,.5]);cyl(V(.2,2.82,.21),V(.18,2.3,.23),.03,.015,bl,b);
[-1,1].forEach(s=>{const A0=V(s*.33,3.27,0),E=V(s*.92,3.34,.03),Wr=V(s*1.5,CY,-.02);sph(.12,sk,b,A0.toArray());cyl(A0,E,.105,.085,sk,b);sph(.085,sk,b,E.toArray());cyl(E,Wr,.08,.06,sk,b);sph(.085,sk,b,[s*1.58,CY+.02,0],[1.2,.9,.6]);for(let k=0;k<4;k++)cyl(V(s*1.62,CY+.06-k*.035,.02),V(s*1.75,CY-.02-k*.04,.09),.018,.014,sk,b);
cyl(V(s*1.54,CY,-.05),V(s*1.54,CY,.16),.025,.025,ir,b);sph(.05,ir,b,[s*1.54,CY,.16],[1,1,.5]);cyl(V(s*1.52,CY-.03,.05),V(s*1.5,CY-.75,-.12),.035,.012,bl,b);
const K=V(s*.2,1.62,.2),A=V(s*.07,1.1,.06),m=L(K,A,.45);cyl(V(s*.14,2.26,0),K,.16,.12,pt,b);sph(.12,pt,b,K.toArray());cyl(K,m,.115,.1,pt,b);cyl(m,A,.08,.06,sk,b);sph(.09,sk,b,[s*.06,1.0,.16],[.75,.6,1.5]).rotation.x=.5;});
cyl(V(0,1.02,.1),V(0,1.04,.34),.028,.028,ir,b);sph(.05,ir,b,[0,1.04,.34]);cyl(V(0,1.0,.22),V(.02,.5,.0),.04,.02,bl,b);
const hd=new THREE.Group();hd.position.set(0,3.36,.06);b.add(hd);cyl(V(0,-.04,0),V(0,.12,.03),.09,.085,sk,hd);sph(.23,sk,hd,[0,.3,.06],[.88,1.08,.95]);sph(.245,hr,hd,[0,.37,-.01],[.95,1,.92]);for(let i=0;i<8;i++){const a=-1.9+i*.54;add(new THREE.ConeGeometry(.065,.42,4),hr,hd,[Math.sin(a)*.2,.22,.02-Math.cos(a)*.13]).rotation.x=Math.PI;}[-1,1].forEach(s=>sph(.028,M('#1a0e0c'),hd,[s*.085,.32,.27],[1.3,.7,.5]));const mo=sph(.035,M('#3a0c10'),hd,[0,.17,.255],[1.2,.8,.5]);
if(o.pool!==false)gore(2,1.5,null,0,.45);const DR=[0,1].map(i=>({m:sph(.035,bl,null,[0,0,0],[1,1.6,1]),o:i*.5}));ANIM.push(t=>{const br=Math.sin(t*1.9),up=Math.pow(Math.max(0,Math.sin(t*.33)),6);ch.scale.set(1+.045*br,1+.02*br,1+.12*br);ch.position.y=2.75+.018*br;hd.position.y=3.36+.02*br;hd.rotation.x=.62-up*.55+.03*br;hd.rotation.z=.2*(1-up)+Math.sin(t*.4)*.04;mo.scale.y=.8+.5*Math.max(0,br)+up*.6;DR.forEach(q=>{const k=(t*.4+q.o)%1,y=.95-k*k*2.2;q.m.visible=y>.03;q.m.position.set(.02,y,.4);});});},
// 用血肉拼接成、正在蠕動的柱子：一塊塊膚色不同的皮肉縫在一起，中間嵌著眼睛、牙齒和手
fleshpillar(o){const h=o.h||4.8,r=o.r||.75,[c,x]=cvs(64,96),C=['#a83c40','#c87a6c','#8a2832','#d8a08c','#963440','#b85a54'],PS=[];for(let i=0;i<34;i++)PS.push([rnd()*64,rnd()*96,C[i%6]]);const id=new Int16Array(64*96);for(let j=0;j<96;j++)for(let i=0;i<64;i++){let b=1e9,k=0;PS.forEach((p,n)=>{const dx=Math.min(Math.abs(i-p[0]),64-Math.abs(i-p[0])),dy=(j-p[1])*.8,q=dx*dx+dy*dy;if(q<b){b=q;k=n;}});id[j*64+i]=k;x.fillStyle=shade(PS[k][2],(rnd()-.5)*.14);x.fillRect(i,j,1,1);}
for(let j=1;j<96;j++)for(let i=1;i<64;i++)if(id[j*64+i]!==id[j*64+i-1]||id[j*64+i]!==id[(j-1)*64+i]){x.fillStyle=(i+j)%4===0?'#e8d8c0':'#3a0810';x.fillRect(i,j,1,1);}
const nu=24,nv=26,rad=(a,y,t)=>{const e=Math.pow(Math.abs(y/h-.5)*2,3);return r*(.8+.75*e)+.13*Math.sin(a*3+y*2.2-t*1.1)+.09*Math.sin(a*2-y*3.4+t*1.7)+.07*Math.sin(y*5-t*2.4);},px=(y,t)=>.16*Math.sin(y*1.1+t*.6)*Math.sin(y/h*Math.PI),pz=(y,t)=>.12*Math.cos(y*1.3+t*.5)*Math.sin(y/h*Math.PI);
const pos=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){pos.push(0,0,0);uv.push(i/nu,j/nv);if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ix);add(geo,M('#ffffff',{map:T(c)})).frustumCulled=false;
const IT=[],at=(a,y,f)=>{const g=new THREE.Group();DEF.add(g);IT.push([g,a,y*h/4.8]);f(g);},wh=M('#e8e0d0'),ik=M('#c8a030'),bk=M('#0a0608'),ld=M('#a04444'),sk=M('#d0a08c'),gm=M('#4a0c16'),th=M('#e8dcb8'),LD=[],HN=[],RT=[];
[[.9,3.5,.19],[2.1,2.5,.15],[.2,1.5,.16],[1.6,4.0,.12],[2.6,1.3,.13]].forEach((q,i)=>at(q[0],q[1],g=>{sph(q[2],wh,g,[0,0,.02]);sph(q[2]*.5,ik,g,[0,0,q[2]*.78],[1,1,.4]);sph(q[2]*.24,bk,g,[0,0,q[2]*.95],[1,1,.4]);LD.push([sph(q[2]*1.14,ld,g),q[2],i*1.9]);}));
[[1.35,2.0],[.45,3.0]].forEach(q=>at(q[0],q[1],g=>{sph(.3,gm,g,[0,0,0],[1,.55,.4]);for(let i=0;i<7;i++)[1,-1].forEach(s=>{const m=add(new THREE.ConeGeometry(.035,.13,4),th,g,[-.22+i*.073,s*(.12-Math.abs(i-3)*.015),.1]);if(s>0)m.rotation.x=Math.PI;});}));
[[1.1,1.0,-.2],[2.2,3.3,.5],[.05,2.3,.2]].forEach(q=>at(q[0],q[1],g=>{const p=new THREE.Group();p.rotation.z=q[2];g.add(p);cyl(V(0,0,-.1),V(0,.06,.5),.1,.075,sk,p);sph(.1,sk,p,[0,.07,.56],[1,.6,1.1]);for(let i=0;i<4;i++)cyl(V(-.07+i*.045,.08,.62),V(-.1+i*.065,.02,.84),.022,.016,sk,p);HN.push(p);}));
for(let i=0;i<9;i++){const a=i/9*6.28+rnd()*.4,l=.7+rnd()*.7;add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0,.35,.7,1].map((k,j)=>V(Math.cos(a+j*.16)*(r+.15+k*l),.18*(1-k)+.04,Math.sin(a+j*.16)*(r+.15+k*l)))),8,.1,5,false),M(C[i%6]));}for(let i=0;i<9;i++)RT.push([sph(.2+rnd()*.14,M(C[(i*2)%6])),rnd()*6.28,.4+rnd()*(h-.8),rnd()*6]);gore(r*5,r*4.4);
let acc=-1;const set=(g,a,y,t,k)=>{const R=rad(a,y,t)-k;g.position.set(px(y,t)+Math.sin(a)*R,y,pz(y,t)+Math.cos(a)*R);},put=t=>{const p=geo.attributes.position.array;let k=0;for(let j=0;j<=nv;j++){const y=h*j/nv,cx=px(y,t),cz=pz(y,t);for(let i=0;i<=nu;i++){const a=i/nu*6.28319,q=rad(a,y,t);p[k++]=cx+Math.sin(a)*q;p[k++]=y;p[k++]=cz+Math.cos(a)*q;}}geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();
IT.forEach(q=>{set(q[0],q[1],q[2],t,.02);q[0].rotation.y=q[1];});RT.forEach(q=>{set(q[0],q[1],q[2],t,.07);q[0].scale.setScalar(1+.22*Math.sin(t*2.6+q[3]));});LD.forEach(q=>q[0].position.z=Math.sin(t*.9+q[2])>.93?q[1]*.12:-q[1]*.3);HN.forEach((p,i)=>{p.rotation.x=Math.sin(t*1.3+i*2)*.3;p.rotation.y=Math.sin(t*.9+i)*.25;});};put(0);ANIM.push(t=>{if(t-acc<.04)return;acc=t;put(t);});}
});
// ===== v2.1 道具 =====
// 零件盒：把很多小方塊、圓柱、球合成一個網格，貨架上幾百件商品也只畫一次
function KIT(){const P=[],o={B(x0,y0,z0,x1,y1,z1,c,rx,ry,rz){P.push([new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),c,MTX((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,rx,ry,rz)]);return o;},
C(x,y,z,r0,r1,h,c,rx,ry,rz){P.push([new THREE.CylinderGeometry(r1,r0,h,8),c,MTX(x,y,z,rx,ry,rz)]);return o;},
S(x,y,z,r,c,sx,sy,sz,rx,ry,rz){P.push([new THREE.SphereGeometry(r,10,7),c,MTX(x,y,z,rx,ry,rz,sx,sy,sz)]);return o;},
L(a,b,r0,r1,c){const d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),q=new THREE.Quaternion().setFromUnitVectors(UP,d.normalize());P.push([new THREE.CylinderGeometry(r1,r0,l,8),c,new THREE.Matrix4().compose(V((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q,V(1,1,1))]);return o;},
end(par,m){return add(mergeP(P),m||VCM(),par);}};return o;}
const TOPTEX=(w,h,f)=>{const[x,t]=canvasTex(w,h);f(x,w,h);return t;},SIGNM=t=>new THREE.MeshBasicMaterial({map:t});
// 一排商品：bottle 瓶裝飲料、can 罐頭和罐裝飲料、bag 袋裝零食、box 盒裝餅乾；同一段擺同一種，標籤朝前
const GOODC=['#d8342e','#2e6ad0','#f0c030','#3a9a4a','#e8782a','#8a4ac0','#28a8b8','#e85a90','#f0ece0'];
function goods(K,x0,x1,y,z,kind){const seg=Math.max(1,Math.round((x1-x0)/.95)),sw=(x1-x0)/seg;for(let s=0;s<seg;s++){const c=GOODC[Math.floor(rnd()*9)],c2=GOODC[Math.floor(rnd()*9)],kk=kind||['bottle','can','bag','box'][Math.floor(rnd()*4)],st=kk==='bottle'?.2:kk==='can'?.21:kk==='bag'?.31:.29;for(let X=x0+s*sw+st/2+.02;X<x0+(s+1)*sw-st*.4;X+=st){
if(kk==='bottle'){K.C(X,y+.17,z,.08,.075,.34,c);K.C(X,y+.4,z,.06,.03,.12,c);K.C(X,y+.47,z,.035,.035,.05,'#f4f4f0');K.C(X,y+.17,z,.086,.084,.12,c2);}else if(kk==='can'){K.C(X,y+.12,z,.085,.085,.24,c);K.C(X,y+.25,z,.07,.07,.02,'#d0d4d8');K.C(X,y+.12,z,.09,.09,.08,c2);}
else if(kk==='bag'){K.B(X-.13,y,z-.06,X+.13,y+.4,z+.06,c,-.1);K.B(X-.09,y+.13,z+.06,X+.09,y+.27,z+.085,c2,-.1);}else{K.B(X-.12,y,z-.08,X+.12,y+.38,z+.08,c);K.B(X-.08,y+.12,z+.08,X+.08,y+.28,z+.095,c2);}}}}
// 一盤燒臘飯：白飯、切片的油雞或燒鴨、青菜
function bbqPlate(K,x,y,z,kind,a){const duck=kind==='duck',c=duck?'#8e3214':'#e0a83a',c2=duck?'#c86a3a':'#f4dca0',co=Math.cos(a||0),si=Math.sin(a||0),P=(u,v)=>[x+u*co+v*si,z-u*si+v*co];K.C(x,y+.025,z,.3,.4,.05,'#f2f2ec');K.C(x,y+.055,z,.33,.33,.012,'#d8dcd8');let p=P(-.12,-.06);K.S(p[0],y+.09,p[1],.22,'#fffdf4',1,.75,.9);for(let i=0;i<5;i++){p=P(-.17+i*.1,.13-Math.abs(i-2)*.02);K.B(p[0]-.045,y+.07,p[1]-.13,p[0]+.045,y+.19,p[1]+.13,c,-.35,a||0,0);p=P(-.17+i*.1,.25);K.B(p[0]-.047,y+.06,p[1]-.03,p[0]+.047,y+.12,p[1]+.03,c2,0,a||0,0);}p=P(.23,-.1);K.S(p[0],y+.09,p[1],.09,'#3e8a34',1.3,.6,1);p=P(.16,-.2);K.S(p[0],y+.09,p[1],.08,'#58a844',1.3,.6,1);}
Object.assign(SELFY,{tubelight:1});
Object.assign(PROP,{
// 小鎮雜貨店。白色貨架：一排排整齊的飲料和零食；double 兩面都有貨（放在走道中間）
storeshelf(o){const w=o.w||3,h=o.h||3,c=o.c||'#eceee8',K=KIT(),dd=o.double,f=.5,b=dd?-.5:-.12,n=Math.max(3,Math.round((h-.2)/.62)),sh=(h-.25)/n,kd=o.goods;K.B(-w/2,0,b,w/2,.2,f,shade(c,-.14));K.B(-w/2,.2,-.05,w/2,h,.02,c);[-1,1].forEach(s=>K.B(s*w/2-.05,0,b,s*w/2+.05,h,f*.5,c));K.B(-w/2-.05,h,-.12,w/2+.05,h+.07,.14,c);
for(let i=0;i<n;i++){const y=.2+i*sh;[1].concat(dd?[-1]:[]).forEach(s=>{K.B(-w/2,y,s>0?0:-f+.02,w/2,y+.05,s>0?f-.02:0,c);K.B(-w/2,y-.02,s*(f-.01)-.015,w/2,y+.09,s*(f-.01)+.015,i%2?'#f0c84a':'#d8403a');if(o.empty===i)return;goods(K,-w/2+.07,w/2-.07,y+.06,s*.34,kd);if(kd!=='bag')goods(K,-w/2+.07,w/2-.07,y+.06,s*.14,kd||'box');});}K.end();},
// 落地冰櫃：n 扇玻璃門，裡面亮著白光、一排排飲料；open 第幾扇門半開（冷氣往外流，門會慢慢晃）
coolers(o){const n=o.n||3,dw=1.15,w=n*dw,h=4,d=1.05,c=o.c||'#d4d8d8',on=o.lit!==false,K=KIT(),bd=M(c),dk=M('#24282c');bx(-w/2-.1,0,-d/2,w/2+.1,.3,d/2,dk);bx(-w/2-.1,.3,-d/2,w/2+.1,h,-d/2+.08,bd);[-1,1].forEach(s=>bx(s*(w/2+.05)-.05,.3,-d/2,s*(w/2+.05)+.05,h,d/2,bd));bx(-w/2-.1,h-.6,-d/2,w/2+.1,h,d/2,bd);
const sg=TOPTEX(n*48,24,(x,W,H)=>{x.fillStyle=on?'#1e58b0':'#1a2430';x.fillRect(0,0,W,H);x.fillStyle=on?'#ffffff':'#5a6a7a';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt||'COLD DRINKS',W/2,13,W-8);});add(new THREE.PlaneGeometry(w,.46),SIGNM(smooth(sg)),null,[0,h-.3,d/2+.01]);
const im=on?M('#e8f6ff',{e:'#b8dcf0'}):M('#2a3238');if(on)GLOW.push(im);bx(-w/2,.32,-d/2+.08,w/2,h-.62,-d/2+.1,im);const R=5,sh=(h-1)/R;for(let r=0;r<R;r++){const y=.34+r*sh;K.B(-w/2,y-.03,-d/2+.1,w/2,y,d/2-.16,'#c8d0d4');for(let i=0;i<n;i++)goods(K,-w/2+i*dw+.08,-w/2+(i+1)*dw-.08,y,d/2-.32,r%2?'can':'bottle');}for(let i=1;i<n;i++)K.B(-w/2+i*dw-.04,.3,d/2-.14,-w/2+i*dw+.04,h-.6,d/2-.02,c);const gm=VCM();if(on)gm.emissive=new THREE.Color('#2c343a');K.end(null,gm);
const fr=M('#5a6268'),gl=new THREE.MeshBasicMaterial({color:'#cfeaff',transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),sh2=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}),dh=h-.94;
for(let i=0;i<n;i++){const g=new THREE.Group();g.position.set(-w/2+i*dw+.03,.33,d/2);DEF.add(g);const a=dw-.06;[[0,0,a,.07],[0,dh-.07,a,dh],[0,0,.07,dh],[a-.07,0,a,dh]].forEach(q=>add(bxG(q[0],q[1],-.03,q[2],q[3],.04),fr,g));add(new THREE.PlaneGeometry(a-.1,dh-.1),gl,g,[a/2,dh/2,0]);const s=add(new THREE.PlaneGeometry(.09,dh*.8),sh2,g,[a*.35,dh*.5,.01]);s.rotation.z=-.2;add(bxG(a-.15,dh*.36,.04,a-.07,dh*.62,.12),M('#e8ecee'),g);if(o.open===i)ANIM.push(t=>{g.rotation.y=-.78-.1*Math.sin(t*.8)-.03*Math.sin(t*2.1);});}
if(on){const pl=new THREE.PointLight('#cfe8ff',.95,6,1.5);pl.position.set(0,2,d/2+.9);DEF.add(pl);ANIM.push(t=>{pl.intensity=.95*(Math.sin(t*31)*Math.sin(t*1.9)>.86?.7:1);});}
if(o.open!=null){const X=-w/2+(o.open+.5)*dw,PF=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:'#d8ecff',transparent:true,opacity:0,depthWrite:false}));DEF.add(s);PF.push([s,i/9,(rnd()-.5)*.7]);}ANIM.push(t=>PF.forEach(q=>{const u=(t*.16+q[1])%1;q[0].position.set(X+q[2]*(1+u),1.3*(1-u)+.2,d/2+.05+u*1.3);q[0].scale.setScalar(.6+u*.9);q[0].material.opacity=.3*Math.sin(u*Math.PI);}));}},
// 收銀櫃台：木櫃台、收銀機（綠色數字）、口香糖架、糖果罐、報紙；客人站在 +z 那一面
checkout(o){const w=o.w||3.2,d=1.05,h=1.6,c=o.c||'#8a6440',K=KIT();K.B(-w/2,.12,-d/2,w/2,h-.1,d/2,c).B(-w/2+.05,0,-d/2+.05,w/2-.05,.12,d/2-.08,'#1e1814').B(-w/2-.06,h-.1,-d/2-.05,w/2+.06,h,d/2+.1,'#d8d0b8').B(-w/2,h-.18,d/2,w/2,h-.1,d/2+.11,'#a8342c');for(let X=-w/2+.08;X<w/2-.5;X+=.78)K.B(X,.25,d/2,X+.68,h-.3,d/2+.035,shade(c,.14));
const rx=o.rx==null?-.55:o.rx;K.B(rx-.5,h,-.42,rx+.5,h+.26,.34,'#b8b0a0').B(rx-.46,h+.03,.34,rx+.46,h+.2,.37,'#8a8478').B(rx-.46,h+.26,-.4,rx+.46,h+.52,.05,'#c8c0b0').B(rx-.3,h+.5,-.3,rx+.3,h+.92,-.02,'#4a4844');for(let j=0;j<3;j++)for(let i=0;i<5;i++)K.B(rx-.36+i*.15,h+.28+j*.07,.28-j*.11,rx-.26+i*.15,h+.32+j*.07,.35-j*.11,i===4?'#d8403a':'#f4f0e4');
const gx=w/2-.5;K.B(gx-.38,h,-.1,gx+.38,h+.06,.45,'#e8e4da');for(let r=0;r<3;r++){K.B(gx-.38,h+.06+r*.2,.2-r*.17,gx+.38,h+.12+r*.2,.45-r*.17,'#e8e4da');for(let i=0;i<5;i++)K.B(gx-.34+i*.145,h+.12+r*.2,.28-r*.17,gx-.23+i*.145,h+.27+r*.2,.38-r*.17,GOODC[(i*2+r)%9]);}K.C(-w/2+.3,h+.2,.2,.17,.17,.4,'#d8584a').C(-w/2+.3,h+.44,.2,.12,.12,.08,'#d8a830').B(rx+.6,h,0,rx+.98,h+.1,.45,'#d8d4c4').B(rx+.62,h+.1,.05,rx+.96,h+.11,.2,'#3a3a3a');K.end();
const ds=TOPTEX(28,12,(x,W,H)=>{x.fillStyle='#06140a';x.fillRect(0,0,W,H);x.fillStyle='#5aff7a';x.font='bold 10px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt||'6.66',W/2,7);});add(new THREE.PlaneGeometry(.54,.26),SIGNM(ds),null,[rx,h+.73,-.01]);},
// 地下避難所。牆面的金屬水管：沿 x 軸，背貼牆（z=0 是牆面）；紅色閥門、壓力錶，接頭一直滴水
waterpipes(o){const w=o.w||5,y=o.h||4.7,K=KIT(),A=o.c||'#8e9698',R='#8a5a3a',G='#5c7068';[[y,A,.14],[y-.42,R,.11],[y-.78,G,.12]].forEach(q=>{K.C(0,q[0],.22,q[2],q[2],w,q[1],0,0,Math.PI/2);for(let i=0;i<5;i++)K.C(-w/2+.15+i*(w-.3)/4,q[0],.22,q[2]+.05,q[2]+.05,.14,shade(q[1],-.2),0,0,Math.PI/2);});
[[-w*.32,y,A,.14],[w*.1,y-.42,R,.11],[w*.36,y-.78,G,.12]].forEach(q=>{K.C(q[0],q[1]/2,.24,q[3],q[3],q[1],q[2]);K.S(q[0],q[1],.24,q[3]+.06,shade(q[2],-.2));[.12,q[1]*.42,q[1]*.78].forEach(Y=>K.C(q[0],Y,.24,q[3]+.05,q[3]+.05,.14,shade(q[2],-.2)));});[-.46,-.02,.46].forEach(X=>K.B(X*w-.05,y-1,.02,X*w+.05,y+.24,.1,'#4a4640'));K.C(w*.1,2.1,.42,.05,.05,.3,'#3a3430',Math.PI/2);K.C(-w*.32,2.6,.44,.2,.2,.1,'#d8d4c4',Math.PI/2).B(-w*.32-.015,2.6,.49,-w*.32+.015,2.75,.51,'#c83020').B(-w*.32-.12,2.585,.49,-w*.32,2.615,.505,'#c83020');K.end();
const wh=new THREE.Group();wh.position.set(w*.1,2.1,.58);DEF.add(wh);const rd=M('#c8302a');add(new THREE.TorusGeometry(.26,.05,6,14),rd,wh);[0,1].forEach(i=>{const m=add(new THREE.BoxGeometry(.5,.06,.05),rd,wh);m.rotation.z=i*Math.PI/2;});
const wm=new THREE.MeshBasicMaterial({color:'#b8dcea',transparent:true,opacity:.85}),dx=w*.22,D=[0,.5].map(k=>[add(new THREE.SphereGeometry(.055,6,5),wm,null,[dx,0,.3],[1,1.6,1]),k]);add(new THREE.CircleGeometry(.55,16),new THREE.MeshBasicMaterial({color:'#1c2c30',transparent:true,opacity:.6,depthWrite:false}),null,[dx,.015,.62],[1.3,1,1]).rotation.x=-Math.PI/2;const rp=add(new THREE.RingGeometry(.8,1,16),new THREE.MeshBasicMaterial({color:'#c8e4ee',transparent:true,opacity:0,depthWrite:false}),null,[dx,.022,.5]);rp.rotation.x=-Math.PI/2;
ANIM.push(t=>{D.forEach(q=>{const u=(t*.75+q[1])%1;q[0].position.y=Math.max(.02,(y-1)*(1-u*u));});const u=(t*1.5)%1;rp.scale.setScalar(.06+u*.4);rp.material.opacity=.7*(1-u);});},
// 抽水機：綠色馬達、鑄鐵泵體、出水管和水管，運轉時整台在抖
waterpump(o){const c=o.c||'#2f7a5a',on=o.on!==false,K=KIT(),g=new THREE.Group();DEF.add(g);K.B(-.95,.1,-.42,.95,.22,.42,'#3a3634');[-.75,.75].forEach(X=>K.B(X-.12,0,-.45,X+.12,.1,.45,'#2a2624'));K.C(-.35,.72,0,.4,.4,.95,c,0,0,Math.PI/2);for(let i=0;i<6;i++)K.C(-.7+i*.14,.72,0,.45,.45,.04,shade(c,-.22),0,0,Math.PI/2);K.C(-.88,.72,0,.34,.34,.14,'#2a2a2a',0,0,Math.PI/2).B(-.55,1.08,-.16,-.1,1.34,.16,shade(c,.14)).C(.3,.72,0,.12,.12,.4,'#9a9a98',0,0,Math.PI/2).C(.62,.72,0,.48,.48,.32,'#7a4630',0,0,Math.PI/2).C(.8,.72,0,.2,.2,.2,'#5a3222',0,0,Math.PI/2).C(.62,1.4,0,.13,.13,.6,'#7a4630').C(.62,1.2,0,.22,.22,.08,'#5a3222').C(.62,1.7,0,.2,.2,.1,'#5a3222');K.end(g);
const C=new THREE.CatmullRomCurve3([V(.62,1.72,0),V(.66,2.15,.05),V(1.1,2.2,.25),V(1.45,1.2,.4),V(1.4,.12,.6),V(.9,.1,1.1),V(.1,.1,1.05)]);add(new THREE.TubeGeometry(C,26,.09,6),M(o.hc||'#2c3a5a'));const lm=glowM(on?'#5aff6a':'#3a3a3a');add(new THREE.BoxGeometry(.1,.1,.04),lm,g,[-.3,1.24,.18]);if(on)ANIM.push(t=>{g.position.set(Math.sin(t*47)*.014,Math.abs(Math.sin(t*39))*.018,Math.cos(t*43)*.01);});},
// 破爛的床：生鏽的鐵床架、塌掉一角的床墊、露出來的彈簧和棉絮、皺成一團的毛毯；床頭朝 -z
brokenbed(o){const ir=o.c||'#6a5240',K=KIT(),g=new THREE.Group();g.rotation.z=-.05;DEF.add(g);const bar=(a,b,r)=>K.L(a,b,r||.055,r||.055,ir);[[-1,2],[1,1.75]].forEach(q=>bar([q[0],0,-1.75],[q[0],q[1],-1.75]));bar([-1,2,-1.75],[1,1.75,-1.75]);bar([-1,1.1,-1.75],[1,1.1,-1.75]);[-.6,-.2,.25].forEach(X=>bar([X,1.1,-1.75],[X,1.85,-1.75],.035));bar([.6,1.1,-1.75],[.85,1.5,-1.5],.035);[[-1,1.3],[1,1]].forEach(q=>bar([q[0],0,1.75],[q[0],q[1],1.75]));bar([-1,1.25,1.75],[1,.95,1.75]);[-1,1].forEach(X=>bar([X,.55,-1.75],[X,X>0?.4:.55,1.75]));for(let i=0;i<6;i++)bar([-1,.55,-1.4+i*.55],[1,.55-i*.03,-1.4+i*.55],.025);K.end(g);
const tx=TOPTEX(40,68,(x,W,H)=>{x.fillStyle='#b8ac8c';x.fillRect(0,0,W,H);x.fillStyle='#8a94a0';for(let i=2;i<W;i+=6)x.fillRect(i,0,2,H);for(let i=0;i<9;i++){x.fillStyle=['rgba(94,60,24,.45)','rgba(60,44,24,.4)','rgba(120,84,30,.4)'][i%3];x.beginPath();x.ellipse(rnd()*W,rnd()*H,4+rnd()*9,3+rnd()*8,rnd()*3,0,7);x.fill();}x.fillStyle='#2a2018';x.beginPath();x.ellipse(27,42,7,5,.5,0,7);x.fill();x.fillStyle='#ece4cc';for(let i=0;i<24;i++)x.fillRect(27+Math.cos(i)*7+rnd()*2,42+Math.sin(i)*5+rnd()*2,2,2);});
const G=new THREE.BoxGeometry(1.9,.34,3.4,6,1,10),ps=G.attributes.position;for(let i=0;i<ps.count;i++){const X=ps.getX(i),Z=ps.getZ(i);ps.setY(i,ps.getY(i)-.2*Math.exp(-(X*X+Z*Z)*1.1)-(X>.4&&Z>.8?(X-.4)*(Z-.8)*.22:0));}G.computeVertexNormals();const sd=M('#8e846a');add(G,[sd,sd,M('#ffffff',{map:tx}),sd,sd,sd],g,[0,.78,0]);
const mt=M('#a8a8a0');[[.35,.45],[.55,.3],[.25,.22]].forEach((q,i)=>{const C=[];for(let k=0;k<=20;k++)C.push(V(q[0]+Math.cos(k*1.25)*.07+k*.004*(i-1),.86+k*.021,q[1]+Math.sin(k*1.25)*.07));add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(C),40,.016,4),mt,g);});const B=KIT(),bc=o.bc||'#5a6248';for(let i=0;i<9;i++)B.S(-.45+(i%3)*.42,.95+(i%2)*.08,.95+Math.floor(i/3)*.28,.27,shade(bc,(i%4)*.06-.1),1.1,.45,.8,0,i);B.B(-1.04,.35,1.0,-.94,1,1.6,bc,0,0,.06).S(-.2,1.02,-1.3,.34,'#c8bea0',1.5,.5,.85,0,.2);B.end(g);},
// 釣魚用小冰箱（保冷箱）：紅色箱子、白色蓋子、提把；open 打開，冰塊裡有魚；rod 旁邊靠著釣竿
icechest(o){const c=o.c||'#c8342c',K=KIT(),W=.62,D=.4,H=.68;K.B(-W,0,-D,W,.08,D,'#e8e8e0').B(-W,.08,-D,W,H,-D+.07,c).B(-W,.08,D-.07,W,H,D,c).B(-W,.08,-D,-W+.07,H,D,c).B(W-.07,.08,-D,W,H,D,c).B(-.3,.26,D,.3,.48,D+.015,'#f4f4ee').B(-.2,.33,D+.015,.12,.41,D+.03,'#2a5a8a').B(.12,.3,D+.015,.2,.44,D+.03,'#2a5a8a');[-1,1].forEach(s=>K.B(s*(W+.03)-.04,.4,-.14,s*(W+.03)+.04,.48,.14,'#e8e8e0').B(s*W-.03,H-.08,-D-.02,s*W+.03,H,D+.02,'#f0f0ea').B(-W-.02,H-.08,s*D-.03,W+.02,H,s*D+.03,'#f0f0ea'));
if(o.open){K.B(-W+.07,.08,-D+.07,W-.07,H-.2,D-.07,'#b8dcf0');for(let i=0;i<22;i++){const a=rnd()*3,X=-.46+rnd()*.92,Z=-.25+rnd()*.5;K.B(X-.07,H-.22,Z-.07,X+.07,H-.08,Z+.07,i%2?'#e4f4ff':'#b0d8ee',a,a,0);}K.S(-.05,H-.03,.03,.16,'#7a98a6',2.1,.6,.7,0,.2).B(-.5,H-.08,-.02,-.36,H+.08,.02,'#5a7886',0,.2,0).S(.2,H,.08,.03,'#101010').B(-W-.02,H,-D-.1,W+.02,H+.82,-D,'#f0f0ea',-.18);}else K.B(-W,H-.1,-D,W,H,D,'#e8e8e0').B(-W-.03,H,-D-.03,W+.03,H+.13,D+.03,'#f4f4ee').B(-.36,H+.13,-.04,.36,H+.18,.04,'#8a8e90');
if(o.rod!==false)K.L([-.95,.02,.5],[-.95,.55,.2],.045,.04,'#3a2a20').L([-.95,.55,.2],[-.95,3.5,-.75],.028,.012,'#c8a050').C(-.95,.62,.34,.11,.11,.1,'#2a2a2e',0,0,Math.PI/2);K.end();},
// 一整箱物資：掀開的紙箱；kind 是 water（瓶裝礦泉水）或 chips（袋裝洋芋片）
supplybox(o){const chips=o.kind==='chips',c=o.c||'#b88a54',W=.78,D=.58,H=.8,K=KIT(),k=shade(c,-.14);K.B(-W,0,-D,W,.06,D,k).B(-W,0,-D,W,H,-D+.05,c).B(-W,0,D-.05,W,H,D,c).B(-W,0,-D,-W+.05,H,D,k).B(W-.05,0,-D,W,H,D,k);K.B(-W,H-.02,-D-.42,W,H+.03,-D,k,.5).B(-W,H-.2,D,W,H-.16,D+.4,shade(c,.1),.8).B(-W-.36,H-.14,-D,-W,H-.1,D,c,0,0,.6).B(W,H-.14,-D,W+.36,H-.1,D,c,0,0,-.6);
if(chips){const C=['#e8b820','#d83a2a','#e8b820','#3a9a3a'];for(let j=0;j<3;j++)for(let i=0;i<4;i++){const X=-.54+i*.36,Z=-.36+j*.34,q=C[(i+j)%4],y=.4+rnd()*.06;const u=(rnd()-.5)*.3,v=(rnd()-.5)*.14;K.B(X-.16,y,Z-.08,X+.16,y+.5,Z+.08,q,-.12,u,v).B(X-.17,y+.5,Z-.05,X+.17,y+.57,Z+.01,shade(q,.35),-.12,u,v).B(X-.1,y+.2,Z+.08,X+.1,y+.4,Z+.11,'#fff0c0',-.12,u,v);}}K.end();
if(!chips){const B=KIT();for(let j=0;j<4;j++)for(let i=0;i<5;i++){const X=-.6+i*.3,Z=-.4+j*.265;B.C(X,.5,Z,.115,.115,.8,'#9cd4ea').C(X,.6,Z,.12,.12,.2,'#2e78c8').C(X,.94,Z,.1,.05,.1,'#c0e8f6').C(X,1.02,Z,.06,.06,.08,'#f4f8fa');}const m=VCM();m.emissive=new THREE.Color('#12242c');B.end(null,m);}
const lb=TOPTEX(44,20,(x,w,h)=>{x.fillStyle=shade(c,.05);x.fillRect(0,0,w,h);x.fillStyle=chips?'#b82a1e':'#1e5a9a';x.font='bold 12px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.txt||(chips?'CHIPS':'WATER'),w/2,h/2+1,w-4);});plane(1.2,.5,M('#ffffff',{map:lb}),[0,.32,D+.008]);},
// 骯髒的地毯：邊緣破爛、褪色的花紋、一塊塊污漬；棋子可以站在上面
dirtyrug(o){const w=o.w||4,d=o.d||3,c=o.c||'#6a3e36',S=[];for(let i=0;i<9;i++)S.push([rnd()*w,rnd()*d,.25+rnd()*.5]);const tx=ragged(w,d,14,.2,(i,j,e)=>{if(e<0)return null;const X=i/14,Y=j/14;let col=e<.1?shade(c,-.4):e>.3&&e<.42?'#a88a5a':(Math.floor(X*2.5)+Math.floor(Y*2.5))%2?c:shade(c,-.14);if(e>.6&&Math.abs((X*1.6)%1.6-.8)+Math.abs((Y*1.6)%1.6-.8)<.3)col='#947a54';let s=0;S.forEach(q=>s=Math.max(s,q[2]-Math.hypot(X-q[0],Y-q[1])+Math.sin(X*9+Y*5)*.05));if(s>0)col=s<.06?'#1e1610':shade(col,-.45);return shade(col,(rnd()-.5)*.14-.08);}),m=M('#ffffff',{map:tx});m.alphaTest=.5;plane(w,d,m,[0,.018,0],0,-Math.PI/2);},
// 在地上跑來跑去的老鼠：n 隻，在 w×d 的範圍裡衝刺、停下來聞一聞、再衝
ratrun(o){const n=o.n||1,w=o.w||5,d=o.d||4,C=['#6e6058','#544a46','#8a7a6c'];for(let i=0;i<n;i++){const g=new THREE.Group(),K=KIT(),c=C[i%3],pk='#d89a9a';DEF.add(g);K.S(0,.17,-.05,.18,c,.8,.8,1.5).S(0,.17,.24,.13,c,.8,.8,1.1).S(0,.15,.4,.07,shade(c,.12),.8,.7,1.2).S(0,.15,.48,.03,pk);[-1,1].forEach(s=>{K.S(s*.09,.29,.2,.065,pk,1,1,.4).S(s*.07,.2,.34,.025,'#080808');[-.18,.14].forEach(Z=>K.B(s*.11-.025,0,Z-.04,s*.11+.025,.1,Z+.05,pk));});K.end(g);const tl=new THREE.Group();tl.position.set(0,.14,-.3);g.add(tl);cyl(V(0,0,0),V(.05,-.05,-.28),.03,.022,M(pk),tl);cyl(V(.05,-.05,-.28),V(-.02,-.08,-.55),.022,.01,M(pk),tl);g.scale.setScalar(o.rs||.68);
const R=()=>[(Math.random()-.5)*w,(Math.random()-.5)*d];let p=[(rnd()-.5)*w,(rnd()-.5)*d],q=R(),wait=rnd()*1.5,a=rnd()*6,last=-1,sp=3+rnd()*1.6;ANIM.push(t=>{const dt=last<0?0:Math.min(.05,t-last);last=t;if(wait>0){wait-=dt;g.position.set(p[0],0,p[1]);g.rotation.set(-.08-.06*Math.sin(t*14),a,0);tl.rotation.y=Math.sin(t*2)*.3;return;}const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz);if(l<.2){q=R();wait=Math.random()<.65?.3+Math.random()*1.6:0;return;}let da=Math.atan2(dx,dz)-a;da=Math.atan2(Math.sin(da),Math.cos(da));a+=da*Math.min(1,dt*11);const v=sp*dt*Math.max(.1,Math.cos(da));p[0]+=Math.sin(a)*v;p[1]+=Math.cos(a)*v;p[0]=Math.max(-w/2,Math.min(w/2,p[0]));p[1]=Math.max(-d/2,Math.min(d/2,p[1]));g.position.set(p[0],Math.abs(Math.sin(t*26+i))*.05,p[1]);g.rotation.set(0,a,0);tl.rotation.y=Math.sin(t*19)*.45;});}},
// 貼牆的鐵梯，通往天花板的圓形艙口；背貼牆（z=0 是牆面）
hatchladder(o){const K=KIT(),c=o.c||'#8a8478';[-.4,.4].forEach(X=>K.B(X-.05,0,.2,X+.05,5.7,.3,c));for(let y=.35;y<5.6;y+=.42)K.C(0,y,.25,.04,.04,.8,shade(c,.12),0,0,Math.PI/2);[1.2,3.4,5.3].forEach(y=>[-.4,.4].forEach(X=>K.B(X-.05,y,0,X+.05,y+.1,.25,shade(c,-.3))));K.C(0,5.86,.62,.78,.78,.2,'#5c5a50').C(0,5.74,.62,.64,.64,.1,'#3a382f');K.end();const r=add(new THREE.TorusGeometry(.32,.05,6,14),M('#c83a2a'),null,[0,5.62,.62]);r.rotation.x=Math.PI/2;},
// 包廂房。直接放在地上的床墊：一塊塊顏色不同的污漬、縫線和鈕扣；頭朝 -z
mattress(o){const w=o.w||2.3,d=o.d||3.7,c=o.c||'#c8b698',tx=TOPTEX(Math.round(w*18),Math.round(d*18),(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle=shade(c,-.14);for(let i=4;i<W;i+=7)x.fillRect(i,0,1,H);const C=['112,70,24','74,48,30','140,104,40','92,34,28','60,52,40'];for(let i=0;i<26;i++){const X=rnd()*W,Y=rnd()*H,r=3+rnd()*8,k=C[i%5];x.fillStyle=`rgba(${k},.28)`;x.beginPath();x.ellipse(X,Y,r*1.2,r,rnd()*3,0,7);x.fill();x.strokeStyle=`rgba(${k},.6)`;x.lineWidth=1;x.stroke();}x.fillStyle=shade(c,-.45);for(let j=7;j<H;j+=13)for(let i=7;i<W;i+=12)x.fillRect(i,j,1,1);x.strokeStyle=shade(c,-.4);x.strokeRect(.5,.5,W-1,H-1);}),s=M(shade(c,-.24));add(new THREE.BoxGeometry(w,.4,d),[s,s,M('#ffffff',{map:tx}),s,s,s],null,[0,.2,0]);const K=KIT();[.04,.34].forEach(y=>[-1,1].forEach(q=>K.B(-w/2-.02,y,q*d/2-.02,w/2+.02,y+.05,q*d/2+.02,shade(c,-.42)).B(q*w/2-.02,y,-d/2,q*w/2+.02,y+.05,d/2,shade(c,-.42))));K.S(-.1,.48,-d/2+.5,.4,'#b0a68e',1.6,.32,.85,0,.1);K.end();},
// 藥物過量、意識不清的成年女子：寬鬆的帽T和牛仔褲，仰躺、眼神渙散，胸口微弱起伏，手指偶爾抽動；衣服破損髒污、少一隻鞋、手腕瘀青，身上蓋著一件別人的大衣；頭朝 -z；coat:false 拿掉大衣、cc 大衣色
overdosed(o){const g=new THREE.Group();DEF.add(g);const sk='#d8c0b4',sd='#b89c92',tp=o.c||'#5c6474',td=shade(tp,-.18),jn=o.jc||'#33405c',hr=o.hc||'#33241e',sh='#3a4058',K=KIT();
K.S(0,.24,.42,.3,jn,1.05,.72,.95);K.L([-.17,.24,.5],[-.3,.22,1.15],.17,.135,jn).S(-.3,.22,1.15,.14,jn).L([-.3,.22,1.15],[-.26,.16,1.8],.13,.1,jn).S(-.26,.16,1.95,.12,sh,.85,.8,1.5).L([.17,.24,.5],[.42,.66,1.0],.17,.14,jn).S(.42,.66,1.0,.145,jn).L([.42,.66,1.0],[.56,.14,1.42],.13,.1,jn).S(.6,.1,1.55,.125,'#6c6470',.8,.75,1.5).S(.6,.1,1.72,.07,sk,1,.8,.7);
const dk='#2a201c',bz='#4a2458',sy=.1-(o.y||0);K.S(-1,sy,2.45,.15,sh,1.7,.75,.85,.5).S(-1.14,sy+.08,2.38,.095,dk,1.1,.5,.9).B(-1.27,sy-.1,2.3,-.73,sy-.03,2.58,'#f0ece0',0,.4).L([-1.05,sy+.04,2.56],[-1.31,sy-.07,2.74],.016,.016,'#f0ece0');
K.S(.43,.755,1.02,.085,sk,1.1,.5,1).L([.33,.77,1.0],[.53,.765,1.04],.014,.014,'#a8b0c0').S(-.29,.335,1.13,.075,sd,1.1,.4,1.1).S(-.27,.29,1.45,.07,dk,.9,.5,1.5).S(.52,.42,1.24,.06,dk,1,1.2,.7);
K.S(0,.3,-.86,.11,sk,.9,.8,1).S(.05,.36,-1.16,.235,sk,.9,.84,1.04).S(.05,.3,-1.22,.27,hr,1,.8,1.05);for(let i=0;i<13;i++){const a=-2.9+i*.46,l=.34+(i%3)*.13;K.L([.05+Math.cos(a)*.18,.26,-1.24+Math.sin(a)*.18],[.05+Math.cos(a)*(.2+l),.06,-1.28+Math.sin(a)*(.2+l)*.8],.075,.03,i%2?hr:shade(hr,.1));}K.L([-.02,.5,-1.36],[-.12,.53,-1.14],.05,.03,hr);
[-1,1].forEach(s=>K.S(.05+s*.085,.535,-1.14,.052,'#8a6a72',1.1,.4,.8).S(.05+s*.085,.553,-1.135,.026,'#2a2226',1.3,.4,.6));K.S(.05,.565,-1.06,.03,sk,.8,.8,1.3).S(.05,.535,-.985,.042,'#9a7a82',1.3,.4,.6).S(.05,.54,-.985,.02,'#3a2024',1.4,.6,.7);
K.L([-.36,.3,-.62],[-.82,.16,-.3],.13,.1,tp).S(-.82,.16,-.3,.1,tp).L([-.82,.16,-.3],[-.52,.16,.18],.1,.085,td).S(-.5,.15,.26,.075,sk,.9,.6,1.2).S(-.72,.23,-.44,.06,sk,1.2,.5,1);K.end(g);
if(o.coat!==false){const cc=o.cc||'#54463a',cd=shade(cc,-.5),cap=(x,z,a,b,r)=>{const X=b[0]-a[0],Z=b[2]-a[2],k=Math.max(0,Math.min(1,((x-a[0])*X+(z-a[2])*Z)/(X*X+Z*Z))),q=Math.hypot(x-a[0]-X*k,z-a[2]-Z*k);return a[1]+(b[1]-a[1])*k+r*Math.sqrt(Math.max(0,1-q*q/(r*r*1.9)))-(q>r*1.37?9:0);},
H=(x,z)=>Math.max(.05,cap(x,z,[0,.3,-.4],[0,.26,.5],.34),cap(x,z,[-.17,.24,.5],[-.3,.22,1.15],.2),cap(x,z,[.17,.26,.5],[.42,.68,1.0],.2),cap(x,z,[-.82,.16,-.3],[-.5,.15,.26],.13))+.035+.022*Math.sin(x*11+z*4)+.012*Math.sin(z*17-x*5),
G=new THREE.PlaneGeometry(1.75,1.2,30,22),P=G.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i),v=-P.getY(i),x=u*.97+v*.14-.12,z=v*.99-u*.1+.22+.05*Math.sin(u*6);P.setXYZ(i,x,H(x,z),z);}G.computeVertexNormals();
const cm=M(cc);cm.side=THREE.DoubleSide;const cl=new THREE.Group();g.add(cl);cl.add(new THREE.Mesh(G,cm));const Q=KIT(),ln=(a,b,r,c,n=6)=>{for(let i=0;i<n;i++){const f=k=>{const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;return[x,H(x,z)+.012,z];};Q.L(f(i),f(i+1),r,r,c);}};
ln([-.05,-.3],[.08,.78],.016,cd,10);ln([-.42,-.28],[-.06,.08],.04,cd);ln([.34,-.36],[.02,.08],.04,cd);[.2,.42,.64].forEach(z=>Q.S(.12,H(.12,z)+.02,z,.034,'#c8b080',1,.6,1));ln([-.5,.42],[-.28,.4],.026,cd,3);Q.S(-.2,H(-.2,.3),.3,.09,shade(cc,-.48),1.2,.25,1);
Q.L([.5,.2,-.02],[.86,.14,.2],.14,.125,cc).L([.86,.14,.2],[1.12,.1,.52],.125,.12,shade(cc,-.1)).L([1.1,.1,.5],[1.15,.1,.56],.135,.135,cd);Q.end(cl);ANIM.push(t=>{cl.position.y=.014*Math.sin(t*1.15);});}
const b=new THREE.Group();g.add(b);KIT().S(0,.3,-.36,.4,tp,1.04,.66,1.15).S(0,.28,.12,.36,tp,1,.66,1).B(-.2,.5,-.02,.2,.56,.26,td).L([-.09,.52,-.68],[-.11,.57,-.42],.016,.016,'#e8e4da').L([.09,.52,-.68],[.12,.57,-.36],.016,.016,'#e8e4da').S(0,.3,-.74,.3,td,1.05,.55,.5).end(b);
const ar=new THREE.Group();ar.position.set(.38,.3,-.6);g.add(ar);KIT().S(0,0,0,.14,tp).L([0,0,0],[.5,-.06,-.1],.13,.105,tp).S(.5,-.06,-.1,.105,tp).L([.5,-.06,-.1],[.74,-.1,.02],.1,.085,td).L([.74,-.1,.02],[1.02,-.24,.16],.06,.05,sk).S(.5,.03,-.06,.07,sk,1.2,.5,.8).S(.3,.07,-.02,.07,dk,1.3,.4,.9).L([.9,-.175,.1],[.965,-.21,.13],.066,.063,bz).S(.84,-.1,.08,.035,'#7a4a6a').end(ar);const hd=new THREE.Group();hd.position.set(1.04,-.26,.17);ar.add(hd);const HK=KIT().S(.05,0,.02,.075,sk,1.2,.6,1);for(let i=0;i<4;i++)HK.L([.1,.01,-.04+i*.04],[.2,.03,-.05+i*.055],.018,.014,sk);HK.end(hd);
let tw=0;ANIM.push(t=>{b.scale.y=1+.045*Math.sin(t*1.15);if(tw>0)tw-=.016;else if(Math.random()<.004)tw=.35;hd.rotation.z=tw>0?Math.sin(t*40)*.2:.04*Math.sin(t*.7);});},
// 四散的褐色玻璃啤酒瓶：有的站著、有的倒著；n 支、r 範圍
beerbottles(o){const n=o.n||9,r=o.r||1.4,c=o.c||'#7a4016',K=KIT();for(let i=0;i<n;i++){const a=i*2.4+rnd()*.8,R=r*Math.sqrt((i+.5)/n),X=Math.cos(a)*R,Z=Math.sin(a)*R,up=i%3===0,h=rnd()*6.28,dx=Math.cos(h),dz=Math.sin(h),q=u=>up?[X,u,Z]:[X+dx*u,.12,Z+dz*u],s=i%2?c:shade(c,-.18);K.L(q(0),q(.42),.12,.12,s);K.L(q(.42),q(.56),.12,.05,s);K.L(q(.56),q(.76),.05,.045,s);K.L(q(.12),q(.32),.125,.125,'#e8dcb0');if(up)K.L(q(.74),q(.79),.06,.06,'#d8b040');}const m=VCM();m.emissive=new THREE.Color(o.glow||'#1a0802');K.end(null,m);},
// 吃剩的外賣盒：打開的保麗龍餐盒（剩飯和骨頭）、白色紙盒、筷子、飲料杯
takeout(o){const K=KIT(),w='#f0ece0';K.B(-.42,0,-.3,.42,.06,.3,w);[[-.42,-.3,-.37,.3],[.37,-.3,.42,.3],[-.42,-.3,.42,-.25],[-.42,.25,.42,.3]].forEach(q=>K.B(q[0],.06,q[1],q[2],.2,q[3],w));K.B(-.42,.16,-.66,.42,.22,-.3,w,.95).S(-.16,.09,.02,.17,'#e8d8a0',1.1,.5,1).S(.18,.08,-.05,.14,'#8a4a22',1,.5,1).S(.08,.1,.12,.07,'#c83a22',1.3,.6,1).L([.1,.16,-.1],[.3,.18,.12],.03,.03,'#e8e0cc').L([-.3,.22,.22],[.34,.24,.02],.018,.018,'#b8824a').L([-.28,.22,.3],[.38,.24,.12],.018,.018,'#b8824a');
K.B(.62,0,-.34,1.02,.44,.06,'#f4f0e8',0,.3).B(.66,.12,.04,.98,.32,.1,'#c8302a',0,.3).B(.6,.42,-.52,.98,.47,-.3,w,.5,.3).S(.82,.44,-.14,.15,'#c89040',1,.5,1);K.L([-.75,.11,.34],[-.6,.11,.72],.1,.13,'#c8342e').L([-.6,.11,.72],[-.585,.11,.76],.14,.14,'#f4f4ee').L([-.585,.11,.76],[-.52,.11,.96],.016,.016,'#f0f0f0');add(new THREE.CircleGeometry(.34,14),new THREE.MeshBasicMaterial({color:'#2a140a',transparent:true,opacity:.6,depthWrite:false}),null,[-.5,.014,.95],[1.3,.8,1]).rotation.x=-Math.PI/2;K.end();},
// 地上的白色粉末小丘：一大一小兩堆，周圍灑了一圈粉末，旁邊一個破掉的塑膠袋；r 是大小
powderpile(o){const r=o.r||.5,c=o.c||'#f4f2ec',K=KIT(),tx=ragged(r*4.4,r*3.6,14,r*.9,(i,j,e)=>e<0||rnd()>Math.min(.95,.25+e*1.6)?null:shade(c,-.42-rnd()*.14)),m=M('#ffffff',{map:tx});m.alphaTest=.5;plane(r*4.4,r*3.6,m,[0,.014,0],0,-Math.PI/2);
[[0,0,1],[r*1.25,r*.55,.5]].forEach(q=>{const R=r*q[2];K.C(q[0],R*.14,q[1],R,R*.78,R*.28,shade(c,-.36)).C(q[0],R*.46,q[1],R*.78,R*.46,R*.38,shade(c,-.2)).C(q[0]+R*.04,R*.86,q[1],R*.46,R*.08,R*.44,c);for(let i=0;i<7;i++){const a=i*.9+q[0];K.S(q[0]+Math.cos(a)*R*1.02,.03,q[1]+Math.sin(a)*R*1.02,R*.13,shade(c,-.3),1,.6,1);}});K.end();const b=add(new THREE.SphereGeometry(r*.5,8,6),new THREE.MeshBasicMaterial({color:'#e8e4f0',transparent:true,opacity:.35,depthWrite:false}),null,[-r*1.3,.09,r*.5],[1.2,.3,.8]);b.rotation.y=.5;},
// 用牛皮紙和膠帶包起來的毒品磚：疊成一落，最上面一塊破了角、漏出白粉；n 塊數
drugbricks(o){const n=o.n||5,c=o.c||'#b08a58',K=KIT(),tp='#d8c8a0',W=.42,D=.27,H=.2,P=[[-.46,0,.06],[.46,0,-.05],[0,1,.1],[1.3,0,.7],[-.2,0,1.25],[-.46,1,-.1],[.5,1,.05]];for(let i=0;i<n;i++){const q=P[i%P.length],lv=q[1]+2*Math.floor(i/P.length),x=q[0],y=lv*(H+.01),a=q[2],z=i===3?.42:i===4?.8:0,top=i===Math.min(2,n-1),co=Math.cos(a),si=Math.sin(a),p=(u,v)=>[x+u*co+v*si,z-u*si+v*co],b=(u,v,w,d,y0,y1,k)=>{const e=p(u,v);K.B(e[0]-w,y0,e[1]-d,e[0]+w,y1,e[1]+d,k,0,a,0);};
b(0,0,W,D,y,y+H,shade(c,(i%3)*.07-.07));b(0,0,.06,D+.012,y-.004,y+H+.012,tp);b(0,0,W+.012,.045,y-.004,y+H+.012,tp);b(.23,.14,.1,.07,y+H,y+H+.016,'#a82a24');if(top){b(-W+.09,D-.08,.11,.1,y+.04,y+H+.02,'#f6f4ee');const e=p(-W+.02,D+.06);K.S(e[0],y+.03,e[1],.13,'#f6f4ee',1.2,.5,.9);}}K.end();},
// 煙灰缸：塞滿菸蒂，有一支還在冒煙；n 是散在旁邊地上的菸蒂數
ashtray(o){const n=o.n==null?12:o.n,K=KIT(),G='#6a8a98';K.C(0,.06,0,.3,.36,.12,G).C(0,.125,0,.29,.29,.02,'#4a4642').S(0,.12,0,.2,'#8a8680',1,.35,1);const bt=(X,y,Z,a,u)=>{const l=.2,dx=Math.cos(a)*l,dz=Math.sin(a)*l;K.L([X,y,Z],[X+dx*.55,y+u*.55,Z+dz*.55],.032,.032,'#f4f0e6').L([X+dx*.55,y+u*.55,Z+dz*.55],[X+dx,y+u,Z+dz],.033,.033,'#d8883a');};for(let i=0;i<8;i++)bt(Math.cos(i*.8)*.1,.15,Math.sin(i*.8)*.1,i*.8+.4,.1);for(let i=0;i<n;i++){const a=rnd()*6.28,r=.48+rnd()*(o.r||.7);bt(Math.cos(a)*r,.035,Math.sin(a)*r,rnd()*6.28,0);}K.end();add(new THREE.SphereGeometry(.045,6,5),glowM('#ff6a2a'),null,[-.2,.2,.1]);steamAt([-.2,.25,.1],7);},
// 直立衣架和掛在上面的大衣；hat 加一頂帽子
coatrack(o){const wd=o.wc||'#4a2e1e',c=o.c||'#8a6a44',cd=shade(c,-.25),K=KIT();K.C(0,1.95,0,.06,.05,3.8,wd).S(0,3.9,0,.1,wd);for(let i=0;i<4;i++){const a=i*1.57+.5;K.L([0,.4,0],[Math.cos(a)*.6,.03,Math.sin(a)*.6],.05,.05,wd);K.L([0,3.45,0],[Math.cos(a)*.36,3.75,Math.sin(a)*.36],.035,.03,wd).S(Math.cos(a)*.36,3.77,Math.sin(a)*.36,.055,wd);}K.end();
const g=new THREE.Group();g.position.set(.05,3.5,.14);DEF.add(g);const Q=KIT();Q.C(0,-.16,.02,.4,.17,.34,c).C(0,-1.22,.02,.5,.4,1.8,c).C(0,-2.12,.02,.52,.5,.06,cd).B(-.025,-2.1,.4,.025,-.3,.5,cd).B(-.44,-1.12,-.36,.44,-1,.46,cd).B(-.08,-1.14,.44,.08,-.98,.5,'#c8a860');[-1,1].forEach(s=>{Q.L([s*.3,-.28,.04],[s*.52,-1.5,.1],.16,.12,c).L([s*.5,-1.42,.1],[s*.53,-1.56,.1],.135,.135,cd).B(s*.16-.1,-.46,.28,s*.16+.1,-.02,.36,cd,-.25,0,s*.35).B(s*.27-.11,-1.5,.4,s*.27+.11,-1.42,.5,cd);});[-.5,-.75,-1.3].forEach(y=>Q.S(.1,y,.46,.035,'#2a1c14'));if(o.hat!==false)Q.C(-.05,.42,-.14,.36,.36,.04,'#2c2624').C(-.05,.54,-.14,.22,.19,.24,'#2c2624').C(-.05,.46,-.14,.225,.225,.06,'#7a2a26');Q.end(g);ANIM.push(t=>{g.rotation.z=.012*Math.sin(t*.8);});},
// 港式燒臘店。掛滿油雞和燒鴨的玻璃櫃台：下面是不鏽鋼櫃，右邊留一段檯面放砧板（w 是總長、gw 是玻璃櫃長）；客人站在 +z 那一面
siumei(o){const w=o.w||4.4,gw=Math.min(w,o.gw||3),d=1.15,h=1.6,x0=-w/2,x1=x0+gw,K=KIT(),st='#b4bcc0',H=4.1,lit=o.lit!==false;K.B(x0,.1,-d/2,w/2,h-.1,d/2,'#e4e8e4').B(x0+.05,0,-d/2+.05,w/2-.05,.1,d/2-.08,'#3a3e40').B(x0-.05,h-.1,-d/2-.04,w/2+.05,h,d/2+.06,st).B(x0,.1,d/2,w/2,.36,d/2+.03,st);for(let X=x0;X<w/2;X+=.4)K.B(X,.36,d/2,X+.02,h-.1,d/2+.015,'#a8b0ac');
[[x0,-d/2],[x1-.08,-d/2],[x0,d/2-.08],[x1-.08,d/2-.08]].forEach(q=>K.B(q[0],h,q[1],q[0]+.08,H,q[1]+.08,st));K.B(x0,H-.1,-d/2,x1,H,d/2,st).B(x0,h,-d/2,x1,h+.04,d/2,'#8a9294').B(x0+.1,h+.04,-d/2+.12,x1-.1,h+.1,d/2-.12,'#7a4a1e').C((x0+x1)/2,H-.36,0,.035,.035,gw-.1,'#e0e4e6',0,0,Math.PI/2);K.end();
const N=o.n||Math.floor((gw-.2)/.46),HG=[];for(let i=0;i<N;i++){const duck=o.only?o.only==='duck':i%2===1,c=duck?'#8a2c12':'#e2a02e',c2=duck?'#5e1c0c':'#c07a1c',g=new THREE.Group();g.position.set(x0+gw*(i+.5)/N,H-.36,0);DEF.add(g);const B=KIT();B.L([0,.06,0],[0,-.14,0],.018,.018,'#d8dce0');if(duck)B.L([0,-.12,0],[.03,-.62,.02],.07,.085,c).S(0,-.12,.05,.085,c,1,1,1.2).B(-.05,-.2,.12,.05,-.14,.27,'#c88a30').S(0,-1.1,0,.25,c,.82,1.75,.78).S(0,-1.2,.1,.17,shade(c,.2),.7,1.5,.6).L([0,-1.45,0],[0,-1.68,-.03],.1,.03,c2);else B.L([0,-.12,0],[.02,-.46,.02],.065,.1,c).S(0,-.13,.04,.085,c,1,1,1.1).B(-.015,-.1,-.06,.015,-.01,.12,'#c83020').S(0,-.95,0,.28,c,.9,1.5,.85).S(0,-.9,.14,.17,shade(c,.3),.8,1.3,.5);
[-1,1].forEach(s=>B.L([s*.19,-.78,.02],[s*.25,-1.16,.08],.065,.04,c2).L([s*.11,-1.3,0],[s*.13,-1.64,.04],.085,.035,c).S(s*.13,-1.66,.06,.045,duck?'#c88a30':'#e8c060',1,.6,1.6));B.end(g);g.rotation.y=(rnd()-.5)*.6;HG.push([g,rnd()*6]);}ANIM.push(t=>HG.forEach(q=>{q[0].rotation.z=.025*Math.sin(t*1.1+q[1]);}));
const gl=new THREE.MeshBasicMaterial({color:'#d0f0e8',transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide}),sl=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});plane(gw-.1,H-h-.1,gl,[(x0+x1)/2,(H+h)/2,d/2-.03]);[x0+.04,x1-.04].forEach(X=>plane(d-.1,H-h-.1,gl,[X,(H+h)/2,0],Math.PI/2));[.18,.62].forEach(k=>{plane(.1,2.1,sl,[x0+gw*k,(H+h)/2,d/2-.02]).rotation.z=-.22;});
const sg=TOPTEX(Math.round(gw*40),42,(x,W,H)=>{x.fillStyle='#b01c18';x.fillRect(0,0,W,H);x.fillStyle='#f0c850';x.fillRect(0,0,W,1);x.fillRect(0,H-1,W,1);x.fillStyle='#ffe9a0';x.font='900 '+(H-4)+'px "Microsoft JhengHei","PingFang TC",sans-serif';x.textAlign='center';x.textBaseline='middle';const s=o.txt||'燒臘';[...s].forEach((q,i)=>x.fillText(q,W*(i+.5)/s.length,H/2+2));});add(new THREE.BoxGeometry(gw+.1,1.1,.12),M('#8a1612'),null,[(x0+x1)/2,H+.55,d/2-.1]);add(new THREE.PlaneGeometry(gw,1.04),lit?SIGNM(smooth(sg)):M('#ffffff',{map:smooth(sg)}),null,[(x0+x1)/2,H+.55,d/2-.03]);
if(lit){const lm=glowM('#fff0c8');bx(x0+.2,H-.15,-.05,x1-.2,H-.1,.05,lm);const pl=new THREE.PointLight(o.lc||'#ffb870',.6,4.5,1.5);pl.position.set((x0+x1)/2,H-.7,d/2+.35);DEF.add(pl);}},
// 厚木砧板和菜刀：砧板上有切到一半的燒鴨；放在檯面上用 y: 1.6
choppingblock(o){const K=KIT(),c=o.c||'#b8824a';K.C(0,.15,0,.47,.47,.3,shade(c,-.2)).C(0,.305,0,.46,.46,.02,shade(c,.12)).C(0,.2,0,.485,.485,.05,'#5a5a58');if(o.meat!==false)for(let i=0;i<5;i++)K.B(-.36+i*.1,.32,-.22,-.28+i*.1,.46,.04,i%2?'#8a3014':'#a84420',-.2).B(-.36+i*.1,.32,.03,-.28+i*.1,.4,.07,'#d89a70',-.2);
if(o.knife!==false)K.B(.14,.31,-.1,.19,.75,.4,'#dce4e8',0,.25,.1).B(.135,.31,-.1,.185,.36,.4,'#ffffff',0,.25,.1).L([.22,.66,.38],[.33,.69,.8],.05,.055,'#4a2c18');K.end();},
// 塑膠啤酒提箱：插滿玻璃瓶；n 是疊幾箱，missing 少了幾瓶
beercrate(o){const n=o.n||1,c=o.c||'#d8302a',b=o.bc||'#6a3a16',K=KIT(),G=KIT(),W=.68,D=.48,H=.62;for(let k=0;k<n;k++){const y=k*.9;K.B(-W,y,-D,W,y+.06,D,c);[[y+.08,y+.22],[y+.44,y+H]].forEach(q=>K.B(-W,q[0],-D,W,q[1],-D+.05,c).B(-W,q[0],D-.05,W,q[1],D,c).B(-W,q[0],-D,-W+.05,q[1],D,c).B(W-.05,q[0],-D,W,q[1],D,c));[-1,1].forEach(s=>[-1,1].forEach(q=>K.B(s*(W-.05)-.06,y,q*(D-.05)-.06,s*(W-.05)+.06,y+H,q*(D-.05)+.06,shade(c,-.16))));K.B(-.3,y+.24,D,.3,y+.42,D+.02,'#f4e8c0');
for(let j=0;j<3;j++)for(let i=0;i<4;i++){if(k===n-1&&o.missing&&(j*4+i)%5===1)continue;const X=-.48+i*.32,Z=-.3+j*.3;G.C(X,y+.34,Z,.11,.11,.5,b).C(X,y+.65,Z,.11,.045,.14,b).C(X,y+.75,Z,.045,.04,.12,b).C(X,y+.82,Z,.055,.055,.05,'#e8c850');}}K.end();const m=VCM();m.emissive=new THREE.Color('#140a04');G.end(null,m);},
// 燒臘店的桌椅：美耐板方桌（round 圓桌）、摺疊椅、筷子筒、醬油、茶杯；dishes 是桌上的飯（chicken 油雞飯、duck 燒鴨飯）
hktable(o){const r=o.r||.85,c=o.c||'#e8e4d4',K=KIT(),h=1.45,S=o.seats==null?3:o.seats,ds=o.dishes||['chicken','duck'],ec=o.ec||'#c83a30';if(o.round)K.C(0,h-.04,0,r*1.1,r*1.1,.08,c).C(0,h-.06,0,r*1.12,r*1.12,.06,'#a8b0b4');else K.B(-r,h-.08,-r,r,h,r,c).B(-r-.03,h-.1,-r-.03,r+.03,h-.03,r+.03,'#a8b0b4');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>K.L([q[0]*r*.8,0,q[1]*r*.8],[q[0]*r*.65,h-.1,q[1]*r*.65],.04,.04,'#8a9296'));
ds.forEach((k,i)=>{const a=ds.length===1?.8:i/ds.length*6.28+.75;bbqPlate(K,Math.sin(a)*r*.46,h,Math.cos(a)*r*.46,k,a);});K.C(-r*.55,h+.14,-r*.5,.1,.1,.28,'#d8403a');for(let i=0;i<5;i++)K.L([-r*.55,h+.2,-r*.5],[-r*.55+(i-2)*.04,h+.48,-r*.5+(i%2)*.05],.015,.015,'#e8d0a0');K.C(-r*.15,h+.12,-r*.62,.07,.06,.24,'#2a1610').C(-r*.15,h+.26,-r*.62,.035,.035,.06,'#c8302a').C(r*.65,h+.09,-r*.55,.07,.08,.18,'#d8f0d0').C(r*.65,h+.175,-r*.55,.07,.07,.02,'#a87830');
for(let i=0;i<S;i++){const a=(o.a||0)+i/S*6.28,R=r+.62,co=Math.cos(a),si=Math.sin(a),p=(u,y,v)=>[si*R+u*co+v*si,y,co*R-u*si+v*co],b=(u0,y0,v0,u1,y1,v1,q)=>{const m=p((u0+u1)/2,(y0+y1)/2,(v0+v1)/2);K.B(m[0]-(u1-u0)/2,y0,m[2]-(v1-v0)/2,m[0]+(u1-u0)/2,y1,m[2]+(v1-v0)/2,q,0,a,0);};b(-.36,.84,-.34,.36,.92,.34,ec);b(-.36,1.28,.3,.36,1.8,.37,ec);[-1,1].forEach(s=>{K.L(p(s*.36,0,-.34),p(s*.36,1.8,.36),.03,.03,'#9aa2a6');K.L(p(s*.36,0,.4),p(s*.36,.88,-.28),.03,.03,'#9aa2a6');});}K.end();if(ds.length&&o.steam!==false)steamAt([0,h+.15,0],5);},
// 單獨的一盤飯：kind 是 chicken 油雞飯或 duck 燒鴨飯；放在桌上用 y
bbqrice(o){const K=KIT();bbqPlate(K,0,0,0,o.kind||'chicken',0);K.end();},
// 會左右擺頭的電風扇：預設掛在牆上（背貼牆，用 y 決定高度）；stand 是立扇
swingfan(o){const c=o.c||'#1e6a74',K=KIT(),hy=o.stand?2.9:0,z0=o.stand?0:.5;if(o.stand)K.C(0,.06,0,.5,.45,.12,'#d8d8cc').C(0,1.45,0,.06,.05,2.8,'#c8ccd0');else K.B(-.18,-.3,0,.18,.2,.1,'#d8d8cc').L([0,-.12,.06],[0,-.04,z0-.14],.05,.05,'#d8d8cc');K.end();const hd=new THREE.Group();hd.position.set(0,hy,z0);hd.rotation.x=o.stand?0:.2;DEF.add(hd);const y=new THREE.Group();hd.add(y);const Q=KIT();Q.C(0,0,-.1,.19,.16,.34,'#d8d8cc',Math.PI/2);for(let i=0;i<10;i++){const a=i*.628;Q.L([Math.cos(a)*.1,Math.sin(a)*.1,.34],[Math.cos(a)*.68,Math.sin(a)*.68,.2],.014,.014,'#5a666c');}Q.C(0,0,.36,.12,.12,.04,c,Math.PI/2);Q.end(y);[[.69,.2],[.42,.28]].forEach(q=>add(new THREE.TorusGeometry(q[0],.04,5,22),M('#4a565c'),y,[0,0,q[1]]));
const bl=new THREE.Group();bl.position.z=.17;y.add(bl);const bm=M(c);for(let i=0;i<3;i++){const p=new THREE.Group();p.rotation.z=i*2.094;bl.add(p);const m=add(new THREE.CircleGeometry(.3,10),bm,p,[0,.33,0],[.78,1,1]);m.rotation.y=.4;}const sp=o.speed==null?1:o.speed;ANIM.push(t=>{bl.rotation.z=-t*17*sp;y.rotation.y=sp?Math.sin(t*.75)*.85:0;});},
// 運轉中的冷氣機：掛在牆上（背貼牆，用 y 決定高度），出風口綁著飄動的紅布條、冷風、綠燈、滴水
aircon(o){const w=o.w||2,c=o.c||'#b4aa88',K=KIT(),on=o.on!==false;K.B(-w/2,0,0,w/2,1,.72,c).B(-w/2+.06,.08,.72,w/2-.06,.94,.75,shade(c,-.1));for(let i=0;i<6;i++)K.B(-w/2+.1,.14+i*.085,.75,w/2-.5,.18+i*.085,.78,'#6a685c');K.B(-w/2+.1,.7,.75,w/2-.1,.9,.79,'#4a4a44').B(w/2-.42,.14,.75,w/2-.1,.62,.78,'#a8a290').C(w/2-.26,.28,.8,.07,.07,.06,'#2a2a2a',Math.PI/2).C(w/2-.26,.48,.8,.07,.07,.06,'#2a2a2a',Math.PI/2).B(-w/2+.1,-.14,0,-w/2+.2,0,.6,'#5a5a56').B(w/2-.2,-.14,0,w/2-.1,0,.6,'#5a5a56');K.end();
add(new THREE.BoxGeometry(.07,.07,.03),glowM(on?'#4aff5a':'#3a3a3a'),null,[w/2-.26,.64,.79]);const RB=[];for(let i=0;i<5;i++){const A=[];let p=new THREE.Group();p.position.set(-w/2+.3+i*(w-.6)/4,.8,.8);DEF.add(p);const m=M(i%2?'#f0d040':'#e0302a');for(let k=0;k<4;k++){add(new THREE.BoxGeometry(.07,.02,.24),m,p,[0,0,.12]);A.push(p);const q=new THREE.Group();q.position.z=.23;p.add(q);p=q;}RB.push(A);}
const PF=[];if(on)for(let i=0;i<8;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:'#e4f4ff',transparent:true,opacity:0,depthWrite:false}));DEF.add(s);PF.push([s,i/8,(rnd()-.5)*w*.7]);}const dp=on?add(new THREE.SphereGeometry(.05,6,5),new THREE.MeshBasicMaterial({color:'#c8e8f4'}),null,[w/2-.5,0,.5],[1,1.6,1]):null,fy=o.y||0;
ANIM.push(t=>{RB.forEach((A,i)=>A.forEach((p,k)=>p.rotation.x=on?(k?.16:.22)+.26*Math.sin(t*9+i*1.3-k*1.1):k?0:1.5));PF.forEach(q=>{const u=(t*.3+q[1])%1;q[0].position.set(q[2],.75-u*u*1.2,.9+u*1.9);q[0].scale.setScalar(.4+u*1.1);q[0].material.opacity=.24*Math.sin(u*Math.PI);});if(dp){const u=(t*.5)%1;dp.position.y=-.05-fy*u*u;}});},
// 日光燈座：y 是燈的高度、n 支燈管；flicker 一支快壞了、一閃一閃；lc 光色（包廂用紅色）、power 亮度
tubelight(o){const y=o.y||5.3,w=o.w||2.4,n=o.n||2,c=o.lc||'#f0fff8',pw=o.power||1,fx=M(o.c||'#8a8e8a');bx(-w/2-.1,y+.1,-.2*n,w/2+.1,y+.22,.2*n,fx);[-w*.35,w*.35].forEach(X=>cyl(V(X,y+.2,0),V(X,6.1,0),.02,.02,M('#4a4a4a')));const TB=[];for(let i=0;i<n;i++){const Z=(i-(n-1)/2)*.32,m=new THREE.MeshBasicMaterial({color:'#ffffff'}),t=add(new THREE.CylinderGeometry(.07,.07,w,8),m,null,[0,y+.02,Z]);t.rotation.z=Math.PI/2;[-1,1].forEach(s=>bx(s*w/2-.05,y-.06,Z-.09,s*w/2+.05,y+.12,Z+.09,fx));const hl=add(new THREE.BoxGeometry(w,.2,.2),glowM(c,.14),null,[0,y,Z]);TB.push([m,hl]);}
const hot=new THREE.Color(c).lerp(new THREE.Color('#ffffff'),.45),off=new THREE.Color(c).multiplyScalar(.28),L0=[-w*.3,w*.3].map(X=>{const p=new THREE.PointLight(c,.6*pw,12,1.1);p.position.set(X,y-.3,0);DEF.add(p);return p;});TB.forEach(q=>q[0].color.copy(hot));let nx=0,k=1,bad=0;ANIM.push(t=>{if(o.flicker&&t>=nx){if(bad>0){bad--;k=k>.5?.08:1;nx=t+.04+Math.random()*.1;}else{k=1;bad=3+Math.floor(Math.random()*8);nx=t+.6+Math.random()*2.6;}}const q=TB[0];q[0].color.copy(off).lerp(hot,k);q[1].visible=k>.5;const f=(n-1+k)/n;L0.forEach(p=>p.intensity=.6*pw*(.35+.65*f));});}
});
(RM.props||[]).forEach(placeProp);
// ===== v0.8 天氣：ROOM.weather 寫 "snow" 或 "rain"，箱庭裡就會飄雪或下雨 =====
(function(){const wt=ROOM.weather;if(!wt)return;const k=typeof wt==='string'?wt:wt.k,snow=k==='snow',blood=k==='bloodrain';if(k!=='snow'&&k!=='rain'&&!blood)return;const N=wt.n||(snow?240:300),P=[];
for(let i=0;i<N;i++)P.push([rnd()*(RW+.4)-5.2,F+rnd()*7,rnd()*(RD+.4)-5.2,.6+rnd()*.6,rnd()*6]);const pos=new Float32Array(N*(snow?3:6)),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
const obj=snow?new THREE.Points(geo,new THREE.PointsMaterial({color:'#ffffff',size:2,sizeAttenuation:false,transparent:true,opacity:.9,depthWrite:false})):new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:wt.c||(blood?'#c8161c':'#a8c0dc'),transparent:true,opacity:blood?.8:.55,depthWrite:false}));obj.frustumCulled=false;room.add(obj);let last=-1;
// v1.1 血雨：地上慢慢積出一灘灘血
const PD=[];if(blood)for(let i=0;i<14;i++){const pm=new THREE.MeshBasicMaterial({color:wt.c||'#7a0a10',transparent:true,opacity:0,depthWrite:false}),m=add(new THREE.CircleGeometry(.3+rnd()*.5,12),pm,room,[-4.6+rnd()*(RW-.8),F+.012+i*.0005,-4.6+rnd()*(RD-.8)],[1,1.2+rnd()*.8,1]);m.rotation.x=-Math.PI/2;PD.push({m,d:rnd()*8});}
ANIM.push(t=>{const dt=last<0?0:Math.min(.1,t-last);last=t;PD.forEach(q=>{const k=Math.max(0,Math.min(1,(t-q.d)/40));q.m.material.opacity=k*.55;q.m.scale.x=.4+k*.6;});P.forEach((q,i)=>{q[1]-=dt*(snow?q[3]*.9:q[3]*11);if(snow){q[0]+=dt*Math.sin(t*.7+q[4])*.35;q[2]+=dt*Math.cos(t*.5+q[4])*.2;}else q[0]+=dt*1.2;if(q[1]<F){q[1]=F+6.8;q[0]=Math.random()*(RW+.4)-5.2;q[2]=Math.random()*(RD+.4)-5.2;}if(q[0]>X1+.2)q[0]-=RW+.4;
if(snow){pos[i*3]=q[0];pos[i*3+1]=q[1];pos[i*3+2]=q[2];}else{pos[i*6]=q[0];pos[i*6+1]=q[1];pos[i*6+2]=q[2];pos[i*6+3]=q[0]-.06;pos[i*6+4]=q[1]+.4;pos[i*6+5]=q[2];}});geo.attributes.position.needsUpdate=true;});})();

// ===== v1.0 霧：ROOM.weather 寫 "fog"（v1.6 加上 "redfog" 紅霧），低處飄著一團團慢慢移動的霧，顏色會跟著燈光變暗 =====
// v1.6 紅霧 redfog：和霧一樣，只是紅色。mkFog(wt, fade) 也可以在戰鬥中叫出來（蒼白人鯨的海霧），fade 時慢慢變濃
let FOGON=false;
function mkFog(wt,fade){const wk=wt&&(typeof wt==='string'?wt:wt.k);if(wk!=='fog'&&wk!=='toxicfog'&&wk!=='psyfog'&&wk!=='redfog')return;FOGON=true;let fk=fade?0:1;const tint=wk!=='fog',psy=wk==='psyfog',base=new THREE.Color(wt.c||(wk==='toxicfog'?'#6aff2a':psy?'#ff4ac0':wk==='redfog'?'#d4262a':'#d8dce0')),b0=base.clone(),dn=wt.d||1,N=wt.n||28,pm=puffTex(),FG=[],tc=new THREE.Color();
for(let i=0;i<N;i++){const s=3+rnd()*2.6,sp=new THREE.Sprite(new THREE.SpriteMaterial({map:pm,color:base,transparent:true,depthWrite:false,opacity:0}));sp.scale.set(s,s*.5,1);sp.position.set(-4+rnd()*(RW-2),F+.25+rnd()*rnd()*3,-3.8+rnd()*(RD-2.4));room.add(sp);FG.push({sp,v:(.12+rnd()*.22)*(rnd()<.5?-1:1),o:(.3+rnd()*.22)*dn,ph:rnd()*6});}
const[gc,gx]=cvs(64,64);for(let i=0;i<60;i++){const g=gx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');const X=rnd()*64,Y=rnd()*64,r=6+rnd()*12;[[0,0],[64,0],[-64,0],[0,64],[0,-64]].forEach(q=>{gx.save();gx.translate(X+q[0],Y+q[1]);gx.scale(r,r*.6);gx.fillStyle=g;gx.beginPath();gx.arc(0,0,1,0,7);gx.fill();gx.restore();});}
const gt=T(gc);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(2,2);const gm=new THREE.MeshBasicMaterial({map:gt,color:base,transparent:true,opacity:.75*Math.min(1.3,dn)*fk,depthWrite:false});const gp=plane(RW,RD,gm,[(X1-5)/2,F+.18,(Z1-5)/2],0,-Math.PI/2);room.add(gp);let last=-1;
ANIM.push(t=>{const dt=last<0?0:Math.min(.1,t-last);last=t;if(fk<1){fk=Math.min(1,fk+dt/3);gm.opacity=.75*Math.min(1.3,dn)*fk;}if(psy)base.copy(b0).offsetHSL(.06*Math.sin(t*.35),0,.04*Math.sin(t*.8));tc.copy(base).multiply(amb.color).multiplyScalar(1.55);if(tint)tc.lerp(base,.55);tc.r=Math.min(1,tc.r);tc.g=Math.min(1,tc.g);tc.b=Math.min(1,tc.b);gm.color.copy(tc);gt.offset.set(t*.012,t*.006);
FG.forEach(q=>{q.sp.position.x+=dt*q.v;const xc=(X1-5)/2,hw=RW/2-1;if(q.sp.position.x>xc+hw)q.sp.position.x=xc-hw;if(q.sp.position.x<xc-hw)q.sp.position.x=xc+hw;const ex=Math.min(1,(hw-Math.abs(q.sp.position.x-xc))/1.4);q.sp.material.opacity=q.o*ex*fk*(.8+.2*Math.sin(t*.4+q.ph));q.sp.material.color.copy(tc);if(psy)q.sp.material.color.offsetHSL(.05*Math.sin(t*.5+q.ph),0,0);});});}
mkFog(ROOM.weather);
// ===== v1.2 主角造型：ROOM.outfit = {t:"shopping", m:"resort"}，只換衣服，身體比例不變 =====
// v1.4：萬全準備 ready（t 雙左輪、m 栓動步槍），帶著武器、固定加成戰鬥技能，見 OFX
const OUTFIT=ROOM.outfit||{};
// Schofield 左輪：握把在原點，槍管朝 +z、準星朝 +y
function revolver(par){const g=new THREE.Group();par.add(g);const NI=M('#3c4050',{r:.3}),BL=M('#16161c'),WD=M('#6a3a1e');g.scale.setScalar(1.35);
add(new THREE.BoxGeometry(.05,.17,.085),WD,g,[0,-.05,-.04]).rotation.x=-.38;add(new THREE.BoxGeometry(.056,.03,.09),NI,g,[0,.03,-.03]).rotation.x=-.38;
add(new THREE.BoxGeometry(.046,.075,.15),NI,g,[0,.08,.03]);const dr=add(new THREE.CylinderGeometry(.046,.046,.1,Math.round(12*Q)+4),NI,g,[0,.085,.07]);dr.rotation.x=Math.PI/2;
[0,1,2,3,4,5].forEach(i=>{const a=i/6*Math.PI*2;add(new THREE.BoxGeometry(.006,.006,.102),BL,g,[Math.cos(a)*.046,.085+Math.sin(a)*.046,.07]);});
const br=add(new THREE.CylinderGeometry(.018,.018,.34,Math.round(10*Q)+4),NI,g,[0,.1,.29]);br.rotation.x=Math.PI/2;const ul=add(new THREE.CylinderGeometry(.012,.012,.3,6),NI,g,[0,.074,.28]);ul.rotation.x=Math.PI/2;
add(new THREE.BoxGeometry(.008,.022,.02),NI,g,[0,.125,.45]);add(new THREE.BoxGeometry(.02,.04,.03),BL,g,[0,.13,-.04]).rotation.x=-.5;
const tg=add(new THREE.TorusGeometry(.03,.006,5,12,Math.PI*1.2),NI,g,[0,.03,.04]);tg.rotation.y=Math.PI/2;tg.rotation.x=Math.PI;add(new THREE.BoxGeometry(.008,.03,.008),BL,g,[0,.03,.035]);return g;}
// 萬全準備的血跡噴濺：c 是衣服表面上的點、n 是表面朝外的方向、r 是主血漬大小、dir 是噴出去的方向（在表面上的角度）
// 用自己的亂數，不動到房間的 rnd，同一個房間每次長得一樣
function splat(c,n,r,seed,dir,par){let q=seed*9301+49297;const R=()=>(q=(q*9301+49297)%233280)/233280;n=n.clone().normalize();
const t1=new THREE.Vector3().crossVectors(UP,n);if(t1.lengthSq()<1e-4)t1.set(1,0,0);t1.normalize();const t2=new THREE.Vector3().crossVectors(n,t1);
const BD=splat.m||(splat.m=[M('#a8101c',{r:.25}),M('#6e0a12',{r:.3})]),Z=new THREE.Vector3(0,0,1);
const at=(dx,dy,rr,sx,sy,ang,m)=>{const p=c.clone().add(t1.clone().multiplyScalar(dx)).add(t2.clone().multiplyScalar(dy)).add(n.clone().multiplyScalar(.006+rr*.12));
const b=sph(rr,m,par,[p.x,p.y,p.z],[sx,sy,.16]);const qa=new THREE.Quaternion().setFromAxisAngle(Z,ang);
const m4=new THREE.Matrix4().makeBasis(t1,t2,n);b.quaternion.setFromRotationMatrix(m4).multiply(qa);};
at(0,0,r,1.15,.9,R()*3,BD[1]);at(r*.3,r*.2,r*.7,1,.8,R()*3,BD[0]);
for(let i=0;i<4;i++){const a=R()*6.28;at(Math.cos(a)*r*.75,Math.sin(a)*r*.75,r*(.3+R()*.25),1.2,.8,a,BD[0]);}
for(let i=0;i<14;i++){const a=dir+(R()-.5)*1.4,d=r*(1.3+R()*2.6),s2=r*(.08+R()*.16);at(Math.cos(a)*d,Math.sin(a)*d,s2,1.8,1,a,BD[R()<.5?0:1]);}
if(R()<.8){const L=r*(1+R()*1.6);at(r*.2,-r*.55-L*.5,r*.16,1,L/(r*.16)*.55,0,BD[1]);at(r*.2,-r*.6-L,r*.2,1,1.1,0,BD[1]);}}
// Berthier 栓動步槍：從槍托 a 到槍口 b，side 是拉柄朝的方向
function rifle(a,b,side,par){const WD=M('#6b4226'),WD2=M('#553319'),BL=M('#26262c'),d=b.clone().sub(a).normalize(),P=t=>a.clone().lerp(b,t);
cyl(P(0),P(.25),.075,.05,WD,par);cyl(P(.25),P(.32),.042,.04,WD,par);cyl(P(.32),P(.86),.05,.038,WD2,par);sph(.075,WD,par,[a.x,a.y,a.z],[1,.4,1]).quaternion.setFromUnitVectors(UP,d);
cyl(P(.3),P(.42),.043,.043,BL,par);cyl(P(.4),P(1),.021,.019,BL,par);[.55,.72,.86].forEach(t=>ring(P(t),d,.045,.008,BL,par));
const bh=P(.39),bk=bh.clone().add(side.clone().multiplyScalar(.1)).add(V(0,-.05,0));cyl(bh,bk,.012,.012,BL,par);sph(.022,BL,par,[bk.x,bk.y,bk.z]);
const mz=P(.985);add(new THREE.BoxGeometry(.01,.035,.01),BL,par,[mz.x,mz.y,mz.z]).quaternion.setFromUnitVectors(UP,side);
cyl(P(.29).add(V(0,-.04,0)),P(.33).add(V(0,-.07,0)),.008,.008,BL,par);}
function sheerTex(){const[c,x]=cvs(64,64);x.fillStyle='rgba(52,40,36,.42)';x.fillRect(0,0,64,64);for(let i=0;i<260;i++){const X=rnd()*64,Y=rnd()*64,r=1+rnd()*2.6;x.strokeStyle='rgba(28,20,18,.85)';x.lineWidth=1;x.beginPath();x.arc(X,Y,r,rnd()*3,rnd()*3+3.5);x.stroke();}
for(let i=0;i<120;i++){x.fillStyle='rgba(120,104,94,.5)';x.fillRect(Math.floor(rnd()*64),Math.floor(rnd()*64),1,1);}const t=T(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;}
function netTex(){const[c,x]=cvs(16,16);x.clearRect(0,0,16,16);x.fillStyle='#141218';for(let i=0;i<16;i++){x.fillRect(i,i,1,1);x.fillRect(15-i,i,1,1);}const t=T(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,7);return t;}
function aloha(){const W=128,[c,x]=cvs(W,W);x.fillStyle='#4a3352';x.fillRect(0,0,W,W);
const leaf=(X,Y,a,L,col)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=col;x.beginPath();x.ellipse(0,0,L,L*.42,0,0,7);x.fill();x.strokeStyle='#4a3352';x.lineWidth=1.2;x.beginPath();x.moveTo(-L,0);x.lineTo(L,0);x.stroke();for(let k=-L+4;k<L-2;k+=4){x.beginPath();x.moveTo(k,0);x.lineTo(k+3,-L*.4);x.moveTo(k,0);x.lineTo(k+3,L*.4);x.stroke();}x.restore();};
const hib=(X,Y,r)=>{x.fillStyle='#d8705a';for(let k=0;k<5;k++){const a=k/5*Math.PI*2;x.beginPath();x.ellipse(X+Math.cos(a)*r*.55,Y+Math.sin(a)*r*.55,r*.55,r*.4,a,0,7);x.fill();}x.fillStyle='#a8443a';x.beginPath();x.arc(X,Y,r*.25,0,7);x.fill();x.fillStyle='#f0d070';x.fillRect(X,Y-r*.6,1,r*.5);};
for(let i=0;i<9;i++){const X=rnd()*W,Y=rnd()*W,a=rnd()*6,L=10+rnd()*10,col=['#8a9a92','#9a948a','#6f8a86'][i%3];[[0,0],[W,0],[-W,0],[0,W],[0,-W]].forEach(q=>leaf(X+q[0],Y+q[1],a,L,col));}
for(let i=0;i<6;i++){const X=rnd()*W,Y=rnd()*W,r=6+rnd()*4;[[0,0],[W,0],[-W,0],[0,W],[0,-W]].forEach(q=>hib(X+q[0],Y+q[1],r));}
const t=T(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);return t;}
// ===== 特蕾西婭的棋子 =====
function buildT(){const fig=new THREE.Group();const _pd=DEF;DEF=fig;const CS=OUTFIT.t==='shopping',RD=OUTFIT.t==='ready';
const SHEER=CS?new THREE.MeshToonMaterial({color:'#7a6c66',map:sheerTex(),gradientMap:gd,transparent:true,depthWrite:false,side:THREE.DoubleSide}):null;
add(new THREE.LatheGeometry(baseP.map(p=>new THREE.Vector2(p[0],p[1])),Math.round(72*Q)+8),MT.lacq);
add(new THREE.CircleGeometry(1.25,Math.round(64*Q)+8),MT.velvet,null,[0,.562,0]).rotation.x=-Math.PI/2;
[[.18,1.625,.03],[.505,1.3,.024]].forEach(q=>{add(new THREE.TorusGeometry(q[1],q[2],8,Math.round(72*Q)+8),MT.gold,null,[0,q[0],0]).rotation.x=Math.PI/2;});
// 短裙（蓬裙）＋襯裙
const HEM=2.52;
const skP=[[HEM,.94],[2.7,.88],[2.92,.77],[3.1,.65],[3.3,.54],[3.45,.44]];
const skR=y=>interp(skP,y),tOf=y=>Math.min(1,Math.max(0,(3.45-y)/(3.45-HEM)));
const fold=(ph,t)=>(Math.sin(ph*8)*.65+Math.sin(ph*13+1.3)*.35)*.06*t*t;
const SK=(ph,y)=>skR(y)+fold(ph,tOf(y));
const P3=(r,ph,y)=>[r*Math.sin(ph),y,r*Math.cos(ph)];
if(!CS){
add(surf(140,24,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.45-v*(3.45-HEM);return P3(SK(ph,y),ph,y);}),MT.black);
add(surf(140,10,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.2-v*(3.2-(HEM-.09));return P3(SK(ph,Math.max(y,HEM))-.05-.02*v,ph,y);}),MT.white);
add(surf(170,6,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=HEM+.08-v*.22;return P3(SK(ph,HEM)-.02+v*.08+Math.sin(ph*48)*.014*v,ph,y);}),MT.lace);
add(surf(170,5,(u,v)=>{const ph=-Math.PI+u*2*Math.PI+.05,y=HEM-.08-v*.14;return P3(SK(ph,HEM)-.07+v*.06+Math.sin(ph*56)*.014*v,ph,y);}),MT.lace);
}else{
// 購物日：黑色窄裙，左側開衩，腰頭一圈
const pX=[[2.62,.43],[2.9,.45],[3.15,.44],[3.47,.4]],pZ=[[2.62,.33],[2.9,.35],[3.15,.34],[3.47,.31]],slit=ph=>.32*Math.exp(-Math.pow((ph-1.25)/.12,2));
add(surf(110,16,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,yb=2.62+slit(ph),y=3.47-v*(3.47-yb);return[interp(pX,y)*Math.sin(ph),y,interp(pZ,y)*Math.cos(ph)];}),MT.satin);
add(surf(64,2,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.47-v*.08;return[(interp(pX,y)+.012)*Math.sin(ph),y,(interp(pZ,y)+.012)*Math.cos(ph)];}),MT.black);}
// 腿：大腿肌膚、黑色吊帶襪、短靴
const STK=CS?MT.skin:M('#25222c',{r:.62}),NET=CS?new THREE.MeshBasicMaterial({map:netTex(),transparent:true,depthWrite:false,side:THREE.DoubleSide}):null;
[-1,1].forEach(s=>{const hx=s*.17;
cyl(V(hx,3.3,0),V(s*.152,1.94,.02),.165,.122,MT.skin);
cyl(V(s*.152,2.0,.02),V(s*.145,1.8,.03),.128,.112,STK);
ring(V(s*.152,1.99,.02),UP,.127,.024,MT.black);
sph(.108,STK,null,[s*.145,1.78,.035],[1,1.1,1]);
cyl(V(s*.145,1.78,.03),V(s*.135,1.08,0),.104,.068,STK);
sph(.095,STK,null,[s*.142,1.5,-.015],[1,1.7,1]);
if(CS)cyl(V(s*.152,2.0,.02),V(s*.135,1.1,0),.135,.08,NET);
// 吊帶：前側與外側各一條，扣環是銀色
if(!CS)[[0,.13],[s*1.25,.12]].forEach(q=>{const a=q[0],r=q[1],p0=V(s*.152+r*Math.sin(a),2.01,.02+r*Math.cos(a)),p1=V(s*.16+(r+.05)*Math.sin(a)*1.05,2.7,.02+(r+.04)*Math.cos(a));cyl(p0,p1,.016,.016,MT.black);sph(.022,MT.silver,null,[p0.x,p0.y+.03,p0.z],[1.2,.8,.6]);});
// 短靴
cyl(V(s*.135,1.14,0),V(s*.14,.72,.01),.082,.078,MT.satin);
ring(V(s*.135,1.12,0),UP,.082,.012,MT.dark);
sph(.13,MT.satin,null,[s*.15,.68,.08],[.75,.55,1.55]);
add(new THREE.BoxGeometry(.11,.15,.11),MT.dark,null,[s*.14,.64,-.06]);
// v1.5 粗跟綁帶短靴：正面一排交叉的鞋帶和銀色鞋帶孔
if(!CS){for(let y=.8;y<1.08;y+=.07){const z=.083;[-1,1].forEach(k=>sph(.011,MT.silver,null,[s*.135+k*.035,y,z]));if(y+.07<1.1)[-1,1].forEach(k=>cyl(V(s*.135+k*.035,y,z+.006),V(s*.135-k*.035,y+.07,z+.006),.008,.008,MT.dark));}}});
const aH=v=>.78+.28*v,aY=v=>3.37-v*(3.37-2.7);
if(!CS){
add(surf(56,20,(u,v)=>{const ph=(u*2-1)*aH(v),y=aY(v);return P3(SK(ph,y)+.06,ph,y);}),MT.white);
add(surf(100,5,(u,w)=>{const ph=(u*2-1)*(aH(1)+.07),y=2.72-w*.17;return P3(SK(ph,2.7)+.065+w*.06+Math.sin(u*80)*.018*w,ph,y);}),MT.lace);
[-1,1].forEach(s=>add(surf(5,44,(w,v)=>{const ph=s*(aH(v)+w*.075),y=aY(v);return P3(SK(ph,y)+.062+Math.sin(v*64)*.013*w,ph,y);}),MT.lace));
}
const tX=[[3.3,.38],[3.9,.39],[4.2,.47],[4.5,.53],[4.7,.55],[4.82,.47],[4.92,.26],[5.0,.13]],tZ=[[3.3,.3],[3.9,.29],[4.2,.33],[4.5,.35],[4.7,.32],[4.82,.27],[4.92,.18],[5.0,.12]];
add(surf(64,34,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.0-v*1.7;return[interp(tX,y)*Math.sin(ph),y,interp(tZ,y)*Math.cos(ph)];}),CS?MT.skin:MT.white);
[-1,1].forEach(s=>sph(.28,CS?MT.satin:MT.white,null,[s*.21,4.42,.22],[1,.95,.95]));
if(!CS){
const cX=[[3.36,.56],[3.42,.5],[3.55,.445],[3.8,.415],[4.0,.44],[4.06,.45]],cZ=[[3.36,.555],[3.42,.48],[3.55,.385],[3.8,.335],[4.0,.35],[4.06,.36]];
add(surf(64,14,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=4.06-v*.7;return[interp(cX,y)*Math.sin(ph),y,interp(cZ,y)*Math.cos(ph)];}),MT.satin);
const gr=[];for(let y=3.52;y<=3.99;y+=.067){[-1,1].forEach(s=>{const p=V(s*.05,y,interp(cZ,y)+.004);sph(.014,MT.silver,null,[p.x,p.y,p.z]);});gr.push(y);}
for(let i=0;i+1<gr.length;i++)[-1,1].forEach(s=>cyl(V(s*.05,gr[i],interp(cZ,gr[i])+.008),V(-s*.05,gr[i+1],interp(cZ,gr[i+1])+.008),.007,.007,MT.lace));
for(let y=4.82;y>=4.02;y-=.055){const dy=(y-4.42)/.95,q=.0343-dy*dy,z=Math.max(interp(tZ,y)+.025,q>0?.22+.95*Math.sqrt(q)+.012:0);sph(.026,MT.lace,null,[0,y,z],[1.9,.5,.45]);}
add(surf(48,4,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=4.86+v*.15;return[(.2-.05*v)*Math.sin(ph),y,(.18-.04*v)*Math.cos(ph)];}),MT.white);
bow(V(0,4.87,.25),V(0,.15,1),.85,MT.black);
[-1,1].forEach(s=>{const pts=[V(s*.39,3.98,.24),V(s*.45,4.3,.4),V(s*.45,4.6,.33),V(s*.41,4.85,.1),V(s*.39,4.84,-.13),V(s*.38,4.5,-.3),V(s*.38,3.98,-.24)];
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.round(40*Q)+6,.027,6,false),MT.black);});
bow(V(0,3.44,.51),V(0,-.1,1),1.15,MT.satin);
[-1,1].forEach(s=>add(surf(4,18,(w,v)=>{const ph=s*(.05+.09*v+w*.07),y=3.38-v*.5;return P3(SK(ph,y)+.1,ph,y);}),MT.satin));
bow(V(0,3.6,-.46),V(0,0,-1),2.3,MT.white);sph(.075,MT.white,null,[0,3.6,-.5],[1.2,1,.7]);
[-1,1].forEach(s=>add(surf(5,34,(w,v)=>{const ph=Math.PI+s*(.1+.16*v+w*.15),y=3.48-v*1.0+Math.sin(v*3)*.03;return P3(SK(ph,Math.max(y,HEM))+.05+.03*v,ph,y);}),MT.white));
(function(){const ph=.42,y=2.86,r=SK(ph,y)+.05;bow(V(r*Math.sin(ph),y,r*Math.cos(ph)),V(Math.sin(ph),0,Math.cos(ph)),.55,MT.black);})();
}else{
// 購物日：黑色短版小可愛（三顆鈕扣）、下緣一圈蕾絲、露出腰；外罩黑色薄紗蕾絲長袖；O 環頸圈
const zc=y=>{const dy=(y-4.42)/.95,q=.0343-dy*dy;return Math.max(interp(tZ,y)+.025,q>0?.22+.95*Math.sqrt(q)+.012:0);};
add(surf(64,14,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=4.6-v*.86;return[(interp(tX,y)+.018)*Math.sin(ph),y,(interp(tZ,y)+.018)*Math.cos(ph)];}),MT.satin);
add(surf(64,3,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.74-v*.1;return[(interp(tX,y)+.022)*Math.sin(ph),y,(interp(tZ,y)+.022)*Math.cos(ph)];}),SHEER);
ring(V(0,3.63,0),UP,1,.012,MT.black).scale.set(interp(tX,3.63)+.022,interp(tZ,3.63)+.022,1);
[3.86,4.04,4.22].forEach(y=>sph(.024,M('#8a8a94'),null,[0,y,zc(y)+.01]));
[-1,1].forEach(s=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*.2,4.62,.36),V(s*.3,4.93,.14),V(s*.31,4.95,-.12),V(s*.24,4.55,-.33)]),Math.round(20*Q)+4,.012,5,false),MT.black));
add(surf(64,20,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.02-v*.66;return[(interp(tX,y)+.03)*Math.sin(ph),y,(interp(tZ,y)+.03)*Math.cos(ph)];}),SHEER);
sph(.015,M('#c89a88'),null,[0,3.52,interp(tZ,3.52)-.004],[1,1.4,.5]);
ring(V(0,5.06,0),UP,.106,.02,MT.black);ring(V(0,4.99,.118),V(0,0,1),.03,.007,MT.silver);}
[-1,1].forEach(s=>{const Sh=V(s*.56,4.66,0),E=V(s*.72,3.88,-.03),Wr=V(s*.84,3.2,.07);
if(!CS){sph(.205,MT.satin,null,[s*.6,4.58,0],[1,1.05,1.05]);
// v1.5 肩上的白色荷葉邊：從前面繞過肩膀到背後
for(let k=0;k<=10;k++){const a=(k/10-.5)*2.6,p=V(s*(.47+.05*Math.cos(a)),4.66+.2*Math.cos(a),.36*Math.sin(a));sph(.05,MT.lace,null,p.toArray(),[1.3,.55,1]).rotation.z=-s*.6;}}else{sph(.1,MT.skin,null,[Sh.x,Sh.y,Sh.z]);sph(.12,SHEER,null,[Sh.x,Sh.y,Sh.z]);}
cyl(Sh,E,.085,.07,MT.skin);sph(.07,MT.skin,null,[E.x,E.y,E.z]);cyl(E,Wr,.068,.052,MT.skin);
if(CS){cyl(Sh,E,.1,.086,SHEER);sph(.086,SHEER,null,[E.x,E.y,E.z]);cyl(E,L(E,Wr,.95),.084,.068,SHEER);ring(L(E,Wr,.95),Wr.clone().sub(E),.068,.014,MT.black);}
if(!CS){const bp=L(Sh,E,.33),ad=E.clone().sub(Sh);ring(bp,ad,.11,.03,MT.lace);ring(L(Sh,E,.29),ad,.115,.022,MT.lace);bow(bp.clone().add(V(s*.1,0,0)),V(s,0,.2),.3,MT.black);
const fd=Wr.clone().sub(E);cyl(L(E,Wr,.72),L(E,Wr,1.0),.08,.088,MT.white);ring(L(E,Wr,1.0),fd,.088,.018,MT.lace);ring(L(E,Wr,.86),fd,.087,.014,MT.black);bow(L(E,Wr,.86).add(V(s*.085,0,0)),V(s,0,.3),.26,MT.black);}
const hd=Wr.clone().sub(E).normalize(),hp=Wr.clone().add(hd.clone().multiplyScalar(.1)),h=sph(.072,MT.skin,null,[hp.x,hp.y,hp.z],[.62,1.35,1]);h.quaternion.setFromUnitVectors(UP,hd);
sph(.03,MT.skin,null,[hp.x-s*.01,hp.y+.03,hp.z+.05],[1,1.6,1]);
if(RD){const gg=revolver(fig);gg.position.set(hp.x+s*.02,hp.y-.02,hp.z+.04);gg.rotation.set(.85,s*.12,0);}});
// 萬全準備：斜掛的皮槍帶，一圈黃銅子彈，兩側空槍套
if(RD){const BT=M('#5a3620'),BR=M('#c9a54a'),bc=V(0,3.3,0),bd=V(.12,1,0).normalize();ring(bc,bd,.6,.035,BT).scale.z=1.12;
for(let i=0;i<22;i++){const a=-Math.PI*.95+i/21*Math.PI*1.9,x=Math.sin(a)*.62,z=Math.cos(a)*.67,y=3.3-x*.12+.012;add(new THREE.CylinderGeometry(.013,.013,.06,6),BR,null,[x,y,z]);}
add(new THREE.BoxGeometry(.13,.1,.03),BR,null,[0,3.3,.68]);
[-1,1].forEach(s=>{const hx=s*.66,hy=3.12-s*.06;const hl=add(new THREE.BoxGeometry(.1,.34,.14),BT,null,[hx,hy,.12]);hl.rotation.z=s*.12;add(new THREE.BoxGeometry(.11,.05,.15),M('#3e2414'),null,[hx+s*.01,hy+.16,.12]);});
// 血跡：圍裙和裙子前面、胸前、左邊袖子、右手腕
const sk=(ph,y)=>{const r=SK(ph,y)+.012;return[V(...P3(r,ph,y)),V(Math.sin(ph),.35,Math.cos(ph))];},bo=(ph,y)=>[V(interp(tX,y)*Math.sin(ph),y,interp(tZ,y)*Math.cos(ph)),V(Math.sin(ph)*.6,.15,Math.cos(ph))];
[[sk(-.35,2.95),.15,1,.6],[sk(.5,2.75),.12,2,2.2],[sk(.12,3.18),.08,3,1.2],[sk(-.9,2.7),.1,4,3.4],[sk(1.2,3.0),.09,9,.3],[sk(-.05,2.68),.07,19,2.8],[sk(.85,3.2),.07,20,1.6],[bo(.3,4.45),.12,5,.9],[bo(-.25,4.2),.08,6,2.6],[bo(-.05,4.68),.055,21,.2]].forEach(q=>splat(q[0][0],q[0][1],q[1],q[2],q[3]));
splat(V(.64,4.55,.17),V(.45,.2,1),.09,7,.4);splat(V(-.8,3.42,.14),V(-.2,0,1),.055,8,1.9);splat(V(.8,3.45,.14),V(.2,0,1),.05,22,1.2);splat(V(.24,1.55,.15),V(0,0,1),.06,23,2.2);}
cyl(V(0,4.8,0),V(0,5.28,-.02),.1,.095,MT.skin);
const hg=new THREE.Group();hg.position.set(0,5.45,0);fig.add(hg);
sph(.4,MT.skin,hg,[0,0,0],[.9,1,.93]);sph(.3,MT.skin,hg,[0,-.13,.04],[.8,.88,.86]);
(function(){const W=1024,Hh=720,c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';
[[770,415],[255,415]].forEach(p=>{const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],100);g.addColorStop(0,'rgba(255,120,135,.5)');g.addColorStop(1,'rgba(255,120,135,0)');x.fillStyle=g;x.beginPath();x.ellipse(p[0],p[1],115,72,0,0,7);x.fill();
x.strokeStyle='rgba(215,85,105,.5)';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(p[0]-38+i*26,p[1]+13);x.lineTo(p[0]-22+i*26,p[1]-13);x.stroke();}});
const ex=735,ey=268;x.save();x.translate(725,300);x.scale(1.45,1.45);x.translate(-ex,-ey);
x.save();x.beginPath();x.moveTo(ex-100,ey+10);x.quadraticCurveTo(ex-20,ey-48,ex+96,ey-18);x.quadraticCurveTo(ex+62,ey+56,ex-100,ey+10);x.closePath();x.fillStyle='#fbf8f5';x.fill();x.clip();
const ig=x.createLinearGradient(0,ey-55,0,ey+52);ig.addColorStop(0,'#34323c');ig.addColorStop(.5,'#7f7c89');ig.addColorStop(1,'#cdc8d0');x.fillStyle=ig;x.beginPath();x.ellipse(ex+6,ey+4,44,54,0,0,7);x.fill();
x.strokeStyle='#26242c';x.lineWidth=5;x.stroke();
x.fillStyle='#18171e';x.beginPath();x.ellipse(ex+6,ey+2,17,25,0,0,7);x.fill();
const sg2=x.createLinearGradient(0,ey-50,0,ey-5);sg2.addColorStop(0,'rgba(40,30,55,.55)');sg2.addColorStop(1,'rgba(40,30,55,0)');x.fillStyle=sg2;x.fillRect(ex-110,ey-60,230,60);
x.fillStyle='#ffffff';x.beginPath();x.ellipse(ex+22,ey-12,11,9,0,0,7);x.fill();x.beginPath();x.arc(ex-14,ey+26,5,0,7);x.fill();
x.restore();
x.fillStyle='#15131b';x.beginPath();x.moveTo(ex-106,ey+12);x.quadraticCurveTo(ex-20,ey-56,ex+98,ey-21);x.lineTo(ex+122,ey-34);x.lineTo(ex+102,ey-6);x.quadraticCurveTo(ex-20,ey-38,ex-106,ey+12);x.fill();
x.strokeStyle='#3a3340';x.lineWidth=3.5;x.beginPath();x.moveTo(ex-45,ey+36);x.quadraticCurveTo(ex+30,ey+42,ex+82,ey+20);x.stroke();
x.strokeStyle='rgba(125,80,82,.6)';x.lineWidth=3;x.beginPath();x.moveTo(ex-78,ey-32);x.quadraticCurveTo(ex-10,ey-72,ex+92,ey-46);x.stroke();
x.strokeStyle='#2a2c3e';x.lineWidth=7;x.beginPath();x.moveTo(ex-78,ey-110);x.quadraticCurveTo(ex,ey-136,ex+92,ey-116);x.stroke();x.restore();
x.strokeStyle='rgba(170,108,98,.75)';x.lineWidth=4;x.beginPath();x.moveTo(522,412);x.quadraticCurveTo(533,430,519,437);x.stroke();
x.strokeStyle='#8a3d4a';x.lineWidth=6;x.beginPath();x.moveTo(482,528);x.quadraticCurveTo(526,556,584,520);x.stroke();
x.lineWidth=4;x.beginPath();x.moveTo(584,520);x.lineTo(594,509);x.stroke();
x.fillStyle='rgba(205,115,125,.35)';x.beginPath();x.ellipse(532,551,24,7,0,0,7);x.fill();
const t=new THREE.CanvasTexture(c);
const fm=new THREE.MeshToonMaterial({map:t,gradientMap:gd,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const fc=add(new THREE.SphereGeometry(.4015,64,40,Math.PI/2-.9,1.8,1.2,1.15),fm,hg,[0,0,0],[.9,1,.93]);fc.renderOrder=2;})();
[-1,1].forEach(s=>{const d=V(s*.9,.32,-.28).normalize(),b=V(s*.33,-.02,-.03),c=add(new THREE.ConeGeometry(.095,.5,Math.round(16*Q)+4),MT.skin,hg);c.position.copy(b.clone().add(d.clone().multiplyScalar(.25)));c.quaternion.setFromUnitVectors(UP,d);c.scale.set(1,1,.6);
// v1.5 水滴形耳墜：耳垂下一個銀色小環，垂著一顆淺灰的水滴
const lb=b.clone().add(d.clone().multiplyScalar(.2)).add(V(0,-.05,0));ring(lb,V(s,0,0),.02,.006,MT.silver,hg);cyl(V(lb.x,lb.y-.02,lb.z),V(lb.x,lb.y-.07,lb.z),.006,.006,MT.silver,hg);sph(.038,M('#34323e'),hg,[lb.x,lb.y-.11,lb.z],[1,1.5,1]);sph(.016,MT.silver,hg,[lb.x,lb.y-.07,lb.z]);});
add(new THREE.SphereGeometry(.43,Math.round(48*Q)+6,Math.round(24*Q)+4,0,Math.PI*2,0,1.42),MT.hair,hg,[0,.02,-.02],[.95,1,1]);
const bobR=[[-.5,.465],[-.25,.5],[0,.475],[.2,.43],[.32,.32]];
add(surf(90,24,(u,v)=>{const a=.95+u*(2*Math.PI-1.9),yb=-.48+.05*Math.sin(a*11)+.03*Math.sin(a*23),y=.32+(yb-.32)*v,r=interp(bobR,y);return[r*Math.sin(a),y,r*Math.cos(a)-.01];}),MT.hair,hg);
function shell(aA,aB,eT,ebf,rf,nu,nv){return add(surf(nu,nv,(u,v)=>{const a=aA+(aB-aA)*u,eb=ebf(a),e=eT+(eb-eT)*v,r=rf(e,a);return[r*Math.sin(a)*Math.cos(e),.02+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),MT.hair,hg);}
const jag=a=>.06*Math.abs(Math.sin(a*12));
shell(-1.35,.26,1.3,a=>(a<-.18?-.5-.3*((-.18-a)/1.17):-.5+(a+.18)/.44*.8)-jag(a),(e,a)=>.438+.03*Math.min(1,Math.max(0,(.6-e)/1.1)),64,30);
shell(.2,1.02,1.3,a=>.24+.06*Math.abs(Math.sin(a*13))-.1*((a-.2)/.82),(e,a)=>.437+.012*Math.min(1,Math.max(0,(.8-e))),40,20);
if(!CS)(function(){const hd=new THREE.Group();hd.position.set(0,-.01,.05);hd.rotation.x=.12;hg.add(hd);const bR=t=>.44+.055*Math.abs(Math.sin(t));
add(surf(80,2,(u,w)=>{const t=(u*2-1)*1.3,r=bR(t)+.004;return[r*Math.sin(t),r*Math.cos(t),(w-.5)*.06];}),MT.black,hd);
add(surf(140,6,(u,w)=>{const t=(u*2-1)*1.3,r=bR(t)+.008+w*.085;return[r*Math.sin(t),r*Math.cos(t),.012+Math.sin(u*60)*.025*w];}),MT.lace,hd);})();

DEF=_pd;return fig;}
// ===== 主人的棋子 =====
function buildM(){const mg=new THREE.Group();const _pd=DEF;DEF=mg;const RS=OUTFIT.m==='resort',RD=OUTFIT.m==='ready';
add(new THREE.LatheGeometry(baseP.map(p=>new THREE.Vector2(p[0],p[1])),Math.round(72*Q)+8),MT.lacq);
add(new THREE.CircleGeometry(1.25,Math.round(64*Q)+8),M('#1e2a4a'),null,[0,.562,0]).rotation.x=-Math.PI/2;
[[.18,1.625,.03],[.505,1.3,.024]].forEach(q=>{add(new THREE.TorusGeometry(q[1],q[2],8,Math.round(72*Q)+8),MT.gold,null,[0,q[0],0]).rotation.x=Math.PI/2;});
(function(){const fig=mg;const gd2=new THREE.DataTexture(new Uint8Array([150,180,205]),3,1,THREE.LuminanceFormat);gd2.minFilter=gd2.magFilter=THREE.NearestFilter;gd2.needsUpdate=true;
const MM={skin:new THREE.MeshToonMaterial({color:'#eec3a8',gradientMap:gd2,side:THREE.DoubleSide}),hair:M('#c9a97c'),hairD:M('#a8875c'),coat:M('#b89a6e'),coatD:M('#9a7e56'),lining:M('#5a4030'),knit:M('#2f2a3a'),pants:M('#3b2c26'),shoe:M('#2e1f16'),btn:M('#2a211b')};
if(!RS){
// 鞋與褲子
[-1,1].forEach(s=>{sph(.14,MM.shoe,null,[s*.17,.66,.1],[.85,.6,1.7]);cyl(V(s*.18,3.0,0),V(s*.17,.74,.02),.16,.125,MM.pants);});
// 高領毛衣（身體）
const kX=[[2.9,.38],[3.6,.39],[4.2,.45],[4.6,.5],[4.85,.46],[5.0,.2]],kZ=[[2.9,.29],[3.6,.29],[4.2,.32],[4.6,.33],[4.85,.29],[5.0,.17]];
add(surf(48,24,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.0-v*2.1;return[interp(kX,y)*Math.sin(ph),y,interp(kZ,y)*Math.cos(ph)];}),MM.knit);
add(surf(32,8,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.3-v*.38,r=.175+.008*Math.sin(ph*16);return[r*Math.sin(ph),y,r*.95*Math.cos(ph)];}),MM.knit);
// 風衣
const cX=[[1.75,.66],[2.4,.58],[3.0,.52],[3.5,.5],[4.0,.53],[4.5,.58],[4.75,.6],[4.9,.5],[5.02,.28]],cZ=[[1.75,.5],[2.4,.44],[3.0,.38],[3.5,.37],[4.0,.39],[4.5,.41],[4.75,.39],[4.9,.32],[5.02,.2]];
const gP=[[1.75,.42],[2.4,.2],[2.8,.05],[3.4,.05],[3.9,.26],[4.4,.3],[4.8,.22],[5.02,.2]];
const cfold=(ph,y)=>y<3?.03*Math.sin(ph*7+1)*Math.min(1,(3-y)/1.2):0;
const CP=(ph,y,dr)=>{const k=1+(dr||0);return[(interp(cX,y)+cfold(ph,y))*k*Math.sin(ph),y,(interp(cZ,y)+cfold(ph,y))*k*Math.cos(ph)];};
add(surf(90,40,(u,v)=>{const y=5.02-v*3.27,g=interp(gP,y),ph=g+u*(2*Math.PI-2*g);return CP(ph,y);}),MM.coat);
add(surf(60,26,(u,v)=>{const y=5.0-v*3.23,g=interp(gP,y)+.02,ph=g+u*(2*Math.PI-2*g);return CP(ph,y,-.035);}),MM.lining);
// 翻領
[-1,1].forEach(s=>add(surf(10,16,(w,v)=>{const y=4.95-v*1.0,g=interp(gP,y),lw=.46*Math.pow(1-v,.8)*(v<.08?.6+5*v:1),ph=s*(g+w*lw);return CP(ph,y,.04+.03*w);}),MM.coatD));
// 立領
add(surf(40,4,(u,v)=>{const ph=.55+u*(2*Math.PI-1.1),y=4.9+v*.3,r=.3+.05*v;return[r*1.05*Math.sin(ph),y,r*.88*Math.cos(ph)];}),MM.coat);
// 鈕扣
[[.1,3.3],[.1,2.9],[.32,3.78]].forEach(b=>{const p=CP(b[0],b[1],.02);sph(.045,MM.btn,null,p);});
// 背後：半截腰帶與開衩
(function(){const y=3.2,z=-interp(cZ,y)-.015;add(new THREE.BoxGeometry(.62,.1,.03),MM.coatD,null,[0,y,z]);[-1,1].forEach(s=>sph(.035,MM.btn,null,[s*.26,y,z-.02]));
add(new THREE.BoxGeometry(.018,.7,.01),MM.lining,null,[0,2.1,-interp(cZ,2.1)-.01]);})();
// 肩章與袖子（雙手插在口袋）
[-1,1].forEach(s=>{const Sh=V(s*.56,4.7,0),E=V(s*.67,3.85,-.06),Wr=V(s*.47,3.05,.2);
sph(.2,MM.coat,null,[s*.56,4.72,0],[1,1.05,1.1]);
const ep=add(new THREE.BoxGeometry(.32,.035,.11),MM.coatD,null,[s*.44,4.94,0]);ep.rotation.z=-s*.42;sph(.03,MM.btn,null,[s*.32,4.99,0]);
cyl(Sh,E,.15,.13,MM.coat);sph(.13,MM.coat,null,[E.x,E.y,E.z]);cyl(E,Wr,.13,.115,MM.coat);
const fd=Wr.clone().sub(E);ring(L(E,Wr,.82),fd,.122,.02,MM.coatD);
const ph=s*1.0,pc=CP(ph,3.13,.03),fl=add(new THREE.BoxGeometry(.32,.09,.025),MM.coatD,null,pc);fl.rotation.y=ph;});
// 萬全準備：Berthier 栓動步槍斜背在背後，槍口從右肩後探出來，皮背帶斜過胸前，腰間掛彈藥盒
if(RD){const ST=M('#4a2e1c'),b0=V(-.5,2.85,-.6),b1=V(.62,6.15,-.56);rifle(b0,b1,V(-1,0,0),mg);
const sp=[];for(let i=0;i<=12;i++){const t=i/12,y=4.92-t*1.95,ph=.95-t*2.15;sp.push(V(...CP(ph,y,.07)));}
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.46,5.05,-.3)].concat(sp)),Math.round(30*Q)+6,.03,5,false),ST);
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp.slice(-1).concat([V(-.58,2.9,-.2),V(-.5,2.9,-.55)])),Math.round(12*Q)+4,.03,5,false),ST);
[-1,1].forEach(s=>{const c=V(...CP(s*.75,3.05,.06));const bx=add(new THREE.BoxGeometry(.2,.17,.09),ST,null,[c.x,c.y,c.z]);bx.rotation.y=s*.75;});
// 血跡：風衣前襟兩側、下襬、袖子、褲管
const cs=(ph,y)=>{const p=CP(ph,y,.012);return[V(...p),V(Math.sin(ph),.1,Math.cos(ph))];};
[[cs(.62,3.9),.14,11,.5],[cs(-.55,2.55),.12,12,2.5],[cs(.45,2.2),.09,13,3.6],[cs(-.85,4.15),.08,14,1.4],[cs(1.1,2.9),.09,15,.2],[cs(-.35,1.95),.07,16,2.9],[cs(.4,4.5),.07,24,1.0],[cs(-.75,3.4),.09,25,3.0],[cs(.75,1.95),.07,26,.4]].forEach(q=>splat(q[0][0],q[0][1],q[1],q[2],q[3]));
splat(V(.6,3.55,.15),V(.5,0,1),.08,17,.8);splat(V(-.6,3.6,.15),V(-.5,0,1),.06,27,2.4);splat(V(-.18,1.25,.14),V(0,0,1),.065,18,1.7);splat(V(.17,1.6,.14),V(0,0,1),.05,28,.9);}
}else{
// 夏日度假：敞開的紫色夏威夷衫、米白寬短褲、金色項鍊、黑色涼鞋，右手拿冰咖啡
const SH=new THREE.MeshToonMaterial({map:aloha(),gradientMap:gd2,side:THREE.DoubleSide}),SHO=M('#e6e0cf'),SHOd=M('#cfc8b4'),SD=M('#2a2a2c'),GD=MT.gold;
const kX=[[2.9,.38],[3.6,.39],[4.2,.45],[4.6,.5],[4.85,.46],[5.0,.2]],kZ=[[2.9,.29],[3.6,.29],[4.2,.32],[4.6,.33],[4.85,.29],[5.0,.17]];
add(surf(48,24,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.0-v*2.1;return[interp(kX,y)*Math.sin(ph),y,interp(kZ,y)*Math.cos(ph)];}),MM.skin);
// 短褲
const shX=[[2.55,.44],[2.9,.43],[3.18,.42]],shZ=[[2.55,.33],[2.9,.32],[3.18,.31]];
add(surf(48,8,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.18-v*.63;return[interp(shX,y)*Math.sin(ph),y,interp(shZ,y)*Math.cos(ph)];}),SHO);
[-1,1].forEach(s=>{cyl(V(s*.2,2.75,0),V(s*.21,1.95,.01),.215,.2,SHO);ring(V(s*.21,1.97,.01),UP,.2,.014,SHOd);
cyl(V(s*.19,2.0,0),V(s*.17,.8,.03),.115,.08,MM.skin);sph(.1,MM.skin,null,[s*.195,1.74,.03],[1,1.1,1]);sph(.1,MM.skin,null,[s*.185,1.42,-.02],[1,1.7,1]);
sph(.11,MM.skin,null,[s*.17,.68,.12],[.8,.5,1.6]);add(new THREE.BoxGeometry(.22,.05,.42),SD,null,[s*.17,.6,.12]);
[.22,.04].forEach(z=>add(new THREE.BoxGeometry(.23,.035,.06),SD,null,[s*.17,.71,z]));ring(V(s*.17,.82,.02),UP,.086,.018,SD);
cyl(V(s*.04,3.06,.33),V(s*.055,2.82,.345),.008,.008,M('#f6f4ee'));});
add(new THREE.BoxGeometry(.12,.07,.02),M('#1a1a1a'),null,[.33,2.12,.17]).rotation.y=.6;
// 夏威夷衫（前襟敞開）
const sX=[[2.72,.5],[3.1,.47],[3.6,.46],[4.0,.49],[4.5,.55],[4.75,.57],[4.9,.48],[5.02,.27]],sZ=[[2.72,.4],[3.1,.37],[3.6,.35],[4.0,.37],[4.5,.39],[4.75,.37],[4.9,.31],[5.02,.2]];
const sG=[[2.72,.16],[3.3,.12],[3.8,.2],[4.3,.36],[4.7,.48],[5.02,.5]];
const SP=(ph,y,dr)=>{const k=1+(dr||0);return[interp(sX,y)*k*Math.sin(ph),y,interp(sZ,y)*k*Math.cos(ph)];};
add(surf(90,34,(u,v)=>{const y=5.02-v*2.3,g=interp(sG,y),ph=g+u*(2*Math.PI-2*g);return SP(ph,y);}),SH);
[-1,1].forEach(s=>add(surf(8,12,(w,v)=>{const y=5.0-v*.75,g=interp(sG,y),lw=.34*Math.pow(1-v,.9),ph=s*(g+w*lw);return SP(ph,y,.035+.02*w);}),SH));
add(surf(40,3,(u,v)=>{const ph=.6+u*(2*Math.PI-1.2),y=4.96+v*.14,r=.29+.04*v;return[r*1.05*Math.sin(ph),y,r*.88*Math.cos(ph)];}),SH);
[2.95,3.3].forEach(y=>sph(.03,M('#e8e2d4'),null,SP(interp(sG,y)+.05,y,.02)));
// 金色項鍊與牌子
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.15,5.12,-.05),V(-.17,4.95,.12),V(-.08,4.68,.335),V(0,4.6,.345),V(.08,4.68,.335),V(.17,4.95,.12),V(.15,5.12,-.05)]),Math.round(30*Q)+6,.012,5,false),GD);
add(new THREE.BoxGeometry(.06,.11,.015),GD,null,[0,4.5,.345]);
// 手臂：短袖，右手（s=-1）拿冰咖啡，左手自然垂下
[-1,1].forEach(s=>{const Sh=V(s*.56,4.7,0),E=s<0?V(-.7,3.9,-.02):V(.68,3.88,-.04),Wr=s<0?V(-.7,3.55,.5):V(.72,3.1,.05);
sph(.2,SH,null,[s*.56,4.72,0],[1,1.05,1.1]);const se=L(Sh,E,.6);cyl(Sh,se,.17,.15,SH);ring(se,E.clone().sub(Sh),.15,.016,SH);
cyl(Sh,E,.095,.08,MM.skin);sph(.08,MM.skin,null,[E.x,E.y,E.z]);cyl(E,Wr,.078,.06,MM.skin);
const hd=Wr.clone().sub(E).normalize(),hp=Wr.clone().add(hd.clone().multiplyScalar(.09)),h=sph(.085,MM.skin,null,[hp.x,hp.y,hp.z],[.75,1.3,1]);h.quaternion.setFromUnitVectors(UP,hd);
if(s<0){const cp=V(hp.x+.02,hp.y+.06,hp.z+.1),cg=new THREE.MeshBasicMaterial({color:'#e8f0f2',transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
add(new THREE.CylinderGeometry(.1,.085,.32,Math.round(18*Q)+6,1,true),M('#3a2214'),null,[cp.x,cp.y-.03,cp.z]);
add(new THREE.CylinderGeometry(.13,.105,.46,Math.round(18*Q)+6,1,true),cg,null,[cp.x,cp.y,cp.z]);add(new THREE.CircleGeometry(.105,14),cg,null,[cp.x,cp.y-.23,cp.z]).rotation.x=Math.PI/2;
ring(V(cp.x,cp.y+.23,cp.z),UP,.13,.012,M('#d8e0e2'));sph(.05,M('#8ac0c8'),null,[cp.x,cp.y,cp.z+.115],[1,1,.2]);cyl(V(cp.x-.03,cp.y-.1,cp.z),V(cp.x-.06,cp.y+.5,cp.z-.02),.012,.012,MT.black);}});
}
// 脖子與頭
cyl(V(0,5.1,0),V(0,5.45,-.02),.1,.095,MM.skin);
const hg=new THREE.Group();hg.position.set(0,5.7,0);hg.rotation.set(.05,0,.07);fig.add(hg);
sph(.4,MM.skin,hg,[0,0,0],[.88,1,.93]);sph(.3,MM.skin,hg,[0,-.15,.04],[.8,.86,.86]);
[-1,1].forEach(s=>sph(.09,MM.skin,hg,[s*.35,-.04,-.02],[.4,.75,.6]));
// 臉（印刷五官）
(function(){const W=1024,Hh=720,c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';
function eye(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s*1.5,1.5);
x.save();x.beginPath();x.moveTo(-74,8);x.quadraticCurveTo(-10,-34,74,-8);x.quadraticCurveTo(40,34,-74,8);x.closePath();x.fillStyle='#fbf8f5';x.fill();x.clip();
const ig=x.createLinearGradient(0,-40,0,34);ig.addColorStop(0,'#2e2340');ig.addColorStop(.55,'#7a5aa8');ig.addColorStop(1,'#c3a8e6');x.fillStyle=ig;x.beginPath();x.ellipse(4,2,30,36,0,0,7);x.fill();
x.strokeStyle='#241c30';x.lineWidth=4;x.stroke();x.fillStyle='#1a1424';x.beginPath();x.ellipse(4,0,12,18,0,0,7);x.fill();
const sh=x.createLinearGradient(0,-36,0,0);sh.addColorStop(0,'rgba(40,28,40,.6)');sh.addColorStop(1,'rgba(40,28,40,0)');x.fillStyle=sh;x.fillRect(-80,-40,160,40);
x.fillStyle='#ffffff';x.beginPath();x.ellipse(15,-10,8,6,0,0,7);x.fill();x.beginPath();x.arc(-8,16,3.5,0,7);x.fill();x.restore();
x.fillStyle='#2a2018';x.beginPath();x.moveTo(-80,10);x.quadraticCurveTo(-10,-40,78,-10);x.lineTo(90,-18);x.lineTo(80,-2);x.quadraticCurveTo(-10,-26,-80,10);x.fill();
x.strokeStyle='rgba(60,44,40,.7)';x.lineWidth=3;x.beginPath();x.moveTo(-40,26);x.quadraticCurveTo(20,30,64,14);x.stroke();
x.strokeStyle='rgba(120,80,70,.5)';x.lineWidth=3;x.beginPath();x.moveTo(-60,-22);x.quadraticCurveTo(0,-54,74,-36);x.stroke();
x.strokeStyle='#7a5a38';x.lineWidth=10;x.beginPath();x.moveTo(-70,-70);x.quadraticCurveTo(-5,-80,80,-64);x.stroke();x.restore();}
eye(694,300,1);eye(330,300,-1);
x.strokeStyle='rgba(165,105,90,.7)';x.lineWidth=4;x.beginPath();x.moveTo(520,395);x.quadraticCurveTo(532,428,514,436);x.stroke();
x.strokeStyle='#8f5a52';x.lineWidth=5;x.beginPath();x.moveTo(478,530);x.quadraticCurveTo(512,538,548,526);x.stroke();
x.fillStyle='rgba(220,140,130,.18)';[[260,420],[764,420]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],80,40,0,0,7);x.fill();});
const t=new THREE.CanvasTexture(c);
const fc=add(new THREE.SphereGeometry(.4015,64,40,Math.PI/2-.9,1.8,1.2,1.15),new THREE.MeshToonMaterial({map:t,gradientMap:gd2,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),hg,[0,0,0],[.88,1,.93]);fc.renderOrder=2;})();
// 頭髮：淺棕色短髮、亂翹、瀏海稍微遮住左眼
add(new THREE.SphereGeometry(.44,Math.round(48*Q)+6,Math.round(24*Q)+4,0,Math.PI*2,0,1.5),MM.hair,hg,[0,.03,-.02],[.94,1,1]);
const bR=[[-.34,.4],[-.15,.435],[.1,.445],[.3,.39]];
add(surf(70,16,(u,v)=>{const a=1.05+u*(2*Math.PI-2.1),yb=-.3+.05*Math.sin(a*9)+.12*Math.pow(Math.abs(Math.cos(a)),2)*0,y=.3+(yb-.3)*v,r=interp(bR,y);return[r*Math.sin(a),y,r*Math.cos(a)-.02];}),MM.hair,hg).scale.x=.92;
function shell(aA,aB,eT,ebf,rf,nu,nv,mat){return add(surf(nu,nv,(u,v)=>{const a=aA+(aB-aA)*u,eb=ebf(a),e=eT+(eb-eT)*v,r=rf(e,a);return[r*Math.sin(a)*Math.cos(e),.03+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),mat||MM.hair,hg);}
const bang=a=>.25-.12*Math.abs(Math.sin(a*6.5))-.33*Math.exp(-Math.pow((a-.32)/.13,2))-.08*Math.exp(-Math.pow((a+.35)/.1,2))-.55*Math.max(0,Math.min(1,(Math.abs(a)-.85)/.4));
shell(-1.35,1.35,1.35,bang,(e,a)=>.44+.025*Math.max(0,Math.min(1,(.7-e)/1.2)),80,30).scale.x=.92;
[[0,.4,-.05,.35],[.18,.38,.1,.5],[-.2,.36,-.15,-.4],[.05,.33,-.3,.1],[-.1,.25,.38,-.2]].forEach(q=>{const c=add(new THREE.ConeGeometry(.07,.26,5),q[3]>.3?MM.hairD:MM.hair,hg,[q[0],q[1],q[2]]);c.rotation.set(-.9+q[2]*-1.5,0,q[3]);});
})();
DEF=_pd;return mg;}
// ===== 夥伴與怪物的棋子 =====
const BM=c=>new THREE.MeshBasicMaterial({color:c});
function pBase(k,vel){const L2=baseP.map(p=>new THREE.Vector2(p[0]*k,p[1]));add(new THREE.LatheGeometry(L2,Math.round(72*Q)+8),MT.lacq);
add(new THREE.CircleGeometry(1.25*k,Math.round(64*Q)+8),M(vel),null,[0,.562,0]).rotation.x=-Math.PI/2;
[[.18,1.625*k,.03],[.505,1.3*k,.024]].forEach(q=>{add(new THREE.TorusGeometry(q[1],q[2],8,Math.round(72*Q)+8),MT.gold,null,[0,q[0],0]).rotation.x=Math.PI/2;});}
function piece(fn){const g=new THREE.Group();const _pd=DEF;DEF=g;g.userData.tick=fn(g)||null;DEF=_pd;return g;}
// 狗狗：柴犬色的中型犬，紅項圈
function buildDog(){return piece(g=>{pBase(.85,'#2f5a3a');const C=M('#c98a4b'),Wt=M('#f3ece0'),K=M('#1b1b22');
sph(.5,C,null,[0,1.6,0],[.9,.85,1.45]);sph(.38,Wt,null,[0,1.55,.5],[.85,.9,.7]);sph(.36,Wt,null,[0,1.37,0],[.95,.5,1.5]);
[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>{const x=q[0]*.24,z=q[1]*.45;cyl(V(x,1.45,z),V(x,.68,z+.04),.16,.13,C);sph(.15,Wt,null,[x,.66,z+.1],[1,.6,1.3]);});
cyl(V(0,1.78,.5),V(0,2.06,.7),.24,.21,C);sph(.22,Wt,null,[0,1.9,.68],[.9,1,.7]);
ring(V(0,1.96,.62),V(0,.55,.35),.22,.045,M('#b8323a'));sph(.06,MT.gold,null,[0,1.82,.8]);
const hd=new THREE.Group();hd.position.set(0,2.22,.8);g.add(hd);
sph(.33,C,hd,[0,0,0],[1,.95,1.05]);sph(.2,Wt,hd,[0,-.12,.26],[.95,.75,1.25]);sph(.065,K,hd,[0,-.05,.5]);
[-1,1].forEach(s=>{sph(.05,K,hd,[s*.14,.07,.28]);sph(.018,BM('#ffffff'),hd,[s*.14+.015,.09,.32]);
const e=add(new THREE.ConeGeometry(.12,.3,4),C,hd,[s*.19,.33,-.02]);e.rotation.z=-s*.28;sph(.1,Wt,hd,[s*.2,-.05,.12],[.6,.5,.6]);});
const tl=new THREE.Group();tl.position.set(0,1.95,-.7);g.add(tl);const tr=add(new THREE.TorusGeometry(.2,.08,6,12,Math.PI*1.4),C,tl);tr.rotation.y=Math.PI/2;tr.rotation.x=-.3;
return t=>{tl.rotation.y=Math.sin(t*9)*.35;hd.rotation.x=Math.sin(t*1.3)*.06;};});}
// 烏鴉：停在樹樁上
function buildCrow(){return piece(g=>{pBase(.75,'#2f5a3a');const B=M('#20222e'),Wg=M('#2e3448'),Wd=M('#5a3f2a'),Gy=M('#3a3a40');
cyl(V(0,.56,0),V(0,1.35,0),.4,.36,Wd);add(new THREE.CircleGeometry(.36,10),M('#a07850'),null,[0,1.351,0]).rotation.x=-Math.PI/2;
const bd=new THREE.Group();bd.position.set(0,1.37,0);bd.scale.setScalar(.7);g.add(bd);
sph(.42,B,bd,[0,.62,0],[.75,.82,1.2]).rotation.x=-.35;sph(.3,M('#262a38'),bd,[0,.5,.22],[.8,.8,.7]);
[-1,1].forEach(s=>{const w=sph(.36,Wg,bd,[s*.29,.66,-.08],[.22,.62,1.25]);w.rotation.x=-.4;
cyl(V(s*.12,.32,.05),V(s*.12,0,.1),.035,.03,Gy);const f=add(new THREE.BoxGeometry(.1,.03,.2),Gy,bd,[s*.12,.01,.16]);});
const tail=add(new THREE.BoxGeometry(.3,.05,.6),Wg,bd,[0,.38,-.6]);tail.rotation.x=-.55;
const hd=new THREE.Group();hd.position.set(0,1.15,.32);bd.add(hd);
sph(.25,B,hd,[0,0,0],[.9,.95,1.05]);const bk=add(new THREE.ConeGeometry(.08,.38,6),M('#15161c'),hd,[0,-.03,.36]);bk.rotation.x=Math.PI/2;
[-1,1].forEach(s=>{sph(.05,M('#3a3440'),hd,[s*.15,.06,.13]);sph(.02,BM('#ffffff'),hd,[s*.17,.08,.16]);});
return t=>{const k=(t%3.2)<.35?Math.sin((t%3.2)/.35*Math.PI):0;hd.rotation.x=-k*.5+Math.sin(t*.7)*.05;hd.rotation.y=Math.sin(t*.5)*.35;};});}
// 影子人：戴高帽的細長黑影，白色發光眼睛
function buildShadow(){return piece(g=>{pBase(1,'#2a0f18');const K=M('#0b0a10'),K2=M('#15131c');
const b=new THREE.Group();g.add(b);
add(new THREE.CylinderGeometry(.34,.78,3.9,12,1,true),K,b,[0,2.6,0]);
for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=add(new THREE.ConeGeometry(.16,.55+.3*((i*7)%3)/2,5),K,b,[Math.sin(a)*.66,.85,Math.cos(a)*.66]);c.rotation.x=Math.PI;}
sph(.55,K,b,[0,4.55,0],[1.1,.75,.72]);cyl(V(0,4.8,0),V(0,5.15,.05),.14,.12,K,b);
const hd=new THREE.Group();hd.position.set(0,5.45,.08);b.add(hd);sph(.36,K,hd,[0,0,0],[.85,1.1,.9]);
[-1,1].forEach(s=>add(new THREE.BoxGeometry(.11,.045,.02),BM('#f4f4ff'),hd,[s*.12,.02,.31]).rotation.z=s*.18);
add(new THREE.CylinderGeometry(.58,.58,.05,16),K2,hd,[0,.33,0]);add(new THREE.CylinderGeometry(.31,.33,.62,14),K2,hd,[0,.64,0]);
add(new THREE.CylinderGeometry(.335,.335,.08,14),M('#3a1a22'),hd,[0,.4,0]);
[-1,1].forEach(s=>{const Sh=V(s*.58,4.55,0),E=V(s*.78,3.35,.22),Hd=V(s*.7,2.2,.48);cyl(Sh,E,.11,.08,K,b);cyl(E,Hd,.08,.06,K,b);
[-1,0,1].forEach(f=>{const c=add(new THREE.ConeGeometry(.035,.45,4),K,b,[Hd.x+f*.06,Hd.y-.2,Hd.z+f*.03]);c.rotation.x=Math.PI+.15;});});
return t=>{b.position.y=Math.sin(t*1.6)*.08;b.rotation.y=Math.sin(t*.6)*.08;};});}
// 會動的人偶：大頭陶瓷娃娃，紅洋裝，紅色眼睛
function buildDoll(){return piece(g=>{pBase(.85,'#2a0f18');const Po=M('#f4ece4'),Rd=M('#8a1f2a'),Wt=M('#f3f1ec'),Hr=M('#1a1214'),K=M('#141218');
[-1,1].forEach(s=>{cyl(V(s*.16,1.7,0),V(s*.16,.72,.02),.11,.09,Wt);sph(.12,K,null,[s*.16,.66,.08],[.9,.6,1.4]);});
add(new THREE.CylinderGeometry(.36,1.0,1.55,16),Rd,null,[0,2.2,0]);ring(V(0,1.43,0),UP,.98,.06,Wt);ring(V(0,1.36,0),UP,1.0,.04,Wt);
sph(.36,Rd,null,[0,3.12,0],[1,1.05,.8]);ring(V(0,3.45,0),UP,.2,.07,Wt);
[-1,1].forEach(s=>{sph(.15,Rd,null,[s*.38,3.28,0]);cyl(V(s*.4,3.2,0),V(s*.58,2.5,.18),.1,.08,Rd);sph(.09,Po,null,[s*.6,2.4,.2]);});
const hd=new THREE.Group();hd.position.set(0,3.88,0);hd.scale.setScalar(.78);g.add(hd);const r=.6;sph(r,Po,hd,[0,0,0]);
add(new THREE.SphereGeometry(r+.05,Math.round(32*Q)+4,Math.round(24*Q)+3,0,Math.PI*2,0,Math.PI*.44),Hr,hd);
add(new THREE.CylinderGeometry(r+.05,r+.09,.75,Math.round(24*Q)+4,1,true,Math.PI*.62,Math.PI*.76),Hr,hd,[0,-.25,0]);
const zf=(x,y)=>Math.sqrt(r*r-x*x-y*y)+.012;
[-1,1].forEach(s=>{const x=s*.2,y=-.04;add(new THREE.CircleGeometry(.12,12),K,hd,[x,y,zf(x,y)]);add(new THREE.CircleGeometry(.045,8),BM('#ff3030'),hd,[x,y,zf(x,y)+.006]);});
add(new THREE.BoxGeometry(.12,.025,.01),M('#6a1a22'),hd,[0,-.3,zf(0,-.3)]);
const ck=add(new THREE.BoxGeometry(.018,.34,.01),M('#4a3a40'),hd,[.24,.18,zf(.24,.18)]);ck.rotation.z=.4;
bow(V(.32,.48,.18),V(.5,.8,.3),2.2,Rd,hd);
return t=>{const j=(t%4.1)<.12;hd.rotation.z=j?.35:Math.sin(t*.9)*.12;hd.rotation.y=Math.sin(t*.4)*.2;};});}
// 溺死者：濕長髮遮臉、駝背，腳下一灘水
function buildDrowned(){return piece(g=>{pBase(1,'#1a2a30');const Sk=M('#7c8a80'),Dr=M('#c3c8be'),Hr=M('#0c0e12'),Wa=M('#2a5a6a',{e:'#16404c'});
add(new THREE.CircleGeometry(1.15,16),Wa,null,[0,.57,.1]).rotation.x=-Math.PI/2;
const b=new THREE.Group();g.add(b);
add(new THREE.CylinderGeometry(.46,.82,3.3,12,1,true),Dr,b,[0,2.25,0]);
for(let i=0;i<8;i++){const a=i/8*Math.PI*2,c=add(new THREE.ConeGeometry(.18,.45,4),Dr,b,[Math.sin(a)*.7,.75,Math.cos(a)*.7]);c.rotation.x=Math.PI;}
sph(.5,Dr,b,[0,3.95,.12],[1.1,.7,.85]);
const hd=new THREE.Group();hd.position.set(0,4.45,.42);hd.rotation.x=.45;b.add(hd);sph(.36,Sk,hd);sph(.39,Hr,hd,[0,.05,-.02]);
add(new THREE.CylinderGeometry(.38,.56,1.9,12,1,true),Hr,hd,[0,-.9,.06]);
for(let i=0;i<6;i++){const c=add(new THREE.ConeGeometry(.07,.5,4),Hr,hd,[(i-2.5)*.14,-1.95,.3]);c.rotation.x=Math.PI;}
sph(.05,BM('#e8f0e0'),hd,[.11,-.12,.37]);
[-1,1].forEach(s=>{const Sh=V(s*.55,3.95,.18),E=V(s*.62,3.2,.55),Hd=V(s*.5,2.55,.9);cyl(Sh,E,.1,.08,Sk,b);cyl(E,Hd,.08,.06,Sk,b);
[-1,0,1].forEach(f=>{const c=add(new THREE.ConeGeometry(.03,.38,4),Sk,b,[Hd.x+f*.06,Hd.y-.18,Hd.z+.05]);c.rotation.x=Math.PI-.3;});});
const dr=[];for(let i=0;i<4;i++){const d=sph(.05,M('#5fa8c0',{e:'#2a6a80'}),g,[(i-1.5)*.35,3,.6]);dr.push(d);}
return t=>{b.rotation.z=Math.sin(t*.8)*.04;b.position.y=Math.sin(t*1.1)*.04;dr.forEach((d,i)=>{const p=((t*.6+i*.27)%1);d.position.y=3.2-p*2.6;d.visible=p<.95;});};});}
// 深淵觸手：黑色水洞裡伸出的觸手和一顆眼睛
function buildTentacle(){return piece(g=>{pBase(1.05,'#1a0f22');const P=M('#4a2a5a'),Su=M('#c9a0b8'),Hole=BM('#040308');
add(new THREE.CircleGeometry(1.15,20),Hole,null,[0,.57,0]).rotation.x=-Math.PI/2;ring(V(0,.58,0),UP,1.15,.06,M('#2a1a30'));
const T=[];const N=5;
for(let k=0;k<N;k++){const a0=k/N*Math.PI*2+.3,bx=Math.sin(a0)*.78,bz=Math.cos(a0)*.78,h=3+((k*5)%3)*.8,ph=k*1.7;
const tg=new THREE.Group();g.add(tg);
const C=v=>[bx*(1+v*.7)+.45*Math.sin(v*4+ph)*v,.5+h*v,bz*(1+v*.7)+.45*Math.cos(v*3.3+ph)*v];
add(surf(14,30,(u,v)=>{const c=C(v),r=.28*(1-v)+.035,a=u*Math.PI*2;return[c[0]+r*Math.cos(a),c[1],c[2]+r*Math.sin(a)];}),P,tg);
for(let j=1;j<7;j++){const v=j/8,c=C(v),r=.28*(1-v)+.035,o=V(bx,0,bz).normalize();sph(.05+.04*(1-v),Su,tg,[c[0]-o.x*r*.2+Math.sin(ph)*r*.9,c[1],c[2]-o.z*r*.2+Math.cos(ph)*r*.9]);}
T.push({tg,ph});}
const ey=new THREE.Group();ey.position.set(0,1.5,0);g.add(ey);sph(.5,M('#e8d890',{e:'#5a4a10'}),ey);
add(new THREE.BoxGeometry(.08,.6,.04),BM('#100808'),ey,[0,0,.5]);add(new THREE.SphereGeometry(.53,12,8,0,Math.PI*2,0,Math.PI*.33),P,ey);
return t=>{T.forEach(q=>{q.tg.rotation.y=Math.sin(t*.7+q.ph)*.18;q.tg.rotation.x=Math.sin(t*.9+q.ph)*.05;});ey.rotation.y=Math.sin(t*.5)*.6;ey.position.y=1.5+Math.sin(t*1.3)*.1;};});}
// 老鼠：坐在兩本舊書上的灰褐色小老鼠
function buildRat(){return piece(g=>{pBase(.75,'#2f5a3a');const C=M('#8a7a6e'),Cb=M('#c8b8a8'),Pk=M('#e8a0a8'),K=M('#141218');
bx(-.55,.56,-.42,.55,.8,.42,M('#6a2a2a'));bx(-.52,.58,-.39,.5,.78,.39,M('#efe6d2'));const b2=add(new THREE.BoxGeometry(.95,.2,.72),M('#2a4a6a'),null,[.02,.9,0]);b2.rotation.y=.25;add(new THREE.BoxGeometry(.9,.16,.67),M('#efe6d2'),null,[.02,.9,0]).rotation.y=.25;
const bd=new THREE.Group();bd.position.set(0,1.0,0);g.add(bd);
sph(.3,C,bd,[0,.26,-.05],[.85,.8,1.25]);sph(.2,Cb,bd,[0,.22,.18],[.8,.85,.6]);
const hd=new THREE.Group();hd.position.set(0,.42,.36);bd.add(hd);
sph(.2,C,hd,[0,0,0],[.9,.85,1]);const sn=add(new THREE.ConeGeometry(.13,.3,8),C,hd,[0,-.04,.24]);sn.rotation.x=Math.PI/2;sph(.04,Pk,hd,[0,-.04,.39]);
[-1,1].forEach(s=>{sph(.035,K,hd,[s*.09,.05,.15]);sph(.012,BM('#ffffff'),hd,[s*.1,.06,.18]);
const e=add(new THREE.CylinderGeometry(.11,.11,.025,12),C,hd,[s*.13,.17,-.02]);e.rotation.set(Math.PI/2,0,s*.4);const ei=add(new THREE.CylinderGeometry(.075,.075,.03,12),Pk,hd,[s*.13,.17,0]);ei.rotation.set(Math.PI/2,0,s*.4);
for(let k=0;k<2;k++){const w=add(new THREE.BoxGeometry(.22,.006,.006),M('#e8e0d8'),hd,[s*.14,-.04-k*.03,.28]);w.rotation.z=s*(.12-k*.25);}
sph(.06,Pk,bd,[s*.12,.02,.22],[1,.6,1.3]);sph(.07,C,bd,[s*.2,.08,-.2],[1,.7,1.4]);sph(.05,Pk,bd,[s*.1,.24,.32],[.8,.8,1]);});
const tl=new THREE.Group();tl.position.set(0,.08,-.38);bd.add(tl);
const pts=[];for(let i=0;i<=12;i++){const v=i/12;pts.push(V(Math.sin(v*2.4)*.25,-v*.42,-v*.35));}
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),16,.025,5,false),Pk,tl);
return t=>{hd.rotation.y=Math.sin(t*1.1)*.3;hd.rotation.x=Math.sin(t*7)*.03;tl.rotation.y=Math.sin(t*2)*.4;};});}
// 黃袍邪教徒：黃色兜帽與法袍，手持祭儀短刀
function buildCultist(){return piece(g=>{pBase(1,'#2a0f18');const Y=M('#c9a227'),Yd=M('#8a6a14'),K=M('#0a0808'),Sk=M('#c8b8a0'),Rp=M('#5a3a1a');
const b=new THREE.Group();g.add(b);
add(new THREE.CylinderGeometry(.48,.95,3.3,14,1,true),Y,b,[0,2.25,0]);
for(let i=0;i<10;i++){const a=i/10*Math.PI*2,c=add(new THREE.ConeGeometry(.17,.38+.18*((i*5)%3)/2,4),Yd,b,[Math.sin(a)*.86,.72,Math.cos(a)*.86]);c.rotation.x=Math.PI;}
add(new THREE.CylinderGeometry(.5,.5,.12,14),Rp,b,[0,3.05,0]);[-1,1].forEach(s=>cyl(V(s*.12,3.0,.48),V(s*.18,2.35,.55),.03,.025,Rp,b));
sph(.52,Y,b,[0,3.85,0],[1.1,.8,.85]);
const ec=document.createElement('canvas');ec.width=ec.height=16;const ex=ec.getContext('2d'),et=new THREE.CanvasTexture(ec);et.magFilter=et.minFilter=THREE.NearestFilter;ex.fillStyle='#c9a227';ex.fillRect(0,0,16,16);ex.strokeStyle='#2a1a08';ex.lineWidth=1.5;ex.beginPath();ex.arc(8,6,3.5,Math.PI*.2,Math.PI*1.8);ex.moveTo(8,9.5);ex.lineTo(8,14);ex.moveTo(5,12);ex.lineTo(11,12);ex.stroke();
plane(.5,.5,M('#ffffff',{map:et}),[0,2.85,.62]);
const hd=new THREE.Group();hd.position.set(0,4.45,.05);b.add(hd);
sph(.45,Y,hd,[0,0,0],[1,1.15,1.05]);const tip=add(new THREE.ConeGeometry(.3,.7,10),Y,hd,[0,.55,-.22]);tip.rotation.x=-.5;
add(new THREE.CircleGeometry(.3,16),K,hd,[0,-.05,.46]);ring(V(0,-.05,.44),V(0,0,1),.31,.05,Yd,hd);
[-1,1].forEach(s=>add(new THREE.BoxGeometry(.07,.035,.02),BM('#f0e080'),hd,[s*.1,0,.47]));
const aL=new THREE.Group();aL.position.set(-.55,3.7,0);b.add(aL);cyl(V(0,0,0),V(-.2,-1.0,.35),.17,.22,Y,aL);sph(.1,Sk,aL,[-.22,-1.12,.4]);
const aR=new THREE.Group();aR.position.set(.55,3.7,0);b.add(aR);cyl(V(0,0,0),V(.25,-.75,.55),.17,.22,Y,aR);sph(.1,Sk,aR,[.27,-.85,.62]);
const kn=new THREE.Group();kn.position.set(.27,-.85,.62);aR.add(kn);add(new THREE.BoxGeometry(.06,.28,.08),M('#3a2414'),kn,[0,-.06,0]);add(new THREE.BoxGeometry(.18,.04,.1),MT.gold,kn,[0,.1,0]);
const bl=add(new THREE.ConeGeometry(.1,1.0,4),M('#e8ecf4',{e:'#5a5a64'}),kn,[0,.62,0]);bl.scale.z=.35;
return t=>{b.rotation.y=Math.sin(t*.5)*.08;const k=(t%5)<.5?Math.sin((t%5)/.5*Math.PI):0;aR.rotation.x=-k*.9;b.position.y=Math.sin(t*1.4)*.03;};});}
// 菌化的鹿：背上和鹿角長滿發光真菌的鹿，眼睛泛白
function buildDeer(){return piece(g=>{pBase(1,'#1a2a1a');let _s=7;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};const C=M('#8a5a34'),Cd=M('#6a4228'),Wt=M('#e8dcc8'),Ant=M('#d8c8a8'),Fu=M('#4ad8a8',{e:'#16806a'}),Pa=M('#c8c0a8'),Fd=M('#5a7a5a'),K=M('#141210');
sph(.6,C,null,[0,2.35,0],[.85,.8,1.6]);sph(.42,Wt,null,[0,2.15,.05],[.9,.6,1.4]);
[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>{const x=q[0]*.28,z=q[1]*.65;cyl(V(x,2.1,z),V(x,1.35,z+q[1]*.05),.13,.09,C);cyl(V(x,1.35,z+q[1]*.05),V(x,.62,z),.08,.06,Cd);add(new THREE.BoxGeometry(.13,.08,.16),K,null,[x,.6,z+.02]);});
cyl(V(0,2.6,.7),V(0,3.35,1.05),.26,.2,C);
const hd=new THREE.Group();hd.position.set(0,3.45,1.15);g.add(hd);
sph(.3,C,hd,[0,0,0],[.8,.85,1]);const mz=add(new THREE.ConeGeometry(.2,.45,8),Cd,hd,[0,-.1,.32]);mz.rotation.x=Math.PI/2+.25;sph(.06,K,hd,[0,-.17,.52]);
[-1,1].forEach(s=>{sph(.07,BM('#e8f4ee'),hd,[s*.2,.06,.15]);const e=add(new THREE.ConeGeometry(.1,.32,5),C,hd,[s*.3,.12,-.05]);e.rotation.z=-s*1.1;
const A=V(s*.12,.25,-.05),B=V(s*.4,.9,-.2),Cc=V(s*.55,1.35,-.1);cyl(A,B,.05,.045,Ant,hd);cyl(B,Cc,.045,.03,Ant,hd);cyl(B,V(s*.18,1.2,.05),.035,.025,Ant,hd);cyl(V(s*.48,1.15,-.15),V(s*.8,1.3,-.35),.03,.02,Ant,hd);
[[s*.42,.95,-.2,.12],[s*.55,1.38,-.1,.09],[s*.2,1.22,.05,.08]].forEach(f=>{add(new THREE.CylinderGeometry(f[3],f[3]*.5,.06,8),Fu,hd,[f[0],f[1],f[2]]);});});
const caps=[];for(let i=0;i<15;i++){const X=(rr()-.5)*.7,Z=-.85+i*.12,Y=2.8-Math.abs(X)*.35;add(new THREE.CylinderGeometry(.04,.05,.2+rr()*.2,5),Wt,null,[X,Y+.05,Z]);const cp=add(new THREE.SphereGeometry(.13+rr()*.12,8,5,0,Math.PI*2,0,Math.PI/2),Fu,null,[X,Y+.2,Z]);caps.push(cp);}
[[.4,2.3,.3],[-.42,2.4,-.4],[.38,2.2,-.7],[-.3,1.6,.6]].forEach(q=>{sph(.2,Pa,null,q,[.5,1,1]);add(new THREE.SphereGeometry(.12,8,5,0,Math.PI*2,0,Math.PI/2),Fu,null,[q[0]+Math.sign(q[0])*.08,q[1],q[2]]).rotation.z=-Math.sign(q[0])*Math.PI/2;});
sph(.12,Fu,hd,[.2,.1,.12]);add(new THREE.SphereGeometry(.14,8,5,0,Math.PI*2,0,Math.PI/2),Fu,hd,[-.05,.3,-.05]);for(let i=0;i<5;i++)cyl(V(-.1+i*.05,-.2,.3),V(-.12+i*.06,-.55-rr()*.3,.35),.012,.006,Wt,hd);
for(let i=0;i<14;i++)sph(.05+rr()*.05,Fd,null,[(rr()-.5)*.9,2.1+rr()*.6,(rr()-.5)*1.6]);
const pl=new THREE.PointLight('#7af0c8',.6,4,1.6);pl.position.set(0,3.2,0);g.add(pl);
return t=>{const j=(t%3.7)<.15;hd.rotation.z=j?.4:Math.sin(t*.7)*.08;hd.rotation.x=.15+Math.sin(t*.5)*.08;const k=.7+.3*Math.sin(t*2);caps.forEach(c=>c.material.emissiveIntensity=k);pl.intensity=.4+.3*k;};});}
// 幽靈：半透明、長髮、沒有腳的女人
function buildGhost(){return piece(g=>{pBase(1,'#1a1a2a');const gm=c=>{const m=M(c,{e:c});m.transparent=true;m.opacity=.62;m.depthWrite=false;return m;};const Gb=gm('#c8d8f0'),Gh=gm('#2a3040'),Gs=gm('#e8f0ff');
const b=new THREE.Group();g.add(b);
add(surf(24,14,(u,v)=>{const a=u*Math.PI*2,y=1.2+v*2.6,r=(.3+.55*(1-v))*(1+.12*Math.sin(a*5+v*3)*(1-v));return[r*Math.sin(a),y-(1-v)*.25*Math.sin(a*3),r*Math.cos(a)];}),Gb,b);
sph(.42,Gb,b,[0,3.85,0],[1.05,.75,.8]);
[-1,1].forEach(s=>{cyl(V(s*.42,3.8,0),V(s*.75,3.1,.55),.1,.07,Gb,b);cyl(V(s*.75,3.1,.55),V(s*.72,2.6,1.0),.07,.05,Gs,b);});
const hd=new THREE.Group();hd.position.set(0,4.45,.05);b.add(hd);sph(.32,Gs,hd,[0,0,0],[.9,1.08,.95]);
sph(.35,Gh,hd,[0,.05,-.04]);add(new THREE.CylinderGeometry(.34,.5,1.5,12,1,true),Gh,hd,[0,-.7,-.04]);
[-1,1].forEach(s=>add(new THREE.CircleGeometry(.07,8),BM('#0a0a14'),hd,[s*.11,.02,.3]));add(new THREE.CircleGeometry(.05,8),BM('#0a0a14'),hd,[0,-.15,.3]).scale.y=1.6;
const pl=new THREE.PointLight('#b8d0ff',.5,4,1.6);pl.position.set(0,3,.6);g.add(pl);
return t=>{b.position.y=.25+Math.sin(t*1.2)*.15;b.rotation.y=Math.sin(t*.4)*.15;const o=.5+.15*Math.sin(t*3.1)+(Math.random()<.02?-.3:0);[Gb,Gs].forEach(m=>m.opacity=o);Gh.opacity=o+.15;pl.intensity=.3+.2*Math.sin(t*3.1);};});}
// 巨大蒼蠅：腫脹的腹部、紅色複眼、透明的翅膀
function buildFly(){return piece(g=>{pBase(1,'#2a2a10');let _s=3;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const K=M('#1a1c16'),Kb=M('#2e3428'),Ab=M('#8a8a52',{e:'#1a1a08'}),Ab2=M('#3a3a24'),Vn=M('#7a2a2a'),Pu=M('#e0dc90',{e:'#4a4810'}),Ey=M('#b8201a',{e:'#4a0806'}),Ft=M('#3a1210');
const wm=new THREE.MeshBasicMaterial({color:'#b8d4e0',transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide});
const b=new THREE.Group();g.add(b);
const ab=new THREE.Group();ab.position.set(0,2.35,-.8);b.add(ab);sph(1.05,Ab,ab,[0,0,0],[1,.92,1.25]);
for(let i=0;i<4;i++){const z=.55-i*.42,r=Math.sqrt(Math.max(.05,1-Math.pow(z/1.3,2)))*1.0;const rg=add(new THREE.TorusGeometry(r,.09,4,20),Ab2,ab,[0,0,z]);rg.scale.y=.92;}
for(let i=0;i<22;i++){const a=rr()*6.28,e=(rr()-.3)*1.3,x=Math.cos(e)*Math.sin(a),y=Math.sin(e),z=Math.cos(e)*Math.cos(a);const p=[x*1.02,y*.94,z*1.27];if(i%3)sph(.05+rr()*.05,Vn,ab,p,[1,.4,1]);else sph(.1+rr()*.08,Pu,ab,p);}
sph(.6,K,b,[0,2.65,.35],[1,.9,1.05]);for(let i=0;i<14;i++){const a=rr()*6.28;const c=add(new THREE.ConeGeometry(.03,.25,4),K,b,[Math.sin(a)*.5,2.9+rr()*.3,.35+Math.cos(a)*.45]);c.rotation.set((rr()-.5),0,(rr()-.5));}
const hd=new THREE.Group();hd.position.set(0,2.85,1.0);b.add(hd);sph(.38,Kb,hd);
[-1,1].forEach(s=>{const e=sph(.36,Ey,hd,[s*.3,.12,.06],[.85,1.1,.95]);for(let k=0;k<6;k++)sph(.05,M('#ff6a4a',{e:'#a02010'}),hd,[s*(.48+rr()*.1),.02+rr()*.3,.05+rr()*.28]);});
const pr=new THREE.Group();pr.position.set(0,-.2,.3);hd.add(pr);cyl(V(0,0,0),V(0,-.5,.25),.07,.1,Ft,pr);sph(.15,Ft,pr,[0,-.58,.3],[1.3,.5,1]);
[[-.1,.0],[.25,.05],[-.35,.6]].forEach((q,i)=>[-1,1].forEach(s=>{const H=V(s*.45,2.45,.35+q[0]),Kn=V(s*1.15,2.75-i*.1,.5+q[0]*1.6+q[1]),F2=V(s*1.25,.62,.55+q[0]*2.2);cyl(H,Kn,.07,.05,K,b);cyl(Kn,F2,.05,.03,K,b);for(let k=0;k<3;k++){const u=.3+k*.2,p=Kn.clone().lerp(F2,u);const c=add(new THREE.ConeGeometry(.02,.16,3),K,b,[p.x+s*.04,p.y,p.z]);c.rotation.z=-s*1.2;}}));
const W=[];[-1,1].forEach(s=>{const wg=new THREE.Group();wg.position.set(s*.35,3.1,.15);b.add(wg);const w=add(new THREE.CircleGeometry(.75,14),wm,wg,[s*.75,0,-.55]);w.scale.set(.55,1,1);w.rotation.x=-Math.PI/2;w.rotation.z=s*.5;
const vm=new THREE.LineBasicMaterial({color:'#4a5048',transparent:true,opacity:.6});for(let k=0;k<4;k++){const gm=new THREE.BufferGeometry().setFromPoints([V(0,.01,0),V(s*(.6+k*.15),.02,-.3-k*.28)]);wg.add(new THREE.Line(gm,vm));}W.push([wg,s]);});
return t=>{b.position.y=.15+Math.sin(t*2.4)*.12;W.forEach(q=>{q[0].rotation.z=q[1]*(.25+Math.sin(t*47)*.35);});const k=1+.05*Math.sin(t*1.7);ab.scale.set(k,k,1+.04*Math.sin(t*1.7+1));hd.rotation.y=(t%2.6)<.1?.5:Math.sin(t*.8)*.15;pr.rotation.x=Math.sin(t*3)*.15;};});}
// 生鏽的騎士鎧甲：頭盔面罩伸出一根像蚊子口器的長針
function buildArmor(){return piece(g=>{pBase(1,'#2a1a10');let _s=5;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const Ru=M('#2e2c32'),Rd=M('#1a181e'),St=M('#46444c'),Vg=M('#7aa82a',{e:'#1a3006'}),Vg2=M('#4f7a1e'),Vg3=M('#a8c84a',{e:'#2a4008'}),K=M('#050406'),Ch=M('#3a1a18'),Bl=M('#4a4a50');
const bo=new THREE.Group();bo.position.y=-.16;bo.scale.setScalar(1.29);g.add(bo);const b=new THREE.Group();bo.add(b);
[-1,1].forEach(s=>{const x=s*.3;cyl(V(x,2.2,0),V(x,1.45,.05),.21,.18,Ru,b);sph(.2,St,b,[x,1.42,.12]);cyl(V(x,1.4,.05),V(x,.72,0),.17,.15,Rd,b);add(new THREE.BoxGeometry(.3,.14,.55),Ru,b,[x,.64,.12]);add(new THREE.ConeGeometry(.08,.2,4),Ru,b,[x,.64,.45]).rotation.x=Math.PI/2;});
add(new THREE.CylinderGeometry(.55,.68,.55,12,1,true),Rd,b,[0,2.15,0]);[0,1,2].forEach(i=>add(new THREE.TorusGeometry(.56+i*.05,.03,4,16),Ru,b,[0,2.38-i*.18,0]).rotation.x=Math.PI/2);
sph(.62,Ru,b,[0,2.9,0],[1,1.12,.78]);add(new THREE.BoxGeometry(.06,.9,.08),St,b,[0,2.95,.48]);
[-1,1].forEach(s=>{const p=sph(.34,Ru,b,[s*.68,3.42,0],[1.15,.75,1.05]);add(new THREE.TorusGeometry(.3,.04,4,12,Math.PI),St,b,[s*.72,3.35,0]).rotation.set(0,Math.PI/2,s*.3);});
const aL=new THREE.Group();aL.position.set(-.82,3.3,0);b.add(aL);cyl(V(0,0,0),V(-.08,-.6,.12),.15,.13,Rd,aL);sph(.15,St,aL,[-.08,-.62,.12]);cyl(V(-.08,-.62,.12),V(0,-1.15,.4),.13,.12,Ru,aL);add(new THREE.BoxGeometry(.22,.24,.26),Rd,aL,[0,-1.26,.45]);
const aR=new THREE.Group();aR.position.set(.82,3.3,0);b.add(aR);cyl(V(0,0,0),V(.08,-.6,.15),.15,.13,Rd,aR);sph(.15,St,aR,[.08,-.62,.15]);cyl(V(.08,-.62,.15),V(.05,-1.1,.5),.13,.12,Ru,aR);add(new THREE.BoxGeometry(.22,.24,.26),Rd,aR,[.05,-1.22,.55]);
const sw=new THREE.Group();sw.position.set(.05,-1.22,.6);aR.add(sw);add(new THREE.BoxGeometry(.08,.4,.08),Ch,sw,[0,.05,0]);add(new THREE.BoxGeometry(.6,.08,.1),Rd,sw,[0,-.18,0]);add(new THREE.BoxGeometry(.13,1.75,.04),Bl,sw,[0,-1.08,0]);add(new THREE.ConeGeometry(.065,.25,4),Bl,sw,[0,-2.06,0]).rotation.x=Math.PI;sw.rotation.x=.25;
for(let i=0;i<34;i++){const a=rr()*6.28,y=2.2+rr()*1.3;const q=rr();sph(.07+rr()*.09,q<.33?Vg:q<.66?Vg2:Vg3,b,[Math.sin(a)*.6,y,Math.cos(a)*.48],[1,.5,1]);}
const hd=new THREE.Group();hd.position.set(0,3.85,.04);b.add(hd);
add(new THREE.CylinderGeometry(.34,.36,.7,14),St,hd);sph(.34,St,hd,[0,.33,0],[1,.55,1]);add(new THREE.BoxGeometry(.05,.3,.72),Ru,hd,[0,.36,0]);
add(new THREE.BoxGeometry(.5,.055,.05),K,hd,[0,.1,.34]);[-1,1].forEach(s=>add(new THREE.BoxGeometry(.06,.03,.02),BM('#ff5a2a'),hd,[s*.11,.1,.365]));
for(let i=0;i<6;i++)add(new THREE.CircleGeometry(.018,5),K,hd,[(i%3-1)*.09+.13*(i<3?-1:1)*.0,-.12-Math.floor(i/3)*.07,.355]);
for(let i=0;i<7;i++)sph(.05+rr()*.05,rr()<.5?Vg2:Vg,hd,[(rr()-.5)*.6,(rr()-.5)*.6,(rr()<.5?-1:1)*Math.sqrt(.12)],[1,1,.3]);
const pb=new THREE.Group();pb.position.set(0,-.08,.35);hd.add(pb);
for(let i=0;i<3;i++)add(new THREE.TorusGeometry(.07-i*.012,.022,4,10),Ch,pb,[0,0,.03+i*.05]);
const nd=add(new THREE.ConeGeometry(.07,1.5,6),Ch,pb,[0,0,.85]);nd.rotation.x=Math.PI/2;add(new THREE.ConeGeometry(.025,.4,4),M('#e0d0b8'),pb,[0,0,1.75]).rotation.x=Math.PI/2;pb.rotation.x=.35;
return t=>{const p=t%3.3;const j=p<.12;hd.rotation.y=j?.45:Math.sin(t*.6)*.1;hd.rotation.z=j?-.15:0;b.rotation.y=Math.sin(t*.4)*.06;pb.scale.z=1+.12*Math.max(0,Math.sin(t*2.2));aL.rotation.x=-Math.max(0,Math.sin(t*.9))*.5;b.position.y=(t%1.7)<.06?.04:0;};});}
// 白色貓頭鷹：停在樹樁上，頭會轉、會眨眼
function buildOwl(){return piece(g=>{pBase(.75,'#2f5a3a');const W=M('#f4f2ec'),Wd=M('#5a3f2a'),Sp=M('#3a3a40'),Y=M('#f0c020',{e:'#604800'}),K=M('#101014'),Bk=M('#2a2a2a');
cyl(V(0,.56,0),V(0,1.05,0),.3,.28,Wd);add(new THREE.CircleGeometry(.28,10),M('#a07850'),null,[0,1.051,0]).rotation.x=-Math.PI/2;
const bd=new THREE.Group();bd.position.set(0,1.06,0);bd.scale.setScalar(.78);g.add(bd);sph(.5,W,bd,[0,.62,0],[.95,1.15,.9]);
for(let i=0;i<9;i++){const x=Math.sin(i*2.4)*.26,y=.3+(i%4)*.14,q=1-Math.pow(x/.475,2)-Math.pow((y-.62)/.575,2);if(q>0)sph(.03,Sp,bd,[x,y,.45*Math.sqrt(q)],[1,.6,.5]);}
[-1,1].forEach(s=>{sph(.42,W,bd,[s*.4,.62,-.05],[.3,.85,.8]);for(let i=0;i<5;i++)sph(.035,Sp,bd,[s*.52,.45+i*.12,-.15+((i*37)%5)*.06],[1,.6,1]);add(new THREE.BoxGeometry(.06,.04,.18),Bk,bd,[s*.14,.02,.15]);});
const hd=new THREE.Group();hd.position.set(0,1.3,0);bd.add(hd);sph(.42,W,hd,[0,0,0],[1.05,.92,.95]);
const lid=[];[-1,1].forEach(s=>{sph(.13,W,hd,[s*.17,.03,.3],[1,1,.5]);sph(.11,Y,hd,[s*.17,.04,.35],[1,1,.4]);sph(.055,K,hd,[s*.17,.04,.39],[1,1,.4]);sph(.02,BM('#ffffff'),hd,[s*.15,.07,.42]);
const tf=add(new THREE.ConeGeometry(.06,.14,4),W,hd,[s*.28,.36,.05]);tf.rotation.z=-s*.4;lid.push(sph(.12,W,hd,[s*.17,.04,.37],[1,.05,.45]));});
const bk=add(new THREE.ConeGeometry(.05,.14,5),Bk,hd,[0,-.1,.4]);bk.rotation.x=Math.PI*.6;
return t=>{const c=t%7;hd.rotation.y=c<2?Math.sin(c/2*Math.PI)*1.6:Math.sin(t*.4)*.25;const bl=(t%3.7)<.15;lid.forEach(l=>l.scale.y=bl?1:.05);};});}
// 受傷的女子：白色洋裝沾了血，手臂和額頭纏著繃帶，一手按著腰側
function buildWoman(){return piece(g=>{pBase(.95,'#3a2a3a');const Sk=M('#f0cdb8'),Dr=M('#f2eee6'),Dd=M('#cfc8ba'),Hr=M('#4a3026'),Bd=M('#fbfbf6'),Bl=M('#8a1418'),Bl2=M('#a8202a'),Sh=M('#3a2a24'),K=M('#1a1418');
const b=new THREE.Group();g.add(b);const PR=[[.82,1.6],[.72,2.2],[.52,2.9],[.4,3.35],[.36,3.6],[.44,3.95],[.42,4.25],[.2,4.45],[0,4.47]];
const rAt=y=>{for(let i=0;i<PR.length-1;i++){const a=PR[i],c=PR[i+1];if(y>=a[1]&&y<=c[1])return a[0]+(c[0]-a[0])*(y-a[1])/(c[1]-a[1]);}return .4;};
[-1,1].forEach(s=>{cyl(V(s*.15,2.0,0),V(s*.15,.72,.02),.11,.08,Sk,b);sph(.11,Sh,b,[s*.15,.66,.08],[.8,.55,1.5]);});
add(new THREE.LatheGeometry([[0,1.55]].concat(PR).map(q=>new THREE.Vector2(q[0],q[1])),Math.round(20*Q)+6),Dr,b);
add(new THREE.TorusGeometry(.81,.03,4,20),Dd,b,[0,1.61,0]).rotation.x=Math.PI/2;
[[.5,3.2,.15],[.8,2.6,.12],[1.2,2.2,.1],[-.9,1.9,.08],[.3,3.0,.1],[.9,1.75,.09],[.6,3.45,.07]].forEach((q,i)=>{const r=rAt(q[1])+.01,m=sph(q[2],i%2?Bl2:Bl,b,[Math.sin(q[0])*r,q[1],Math.cos(q[0])*r],[1,1.35,.3]);m.rotation.y=q[0];});
[-1,1].forEach(s=>sph(.14,Dr,b,[s*.42,4.22,0],[1,.8,1]));
cyl(V(-.42,4.2,0),V(-.4,3.55,.32),.09,.08,Sk,b);cyl(V(-.4,3.55,.32),V(.12,3.3,.42),.08,.07,Sk,b);sph(.08,Sk,b,[.18,3.3,.42]);sph(.04,Bl,b,[.2,3.33,.48]);
cyl(V(.42,4.2,0),V(.52,3.5,.02),.09,.08,Sk,b);cyl(V(.52,3.5,.02),V(.5,2.85,.12),.08,.07,Sk,b);cyl(V(.515,3.35,.05),V(.505,2.95,.1),.1,.1,Bd,b);sph(.045,Bl,b,[.58,3.15,.1],[1,1,.5]);sph(.08,Sk,b,[.5,2.78,.12]);
cyl(V(0,4.4,0),V(0,4.62,.02),.09,.09,Sk,b);
const hd=new THREE.Group();hd.position.set(0,4.95,.02);b.add(hd);sph(.36,Sk,hd,[0,0,0],[.95,1.05,.95]);
add(new THREE.SphereGeometry(.385,12,10,Math.PI*.85,Math.PI*1.3),Hr,hd,[0,.02,-.02]);add(new THREE.SphereGeometry(.385,12,6,0,Math.PI*2,0,Math.PI*.33),Hr,hd,[0,.03,0]);
cyl(V(0,-.05,-.2),V(0,-.9,-.26),.3,.2,Hr,hd);
[-1,1].forEach(s=>{sph(.035,K,hd,[s*.12,.0,.32]);add(new THREE.BoxGeometry(.1,.02,.02),Hr,hd,[s*.12,.09,.33]).rotation.z=s*.2;});add(new THREE.BoxGeometry(.08,.02,.02),M('#a05050'),hd,[0,-.17,.33]);
const bn=add(new THREE.TorusGeometry(.355,.045,4,18),Bd,hd,[0,.15,0]);bn.rotation.x=Math.PI/2;bn.rotation.y=.15;sph(.05,Bl,hd,[.17,.2,.31],[1,1,.4]);add(new THREE.BoxGeometry(.025,.16,.02),Bl,hd,[.24,.02,.29]);
return t=>{b.rotation.z=Math.sin(t*.8)*.03;hd.rotation.x=.12+Math.sin(t*1.1)*.04;hd.rotation.z=(t%6)<.3?.12:0;b.scale.y=1+.012*Math.sin(t*2);};});}
// 受傷的男子：藍色襯衫沾了血，左手吊著三角巾，額頭貼著紗布
function buildMan(){return piece(g=>{pBase(1,'#2a3a4a');const Sk=M('#e2b898'),Sh=M('#3a6ab0'),Shd=M('#2e5690'),Pa=M('#4a4238'),Bo=M('#2a1e16'),Hr=M('#3a2a1e'),Bd=M('#f6f6f2'),Bl=M('#8a1418'),Bl2=M('#a8202a'),K=M('#141218');
const b=new THREE.Group();g.add(b);
[-1,1].forEach(s=>{cyl(V(s*.2,3.0,0),V(s*.19,.78,.02),.19,.15,Pa,b);sph(.17,Bo,b,[s*.19,.7,.1],[.9,.6,1.6]);});
add(new THREE.CylinderGeometry(.45,.42,.22,14),M('#2a2420'),b,[0,3.0,0]);add(new THREE.CylinderGeometry(.5,.47,1.4,14),Sh,b,[0,3.8,0]);sph(.5,Sh,b,[0,4.48,0],[1.05,.42,.8]);
add(new THREE.CylinderGeometry(.48,.5,.2,14,1,true),Shd,b,[0,3.12,0]);
bx(-.03,3.15,.46,.03,4.45,.5,Shd);for(let y=3.3;y<4.4;y+=.25)sph(.025,M('#e8e8e8'),b,[0,y,.5]);
[-1,1].forEach(s=>{const c=add(new THREE.BoxGeometry(.2,.06,.16),Shd,b,[s*.13,4.66,.2]);c.rotation.z=s*.5;});
[[.6,3.5,.17],[.9,3.25,.12],[.4,3.9,.08],[1.1,3.05,.08],[.75,3.7,.06]].forEach((q,i)=>{const r=.5,m=sph(q[2],i%2?Bl2:Bl,b,[Math.sin(q[0])*r,q[1],Math.cos(q[0])*r],[1,1.25,.3]);m.rotation.y=q[0];});
cyl(V(.55,4.42,0),V(.65,3.6,.02),.16,.14,Sh,b);cyl(V(.65,3.6,.02),V(.66,2.85,.1),.11,.09,Sk,b);sph(.11,Sk,b,[.66,2.75,.12]);sph(.04,Bl,b,[.7,3.2,.12],[1,1,.5]);
cyl(V(-.55,4.42,0),V(-.6,3.65,.18),.16,.14,Sh,b);cyl(V(-.6,3.65,.2),V(.12,3.55,.56),.13,.11,Bd,b);sph(.1,Sk,b,[.17,3.55,.58]);
cyl(V(-.38,4.55,.12),V(-.1,3.5,.6),.04,.04,Bd,b);cyl(V(.35,4.55,.1),V(.12,3.48,.6),.04,.04,Bd,b);sph(.045,Bl,b,[-.3,3.7,.45]);
cyl(V(0,4.5,0),V(0,4.78,.03),.14,.13,Sk,b);
const hd=new THREE.Group();hd.position.set(0,5.12,.04);b.add(hd);sph(.4,Sk,hd,[0,0,0],[.95,1.05,1]);
add(new THREE.SphereGeometry(.42,12,6,0,Math.PI*2,0,Math.PI*.36),Hr,hd,[0,.03,-.02]);add(new THREE.SphereGeometry(.42,12,10,Math.PI*.9,Math.PI*1.2,0,Math.PI*.68),Hr,hd,[0,.02,-.02]);
[-1,1].forEach(s=>{sph(.04,K,hd,[s*.13,.02,.36]);add(new THREE.BoxGeometry(.13,.03,.02),Hr,hd,[s*.13,.12,.37]).rotation.z=-s*.12;});add(new THREE.BoxGeometry(.12,.02,.02),M('#9a5a4a'),hd,[0,-.2,.37]);
const pt=add(new THREE.BoxGeometry(.18,.13,.03),Bd,hd,[.17,.22,.33]);pt.rotation.z=-.3;sph(.03,Bl,hd,[.19,.22,.35],[1,1,.4]);add(new THREE.BoxGeometry(.03,.2,.02),Bl,hd,[-.24,-.04,.32]);
return t=>{b.rotation.z=Math.sin(t*.9)*.04;b.position.y=Math.max(0,Math.sin(t*.9))*.02;hd.rotation.y=Math.sin(t*.5)*.15;hd.rotation.x=.05;};});}
// 燈籠魚頭的漁夫：黃色雨衣沾滿血，手持魚叉，頭頂垂下一盞會發光的餌燈
function buildAngler(){return piece(g=>{pBase(1,'#102028');let _s=11;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const Y=M('#d0a020'),Yd=M('#9a7414'),Bo=M('#1a1a1e'),Fs=M('#3e4438'),Fd=M('#262c26'),Bl=M('#6a080a'),Bl2=M('#a01418'),Tw=M('#e8e4d0'),Wd=M('#6a4a2a'),St=M('#9aa0a8'),Mo=M('#1a0608'),Rp=M('#a8946a'),Lu=new THREE.MeshBasicMaterial({color:'#bff8ff'});
const b=new THREE.Group();g.add(b);
[-1,1].forEach(s=>{cyl(V(s*.24,2.2,0),V(s*.24,.72,.04),.2,.19,Bo,b);sph(.2,Bo,b,[s*.24,.68,.12],[1,.6,1.5]);});
add(new THREE.LatheGeometry([[.8,1.5],[.7,2.2],[.62,3.0],[.62,3.6],[.7,4.05],[.42,4.35],[0,4.4]].map(q=>new THREE.Vector2(q[0],q[1])),Math.round(16*Q)+6),Y,b);
add(new THREE.TorusGeometry(.79,.04,4,18),Yd,b,[0,1.52,0]).rotation.x=Math.PI/2;bx(-.03,1.6,.6,.03,4.0,.68,Yd);
for(let i=0;i<24;i++){const a=(rr()-.5)*2.8,y=1.7+rr()*2.4,r=y<2.2?.76-(y-1.5)*.1:y<3.6?.64:.66;const m=sph(.07+rr()*.13,rr()<.5?Bl:Bl2,b,[Math.sin(a)*r,y,Math.cos(a)*r],[1,1.3+rr(),.3]);m.rotation.y=a;}
for(let i=0;i<6;i++){const a=(rr()-.5)*1.6,L=.3+rr()*.5,y=1.9+rr()*1.6,r=.66;const m=add(new THREE.BoxGeometry(.04,L,.02),Bl,b,[Math.sin(a)*r,y-L/2,Math.cos(a)*r]);m.rotation.y=a;}
const aL=new THREE.Group();aL.position.set(-.7,4.0,0);b.add(aL);cyl(V(0,0,0),V(-.15,-1.1,.15),.2,.17,Y,aL);cyl(V(-.15,-1.1,.15),V(-.12,-1.6,.25),.1,.08,Fs,aL);for(let k=0;k<3;k++)add(new THREE.ConeGeometry(.035,.3,4),Fd,aL,[-.12+(k-1)*.07,-1.78,.28]).rotation.x=Math.PI;sph(.05,Bl,aL,[-.1,-1.5,.33]);
const aR=new THREE.Group();aR.position.set(.7,4.0,0);b.add(aR);cyl(V(0,0,0),V(.15,-.8,.45),.2,.17,Y,aR);sph(.12,Fs,aR,[.17,-.9,.52]);
const hp=new THREE.Group();hp.position.set(.17,-.9,.52);aR.add(hp);cyl(V(0,-1.6,-.5),V(0,2.2,.7),.05,.05,Wd,hp);cyl(V(0,2.2,.7),V(0,2.75,.88),.09,.005,St,hp);[-1,1].forEach(s=>cyl(V(0,2.38,.76),V(s*.14,2.2,.68),.03,.005,St,hp));
add(new THREE.TorusGeometry(.16,.035,4,10),Rp,hp,[0,.2,.05]).rotation.y=Math.PI/2;
const hd=new THREE.Group();hd.position.set(0,4.95,.1);b.add(hd);sph(.72,Fs,hd,[0,0,0],[1.05,.9,1.15]);
for(let i=0;i<14;i++){const a=(rr()-.5)*3.6,e=(rr()-.2)*1.1,x=Math.cos(e)*Math.sin(a),y=Math.sin(e),z=Math.cos(e)*Math.cos(a);sph(.05+rr()*.05,Fd,hd,[x*.75,y*.65,z*.82],[1,1,.4]);}
sph(.5,Mo,hd,[0,-.25,.55],[1,.42,.5]);
for(let i=0;i<9;i++){const x=(i-4)*.1;add(new THREE.ConeGeometry(.03,.2+(i%2)*.08,4),Tw,hd,[x,-.15,.78-Math.abs(x)*.35]).rotation.x=Math.PI;}
const jw=new THREE.Group();jw.position.set(0,-.3,0);hd.add(jw);sph(.6,Fs,jw,[0,-.18,.28],[1.05,.45,1.15]);
for(let i=0;i<9;i++){const x=(i-4)*.1;add(new THREE.ConeGeometry(.035,.24+(i%3)*.07,4),Tw,jw,[x,.02,.9-Math.abs(x)*.35]);}
for(let i=0;i<6;i++)sph(.05,i%2?Bl:Bl2,jw,[(rr()-.5)*.8,-.05,.85-rr()*.15],[1,.6,.6]);
[-1,1].forEach(s=>{sph(.07,M('#d8e0c0',{e:'#404830'}),hd,[s*.45,.3,.45]);sph(.03,M('#050505'),hd,[s*.47,.31,.51]);});
const st=new THREE.Group();st.position.set(0,.58,.15);hd.add(st);add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(0,.6,.25),V(0,.78,.75),V(0,.5,1.15)]),12,.03,5,false),Fd,st);
sph(.13,Lu,st,[0,.4,1.18]);const halo=sph(.26,glowM('#7ae8ff',.25),st,[0,.4,1.18]);const pl=new THREE.PointLight('#8af0ff',.9,6,1.5);pl.position.set(0,.4,1.18);st.add(pl);
return t=>{st.rotation.x=Math.sin(t*1.6)*.12;const o=t%2.8;jw.rotation.x=o<.4?Math.sin(o/.4*Math.PI)*.45:.04;pl.intensity=.7+.3*Math.sin(t*3)+(Math.random()<.02?-.5:0);halo.scale.setScalar(1+.15*Math.sin(t*3));b.rotation.y=Math.sin(t*.4)*.08;b.position.y=Math.abs(Math.sin(t*.8))*.03;aR.rotation.x=-Math.max(0,Math.sin(t*.6))*.25;};});}
// 全身燃燒的男人：焦黑的身體裂出火紅的縫，火焰不停竄動
function buildBurning(){return piece(g=>{pBase(1,'#2a1008');let _s=17;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const C=M('#0c0806',{e:'#1a0400'}),C2=M('#1a100a'),Em=new THREE.MeshBasicMaterial({color:'#ff7a20'}),FM=[glowM('#ff5a10',.85),BM('#ff9a1a'),glowM('#fff0a0',.9),BM('#ff5a10')];
const b=new THREE.Group();g.add(b);
[-1,1].forEach(s=>{cyl(V(s*.2,2.6,0),V(s*.24,.74,.08),.17,.13,C,b);sph(.15,C2,b,[s*.24,.68,.16],[.9,.6,1.5]);});
cyl(V(0,2.5,0),V(0,4.2,.05),.42,.5,C,b);sph(.5,C,b,[0,4.3,.05],[1.05,.45,.8]);cyl(V(0,4.4,.05),V(0,4.7,.1),.13,.12,C,b);
const hd=new THREE.Group();hd.position.set(0,5.0,.12);b.add(hd);sph(.36,C,hd,[0,0,0],[.95,1.05,1]);[-1,1].forEach(s=>sph(.06,BM('#ffe080'),hd,[s*.13,.04,.32]));add(new THREE.CircleGeometry(.09,8),BM('#ff9a30'),hd,[0,-.16,.345]).scale.y=1.4;
const aL=new THREE.Group();aL.position.set(-.55,4.3,0);b.add(aL);cyl(V(0,0,0),V(-.35,.55,.15),.14,.12,C,aL);cyl(V(-.35,.55,.15),V(-.4,1.2,.35),.12,.1,C,aL);sph(.1,C2,aL,[-.4,1.28,.37]);
const aR=new THREE.Group();aR.position.set(.55,4.3,0);b.add(aR);cyl(V(0,0,0),V(.2,-.5,.5),.14,.12,C,aR);cyl(V(.2,-.5,.5),V(.25,-.55,1.15),.12,.1,C,aR);sph(.1,C2,aR,[.25,-.55,1.25]);
for(let i=0;i<28;i++){const a=rr()*6.28,y=2.5+rr()*1.8,m=add(new THREE.BoxGeometry(.14,.03,.02),Em,b,[Math.sin(a)*.47,y,Math.cos(a)*.47]);m.rotation.set(0,a,(rr()-.5)*2);}
for(let i=0;i<6;i++){const m=add(new THREE.BoxGeometry(.1,.025,.02),Em,hd,[(rr()-.5)*.4,(rr()-.5)*.4,.34]);m.rotation.z=(rr()-.5)*2;}
const FL=[];const fire=(par,x,y,z,k)=>{const m=add(new THREE.ConeGeometry(.16*k,.6*k,5),FM[FL.length%4],par,[x,y,z]);FL.push({m,y,k,p:rr()*6});};
for(let i=0;i<26;i++){const a=rr()*6.28,y=2.3+rr()*2.3;fire(b,Math.sin(a)*.5,y,Math.cos(a)*.5,.9+rr()*.9);}
for(let i=0;i<4;i++)fire(b,(i%2?.22:-.22),1.1+rr()*1.3,.15,.6+rr()*.3);
for(let i=0;i<5;i++)fire(hd,(rr()-.5)*.5,.3+rr()*.25,(rr()-.5)*.4,1+rr()*.6);
fire(aL,-.4,1.35,.37,1);fire(aL,-.2,.4,.1,.7);fire(aR,.25,-.4,1.2,.9);fire(aR,.1,-.2,.3,.7);
const pl=new THREE.PointLight('#ff7a2a',1.1,7,1.4);pl.position.set(0,3.5,1.6);g.add(pl);
return t=>{FL.forEach(f=>{const k=.7+.4*Math.abs(Math.sin(t*7+f.p))+.15*Math.sin(t*19+f.p*3);f.m.scale.set(1,k,1);f.m.position.y=f.y+.15*f.k*k;f.m.rotation.z=Math.sin(t*4+f.p)*.2;});pl.intensity=1.1+.35*Math.sin(t*11)+.15*Math.sin(t*23);b.rotation.z=Math.sin(t*1.3)*.05;b.rotation.y=Math.sin(t*.7)*.1;aL.rotation.z=Math.sin(t*2.1)*.15;hd.rotation.x=Math.sin(t*1.7)*.1;};});}
// 無皮者：沒有皮膚的高大身影，裸露的肌肉裹成一件兜帽長袍，嘴裡一排黃牙，下巴垂著一條肉鬚，下襬一直滴血
function buildSkinless(){return piece(g=>{pBase(1,'#2a0a0a');let _s=23;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const[tx,tt]=canvasTex(64,128),g0=tx.createLinearGradient(0,0,0,128);g0.addColorStop(0,'#b8524a');g0.addColorStop(.5,'#9e3c38');g0.addColorStop(.8,'#7a2224');g0.addColorStop(1,'#4a0c0e');tx.fillStyle=g0;tx.fillRect(0,0,64,128);
for(let i=0;i<90;i++){let px=rr()*64;const py=rr()*128,L=10+rr()*34;tx.fillStyle=rr()<.55?'rgba(232,150,140,.32)':'rgba(80,14,18,.35)';for(let k=0;k<L;k++){px+=(rr()-.5)*1.3;tx.fillRect((Math.round(px)%64+64)%64,Math.round(py+k)%128,1,1);}}
for(let i=0;i<12;i++){let px=rr()*64,py=rr()*80;tx.fillStyle='rgba(244,206,196,.5)';for(let k=0;k<26;k++){px+=(rr()-.5)*2.6;py+=1+rr();tx.fillRect((Math.round(px)%64+64)%64,Math.round(py),1,1);}}
for(let i=0;i<300;i++){tx.fillStyle=rr()<.6?'rgba(50,4,6,.7)':'rgba(150,20,22,.6)';tx.fillRect(Math.floor(rr()*64),Math.floor(78+rr()*50),1+Math.floor(rr()*2),1);}
const Fl=M('#ffffff',{map:tt}),Fd=M('#8a2a2a'),Bk=M('#120404'),Th=M('#c8b85a'),Lp=M('#5a2418'),Ey=M('#3a0a0a'),Bl=M('#5a0608');
const b=new THREE.Group();g.add(b);
add(new THREE.LatheGeometry([[1.14,.58],[1.02,.9],[.86,1.5],[.72,2.2],[.64,2.9],[.66,3.4],[.76,3.85],[.85,4.15],[.7,4.42],[.42,4.6],[0,4.62]].map(q=>new THREE.Vector2(q[0],q[1])),Math.round(16*Q)+6),Fl,b,null,[1,1,.76]);
const ch=new THREE.Group();ch.position.set(0,3.75,.42);b.add(ch);[-1,1].forEach(s=>{const a=sph(.2,Fd,ch,[s*.18,0,0],[2.3,.75,.8]);a.rotation.z=-s*.28;});
const hd=new THREE.Group();hd.position.set(0,4.3,0);b.add(hd);add(new THREE.LatheGeometry([[0,0],[.42,.02],[.52,.3],[.47,.7],[.45,1.1],[.37,1.42],[.2,1.6],[0,1.65]].map(q=>new THREE.Vector2(q[0],q[1])),Math.round(14*Q)+6),Fl,hd,null,[1,1,.92]);
[-1,1].forEach(s=>{sph(.085,Ey,hd,[s*.14,1.12,.36],[1.3,.75,.45]);sph(.04,Bk,hd,[s*.15,1.11,.39],[1,.8,.6]);});
sph(.2,Bk,hd,[0,.8,.35],[1.15,.5,.5]);const lp=add(new THREE.TorusGeometry(.19,.04,5,14),Lp,hd,[0,.8,.385]);lp.scale.set(1.2,.55,1);
for(let i=0;i<8;i++)bx(-.17+i*.044,.82,.4,-.135+i*.044,.9,.43,Th);
const jw=new THREE.Group();jw.position.set(0,.78,.34);hd.add(jw);for(let i=0;i<7;i++)bx(-.15+i*.044,-.06,.06,-.115+i*.044,.01,.09,Th);sph(.15,Fl,jw,[0,-.1,.0],[1,.45,.55]);
const st=new THREE.Group();st.position.set(.02,.7,.38);hd.add(st);add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(.03,-.3,.16),V(-.04,-.7,.36),V(.02,-1.1,.4)]),10,.04,5,false),Fd,st);sph(.055,Bl,st,[.02,-1.13,.4]);
add(new THREE.CircleGeometry(1.15,Math.round(20*Q)+6),Bl,g,[0,.566,0]).rotation.x=-Math.PI/2;
const DR=[];for(let i=0;i<5;i++){const a=rr()*6.28,d=sph(.045,Bl,g,[Math.sin(a)*1.0,.7,Math.cos(a)*.78],[1,1.6,1]);DR.push({d,p:rr()*3});}
return t=>{b.rotation.y=Math.sin(t*.45)*.07;b.rotation.z=Math.sin(t*.7)*.025;ch.scale.set(1,1+.06*Math.sin(t*1.4),1);hd.rotation.z=Math.sin(t*.6)*.08;hd.rotation.x=Math.sin(t*.4)*.05;
const o=t%3.4;jw.position.y=.78-(o<.6?Math.sin(o/.6*Math.PI)*.07:0);st.rotation.z=Math.sin(t*1.1)*.18;st.rotation.x=Math.sin(t*.8)*.12;DR.forEach(q=>{const k=((t+q.p)%3)/3;q.d.position.y=.72-k*k*.15;q.d.visible=k<.96;});};});}
// 外星軟體異形：透明的人形，頭是一顆水母傘，身體裡透出粉紅色發光的脊椎和內臟，全身垂著幾十條透明觸手，微微飄在空中
function buildAlien(){return piece(g=>{pBase(1,'#1a1028');let _s=29;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const tm=(c,op,e)=>{const m=M(c,{e:e||shade(c,-.6)});m.transparent=true;m.opacity=op;m.depthWrite=false;return m;};
const Sk=tm('#b8d4ea',.5,'#1a2a3a'),Bell=tm('#eef4ff',.55,'#40384a'),Tn=tm('#a8cce4',.6,'#1a2a3a'),Org=M('#e0487a',{e:'#a01446'}),Org2=M('#5a2a5a',{e:'#2a0a2a'}),Br=tm('#e05a90',.85,'#8a1a48'),Sp=BM('#ff6aa6');
const b=new THREE.Group();g.add(b);
[-1,1].forEach(s=>{cyl(V(s*.24,3.0,0),V(s*.2,1.45,.05),.21,.11,Sk,b);cyl(V(s*.24,2.9,0),V(s*.2,1.6,.05),.05,.03,Org,b);});
add(new THREE.LatheGeometry([[.26,2.8],[.46,3.0],[.52,3.5],[.6,4.1],[.58,4.45],[.32,4.72],[.12,4.85]].map(q=>new THREE.Vector2(q[0],q[1])),Math.round(14*Q)+6),Sk,b,null,[1,1,.72]);
[-1,1].forEach(s=>sph(.25,Org2,b,[s*.2,3.95,.02],[1,1.75,.6]));sph(.22,Org,b,[0,3.3,.04],[1,1.3,.6]);sph(.1,Org,b,[.08,4.05,.12]);
for(let i=0;i<14;i++){bx(-.05,2.85+i*.135,-.15,.05,2.94+i*.135,-.05,Sp);if(i>2&&i<11&&i%2)[-1,1].forEach(s=>{const r=cyl(V(0,2.9+i*.135,-.1),V(s*.4,2.85+i*.135,.06),.02,.015,Org,b);});}
cyl(V(0,4.8,0),V(0,5.35,0),.11,.08,Sk,b);
const hd=new THREE.Group();hd.position.set(0,5.3,0);b.add(hd);add(new THREE.SphereGeometry(.72,Math.round(18*Q)+6,10,0,Math.PI*2,0,Math.PI*.56),Bell,hd,[0,.15,0]);
sph(.44,Br,hd,[0,.32,0],[1,.62,1]);for(let i=0;i<8;i++){const a=i/8*6.28;cyl(V(0,.1,0),V(Math.sin(a)*.55,.45,Math.cos(a)*.55),.025,.012,Org,hd);}
const halo=sph(.6,glowM('#ff6aa8',.18),hd,[0,.3,0]);
const aL=V(-1.0,3.3,.12),aR=V(1.0,3.3,.12);[[-1,aL],[1,aR]].forEach(([s,E])=>{cyl(V(s*.55,4.45,0),E,.11,.07,Sk,b);cyl(V(s*.55,4.4,0),E,.03,.02,Org,b);});
const TT=[];const tent=(p,len,n,r0,ax,az)=>{let gp=new THREE.Group();gp.position.copy(p);b.add(gp);const seg=len/n,J=[];for(let i=0;i<n;i++){const r=r0*(1-i/n)+.012;add(new THREE.CylinderGeometry(r*.8,r,seg+.02,5),Tn,gp,[0,-seg/2,0]);J.push(gp);const nx=new THREE.Group();nx.position.y=-seg;gp.add(nx);gp=nx;}TT.push({J,ax,az,ph:rr()*6});};
[aL,aR].forEach((E,k)=>{const s=k?1:-1;for(let i=0;i<3;i++)tent(V(E.x+s*i*.04,E.y,E.z+(i-1)*.08),2.4+i*.15,5,.07,(i-1)*.1,s*(.03+i*.05));});
for(let i=0;i<7;i++){const a=(i/7-.5)*5.2+Math.PI,r=.5;tent(V(Math.sin(a)*r,2.95,Math.cos(a)*r*.72),2.1+rr()*.3,5,.075,Math.cos(a)*.1,-Math.sin(a)*.12);}
[-1,1].forEach(s=>{tent(V(s*.2,1.5,.05),.75,3,.08,0,s*.15);tent(V(s*.26,1.55,-.04),.7,3,.06,-.1,s*.3);});
for(let i=0;i<8;i++){const a=i/8*6.28;tent(V(Math.sin(a)*.62,5.42,Math.cos(a)*.62),1.0+rr()*.5,4,.05,Math.cos(a)*.35,-Math.sin(a)*.35);}
const pl=new THREE.PointLight('#ff6aa8',.7,5,1.5);pl.position.set(0,3.8,.8);b.add(pl);
return t=>{b.position.y=.32+Math.sin(t*.9)*.12;b.rotation.y=Math.sin(t*.35)*.12;hd.rotation.z=Math.sin(t*.7)*.06;const k=1+.06*Math.sin(t*1.8);hd.scale.set(k,2-k,k);halo.material.opacity=.14+.08*Math.sin(t*2.3);pl.intensity=.6+.2*Math.sin(t*2.3);
TT.forEach(q=>q.J.forEach((j,i)=>{const w=1+i*.35;j.rotation.z=(i?0:q.az)+Math.sin(t*1.2+q.ph+i*.6)*.06*w;j.rotation.x=(i?0:q.ax)+Math.cos(t*.9+q.ph+i*.5)*.05*w;}));};});}
// 骷髏頭骨蛞蝓：長條的蛞蝓身體貼著地面蠕動爬行，後面拖著尖尾巴，背上一大團起泡的粉色肉瘤，頭是一顆骷髏，眼窩和頭頂伸出紅色的肉柄
function buildSkullslug(){return piece(g=>{pBase(1,'#20140e');let _s=31;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const Fl=[M('#c88e7e'),M('#deae9e'),M('#9e6258'),M('#b87a6c')],Bd=M('#7a5a46'),Bd2=M('#5a3e30'),Ft=M('#a88a74'),Sk=M('#bcccca'),Skd=M('#140e0e'),Th=M('#e0dcc8'),St=M('#b44a3c'),Tip=M('#e07a6a');
const Sl=M('#9ab0b4',{op:.32});add(new THREE.CircleGeometry(1,Math.round(20*Q)+6),Sl,g,[0,.567,-1.6],[.85,3.4,1]).rotation.x=-Math.PI/2;
const b=new THREE.Group();g.add(b);const SG=[],N=12;
for(let i=0;i<N;i++){const k=i/(N-1),z=1.45-k*5.4,r=i<4?.78:.78*Math.pow(1-(i-4)/(N-4),.8)+.06,sg=new THREE.Group();sg.position.set(0,0,z);b.add(sg);
sph(r,i%2?Bd:Bd2,sg,[0,.57+r*.5,0],[1.05,.62,.62]);sph(r*.98,Ft,sg,[0,.57+r*.18,0],[1.1,.22,.62]);for(let k2=0;k2<2;k2++)if(rr()<.6)sph(r*.18,Bd2,sg,[(rr()-.5)*r*1.2,.57+r*.85,(rr()-.5)*r*.4],[1,.5,1]);SG.push({sg,z,r});}
const sh=new THREE.Group();sh.position.set(0,1.1,-.05);b.add(sh);sph(.78,Fl[0],sh,[0,0,0],[.95,.72,1.4]);
const BL=[];for(let i=0;i<30;i++){const a=rr()*6.28,e=rr()*1.25,r=.2+rr()*.26,m=sph(r,Fl[i%4],sh,[Math.cos(e)*Math.cos(a)*.74,Math.sin(e)*.6+.05,Math.cos(e)*Math.sin(a)*1.1]);BL.push({m,p:rr()*6});}
for(let i=0;i<9;i++){const a=rr()*6.28,e=.3+rr()*1.0;sph(.08+rr()*.08,M('#f4dcd0',{e:'#3a2420'}),sh,[Math.cos(e)*Math.cos(a)*.88,Math.sin(e)*.74+.1,Math.cos(e)*Math.sin(a)*1.3]);}
const hd=new THREE.Group();hd.position.set(0,1.05,2.0);b.add(hd);sph(.55,Sk,hd,[0,.18,-.05],[1,.95,1.1]);sph(.4,Sk,hd,[0,-.05,.22],[1,.85,.9]);
[-1,1].forEach(s=>sph(.15,Skd,hd,[s*.2,.12,.5],[1,1.1,.5]));add(new THREE.ConeGeometry(.07,.16,3),Skd,hd,[0,-.08,.58]).rotation.x=Math.PI;
for(let i=0;i<8;i++)bx(-.2+i*.05,-.3,.5,-.165+i*.05,-.2,.56,Th);
const jw=new THREE.Group();jw.position.set(0,-.28,.15);hd.add(jw);sph(.32,Sk,jw,[0,-.1,.18],[1,.45,1.05]);for(let i=0;i<7;i++)bx(-.17+i*.05,-.04,.42,-.135+i*.05,.05,.47,Th);
const SS=[];const stalk=(p,d,len)=>{const sg=new THREE.Group();sg.position.copy(p);hd.add(sg);const e=d.clone().normalize().multiplyScalar(len),m=e.clone().multiplyScalar(.5).add(V(0,.1,0));cyl(V(0,0,0),m,.075,.055,St,sg);cyl(m,e,.055,.035,St,sg);sph(.075,Tip,sg,[e.x,e.y,e.z],[1,1.3,1]);SS.push({sg,p:rr()*6});};
stalk(V(-.2,.12,.48),V(-.7,.75,.5),.85);stalk(V(.2,.12,.48),V(.45,.9,.55),.8);stalk(V(.3,.0,.4),V(1,.05,.25),1.0);stalk(V(-.25,-.05,.42),V(-.8,-.45,.6),.75);stalk(V(0,.6,.1),V(.05,1,-.1),.6);
return t=>{const w=t*2.4;SG.forEach((q,i)=>{const ph=w-i*.75;q.sg.position.z=q.z+Math.sin(ph)*.07;q.sg.scale.set(1-.05*Math.sin(ph),1+.1*Math.sin(ph),1+.12*Math.cos(ph));q.sg.position.x=Math.sin(t*1.1-i*.45)*.025*i;});
const lead=Math.sin(w);hd.position.y=1.05+Math.max(0,lead)*.08;hd.position.z=2.0+lead*.08;hd.rotation.y=Math.sin(t*.5)*.18;sh.position.y=1.1+Math.sin(w-3*.75)*.05;sh.position.z=-.05+Math.sin(w-4*.75)*.05;
sh.scale.set(1+.03*Math.sin(t*1.1),1+.05*Math.sin(t*1.1+1),1+.03*Math.sin(t*1.1));BL.forEach(q=>q.m.scale.setScalar(1+.08*Math.sin(t*2+q.p)));
SS.forEach(q=>{q.sg.rotation.x=Math.sin(t*1.7+q.p)*.25;q.sg.rotation.z=Math.cos(t*1.3+q.p)*.25;});const o=t%3.6;jw.rotation.x=o<.5?Math.sin(o/.5*Math.PI)*.4:.03;};});}
// 敘利亞倉鼠：金黃色的圓滾滾倉鼠，白肚子、粉紅鼻子和小手，用後腳站著、兩手抱著一顆黑白條紋的瓜子在啃
function buildHamster(){return piece(g=>{pBase(.75,'#2f5a3a');const C=M('#e0a25a'),Cd=M('#b87838'),Wt=M('#f6eee2'),Pk=M('#f0a8b0'),K=M('#121014');
const[sx,st]=canvasTex(32,4);sx.fillStyle='#24222a';sx.fillRect(0,0,32,4);sx.fillStyle='#eae6dc';[2,8,13,19,24,29].forEach(x=>sx.fillRect(x,0,2,4));const Sd=M('#ffffff',{map:st});
const bd=new THREE.Group();bd.position.set(0,.56,0);g.add(bd);
sph(.42,C,bd,[0,.55,-.02],[1,1.12,.9]);sph(.34,Wt,bd,[0,.46,.14],[.92,1.05,.72]);sph(.24,Cd,bd,[0,.72,-.22],[1.1,.9,.6]);
[-1,1].forEach(s=>{sph(.28,C,bd,[s*.22,.26,-.02],[.85,.8,1.05]);const f=sph(.075,Pk,bd,[s*.2,.03,.2],[1,.4,1.7]);for(let i=0;i<3;i++)sph(.025,Pk,bd,[s*.2+(i-1)*.04,.03,.33]);});
sph(.06,Pk,bd,[0,.2,-.38]);
const hd=new THREE.Group();hd.position.set(0,1.06,.06);bd.add(hd);
sph(.32,C,hd,[0,0,0],[1.08,.96,.95]);sph(.12,Cd,hd,[0,.18,.12],[.7,.5,1]);
const ck=[-1,1].map(s=>sph(.16,Wt,hd,[s*.15,-.12,.17],[1,.9,.9]));sph(.12,Wt,hd,[0,-.08,.25],[1,.8,.85]);sph(.045,Pk,hd,[0,-.02,.35],[1.2,.8,1]);
add(new THREE.BoxGeometry(.012,.06,.012),M('#b06070'),hd,[0,-.1,.35]);
[-1,1].forEach(s=>{sph(.07,K,hd,[s*.16,.06,.23],[1,1.05,.8]);sph(.022,BM('#ffffff'),hd,[s*.15,.09,.29]);
const e=add(new THREE.CylinderGeometry(.11,.11,.03,14),Cd,hd,[s*.2,.24,-.04]);e.rotation.set(Math.PI/2-.2,0,s*.5);const ei=add(new THREE.CylinderGeometry(.075,.075,.035,12),Pk,hd,[s*.2,.24,-.03]);ei.rotation.set(Math.PI/2-.2,0,s*.5);
for(let k=0;k<3;k++){const w=add(new THREE.BoxGeometry(.24,.005,.005),M('#ece4d8'),hd,[s*.18,-.04-k*.025,.3]);w.rotation.z=s*(.18-k*.18);}});
const ER=hd.children.filter(m=>m.geometry&&m.geometry.type==='CylinderGeometry');
const sd=new THREE.Group();sd.position.set(0,.8,.34);bd.add(sd);const sm=sph(.095,Sd,sd,[0,0,0],[.85,2.3,.55]);sm.rotation.z=.15;
[-1,1].forEach(s=>{cyl(V(s*.24,.82,.12),V(s*.08,.76,.33),.06,.045,C,bd);sph(.05,Pk,bd,[s*.07,.77,.36],[1,.8,1]);});
return t=>{bd.scale.y=1+.015*Math.sin(t*3);const c=t%3,nb=c<1.6;hd.rotation.x=nb?.12+Math.sin(t*22)*.05:Math.sin(t*.8)*.06;hd.rotation.y=nb?0:Math.sin(t*1.1)*.35;
ck.forEach(m=>{const k=1+(nb?.08*Math.abs(Math.sin(t*11)):0);m.scale.set(k,.9*k,.9*k);});sd.rotation.y=nb?Math.sin(t*5)*.2:0;sd.position.y=.8+(nb?.02*Math.sin(t*22):0);
const tw=(t%4.3)<.12?.35:0;ER.forEach((e,i)=>{e.rotation.z=(e.position.x>0?1:-1)*(.5+tw);});};});}
// 害羞的瘦長者：比門還高、瘦到皮包骨的灰白人形，駝著背，手臂長到垂過膝蓋，手指細長；不時用兩手遮住臉，再從指縫偷看
function buildLanky(){return piece(g=>{pBase(1,'#1e1c1a');const Sk=M('#a8a296'),Sd=M('#6e685e'),K=M('#0e0c0c'),Hr=M('#2a2622'),Nl=M('#3a342c');
const b=new THREE.Group();b.scale.setScalar(2);b.position.y=-.56;g.add(b);
const leg=s=>{const H=V(s*.24,4.3,-.05),Kn=V(s*.32,2.45,.2),A=V(s*.26,.8,-.02);cyl(H,Kn,.16,.11,Sk,b);sph(.13,Sd,b,[Kn.x,Kn.y,Kn.z]);cyl(Kn,A,.11,.075,Sk,b);sph(.09,Sk,b,[A.x,A.y,A.z]);
sph(.12,Sk,b,[s*.25,.62,.12],[.75,.35,1.9]);for(let i=0;i<4;i++)cyl(V(s*.22+(i-1.5)*.05,.62,.32),V(s*.22+(i-1.5)*.07,.58,.5),.025,.018,Sk,b);};leg(-1);leg(1);
sph(.34,Sk,b,[0,4.35,-.05],[1,.6,.75]);
const sp=new THREE.Group();sp.position.set(0,4.35,-.05);b.add(sp);
cyl(V(0,0,0),V(0,.75,.18),.2,.17,Sk,sp);cyl(V(0,.7,.17),V(0,1.45,.5),.24,.36,Sk,sp);sph(.4,Sk,sp,[0,1.45,.55],[1.05,.85,.72]);
for(let i=0;i<5;i++){const y=.85+i*.14,r=.27+i*.022;const rb=add(new THREE.TorusGeometry(r,.022,4,14,Math.PI*.9),Sd,sp,[0,y,.27+i*.06]);rb.rotation.set(Math.PI/2-.3,0,Math.PI*.05);rb.scale.set(1,.75,1);}
sph(.04,Sd,sp,[0,.5,.36]);
const SH=[-1,1].map(s=>V(s*.46,1.62,.55));SH.forEach(p=>sph(.13,Sk,sp,[p.x,p.y,p.z]));
cyl(V(0,1.65,.6),V(0,1.82,1.02),.12,.1,Sk,sp);
const hd=new THREE.Group();hd.position.set(0,1.92,1.12);sp.add(hd);
hd.scale.setScalar(1.35);sph(.3,Sk,hd,[0,.05,0],[.82,1.15,.95]);sph(.2,Sk,hd,[0,-.2,.06],[.8,.7,.85]);
[-1,1].forEach(s=>{sph(.08,K,hd,[s*.11,.1,.24],[1,1.15,.5]);sph(.016,BM('#d8d0c0'),hd,[s*.11,.09,.27]);sph(.05,Sd,hd,[s*.24,.0,.02],[.4,1,.7]);});
sph(.07,K,hd,[0,-.22,.25],[1.2,.35,.4]);for(let i=0;i<5;i++)add(new THREE.BoxGeometry(.022,.035,.01),M('#c8c0a8'),hd,[-.05+i*.025,-.2,.28]);
for(let i=0;i<7;i++){const a=-1.3+i*.45,r0=V(Math.sin(a)*.2,.3,-Math.cos(a)*.18-.02),L=.6+((i*37)%5)*.12;add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([r0,r0.clone().add(V(Math.sin(a)*.06,-.25,-.06)),r0.clone().add(V(Math.sin(a)*.1,-L,-.05))]),6,.01,3,false),Hr,hd);}
const L1=1.5,L2=1.5;const ARM=SH.map((S,k)=>{const s=k?1:-1,u=new THREE.Group(),f=new THREE.Group(),h=new THREE.Group();sp.add(u,f,h);
cyl(V(0,0,0),V(0,-L1,0),.12,.09,Sk,u);sph(.1,Sd,f,[0,0,0]);cyl(V(0,0,0),V(0,-L2,0),.09,.065,Sk,f);h.scale.setScalar(1.3);
sph(.09,Sk,h,[0,-.08,0],[1,1.5,.5]);for(let i=0;i<4;i++){const x=(i-1.5)*.045,ln=.42+(i===1||i===2?.06:0);const p=[V(x,-.18,0),V(x*1.6,-.18-ln*.5,.05),V(x*2,-.18-ln,-.02)];add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),6,.018,4,false),Sk,h);sph(.02,Nl,h,[p[2].x,p[2].y,p[2].z]);}
const th=add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*-.06,-.12,.04),V(s*-.14,-.3,.08),V(s*-.16,-.45,.05)]),5,.018,4,false),Sk,h);
return{S,s,u,f,h};});
const D=V(0,-1,0),tmp=V(0,0,0);
const ik=(A,T,pole)=>{const S=A.S,d0=T.clone().sub(S),d=Math.min(L1+L2-.02,Math.max(.3,d0.length())),u=d0.normalize(),a=(L1*L1-L2*L2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,L1*L1-a*a));
const pp=pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize(),E=S.clone().add(u.clone().multiplyScalar(a)).add(pp.multiplyScalar(hh)),H=S.clone().add(u.clone().multiplyScalar(d));
A.u.position.copy(S);A.u.quaternion.setFromUnitVectors(D,E.clone().sub(S).normalize());A.f.position.copy(E);const fd=H.clone().sub(E).normalize();A.f.quaternion.setFromUnitVectors(D,fd);A.h.position.copy(H);A.h.quaternion.setFromUnitVectors(D,fd);};
const ss=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
return t=>{const c=t%10;let k=c<3.5?0:c<4.3?ss((c-3.5)/.8):c<7.2?1:c<8.2?1-ss((c-7.2)/1):0;const pk=c>5.2&&c<6.3?Math.sin((c-5.2)/1.1*Math.PI):0;
sp.rotation.x=.42+k*.12+Math.sin(t*.5)*.03;b.rotation.z=Math.sin(t*.45)*.02;hd.rotation.z=(1-k)*Math.sin(t*.6)*.22;hd.rotation.y=k*.35*(1-pk)+(1-k)*Math.sin(t*.37)*.2;hd.rotation.x=-.55+k*.2;
ARM.forEach(A=>{const s=A.s,rest=V(s*.75,-1.1+Math.sin(t*.9+s)*.05,1.05),face=V(s*(.12+pk*.2),2.0+pk*.03,1.75);tmp.copy(rest).lerp(face,k);ik(A,tmp,V(s*1,-.7+k*.2,-.3+k*.1));});};});}
// 吞食者：漆黑的細長人形，仰著一張拉長的白色骷髏臉，嘴巴裂開到胸口、滿口尖牙，血從嘴角流下；兩隻長手高舉，手指像枯枝
function buildDevourer(){return piece(g=>{pBase(1,'#2a0808');let _s=37;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const K=M('#0a080a'),K2=M('#1a1218'),Wf=M('#ece6da'),Th=M('#f4f0e4'),Bl=M('#b01420',{e:'#500008'}),Gm=M('#7a0c14',{e:'#300004'}),Vd=BM('#020102');
const b=new THREE.Group();g.add(b);
[-1,1].forEach(s=>{cyl(V(s*.25,2.4,0),V(s*.3,1.35,.12),.2,.13,K,b);cyl(V(s*.3,1.35,.12),V(s*.26,.66,0),.13,.08,K,b);for(let i=0;i<3;i++)cyl(V(s*.26,.66,.02),V(s*(.2+i*.08),.58,.3+(i%2)*.06),.05,.015,K,b);});
add(new THREE.LatheGeometry([[.34,2.2],[.5,2.5],[.52,3.0],[.62,3.6],[.78,4.2],[.82,4.5],[.6,4.8],[.3,5.0],[.18,5.2]].map(q=>new THREE.Vector2(q[0],q[1])),Math.round(16*Q)+6),K,b,null,[1,1,.7]);
for(let i=0;i<10;i++){const a=rr()*6.28,y=2.3+rr()*2.3;const sl=add(new THREE.BoxGeometry(.05,.3+rr()*.3,.02),K2,b,[Math.sin(a)*.55,y,Math.cos(a)*.42]);sl.rotation.set(rr()-.5,a,rr()-.5);}
const gl=new THREE.Group();gl.position.set(0,3.3,.36);b.add(gl);sph(.34,Vd,gl,[0,.9,0],[.8,2.9,.35]);
const LT=[];for(let i=0;i<9;i++){const a=(i/8-.5)*2.2,c=add(new THREE.ConeGeometry(.045,.22,4),Th,gl,[Math.sin(a)*.27,.05+Math.pow(Math.abs(Math.sin(a)),2)*.28,.08]);LT.push(c);}
add(new THREE.TorusGeometry(.28,.04,4,16,Math.PI),Gm,gl,[0,.12,.07]).rotation.z=Math.PI;
for(let i=0;i<6;i++){const x=(rr()-.5)*.5,y=.3+rr()*1.2,l=.2+rr()*.5;add(new THREE.BoxGeometry(.025,l,.02),Bl,gl,[x,y-l/2,.12]);}
const hd=new THREE.Group();hd.position.set(0,5.0,.25);hd.scale.setScalar(1.35);b.add(hd);
sph(.42,Wf,hd,[0,.55,0],[.85,1.65,.7]);
[-1,1].forEach(s=>{sph(.1,Vd,hd,[s*.17,1.12,.24],[1.1,1.6,.5]);add(new THREE.BoxGeometry(.03,.5,.02),Bl,hd,[s*.17,.82,.27]);});
const mo=new THREE.Group();mo.position.set(0,.55,.22);hd.add(mo);const mv=sph(.24,Vd,mo,[0,-.15,.02],[1,2.6,.4]);
const UT=[];for(let i=0;i<9;i++){const a=(i/8-.5)*2.4,c=add(new THREE.ConeGeometry(.04,.2,4),Th,mo,[Math.sin(a)*.22,.38-Math.pow(Math.abs(Math.sin(a)),2)*.25,.07]);c.rotation.z=Math.PI+Math.sin(a)*.6;UT.push(c);}
for(let i=0;i<8;i++){const y=-.7+i*.13;[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(.03,.16,4),Th,mo,[s*.22,y,.06]);c.rotation.z=s*Math.PI/2;});}
[-1,1].forEach(s=>add(new THREE.BoxGeometry(.04,.9,.02),Bl,mo,[s*.27,-.45,.06]));
const DR=[];for(let i=0;i<4;i++){const d=sph(.045,Bl,b,[(rr()-.5)*.4,3.2,.5],[1,1.7,1]);DR.push({d,x:d.position.x,p:rr()*3});}
const ARM=[-1,1].map(s=>{const sh=V(s*.72,4.5,0),el=V(s*1.55,3.65,.2),wr=V(s*1.75,5.4,.35);const ar=new THREE.Group();ar.position.copy(sh);b.add(ar);
const L=p=>p.clone().sub(sh);cyl(V(0,0,0),L(el),.17,.11,K,ar);sph(.12,K,ar,L(el).toArray());cyl(L(el),L(wr),.11,.07,K,ar);sph(.1,K,ar,L(wr).toArray());
const hn=new THREE.Group();hn.position.copy(L(wr));ar.add(hn);const F=[];for(let i=0;i<4;i++){const a=(i-1.5)*.38+s*.15,f=new THREE.Group();f.rotation.z=-a;hn.add(f);const l1=.55+rr()*.25,l2=.4+rr()*.2;
cyl(V(0,0,0),V(0,l1,.05),.05,.03,K,f);const j=new THREE.Group();j.position.set(0,l1,.05);f.add(j);cyl(V(0,0,0),V(s*-.08,l2,.08),.03,.008,K,j);F.push(j);}
const tb=new THREE.Group();tb.rotation.z=s*1.2;hn.add(tb);cyl(V(0,0,0),V(0,.45,.08),.045,.01,K,tb);return{ar,F,s};});
const pl=new THREE.PointLight('#ff2a2a',.8,6,1.5);pl.position.set(0,4.5,1.6);b.add(pl);
return t=>{const c=t%5,o=c<1.2?Math.sin(c/1.2*Math.PI):0;mo.scale.set(1+o*.1,1+o*.22,1);mo.position.y=.55-o*.1;gl.scale.y=1+o*.08;
hd.rotation.x=-.35-o*.15+Math.sin(t*.7)*.04;hd.rotation.z=Math.sin(t*.5)*.07+(o>0?Math.sin(t*30)*.02*o:0);b.rotation.y=Math.sin(t*.35)*.08;
ARM.forEach(A=>{A.ar.rotation.z=A.s*(Math.sin(t*.8+A.s)*.06-o*.1);A.ar.rotation.x=Math.sin(t*.6)*.05;A.F.forEach((j,i)=>j.rotation.x=.3+Math.sin(t*1.6+i)*.25+o*.4);});
pl.intensity=.7+o*.8+.15*Math.sin(t*3);DR.forEach(q=>{const k=((t+q.p)%2.5)/2.5;q.d.position.y=3.2-k*k*2.2;q.d.visible=k<.95;});};});}
// 肉體變異的乳牛：黑白花紋的乳牛，整顆頭從中間裂成四片肉瓣，裡面是一圈圈尖牙和鮮紅的肉，肉瓣會慢慢張開又闔上
function buildCow(){return piece(g=>{pBase(1,'#1e1a10');let _s=41;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const[hx,ht]=canvasTex(128,64);hx.fillStyle='#f2efe8';hx.fillRect(0,0,128,64);hx.fillStyle='#16141a';
for(let i=0;i<9;i++){const cx=rr()*128,cy=rr()*64,r=6+rr()*12;hx.beginPath();for(let k=0;k<=14;k++){const a=k/14*6.28,rad=r*(.7+.5*Math.sin(a*3+i)*.6+rr()*.25);hx.lineTo(cx+Math.cos(a)*rad*1.3,cy+Math.sin(a)*rad);}hx.fill();}
const Hd=M('#ffffff',{map:ht}),Wt=M('#f2efe8'),Bk=M('#16141a'),Hf=M('#2a2420'),Pk=M('#e8a8a0'),Fl=M('#c0283a',{e:'#3a0408'}),Fd=M('#6a0a18',{e:'#200004'}),Th=M('#f0ead0'),Ey=M('#e8e0c0',{e:'#302810'});
const b=new THREE.Group();g.add(b);
const bod=new THREE.Group();bod.position.set(0,2.45,-.25);b.add(bod);sph(1,Hd,bod,[0,0,0],[.78,.78,1.55]);sph(.7,Hd,bod,[0,.05,1.05],[.95,.95,.8]);
sph(.32,Pk,bod,[0,-.68,-.55],[1,.6,1.1]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>sph(.05,Pk,bod,[q[0]*.12,-.9,-.55+q[1]*.13],[1,1.6,1]));
[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>{const x=q[0]*.45,z=q[1]*1.05-.25,Kn=V(x,1.15,z+(q[1]>0?.08:-.08));cyl(V(x,2.1,z),Kn,.2,.13,Hd,b);sph(.13,Wt,b,Kn.toArray());cyl(Kn,V(x,.72,z),.12,.11,Wt,b);cyl(V(x,.72,z),V(x,.58,z+.03),.14,.15,Hf,b);});
const tl=new THREE.Group();tl.position.set(0,2.85,-1.75);b.add(tl);add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(0,-.5,-.15),V(0,-1.2,-.12)]),8,.04,4,false),Wt,tl);sph(.1,Bk,tl,[0,-1.28,-.12],[1,1.8,1]);
cyl(V(0,2.75,.95),V(0,2.7,1.85),.5,.4,Hd,b);sph(.28,Pk,b,[0,2.15,1.25],[.8,1.2,.8]);
const hd=new THREE.Group();hd.position.set(0,2.7,2.0);hd.scale.setScalar(1.6);b.add(hd);sph(.42,Fd,hd,[0,0,.05],[1,1,.6]);
const RT=[];for(let r=0;r<2;r++){const n=10-r*3,R=.3-r*.12;for(let i=0;i<n;i++){const a=i/n*6.28,c=add(new THREE.ConeGeometry(.035,.14,4),Th,hd,[Math.cos(a)*R,Math.sin(a)*R,.18+r*.04]);c.rotation.set(0,0,a+Math.PI/2);c.rotateX(-.9);}}
sph(.1,BM('#1a0204'),hd,[0,0,.2],[1,1,.4]);
const PT=[];for(let i=0;i<4;i++){const pv=new THREE.Group();pv.rotation.z=i*Math.PI/2+Math.PI/4;hd.add(pv);const hg=new THREE.Group();hg.position.y=.3;pv.add(hg);
sph(.42,Hd,hg,[0,.02,.4],[.5,.14,1.05]);sph(.38,Fl,hg,[0,-.04,.4],[.45,.1,1]);
for(let k=0;k<5;k++){[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(.03,.13,4),Th,hg,[s*.17*Math.sin(.4+k*.5),-.08,.1+k*.15]);c.rotation.x=Math.PI;});}
const vv=add(new THREE.BoxGeometry(.03,.012,.5),Fd,hg,[0,-.1,.4]);
if(i===0){[-1,1].forEach(s=>{const e=sph(.12,Hd,hg,[s*.26,.05,.15],[1.3,.4,.8]);e.rotation.z=s*.4;sph(.065,Ey,hg,[s*.12,.06,.55],[1,.6,1]);sph(.03,Bk,hg,[s*.12,.09,.57],[1,.5,1]);const hn=add(new THREE.ConeGeometry(.05,.22,6),Th,hg,[s*.15,.12,.12]);hn.rotation.set(-.6,0,-s*.5);});}
if(i===2)sph(.1,Bk,hg,[0,.06,.75],[1.4,.4,.7]);PT.push({hg,p:rr()*6});}
const DR=[];for(let i=0;i<3;i++){const d=sph(.04,Fl,hd,[(rr()-.5)*.4,-.4,.5],[1,1.8,1]);DR.push({d,p:rr()*3});}
return t=>{const c=t%6;const op=c<1.2?.35+.9*Math.sin(c/1.2*Math.PI/2):c<3.5?1.25+Math.sin(t*9)*.05:c<4.5?1.25-.9*((c-3.5)/1):.35+Math.sin(t*1.3)*.05;
PT.forEach(q=>{q.hg.rotation.x=-op-Math.sin(t*2.3+q.p)*.06;});hd.rotation.x=.15+Math.sin(t*.6)*.08;hd.rotation.y=Math.sin(t*.45)*.2;hd.rotation.z=Math.sin(t*.8)*.1;
bod.scale.y=1+.02*Math.sin(t*1.6);tl.rotation.z=Math.sin(t*1.7)*.35;tl.rotation.x=Math.sin(t*1.1)*.1;DR.forEach(q=>{const k=((t+q.p)%2)/2;q.d.position.y=-.4-k*k*1.7;q.d.visible=k<.9;});};});}
// 李曉玲（傳奇夥伴）：米金色鮑伯頭加兩側小丸子、左側紅梅髮飾、黑色短袖羅紋上衣（腰側鏤空交叉帶）、紅黑格紋百褶短裙、右腿霓虹塗鴉褲襪（同側槍套）、左腿純黑、雙臂灰墨刺青
// 左右以她自己為準（-x 是她的右邊）；對照設計圖（定稿）的正面圖
function buildXiaoling(){return piece(g=>{pBase(1,'#3a1630');let _s=53;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const b=new THREE.Group();g.add(b);DEF=b;
// 皮膚用比較柔和的三階色階，臉才不會被切成一半亮一半暗
const GS=new THREE.DataTexture(new Uint8Array([200,222,240]),3,1,THREE.LuminanceFormat);GS.minFilter=GS.magFilter=THREE.NearestFilter;GS.needsUpdate=true;
const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t;};
// 取色：金髮、粉紫眼、梅花紅、紅黑格紋、霓虹紫粉綠
const SKN=new THREE.MeshToonMaterial({color:'#f4d6c4',gradientMap:GS,side:THREE.DoubleSide}),HR=M('#e4d29c'),HRd=M('#bfa86e'),K=M('#141218'),K2=M('#24212a'),SV=M('#d8d8e0'),PL=M('#c81e3a'),PLc=M('#f0c43a'),LTH=M('#16141a');
const plaid=(()=>{const[c,x]=cvs(32,32);x.fillStyle='#b01c2c';x.fillRect(0,0,32,32);x.fillStyle='rgba(12,8,12,.78)';x.fillRect(0,11,32,7);x.fillRect(11,0,7,32);
x.fillStyle='rgba(12,8,12,.4)';x.fillRect(0,3,32,2);x.fillRect(3,0,2,32);x.fillRect(0,25,32,2);x.fillRect(25,0,2,32);x.fillStyle='rgba(255,214,170,.45)';x.fillRect(0,14,32,1);x.fillRect(14,0,1,32);return rep(T(c),7,2);})();
const neon=(()=>{const[c,x]=cvs(32,64);x.fillStyle='#120a1a';x.fillRect(0,0,32,64);
const gr=x.createRadialGradient(16,30,0,16,30,11);gr.addColorStop(0,'#ff7ad8');gr.addColorStop(.5,'#9a3ad8');gr.addColorStop(1,'rgba(60,20,90,0)');x.fillStyle=gr;x.fillRect(0,16,32,28);
x.lineWidth=2;[[9,8,'#b04cff'],[24,12,'#c04cff'],[20,52,'#ff4fae']].forEach(q=>{x.strokeStyle=q[2];x.beginPath();x.arc(q[0],q[1],4.5,0,7);x.stroke();});
const bolt=(X,Y,col)=>{x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X-4,Y+6);x.lineTo(X+1,Y+6);x.lineTo(X-3,Y+13);x.stroke();};bolt(7,40,'#46ff86');bolt(28,24,'#ff4fae');bolt(14,58,'#46ff86');
x.strokeStyle='#ff4fae';x.lineWidth=1.5;x.beginPath();x.moveTo(2,20);x.quadraticCurveTo(16,6,30,22);x.stroke();x.strokeStyle='#46ff86';x.beginPath();x.moveTo(30,44);x.quadraticCurveTo(14,60,2,46);x.stroke();
x.fillStyle='#ffffff';for(let i=0;i<8;i++)x.fillRect(Math.floor(rr()*32),Math.floor(rr()*64),1,1);return rep(T(c),1,1);})();
const NEON=M('#ffffff',{map:neon,e:'#5a4a66',em:neon});
const tat=(()=>{const[c,x]=cvs(64,64);x.fillStyle='#f4d6c4';x.fillRect(0,0,64,64);
x.fillStyle='rgba(90,90,100,.55)';for(let i=0;i<9;i++){x.beginPath();x.ellipse(rr()*64,rr()*64,6+rr()*8,3+rr()*4,rr()*3,0,7);x.fill();}
x.strokeStyle='rgba(60,60,70,.8)';x.lineWidth=1;for(let i=0;i<12;i++){const X=rr()*64,Y=rr()*64;x.beginPath();x.arc(X,Y,3+rr()*4,0,3.5);x.stroke();}
x.strokeStyle='#55555e';x.lineWidth=3;x.beginPath();x.moveTo(0,52);x.bezierCurveTo(16,30,30,62,46,34);x.bezierCurveTo(54,20,40,10,64,6);x.stroke();
x.strokeStyle='#8a8a92';x.lineWidth=1;for(let i=0;i<14;i++){const t=i/13,X=t*60,Y=48-Math.sin(t*6)*12-t*20;x.beginPath();x.arc(X,Y,2,0,3);x.stroke();}
[[12,16],[36,52],[54,24],[22,40]].forEach(q=>{x.fillStyle='#c81e3a';for(let k=0;k<5;k++){const a=k/5*6.28;x.beginPath();x.arc(q[0]+Math.cos(a)*3,q[1]+Math.sin(a)*3,2.4,0,7);x.fill();}x.fillStyle='#f0c43a';x.fillRect(q[0]-1,q[1]-1,2,2);});
[[30,14],[8,30]].forEach(q=>{x.fillStyle='#3a3640';x.beginPath();x.ellipse(q[0]-3,q[1],3,4.5,-.4,0,7);x.ellipse(q[0]+3,q[1],3,4.5,.4,0,7);x.fill();x.fillStyle='#1a1418';x.fillRect(q[0],q[1]-4,1,8);});
x.fillStyle='#1e1a1e';x.font='7px monospace';x.fillText('eyes in the sky',1,62);return T(c);})();
const TAT=M('#ffffff',{map:tat});
const rib=(()=>{const[c,x]=cvs(8,4);x.fillStyle='#1a181e';x.fillRect(0,0,8,4);x.fillStyle='#2c2932';x.fillRect(0,0,2,4);x.fillRect(4,0,2,4);return rep(T(c),24,3);})();
const RIB=M('#ffffff',{map:rib});
const P3=(r,ph,y)=>[r*Math.sin(ph),y,r*Math.cos(ph)];
// 腿：左腿（+x）霓虹塗鴉褲襪、右腿（-x）純黑；厚底扣帶長靴
[-1,1].forEach(s=>{const LG2=s<0?NEON:K2;
cyl(V(s*.17,3.32,0),V(s*.152,1.94,.02),.168,.124,LG2);sph(.112,LG2,null,[s*.146,1.9,.03],[1,1.1,1]);
cyl(V(s*.15,1.9,.03),V(s*.138,1.74,.02),.11,.105,LG2);
cyl(V(s*.138,1.58,.03),V(s*.14,.84,.02),.135,.11,LTH);ring(V(s*.138,1.58,.03),UP,.135,.022,K);sph(.11,LTH,null,[s*.14,1.36,-.03],[1,1.5,1]);
[1.45,1.2,.98].forEach(y=>{ring(V(s*.139,y,.02),UP,.13-(1.45-y)*.04,.02,K);add(new THREE.BoxGeometry(.06,.06,.03),SV,null,[s*.255,y,.04]);});
sph(.14,LTH,null,[s*.15,.82,.1],[.8,.62,1.6]);add(new THREE.BoxGeometry(.27,.18,.5),K,null,[s*.15,.66,.08]);add(new THREE.BoxGeometry(.28,.025,.51),M('#3a3640'),null,[s*.15,.72,.08]);});
// 右大腿的槍套（Glock）：兩圈綁帶、外側的槍套和露出來的握把
[2.5,2.24].forEach(y=>ring(V(-.162,y,.01),V(.01,1,0),.162,.022,K));
const hl=add(new THREE.BoxGeometry(.1,.42,.2),M('#221e1e'),null,[-.33,2.32,.02]);hl.rotation.z=-.05;add(new THREE.BoxGeometry(.035,.6,.012),K,null,[-.36,1.85,.1]);ring(V(-.36,1.53,.1),V(0,0,1),.03,.008,SV);
ring(V(.162,2.5,.01),V(-.01,1,0),.162,.024,K);add(new THREE.BoxGeometry(.06,.05,.03),SV,null,[.17,2.5,.17]);
// 紅黑格紋百褶短裙、皮帶與鏈條
const skP=[[2.86,.76],[3.05,.68],[3.28,.57],[3.47,.48]],skR=y=>interp(skP,y),pl=(ph,y)=>.045*Math.abs(Math.sin(ph*9))*Math.min(1,(3.47-y)/.6);
add(surf(140,14,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.47-v*(3.47-2.86);return P3(skR(y)+pl(ph,y),ph,y);}),M('#ffffff',{map:plaid}));
ring(V(0,3.44,0),V(0,1,0),.49,.04,K);add(new THREE.BoxGeometry(.13,.1,.04),SV,null,[0,3.44,.52]);add(new THREE.BoxGeometry(.07,.05,.045),K,null,[0,3.44,.53]);
for(let i=0;i<=16;i++){const t=i/16,ph=.35+t*1.5,y=3.4-Math.sin(t*Math.PI)*.32,r=skR(y)+pl(ph,y)+.05;sph(.022,SV,null,P3(r,ph,y));}
// 上身：黑色羅紋短版上衣（方領、腰側鏤空交叉帶），露出肩膀
const tX=[[3.3,.38],[3.9,.39],[4.2,.47],[4.5,.53],[4.7,.55],[4.82,.47],[4.92,.26],[5.0,.13]],tZ=[[3.3,.3],[3.9,.29],[4.2,.33],[4.5,.35],[4.7,.32],[4.82,.27],[4.92,.18],[5.0,.12]];
const TB=(ph,y,d)=>[(interp(tX,y)+d)*Math.sin(ph),y,(interp(tZ,y)+d)*Math.cos(ph)];
add(surf(64,30,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.0-v*1.7;return TB(ph,y,0);}),SKN);
add(surf(64,10,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=4.66-v*.56;return TB(ph,y,.02);}),RIB);
[0,Math.PI].forEach(c=>add(surf(26,8,(u,v)=>{const ph=c-1.05+u*2.1,y=4.12-v*.62;return TB(ph,y,.02);}),RIB));
[-1,1].forEach(s=>sph(.285,RIB,null,[s*.21,4.42,.22],[1,.95,.95]));
const zc=y=>{const dy=(y-4.42)/.95,q=.0343-dy*dy;return Math.max(interp(tZ,y)+.03,q>0?.22+.95*Math.sqrt(q)+.015:0);};
add(new THREE.BoxGeometry(.5,.03,.03),K,null,[0,4.66,zc(4.66)-.02]);
ring(V(0,4.5,zc(4.5)+.02),V(0,.1,1),.05,.013,SV);
[-1,1].forEach(s=>{add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*.24,4.64,.34),V(s*.31,4.93,.14),V(s*.32,4.94,-.12),V(s*.25,4.62,-.32)]),Math.round(20*Q)+4,.04,5,false),RIB);
const cr=(y0,y1)=>{const P=[];for(let k=0;k<=6;k++){const t=k/6,ph=s*(1.05+t*(Math.PI-2.1)),y=y0+(y1-y0)*t;P.push(V(...TB(ph,y,.035)));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),Math.round(18*Q)+4,.016,4,false),K);};
cr(4.06,3.56);cr(3.56,4.06);cr(3.8,3.8);});
// 頸圈（O 環）和十字、圓牌項鍊
cyl(V(0,4.8,0),V(0,5.28,-.02),.1,.095,SKN);ring(V(0,5.0,0),UP,.108,.022,K);ring(V(0,4.98,.12),V(0,0,1),.032,.008,SV);
for(let i=0;i<=14;i++){const t=i/14,a=(t-.5)*2.3,y=4.98-Math.cos(a*.7)*.28+.04,P=V(Math.sin(a)*.17,y,0);P.z=Math.max(zc(y),.12)+.01;sph(.011,SV,null,P.toArray());}
const pz=zc(4.66)+.02;add(new THREE.BoxGeometry(.03,.13,.02),SV,null,[-.03,4.62,pz]);add(new THREE.BoxGeometry(.09,.03,.02),SV,null,[-.03,4.64,pz]);
const tg=add(new THREE.CylinderGeometry(.04,.04,.012,10),SV,null,[.05,4.64,pz]);tg.rotation.x=Math.PI/2;
// 手臂：雙臂滿版刺青（龍、紅花、蝴蝶、eyes in the sky），露指手套、鉚釘手環、臂環綁帶；左手拿著手機
let SCR=null,SCRL=null;
[-1,1].forEach(s=>{const Sh=V(s*.56,4.66,0),E=s<0?V(-.84,3.92,.08):V(.68,3.96,.32),Wr=s<0?V(-.92,4.5,.3):V(.5,4.12,.86);
cyl(Sh,E,.088,.072,TAT);sph(.072,TAT,null,E.toArray());cyl(E,Wr,.07,.054,TAT);
sph(.15,RIB,null,Sh.toArray(),[1,1.05,1]);cyl(Sh,L(Sh,E,.3),.13,.11,RIB);ring(L(Sh,E,.3),E.clone().sub(Sh),.11,.012,K);
ring(L(Sh,E,.52),E.clone().sub(Sh),.088,.022,K);const bb=L(Sh,E,.52);add(new THREE.BoxGeometry(.04,.08,.03),SV,null,[bb.x+s*.09,bb.y,bb.z]);
const fd=Wr.clone().sub(E),rb=L(E,Wr,.78);ring(rb,fd,.064,.02,K);for(let k=0;k<6;k++){const a=k/6*6.28,n=fd.clone().normalize(),t1=new THREE.Vector3().crossVectors(n,UP).normalize(),t2=new THREE.Vector3().crossVectors(n,t1);
const p=rb.clone().add(t1.multiplyScalar(Math.cos(a)*.08)).add(t2.multiplyScalar(Math.sin(a)*.08));add(new THREE.ConeGeometry(.012,.03,4),SV,null,p.toArray());}
cyl(L(E,Wr,.9),Wr,.058,.056,K);
const hd=fd.clone().normalize(),hp=Wr.clone().add(hd.clone().multiplyScalar(.09)),h=sph(.07,K,null,hp.toArray(),[.62,1.3,1]);h.quaternion.setFromUnitVectors(UP,hd);
sph(.045,SKN,null,hp.clone().add(hd.clone().multiplyScalar(.07)).toArray(),[.7,1,.8]);
if(s<0){// Glock：滑套、槍身、往後斜的握把、扳機護弓，槍口朝前略往下
const gp=new THREE.Group();gp.position.copy(hp).add(V(0,.02,.02));gp.quaternion.setFromUnitVectors(V(0,0,1),V(-.12,1,.15).normalize());gp.scale.setScalar(1.5);b.add(gp);
const GK=M('#3c3c46'),GD=M('#5a5a66');add(new THREE.BoxGeometry(.06,.07,.34),GK,gp,[0,.07,.08]);add(new THREE.BoxGeometry(.05,.05,.3),GD,gp,[0,.02,.07]);
const gr=add(new THREE.BoxGeometry(.055,.17,.08),GK,gp,[0,-.05,-.04]);gr.rotation.x=-.3;ring(V(0,-.01,.05),V(1,0,0),.035,.008,GK,gp);
add(new THREE.BoxGeometry(.02,.02,.01),SV,gp,[0,.115,-.08]);add(new THREE.CircleGeometry(.018,8),M('#000'),gp,[0,.07,.252]);}
else{// 手機：橫拿，螢幕朝前略朝上，像拿給別人看；螢幕會發光
const ph=new THREE.Group();ph.position.copy(hp).add(V(-.04,.14,.05));ph.rotation.set(-.35,-.15,Math.PI/2);ph.scale.setScalar(2);b.add(ph);add(new THREE.BoxGeometry(.15,.28,.02),K,ph);
SCR=new THREE.MeshBasicMaterial({color:'#9a7aff'});add(new THREE.PlaneGeometry(.13,.24),SCR,ph,[0,0,.012]);
const gl=new THREE.PointLight('#a080ff',.7,1.6,1.5);gl.position.set(0,0,.25);ph.add(gl);SCRL=gl;}
});
// 頭：粉紫色眼睛、眼下淚痣、耳骨環
const hg=new THREE.Group();hg.position.set(0,5.45,0);b.add(hg);
sph(.4,SKN,hg,[0,0,0],[.9,1,.93]);sph(.3,SKN,hg,[0,-.13,.04],[.8,.88,.86]);
(function(){const W=512,Hh=360,[c,x]=cvs(W,Hh);x.lineCap='round';x.lineJoin='round';
[[120,215],[392,215]].forEach(p=>{const gr=x.createRadialGradient(p[0],p[1],0,p[0],p[1],48);gr.addColorStop(0,'rgba(255,130,150,.45)');gr.addColorStop(1,'rgba(255,130,150,0)');x.fillStyle=gr;x.beginPath();x.ellipse(p[0],p[1],56,34,0,0,7);x.fill();});
[[150,-1],[362,1]].forEach(q=>{const ex=q[0],ey=140,f=q[1];x.save();x.translate(ex,ey);x.scale(f*1.35,1.35);
x.beginPath();x.moveTo(-44,6);x.quadraticCurveTo(-8,-34,44,-10);x.quadraticCurveTo(30,30,-44,6);x.closePath();x.fillStyle='#fbf6f4';x.fill();x.save();x.clip();
const ig=x.createLinearGradient(0,-30,0,30);ig.addColorStop(0,'#5a2e6e');ig.addColorStop(.55,'#b27ad0');ig.addColorStop(1,'#f0b8e8');x.fillStyle=ig;x.beginPath();x.ellipse(2,2,23,28,0,0,7);x.fill();
x.fillStyle='#24142c';x.beginPath();x.ellipse(2,0,9,13,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(10,-8,6,5,0,0,7);x.fill();x.beginPath();x.arc(-8,12,3,0,7);x.fill();x.restore();
x.strokeStyle='#1e1620';x.lineWidth=5;x.beginPath();x.moveTo(-48,8);x.quadraticCurveTo(-8,-38,48,-12);x.lineTo(58,-20);x.stroke();
x.strokeStyle='#8a6a40';x.lineWidth=3;x.beginPath();x.moveTo(-34,-52);x.quadraticCurveTo(4,-66,42,-54);x.stroke();x.restore();});
x.fillStyle='#3a2028';x.beginPath();x.arc(392,200,5,0,7);x.fill();
x.strokeStyle='rgba(170,108,98,.7)';x.lineWidth=3;x.beginPath();x.moveTo(259,214);x.quadraticCurveTo(266,226,256,230);x.stroke();
x.fillStyle='#fbf4f2';x.beginPath();x.moveTo(226,272);x.quadraticCurveTo(258,304,296,266);x.quadraticCurveTo(258,282,226,272);x.fill();x.strokeStyle='#9a3a52';x.lineWidth=4;x.beginPath();x.moveTo(222,268);x.quadraticCurveTo(258,306,300,262);x.stroke();x.fillStyle='#3a2028';x.beginPath();x.arc(312,292,3,0,7);x.fill();
const t=new THREE.CanvasTexture(c),fm=new THREE.MeshToonMaterial({map:t,gradientMap:GS,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
add(new THREE.SphereGeometry(.4015,48,32,Math.PI/2-.9,1.8,1.2,1.15),fm,hg,[0,0,0],[.9,1,.93]).renderOrder=2;})();
[-1,1].forEach(s=>{sph(.07,SKN,hg,[s*.36,-.04,-.02],[.5,1,.8]);[[.12,0],[.06,.05],[-.02,.07]].forEach(q=>ring(V(s*.4,-.04+q[0],q[1]-.02),V(s,0,0),.035,.008,SV,hg));});
// 金色短髮、齊瀏海；兩側小丸子用黑緞帶綁起；右側一朵金蕊紅梅
add(new THREE.SphereGeometry(.43,Math.round(48*Q)+6,Math.round(24*Q)+4,0,Math.PI*2,0,1.42),HR,hg,[0,.02,-.02],[.95,1,1]);
const bobR=[[-.4,.45],[-.2,.49],[0,.47],[.2,.43],[.32,.32]];
add(surf(90,20,(u,v)=>{const a=.95+u*(2*Math.PI-1.9),yb=-.38+.03*Math.sin(a*9),y=.32+(yb-.32)*v,r=interp(bobR,y);return[r*Math.sin(a),y,r*Math.cos(a)-.01];}),HR,hg);
function shell(aA,aB,eT,ebf,rf,nu,nv,mt){return add(surf(nu,nv,(u,v)=>{const a=aA+(aB-aA)*u,eb=ebf(a),e=eT+(eb-eT)*v,r=rf(e,a);return[r*Math.sin(a)*Math.cos(e),.02+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),mt||HR,hg);}
shell(-1.12,1.12,1.3,a=>.15+.025*Math.abs(Math.sin(a*16)),(e,a)=>.438+.03*Math.min(1,Math.max(0,(.6-e)/1.1)),64,22);
[-1,1].forEach(s=>shell(s>0?.98:-1.42,s>0?1.42:-.98,1.2,a=>-.95+.06*Math.sin(a*20),(e)=>.445,16,18));
const BUN=[-1,1].map(s=>{const p=V(s*.31,.36,-.06);sph(.165,HR,hg,p.toArray());sph(.08,HRd,hg,[p.x+s*.05,p.y+.06,p.z+.1]);
bow(V(s*.27,.24,.02),V(s*.6,-.2,.7),.6,K,hg);[-.02,.03].forEach((o,k)=>{const t=add(new THREE.BoxGeometry(.035,.36,.01),K,hg,[s*(.33+o),.04,.02+k*.03]);t.rotation.z=s*(.08+k*.1);});return p;});
const pm=new THREE.Group();pm.position.set(.37,.26,.16);pm.quaternion.setFromUnitVectors(V(0,0,1),V(.8,.2,.6).normalize());hg.add(pm);
for(let k=0;k<5;k++){const a=k/5*6.28;sph(.05,PL,pm,[Math.cos(a)*.06,Math.sin(a)*.06,0],[1,1,.45]);}sph(.026,PLc,pm,[0,0,.02]);
for(let k=0;k<6;k++){const a=k/6*6.28;add(new THREE.BoxGeometry(.006,.006,.04),PLc,pm,[Math.cos(a)*.02,Math.sin(a)*.02,.04]);}
return t=>{b.rotation.z=Math.sin(t*.8)*.02;b.position.y=Math.max(0,Math.sin(t*1.6))*.012;const tilt=(t%7)<2;hg.rotation.x=.04;hg.rotation.z+=((tilt?-.12:0)-hg.rotation.z)*.08;hg.rotation.y=Math.sin(t*.5)*.15;
if(SCR){SCR.color.setHSL(.72+.06*Math.sin(t*2.3),.8,.62+.1*Math.sin(t*5.1));SCRL.intensity=.6+.2*Math.sin(t*5.1);}};});}
// 諾克提斯（傳奇夥伴）：金色層次短髮、綠眼睛摀著嘴笑、菱形水晶耳墜加耳骨環、鵝黃寬鬆襯衫外套（捲袖、後背滑落露肩）、黑色細肩帶背心、淺灰高腰牛仔短褲（兩側開衩）、褲頭的捕夢網、右大腿紅色眼睛刺青、白襪白球鞋
// 左右以她自己為準（-x 是她的右邊）；對照設計圖的正面圖：左手摀著嘴笑，右手自然垂下
function buildNoctis(){return piece(g=>{pBase(1,'#2c2848');let _s=71;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const b=new THREE.Group();g.add(b);DEF=b;
const GS=new THREE.DataTexture(new Uint8Array([200,222,240]),3,1,THREE.LuminanceFormat);GS.minFilter=GS.magFilter=THREE.NearestFilter;GS.needsUpdate=true;
const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t;};
const SKN=new THREE.MeshToonMaterial({color:'#f6dccb',gradientMap:GS,side:THREE.DoubleSide}),HR=M('#ead392'),HRd=M('#c9ad66'),JK=M('#efdc8e'),JKd=M('#d2bc6c'),K=M('#1a181e'),WH=M('#f4f3ee'),GR=M('#cdd0d4'),SOLE=M('#26262c'),SV=M('#d8dce4');
const den=(()=>{const[c,x]=cvs(32,32);x.fillStyle='#bfc3c9';x.fillRect(0,0,32,32);for(let i=0;i<32;i+=2){x.fillStyle='rgba(120,126,136,.22)';x.fillRect(0,i,32,1);}for(let i=0;i<60;i++){x.fillStyle=rr()<.5?'rgba(255,255,255,.25)':'rgba(90,96,108,.2)';x.fillRect(Math.floor(rr()*32),Math.floor(rr()*32),2,1);}return rep(T(c),6,2);})();
const DEN=M('#ffffff',{map:den}),DENd=M('#9a9ea6');
const P3=(r,ph,y)=>[r*Math.sin(ph),y,r*Math.cos(ph)];
// 腿：光腿，右大腿正面一個紅色部落紋樣的眼睛（菱形瞳孔）；白色短襪、白球鞋
[-1,1].forEach(s=>{const H=V(s*.17,3.32,0),Kn=V(s*.15,1.92,.03),A=V(s*.136,.98,0);
cyl(H,Kn,.17,.122,SKN);sph(.112,SKN,null,[Kn.x,Kn.y,Kn.z],[1,1.1,1]);cyl(Kn,A,.112,.07,SKN);sph(.092,SKN,null,[s*.142,1.52,-.035],[1,1.9,1]);
cyl(V(s*.136,1.1,0),V(s*.138,.74,.02),.082,.086,WH);ring(V(s*.136,1.08,0),UP,.08,.018,WH);
sph(.16,WH,null,[s*.142,.74,.1],[.86,.58,1.62]);add(new THREE.BoxGeometry(.27,.07,.5),SOLE,null,[s*.142,.6,.1]);add(new THREE.BoxGeometry(.28,.04,.52),WH,null,[s*.142,.65,.1]);
sph(.09,GR,null,[s*.142+s*.07,.75,-.06],[.5,.7,1]);for(let k=0;k<3;k++)add(new THREE.BoxGeometry(.11,.012,.02),GR,null,[s*.142,.85-k*.035,.24-k*.05]).rotation.x=-.5;});
// 右大腿的刺青：貼在大腿正面的一片曲面，透明底的紅色紋樣
(function(){const[c,x]=cvs(64,96);x.clearRect(0,0,64,96);x.strokeStyle='#a8141e';x.fillStyle='#a8141e';x.lineCap='round';x.lineWidth=3;
x.beginPath();x.moveTo(8,48);x.quadraticCurveTo(32,24,56,48);x.quadraticCurveTo(32,72,8,48);x.stroke();
x.lineWidth=2;x.beginPath();x.moveTo(32,34);x.lineTo(40,48);x.lineTo(32,62);x.lineTo(24,48);x.closePath();x.fill();x.fillStyle='#f6dccb';x.beginPath();x.moveTo(32,42);x.lineTo(35,48);x.lineTo(32,54);x.lineTo(29,48);x.closePath();x.fill();
x.strokeStyle='#a8141e';[[-1],[1]].forEach(q=>{const f=q[0];x.lineWidth=3;x.beginPath();x.moveTo(32+f*6,26);x.quadraticCurveTo(32+f*20,10,32+f*14,2);x.stroke();x.beginPath();x.moveTo(32+f*6,70);x.quadraticCurveTo(32+f*22,84,32+f*12,94);x.stroke();
x.lineWidth=2;x.beginPath();x.moveTo(32+f*26,48);x.quadraticCurveTo(32+f*31,36,32+f*24,26);x.stroke();x.beginPath();x.moveTo(32+f*26,48);x.quadraticCurveTo(32+f*31,60,32+f*24,70);x.stroke();});
x.lineWidth=3;x.beginPath();x.moveTo(32,20);x.lineTo(32,4);x.moveTo(32,76);x.lineTo(32,92);x.stroke();
const t=new THREE.CanvasTexture(c),H=V(-.17,3.32,0),Kn=V(-.15,1.92,.03);
add(surf(14,14,(u,v)=>{const y=3.05-v*.78,k=(3.32-y)/1.4,cx=H.x+(Kn.x-H.x)*k,cz=H.z+(Kn.z-H.z)*k,r=(.17+(.122-.17)*k)+.004,ph=-.75+u*1.5;return[cx+r*Math.sin(ph),y,cz+r*Math.cos(ph)];}),M('#ffffff',{map:t,op:1}));})();
// 淺灰高腰牛仔短褲：腰臀一圈，兩條褲管外側開衩；腰頭、皮帶環、銅扣、口袋縫線
const shP=[[3.1,.4],[3.3,.41],[3.5,.395],[3.66,.38]],shR=y=>interp(shP,y);
add(surf(64,10,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.66-v*.58,r=shR(y);return[r*Math.sin(ph),y,r*.8*Math.cos(ph)+.01];}),DEN);
add(surf(24,4,(u,v)=>{const x=-.2+u*.4,y=3.1-v*.12;return[x,y,.005+.3*Math.sqrt(Math.max(0,1-x*x/.17))*(1-v*.3)];}),DEN);
[-1,1].forEach(s=>{add(surf(40,6,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.12-v*.26,r=.2+(3.12-y)*.1,a=ph,sl=Math.max(0,Math.cos(a-s*Math.PI/2));const gap=sl>.97&&y<2.98?.03:0;return[s*.175+(r+gap)*Math.sin(a),y,.01+r*.95*Math.cos(a)];}),DEN);
ring(V(s*.175,2.865,.01),UP,.224,.014,DENd);});
ring(V(0,3.64,.005),UP,.385,.035,DEN).scale.set(1,.8,1);add(new THREE.CylinderGeometry(.03,.03,.02,10),M('#b08a4a'),null,[0,3.64,.33]).rotation.x=Math.PI/2;
[-.3,-.12,.12,.3].forEach(x=>add(new THREE.BoxGeometry(.04,.12,.02),DENd,null,[x,3.62,.8*Math.sqrt(Math.max(0,.16-x*x))+.035]));
add(new THREE.BoxGeometry(.012,.36,.01),DENd,null,[.02,3.43,.325]);
[-1,1].forEach(s=>{const c=new THREE.CatmullRomCurve3([V(s*.08,3.6,.322),V(s*.24,3.44,.27),V(s*.36,3.38,.17)]);add(new THREE.TubeGeometry(c,8,.009,3,false),DENd);});
// 捕夢網：掛在左邊的褲頭，環、網、珠子和三根藍灰色的羽毛，會輕輕晃
const dc=new THREE.Group();dc.position.set(.38,3.56,.15);b.add(dc);const dcs=new THREE.Group();dcs.position.y=-.06;dc.add(dcs);
const DW=M('#7a5634'),DWb=M('#e8e2d2');add(new THREE.BoxGeometry(.012,.16,.012),DW,dcs,[0,-.06,0]);
const hoop=new THREE.Group();hoop.position.set(0,-.27,0);hoop.rotation.y=.55;dcs.add(hoop);
ring(V(0,0,0),V(0,0,1),.12,.014,DW,hoop);for(let k=0;k<8;k++){const a=k/8*6.28;const p=add(new THREE.BoxGeometry(.005,.2,.004),DWb,hoop,[Math.cos(a)*.06,Math.sin(a)*.06,0]);p.rotation.z=a+.3;}
ring(V(0,0,0),V(0,0,1),.05,.005,DWb,hoop);sph(.016,M('#2a3a6a'),hoop,[0,0,.005]);
const FE=[];[[-.08,'#5a6c8a',.34],[0,'#e8e8ee',.4],[.08,'#3a4660',.3]].forEach(q=>{const fg=new THREE.Group();fg.position.set(q[0],-.1,0);hoop.add(fg);
add(new THREE.BoxGeometry(.006,.12,.006),DWb,fg,[0,-.06,0]);sph(.02,M('#2a3a6a'),fg,[0,-.12,0]);
const fs=new THREE.Shape();fs.moveTo(0,0);fs.quadraticCurveTo(.04,-q[2]*.4,0,-q[2]);fs.quadraticCurveTo(-.04,-q[2]*.4,0,0);const f=add(new THREE.ShapeGeometry(fs,6),M(q[1]),fg,[0,-.14,0]);
add(new THREE.BoxGeometry(.004,q[2]*.9,.004),M('#30343c'),fg,[0,-.14-q[2]*.45,.003]);FE.push(fg);});
// 上身：皮膚的身體、黑色細肩帶背心
const tX=[[3.5,.38],[3.9,.38],[4.2,.45],[4.5,.51],[4.7,.53],[4.82,.46],[4.92,.26],[5.0,.13]],tZ=[[3.5,.29],[3.9,.28],[4.2,.32],[4.5,.34],[4.7,.31],[4.82,.26],[4.92,.18],[5.0,.12]];
const TB=(ph,y,d)=>[(interp(tX,y)+d)*Math.sin(ph),y,(interp(tZ,y)+d)*Math.cos(ph)];
add(surf(64,30,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.0-v*1.5;return TB(ph,y,0);}),SKN);
add(surf(64,14,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,top=4.6-.05*Math.cos(ph)*Math.cos(ph),y=top-v*(top-3.55);return TB(ph,y,.012);}),K);
[-1,1].forEach(s=>sph(.28,K,null,[s*.205,4.4,.2],[1,.92,.95]));
[-1,1].forEach(s=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*.2,4.6,.4),V(s*.24,4.84,.2),V(s*.25,4.88,-.06),V(s*.22,4.6,-.3)]),Math.round(16*Q)+4,.014,4,false),K));
// 鵝黃色寬鬆襯衫外套：前面敞開，後背往下滑露出肩膀；翻領、鈕扣、胸前口袋
const bust=(ph,y)=>{const f=Math.max(0,Math.cos(ph));return .2*f*f*(y<4.4?1:Math.exp(-Math.pow((y-4.4)/.3,2)));};
const JR=(ph,y)=>{const top=interp(tX,Math.min(y,4.7));return[(top+.08+bust(ph,y)*.55+.03*(4.6-y))*Math.sin(ph),y,(interp(tZ,Math.min(y,4.7))+.08+bust(ph,y))*Math.cos(ph)];};
const jTop=ph=>{const c=Math.cos(ph);return c>0?4.5+.28*c:4.5+.22*c;};
add(surf(80,22,(u,v)=>{const ph=.5+u*(2*Math.PI-1),top=jTop(ph),y=top-v*(top-3.42+.04*Math.cos(ph));return JR(ph,y);}),JK);
[-1,1].forEach(s=>{const ed=y=>V(...JR(s*.5,y));const P=[];for(let k=0;k<=8;k++){const y=3.42+k/8*(jTop(.5)-3.42);P.push(ed(y));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),12,.03,4,false),JKd);
const lp=new THREE.Shape();lp.moveTo(0,0);lp.lineTo(.13,-.02);lp.lineTo(.1,-.3);lp.lineTo(0,-.4);lp.closePath();const lm=add(new THREE.ShapeGeometry(lp),JKd,null,ed(4.76).toArray());lm.lookAt(lm.position.clone().add(V(s*.9,.1,1)));lm.scale.x=-s;
for(let k=0;k<3;k++){const p=ed(3.62+k*.3);add(new THREE.CylinderGeometry(.022,.022,.015,8),M('#8a7650'),null,[p.x-s*.03,p.y,p.z+.01]).rotation.x=Math.PI/2;}
const pk=V(...JR(s*.9,4.25));const pm=add(new THREE.BoxGeometry(.16,.15,.01),JKd,null,pk.toArray());pm.lookAt(pk.clone().add(V(Math.sin(s*.9),0,Math.cos(s*.9))));});
const tp=[];for(let k=0;k<=40;k++){const ph=.5+k/40*(2*Math.PI-1);tp.push(V(...JR(ph,jTop(ph))));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tp),60,.04,5,false),JK);
const hem=[];for(let k=0;k<=40;k++){const ph=.5+k/40*(2*Math.PI-1);hem.push(V(...JR(ph,3.42-.04*Math.cos(ph))));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hem),60,.035,4,false),JKd);
// 手臂：袖子寬鬆、捲到手肘；左手（+x）抬到臉旁摀著嘴笑，右手（-x）自然垂下
let LH=null;
[-1,1].forEach(s=>{const Sh=V(s*.55,4.64,0),E=s<0?V(-.7,3.92,.02):V(.62,4.0,.36),Wr=s<0?V(-.74,3.28,.12):V(.3,5.0,.42);
sph(.13,SKN,null,Sh.toArray());cyl(Sh,E,.092,.074,SKN);sph(.074,SKN,null,E.toArray());cyl(E,Wr,.07,.052,SKN);
const s0=L(Sh,E,.2),s1=L(Sh,E,1.04);cyl(s0,s1,.145,.13,JK);ring(s1,E.clone().sub(Sh),.118,.035,JKd);ring(L(Sh,E,.9),E.clone().sub(Sh),.13,.022,JKd);
const fd=Wr.clone().sub(E).normalize(),hp=Wr.clone().add(fd.clone().multiplyScalar(.07));
const hn=new THREE.Group();hn.position.copy(hp);hn.quaternion.setFromUnitVectors(UP,fd);b.add(hn);sph(.07,SKN,hn,[0,.02,0],[.62,1.25,1]);
for(let k=0;k<4;k++){const f=add(new THREE.CylinderGeometry(.016,.014,.13,6),SKN,hn,[(k-1.5)*.032,.13,.02]);f.rotation.x=s<0?.25:-.15;}add(new THREE.CylinderGeometry(.018,.016,.1,6),SKN,hn,[s*.06,.06,.03]).rotation.z=-s*.6;
if(s>0)LH=hn;});
// 頭：綠色眼睛、張嘴笑、臉頰泛紅；菱形水晶耳墜和耳骨環
const hg=new THREE.Group();hg.position.set(0,5.45,0);b.add(hg);cyl(V(0,4.8,0),V(0,5.28,-.02),.1,.095,SKN);
sph(.4,SKN,hg,[0,0,0],[.9,1,.93]);sph(.3,SKN,hg,[0,-.13,.04],[.8,.88,.86]);
(function(){const W=512,Hh=360,[c,x]=cvs(W,Hh);x.lineCap='round';x.lineJoin='round';
[[118,222],[394,222]].forEach(p=>{const gr=x.createRadialGradient(p[0],p[1],0,p[0],p[1],52);gr.addColorStop(0,'rgba(255,120,130,.55)');gr.addColorStop(1,'rgba(255,120,130,0)');x.fillStyle=gr;x.beginPath();x.ellipse(p[0],p[1],60,36,0,0,7);x.fill();});
[[150,-1],[362,1]].forEach(q=>{const ex=q[0],ey=146,f=q[1];x.save();x.translate(ex,ey);x.scale(f*1.3,1.3);
x.beginPath();x.moveTo(-42,8);x.quadraticCurveTo(-6,-30,42,-8);x.quadraticCurveTo(28,26,-42,8);x.closePath();x.fillStyle='#fbf8f2';x.fill();x.save();x.clip();
const ig=x.createLinearGradient(0,-26,0,26);ig.addColorStop(0,'#1e4a34');ig.addColorStop(.5,'#3f8f62');ig.addColorStop(1,'#a6dca0');x.fillStyle=ig;x.beginPath();x.ellipse(2,2,21,25,0,0,7);x.fill();
x.fillStyle='#10261a';x.beginPath();x.ellipse(2,0,8,12,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(10,-8,6,5,0,0,7);x.fill();x.beginPath();x.arc(-7,11,3,0,7);x.fill();x.restore();
x.strokeStyle='#4a3020';x.lineWidth=5;x.beginPath();x.moveTo(-46,10);x.quadraticCurveTo(-6,-36,46,-10);x.lineTo(54,-16);x.stroke();
x.strokeStyle='#a88850';x.lineWidth=3;x.beginPath();x.moveTo(-32,-50);x.quadraticCurveTo(6,-62,40,-48);x.stroke();x.restore();});
x.strokeStyle='rgba(170,108,98,.7)';x.lineWidth=3;x.beginPath();x.moveTo(259,214);x.quadraticCurveTo(266,226,256,230);x.stroke();
x.fillStyle='#7a2a34';x.beginPath();x.moveTo(214,262);x.quadraticCurveTo(258,252,302,262);x.quadraticCurveTo(290,318,258,320);x.quadraticCurveTo(226,318,214,262);x.fill();
x.fillStyle='#fbf6f2';x.beginPath();x.moveTo(220,264);x.quadraticCurveTo(258,256,296,264);x.lineTo(292,276);x.quadraticCurveTo(258,270,224,276);x.closePath();x.fill();
x.fillStyle='#e07a86';x.beginPath();x.ellipse(258,304,22,10,0,0,7);x.fill();x.strokeStyle='#8a2a3a';x.lineWidth=3;x.beginPath();x.moveTo(210,258);x.quadraticCurveTo(258,248,306,258);x.stroke();
const t=new THREE.CanvasTexture(c),fm=new THREE.MeshToonMaterial({map:t,gradientMap:GS,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
add(new THREE.SphereGeometry(.4015,48,32,Math.PI/2-.9,1.8,1.2,1.15),fm,hg,[0,0,0],[.9,1,.93]).renderOrder=2;})();
const CR=new THREE.MeshPhongMaterial({color:'#e8f0ff',emissive:'#5a6a80',specular:'#ffffff',shininess:90,transparent:true,opacity:.85});const ER=[];
[-1,1].forEach(s=>{sph(.07,SKN,hg,[s*.36,-.04,-.02],[.5,1,.8]);ring(V(s*.385,.06,-.04),V(s,0,0),.035,.008,SV,hg);
const eg=new THREE.Group();eg.position.set(s*.375,-.12,-.01);hg.add(eg);ring(V(0,-.02,0),V(0,0,1),.02,.006,SV,eg);const cr=add(new THREE.OctahedronGeometry(.05,0),CR,eg,[0,-.1,0],[.7,1.3,.35]);ER.push(eg);});
// 金色層次短髮：頭頂、蓋到耳下的短髮、往她右邊撥的瀏海，髮尾一撮一撮翹起
add(new THREE.SphereGeometry(.43,Math.round(48*Q)+6,Math.round(24*Q)+4,0,Math.PI*2,0,1.42),HR,hg,[0,.02,-.02],[.95,1,1]);
const bobR=[[-.3,.43],[-.15,.47],[0,.47],[.2,.44],[.32,.32]];
add(surf(90,18,(u,v)=>{const a=1.0+u*(2*Math.PI-2.0),yb=-.3+.2*Math.pow(Math.abs(Math.sin(a)),3)+.05*Math.abs(Math.sin(a*7)),y=.32+(yb-.32)*v,r=interp(bobR,y)+.02*Math.sin(a*11)*v;return[r*Math.sin(a),y,r*Math.cos(a)-.01];}),HR,hg);
function shell(aA,aB,eT,ebf,rf,nu,nv,mt){return add(surf(nu,nv,(u,v)=>{const a=aA+(aB-aA)*u,eb=ebf(a),e=eT+(eb-eT)*v,r=rf(e,a);return[r*Math.sin(a)*Math.cos(e),.02+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),mt||HR,hg);}
shell(-1.15,1.15,1.3,a=>.32-.3*Math.max(0,(-a-.1))+.06*Math.abs(Math.sin(a*9))-.04*Math.max(0,a),(e,a)=>.44+.03*Math.min(1,Math.max(0,(.6-e)/1.1)),64,22);
[-1,1].forEach(s=>shell(s>0?.95:-1.4,s>0?1.4:-.95,1.2,a=>-.62+.07*Math.sin(a*18),(e)=>.447,16,18));
for(let k=0;k<9;k++){const a=2.0+k/8*(2*Math.PI-4.0),c=add(new THREE.ConeGeometry(.06,.2,5),k%2?HRd:HR,hg,[Math.sin(a)*.42,-.27+.04*(k%3),Math.cos(a)*.42-.01]);c.rotation.set(Math.PI-.4*Math.cos(a),0,.4*Math.sin(a));}
return t=>{b.rotation.z=Math.sin(t*.9)*.02;b.position.y=Math.max(0,Math.sin(t*2.2))*.015;hg.rotation.x=.04+Math.max(0,Math.sin(t*4.4))*.03*((t%5)<2.5?1:0);hg.rotation.z=-.08+Math.sin(t*.6)*.05;hg.rotation.y=Math.sin(t*.5)*.18;
dcs.rotation.z=Math.sin(t*1.7)*.12;dcs.rotation.x=Math.sin(t*1.3)*.08;FE.forEach((f,i)=>{f.rotation.z=Math.sin(t*2.1+i)*.12;});ER.forEach((e,i)=>{e.rotation.z=Math.sin(t*2.4+i*2)*.15;});};});}
// 低階惡魔：很小的紅色西方惡魔（約主人的一半高），往後彎的黑色螺紋角、尖耳、黃眼睛、咧到耳邊的大嘴滿口尖牙；精瘦、弓背半蹲、沒有翅膀；長爪的雙手纏著火焰；獸足腳尖著地；細長尾巴尾端一撮深色毛
function buildImp(){return piece(g=>{pBase(.9,'#2a0c0c');let _s=17;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const R=M('#8e1a22'),Rd=M('#560c12'),Rl=M('#b03a34'),HN=M('#1a1214'),HNl=M('#3a2a28'),CL=M('#e8dcc0'),TE=M('#f4eedc'),EY=new THREE.MeshBasicMaterial({color:'#ffd23a'}),MO=M('#2a0608');
const b=new THREE.Group();g.add(b);
// 腿：彎曲的獸足，腳尖著地，三根長爪
[-1,1].forEach(s=>{const H=V(s*.26,1.95,-.12),Kn=V(s*.36,1.4,.42),Hk=V(s*.3,1.02,-.28),Bl=V(s*.3,.66,.1);
cyl(H,Kn,.2,.13,R,b);sph(.13,R,b,Kn.toArray());cyl(Kn,Hk,.12,.08,R,b);sph(.08,Rd,b,Hk.toArray());cyl(Hk,Bl,.08,.07,R,b);sph(.08,R,b,Bl.toArray(),[1,.8,1.3]);
for(let k=-1;k<=1;k++){const c=add(new THREE.ConeGeometry(.03,.2,5),CL,b,[Bl.x+k*.06,.62,Bl.z+.18]);c.rotation.x=Math.PI/2+.5;}});
// 身體：精瘦、弓著背往前傾
const bd=new THREE.Group();bd.position.set(0,1.95,-.1);bd.rotation.x=.75;b.add(bd);
sph(.3,R,bd,[0,.1,0],[1,1,.85]);cyl(V(0,.1,0),V(0,.85,.02),.27,.34,R,bd);sph(.36,R,bd,[0,.95,0],[1.1,.9,.85]);
for(let k=0;k<5;k++)sph(.045,Rd,bd,[0,.25+k*.17,-.29+k*.01]);sph(.14,Rl,bd,[0,.62,.24],[1.4,1.6,.5]);
// 尾巴：從尾椎往後再往上翹，尾端一撮深色毛
const tc=new THREE.CatmullRomCurve3([V(0,1.85,-.4),V(0,1.55,-.9),V(.15,1.5,-1.4),V(.3,1.9,-1.7),V(.25,2.4,-1.65)]);add(new THREE.TubeGeometry(tc,Math.round(24*Q)+6,.045,6,false),R,b);
const tt=new THREE.Group();tt.position.set(.25,2.42,-1.65);b.add(tt);for(let k=0;k<6;k++){const c=add(new THREE.ConeGeometry(.05,.24,4),HN,tt,[0,.08,0]);c.rotation.set((rr()-.5)*1.4,0,(rr()-.5)*1.4);}
// 頭：往前探，黑色螺紋角往後彎、尖耳、黃眼睛、大嘴
const sh=V(0,2.75,.62);const hd=new THREE.Group();hd.position.set(0,2.85,.82);b.add(hd);cyl(V(0,2.6,.45),V(0,2.85,.8),.13,.11,R,b);
sph(.26,R,hd,[0,0,0],[1,.95,1.05]);sph(.2,R,hd,[0,-.1,.14],[1,.7,1.1]);sph(.1,Rd,hd,[0,.08,.2],[1.6,.4,.6]);
[-1,1].forEach(s=>{const ey=add(new THREE.SphereGeometry(.045,10,8),EY,hd,[s*.1,.05,.23],[1.3,.7,.6]);ey.rotation.z=s*.35;sph(.016,BM('#1a0a00'),hd,[s*.1,.05,.26],[.6,1.2,.5]);
const ear=add(new THREE.ConeGeometry(.07,.28,5),R,hd,[s*.25,.05,-.02]);ear.rotation.set(-.3,0,-s*1.25);
const hp=[];for(let k=0;k<=8;k++){const t=k/8;hp.push(V(s*(.12+t*.18),.18+Math.sin(t*2.4)*.32,-.02-t*.42+t*t*.1));}const hc=new THREE.CatmullRomCurve3(hp);
const hg2=new THREE.TubeGeometry(hc,Math.round(16*Q)+4,.07,7,false),pa=hg2.attributes.position;const tmp=V(0,0,0);for(let i=0;i<pa.count;i++){const sg=Math.floor(i/8)/(Math.round(16*Q)+4);tmp.fromBufferAttribute(pa,i);const c=hc.getPoint(Math.min(1,sg)),k2=1-sg*.85;tmp.sub(c).multiplyScalar(k2).add(c);pa.setXYZ(i,tmp.x,tmp.y,tmp.z);}pa.needsUpdate=true;hg2.computeVertexNormals();add(hg2,HN,hd);
for(let k=1;k<7;k++){const p=hc.getPoint(k/8),d=hc.getTangent(k/8);ring(p,d,.07*(1-k/8*.85)+.004,.012,HNl,hd);}});
const jaw=new THREE.Group();jaw.position.set(0,-.12,.12);hd.add(jaw);sph(.17,R,jaw,[0,-.02,.06],[1.05,.45,1]);
add(new THREE.TorusGeometry(.2,.045,5,18,Math.PI*1.1),MO,hd,[0,-.06,.17]).rotation.set(.25,0,Math.PI*.95);sph(.12,MO,hd,[0,-.14,.2],[1.5,.5,.6]);
for(let k=0;k<11;k++){const a=Math.PI*(.04+k/10*.92),c=add(new THREE.ConeGeometry(.02,.08,4),TE,hd,[Math.cos(a)*.2,-.05-Math.sin(a)*.06,.18+Math.sin(a)*.1]);c.rotation.x=Math.PI;}
for(let k=0;k<8;k++){const a=Math.PI*(.1+k/7*.8),c=add(new THREE.ConeGeometry(.017,.06,4),TE,jaw,[Math.cos(a)*.15,.02,.12+Math.sin(a)*.04]);}
// 手臂：細長，長爪，兩手纏著火焰（會跳動）
const FL=[];const fireM=[new THREE.MeshBasicMaterial({color:'#ff5a10',transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}),new THREE.MeshBasicMaterial({color:'#ffc23a',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending})];
[-1,1].forEach(s=>{const Sh=V(s*.36,2.55,.35),E=s<0?V(-.68,2.0,.65):V(.75,2.55,.1),Wr=s<0?V(-.62,1.45,1.0):V(1.1,2.85,.55);
sph(.16,R,b,Sh.toArray());cyl(Sh,E,.14,.1,R,b);sph(.1,R,b,E.toArray());cyl(E,Wr,.1,.075,R,b);sph(.07,Rl,b,L(Sh,E,.4).toArray(),[1.2,1,1.2]);
const fd=Wr.clone().sub(E).normalize(),hn=new THREE.Group();hn.position.copy(Wr);hn.quaternion.setFromUnitVectors(UP,fd);b.add(hn);sph(.1,R,hn,[0,.04,0],[1,.8,.7]);
for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set((k-1.5)*.045,.08,.02);f.rotation.set(.5,0,(k-1.5)*.25);hn.add(f);cyl(V(0,0,0),V(0,.16,.04),.02,.016,R,f);const c=add(new THREE.ConeGeometry(.018,.12,5),CL,f,[0,.22,.1]);c.rotation.x=1.1;}
const fl=new THREE.Group();fl.position.copy(Wr).add(fd.clone().multiplyScalar(.12));fl.scale.setScalar(2);b.add(fl);for(let k=0;k<9;k++){const o=k<5,c=add(new THREE.ConeGeometry(o?.09+rr()*.05:.05+rr()*.03,o?.4+rr()*.35:.25+rr()*.15,7),fireM[o?0:1],fl,[(rr()-.5)*(o?.22:.1),(o?.16:.1)+rr()*.08,(rr()-.5)*(o?.22:.1)]);c.rotation.set((rr()-.5)*.5,0,(rr()-.5)*.5);c.userData.p=rr()*6;FL.push(c);}
const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:'#ff7a2a',transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));gl.scale.set(.8,.8,1);gl.position.y=.15;fl.add(gl);
const pl=new THREE.PointLight('#ff7a2a',1.2,4.5,1.6);fl.add(pl);FL.push(pl);});
return t=>{b.position.y=Math.abs(Math.sin(t*3.2))*.05;bd.rotation.x=.75+Math.sin(t*3.2)*.03;hd.rotation.y=Math.sin(t*1.1)*.35;hd.rotation.z=Math.sin(t*2.3)*.08;jaw.rotation.x=.08+Math.max(0,Math.sin(t*5))*.12;tt.rotation.z=Math.sin(t*4)*.3;
FL.forEach(c=>{if(c.isLight){c.intensity=.7+.3*Math.random();return;}const k=1+.25*Math.sin(t*14+c.userData.p);c.scale.set(1/k,k,1/k);c.rotation.y=t*3+c.userData.p;});};});}
// 蒼白人鯨：從水面躍出的蒼白座頭鯨，肋骨隱約浮在皮膚下；頭是一張人類的骷髏臉（深黑眼窩，後面飄著細長的白髮）；胸鰭換成一雙瘦長的人手，手指彎成爪
function buildPalewhale(){return piece(g=>{pBase(1.35,'#0e2a36');let _s=29;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const SK=M('#aeb2ac'),SKd=M('#767a76'),SKl=M('#c4c6be'),BN=M('#dcd4be'),HO=M('#060608'),HRm=new THREE.MeshBasicMaterial({color:'#e4e6e2',transparent:true,opacity:.9});
// 水面：深色的水、一圈白色水花，往上濺的水柱
const WA=M('#1e5a6a',{e:'#0a2a34'}),FO=new THREE.MeshBasicMaterial({color:'#e8f4f4',transparent:true,opacity:.8,depthWrite:false});
add(new THREE.CircleGeometry(1.95,Math.round(48*Q)+8),WA,null,[0,.6,0]).rotation.x=-Math.PI/2;
const SP=[];for(let k=0;k<40;k++){const a=k/40*6.28+rr()*.2,r=.75+rr()*.6,hh=.9+rr()*1.6,cg=new THREE.ConeGeometry(.14+rr()*.18,hh,6);cg.translate(0,hh/2,0);const c=add(cg,FO,null,[Math.cos(a)*r,.66,Math.sin(a)*r]);c.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);c.userData.h=c.scale.y;c.userData.p=rr()*6;SP.push(c);}
ring(V(0,.64,0),UP,1.05,.2,FO);ring(V(0,.63,0),UP,1.5,.1,FO);ring(V(0,.62,0),UP,1.85,.05,FO);
const FOs=new THREE.MeshLambertMaterial({color:'#f4fafa'});for(let k=0;k<48;k++){const a=rr()*6.28,r=.5+rr()*.8;sph(.18+rr()*.26,FOs,null,[Math.cos(a)*r,.68+rr()*.35,Math.sin(a)*r],[1,.65+rr()*.45,1]);}
const CU=new THREE.MeshBasicMaterial({color:'#f2f8f8',transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}),cu=add(new THREE.CylinderGeometry(1.5,.85,1.1,Math.round(32*Q)+8,1,true),CU,null,[0,1.15,0]);
const cu2=add(new THREE.CylinderGeometry(1.25,.8,1.6,Math.round(32*Q)+8,1,true),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}),null,[0,1.4,0]);
const DR=[];for(let k=0;k<30;k++){const d=sph(.05+rr()*.06,FO,null,[0,1,0]);d.userData={a:rr()*6.28,r:.6+rr()*1.1,p:rr(),v:1.6+rr()*1.4};DR.push(d);}
// 身體：沿著一條往上斜的軸做出座頭鯨的形狀（腹部的縱溝、浮出的肋骨）
const wb=new THREE.Group();wb.position.set(0,.3,.7);wb.rotation.set(-2.25,0,0);g.add(wb);
const prof=[[0,.62],[.7,.86],[1.8,1.06],[3.0,1.18],[4.0,1.12],[4.8,.92],[5.4,.66],[5.8,.46]];
const rib=(()=>{const[c,x]=cvs(64,64);x.fillStyle='#aeb2ac';x.fillRect(0,0,64,64);for(let i=0;i<60;i++){x.fillStyle=rr()<.5?'rgba(255,255,250,.18)':'rgba(70,76,74,.14)';x.fillRect(Math.floor(rr()*64),Math.floor(rr()*64),3,2);}
for(let i=0;i<14;i++){x.fillStyle='rgba(60,66,64,.16)';x.fillRect(Math.floor(rr()*64),Math.floor(rr()*64),1,6);}return T(c);})();
const BDm=M('#ffffff',{map:rib}),MZ0=5.78,ML=2.4,MW=v=>.1+.6*Math.pow(Math.max(0,1-v),.7),dent=(z,ph)=>{const v=(MZ0-z)/ML;if(v<0||v>1)return 0;const w=MW(v),d=Math.abs(ph-Math.PI)/w;return d>=1?0:.45*(1-v*.55)*(1-d*d);};
add(surf(40,36,(u,v)=>{const ph=u*2*Math.PI,z=v*5.7,r=interp(prof,z)-dent(z,ph),fl=1-.12*Math.max(0,-Math.cos(ph));return[r*Math.sin(ph)*1.05,r*Math.cos(ph)*fl,z];}),BDm,wb);
[-1,1].forEach(s=>{for(let k=0;k<7;k++){const z=2.3+k*.36,P=[];for(let j=0;j<=6;j++){const ph=s*(.5+j*.3),r=interp(prof,z)+.012;P.push(V(r*Math.sin(ph)*1.05,r*Math.cos(ph)*(1-.12*Math.max(0,-Math.cos(ph))),z+j*.05));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),10,.035,4,false),SKl,wb);}});
const MP=(z,ph,d)=>{const r=interp(prof,z)-dent(z,ph)+d,fl=1-.12*Math.max(0,-Math.cos(ph));return V(r*Math.sin(ph)*1.05,r*Math.cos(ph)*fl,z);};
add(surf(24,24,(u,v)=>{const vv=Math.min(v,.995),z=MZ0-vv*ML,ph=Math.PI+(u-.5)*2*MW(vv)*.98;return MP(z,ph,.09).toArray();}),HO,wb);
add(surf(24,24,(u,v)=>{const vv=Math.min(v,.995),z=MZ0-vv*ML,ph=Math.PI+(u-.5)*2*MW(vv)*.98;return MP(z,ph,.045).toArray();}),HO,wb);
add(surf(16,12,(u,v)=>{const vv=.05+v*.55,z=MZ0-vv*ML,ph=Math.PI+(u-.5)*2*MW(vv)*.35;return MP(z,ph,.1).toArray();}),M('#3a1214'),wb);
[-1,1].forEach(sd=>{const P=[];for(let j=0;j<=14;j++){const v=j/14;P.push(MP(MZ0-v*ML,Math.PI+sd*MW(v)*.99,.08));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),28,.1,6,false),SKl,wb);});
for(let k=0;k<12;k++){const ph=Math.PI+(k<6?-1:1)*(.75+(k%6)*.1);const P=[];for(let j=0;j<=6;j++){const z=3.2+j*.35,r=interp(prof,z)+.01;P.push(V(r*Math.sin(ph)*1.05,r*Math.cos(ph)*.88,z));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),8,.018,3,false),SKd,wb);}
sph(.2,SKd,wb,[0,1.08,2.2],[1.2,.6,1.8]);for(let k=0;k<7;k++)sph(.08,SKl,wb,[0,interp(prof,3.6+k*.3)*.98,3.6+k*.3],[1.4,.6,1]);
// 尾鰭：沉在水下的那一端
const tf=new THREE.Group();tf.position.set(0,0,.05);wb.add(tf);[-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.7,-.1,s*1.1,-.55);sh.quadraticCurveTo(s*.5,-.35,0,-.2);const m=add(new THREE.ShapeGeometry(sh,8),SK,tf);m.rotation.x=Math.PI/2;});
// 頭：人類的骷髏臉，深黑眼窩、鼻洞、一排牙；後腦飄著細長的白色髮絲
const hd=new THREE.Group();hd.position.set(0,-.15,5.95);hd.rotation.set(1.3,0,0);hd.scale.setScalar(1.25);wb.add(hd);
const BNd=M('#9a9480');sph(.5,BN,hd,[0,.08,-.12],[.95,1,1.08]);sph(.34,BN,hd,[0,-.18,.14],[.9,.72,.9]);sph(.5,SK,wb,[0,0,5.6],[1,.95,.8]);
[-1,1].forEach(s=>{const so=sph(.12,HO,hd,[s*.17,.06,.41],[1.25,.32,.45]);so.rotation.z=-s*.18;sph(.12,BN,hd,[s*.17,.13,.4],[1.3,.45,.6]).rotation.z=-s*.18;sph(.1,BN,hd,[s*.17,-.02,.4],[1.2,.35,.55]).rotation.z=-s*.18;
sph(.1,BN,hd,[s*.3,-.1,.3],[.9,.55,.8]);sph(.1,BNd,hd,[s*.28,-.24,.18],[.6,1,1]);sph(.09,BNd,hd,[s*.33,.02,.05],[.5,1.2,1.2]);});
const ns=add(new THREE.ConeGeometry(.06,.16,3),HO,hd,[0,-.13,.45]);ns.rotation.x=Math.PI;

const HA=[];for(let k=0;k<26;k++){const a=rr()*Math.PI*2,r=.2+rr()*.25,base=V(Math.cos(a)*r,.25+Math.sin(a)*r*.7,-.35);const P=[base];const len=1.6+rr()*1.4;for(let j=1;j<=6;j++){const t=j/6;P.push(V(base.x*(1+t*1.2)+(rr()-.5)*.25,base.y+t*.25+(rr()-.5)*.2,base.z-t*len));}
const c=new THREE.CatmullRomCurve3(P);const m=add(new THREE.TubeGeometry(c,12,.012,3,false),HRm,hd);HA.push({m,p:rr()*6});}
// 胸鰭的位置：一雙瘦長的人手，指節突出、手指彎成爪
const AR=[];[-1,1].forEach(s=>{const ar=new THREE.Group();ar.position.set(s*1.0,-.45,3.9);wb.add(ar);AR.push({ar,s});
const Sh=V(0,0,0),E=V(s*1.5,-.35,-.8),Wr=V(s*2.4,-.2,-2.3);sph(.24,SK,ar,[0,0,0]);cyl(Sh,E,.22,.13,SK,ar);sph(.14,SKd,ar,E.toArray());cyl(E,Wr,.13,.09,SK,ar);sph(.06,SKd,ar,L(E,Wr,.5).toArray(),[1.2,1,1]);
const hn=new THREE.Group();hn.position.copy(Wr);ar.add(hn);hn.quaternion.setFromUnitVectors(V(0,0,1),Wr.clone().sub(E).normalize());hn.scale.setScalar(1.5);sph(.16,SK,hn,[0,0,.1],[1,.45,1.1]);
for(let k=0;k<5;k++){const f=new THREE.Group(),th=k===4;f.position.set(th?s*.14:(k-1.5)*.08,0,th?.0:.24);f.rotation.y=th?s*.9:(k-1.5)*.12;hn.add(f);let p=V(0,0,0);const segs=[.2,.17,.14];
segs.forEach((ln,j)=>{const q=p.clone().add(V(0,-Math.sin(j*.6+.3)*ln,Math.cos(j*.6+.3)*ln));cyl(p,q,.03-j*.006,.025-j*.006,SK,f);sph(.034-j*.005,SKd,f,q.toArray());p=q;});
const cl=add(new THREE.ConeGeometry(.02,.1,5),M('#4a4a44'),f,[p.x,p.y-.05,p.z+.02]);cl.rotation.x=Math.PI*.8;}});
return t=>{wb.rotation.x=-2.25+Math.sin(t*.9)*.05;wb.position.y=.5+Math.sin(t*.9)*.08;hd.rotation.y=Math.sin(t*.5)*.12;AR.forEach(q=>{q.ar.rotation.z=q.s*(Math.sin(t*1.3)*.12);q.ar.rotation.x=Math.sin(t*1.1+q.s)*.08;});
HA.forEach(h=>{h.m.rotation.y=Math.sin(t*1.2+h.p)*.06;h.m.rotation.x=Math.sin(t*.9+h.p)*.04;});SP.forEach(c=>{c.scale.y=c.userData.h*(.75+.3*Math.sin(t*3+c.userData.p));});cu.scale.set(1+.04*Math.sin(t*2.2),1+.1*Math.sin(t*3),1+.04*Math.sin(t*2.2));cu2.scale.y=1+.12*Math.sin(t*2.6+1);
DR.forEach(d=>{const u=d.userData,k=(t*.5+u.p)%1;d.position.set(Math.cos(u.a)*u.r*(.6+k*.6),.7+u.v*k*1.6-k*k*2.2,Math.sin(u.a)*u.r*(.6+k*.6));d.visible=k<.95;});};});}
// 維托里奧（傳奇夥伴）：寬簷黑禮帽、灰白微捲及肩長髮、圓框紅色鏡片墨鏡、深刻皺紋、單邊耳墜；白色羅馬領、黑色立領神父襯衫、銀十字架項鍊和念珠小十字架、左胸徽章和白名牌；
// 及小腿的長版黑色舊大衣（磨損刮痕）、銀方扣皮帶、黑色厚底皮靴；胸前斜掛皮彈帶（銀彈、聖水小瓶）、背上折疊式十字弓、腰間刻經文的銀色左輪；左手插在褲袋，右拳纏著黑檀木念珠當指虎、戴銀戒指
// 左右以他自己為準（-x 是他的右邊）。取色：鏡片紅 #c84855、大衣 #221e1f、磨損灰 #716a64（設計圖）
function buildVittorio(){return piece(g=>{pBase(1.12,'#2a1a1e');let _s=83;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const b=new THREE.Group();g.add(b);
// 身體（腿、襯衫、大衣、手臂）放在橫向拉寬 1.25 倍的 bw 裡；頭和配件放在 b，位置用 W() 換算，形狀不會被拉歪
const SX=1.25,bw=new THREE.Group();bw.scale.x=SX;b.add(bw);DEF=bw;const W=p=>{const q=Array.isArray(p)?p:p.toArray();return[q[0]*SX,q[1],q[2]];};
const GS=new THREE.DataTexture(new Uint8Array([170,200,230]),3,1,THREE.LuminanceFormat);GS.minFilter=GS.magFilter=THREE.NearestFilter;GS.needsUpdate=true;
const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t;};
const SKN=new THREE.MeshToonMaterial({color:'#a1958b',gradientMap:GS,side:THREE.DoubleSide}),HR=M('#a8a49f'),HRd=M('#7c7873'),K=M('#1d1a1b'),SH=M('#231f20'),PA=M('#1f1c1d'),WH=M('#ecebe6'),SV=M('#cfd1d6'),SVd=M('#8e9096'),GM=M('#4a4648'),LT=M('#3a2a22'),LTd=M('#2a1d17'),EB=M('#1a1210');
// 大衣的舊布：底色、磨損灰的刮痕、淺一點的斑塊
const worn=(()=>{const[c,x]=cvs(64,64);x.fillStyle='#221e1f';x.fillRect(0,0,64,64);for(let i=0;i<40;i++){x.fillStyle=rr()<.5?'rgba(53,49,48,.7)':'rgba(30,26,27,.8)';x.fillRect(Math.floor(rr()*64),Math.floor(rr()*64),2+Math.floor(rr()*5),1+Math.floor(rr()*3));}
for(let i=0;i<16;i++){x.strokeStyle=rr()<.6?'rgba(113,106,100,.75)':'rgba(121,112,107,.5)';x.lineWidth=1;x.beginPath();const X=rr()*64,Y=rr()*64,a=rr()*6.28,l=3+rr()*9;x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();}return rep(T(c),5,3);})();
const CO=M('#ffffff',{map:worn}),COd=M('#2a2526'),COl=M('#161314');
// 腿：黑長褲；黑色厚底皮靴，鞋面磨損
[-1,1].forEach(s=>{cyl(V(s*.2,3.35,0),V(s*.22,2.0,.03),.19,.155,PA);sph(.155,PA,null,[s*.22,2.0,.03]);cyl(V(s*.22,2.0,.03),V(s*.245,1.05,0),.155,.14,PA);
cyl(V(s*.245,1.2,0),V(s*.248,.82,.01),.15,.145,K);ring(V(s*.246,1.18,0),UP,.148,.02,COd);
sph(.17,K,null,[s*.25,.82,.12],[.95,.62,1.75]);add(new THREE.BoxGeometry(.33,.12,.6),M('#121011'),null,[s*.25,.69,.1]);add(new THREE.BoxGeometry(.34,.025,.61),COd,null,[s*.25,.76,.1]);
for(let k=0;k<4;k++)sph(.03,M('#4a4446'),null,[s*.25+(rr()-.5)*.16,.86+rr()*.05,.28+rr()*.08],[1.6,.4,1]);});
// 上身：黑色立領神父襯衫、前排一列鈕扣
const tX=[[3.1,.42],[3.6,.43],[4.2,.5],[4.6,.57],[4.85,.53],[5.0,.24]],tZ=[[3.1,.31],[3.6,.31],[4.2,.35],[4.6,.37],[4.85,.32],[5.0,.19]];
const TB=(ph,y,d)=>[(interp(tX,y)+d)*Math.sin(ph),y,(interp(tZ,y)+d)*Math.cos(ph)];
add(surf(64,28,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=5.02-v*1.95;return TB(ph,y,0);}),SH);
for(let k=0;k<7;k++){const y=4.78-k*.21;sph(.026,GM,null,TB(0,y,.012),[1,1,.5]);}
// 皮帶與銀色方扣
add(surf(64,3,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=3.31-v*.12;return TB(ph,y,.018);}),K);
const bz=interp(tZ,3.25)+.03;add(new THREE.BoxGeometry(.17,.13,.02),SV,null,[0,3.25,bz]);add(new THREE.BoxGeometry(.11,.07,.025),K,null,[.01,3.25,bz+.002]);add(new THREE.BoxGeometry(.06,.02,.03),SV,null,[-.04,3.25,bz+.006]);
for(let k=0;k<3;k++)add(new THREE.BoxGeometry(.035,.15,.02),K,null,[...TB(.5+k*.35,3.25,.03)]).rotation.y=.5+k*.35;
// 銀色左輪收在大衣裡，腰間不顯示
// 腰間的金色提爐（Thurible / Censer）：從皮帶左前方用三條金鏈垂在左大腿前，爐身、鏤空的圓頂蓋、頂上一個小十字架；會微微搖晃，蓋子的孔透出會呼吸的金光，不時飛出火星
const TH=new THREE.Group();TH.position.set(...W(TB(.38,3.22,.06)));b.add(TH);const ts=new THREE.Group();TH.add(ts);
const TS=M('#c9a24a'),TSd=M('#8a6a2a'),TBr=M('#e0c070'),CL=.5,HOLE=new THREE.MeshBasicMaterial({color:'#ffb04a'});
ring(V(0,0,0),V(1,0,0),.035,.011,TSd,TH);
for(let k=0;k<3;k++){const a=k/3*6.28+.3,P1=V(0,-.03,0),P2=V(Math.cos(a)*.105,-CL,Math.sin(a)*.105);for(let i=1;i<=12;i++)sph(.009,TSd,ts,L(P1,P2,i/12).toArray());}
for(let i=1;i<=7;i++)sph(.008,TSd,ts,[0,-.03-i*.042,0]);
const yb=-CL-.03;add(new THREE.SphereGeometry(.125,Math.round(20*Q)+6,8,0,Math.PI*2,Math.PI/2,Math.PI/2),TS,ts,[0,yb,0]);
ring(V(0,yb,0),UP,.125,.014,TBr,ts);ring(V(0,yb-.06,0),UP,.108,.01,TBr,ts);add(new THREE.CylinderGeometry(.045,.07,.06,12),TSd,ts,[0,yb-.15,0]);
add(new THREE.SphereGeometry(.118,Math.round(20*Q)+6,8,0,Math.PI*2,0,Math.PI/2),TS,ts,[0,yb+.005,0],[1,1.25,1]);
for(let r=0;r<2;r++)for(let k=0;k<8;k++){const a=k/8*6.28+r*.4,e=.45+r*.5,rr2=.119;sph(.016,HOLE,ts,[Math.cos(a)*Math.cos(e)*rr2,yb+.005+Math.sin(e)*rr2*1.25,Math.sin(a)*Math.cos(e)*rr2],[1,1,.6]);}
sph(.025,TSd,ts,[0,yb+.16,0]);add(new THREE.BoxGeometry(.016,.07,.016),TS,ts,[0,yb+.21,0]);add(new THREE.BoxGeometry(.05,.016,.016),TS,ts,[0,yb+.22,0]);
const LID=new THREE.Group();LID.position.set(0,yb+.16,0);ts.add(LID);
// 火星子：從蓋子的孔往上竄，邊飛邊飄、閃爍、縮小熄滅；疊加混色，看起來會發光
const SPT=(()=>{const[c,x]=cvs(16,16);x.fillStyle='#fff';x.beginPath();x.arc(8,8,6,0,7);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(8,8,8,0,7);x.fill();return T(c);})(),SP=[],SPC=['#ffd27a','#ffb347','#ff8a2a','#fff0b0'],SPL=1.4;
for(let k=0;k<10;k++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT,color:SPC[k%4],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));sp.renderOrder=12;g.add(sp);
SP.push({sp,age:k/10*SPL,p:null,vx:(rr()-.5)*.5,vz:(rr()-.5)*.5,up:.9+rr()*.7,f:rr()*6.28});}
let smLast=null;const smW=V(0,0,0);
// 白色羅馬領：黑色立領，喉頭一塊白
add(surf(40,4,(u,v)=>{const ph=-Math.PI+u*2*Math.PI,y=4.98+v*.3,r=.2-.012*v;return[r*Math.sin(ph),y,r*.95*Math.cos(ph)];}),SH);
add(surf(10,3,(u,v)=>{const ph=-.32+u*.64,y=5.06+v*.18;return[.205*Math.sin(ph),y,.205*.95*Math.cos(ph)];}),WH);
cyl(V(0,5.1,0),V(0,5.42,-.02),.13,.125,SKN);
// 銀色十字架項鍊、下面垂著念珠的小十字架
for(let i=0;i<=16;i++){const t=i/16,a=(t-.5)*2,y=5.0-.62*(1-Math.abs(a)*.85),ph=a*.42;sph(.01,SV,null,TB(ph,y,.025));}
const cross=(p,s,mt)=>{const cg=new THREE.Group();cg.position.set(...W(p));b.add(cg);add(new THREE.BoxGeometry(.04*s,.22*s,.025),mt,cg,[0,-.08*s,0]);add(new THREE.BoxGeometry(.15*s,.04*s,.025),mt,cg,[0,-.02*s,0]);return cg;};
const CR=cross(TB(0,4.42,.045),1.25,SV);
for(let i=0;i<9;i++)sph(.016,EB,null,TB(0,4.16-i*.042,.03));const CR2=cross(TB(0,3.78,.04),.69,SVd);
// 左胸：圓形徽章和白色名牌
const bp=TB(.36,4.42,.03),bd=add(new THREE.CylinderGeometry(.06,.06,.015,16),SVd,null,bp);bd.quaternion.setFromUnitVectors(UP,V(bp[0],0,bp[2]).normalize());sph(.03,M('#6a6a72'),null,TB(.36,4.42,.04),[1,1,.3]);
const nt=add(new THREE.BoxGeometry(.15,.05,.012),WH,null,TB(.3,4.68,.03));nt.rotation.y=.3;
// 胸前斜掛的皮彈帶：從左肩斜到右腰，上半段的銀彈畫在皮帶貼圖上、下半段一排淡藍色的聖水小瓶
const BP=[];for(let i=0;i<=14;i++){const t=i/14;BP.push(V(...TB(.95-t*1.95,4.9-t*1.55,.045)));}
// 彈帶貼圖：u 是沿著皮帶的長度（0～1），v 繞皮帶一圈；子彈畫在 u = 0.15～0.43
const BUL=(()=>{const[c,x]=cvs(128,8);x.fillStyle='#3a2a22';x.fillRect(0,0,128,8);
for(let i=0;i<6;i++){const X=Math.round((.15+i*.055)*128);
x.fillStyle='#2a1d17';x.fillRect(X-3,0,7,8);
x.fillStyle='#b08a4a';x.fillRect(X-2,1,4,4);
x.fillStyle='#cfd1d6';x.fillRect(X-2,5,4,2);}
const t=T(c);t.magFilter=t.minFilter=THREE.NearestFilter;return t;})();
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(BP),Math.round(28*Q)+6,.045,4,false),M('#ffffff',{map:BUL}));
const bc=new THREE.CatmullRomCurve3(BP),HW=new THREE.MeshPhongMaterial({color:'#a6d8ee',emissive:'#2a5a70',specular:'#ffffff',shininess:80,transparent:true,opacity:.82});
for(let i=0;i<11;i++){if(i<5)continue;const t=.16+i*.065,p=V(...W(bc.getPoint(t))),t0=bc.getTangent(t),tg=V(t0.x*SX,t0.y,t0.z).normalize(),n=V(p.x,0,p.z).normalize(),up=new THREE.Vector3().crossVectors(tg,n).normalize();
const it=new THREE.Group();it.position.copy(p).add(n.clone().multiplyScalar(.035));it.quaternion.setFromUnitVectors(UP,up.y<0?up.negate():up);b.add(it);
add(new THREE.BoxGeometry(.05,.05,.02),LTd,it,[0,-.02,0]);
add(new THREE.CylinderGeometry(.025,.025,.11,8),HW,it,[0,.05,0]);add(new THREE.CylinderGeometry(.015,.015,.03,6),SV,it,[0,.12,0]);}
// 及小腿的長版黑色大衣：前面敞開，左邊（夾雪茄那一側）往後撥開；大翻領、立起的領子、袖口反摺
const cX=[[1.3,.82],[1.9,.72],[2.5,.62],[3.0,.56],[3.5,.54],[4.0,.57],[4.5,.63],[4.78,.66],[4.95,.54],[5.08,.3]],cZ=[[1.3,.62],[1.9,.54],[2.5,.46],[3.0,.4],[3.5,.39],[4.0,.41],[4.5,.44],[4.78,.42],[4.95,.35],[5.08,.22]];
const gR=[[1.3,.95],[2.2,.72],[3.0,.55],[3.6,.5],[4.2,.42],[4.7,.32],[5.08,.24]],gL=[[1.3,1.05],[2.2,1.0],[2.8,1.15],[3.3,1.18],[3.8,.72],[4.3,.44],[4.7,.32],[5.08,.24]];
const cfold=(ph,y)=>y<3.2?.035*Math.sin(ph*6+1)*Math.min(1,(3.2-y)/1.4):0;
const CP=(ph,y,dr)=>{const k=1+(dr||0);return[(interp(cX,y)+cfold(ph,y))*k*Math.sin(ph),y,(interp(cZ,y)+cfold(ph,y))*k*Math.cos(ph)];};
const coatS=(dr,mt)=>add(surf(64,32,(u,v)=>{const y=5.08-v*3.78,a=interp(gL,y),c=interp(gR,y),ph=a+u*(2*Math.PI-a-c);return CP(ph,y,dr);}),mt);
coatS(0,CO);coatS(-.04,COl);
// 下襬一圈磨損的邊
const hem=[];for(let k=0;k<=48;k++){const a=interp(gL,1.3),c=interp(gR,1.3),ph=a+k/48*(2*Math.PI-a-c);hem.push(V(...CP(ph,1.3,.004)));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hem),60,.02,4,false),COd);
[-1,1].forEach(s=>{const gg=s>0?gL:gR;
add(surf(12,18,(w,v)=>{const y=4.98-v*1.06,g0=interp(gg,y),lw=.5*Math.pow(1-v,.75)*(v<.08?.6+5*v:1),ph=s*(g0+w*lw);return CP(ph,y,.045+.035*w);}),COd);
const ed=[];for(let k=0;k<=12;k++){const y=1.32+k/12*3.6;ed.push(V(...CP(s*interp(gg,y),y,.006)));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ed),40,.022,4,false),COd);});
add(surf(44,4,(u,v)=>{const ph=.5+u*(2*Math.PI-1),y=4.98+v*.32,r=.33+.07*v;return[r*1.06*Math.sin(ph),y,r*.9*Math.cos(ph)];}),CO);
// 背後開衩
add(new THREE.BoxGeometry(.02,1.1,.01),COl,null,[0,1.85,-interp(cZ,1.85)-.012]);
// 背上的折疊式十字弓：槍托從右腰斜到左肩，弓臂半折、從左肩後探出來，弦鬆著
(function(){const xb=new THREE.Group();xb.position.set(.1,4.2,-.66);xb.rotation.set(-.1,0,-.42);xb.scale.setScalar(1.25);b.add(xb);const WD=M('#3a2a20'),MTL=M('#5a5a62');
add(new THREE.BoxGeometry(.2,1.7,.14),WD,xb,[0,0,0]);add(new THREE.BoxGeometry(.11,1.45,.17),MTL,xb,[0,.14,-.01]);add(new THREE.BoxGeometry(.19,.32,.17),WD,xb,[0,-.82,0]);
const tp=new THREE.Group();tp.position.set(0,.92,0);xb.add(tp);ring(V(0,.1,0),V(0,0,1),.07,.025,MTL,tp);
[-1,1].forEach(s=>{const lm=new THREE.Group();lm.rotation.z=s*(Math.PI/2+.35);tp.add(lm);add(new THREE.BoxGeometry(.12,.56,.08),MTL,lm,[0,.28,0]);add(new THREE.BoxGeometry(.14,.1,.1),SVd,lm,[0,.56,0]);});
const sA=V(Math.sin(Math.PI/2+.35)*.56,Math.cos(Math.PI/2+.35)*.56,0);add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-sA.x,sA.y,0),V(0,-.05,.02),sA]),8,.014,4,false),M('#c8c0b0'),tp);
add(new THREE.BoxGeometry(.05,.14,.08),MTL,xb,[0,-.25,.09]);
// 背帶
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.6,4.95,-.1),V(.42,4.6,-.5),V(-.4,3.5,-.52),V(-.6,3.1,-.1)]),Math.round(16*Q)+4,.025,4,false),LT,bw);})();
// 手臂：右手（-x）垂下，拳頭纏著黑檀木念珠、十字架垂在指節間，戴銀戒指；左手（+x）手肘彎曲、停在胸口，食指和中指夾著一支雪茄
let RCR=null,EMB=null;
[-1,1].forEach(s=>{const Sh=V(s*.62,4.7,0),E=s<0?V(-.78,3.86,.02):V(.86,4.05,.26),Wr=s<0?V(-.74,3.08,.16):V(.36,4.82,.5);
sph(.18,CO,null,Sh.clone().add(V(-s*.02,-.03,0)).toArray(),[1.05,.95,1.15]);cyl(Sh,E,.16,.145,CO);sph(.145,CO,null,E.toArray());cyl(E,Wr,.145,.135,CO);
const fd=Wr.clone().sub(E).normalize();ring(L(E,Wr,.82),fd,.15,.035,COd);ring(L(E,Wr,.7),fd,.152,.015,COd);
if(s<0){const fp=Wr.clone().add(fd.clone().multiplyScalar(.14)),hn=new THREE.Group();hn.position.set(...W(fp));hn.quaternion.setFromUnitVectors(UP,V(fd.x*SX,fd.y,fd.z).normalize());b.add(hn);
cyl(V(0,-.14,0),V(0,-.02,0),.065,.07,SKN,hn);sph(.105,SKN,hn,[0,.02,.01],[.9,1,.95]);for(let k=0;k<4;k++)sph(.032,SKN,hn,[(k-1.5)*.042,.09,.075]);sph(.04,SKN,hn,[.07,.0,.07],[1,1.3,1]);
ring(V(-.042,.08,.07),V(0,1,0),.03,.009,SV,hn);
for(let k=0;k<14;k++){const a=k/14*6.28;sph(.024,EB,hn,[Math.cos(a)*.115,.07+Math.sin(a*2)*.01,Math.sin(a)*.1+.01]);}
const dp=new THREE.Group();dp.position.set(0,.06,.13);hn.add(dp);RCR=dp;for(let k=0;k<4;k++)sph(.016,EB,dp,[0,-.05-k*.04,.01]);
const cg=new THREE.Group();cg.position.set(0,-.24,.01);dp.add(cg);add(new THREE.BoxGeometry(.03,.13,.02),SV,cg,[0,-.04,0]);add(new THREE.BoxGeometry(.09,.03,.02),SV,cg,[0,0,0]);}
else{const fp=Wr.clone().add(fd.clone().multiplyScalar(.1)),hl=new THREE.Group();
hl.position.set(...W(fp));hl.quaternion.setFromUnitVectors(UP,V(fd.x*SX,fd.y,fd.z).normalize());b.add(hl);
sph(.09,SKN,hl,[0,0,0],[.9,1,.85]);
for(let k=0;k<2;k++)cyl(V((k-.5)*.04,.05,.04),V((k-.5)*.04+.01,.15,.07),.022,.02,SKN,hl);
sph(.03,SKN,hl,[.06,.02,.06]);
// 雪茄：夾在食指和中指之間，往身體外側斜出，不擋臉；金色雪茄環、慢慢呼吸的火頭、一小截菸灰
const cg=new THREE.Group();cg.position.set(0,.13,.08);cg.rotation.set(0,0,-1.1);cg.scale.setScalar(2.5);hl.add(cg);
add(new THREE.CylinderGeometry(.024,.024,.3,8),M('#5a3a22'),cg,[0,.08,0]);
ring(V(0,-.02,0),UP,.026,.008,M('#b08a4a'),cg);
EMB=new THREE.MeshBasicMaterial({color:'#ff6a2a'});
add(new THREE.CylinderGeometry(.023,.024,.014,8),EMB,cg,[0,.237,0]);
add(new THREE.CylinderGeometry(.022,.023,.03,8),M('#8a8682'),cg,[0,.259,0]);}});
// 頭：灰色調的皮膚、深刻的皺紋、緊抿的嘴；寬下巴
const hg=new THREE.Group();hg.position.set(0,5.66,0);b.add(hg);
sph(.4,SKN,hg,[0,0,0],[.9,1,.93]);sph(.32,SKN,hg,[0,-.16,.05],[.96,.88,.86]);sph(.07,SKN,hg,[0,-.075,.35],[.62,1.35,.85]);sph(.045,SKN,hg,[0,-.15,.36],[1.2,.7,.9]);
(function(){const W=512,Hh=360,[c,x]=cvs(W,Hh);x.lineCap='round';x.lineJoin='round';
const ln=(w,col,pts)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=4)x.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);x.stroke();};
// 依參考圖：飽經風霜的灰色調皮膚、深刻的額紋和眉間紋、凹陷的雙頰和突出的顴骨、長直的鼻樑、很深的法令紋、往下撇的薄嘴、下巴的橫紋和鬍渣
const sh=(X,Y,rx,ry,a,col)=>{const gr=x.createRadialGradient(X,Y,0,X,Y,Math.max(rx,ry));gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(X,Y);x.scale(rx/Math.max(rx,ry),ry/Math.max(rx,ry));x.translate(-X,-Y);x.fillStyle=gr;x.beginPath();x.arc(X,Y,Math.max(rx,ry),0,7);x.fill();x.restore();};
// 凹陷的臉頰、顴骨下的陰影、眼窩
[-1,1].forEach(f=>{sh(256+f*120,236,60,46,0,'rgba(50,40,38,.42)');sh(256+f*90,178,50,22,0,'rgba(50,40,38,.3)');sh(256+f*80,146,74,40,0,'rgba(40,30,30,.35)');});
sh(256,330,90,30,0,'rgba(60,54,52,.3)');
// 額頭的五道皺紋（中間斷開）、眉間的豎紋
[[18,.55],[34,.65],[50,.75],[66,.8],[80,.7]].forEach((q,k)=>{const y=q[0];ln(4,`rgba(52,40,36,${q[1]})`,[120+k*6,y+6,190,y-4,240,y+2]);ln(4,`rgba(52,40,36,${q[1]})`,[272,y+2,322,y-4,392-k*6,y+6]);});
ln(5,'rgba(48,36,32,.8)',[240,88,236,104,242,124]);ln(5,'rgba(48,36,32,.8)',[272,88,276,104,270,124]);ln(3,'rgba(48,36,32,.6)',[256,92,255,104,256,118]);
// 濃眉：往中間壓低，表情冷硬
[-1,1].forEach(f=>{x.fillStyle='#6e6a66';x.beginPath();x.moveTo(256+f*20,122);x.quadraticCurveTo(256+f*70,96,256+f*150,100);x.lineTo(256+f*150,112);x.quadraticCurveTo(256+f*72,112,256+f*22,134);x.closePath();x.fill();
// 魚尾紋、眼袋（從鏡片邊緣露出來）
for(let k=0;k<3;k++)ln(3,'rgba(48,36,32,.6)',[256+f*168,140+k*16,256+f*184,144+k*18,256+f*196,140+k*22]);
ln(4,'rgba(48,36,32,.6)',[256+f*50,196,256+f*96,214,256+f*148,196]);ln(3,'rgba(48,36,32,.45)',[256+f*62,210,256+f*100,226,256+f*140,212]);
// 顴骨的弧線
ln(3,'rgba(48,36,32,.45)',[256+f*150,200,256+f*168,236,256+f*150,270]);});
// 長直的鼻樑、鼻翼和鼻孔
ln(4,'rgba(70,54,48,.65)',[244,128,240,180,236,218]);ln(3,'rgba(255,240,230,.25)',[262,130,264,180,262,214]);
x.fillStyle='rgba(40,26,24,.75)';[[240,236],[272,236]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],8,4,0,0,7);x.fill();});[-1,1].forEach(f=>ln(4,'rgba(48,36,32,.7)',[256+f*14,218,256+f*30,226,256+f*22,240]));
// 很深的法令紋（從鼻翼一路拉到下巴）、嘴角往下撇的紋路
[-1,1].forEach(f=>{ln(8,'rgba(44,30,28,.85)',[256+f*32,218,256+f*70,250,256+f*74,300]);ln(4,'rgba(44,30,28,.6)',[256+f*74,300,256+f*76,326,256+f*66,350]);ln(3,'rgba(44,30,28,.5)',[256+f*96,250,256+f*104,290,256+f*96,330]);});
// 薄而緊抿、嘴角往下撇的嘴；上唇的人中、下唇的陰影、下巴的橫紋
ln(8,'#2a1816',[194,298,256,286,318,298]);[-1,1].forEach(f=>ln(6,'#2a1816',[256+f*62,297,256+f*70,306,256+f*74,316]));
ln(3,'rgba(48,36,32,.55)',[250,252,249,264,252,276]);ln(3,'rgba(48,36,32,.55)',[262,252,263,264,260,276]);
ln(4,'rgba(48,36,32,.6)',[222,314,256,322,290,314]);ln(4,'rgba(48,36,32,.6)',[228,336,256,330,284,336]);
// 鬍渣
x.fillStyle='rgba(62,58,56,.45)';for(let i=0;i<900;i++){const a=rr()*Math.PI,r=50+rr()*120,X=256+Math.cos(a)*r*1.25,Y=244+Math.sin(a)*r*.62;if(Y>244&&Y<358&&!(Math.abs(X-256)<34&&Y<284))x.fillRect(X,Y,2,2);}
const t=new THREE.CanvasTexture(c),fm=new THREE.MeshToonMaterial({map:t,gradientMap:GS,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
add(new THREE.SphereGeometry(.4015,48,32,Math.PI/2-.9,1.8,1.2,1.15),fm,hg,[0,0,0],[.9,1,.93]).renderOrder=2;})();
// 圓框紅色鏡片墨鏡（全身唯一的亮色，會微微發光）
const LENS=new THREE.MeshBasicMaterial({color:'#c84855'}),LG2=new THREE.MeshBasicMaterial({color:'#ff8a96',transparent:true,opacity:.45});
[-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.148,-.035,.372);lg.rotation.y=s*.32;hg.add(lg);
add(new THREE.CircleGeometry(.123,Math.round(24*Q)+8),LENS,lg);add(new THREE.CircleGeometry(.052,12),LG2,lg,[-s*.03,.03,.002]);
add(new THREE.CircleGeometry(.018,8),new THREE.MeshBasicMaterial({color:'#ffffff'}),lg,[s*.045,.052,.004]);
ring(V(0,0,0),V(0,0,1),.126,.012,GM,lg);
const tp=add(new THREE.BoxGeometry(.014,.014,.3),GM,hg,[s*.345,-.01,.19]);tp.rotation.y=-s*.28;
sph(.075,SKN,hg,[s*.36,-.05,-.02],[.5,1,.8]);});
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.03,-.0,.392),V(0,.02,.41),V(.03,-.0,.392)]),6,.009,3,false),GM,hg);
// 右耳的小耳墜
const EA=new THREE.Group();EA.position.set(-.34,-.13,.2);hg.add(EA);ring(V(0,0,0),V(1,0,0),.018,.005,SV,EA);add(new THREE.OctahedronGeometry(.022,0),SV,EA,[0,-.045,0],[.7,1.4,.7]);
// 灰白色、微捲的及肩長髮，從帽簷下垂出來
const hR=[[-.62,.5],[-.4,.47],[-.1,.45],[.12,.44],[.22,.43]];
add(surf(80,22,(u,v)=>{const a=1.08+u*(2*Math.PI-2.16),yb=-.6+.07*Math.sin(a*6)+.1*Math.pow(Math.cos(a/2),2)*0,y=.22+(yb-.22)*v,r=interp(hR,y)+.022*Math.sin(a*13+v*5)*v;return[r*Math.sin(a),y,r*Math.cos(a)-.03];}),HR,hg);
for(let k=0;k<16;k++){const a=1.15+k/15*(2*Math.PI-2.3),r=.49,y=-.6+.07*Math.sin(a*6);const c=new THREE.CatmullRomCurve3([V(Math.sin(a)*r,y+.12,Math.cos(a)*r-.03),V(Math.sin(a)*(r+.05),y-.02,Math.cos(a)*(r+.05)-.03),V(Math.sin(a+.12)*(r+.02),y-.08,Math.cos(a+.12)*(r+.02)-.03)]);
add(new THREE.TubeGeometry(c,6,.03,4,false),k%3?HR:HRd,hg);}
[-1,1].forEach(s=>add(surf(10,10,(u,v)=>{const a=s*(.95+u*.25),y=.15-v*.5,r=.42+.03*v+.015*Math.sin(u*9+v*4);return[r*Math.sin(a),y,r*Math.cos(a)-.05];}),HRd,hg));
// 寬簷黑色禮帽：帽簷兩側微微上翹、帽帶、帽頂中間壓出一道凹痕
const HT=M('#2a2526'),HTd=M('#141112');const hat=new THREE.Group();hat.position.set(0,.2,-.01);hat.rotation.x=.07;hg.add(hat);
add(new THREE.LatheGeometry([[.36,-.01],[.5,0],[.66,.02],[.76,.06],[.78,.08]].map(p=>new THREE.Vector2(p[0],p[1])),Math.round(48*Q)+8),HT,hat).scale.set(1,1,.92);
add(new THREE.LatheGeometry([[.42,0],[.42,.07],[.41,.08],[.4,.3],[.36,.38],[.2,.42],[.06,.36],[0,.36]].map(p=>new THREE.Vector2(p[0],p[1])),Math.round(40*Q)+8),HT,hat).scale.set(1,1,.9);
add(new THREE.CylinderGeometry(.425,.425,.075,Math.round(40*Q)+8,1,true),HTd,hat,[0,.045,0]).scale.set(1,1,.9);
return t=>{const dt=smLast==null?0:Math.min(.1,Math.max(0,t-smLast));smLast=t;ts.rotation.z=Math.sin(t*1.5)*.14;ts.rotation.x=Math.sin(t*1.1)*.07;HOLE.color.setRGB(1,.78+.1*Math.sin(t*3.1),.45+.1*Math.sin(t*3.1));
let upd=false;SP.forEach(q=>{q.age+=dt;
if(q.p==null||q.age>=SPL){q.age%=SPL;if(!upd){g.updateMatrixWorld(true);upd=true;}LID.getWorldPosition(smW);g.worldToLocal(smW);q.p=smW.clone();}
const k=q.age/SPL;
q.sp.position.set(q.p.x+q.vx*k+Math.sin(k*9+q.f)*.04,q.p.y+q.up*k-.25*k*k,q.p.z+q.vz*k);
const s=.07*(1-k*.6);q.sp.scale.set(s,s,1);
q.sp.material.opacity=Math.min(1,k*12)*(1-k)*(.6+.4*Math.sin(t*25+q.f));});
b.rotation.z=Math.sin(t*.7)*.012;b.position.y=Math.sin(t*1.4)*.006;hg.rotation.y=Math.sin(t*.4)*.14;hg.rotation.x=.03+Math.sin(t*.55)*.02;
CR.rotation.z=Math.sin(t*1.3)*.08;CR2.rotation.z=Math.sin(t*1.6+1)*.12;if(RCR){RCR.rotation.x=Math.sin(t*1.8)*.15;RCR.rotation.z=Math.sin(t*1.3)*.1;}
EA.rotation.x=Math.sin(t*2.2)*.2;LENS.color.setRGB(.78+.08*Math.sin(t*1.7),.28,.33);HW.emissiveIntensity=.8+.35*Math.sin(t*2);
if(EMB){const e=.5+.5*Math.sin(t*2.3);EMB.color.setRGB(1,.3+.3*e,.08+.1*e);}};});}
// ===== v2.2 人類夥伴共用的小工具（goth、moto、police；v2.5 的怪物也用）：柔和膚色、貼圖布料、貼著身體的衣料、臉、頭髮 =====
function folk(skin){const GS=new THREE.DataTexture(new Uint8Array([152,180,200]),3,1,THREE.LuminanceFormat);GS.minFilter=GS.magFilter=THREE.NearestFilter;GS.needsUpdate=true;
const SKN=new THREE.MeshToonMaterial({color:skin,gradientMap:GS,side:THREE.DoubleSide}),fv=v=>typeof v==='function'?v:()=>v;
const pat=(w,h,draw,rx,ry,o)=>{const[c,x]=cvs(w,h);draw(x,w,h);const t=T(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,-(ry||1));return M('#ffffff',Object.assign({map:t},o||{}));};
const tb=(tX,tZ)=>(ph,y,d)=>[(interp(tX,y)+(d||0))*Math.sin(ph),y,(interp(tZ,y)+(d||0))*Math.cos(ph)];
// 貼著身體的一塊布：高度 y0→y1（上到下）、角度 p0→p1（正面是 0，+ 是她的左邊），都可以寫成函式
const wrap=(B,mt,y0,y1,p0,p1,d,nu,nv)=>{const a=fv(y0),b=fv(y1),q0=fv(p0),q1=fv(p1),D=fv(d||0),ym=(a(0)+b(0))/2;return add(surf(nu||60,nv||14,(u,v)=>{const pg=q0(ym)+(q1(ym)-q0(ym))*u,y=a(pg)+(b(pg)-a(pg))*v,s=q0(y),ph=s+(q1(y)-s)*u;return B(ph,y,D(ph,y));}),mt);};
const tube=(P,r,mt,par,n)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),Math.round((n||24)*Q)+4,r,5,false),mt,par);
// 鏈條：一節一節交錯的小環
const chain=(P,n,r,mt,par)=>{const c=new THREE.CatmullRomCurve3(P);for(let i=0;i<=n;i++){const m=add(new THREE.TorusGeometry(r,r*.34,4,8),mt,par,c.getPoint(i/n).toArray(),[.75,1.25,1]);m.quaternion.setFromUnitVectors(UP,c.getTangent(i/n));m.rotateY(i%2?Math.PI/2:0);}};
// 髮束：沿著曲線、尾端收尖
const lock=(par,P,w,mt,fl)=>{const c=new THREE.CatmullRomCurve3(P);return add(surf(14,22,(u,v)=>{const p=c.getPoint(v),a=u*6.283,k=w*Math.pow(1-v,.45)*(v<.08?.75+v*3:1)+.004;return[p.x+Math.cos(a)*k,p.y,p.z+Math.sin(a)*k*(fl||.55)];}),mt,par);};
// 頭和臉：iris 三色、lip 嘴唇、brow 眉毛、smoke 眼影、open 眼睛張開的程度、mouth 嘴角往上的程度、draw 額外的細節
const head=(hg,o)=>{sph(.4,SKN,hg,[0,0,0],[.9,1,.93]);sph(.3,SKN,hg,[0,-.13,.04],[.8,.88,.86]);const[c,x]=cvs(512,360);x.lineCap='round';x.lineJoin='round';if(o.raw)o.raw(x);else{
[[120,215],[392,215]].forEach(p=>{const gr=x.createRadialGradient(p[0],p[1],0,p[0],p[1],48);gr.addColorStop(0,o.blush);gr.addColorStop(1,'rgba(255,130,140,0)');x.fillStyle=gr;x.beginPath();x.ellipse(p[0],p[1],56,34,0,0,7);x.fill();});
[[150,-1],[362,1]].forEach(q=>{x.save();x.translate(q[0],140);x.scale(q[1]*1.35,1.35);
if(o.smoke){const gr=x.createRadialGradient(4,-2,12,4,-2,62);gr.addColorStop(0,o.smoke);gr.addColorStop(.55,o.smoke);gr.addColorStop(1,'rgba(20,10,20,0)');x.fillStyle=gr;x.save();x.scale(1.1,.72);x.beginPath();x.arc(4,-2,62,0,7);x.fill();x.restore();}
x.save();x.scale(1,o.open||1);x.beginPath();x.moveTo(-44,6);x.quadraticCurveTo(-8,-34,44,-10);x.quadraticCurveTo(30,30,-44,6);x.closePath();x.fillStyle='#fbf6f4';x.fill();x.save();x.clip();
const ig=x.createLinearGradient(0,-30,0,30);o.iris.forEach((k,i)=>ig.addColorStop(i/2,k));x.fillStyle=ig;x.beginPath();x.ellipse(2,0,22,27,0,0,7);x.fill();x.fillStyle='#120e14';x.beginPath();x.ellipse(2,-2,9,13,0,0,7);x.fill();
x.fillStyle='#fff';x.beginPath();x.ellipse(10,-10,6,5,0,0,7);x.fill();x.beginPath();x.arc(-8,10,3,0,7);x.fill();x.restore();
x.strokeStyle='#171218';x.lineWidth=o.lid||5;x.beginPath();x.moveTo(-48,8);x.quadraticCurveTo(-8,-38,48,-12);x.lineTo(60,-24);x.stroke();if(o.under){x.lineWidth=3;x.beginPath();x.moveTo(-36,10);x.quadraticCurveTo(28,32,46,-8);x.stroke();}x.restore();
x.strokeStyle=o.brow;x.lineWidth=4;x.beginPath();x.moveTo(-34,-46);x.quadraticCurveTo(6,-62,44,-52);x.stroke();x.restore();});
x.strokeStyle='rgba(150,96,88,.7)';x.lineWidth=3;x.beginPath();x.moveTo(259,212);x.quadraticCurveTo(266,224,256,228);x.stroke();
const m=o.mouth||0;if(o.full){x.fillStyle=o.lip[0];x.beginPath();x.moveTo(212,274-m);x.quadraticCurveTo(240,252,256,262);x.quadraticCurveTo(272,252,300,274-m);x.quadraticCurveTo(256,312,212,274-m);x.fill();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(262,290,14,4,0,0,7);x.fill();}
x.strokeStyle=o.lip[1];x.lineWidth=4;x.beginPath();x.moveTo(212,274-m);x.quadraticCurveTo(256,276+m*1.6,300,274-m);x.stroke();if(o.draw)o.draw(x);}
const t=new THREE.CanvasTexture(c),fm=new THREE.MeshToonMaterial({map:t,gradientMap:GS,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
add(new THREE.SphereGeometry(.4015,48,32,Math.PI/2-.9,1.8,1.2,1.15),fm,hg,[0,0,0],[.9,1,.93]).renderOrder=2;[-1,1].forEach(s=>sph(.07,SKN,hg,[s*.36,-.05,-.02],[.5,1,.8]));};
// 頭髮：頭頂、後面一圈（back 半徑表、end 髮尾高度）、瀏海（bang 髮尾的仰角）
const hair=(hg,mt,o)=>{add(new THREE.SphereGeometry(.43,Math.round(48*Q)+6,Math.round(24*Q)+4,0,Math.PI*2,0,1.42),mt,hg,[0,.02,-.02],[.95,1,1]).rotation.x=-(o.tilt||0);const w=o.wave||0;
add(surf(90,22,(u,v)=>{const a=.95+u*2*(Math.PI-.95),yb=o.end(a),y=.32+(yb-.32)*v,r=interp(o.back,y)+w*Math.sin(a*11+y*6)*v;return[r*Math.sin(a),y,r*Math.cos(a)-.01];}),mt,hg);
add(surf(o.nb||72,22,(u,v)=>{const a=-1.14+2.28*u,e=1.3+(o.bang(a)-1.3)*v,r=.438+.03*Math.min(1,Math.max(0,(.6-e)/1.1));return[r*Math.sin(a)*Math.cos(e),.02+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),mt,hg);};
// 平面貼布和它的貼圖
const patch=(w,h,mt,p,n,par)=>{const m=add(new THREE.PlaneGeometry(w,h),mt,par,p);m.quaternion.setFromUnitVectors(V(0,0,1),n.clone().normalize());return m;};
const tag=(w,h,draw,o)=>{const[c,x]=cvs(w,h);draw(x,w,h);return M('#ffffff',Object.assign({map:T(c)},o||{}));};
// ===== v2.5 會動的手臂、毛、煙、光暈，和合併模型 =====
// ik：兩節手臂，u 上臂、w 前臂、h 手（都往 -y 長）；set(手的位置, 手肘的方向)
const ik=(par,P,l1,l2)=>{const u=new THREE.Group(),w=new THREE.Group(),h=new THREE.Group(),D=V(0,-1,0);par.add(u,w,h);return{u,w,h,set(T,pole){const d0=T.clone().sub(P),d=Math.min(l1+l2-.02,Math.max(Math.abs(l1-l2)+.2,d0.length())),n=d0.normalize(),a=(l1*l1-l2*l2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),q=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),E=P.clone().addScaledVector(n,a).addScaledVector(q,hh),H=P.clone().addScaledVector(n,d);
u.position.copy(P);u.quaternion.setFromUnitVectors(D,E.clone().sub(P).normalize());w.position.copy(E);w.quaternion.setFromUnitVectors(D,H.clone().sub(E).normalize());h.position.copy(H);h.quaternion.copy(w.quaternion);}};};
// fur：在橢圓球表面長毛，E＝[x,y,z, 半徑 x,y,z, 數量, 長度, 粗細]，dn 往下垂的程度；每種顏色合成一個模型
const fur=(par,E,mts,rr,dn)=>mts.forEach(mt=>{const P=[];E.forEach(e=>{for(let i=0;i<e[6]/mts.length;i++){const z=2*rr()-1,a=rr()*6.283,s=Math.sqrt(1-z*z),N=V(s*Math.cos(a),z,s*Math.sin(a)),p=V(e[0]+N.x*e[3],e[1]+N.y*e[4],e[2]+N.z*e[5]),d=V(N.x/e[3],N.y/e[4],N.z/e[5]).normalize().multiplyScalar(.6);d.x+=(rr()-.5)*.5;d.y-=dn==null?.8:dn;d.z+=(rr()-.5)*.5;d.normalize();
const q=V(d.z,.3,-d.x).cross(d).normalize(),r=d.clone().cross(q),t=p.clone().addScaledVector(d,e[7]*(.6+rr()*.8)),c=[0,1,2].map(k=>p.clone().addScaledVector(q,Math.cos(k*2.094)*e[8]).addScaledVector(r,Math.sin(k*2.094)*e[8]));for(let k=0;k<3;k++)[c[k],c[(k+1)%3],t].forEach(v=>P.push(v.x,v.y,v.z));}});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.computeVertexNormals();add(G,mt,par);});
const glow=(par,p,s,c,op)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:op}));m.position.set(p[0],p[1],p[2]);m.scale.setScalar(s);par.add(m);return m;};
const smoke=(par,p,n,s,c)=>{const A=Array.from({length:n},()=>{const m=glow(par,p,.1,c,0);m.material.blending=THREE.NormalBlending;return m;});return t=>A.forEach((m,i)=>{const u=(t*.28+i/n)%1;m.position.set(p[0]+Math.sin(u*5+i)*.1*u,p[1]+u*1.3,p[2]);m.scale.setScalar(s*(.25+u));m.material.opacity=.5*Math.sin(Math.PI*u);});};
const ss=(x,a,b)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k);};
// loc：把座標換成 q 裡面的座標。pack：live 以外的零件都不會動，同材質的合成一個模型，畫的次數少很多；live 是會動的群組或零件
const loc=(q,p)=>p.sub(q.position).applyQuaternion(q.quaternion.clone().invert());
const pack=(root,live)=>{const L=new Set(live),go=top=>{const B=new Map(),walk=(o,m)=>o.children.slice().forEach(c=>{if(L.has(c)){if(!c.isMesh)go(c);return;}c.updateMatrix();const w=m.clone().multiply(c.matrix);if(c.isMesh&&!c.children.length&&!c.material.transparent){if(!B.has(c.material))B.set(c.material,[]);B.get(c.material).push([c.geometry,w]);o.remove(c);}else if(c.children.length)walk(c,w);});walk(top,new THREE.Matrix4());
B.forEach((A,mt)=>{const P=[],N=[],U=[],I=[],v=V(0,0,0);A.forEach(([G,w])=>{const p=G.attributes.position,n=G.attributes.normal,u=G.attributes.uv,k=P.length/3,nm=new THREE.Matrix3().getNormalMatrix(w),fl=w.determinant()<0,ix=G.index,c=ix?ix.count:p.count;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(w);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);if(mt.map)U.push(u?u.getX(i):0,u?u.getY(i):0);}
for(let i=0;i<c;i+=3)[0,fl?2:1,fl?1:2].forEach(j=>I.push(k+(ix?ix.getX(i+j):i+j)));});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));if(mt.map)G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);add(G,mt,top);});};go(root);};
// flow（v2.6）：飄動的長帶子（k 2）或肉鬚（k 3 以上）。R 的每一條：P 形狀的控制點、w(u) 寬度、amp 擺動幅度、fr 速度、ph 錯開、tw 扭轉、rep 貼圖重複；全部合成一個模型，tick(t) 每一格重算。帶子的正面朝外
const flow=(par,mt,R)=>{const S=[],I=[],U=[];let o=0;R.forEach(r=>{const n=r.n||22,k=r.k||2,c=new THREE.CatmullRomCurve3(r.P),B=[];for(let i=0;i<=n;i++){B.push(c.getPoint(i/n));for(let j=0;j<k;j++){U.push(i/n*(r.rep||1),1-j/(k-1));if(i<n&&(k>2||!j)){const a=o+i*k+j,b=o+i*k+(j+1)%k;I.push(a,a+k,b,b,a+k,b+k);}}}S.push({r,n,k,B,X:B.map(p=>p.clone()),o});o+=(n+1)*k;});
const P=new Float32Array(o*3),G=new THREE.BufferGeometry(),A=new THREE.BufferAttribute(P,3);G.setAttribute('position',A);G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);const m=add(G,mt,par),d=V(0,0,0),w=V(0,0,0),v=V(0,0,0);m.frustumCulled=false;
const tick=t=>{S.forEach(s=>{const r=s.r,n=s.n,f=r.fr||1,h=r.ph||0;for(let i=0;i<=n;i++){const u=i/n,a=r.amp*Math.pow(u,1.2),q=s.B[i];s.X[i].set(q.x+Math.sin(t*f+h-u*5)*a,q.y+Math.cos(t*f*.8+h*1.7-u*4)*a*.6,q.z+Math.sin(t*f*.9+h*2.3-u*4.4)*a);}
for(let i=0;i<=n;i++){const u=i/n,p=s.X[i];d.copy(s.X[Math.min(n,i+1)]).sub(s.X[Math.max(0,i-1)]).normalize();w.set(p.x,.001,p.z+.001).cross(d).normalize();v.copy(w).cross(d);const b=r.w(u),e=(r.tw||0)*Math.sin(t*f*.7+h-u*3);for(let j=0;j<s.k;j++){const g=j/s.k*6.283+e,x=Math.cos(g)*b,y=Math.sin(g)*b,z=(s.o+i*s.k+j)*3;P[z]=p.x+w.x*x+v.x*y;P[z+1]=p.y+w.y*x+v.y*y;P[z+2]=p.z+w.z*x+v.z*y;}}});A.needsUpdate=true;G.computeVertexNormals();};tick(0);return{m,tick};};
return{SKN,pat,tb,wrap,tube,chain,lock,head,hair,patch,tag,ik,fur,glow,smoke,flow,ss,loc,pack};}
// 哥德風女子：黑色凌亂及肩髮、煙燻眼妝和暈開的睫毛膏、暗紅唇和唇環、疊戴的頸鍊；過長袖子的黑色短版大學T（星空印花）、低腰毛邊黑短褲、掛滿金屬環、鑰匙和十字架的鏈條皮帶、過膝襪、厚底扣帶靴
// 左右以她自己為準（-x 是她的右邊）
function buildGoth(){return piece(g=>{pBase(1,'#12343a');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#efdcd6'),SKN=f.SKN;let _s=97;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const K=M('#17161b'),K2=M('#26242b'),K3=M('#34323c'),SV=M('#d4dae0'),SVd=M('#8e96a0'),HR=f.pat(64,16,(x,w,h)=>{x.fillStyle='#17181f';x.fillRect(0,0,w,h);for(let i=0;i<22;i++){x.fillStyle=['#0f1016','#23303a','#1c3238'][i%3];x.fillRect(Math.floor(rr()*w),0,1+Math.floor(rr()*2),h);}},2,1),HR1=M('#15161c');
// 腿：過膝襪、厚底扣帶靴
const SO=f.pat(8,8,x=>{x.fillStyle='#1a191f';x.fillRect(0,0,8,8);x.fillStyle='#24222a';x.fillRect(0,0,2,8);x.fillRect(4,0,2,8);},4,1);
[-1,1].forEach(s=>{cyl(V(s*.19,3.2,0),V(s*.165,2.2,.02),.185,.145,SKN);cyl(V(s*.17,2.42,.015),V(s*.155,1.86,.03),.16,.128,SO);ring(V(s*.17,2.42,.015),UP,.158,.018,K3);sph(.126,SO,null,[s*.155,1.86,.03]);cyl(V(s*.155,1.86,.03),V(s*.145,1.5,0),.124,.12,SO);
cyl(V(s*.145,1.62,0),V(s*.15,.9,.02),.15,.135,K);ring(V(s*.145,1.62,0),UP,.148,.02,K3);sph(.16,K,null,[s*.155,.9,.1],[.85,.62,1.55]);
[1.48,1.28,1.08].forEach(y=>{ring(V(s*.147,y,.01),UP,.15,.018,K3);add(new THREE.BoxGeometry(.07,.06,.03),SV,null,[s*.21,y,.15]).rotation.y=s*.5;});
add(new THREE.BoxGeometry(.31,.22,.56),K,null,[s*.155,.7,.08]);add(new THREE.BoxGeometry(.32,.03,.57),K3,null,[s*.155,.72,.08]);});
// 身體：露出一截腰、肚臍環
const B=f.tb([[2.9,.43],[3.1,.45],[3.3,.43],[3.6,.36],[3.85,.36],[4.2,.45],[4.7,.5],[4.82,.44],[4.92,.26],[5.0,.13]],[[2.9,.33],[3.1,.34],[3.3,.32],[3.6,.275],[3.85,.28],[4.2,.33],[4.7,.31],[4.82,.26],[4.92,.18],[5.0,.12]]);
f.wrap(B,SKN,5.0,3.1,-Math.PI,Math.PI,0,64,26);sph(.016,M('#c89c90'),null,B(0,3.5,0),[1,1.5,.5]);sph(.014,SV,null,B(0,3.46,.014));
// 低腰毛邊牛仔短褲
const DN=f.pat(32,32,x=>{x.fillStyle='#1d1c22';x.fillRect(0,0,32,32);for(let i=0;i<70;i++){x.fillStyle=i%4?'#26252d':'#3a3944';x.fillRect(Math.floor(rr()*32),Math.floor(rr()*32),1,2+rr()*3);}},3,2);
f.wrap(B,DN,ph=>3.36-.05*Math.cos(ph),2.86,-Math.PI,Math.PI,.025,60,8);[-1,1].forEach(s=>{cyl(V(s*.2,3.02,0),V(s*.205,2.66,.01),.225,.235,DN);for(let k=0;k<16;k++){const a=k/16*6.283,l=.05+rr()*.07;add(new THREE.BoxGeometry(.014,l,.012),k%3?K3:SVd,null,[s*.205+Math.sin(a)*.235,2.66-l/2,.01+Math.cos(a)*.235]);}});
add(new THREE.BoxGeometry(.02,.28,.02),K3,null,[0,3.12,.365]);sph(.025,SV,null,[0,3.25,.372],[1,1,.5]);
// 皮帶、金屬環和垂下來的鏈條、鑰匙、十字架
const belt=ph=>3.3-.05*Math.cos(ph),BT=(ph,dy,d)=>V(...B(ph,belt(ph)-(dy||0),d||.05));f.wrap(B,K,ph=>belt(ph)+.04,ph=>belt(ph)-.05,-Math.PI,Math.PI,.045,60,3);
[-1.15,-.75,-.35,.1,.5,.9,1.3,1.8,2.5,3.2,3.9,4.5].forEach(a=>ring(BT(a,0,.07),V(Math.sin(a),0,Math.cos(a)),.045,.013,SV));
f.chain([BT(.5,.05,.07),V(.36,2.95,.42),V(.5,2.72,.34),V(.58,2.95,.14),BT(1.8,.05,.07)],22,.026,SV);f.chain([BT(.9,.05,.07),V(.52,2.8,.3),V(.6,2.46,.16),V(.6,2.8,-.04),BT(2.5,.05,.07)],28,.022,SVd);f.chain([BT(-.35,.05,.06),V(.02,3.08,.43),BT(.5,.05,.06)],14,.02,SVd);
const CH=[],charm=(a,fn)=>{const q=new THREE.Group();q.position.copy(BT(a,.06,.1));b.add(q);fn(q);CH.push(q);};
charm(-.75,q=>{f.chain([V(0,0,0),V(0,-.12,0)],3,.02,SV,q);ring(V(0,-.2,0),V(0,0,1),.05,.015,SV,q);add(new THREE.BoxGeometry(.022,.2,.02),SV,q,[0,-.34,0]);add(new THREE.BoxGeometry(.06,.022,.02),SV,q,[.02,-.4,0]);add(new THREE.BoxGeometry(.05,.022,.02),SV,q,[.02,-.35,0]);});
charm(-.35,q=>{f.chain([V(0,0,0),V(0,-.14,0)],4,.02,SV,q);add(new THREE.BoxGeometry(.05,.34,.03),SV,q,[0,-.36,0]);add(new THREE.BoxGeometry(.18,.05,.03),SV,q,[0,-.28,0]);sph(.028,M('#3ab8b8',{e:'#0e5a5a'}),q,[0,-.28,.02]);});
charm(-1.15,q=>{f.chain([V(0,0,0),V(0,-.16,0)],4,.02,SVd,q);ring(V(0,-.22,0),V(0,0,1),.055,.014,SV,q);});
// 過長袖子的黑色大學T：下襬一高一低，領口露出頸鍊；正面一大張星空印花
const J=f.tb([[3.5,.5],[3.75,.57],[4.1,.59],[4.5,.6],[4.72,.57],[4.86,.45],[4.96,.24],[5.02,.18]],[[3.5,.38],[3.75,.43],[4.1,.45],[4.5,.43],[4.72,.37],[4.86,.29],[4.96,.2],[5.02,.17]]),hem=ph=>3.86+.06*Math.cos(ph)+.09*Math.sin(ph+.2)+.02*Math.sin(ph*7),fo=(ph,y)=>.012*Math.sin(ph*9+y*5);
f.wrap(J,K,5.0,hem,-Math.PI,Math.PI,fo,72,22);const hm=[];for(let i=0;i<=40;i++){const a=-Math.PI+i/40*6.283;hm.push(V(...J(a,hem(a),.005)));}f.tube(hm,.024,K2,null,60);ring(V(0,4.99,.005),V(0,1,.12),.175,.024,K3);
const PR=f.pat(128,128,x=>{x.fillStyle='#10143c';x.fillRect(0,0,128,128);[[30,60,40,'#3a2a86'],[96,80,44,'#1e4aa0'],[70,30,36,'#2a1e62'],[20,110,30,'#1e3a8a']].forEach(q=>{const r=x.createRadialGradient(q[0],q[1],0,q[0],q[1],q[2]);r.addColorStop(0,q[3]);r.addColorStop(1,'rgba(16,20,60,0)');x.fillStyle=r;x.fillRect(0,0,128,128);});
for(let i=0;i<90;i++){x.fillStyle=['#fff','#9ad8ff','#c8b0ff'][i%3];x.fillRect(Math.floor(rr()*128),Math.floor(rr()*128),i%7?1:2,i%7?1:2);}
x.fillStyle='#b8d8f4';x.beginPath();x.moveTo(52,44);x.quadraticCurveTo(70,22,86,44);x.quadraticCurveTo(100,86,112,118);x.lineTo(84,122);x.lineTo(50,112);x.quadraticCurveTo(46,70,52,44);x.fill();x.strokeStyle='#6aa0d8';x.lineWidth=2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(80+i*2,46+i*4);x.quadraticCurveTo(90+i*3,84,92+i*4,120);x.stroke();}
x.fillStyle='#e4f0fa';x.beginPath();x.ellipse(66,56,12,16,0,0,7);x.fill();x.fillRect(60,66,12,16);x.fillStyle='#16204c';x.beginPath();x.moveTo(34,128);x.quadraticCurveTo(40,84,66,82);x.quadraticCurveTo(94,84,98,128);x.fill();x.fillStyle='#1a2450';x.fillRect(58,52,6,2);x.fillRect(69,52,6,2);x.fillStyle='#5a3a8a';x.fillRect(63,64,7,2);
x.strokeStyle='#6ad8ff';x.lineWidth=3;x.beginPath();x.arc(20,64,9,.8,5.2);x.stroke();x.font='bold 20px serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#0a1030';x.strokeText('NOCTURNE',64,20,120);x.fillStyle='#8ae0ff';x.fillText('NOCTURNE',64,20,120);x.strokeStyle='#2a3a7a';x.lineWidth=2;x.strokeRect(1,1,126,126);},1,1,{e:'#1a1c30'});
f.wrap(J,PR,4.68,4.03,-.72,.72,(ph,y)=>.022+fo(ph,y),40,14);
for(let i=0;i<7;i++){const a=-1.15+i*.09;ring(V(...J(a,hem(a)-.04,.01)),V(Math.sin(a),0,Math.cos(a)),.026,.008,K3);}
// 手臂：又寬又長的袖子，在手腕堆起來，只露出黑色指甲的指尖
const ARM=[-1,1].map(s=>{const q=new THREE.Group();q.position.set(s*.53,4.66,0);b.add(q);const E=V(s*.25,-.82,-.02),W=V(s*.2,-1.52,.2);sph(.2,K,q,[0,0,0],[1,.95,1.1]);cyl(V(0,0,0),E,.185,.19,K,q);sph(.19,K,q,E.toArray());cyl(E,W,.19,.2,K,q);
const d=W.clone().sub(E).normalize(),e=W.clone().add(d.clone().multiplyScalar(.14));ring(L(E,W,.45),d,.185,.03,K2,q);ring(L(E,W,.7),d,.2,.034,K2,q);sph(.215,K,q,L(E,W,.88).toArray(),[1,.8,1]);cyl(L(E,W,.95),e,.165,.15,K2,q);
for(let k=0;k<4;k++){const p=e.clone().add(V((k-1.5)*.05,0,.03));cyl(p,p.clone().add(d.clone().multiplyScalar(.09)),.026,.022,SKN,q);sph(.02,K,q,p.clone().add(d.clone().multiplyScalar(.1)).add(V(0,0,.008)).toArray(),[1,1.3,.8]);}return q;});
// 脖子：黑色頸圈、兩條銀鍊、十字架
cyl(V(0,4.8,0),V(0,5.28,-.02),.105,.1,SKN);ring(V(0,5.17,-.01),UP,.108,.016,K);ring(V(0,5.09,0),UP,.114,.02,K2);for(let i=0;i<18;i++){const a=i/18*6.283;sph(.016,SV,null,[Math.sin(a)*.14,5.03-.03*Math.cos(a),Math.cos(a)*.14+.01]);}
f.chain([V(-.16,5.0,.1),V(-.1,4.84,.31),V(0,4.76,.38),V(.1,4.84,.31),V(.16,5.0,.1)],16,.018,SV);add(new THREE.BoxGeometry(.035,.17,.025),SV,null,[0,4.66,.43]);add(new THREE.BoxGeometry(.11,.035,.025),SV,null,[0,4.69,.43]);
// 頭：煙燻眼、暈開的睫毛膏、暗紅唇、鼻環和唇環
const hg=new THREE.Group();hg.position.set(0,5.48,0);b.add(hg);
f.head(hg,{iris:['#1e3a44','#4a98a0','#b4e4e0'],lip:['#5a1226','#2e0812'],full:1,brow:'#1c181e',smoke:'rgba(44,26,44,.72)',lid:8,under:1,open:.82,blush:'rgba(190,110,140,.22)',draw(x){x.strokeStyle='rgba(40,22,40,.75)';x.lineWidth=4;[-1,1].forEach(s=>[[78,178,84,222],[100,182,110,240],[124,178,140,216],[136,206,176,196],[140,220,172,216]].forEach(p=>{x.beginPath();x.moveTo(256+s*p[0],p[1]);x.lineTo(256+s*p[2],p[3]);x.stroke();}));}});
ring(V(0,-.125,.385),V(0,.2,1),.022,.007,SV,hg);ring(V(.035,-.225,.335),V(.3,0,1),.022,.007,SV,hg);[-1,1].forEach(s=>[.06,0,-.07].forEach((y,i)=>ring(V(s*.39,-.04+y,i*.015),V(s,0,0),.028,.008,SV,hg)));
// 頭髮：蓬鬆凌亂的及肩層次，瀏海一撮一撮垂到眼睛上
f.hair(hg,HR,{back:[[-.62,.5],[-.45,.53],[-.2,.5],[.05,.47],[.2,.44],[.32,.33]],end:a=>-.5+.07*Math.sin(a*9)+.04*Math.sin(a*17),wave:.018,bang:a=>.07+.13*Math.abs(Math.sin(a*7.5+.5))+.07*Math.sin(a*19),nb:130});
[-1,1].forEach(s=>{f.lock(hg,[V(s*.33,.2,.27),V(s*.42,-.1,.25),V(s*.39,-.4,.26),V(s*.4,-.7,.24)],.1,HR1);f.lock(hg,[V(s*.37,.18,.12),V(s*.49,-.15,.1),V(s*.47,-.45,.1),V(s*.53,-.68,.13)],.13,HR1);});
for(let k=0;k<13;k++){const a=1.5+k/12*3.28,r=.5;f.lock(hg,[V(Math.sin(a)*.4,-.05,Math.cos(a)*.4),V(Math.sin(a)*r,-.34,Math.cos(a)*r),V(Math.sin(a+.1)*(r+.03),-.52,Math.cos(a+.1)*(r+.03)),V(Math.sin(a+.16)*(r+.09),-.7+(k%3)*.07,Math.cos(a+.16)*(r+.1))],.085,k%3===1?M('#1e2c34'):HR1);}
[[-.2,.03],[.02,-.02],[.2,.05]].forEach((q,i)=>f.lock(hg,[V(q[0]*.7,.36,.3),V(q[0],.2,.425),V(q[0]+.02,.02,.43),V(q[0]+(i-1)*.04,-.08+q[1],.42)],.03,HR1));
for(let k=0;k<5;k++)f.lock(hg,[V((k-2)*.07,.42,-.05),V((k-2)*.13,.49,-.02+k%2*.08),V((k-2)*.21,.44+k%2*.04,.02)],.035,HR1);
return t=>{b.rotation.z=Math.sin(t*.7)*.022;hg.rotation.z=.07+Math.sin(t*.45)*.05;hg.rotation.y=Math.sin(t*.35)*.18;hg.rotation.x=.05+Math.sin(t*.9)*.02;ARM.forEach((q,i)=>{q.rotation.x=Math.sin(t*.8+i)*.05;q.rotation.z=(i?1:-1)*(.02+.02*Math.sin(t*1.1));});CH.forEach((q,i)=>{q.rotation.z=Math.sin(t*1.5+i*1.4)*.12;});};});}
// 機車外套女子：黑髮挑染金色的長髮、貓眼眼線、滿排耳環；亮面黑色蓬鬆機車外套（敞開、銀拉鍊、CHAOS 布章、粉紅條碼）、粉紅印花短版黑T、掛在胸前的銀色掀蓋手機、工裝寬褲、銀鏈條和粉紅織帶；左手插在口袋裡
// 左右以她自己為準（-x 是她的右邊）
function buildMoto(){return piece(g=>{pBase(1,'#3a2230');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f6dccd'),SKN=f.SKN;let _s=61;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const K=M('#18171b'),K2=M('#2a282e'),K3=M('#3a3840'),SV=M('#d6dade'),SVd=M('#8f949c'),PK=M('#e88aa8');
const HR=f.pat(64,16,(x,w,h)=>{x.fillStyle='#231d1c';x.fillRect(0,0,w,h);for(let i=0;i<19;i++){x.fillStyle=['#cdb588','#b79c70','#3a2e28','#e0cca0','#151112'][i%5];x.fillRect(Math.floor(rr()*w),0,1+Math.floor(rr()*3),h);}},2,1),HD=M('#231d1c'),HB=M('#c9b084');
const GL=f.pat(64,64,x=>{x.fillStyle='#19181d';x.fillRect(0,0,64,64);for(let i=0;i<44;i++){x.strokeStyle=['#4a4852','#2c2a32','#0e0d11','#74737e'][i%4];x.lineWidth=i%4===3?1:2;const X=rr()*64,Y=rr()*64;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+6,Y+3*(rr()-.5),X+12+rr()*8,Y+5*(rr()-.5));x.stroke();}},4,2);
const CG=f.pat(64,64,x=>{x.fillStyle='#1b1a1e';x.fillRect(0,0,64,64);for(let i=0;i<60;i++){x.fillStyle=i%3?'#252329':'#100f13';x.fillRect(rr()*64,rr()*64,1+rr()*2,3+rr()*7);}x.fillStyle='#34323a';x.fillRect(30,0,1,64);},2,1);
const bar=c=>f.tag(32,16,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle='#1a1418';for(let i=2;i<30;i+=2+(i%3))x.fillRect(i,2,1+(i%2),11);});
// 工裝寬褲、厚底靴
[-1,1].forEach(s=>{cyl(V(s*.2,3.26,0),V(s*.235,2.1,.03),.225,.235,CG);sph(.235,CG,null,[s*.235,2.1,.03]);cyl(V(s*.235,2.1,.03),V(s*.26,1.05,0),.235,.275,CG);ring(V(s*.258,1.12,0),UP,.272,.03,K2);ring(V(s*.24,1.9,.02),UP,.235,.018,K2);
sph(.19,K,null,[s*.26,.86,.14],[.9,.6,1.6]);add(new THREE.BoxGeometry(.36,.2,.64),K,null,[s*.26,.68,.08]);add(new THREE.BoxGeometry(.37,.03,.65),K3,null,[s*.26,.72,.08]);
add(new THREE.BoxGeometry(.06,.36,.3),K2,null,[s*.47,2.25,.02]);add(new THREE.BoxGeometry(.07,.09,.32),K3,null,[s*.475,2.4,.02]);f.tube([V(s*.12,3.0,.24),V(s*.3,2.72,.24),V(s*.4,2.5,.16)],.014,SVd);});
// 身體：短版黑T、粉紅印花
const B=f.tb([[3.0,.42],[3.2,.44],[3.4,.4],[3.65,.355],[3.9,.37],[4.2,.45],[4.7,.5],[4.82,.44],[4.92,.26],[5.0,.13]],[[3.0,.32],[3.2,.33],[3.4,.3],[3.65,.27],[3.9,.29],[4.2,.35],[4.45,.37],[4.7,.32],[4.82,.26],[4.92,.18],[5.0,.12]]);
f.wrap(B,SKN,5.0,3.2,-Math.PI,Math.PI,0,64,26);sph(.015,M('#cf9f8e'),null,B(0,3.55,0),[1,1.5,.5]);f.wrap(B,K,ph=>4.86-.07*Math.max(0,Math.cos(ph)),3.84,-Math.PI,Math.PI,.022,64,16);f.wrap(B,K2,3.92,3.84,-Math.PI,Math.PI,.03,60,2);
f.wrap(B,f.pat(64,64,x=>{x.fillStyle='#18171b';x.fillRect(0,0,64,64);x.strokeStyle='#9a98a0';x.lineWidth=3;x.strokeRect(7,18,50,40);x.fillStyle='#77757e';for(let i=0;i<40;i++)x.fillRect(9+rr()*44,20+rr()*34,2+rr()*5,1+rr()*2);x.fillStyle='#e88aa8';x.beginPath();x.ellipse(32,36,11,14,0,0,7);x.fill();x.fillRect(18,48,28,9);x.fillStyle='#2a1a22';x.fillRect(26,34,4,3);x.fillRect(35,34,4,3);x.fillRect(30,43,6,2);x.fillStyle='#f29ab8';x.font='italic bold 15px serif';x.textAlign='center';x.fillText('nausea',32,14);},1,1),4.62,3.96,-.75,.75,.03,30,12);
// 褲頭、銀扣皮帶、鏈條
f.wrap(B,CG,3.44,3.0,-Math.PI,Math.PI,.03,60,8);f.wrap(B,K,3.42,3.31,-Math.PI,Math.PI,.05,60,3);const BT=(ph,y,d)=>V(...B(ph,y,d||.07));
const bk=new THREE.Group();bk.position.copy(BT(-.12,3.365,.075));bk.rotation.y=-.12;b.add(bk);add(new THREE.BoxGeometry(.2,.17,.02),SV,bk);add(new THREE.BoxGeometry(.13,.1,.025),K,bk);add(new THREE.BoxGeometry(.025,.17,.035),SV,bk,[.02,0,0]);
f.chain([BT(-1.0,3.3),V(-.3,3.12,.44),V(-.05,3.08,.46),BT(.3,3.3)],20,.034,SV);f.chain([BT(-1.2,3.3),V(-.5,2.7,.3),V(-.55,2.1,.27),V(-.52,1.75,.2)],26,.03,SV);f.chain([BT(-1.2,3.3),V(-.56,2.9,.28),V(-.6,2.5,.1),BT(-2.2,3.3)],20,.026,SVd);f.chain([BT(.1,3.3),V(.06,2.9,.36),V(.04,2.55,.33)],14,.026,SVd);
// 粉紅織帶：從皮帶垂到膝蓋，印著字；心形扣環
const ST=new THREE.Group();ST.position.copy(BT(.5,3.32,.08));b.add(ST);const sm=f.tag(16,128,x=>{x.fillStyle='#e88aa8';x.fillRect(0,0,16,128);x.fillStyle='#fff0f4';x.fillRect(0,0,1,128);x.fillRect(15,0,1,128);x.save();x.translate(12,124);x.rotate(-Math.PI/2);x.fillStyle='#231018';x.font='bold 12px monospace';x.fillText('NO SIGNAL / NO MAP',2,0,118);x.restore();});
add(new THREE.BoxGeometry(.13,1.5,.015),sm,ST,[0,-.78,0]);add(new THREE.BoxGeometry(.14,.08,.04),SV,ST,[0,-.04,0]);
const hs=new THREE.Shape();hs.moveTo(0,-.1);hs.bezierCurveTo(-.14,0,-.1,.1,-.045,.09);hs.quadraticCurveTo(-.01,.085,0,.05);hs.quadraticCurveTo(.01,.085,.045,.09);hs.bezierCurveTo(.1,.1,.14,0,0,-.1);add(new THREE.ExtrudeGeometry(hs,{depth:.025,bevelEnabled:false}),SV,ST,[0,-.2,.012],[1.15,1.15,1]);add(new THREE.ShapeGeometry(hs),PK,ST,[0,-.2,.04],[.6,.6,1]);
// 左大腿的像素愛心布章和條碼
f.patch(.25,.29,f.tag(32,38,x=>{x.fillStyle='#b8b6bc';x.fillRect(0,0,32,38);x.fillStyle='#1b1a1e';x.fillRect(1,1,30,36);['.11.11.','1111111','1111111','.11111.','..111..','...1...'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='1'){x.fillStyle=j===1&&i===1?'#ffd0de':'#e88aa8';x.fillRect(5+i*3,5+j*3,3,3);}}));x.fillStyle='#e88aa8';for(let i=4;i<28;i+=3)x.fillRect(i,28,2,6);}),[.37,2.62,.252],V(.45,0,1));f.patch(.22,.12,bar('#c9c7cc'),[.385,2.36,.25],V(.45,0,1));f.patch(.13,.16,f.tag(8,10,x=>{x.fillStyle='#e88aa8';x.fillRect(0,0,8,10);x.fillStyle='#231018';x.fillRect(2,2,4,1);x.fillRect(2,4,3,1);x.fillRect(2,6,4,2);}),[-.36,2.6,.23],V(-.6,0,1));
// 外套：亮面蓬鬆、敞開、高領、羅紋下襬；兩側銀拉鍊
const J=f.tb([[2.98,.56],[3.12,.6],[3.3,.72],[3.8,.75],[4.3,.71],[4.6,.68],[4.8,.6],[4.94,.4],[5.02,.3]],[[2.98,.43],[3.12,.46],[3.3,.56],[3.8,.58],[4.3,.55],[4.6,.5],[4.8,.42],[4.94,.32],[5.02,.27]]),gp=y=>interp([[2.98,.98],[3.4,.86],[4.0,.74],[4.5,.64],[5.02,.56]],y),gq=y=>2*Math.PI-gp(y),pf=(ph,y)=>.028*Math.abs(Math.sin(y*6.5+.6))+.014*Math.sin(ph*7+y*4);
f.wrap(J,GL,5.0,3.14,gp,gq,pf,72,30);f.wrap(J,K,5.0,3.0,gp,gq,-.035,48,14);f.wrap(J,K2,3.18,2.98,gp,gq,.01,60,4);
f.wrap((ph,y,d)=>{const r=.3+(y-4.94)*.32+d;return[r*1.1*Math.sin(ph),y,r*Math.cos(ph)-.02];},GL,5.26,4.92,.75,2*Math.PI-.75,0,48,6);
[-1,1].forEach(s=>{const P=[];for(let k=0;k<=14;k++){const y=3.0+k/14*2;P.push(V(...J(s*gp(y),y,.022)));}P.push(V(s*.26,5.24,.28));f.tube(P,.026,SV,null,50);for(let k=0;k<26;k++){const y=3.04+k*.074;add(new THREE.BoxGeometry(.05,.022,.03),SVd,null,J(s*(gp(y)-.02),y,.03));}
add(new THREE.BoxGeometry(.05,.13,.02),SV,null,J(s*(gp(3.1)-.03),3.06,.06));f.tube([V(...J(s*1.15,3.75,.05)),V(...J(s*1.02,3.42,.05))],.02,SV);add(new THREE.BoxGeometry(.04,.12,.02),SV,null,J(s,3.36,.07));});
f.wrap(J,f.pat(48,48,x=>{x.fillStyle='#1b1a1f';x.fillRect(0,0,48,48);x.fillStyle='#e88aa8';x.font='italic bold 15px serif';x.fillText('RIOT',3,14);x.fillRect(3,18,40,2);x.fillStyle='#c8c6cc';for(let i=0;i<5;i++){x.beginPath();x.arc(8+i*8,25,2,0,7);x.fill();x.fillRect(6+i*8,27,4,6);}x.fillStyle='#e88aa8';x.font='bold 12px serif';x.fillText('A.Z.',12,45);},1,1),4.5,4.08,.78,1.22,(ph,y)=>pf(ph,y)+.012,12,8);
f.wrap(J,f.pat(16,32,x=>{x.fillStyle='#e88aa8';x.fillRect(0,0,16,32);x.fillStyle='#231018';for(let i=2;i<30;i+=4)x.fillRect(2,i,12-(i%5),2);},1,1),4.46,4.16,-1.15,-.92,(ph,y)=>pf(ph,y)+.012,6,6);
// 袖子：一節一節鼓起來；右手垂下，左手插進口袋
const sleeve=(Sh,E,W,q)=>{const P=[Sh,L(Sh,E,.5),E,L(E,W,.5),L(E,W,.9)];sph(.235,GL,q,Sh.toArray(),[1.02,.95,1.08]);for(let i=0;i<4;i++){const a=P[i],c=P[i+1];cyl(a,c,.2,.2,GL,q);sph(.228,GL,q,L(a,c,.5).toArray(),[1,.95,1]);ring(c,c.clone().sub(a),.205,.016,K,q);}const d=W.clone().sub(E).normalize();cyl(L(E,W,.86),W.clone().add(d.clone().multiplyScalar(.1)),.17,.14,K2,q);return d;};
const aR=new THREE.Group();aR.position.set(-.66,4.62,0);b.add(aR);const wR=V(-.2,-1.46,.2),dR=sleeve(V(0,0,0),V(-.3,-.78,0),wR,aR),hR=wR.clone().add(dR.clone().multiplyScalar(.18));sph(.085,SKN,aR,hR.toArray(),[.75,1.15,1]);for(let k=0;k<4;k++){const p=hR.clone().add(V(0,-.05,(k-1.5)*.042));cyl(p,p.clone().add(V(.01,-.14,0)),.024,.02,SKN,aR);sph(.02,PK,aR,[p.x+.01,p.y-.145,p.z]);}ring(hR.clone().add(V(0,-.1,.02)),UP,.03,.008,SV,aR);
sleeve(V(.66,4.62,0),V(1.0,3.86,-.02),V(.56,3.22,.32),b);cyl(V(.56,3.22,.32),V(.44,3.06,.36),.07,.065,SKN);add(new THREE.BoxGeometry(.2,.05,.1),K3,null,[.41,3.03,.33]).rotation.z=-.5;
// 左臂的 CHAOS 布章、粉紅條碼、拉鍊口袋
const n1=V(.85,.12,.62);f.patch(.3,.36,f.tag(64,76,x=>{x.fillStyle='#dcdad8';x.fillRect(0,0,64,76);x.strokeStyle='#1a1a1e';x.lineWidth=2;x.strokeRect(3,3,58,70);x.fillStyle='#141216';x.textAlign='center';x.font='900 17px sans-serif';x.fillText('CHAOS',32,18,54);x.font='bold 11px monospace';x.fillText('ROUTE 9',32,70,52);x.fillRect(16,22,32,37);x.fillStyle='#dcdad8';x.beginPath();x.ellipse(32,41,9,13,0,0,7);x.fill();x.fillStyle='#141216';x.fillRect(26,38,4,3);x.fillRect(34,38,4,3);x.fillRect(29,49,6,2);x.beginPath();x.moveTo(23,30);x.lineTo(41,28);x.lineTo(32,36);x.fill();}),[.985,4.4,.17],n1);
f.patch(.27,.14,bar('#e88aa8'),[1.075,4.1,.165],n1);f.tube([V(.8,4.36,.25),V(.89,4.04,.26)],.014,SV);add(new THREE.BoxGeometry(.035,.1,.02),SV,null,[.9,3.98,.28]);
// 脖子：皮頸圈、兩條細鍊、掀蓋手機吊飾
cyl(V(0,4.8,0),V(0,5.28,-.02),.105,.1,SKN);cyl(V(0,5.02,0),V(0,5.12,-.005),.122,.118,K);for(let k=0;k<7;k++){const a=-1.2+k*.4;sph(.014,SV,null,[Math.sin(a)*.124,5.07,Math.cos(a)*.124]);}ring(V(0,5.0,.13),V(0,0,1),.026,.008,SV);
f.chain([V(-.15,4.98,.08),V(-.08,4.82,.3),V(0,4.76,.35),V(.08,4.82,.3),V(.15,4.98,.08)],14,.014,SV);f.chain([V(-.17,4.97,.06),V(-.13,4.66,.39),V(-.02,4.44,.43),V(.11,4.66,.39),V(.17,4.97,.06)],30,.016,SV);
const PH=new THREE.Group();PH.position.set(-.02,4.43,.44);b.add(PH);add(new THREE.BoxGeometry(.15,.24,.045),SV,PH,[0,-.15,0]);const SC=new THREE.MeshBasicMaterial({color:'#5a7a98'});add(new THREE.PlaneGeometry(.1,.13),K,PH,[0,-.14,.024]);add(new THREE.PlaneGeometry(.085,.11),SC,PH,[0,-.14,.027]);cyl(V(-.075,-.275,0),V(.075,-.275,0),.026,.026,SVd,PH);
const pl=new THREE.Group();pl.position.set(0,-.28,0);pl.rotation.x=-.16;PH.add(pl);add(new THREE.BoxGeometry(.15,.26,.04),SV,pl,[0,-.14,0]);for(let j=0;j<4;j++)for(let i=0;i<3;i++)add(new THREE.BoxGeometry(.032,.026,.012),K3,pl,[(i-1)*.043,-.08-j*.042,.022]);
// 頭：貓眼眼線、豆沙紅嘴唇、滿排耳環（垂著細鏈）
const hg=new THREE.Group();hg.position.set(0,5.48,0);b.add(hg);f.head(hg,{iris:['#2e3440','#6c7a8a','#b8c6d0'],lip:['#c0586a','#7a2a38'],full:1,brow:'#4a3a32',smoke:'rgba(120,70,70,.2)',lid:7,open:.86,blush:'rgba(240,120,130,.36)',draw(x){x.strokeStyle='#171218';x.lineWidth=6;[-1,1].forEach(s=>{x.beginPath();x.moveTo(256+s*164,128);x.lineTo(256+s*194,104);x.stroke();});}});
const ER=[];[-1,1].forEach(s=>{[.08,.03,-.03,-.09].forEach((y,i)=>ring(V(s*.4,-.04+y,-.02+i*.01),V(s,0,0),.026,.008,SV,hg));const e=new THREE.Group();e.position.set(s*.41,-.14,.03);hg.add(e);f.chain([V(0,0,0),V(0,-.2,0)],7,.015,SV,e);add(new THREE.BoxGeometry(.018,.1,.018),SV,e,[0,-.25,0]);ER.push(e);});
// 頭髮：黑底挑染金色，層次長髮披在外套上
f.hair(hg,HR,{back:[[-.5,.52],[-.2,.5],[.05,.47],[.2,.44],[.32,.33]],end:a=>-.44+.03*Math.sin(a*9)+.2*Math.min(1,Math.max(0,(1.35-Math.abs(a-Math.PI))*4)),wave:.012,bang:a=>.1+.07*Math.abs(Math.sin(a*8+.4))+.04*Math.sin(a*21)-.28*Math.max(0,(Math.abs(a)-.72)/.42),nb:130});
add(surf(60,26,(u,v)=>{const a=1.75+u*(2*Math.PI-3.5),y=-.08-v*(1.37+.1*Math.sin(a*8)+.06*Math.sin(a*19)),r=interp([[-1.6,.5],[-1.2,.6],[-.75,.6],[-.3,.53],[-.08,.505]],y)+.018*Math.sin(a*14+y*5);return[r*1.12*Math.sin(a),y,r*Math.cos(a)-.1*Math.min(1,v*2)];}),HR,hg);
[-1,1].forEach(s=>{[[0,0,.062,1],[.055,-.02,.07,0],[.1,-.05,.05,1],[.03,.05,.045,0]].forEach((q,i)=>f.lock(hg,[V(s*(.31+q[0]*.5),.22,.28+q[1]),V(s*(.385+q[0]*.7),-.1,.27+q[1]),V(s*(.35+q[0]),-.45,.34+q[1]),V(s*(.33+q[0]*1.4),-.85,.5+q[1]),V(s*(.38+q[0]*1.8),-1.2-(i%3)*.07,.57+q[1])],q[2],q[3]?HB:HD));f.lock(hg,[V(s*.36,.2,.18),V(s*.46,-.12,.17),V(s*.46,-.5,.3),V(s*.5,-.9,.5),V(s*.56,-1.3,.55)],.13,HD);f.lock(hg,[V(s*.38,.16,.06),V(s*.5,-.2,.06),V(s*.56,-.55,.2),V(s*.66,-.85,.42),V(s*.7,-1.12,.5)],.12,HR);f.lock(hg,[V(s*.4,.1,-.06),V(s*.52,-.25,-.04),V(s*.66,-.6,.02),V(s*.8,-.8,.18),V(s*.86,-1.02,.26)],.11,s>0?HB:HD);});
for(let k=0;k<17;k++){const a=1.9+k/16*2.5;f.lock(hg,[V(Math.sin(a)*.5,-.35,Math.cos(a)*.5-.04),V(Math.sin(a)*.66,-.8,Math.cos(a)*.64-.1),V(Math.sin(a)*.64,-1.2,Math.cos(a)*.64-.1),V(Math.sin(a+.1)*.62,-1.5-(k%3)*.06,Math.cos(a+.1)*.66-.1)],k%3?.06:.045,k%3?HD:HB);}
[[-.24,1],[-.1,0],[.06,1],[.2,0]].forEach((q,i)=>f.lock(hg,[V(q[0]*.6,.38,.28),V(q[0],.2,.43),V(q[0]+.015,.06,.44),V(q[0]+.03,-i%2*.05,.43)],.034,q[1]?HB:HD));
return t=>{b.rotation.z=.015+Math.sin(t*.75)*.018;hg.rotation.z=-.08+Math.sin(t*.5)*.04;hg.rotation.y=Math.sin(t*.4)*.12;hg.rotation.x=-.03+Math.sin(t*.9)*.015;aR.rotation.x=Math.sin(t*.8)*.05;ST.rotation.z=Math.sin(t*1.3)*.035;ST.rotation.x=-.03+Math.sin(t*1.1)*.02;PH.rotation.z=Math.sin(t*1.4)*.06;ER.forEach((e,i)=>{e.rotation.z=Math.sin(t*1.8+i)*.16;});const k=(t%6)<.9?1:.35;SC.color.setRGB(.35*k+.1,.6*k+.1,.85*k+.1);};});}
// 武裝女警：深藍色齊瀏海短髮、綠眼睛、嘴角下的痣；深綠色連帽外套（敞開、青色反光滾邊）、POLICE 防彈背心和三個彈匣袋、白襯衫和深綠領帶、黃黑斜紋臂章、肩上的無線電；胸前斜背衝鋒槍，左手舉著打開的警察證和金色警徽
// 左右以她自己為準（-x 是她的右邊）
function buildPolice(){return piece(g=>{pBase(1.05,'#16323a');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f4d2c0'),SKN=f.SKN;
const K=M('#191b20'),K2=M('#2a2d34'),PT=M('#22242e'),PTd=M('#191a22'),GN=M('#26453f'),GNd=M('#1b312e'),GNl=M('#33584f'),VE=M('#2c4440'),VEd=M('#1d2f2d'),WH=M('#eceff0'),CY=M('#5fe0dc',{e:'#1a6a6a'}),GD=M('#d8ac3c'),BL=M('#2c4a9c'),SV=M('#c8ccd2'),HR=M('#2c3a58'),HRl=M('#3d6a7c'),HRd=M('#1f2942');
// 腿：深色長褲（褲線）、戰術靴
[-1,1].forEach(s=>{cyl(V(s*.21,3.26,0),V(s*.22,2.0,.03),.215,.175,PT);sph(.175,PT,null,[s*.22,2.0,.03]);cyl(V(s*.22,2.0,.03),V(s*.235,1.1,0),.175,.165,PT);add(new THREE.BoxGeometry(.02,1.9,.02),PTd,null,[s*.22,2.1,.2]);
cyl(V(s*.235,1.25,0),V(s*.24,.86,.01),.18,.16,K);ring(V(s*.235,1.23,0),UP,.178,.02,K2);for(let k=0;k<3;k++)add(new THREE.BoxGeometry(.14,.02,.02),K2,null,[s*.238,1.14-k*.08,.17]);sph(.175,K,null,[s*.24,.84,.13],[.92,.6,1.65]);add(new THREE.BoxGeometry(.32,.12,.6),PTd,null,[s*.24,.69,.1]);});
const B=f.tb([[3.0,.42],[3.2,.44],[3.5,.4],[3.8,.42],[4.2,.48],[4.6,.53],[4.8,.48],[4.92,.28],[5.0,.14]],[[3.0,.32],[3.2,.33],[3.5,.3],[3.8,.32],[4.2,.36],[4.6,.35],[4.8,.28],[4.92,.19],[5.0,.13]]);
f.wrap(B,WH,5.0,3.2,-Math.PI,Math.PI,0,60,24);f.wrap(B,PT,3.42,3.0,-Math.PI,Math.PI,.025,60,6);f.wrap(B,K,3.4,3.29,-Math.PI,Math.PI,.05,60,3);add(new THREE.BoxGeometry(.15,.12,.03),SV,null,[0,3.345,.385]);add(new THREE.BoxGeometry(.09,.06,.035),K,null,[0,3.345,.388]);
// 防彈背心：厚厚的前後片、肩帶、POLICE 名條、三個彈匣袋
const VT=ph=>.1+.02*Math.cos(ph*2);f.wrap(B,VE,4.72,3.56,-1.25,1.25,VT,40,16);f.wrap(B,VE,4.72,3.56,Math.PI-1.25,Math.PI+1.25,VT,30,12);[-1,1].forEach(s=>{f.wrap(B,VEd,4.2,3.64,s*1.2,s*1.95,.09,14,6);f.tube([V(s*.27,4.66,.44),V(s*.29,4.9,.22),V(s*.3,4.94,-.05),V(s*.28,4.7,-.4)],.07,VE);});
[4.72,3.56].forEach(y=>{const P=[];for(let i=0;i<=16;i++){const a=-1.25+i/16*2.5;P.push(V(...B(a,y,VT(a)+.005)));}f.tube(P,.026,VEd);});[4.3,3.62].forEach(y=>f.wrap(B,VEd,y+.02,y-.02,-1.2,1.2,ph=>VT(ph)+.012,24,2));
f.wrap(B,f.pat(128,32,x=>{x.fillStyle='#14201f';x.fillRect(0,0,128,32);x.strokeStyle='#4a6460';x.lineWidth=2;x.strokeRect(1,1,126,30);x.fillStyle='#eef2f2';x.font='900 26px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('POLICE',64,17,116);},1,1,{e:'#20282a'}),4.66,4.42,-.62,.62,ph=>VT(ph)+.03,24,4);
[-.34,0,.34].forEach(a=>{const q=new THREE.Group();q.position.set(...B(a,3.98,VT(a)+.07));q.rotation.y=a*.9;b.add(q);add(new THREE.BoxGeometry(.18,.56,.11),VE,q);add(new THREE.BoxGeometry(.13,.1,.08),K,q,[0,.3,0]);add(new THREE.BoxGeometry(.19,.1,.12),VEd,q,[0,.17,.005]);add(new THREE.BoxGeometry(.12,.05,.12),M('#8f9a4a'),q,[0,.1,.008]);add(new THREE.BoxGeometry(.19,.03,.12),VEd,q,[0,-.1,.005]);});
// 白襯衫領子、深綠領帶
[-1,1].forEach(s=>{const c=add(new THREE.BoxGeometry(.2,.13,.03),WH,null,[s*.1,4.96,.2]);c.rotation.set(-.35,s*.35,s*-.45);});f.wrap((ph,y)=>[.15*Math.sin(ph),y,.14*Math.cos(ph)],WH,5.1,4.9,.35,2*Math.PI-.35,0,24,3);add(new THREE.BoxGeometry(.09,.09,.06),GNd,null,[0,4.92,.225]);add(new THREE.BoxGeometry(.11,.22,.03),GNd,null,[0,4.8,.32]).rotation.x=-.55;
cyl(V(0,4.85,0),V(0,5.3,-.02),.11,.105,SKN);
// 深綠色連帽外套：敞開到大腿，下襬和袖子有青色反光滾邊；帽子堆在脖子後面
const J=f.tb([[2.72,.68],[3.0,.7],[3.5,.7],[4.0,.69],[4.5,.69],[4.74,.64],[4.9,.46],[5.0,.32]],[[2.72,.52],[3.0,.54],[3.5,.54],[4.0,.55],[4.5,.53],[4.74,.46],[4.9,.36],[5.0,.29]]),gp=y=>interp([[2.72,.95],[3.5,.98],[4.2,.95],[4.6,.82],[5.0,.6]],y),gq=y=>2*Math.PI-gp(y),pf=(ph,y)=>.022*Math.sin(ph*6+y*3)+.014*Math.sin(y*11+ph*3);
f.wrap(J,GN,5.0,2.72,gp,gq,pf,72,28);f.wrap(J,GNd,4.98,2.74,gp,gq,(ph,y)=>pf(ph,y)-.03,48,14);f.wrap(J,GNd,2.86,2.7,gp,gq,(ph,y)=>pf(ph,y)+.012,60,3);f.wrap(J,CY,2.9,2.865,gp,gq,(ph,y)=>pf(ph,y)+.014,60,2);
[-1,1].forEach(s=>{const P=[];for(let k=0;k<=16;k++){const y=2.74+k/16*2.24,a=s*gp(y);P.push(V(...J(a,y,pf(a,y))));}f.tube(P,.03,GNl,null,50);f.wrap(J,GNd,3.5,3.44,s*1.2,s*1.65,(ph,y)=>pf(ph,y)+.02,10,2);});
add(surf(54,14,(u,v)=>{const a=.75+u*(2*Math.PI-1.5),bk=.5-.5*Math.cos(a),q=v*Math.PI*1.2,R0=.36+.02*bk,tk=.1+.1*bk;return[(R0+tk*Math.sin(q))*1.15*Math.sin(a),4.94+.1*bk+tk*1.1*Math.cos(q),(R0+tk*Math.sin(q)*1.2)*Math.cos(a)-.03];}),GNl);
// 右肩的無線電和捲線
const rd=new THREE.Group();rd.position.set(-.4,4.72,.46);rd.rotation.set(-.2,-.4,.12);b.add(rd);add(new THREE.BoxGeometry(.17,.26,.1),K,rd);add(new THREE.BoxGeometry(.11,.1,.02),K2,rd,[0,-.03,.055]);sph(.018,M('#ff5040',{e:'#a01a10'}),rd,[.05,.09,.055]);cyl(V(-.05,.13,0),V(-.05,.36,0),.02,.014,K,rd);const cw=[];for(let i=0;i<=40;i++)cw.push(V(-.46-.0025*i+Math.cos(i*1.3)*.025,4.58-.0137*i,.5+Math.sin(i*1.3)*.025-.0015*i));f.tube(cw,.011,K,null,90);
// 手臂：右手垂下（黃黑斜紋臂章），左手舉起警察證；黑色戰術手套
const HZ=f.pat(32,16,x=>{x.fillStyle='#e2c83c';x.fillRect(0,0,32,16);x.fillStyle='#1c2236';for(let i=-1;i<5;i++){x.beginPath();x.moveTo(i*8,13);x.lineTo(i*8+4,13);x.lineTo(i*8+9,3);x.lineTo(i*8+5,3);x.fill();}x.fillStyle='#e2c83c';x.fillRect(0,0,32,3);x.fillRect(0,13,32,3);},4,1);
const sleeve=(Sh,E,W,q)=>{sph(.215,GN,q,Sh.toArray(),[1,.95,1.1]);cyl(Sh,E,.2,.19,GN,q);sph(.192,GN,q,E.toArray());cyl(E,W,.19,.175,GN,q);const d=W.clone().sub(E).normalize();[.3,.55].forEach(k=>ring(L(E,W,k),d,.185,.018,GNd,q));ring(L(E,W,.8),d,.18,.014,CY,q);cyl(L(E,W,.86),W,.185,.18,GNd,q);cyl(W,W.clone().add(d.clone().multiplyScalar(.12)),.1,.085,K,q);return d;};
const O=V(0,0,0),aR=new THREE.Group();aR.position.set(-.66,4.6,0);b.add(aR);const E1=V(-.27,-.84,-.02),W1=V(-.21,-1.5,.16),d1=sleeve(O,E1,W1,aR),a1=L(O,E1,.36),c1=L(O,E1,.78),bm=add(new THREE.CylinderGeometry(.232,.232,a1.distanceTo(c1),Math.round(24*Q)+8,1,true),HZ,aR,L(a1,c1,.5).toArray());bm.quaternion.setFromUnitVectors(UP,a1.clone().sub(c1).normalize());
const h1=W1.clone().add(d1.clone().multiplyScalar(.2));sph(.1,K,aR,h1.toArray(),[.75,1.15,1]);for(let k=0;k<4;k++){const p=h1.clone().add(V(0,-.06,(k-1.5)*.048));cyl(p,p.clone().add(V(.02,-.15,.01)),.029,.024,K,aR);}cyl(h1.clone().add(V(.03,0,.08)),h1.clone().add(V(.05,-.1,.13)),.028,.024,K,aR);
const aL=new THREE.Group();aL.position.set(.66,4.6,0);b.add(aL);const W2=V(.08,-.2,.74),d2=sleeve(O,V(.36,-.7,.2),W2,aL),h2=W2.clone().add(d2.clone().multiplyScalar(.18));sph(.105,K,aL,h2.toArray(),[1,.9,.9]);
// 警察證：打開的黑皮夾，上半是證件、下半是金色警徽；四根手指從上緣扣住
const ID=new THREE.Group();ID.position.copy(h2).add(V(-.06,.04,.07));ID.rotation.set(-.06,.12,-.03);aL.add(ID);for(let k=0;k<4;k++)cyl(V((k-1.5)*.065,.07,-.02),V((k-1.5)*.065,-.07,.045),.032,.028,K,ID);
[-.23,-.75].forEach(y=>add(new THREE.BoxGeometry(.5,.5,.035),K,ID,[0,y,0]));add(new THREE.BoxGeometry(.5,.03,.03),K2,ID,[0,-.49,-.005]);
add(new THREE.PlaneGeometry(.42,.42),f.tag(64,64,x=>{x.fillStyle='#f2f5f6';x.fillRect(0,0,64,64);x.fillStyle='#2c4a9c';x.fillRect(0,0,64,17);x.fillStyle='#fff';x.font='900 14px sans-serif';x.textAlign='center';x.fillText('POLICE',32,14,58);x.fillStyle='#b8c4c8';x.fillRect(19,20,26,24);x.fillStyle='#2c3a58';x.fillRect(25,22,14,15);x.fillStyle='#f4d2c0';x.fillRect(28,27,8,9);x.fillStyle='#e8eaec';x.fillRect(24,38,16,6);x.fillStyle='#2c4a9c';x.beginPath();x.moveTo(6,48);x.lineTo(16,48);x.lineTo(16,55);x.lineTo(11,60);x.lineTo(6,55);x.fill();x.fillStyle='#6a7278';x.fillRect(22,48,14,2);x.fillRect(22,53,34,2);x.fillRect(22,58,28,2);},{e:'#3a3a3a'}),ID,[0,-.24,.02]);
const sh=new THREE.Shape();sh.moveTo(0,.19);sh.lineTo(.06,.165);sh.lineTo(.13,.19);sh.lineTo(.17,.12);sh.quadraticCurveTo(.15,.06,.165,0);sh.quadraticCurveTo(.16,-.12,0,-.2);sh.quadraticCurveTo(-.16,-.12,-.165,0);sh.quadraticCurveTo(-.15,.06,-.17,.12);sh.lineTo(-.13,.19);sh.lineTo(-.06,.165);sh.closePath();
const bd=new THREE.Group();bd.position.set(0,-.75,.02);ID.add(bd);add(new THREE.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:false}),GD,bd);add(new THREE.ShapeGeometry(sh),BL,bd,[0,0,.022],[.84,.84,1]);
const st=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*6.283,r=i%2?.055:.135;st[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r);}st.closePath();const STAR=M('#f0d070',{e:'#4a3408'});add(new THREE.ExtrudeGeometry(st,{depth:.015,bevelEnabled:false}),STAR,bd,[0,-.005,.024]);add(new THREE.CylinderGeometry(.04,.04,.02,12),BL,bd,[0,-.005,.045]).rotation.x=Math.PI/2;sph(.02,STAR,bd,[0,-.005,.056],[1,1,.5]);
// 衝鋒槍：斜背在胸前、槍口朝下（折疊槍托、紅點瞄準鏡、彎彈匣、前握把、戰術燈、粗槍口）
const SG=new THREE.Group();SG.position.set(-.3,3.56,.76);SG.rotation.set(0,-.12,-.98);SG.scale.setScalar(1.12);b.add(SG);const G1=M('#2b2f36'),G2=M('#3d434c'),G3=M('#181a1f'),MG=M('#4a4436');
add(new THREE.BoxGeometry(.56,.17,.11),G1,SG);add(new THREE.BoxGeometry(.58,.05,.085),G2,SG,[0,.1,0]);add(new THREE.BoxGeometry(.36,.14,.1),G2,SG,[.44,.015,0]);for(let k=0;k<4;k++)add(new THREE.BoxGeometry(.045,.05,.105),G3,SG,[.32+k*.08,.02,0]);for(let k=0;k<9;k++)add(new THREE.BoxGeometry(.03,.022,.07),G3,SG,[-.2+k*.095,.135,0]);
cyl(V(.6,.015,0),V(.86,.015,0),.062,.062,G3,SG);ring(V(.7,.015,0),V(1,0,0),.063,.01,G2,SG);cyl(V(.42,-.1,0),V(.62,-.1,0),.038,.045,G3,SG);add(new THREE.CircleGeometry(.034,10),BM('#e8fbff'),SG,[.622,-.1,0]).rotation.y=Math.PI/2;
add(new THREE.BoxGeometry(.06,.2,.07),G3,SG,[.36,-.17,0]).rotation.z=.25;add(new THREE.BoxGeometry(.08,.24,.08),G3,SG,[-.2,-.18,0]).rotation.z=-.35;ring(V(-.09,-.11,0),V(0,0,1),.05,.012,G3,SG);
[[.09,-.15,.1],[.105,-.27,.2],[.135,-.39,.32]].forEach(q=>{add(new THREE.BoxGeometry(.125,.14,.075),MG,SG,[q[0],q[1],0]).rotation.z=q[2];});add(new THREE.BoxGeometry(.14,.03,.085),G3,SG,[.155,-.46,0]).rotation.z=.34;add(new THREE.BoxGeometry(.11,.05,.015),G2,SG,[.06,.03,.06]);
add(new THREE.BoxGeometry(.15,.06,.08),G3,SG,[-.02,.165,0]);add(new THREE.BoxGeometry(.13,.12,.1),G1,SG,[-.02,.24,0]);const RDL=BM('#ff4a30');[[1,.047],[-1,-.087]].forEach(q=>{add(new THREE.CircleGeometry(.042,12),RDL,SG,[q[1],.24,0]).rotation.y=q[0]*Math.PI/2;});add(new THREE.PlaneGeometry(.07,.045),RDL,SG,[-.02,.24,.052]);
add(new THREE.BoxGeometry(.1,.14,.09),G3,SG,[-.32,0,0]);[.055,-.05].forEach(y=>cyl(V(-.34,y,0),V(-.66,y*1.5,0),.018,.018,G2,SG));add(new THREE.BoxGeometry(.05,.24,.08),G3,SG,[-.68,0,0]);
f.tube([V(-.62,4.02,.72),V(-.46,4.5,.62),V(-.3,4.86,.4),V(-.2,5.02,.12)],.024,K);f.tube([V(.12,3.05,.72),V(.42,3.4,.62),V(.6,3.9,.5),V(.5,4.5,.46),V(.3,4.95,.2)],.024,K);
// 頭：綠眼睛、淡淡的微笑、嘴角下的痣
const hg=new THREE.Group();hg.position.set(0,5.5,0);b.add(hg);f.head(hg,{iris:['#1e4a3a','#3c9a6a','#a8e6b8'],lip:['#c87868','#8a4238'],brow:'#1f2942',lid:6,open:.8,mouth:9,blush:'rgba(240,110,100,.46)',draw(x){x.fillStyle='#2a1a1e';x.beginPath();x.arc(326,306,6,0,7);x.fill();}});
// 頭髮：一刀剪齊的瀏海、微微外翹的短髮，左側帶一點青色的反光
const tone=f.pat(64,8,x=>{x.fillStyle='#2c3a58';x.fillRect(0,0,64,8);x.fillStyle='#3d6a7c';x.fillRect(2,0,7,8);x.fillRect(12,0,2,8);x.fillStyle='#1f2942';[20,28,37,45,52,59].forEach(i=>x.fillRect(i,0,2,8));},1,1);
f.hair(hg,HR,{back:[[-.5,.56],[-.36,.53],[-.1,.49],[.08,.47],[.2,.44],[.32,.33]],end:a=>-.36-.06*Math.abs(Math.cos(a/2))+.035*Math.sin(a*8),bang:a=>.12+(Math.abs(Math.sin(a*6+.6))>.97?.08:0)-.5*Math.max(0,(Math.abs(a)-.86)/.28),nb:120});
add(surf(90,18,(u,v)=>{const a=1.0+u*2*(Math.PI-1.0),y=.2+(-.53-.05*Math.abs(Math.cos(a/2)))*v,r=interp([[-.5,.57],[-.36,.54],[-.1,.5],[.08,.48],[.2,.447]],y);return[r*Math.sin(a),y,r*Math.cos(a)-.01];}),tone,hg);
[-1,1].forEach(s=>{f.lock(hg,[V(s*.34,.2,.24),V(s*.43,-.05,.24),V(s*.44,-.25,.25),V(s*.5,-.5,.27)],.1,s>0?HRl:HR);f.lock(hg,[V(s*.38,.18,.1),V(s*.49,-.1,.1),V(s*.51,-.3,.1),V(s*.62,-.47,.12)],.1,s>0?HR:HRd);});for(let k=0;k<9;k++){const a=1.7+k/8*2.88;f.lock(hg,[V(Math.sin(a)*.46,-.05,Math.cos(a)*.46),V(Math.sin(a)*.53,-.28,Math.cos(a)*.53),V(Math.sin(a+.08)*.63,-.48-(k%2)*.05,Math.cos(a+.08)*.63)],.08,k%3?HR:HRd);}
add(surf(60,3,(u,v)=>{const a=-.9+u*1.8,e=.78-v*.09,r=.452;return[r*Math.sin(a)*Math.cos(e),.02+r*Math.sin(e),r*Math.cos(a)*Math.cos(e)];}),HRl,hg);
return t=>{b.rotation.z=Math.sin(t*.7)*.012;b.position.y=Math.max(0,Math.sin(t*1.4))*.01;hg.rotation.z=.03+Math.sin(t*.5)*.03;hg.rotation.y=Math.sin(t*.38)*.2;hg.rotation.x=.02+Math.sin(t*.8)*.015;aL.rotation.x=Math.sin(t*.9)*.025;aR.rotation.x=Math.sin(t*.8)*.04;SG.rotation.z=-.98+Math.sin(t*1.1)*.015;const k=t%5<.5;STAR.emissive.setRGB(k?.6:.25,k?.5:.18,k?.2:.04);RDL.color.setRGB(1,.25+.1*Math.sin(t*3),.18);};});}
// 綾瀨千早（傳奇夥伴）：青綠蓬鬆短鮑伯頭（瀏海斜蓋半邊眼睛、左側兩支黑髮夾）、紅眼睛和淚痣、銀耳環加青綠圓墜；黑頸環、長繩掛著青綠古典鑰匙；灰藍長版襯衫外套（黑翻領、黑袖口、水墨植物印花、背後開衩和水滴）、米白上衣、炭黑高腰長百褶裙加白絲帶、腰包、方形側背包、灰藍褲襪、黑色厚底綁帶短靴
// 左右以她自己為準（-x 是她的右邊）；對照設計圖的正面、側面、背面圖
function buildChihaya(){return piece(g=>{pBase(1,'#24464a');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f7e2d8'),SKN=f.SKN;let _s=37;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const K=M('#2c2d31'),K2=M('#3a3b3f'),K3=M('#54565c'),SV=M('#dce2e6'),TL=M('#4e9497',{e:'#0c3436'}),WH=M('#f4f1ea'),CD=M('#5a4436');
const HR=f.pat(64,16,(x,w,h)=>{x.fillStyle='#588f94';x.fillRect(0,0,w,h);for(let i=0;i<24;i++){x.fillStyle=['#4b8286','#689da1','#447a7e','#5f969a'][i%4];x.fillRect(Math.floor(rr()*w),0,1+Math.floor(rr()*2),h);}},2,1),HR1=M('#588f94'),HR2=M('#4b8286');
// 水墨植物：葉片、花叢、蒲公英
const leaf=(x,X,Y,l,a,c)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.5,-l*.28,l,0);x.quadraticCurveTo(l*.5,l*.28,0,0);x.fill();x.restore();};
const puff=(x,X,Y,r,c)=>{x.strokeStyle=c;x.lineWidth=1;for(let k=0;k<12;k++){const a=k/12*6.283;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);x.stroke();}};
const stem=(x,X,Y,h,c)=>{x.strokeStyle=c;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+4,Y-h*.5,X-2,Y-h);x.stroke();for(let k=1;k<5;k++)leaf(x,X+2,Y-h*k/5,9,k%2?-.6:-2.5,c);};
const COAT=f.pat(256,128,(x,w,h)=>{x.fillStyle='#a3b4ba';x.fillRect(0,0,w,h);const gr=x.createLinearGradient(0,h*.5,0,h);gr.addColorStop(0,'rgba(94,122,140,0)');gr.addColorStop(1,'rgba(94,122,140,.6)');x.fillStyle=gr;x.fillRect(0,0,w,h);
for(let i=0;i<10;i++)leaf(x,rr()*w,20+rr()*50,6+rr()*6,rr()*6.28,'rgba(104,132,150,.75)');
for(let i=0;i<17;i++)stem(x,8+i*15+rr()*6,h,20+rr()*34,['#56728a','#6f8ba0','#48647a'][i%3]);
for(let i=0;i<26;i++)leaf(x,rr()*w,h-4-rr()*22,10+rr()*10,-.4-rr()*2.3,['#4f6b82','#7d97a8','#5f7b90'][i%3]);
for(let i=0;i<9;i++)puff(x,14+i*28+rr()*8,h-34-rr()*26,6+rr()*4,'#e6eef0');
// 背後中央的水滴
[[128,50,5],[112,30,3],[143,36,3],[137,68,3]].forEach(q=>{x.fillStyle='#56728a';x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();x.beginPath();x.moveTo(q[0]-q[2],q[1]-1);x.lineTo(q[0],q[1]-q[2]*2.6);x.lineTo(q[0]+q[2],q[1]-1);x.fill();});
x.fillStyle='rgba(90,110,122,.6)';x.fillRect(52,17,152,1);},1,1),CI=M('#7f929a');
const SLV=f.pat(64,64,(x,w,h)=>{x.fillStyle='#a3b4ba';x.fillRect(0,0,w,h);for(let i=0;i<7;i++)leaf(x,rr()*w,34+rr()*28,10+rr()*6,-.5-rr()*2,['#6f8ba0','#8aa1ae'][i%2]);puff(x,18,40,8,'#e6eef0');puff(x,48,48,7,'#e6eef0');},1,1);
const SKT=f.pat(256,128,(x,w,h)=>{x.fillStyle='#484a50';x.fillRect(0,0,w,h);for(let X=0;X<w;X+=8){x.fillStyle='#36373c';x.fillRect(X,0,2,h);x.fillStyle='#585a61';x.fillRect(X+4,0,1,h);}
x.strokeStyle='rgba(160,172,188,.5)';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.moveTo(140+i*5,h-34);x.lineTo(140+i*5,h);x.stroke();x.beginPath();x.moveTo(134,h-30+i*6);x.lineTo(172,h-30+i*6);x.stroke();}
[[104,30],[114,20],[96,18],[30,26],[200,28],[226,22]].forEach(q=>stem(x,q[0],h,q[1],'rgba(140,156,178,.8)'));},1,1);
const TOP=f.pat(64,64,(x,w,h)=>{x.fillStyle='#eeeae2';x.fillRect(0,0,w,h);for(let k=0;k<7;k++)leaf(x,39,24,11,k/7*6.28,k%2?'#8b9cae':'#6c8094');leaf(x,36,32,14,2,'#8b9cae');leaf(x,30,44,8,2.3,'#a5b3c0');x.fillStyle='#d8dde0';x.fillRect(38,23,2,2);},1,1);
// 腿：灰藍褲襪；黑色厚底綁帶短靴、白鞋帶
const TG=M('#7f9aa8');[-1,1].forEach(s=>{cyl(V(s*.17,2.2,0),V(s*.165,1.05,.02),.12,.092,TG);
cyl(V(s*.17,1.2,.01),V(s*.175,.86,.02),.132,.138,K);ring(V(s*.17,1.2,.01),UP,.13,.025,K2);sph(.16,K,null,[s*.18,.84,.16],[.86,.66,1.55]);
add(new THREE.BoxGeometry(.29,.16,.58),K,null,[s*.18,.66,.1]);add(new THREE.BoxGeometry(.3,.03,.59),K3,null,[s*.18,.73,.1]);
for(let k=0;k<4;k++){const y=1.14-k*.07,z=.17+k*.05;add(new THREE.BoxGeometry(.17,.022,.025),WH,null,[s*.175,y,z]).rotation.z=k%2?.28:-.28;}bow(V(s*.175,1.17,.19),V(0,.1,1),.6,WH);});
// 炭黑高腰長百褶裙
const sX=[[1.36,.54],[2.0,.47],[2.7,.41],[3.3,.36],[3.74,.29]],sZ=[[1.36,.46],[2.0,.4],[2.7,.34],[3.3,.29],[3.74,.23]],pl=(ph,y)=>.032*Math.sin(ph*22)*Math.min(1,(3.74-y)/.8);
const SB=f.tb(sX,sZ);f.wrap(SB,SKT,3.74,1.36,-Math.PI,Math.PI,pl,200,16);f.wrap(SB,M('#222326'),3.7,1.4,-Math.PI,Math.PI,-.05,40,8);
// 米白上衣（胸前青灰植物印花），紮進裙頭
const B=f.tb([[3.55,.29],[3.75,.295],[4.0,.32],[4.3,.36],[4.7,.41],[4.82,.37],[4.92,.24],[5.0,.13]],[[3.55,.23],[3.75,.24],[4.0,.265],[4.3,.31],[4.5,.31],[4.7,.27],[4.82,.23],[4.92,.17],[5.0,.12]]);
f.wrap(B,SKN,5.0,4.5,-Math.PI,Math.PI,0,64,12);f.wrap(B,WH,ph=>4.9-.1*Math.max(0,Math.cos(ph)),3.62,-Math.PI,Math.PI,.02,64,18);f.wrap(B,TOP,ph=>4.79+.1*(1-Math.cos(ph)),3.7,-.95,.95,.028,30,16);
f.wrap(B,K,3.8,3.66,-Math.PI,Math.PI,.04,60,3);const BW=(ph,y,d)=>V(...B(ph,y,d));
bow(BW(-.22,3.73,.07),V(-.22,0,1),1.1,WH);[-.3,-.16].forEach((p,i)=>f.tube([BW(p,3.72,.07),V(-.1-i*-.04,3.5,.345),V(-.13+i*.07,3.22-i*.06,.375)],.02,WH));
const pp=BW(.34,3.64,.1);add(new THREE.BoxGeometry(.24,.26,.12),K,null,pp.toArray()).rotation.y=.34;add(new THREE.BoxGeometry(.25,.11,.13),K2,null,[pp.x,pp.y+.08,pp.z+.004]).rotation.y=.34;sph(.02,SV,null,[pp.x+.02,pp.y+.04,pp.z+.075]);
// 寬鬆長版襯衫外套：敞開，下襬寬到膝下；背後中央開衩
const J=f.tb([[2.0,.69],[2.6,.6],[3.2,.53],[3.7,.49],[4.3,.5],[4.66,.51],[4.84,.45],[4.95,.31],[5.02,.2]],[[2.0,.56],[2.6,.48],[3.2,.41],[3.7,.37],[4.3,.37],[4.66,.35],[4.84,.3],[4.95,.23],[5.02,.17]]);
const gp=y=>interp([[2.0,.5],[2.8,.54],[3.6,.6],[4.3,.52],[4.7,.42],[5.02,.5]],y),gq=y=>2*Math.PI-gp(y),cf=(ph,y)=>y<3.6?.03*Math.sin(ph*7+1)*Math.min(1,(3.6-y)/1.2):0;
f.wrap(J,COAT,5.0,2.0,gp,gq,cf,110,32);f.wrap(J,CI,4.98,2.02,gp,gq,(ph,y)=>cf(ph,y)-.03,60,20);
[-1,1].forEach(s=>{const P=[];for(let k=0;k<=14;k++){const y=2.0+k/14*2.8;P.push(V(...J(s*gp(y),y,.008+cf(s*gp(y),y))));}f.tube(P,.018,M('#8799a1'),null,44);for(let k=0;k<6;k++){const y=2.5+k*.36;sph(.022,K3,null,J(s*(gp(y)+.07),y,.02+cf(s*gp(y),y)));}});
add(surf(6,12,(u,v)=>{const y=2.72-v*.74,w=.012+.1*v;return J(Math.PI+(u-.5)*2*w,y,.016+cf(Math.PI,y));}),M('#26272b'));
// 黑色翻領
add(surf(44,6,(u,v)=>{const ph=.42+u*(2*Math.PI-.84),r=.16+.16*v;return[r*1.15*Math.sin(ph),5.12-.2*v*v-.02*v,r*.95*Math.cos(ph)-.02];}),K2);
[-1,1].forEach(s=>add(surf(10,14,(u,v)=>{const y=5.03-v*.5,g0=gp(y),lw=.62*(v<.62?.45+.9*v:1.01*(1-v)/.38);return J(s*(g0-.07+u*lw),y,.05+.02*u);}),K2));
// 袖子：落肩、寬鬆，黑色扣式袖口；兩手自然垂下
[-1,1].forEach(s=>{const Sh=V(s*.45,4.64,0),E=V(s*.63,3.88,s<0?.0:-.04),W=V(s*(s<0?.69:.75),3.24,s<0?.16:.08);sph(.155,SLV,null,Sh.toArray(),[1,1,1.1]);cyl(Sh,E,.15,.145,SLV);sph(.145,SLV,null,E.toArray());cyl(E,W,.145,.165,SLV);sph(.16,SLV,null,W.toArray(),[1,.55,1]);
const d=W.clone().sub(E).normalize(),c0=W.clone().add(d.clone().multiplyScalar(.04)),c1=W.clone().add(d.clone().multiplyScalar(.26));cyl(c0,c1,.122,.112,K2);ring(c1,d,.112,.012,K);sph(.02,SV,null,[c1.x+s*.04,c1.y+.1,c1.z+.11]);
const h=c1.clone().add(d.clone().multiplyScalar(.09));cyl(c1,h,.07,.065,SKN);const hm=sph(.08,SKN,null,h.clone().add(d.clone().multiplyScalar(.04)).toArray(),[.62,1.25,1]);hm.quaternion.setFromUnitVectors(UP,d);
for(let k=0;k<4;k++){const p=h.clone().add(V(0,-.07,(k-1.5)*.038));cyl(p,p.clone().add(V(-s*.015,-.14+Math.abs(k-1.5)*.012,.01)),.02,.016,SKN);}cyl(h.clone().add(V(-s*.02,-.02,.06)),h.clone().add(V(-s*.04,-.12,.09)),.022,.017,SKN);});
// 左肩的背帶與黑色方形小包（垂在左前側）
const bp=V(...J(.92,3.0,.15)),bg=new THREE.Group();bg.position.copy(bp);bg.rotation.y=.8;bg.scale.setScalar(.85);b.add(bg);add(new THREE.BoxGeometry(.4,.5,.15),K,bg);add(new THREE.BoxGeometry(.42,.24,.17),K2,bg,[0,.14,.004]);[-1,1].forEach(s=>add(new THREE.BoxGeometry(.035,.34,.18),K3,bg,[s*.11,.06,.006]));[-1,1].forEach(s=>add(new THREE.BoxGeometry(.05,.04,.02),SV,bg,[s*.11,0,.1]));
const sp=(ph,y)=>V(...J(ph,y,.04));f.tube([bp.clone().add(V(-.1,.24,.04)),sp(.8,3.7),sp(.78,4.3),sp(.95,4.7),V(.33,5.0,-.02),sp(Math.PI-.85,4.7),sp(Math.PI-.95,4.0),sp(1.75,3.4),bp.clone().add(V(.14,.24,-.1))],.028,K,null,60);add(new THREE.BoxGeometry(.09,.08,.03),SV,null,sp(.78,4.2).toArray()).rotation.y=.8;
// 頸部：黑頸環、短銀鍊、長繩掛著放大一點的青綠鑰匙（會輕輕晃、微微發光）
cyl(V(0,4.8,0),V(0,5.4,-.02),.1,.095,SKN);cyl(V(0,5.06,0),V(0,5.13,-.005),.112,.11,K);f.chain([V(-.15,4.97,.07),V(0,4.84,.22),V(.15,4.97,.07)],14,.012,SV);sph(.02,SV,null,[0,4.83,.235]);
f.tube([V(-.17,4.97,.04),V(-.13,4.74,.31),V(0,4.5,.39),V(.13,4.74,.31),V(.17,4.97,.04)],.012,CD,null,36);
const KY=new THREE.Group();KY.position.set(0,4.5,.4);KY.scale.setScalar(1.25);b.add(KY);const KM=M('#4e9497',{e:'#0c3436'}),KH=M('#86c4c4',{e:'#123436'});ring(V(0,-.02,.0),V(1,0,0),.022,.007,M('#c9a54a'),KY);ring(V(0,-.12,0),V(0,0,1),.07,.024,KM,KY);ring(V(0,-.12,.012),V(0,0,1),.07,.009,KH,KY);sph(.026,KM,KY,[0,-.2,0],[1.3,.7,1]);add(new THREE.BoxGeometry(.034,.26,.034),KM,KY,[0,-.32,0]);add(new THREE.BoxGeometry(.01,.24,.04),KH,KY,[-.008,-.32,0]);[[-.38,.08],[-.43,.1]].forEach(q=>add(new THREE.BoxGeometry(q[1],.03,.032),KM,KY,[.045,q[0],0]));
// 頭：紅眼睛、左眼下淚痣、淡淡的微笑；銀色耳骨環與耳骨夾、青綠圓墜
const hg=new THREE.Group();hg.position.set(0,5.58,0);hg.scale.set(.92,1.08,.96);b.add(hg);f.head(hg,{iris:['#7a1e2c','#c8484e','#f59a94'],lip:['#d88a88','#a85a5c'],mouth:6,brow:'#3f7a7d',lid:6,open:1.12,blush:'rgba(250,130,130,.4)',draw(x){x.fillStyle='#3a1c20';x.beginPath();x.arc(388,192,6,0,7);x.fill();}});
const ER=[];[-1,1].forEach(s=>{[.1,.05,-.01].forEach((y,i)=>ring(V(s*.4,-.04+y,-.03+i*.015),V(s,0,0),.028,.009,SV,hg));const e=new THREE.Group();e.position.set(s*.37,-.2,.2);hg.add(e);cyl(V(0,0,0),V(0,-.12,0),.009,.009,SV,e);sph(.05,TL,e,[0,-.165,0]);ring(V(0,-.165,0),V(0,0,1),.05,.01,SV,e);ER.push(e);});
// 青綠短鮑伯：髮尾外翹，瀏海斜蓋住右眼一角；左側兩支黑髮夾
f.hair(hg,HR,{back:[[-.46,.54],[-.3,.5],[-.05,.5],[.2,.45],[.32,.33]],end:a=>-.36+.05*Math.sin(a*8)+.025*Math.sin(a*19),wave:.016,bang:a=>.15+.06*Math.abs(Math.sin(a*7+.3))-.2*Math.exp(-Math.pow((a+.4)/.2,2))-.34*Math.max(0,(Math.abs(a)-.74)/.4),nb:130});
// 兩側的髮束貼著臉頰垂到下巴、髮尾微微外翹；後面幾束蓋住脖子
[-1,1].forEach(s=>{[[.4,.2,-.4,.085],[.44,.08,-.47,.08],[.45,-.08,-.43,.08],[.42,-.22,-.5,.085],[.3,-.36,-.46,.085],[.1,-.43,-.5,.085]].forEach((q,i)=>f.lock(hg,[V(s*q[0]*.5,.3,q[1]*.5),V(s*q[0]*.88,.08,q[1]*.95),V(s*q[0]*.94,-.16,q[1]*1.02),V(s*q[0]*.93,q[2]+.1,q[1]*1.05),V(s*(q[0]*.95+.09),q[2],q[1]*1.2)],q[3],i%2?HR1:HR2,.8));});
f.lock(hg,[V(.06,.44,.1),V(-.1,.34,.36),V(-.2,.12,.46),V(-.24,-.08,.44)],.075,HR2,.5);f.lock(hg,[V(.03,.45,.08),V(.05,.33,.37),V(.0,.16,.46),V(-.03,.03,.46)],.06,HR1,.5);
[0,1].forEach(k=>{const h=add(new THREE.BoxGeometry(.2,.032,.03),K,hg,[.375+k*.005,.215-k*.085,.33-k*.005]);h.rotation.set(0,.85,-.3+k*.16);});
// 頭頂拉高成橢圓：只把頭髮上半部往上提、兩側補圓（不然會變尖），臉不變形
hg.children.forEach(m=>{if(![HR,HR1,HR2].includes(m.material))return;const p=m.geometry.attributes.position,o=m.position.y;for(let i=0;i<p.count;i++){const y=p.getY(i)+o;if(y<=.02)continue;const t=Math.min(1,(y-.02)/.43),k=1+.2*t*t*(3-2*t);p.setXYZ(i,p.getX(i)*k,y>.1?.1+(y-.1)*1.2-o:y-o,p.getZ(i)*k);}p.needsUpdate=true;m.geometry.computeVertexNormals();});
return t=>{b.rotation.z=Math.sin(t*.7)*.015;b.position.y=Math.max(0,Math.sin(t*1.4))*.01;KY.rotation.z=Math.sin(t*1.3)*.08;KM.emissiveIntensity=1+.5*Math.sin(t*1.8);hg.rotation.y=Math.sin(t*.4)*.13-.04;hg.rotation.z=-.03+Math.sin(t*.55)*.025;ER.forEach((e,i)=>e.rotation.z=Math.sin(t*1.6+i)*.09);};});}
// 馴犬師（v2.5）：老錢風格，及胸的金色長髮蓋住右眼、細框圓眼鏡、紅唇叼菸；寬鬆的灰綠西裝長外套、白色荷葉襯衫、暗紅領帶、白手套；左手牽著兩條鐵鍊，腳邊一左一右兩條黑褐色杜賓犬
function buildHoundmaster(){return piece(g=>{pBase(1.5,'#8a4450');const b=new THREE.Group();b.position.z=-.4;g.add(b);DEF=b;const f=folk('#f6e0d4'),SKN=f.SKN;
const GN=M('#5f7d69'),GL=M('#7f9c84'),GD=M('#3c5446'),WH=M('#f6f1e4'),WD=M('#d8cfba'),RD=M('#a02c34'),RDd=M('#74202a'),HR=M('#e2c88c'),HRd=M('#b89a5c'),GO=M('#d8ac3c'),BR=M('#4a2c1c'),SV=M('#b8bcc4');
[-1,1].forEach(s=>{cyl(V(s*.21,3.4,0),V(s*.27,.95,.02),.25,.25,GN);add(new THREE.BoxGeometry(.025,2.3,.02),GD,null,[s*.25,2.15,.25]);sph(.17,BR,null,[s*.28,.7,.16],[.9,.75,1.85]);});
const B=f.tb([[3.0,.42],[3.4,.4],[3.8,.4],[4.2,.46],[4.6,.5],[4.8,.46],[4.92,.28],[5.0,.14]],[[3.0,.32],[3.4,.3],[3.8,.3],[4.2,.37],[4.6,.35],[4.8,.28],[4.92,.19],[5.0,.13]]);
f.wrap(B,WH,5.0,3.6,-Math.PI,Math.PI,0,60,20);f.wrap(B,GD,3.75,3.1,-Math.PI,Math.PI,.03,60,6);[-1,1].forEach(s=>{const P=[];for(let i=0;i<=12;i++)P.push(V(s*(.15+(i%2)*.03),4.75-i*.085,.36+.02*Math.sin(i)));f.tube(P,.035,WD);});
// 領帶、尖領、懷錶鍊
add(new THREE.BoxGeometry(.13,.13,.08),RDd,null,[0,4.87,.27]);[[4.62,.13,.4],[4.3,.18,.42],[3.98,.2,.4]].forEach(q=>add(new THREE.BoxGeometry(q[1],.34,.05),RD,null,[0,q[0],q[2]]));const tp=add(new THREE.ConeGeometry(.14,.2,4),RD,null,[0,3.73,.4],[1,1,.25]);tp.rotation.x=Math.PI;
[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(.17,.46,3),WH,null,[s*.2,4.82,.26],[1,1,.35]);c.rotation.set(-.35,0,s*(Math.PI-.45));});cyl(V(0,4.85,0),V(0,5.3,-.02),.11,.1,SKN);f.tube([V(-.08,3.6,.37),V(-.25,3.3,.46),V(-.48,3.5,.36)],.025,GO);
// 西裝長外套：墊肩、敞開的前襟、寬翻領、袖釦
const J=f.tb([[2.2,.74],[3.0,.68],[3.7,.62],[4.3,.68],[4.6,.74],[4.8,.68],[4.92,.48],[5.0,.3]],[[2.2,.56],[3.0,.5],[3.7,.46],[4.3,.5],[4.6,.5],[4.8,.42],[4.92,.32],[5.0,.26]]),gp=y=>interp([[2.2,1.0],[3.5,.72],[4.2,.62],[4.8,.5],[5.0,.5]],y),gq=y=>2*Math.PI-gp(y),pf=(p,y)=>.02*Math.sin(p*5+y*3);
f.wrap(J,GN,4.98,2.2,gp,gq,pf,72,28);f.wrap(J,GD,4.96,2.22,gp,gq,(p,y)=>pf(p,y)-.03,48,14);[-1,1].forEach(s=>{const lw=y=>interp([[3.5,.02],[4.5,.42],[4.62,.3],[4.95,.36]],y);f.wrap(J,GL,4.97,3.5,y=>s*gp(y),y=>s*(gp(y)+lw(y)),.04,10,16);sph(.26,GN,null,[s*.62,4.66,0],[1.15,.75,1.1]);add(new THREE.BoxGeometry(.3,.05,.03),GD,null,[s*.52,3.2,.44]).rotation.y=s*.7;});sph(.035,GO,null,[.4,4.5,.5]);
const glove=(h,open)=>{cyl(V(0,.16,0),V(0,-.02,0),.15,.14,WH,h);cyl(V(0,-.02,0),V(0,-.1,0),.1,.1,WD,h);sph(.12,WH,h,[0,-.2,0],[1,1.15,.75]);for(let i=0;i<4;i++){const x=(i-1.5)*.055;cyl(V(x,-.27,0),V(x,-.4,open?.02:.09),.032,.028,WH,h);}cyl(V(.09,-.16,.03),V(.12,-.28,.1),.034,.028,WH,h);};
const A=[-1,1].map(s=>{const q=f.ik(b,V(s*.66,4.62,0),.88,.86);sph(.2,GN,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.88,0),.2,.185,GN,q.u);sph(.188,GN,q.w,[0,0,0]);cyl(V(0,0,0),V(0,-.76,0),.19,.2,GN,q.w);for(let i=0;i<3;i++)sph(.025,GO,q.w,[s*.19,-.5-i*.08,.06]);glove(q.h,s<0);return q;});
// 頭：右眼藏在頭髮後面、綠眼睛、紅唇、圓眼鏡、叼著菸
const hg=new THREE.Group();hg.position.set(0,5.5,0);b.add(hg);f.head(hg,{iris:['#1e5a52','#3fa894','#b4f0dc'],lip:['#c8202c','#8a1420'],brow:'#8a7444',lid:7,open:.62,mouth:-3,full:1,blush:'rgba(240,120,110,.25)',smoke:'rgba(120,70,60,.25)'});
[-1,1].forEach(s=>ring(V(s*.14,-.04,.375),V(s*.25,0,1),.105,.013,GO,hg));cyl(V(-.04,-.03,.4),V(.04,-.03,.4),.013,.013,GO,hg);
f.hair(hg,HR,{wave:.02,back:[[-1.5,.5],[-1.0,.58],[-.45,.54],[.08,.48],[.2,.445],[.32,.33]],end:a=>-1.25-.12*Math.sin(a*7),bang:a=>a<-.05?-.5+.1*Math.sin(a*14)+.7*Math.max(0,Math.min(1,(a+.3)/.25)):1.0-1.1*Math.max(0,(a-.6)/.5),nb:100});
[[-.44,.16],[.45,.12]].forEach(q=>{const s=Math.sign(q[0]);f.lock(hg,[V(q[0]*.9,.15,q[1]),V(s*.52,-.35,.2),V(s*.56,-.8,.34),V(s*.62,-1.2,.42),V(s*.5,-1.5,.46)],.1,HR);f.lock(hg,[V(q[0],.05,q[1]-.1),V(s*.6,-.5,.12),V(s*.66,-1.0,.26),V(s*.6,-1.65,.34)],.1,HRd);});for(let i=0;i<7;i++){const a=1.5+i/6*3.28;f.lock(hg,[V(Math.sin(a)*.46,-.2,Math.cos(a)*.46),V(Math.sin(a)*.57,-.8,Math.cos(a)*.57),V(Math.sin(a+.1)*.56,-1.5-(i%2)*.15,Math.cos(a+.1)*.56)],.12,i%3?HR:HRd);}
f.lock(hg,[V(.02,.42,.2),V(-.18,.3,.42),V(-.29,-.05,.42),V(-.4,-.5,.34)],.08,HRd);
cyl(V(-.04,-.2,.35),V(-.2,-.25,.66),.026,.026,M('#ffffff'),hg);sph(.034,BM('#ff6a2a'),hg,[-.205,-.252,.67]);const sm=f.smoke(hg,[-.22,-.2,.68],6,.5,'#c8c4c8');
// 杜賓犬：精瘦的黑色短毛、棕色的嘴、胸口和腳、剪立的耳朵、金色鐵鍊項圈；o 的原點在地板、朝 +z
const BK=M('#26232b'),BK2=M('#3a3742'),TN=M('#b8672c'),TH=M('#fbf6ea'),MO=M('#7a1820'),EY=BM('#ffcf5a');
const dober=(x,z,ry,sit)=>{const o=new THREE.Group();o.position.set(x,.57,z);o.rotation.y=ry;g.add(o);const d=new THREE.Group();o.add(d);const nk=new THREE.Group();
if(sit){sph(.4,BK,d,[0,1.55,.3],[.78,1.15,.85]);cyl(V(0,1.5,.25),V(0,.6,-.35),.32,.32,BK,d);sph(.36,BK,d,[0,.5,-.4],[.95,1,1]);[-1,1].forEach(s=>{sph(.3,BK,d,[s*.3,.5,-.15],[.55,1.1,1.15]);cyl(V(s*.32,.14,-.2),V(s*.32,.1,.3),.08,.08,TN,d);cyl(V(s*.17,1.4,.45),V(s*.17,.75,.5),.13,.09,BK,d);cyl(V(s*.17,.75,.5),V(s*.17,.1,.5),.085,.07,TN,d);sph(.1,TN,d,[s*.17,.07,.58],[1,.7,1.4]);});nk.position.set(0,1.9,.35);}
else{sph(.42,BK,d,[0,1.62,.42],[.76,1.05,1]);cyl(V(0,1.6,.4),V(0,1.74,-.6),.35,.22,BK,d);sph(.31,BK,d,[0,1.68,-.62],[.85,1,1]);[-1,1].forEach(s=>{cyl(V(s*.19,1.5,.5),V(s*.19,.85,.52),.14,.09,BK,d);cyl(V(s*.19,.85,.52),V(s*.19,.1,.5),.085,.07,TN,d);sph(.1,TN,d,[s*.19,.07,.58],[1,.7,1.4]);cyl(V(s*.2,1.6,-.6),V(s*.23,1.0,-.4),.2,.12,BK,d);cyl(V(s*.23,1.0,-.4),V(s*.22,.6,-.82),.1,.075,BK,d);cyl(V(s*.22,.6,-.82),V(s*.22,.1,-.75),.075,.065,TN,d);sph(.1,TN,d,[s*.22,.07,-.67],[1,.7,1.4]);});cyl(V(0,1.85,-.82),V(0,2.05,-.98),.06,.04,BK,d);nk.position.set(0,1.85,.6);}
d.add(nk);[-1,1].forEach(s=>sph(.1,TN,d,[s*.13,1.6,sit?.6:.78],[1,1.2,.6]));cyl(V(0,-.1,-.05),V(0,.5,.28),.24,.16,BK,nk);ring(V(0,.25,.13),V(0,.6,.34),.215,.045,GO,nk);
const h=new THREE.Group();h.position.set(0,.62,.34);nk.add(h);sph(.21,BK,h,[0,0,0],[.92,.9,1.1]);cyl(V(0,-.02,.1),V(0,-.07,.56),.13,.085,BK,h);sph(.088,BK,h,[0,-.07,.56]);sph(.05,M('#0c0a0e'),h,[0,-.03,.64]);
[-1,1].forEach(s=>{sph(.08,TN,h,[s*.09,-.07,.36],[.7,.8,2]);sph(.036,TN,h,[s*.1,.13,.16]);sph(.034,EY,h,[s*.115,.05,.19]);const e=add(new THREE.ConeGeometry(.085,.46,4),BK,h,[s*.13,.34,-.06],[1,1,.55]);e.rotation.z=-s*.16;const e2=add(new THREE.ConeGeometry(.05,.34,4),BK2,h,[s*.135,.31,-.02],[1,1,.4]);e2.rotation.z=-s*.16;});
const j=new THREE.Group();j.position.set(0,-.1,.12);h.add(j);cyl(V(0,-.03,0),V(0,-.03,.4),.1,.06,TN,j);add(new THREE.BoxGeometry(.1,.03,.36),MO,j,[0,.02,.24]);[-1,1].forEach(s=>{for(let k=0;k<3;k++)add(new THREE.ConeGeometry(.022,.09,4),TH,h,[s*.07,-.15,.34+k*.1]).rotation.x=Math.PI;add(new THREE.ConeGeometry(.022,.09,4),TH,j,[s*.05,.05,.38]);});
return{o,d,nk,h,j,sit,z,col:V(0,.26,.12)};};
const D=[dober(-1.12,.35,-.12,0),dober(1.12,.1,.16,1)];
// 牽繩：鐵鍊，從手套垂到項圈
const LK=D.map(()=>Array.from({length:15},(_,i)=>add(new THREE.TorusGeometry(.055,.02,4,7),i%2?SV:GO,g))),p0=V(0,0,0),p1=V(0,0,0),pm=V(0,0,0);
A[0].set(V(-.62,4.95,.8),V(-.5,-1,-.1));A[1].set(V(.72,3.5,.62),V(1,-.4,-.3));
D.forEach((q,i)=>{q.nk.rotation.x=q.sit?0:.32;q.h.rotation.set(q.sit?0:-.25,[.22,-.28][i],0);q.j.rotation.x=q.sit?.16:.2;[q.o,q.d,q.nk].forEach(o=>o.updateMatrix());p1.copy(q.col).applyMatrix4(q.nk.matrix).applyMatrix4(q.d.matrix).applyMatrix4(q.o.matrix);b.updateMatrix();p0.set(0,-.25,.06).applyQuaternion(A[1].h.quaternion).add(A[1].h.position).applyMatrix4(b.matrix);
pm.copy(p0).lerp(p1,.5);pm.y-=.55;pm.z+=.15;LK[i].forEach((m,n)=>{const u=(n+.5)/15,v=1-u;m.position.set(v*v*p0.x+2*u*v*pm.x+u*u*p1.x,v*v*p0.y+2*u*v*pm.y+u*u*p1.y,v*v*p0.z+2*u*v*pm.z+u*u*p1.z);m.rotation.set(n*.9,n%2*1.5,.4);});});
// 只有頭和煙會動
f.pack(g,[hg]);return t=>{hg.rotation.z=-.05+Math.sin(t*.5)*.03;hg.rotation.y=.08+Math.sin(t*.35)*.15;sm(t);};});}
// 鐵拳黑手黨（v2.5）：比一般人高一個頭的光頭壯漢，粗眉、瞇眼、歪嘴笑；紫色西裝背心和領帶、捲起袖子的白襯衫、左腕金錶，雙拳套著黃銅指虎。閒著的時候拳頭對拳頭互撞
function buildIronfist(){return piece(g=>{pBase(1.3,'#2c3560');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#e0a888'),SKN=f.SKN,SKd=M('#b87c62');
const VP=M('#6a3474'),VL=M('#8f529a'),VD=M('#44204c'),WH=M('#f2ecf4'),WD=M('#cfc4d6'),PT=M('#33243e'),K=M('#17121a'),GO=M('#e0aa34',{e:'#4a3000'}),TI=M('#4a1f5c'),TL=M('#7c4490'),BW=M('#2a1a18');
[-1,1].forEach(s=>{cyl(V(s*.4,3.1,0),V(s*.5,1.0,.04),.42,.28,PT);add(new THREE.BoxGeometry(.03,1.9,.02),K,null,[s*.46,2.0,.36]);sph(.24,K,null,[s*.52,.74,.18],[1,.75,1.8]);});
const sp=new THREE.Group();sp.position.set(0,3.0,0);b.add(sp);DEF=sp;
const B=f.tb([[-.1,.74],[.3,.82],[.9,.92],[1.4,1.04],[1.9,1.04],[2.2,.82],[2.4,.46],[2.52,.32]],[[-.1,.58],[.3,.7],[.9,.72],[1.4,.76],[1.9,.66],[2.2,.5],[2.4,.36],[2.52,.3]]);
f.wrap(B,WH,2.5,.1,-Math.PI,Math.PI,0,64,24);f.wrap(B,PT,.25,-.15,-Math.PI,Math.PI,.02,60,4);f.wrap(B,K,.2,.06,-Math.PI,Math.PI,.05,60,2);add(new THREE.BoxGeometry(.2,.15,.05),GO,null,[0,.13,.74]);
const gp=y=>interp([[0,.14],[.35,.02],[1.0,.03],[2.2,.62],[2.4,.75]],y),gq=y=>2*Math.PI-gp(y);f.wrap(B,VP,2.32,.08,gp,gq,.045,72,24);[-1,1].forEach(s=>{f.wrap(B,VL,2.32,1.0,y=>s*gp(y),y=>s*(gp(y)+interp([[1.0,.02],[1.8,.3],[2.0,.2],[2.32,.22]],y)),.085,10,14);add(new THREE.BoxGeometry(.36,.07,.03),VD,null,[s*.5,.75,.68]).rotation.y=s*.55;});f.wrap(B,VD,.95,.1,-.03,.03,.06,4,8);for(let i=0;i<4;i++)sph(.045,GO,null,[.07,.9-i*.22,.79]);f.tube([V(.1,.72,.8),V(.35,.45,.82),V(.58,.72,.68)],.025,GO);
add(new THREE.BoxGeometry(.2,.18,.1),TL,null,[0,2.3,.5]);[[2.25,1.9,.16,.21,.52,.72],[1.92,1.55,.21,.26,.7,.8],[1.57,1.0,.26,.28,.79,.8]].forEach(q=>add(surf(8,6,(u,v)=>{const w=q[2]+(q[3]-q[2])*v;return[(u-.5)*w*1.25,q[0]+(q[1]-q[0])*v,q[4]+(q[5]-q[4])*v-Math.abs(u-.5)*.1];}),TI));[1.9,1.55,1.25].forEach(y=>{const m=add(new THREE.BoxGeometry(.2,.05,.02),TL,null,[0,y,y>1.8?.73:.815]);m.rotation.z=.5;});
[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(.24,.5,3),WH,null,[s*.27,2.32,.4],[1,1,.35]);c.rotation.set(-.35,0,s*(Math.PI-.5));});cyl(V(0,2.1,-.05),V(0,2.75,.02),.36,.32,SKN);
// 手臂：捲到手肘的襯衫、粗壯的前臂、黃銅指虎
const A=[-1,1].map(s=>{const q=f.ik(sp,V(s*1.1,1.95,0),1.02,.98);sph(.4,WH,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.9,0),.37,.33,WH,q.u);ring(V(0,-.55,0),UP,.35,.02,WD,q.u);cyl(V(0,-.8,0),V(0,-1.04,0),.37,.36,WD,q.u);sph(.28,SKN,q.w,[0,0,0]);cyl(V(0,0,0),V(0,-.5,0),.28,.29,SKN,q.w);cyl(V(0,-.5,0),V(0,-1,0),.29,.19,SKN,q.w);if(s>0){cyl(V(0,-.78,0),V(0,-.9,0),.24,.235,GO,q.w);add(new THREE.CylinderGeometry(.14,.14,.07,10),GO,q.w,[0,-.84,.24]).rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.1,10),M('#f6eecb'),q.w,[0,-.84,.285]);}
const h=q.h;sph(.3,SKN,h,[0,-.2,0],[1,.95,.85]);for(let i=0;i<4;i++){const x=(i-1.5)*.145;add(new THREE.BoxGeometry(.135,.2,.3),i%2?SKN:SKd,h,[x,-.4,-.02]);ring(V(x,-.45,.0),V(0,0,1),.1,.042,GO,h);ring(V(x,-.45,.12),V(0,0,1),.1,.042,GO,h);add(new THREE.ConeGeometry(.055,.13,4),GO,h,[x,-.6,.06]).rotation.x=Math.PI;}add(new THREE.BoxGeometry(.62,.1,.16),GO,h,[0,-.3,.17]);cyl(V(-s*.26,-.15,.1),V(-s*.1,-.38,.22),.085,.075,SKN,h);
return q;});
// 頭：光頭、方下巴、粗眉往中間壓、瞇著眼、歪嘴笑、青色的鬍碴
const hg=new THREE.Group();hg.position.set(0,3.02,.1);hg.scale.set(1.2,1.16,1.14);sp.add(hg);f.head(hg,{raw(x){const gr=x.createLinearGradient(0,220,0,360);gr.addColorStop(0,'rgba(70,74,84,0)');gr.addColorStop(.5,'rgba(70,74,84,.5)');gr.addColorStop(1,'rgba(70,74,84,.6)');x.fillStyle=gr;x.fillRect(60,220,392,140);
[[150,1],[362,-1]].forEach(q=>{x.save();x.translate(q[0],142);x.scale(q[1],1);x.fillStyle='rgba(90,40,36,.5)';x.beginPath();x.ellipse(4,4,62,34,0,0,7);x.fill();x.fillStyle='#f4ece4';x.beginPath();x.moveTo(-44,-2);x.quadraticCurveTo(0,-12,44,12);x.quadraticCurveTo(0,24,-44,-2);x.fill();x.fillStyle='#1e1a24';x.beginPath();x.arc(8,5,12,0,7);x.fill();x.strokeStyle='#1a1012';x.lineWidth=8;x.beginPath();x.moveTo(-50,-6);x.quadraticCurveTo(0,-16,52,10);x.stroke();x.strokeStyle='rgba(120,60,50,.8)';x.lineWidth=5;x.beginPath();x.moveTo(-36,24);x.quadraticCurveTo(4,34,36,26);x.stroke();x.restore();});
x.strokeStyle='rgba(120,60,50,.8)';x.lineWidth=5;x.beginPath();x.moveTo(170,232);x.quadraticCurveTo(150,262,164,290);x.moveTo(342,232);x.quadraticCurveTo(366,256,350,290);x.stroke();x.strokeStyle='#5a1e20';x.lineWidth=10;x.beginPath();x.moveTo(186,272);x.quadraticCurveTo(260,298,336,252);x.stroke();}});
sph(.3,SKN,hg,[0,-.24,.06],[1.02,.6,.98]);sph(.075,SKd,hg,[0,-.08,.39],[1.1,.9,.8]);[-1,1].forEach(s=>{add(new THREE.BoxGeometry(.2,.06,.06),BW,hg,[s*.15,.1,.36]).rotation.set(0,s*.3,s*.38);sph(.085,SKN,hg,[s*.38,-.02,-.02],[.5,1.1,.8]);});sph(.1,M('#ffe4d0'),hg,[-.12,.35,.14],[1.2,.4,.8]);
f.pack(g,[sp,hg,...A.flatMap(q=>[q.u,q.w,q.h])]);return t=>{const c=t%2.6,j=c<.9?Math.sin(c/.9*Math.PI)*.42:0,im=c>.9&&c<1.1?(1.1-c)*.3:0;
sp.rotation.y=Math.sin(t*.5)*.08;sp.rotation.x=.03+Math.sin(t*1.2)*.015;hg.rotation.set(.06,-sp.rotation.y*.75,.07+Math.sin(t*.6)*.04);
A[0].set(f.loc(sp,V(-.2-j,4.15+im,1.35)),V(-1,-.5,-.2));A[1].set(f.loc(sp,V(.24+j,4.15+im,1.35)),V(1,-.6,-.2));};});}
// 殘廢的毒梟（v2.5）：坐在輪椅上的棕色皮膚男子，灰白油頭、臉上有疤、八字鬍、嘴裡咬著雪茄；敞開的米白襯衫繡著金色花紋、粗金鍊、金手環；右手拿衝鋒槍、左手舉著加了冰塊的威士忌
function buildKingpin(){return piece(g=>{pBase(1.35,'#6a2a22');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#a4683f'),SKN=f.SKN,SKd=M('#7a4828');
const CR=M('#efe4c6'),CD=M('#cbbd98'),GO=M('#e6b23a',{e:'#503400'}),BR=M('#5a3a28'),BD=M('#40281a'),SH=M('#8a4c26'),CH=M('#c4ccd4'),CK=M('#7c858e'),TY=M('#2a2a30'),SG=M('#2f5348'),SGd=M('#213c34'),HR=M('#5f6168'),HRl=M('#9a9ca2'),K=M('#1b1c22');
// 輪椅：大輪、手推圈、小前輪、椅背椅面、扶手、踏板
[-1,1].forEach(s=>{const w=new THREE.Group();w.position.set(s*.98,1.62,-.25);b.add(w);ring(V(0,0,0),V(1,0,0),1.0,.075,TY,w);ring(V(s*.1,0,0),V(1,0,0),.84,.03,CH,w);for(let i=0;i<9;i++){const a=i/9*6.283;cyl(V(0,0,0),V(0,Math.sin(a)*.97,Math.cos(a)*.97),.018,.018,CH,w);}sph(.12,CH,w,[s*.04,0,0]);
const c=new THREE.Group();c.position.set(s*.72,.9,1.05);b.add(c);ring(V(0,0,0),V(1,0,0),.25,.07,TY,c);sph(.08,CH,c);cyl(V(0,0,0),V(0,.55,-.1),.04,.04,CH,c);
f.tube([V(s*.74,4.1,-1.0),V(s*.74,4.05,-.75),V(s*.74,3.7,-.72),V(s*.74,1.3,-.6)],.05,CH);cyl(V(s*.74,4.1,-1.02),V(s*.74,4.12,-1.35),.075,.075,K);f.tube([V(s*.74,2.05,-.6),V(s*.74,2.05,.9),V(s*.68,1.7,1.2),V(s*.5,.95,1.5)],.05,CH);f.tube([V(s*.78,2.1,.75),V(s*.78,2.85,.7),V(s*.78,2.9,-.6)],.042,CH);add(new THREE.BoxGeometry(.24,.13,1.15),SGd,null,[s*.78,2.95,.05]);add(new THREE.BoxGeometry(.5,.06,.55),CK,null,[s*.34,.86,1.62]).rotation.x=-.12;});
add(new THREE.BoxGeometry(1.4,.16,1.5),SG,null,[0,2.05,.1]);add(new THREE.BoxGeometry(1.42,1.7,.12),SG,null,[0,3.0,-.68]);[2.5,3.1,3.6].forEach(y=>add(new THREE.BoxGeometry(1.3,.04,.13),SGd,null,[0,y,-.67]));cyl(V(-.7,1.5,-.3),V(.7,1.1,.6),.035,.035,CK);cyl(V(.7,1.5,-.3),V(-.7,1.1,.6),.035,.035,CK);
// 腿：深棕西裝褲、皮鞋踩在踏板上
[-1,1].forEach(s=>{const Kn=V(s*.38,2.6,1.2),An=V(s*.36,1.15,1.5);cyl(V(s*.25,2.45,-.15),Kn,.31,.25,BR);sph(.25,BR,null,Kn.toArray());cyl(Kn,An,.24,.2,BR);f.tube([V(s*.3,2.76,.1),V(s*.38,2.86,1.1),V(s*.38,2.6,1.45),V(s*.36,1.2,1.71)],.02,BD);cyl(An,V(s*.36,1.0,1.52),.12,.12,K);sph(.17,SH,null,[s*.36,1.0,1.72],[.9,.65,1.9]);sph(.1,M('#c07a44'),null,[s*.36,1.04,1.95],[1,.5,1]);});
const sp=new THREE.Group();sp.position.set(0,2.35,-.2);b.add(sp);DEF=sp;
const B=f.tb([[0,.56],[.3,.56],[.8,.58],[1.2,.66],[1.5,.64],[1.72,.46],[1.86,.22]],[[0,.46],[.3,.46],[.8,.42],[1.2,.43],[1.5,.38],[1.72,.28],[1.86,.2]]);
f.wrap(B,SKN,1.84,.1,-1,1,-.02,40,14);const gp=y=>interp([[0,.02],[.5,.06],[1.2,.5],[1.7,.75],[1.86,.8]],y),gq=y=>2*Math.PI-gp(y);f.wrap(B,CR,1.86,0,gp,gq,(p,y)=>.03+.02*Math.sin(p*4+y*5),70,20);f.wrap(B,K,.16,0,-Math.PI,Math.PI,.05,60,2);add(new THREE.BoxGeometry(.2,.14,.04),GO,null,[0,.08,.52]);
const EM=f.pat(32,32,x=>{x.fillStyle='#efe4c6';x.fillRect(0,0,32,32);x.strokeStyle='#d49a24';x.lineWidth=3;for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(i*10,j*10,4,0,5);x.stroke();}},2,2,{e:'#2a1a00'});[-1,1].forEach(s=>{f.wrap(B,EM,1.66,1.0,s*.72,s*1.4,.075,14,10);const P=[];for(let i=0;i<=8;i++){const y=.5+i*.17;P.push(V(...B(s*gp(y),y,.05)));}f.tube(P,.035,CD);add(new THREE.ConeGeometry(.2,.5,3),CR,null,[s*.32,1.74,.26],[1,1,.35]).rotation.set(-.3,0,s*(Math.PI-.95));});
f.chain([V(-.28,1.78,.2),V(-.2,1.35,.46),V(0,1.06,.5),V(.2,1.35,.46),V(.28,1.78,.2)],16,.06,GO);add(new THREE.CylinderGeometry(.13,.13,.04,12),GO,null,[0,.94,.5]).rotation.x=Math.PI/2;f.tube([V(-.24,1.3,.42),V(-.14,1.18,.44),V(-.22,1.08,.43)],.022,SKd);cyl(V(0,1.7,-.02),V(0,2.15,.02),.19,.18,SKN);
const sl=q=>{sph(.25,CR,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.78,0),.25,.25,CR,q.u);ring(V(0,-.35,0),UP,.25,.018,GO,q.u);sph(.25,CR,q.w,[0,0,0]);cyl(V(0,0,0),V(0,-.26,0),.25,.24,CD,q.w);cyl(V(0,-.2,0),V(0,-.74,0),.15,.12,SKN,q.w);[-.56,-.62,-.68].forEach(y=>ring(V(0,y,0),UP,.145,.022,GO,q.w));sph(.13,SKN,q.h,[0,-.12,0],[1,1.1,.8]);return q;};
const aR=sl(f.ik(sp,V(-.64,1.48,0),.78,.76)),aL=sl(f.ik(sp,V(.64,1.48,0),.78,.76));
// 衝鋒槍：跟著右手，自己決定朝向（+z 是槍口）
const gun=new THREE.Group();sp.add(gun);const G1=M('#34383f'),G2=M('#4c525c'),G3=M('#1a1c20');add(new THREE.BoxGeometry(.17,.24,.85),G1,gun,[0,.12,.15]);add(new THREE.BoxGeometry(.13,.05,.8),GO,gun,[0,.26,.15]);cyl(V(0,.13,.57),V(0,.13,1.0),.075,.075,G3,gun);ring(V(0,.13,.98),V(0,0,1),.08,.02,G2,gun);add(new THREE.BoxGeometry(.12,.34,.16),G3,gun,[0,-.1,0]);add(new THREE.BoxGeometry(.1,.62,.14),G2,gun,[0,-.28,.34]).rotation.x=-.18;add(new THREE.BoxGeometry(.12,.06,.17),GO,gun,[0,-.58,.4]).rotation.x=-.18;add(new THREE.BoxGeometry(.05,.1,.05),G3,gun,[0,.32,.5]);[-.05,.05].forEach(x=>cyl(V(x,.18,-.27),V(x,.12,-.72),.02,.02,G2,gun));add(new THREE.BoxGeometry(.16,.28,.05),G3,gun,[0,.06,-.74]);for(let i=0;i<3;i++)cyl(V(-.1,-.02-i*.07,.07),V(.1,-.02-i*.07,.09),.04,.04,SKN,gun);
// 威士忌杯：方塊冰、琥珀色的酒
const gl=new THREE.Group();sp.add(gl);const GL=M('#dff0f4',{op:.32}),IC=M('#f4fbff',{op:.92,e:'#4a5a60'});add(new THREE.CylinderGeometry(.21,.18,.46,12,1,true),GL,gl,[0,.1,0]);cyl(V(0,-.13,0),V(0,-.08,0),.185,.185,GL,gl);add(new THREE.CylinderGeometry(.2,.18,.3,12),M('#e08a20',{e:'#7a3a00'}),gl,[0,.05,0]);ring(V(0,.33,0),UP,.21,.014,M('#ffffff'),gl);const ice=[[-.07,.22,.05,.4],[.08,.25,-.02,.9],[0,.29,.08,.2]].map(q=>{const m=add(new THREE.BoxGeometry(.15,.15,.15),IC,gl,[q[0],q[1],q[2]]);m.rotation.set(q[3],q[3],.3);return m;});for(let i=0;i<4;i++)cyl(V(-.2,-.04+i*.075,.1),V(.06,-.04+i*.075,.23),.036,.032,SKN,gl);cyl(V(.22,.0,.02),V(.16,.12,.17),.04,.035,SKN,gl);
// 頭：往後梳的灰髮、疤、壓低的眉毛、八字鬍和下巴的鬍子、雪茄
const hg=new THREE.Group();hg.position.set(0,2.42,.06);sp.add(hg);f.head(hg,{raw(x){[[150,1],[362,-1]].forEach(q=>{x.save();x.translate(q[0],142);x.scale(q[1],1);x.fillStyle='rgba(50,22,12,.6)';x.beginPath();x.ellipse(0,4,62,38,0,0,7);x.fill();x.fillStyle='#f0e4d0';x.beginPath();x.moveTo(-42,0);x.quadraticCurveTo(0,-16,42,12);x.quadraticCurveTo(0,26,-42,0);x.fill();x.fillStyle='#1a100a';x.beginPath();x.arc(8,4,13,0,7);x.fill();x.lineWidth=9;x.strokeStyle='#1a0e08';x.beginPath();x.moveTo(-48,-4);x.quadraticCurveTo(0,-20,50,10);x.stroke();x.restore();});
x.strokeStyle='rgba(60,28,14,.8)';x.lineWidth=6;x.beginPath();x.moveTo(186,220);x.quadraticCurveTo(160,250,166,290);x.moveTo(326,220);x.quadraticCurveTo(352,250,346,290);x.moveTo(180,50);x.lineTo(330,50);x.stroke();x.strokeStyle='#e0987a';x.lineWidth=9;x.beginPath();x.moveTo(96,60);x.lineTo(140,236);x.moveTo(84,130);x.lineTo(140,118);x.moveTo(94,200);x.lineTo(152,186);x.stroke();x.strokeStyle='#3a1a10';x.lineWidth=8;x.beginPath();x.moveTo(204,286);x.quadraticCurveTo(256,268,308,286);x.stroke();x.fillStyle='rgba(150,150,154,.75)';x.beginPath();x.ellipse(256,336,64,26,0,0,7);x.fill();}});
add(new THREE.SphereGeometry(.415,30,18,0,6.283,0,1.5),HR,hg,[0,.0,-.03],[.93,1,.97]).rotation.x=-.62;[-1,1].forEach(s=>add(new THREE.BoxGeometry(.05,.22,.12),HRl,hg,[s*.35,.0,.1]));for(let i=0;i<8;i++){const x=(i-3.5)*.085,z=.29-Math.abs(x)*.35;f.tube([V(x*.8,.31-Math.abs(x)*.2,z),V(x*1.05,.425-Math.abs(x)*.3,.05),V(x*1.1,.34-Math.abs(x)*.2,-.27),V(x*1.05,.0,-.42),V(x,-.22,-.4)],.014,HRl,hg,16);}
[-1,1].forEach(s=>{add(new THREE.BoxGeometry(.17,.05,.06),HR,hg,[s*.14,.09,.36]).rotation.set(0,s*.3,s*.35);add(new THREE.BoxGeometry(.16,.05,.06),HRl,hg,[s*.08,-.14,.37]).rotation.set(0,s*.3,-s*.4);});sph(.065,SKd,hg,[0,-.07,.38],[1,1,.8]);cyl(V(.07,-.21,.34),V(.2,-.23,.66),.045,.045,M('#5a2e16'),hg);sph(.047,BM('#ff6a2a'),hg,[.205,-.231,.67]);const sm=f.smoke(hg,[.22,-.18,.68],6,.55,'#c8c4c0');
f.pack(g,[sp,hg,gun,gl,...ice,...[aR,aL].flatMap(q=>[q.u,q.w,q.h])]);return t=>{sm(t);sp.rotation.x=-.04+Math.sin(t*1.1)*.015;hg.rotation.y=Math.sin(t*.4)*.2;hg.rotation.x=.1+Math.sin(t*.7)*.02;
aR.set(V(-.86,.86,.85),V(-1,-.5,-.3));gun.position.copy(aR.h.position).add(V(0,-.06,.08));gun.rotation.set(-.28,-.18,0);
const sip=t%9,dr=f.ss(sip,5,5.9)*(1-f.ss(sip,7,7.8));aL.set(V(1.02,1.45+Math.sin(t*.9)*.02,.78).lerp(V(.34,2.05,.72),dr),V(1,-.7,0));gl.position.copy(aL.h.position).add(V(-.04,.06,.08));gl.rotation.set(-.35*dr+Math.sin(t*1.7)*.06,0,Math.sin(t*1.3)*.08+dr*.35);ice.forEach((m,i)=>{m.position.y=[.22,.25,.29][i]+Math.sin(t*2.2+i*2)*.02;m.rotation.y=Math.sin(t*1.4+i)*.5;});};});}
// 大腳怪（v2.5）：巨大的黑灰長毛身體、駝著背、粗長的手臂和蒼白的爪子；一張兇惡的蒼白猿臉、發著紅光的眼睛、滿口獠牙。固定舉著拳頭：整個人往後扭，右拳高舉到腦後，左臂橫在身前；只有身體起伏、頭慢慢左右看
function buildBigfoot(){return piece(g=>{pBase(1.45,'#24404a');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#b4bcb8');let _s=59;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const C=M('#20282c'),F1=M('#2c363b'),F2=M('#46545a'),F3=M('#748890'),FU=[F1,F1,F2,F2],FT2=[F1,M('#242c30'),F1,F2],FA=[F2,F2,F3,F1],SK=M('#b4bcb8'),SD=M('#7d8886'),VD=M('#0c0a0c'),TH=M('#f2ecd8'),CL=M('#2a2624'),RE=BM('#ff2a1a'),hipY=2.5;
[-1,1].forEach(s=>{const Kn=V(s*.82,1.65,.42),Ft=V(s*.8,.78,.05);cyl(V(s*.5,hipY,0),Kn,.56,.44,C);cyl(Kn,Ft,.42,.34,C);sph(.34,SD,null,[s*.82,.68,.3],[1,.45,1.75]);for(let i=0;i<4;i++)sph(.1,SK,null,[s*.82+(i-1.5)*.15,.66,.86],[.9,.8,1.2]);f.fur(b,[[s*.62,2.25,.12,.58,.55,.56,110,.6,.12],[s*.82,1.4,.25,.47,.5,.47,100,.6,.11],[s*.8,.95,.1,.4,.2,.4,50,.35,.1]],FU,rr);});
const sp=new THREE.Group();sp.position.set(0,hipY,0);b.add(sp);DEF=sp;
sph(1,C,null,[0,.55,.08],[.92,.9,.74]);sph(1,C,null,[0,1.65,.32],[1.22,1.0,.86]);sph(1,C,null,[0,2.25,-.05],[1.0,.72,.76]);
f.fur(sp,[[0,.5,.08,.96,.95,.78,260,.6,.14],[0,1.6,.32,1.24,1.02,.88,340,.6,.14]],FT2,rr);f.fur(sp,[[0,2.3,-.05,1.08,.78,.82,260,.65,.14]],FA,rr);
[-1,1].forEach(s=>{sph(.52,SD,null,[s*.45,1.5,.98],[1,.78,.5]);sph(.3,SD,null,[s*.24,.85,.84],[.9,.7,.4]);sph(.28,SD,null,[s*.22,.42,.8],[.9,.7,.4]);});
// 手臂：上臂和前臂都是毛，手掌是蒼白的大爪
const A=[-1,1].map(s=>{const q=f.ik(sp,V(s*1.18,2.0,.3),1.5,1.5);sph(.6,C,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-1.5,0),.5,.4,C,q.u);f.fur(q.u,[[0,-.1,0,.66,.6,.64,130,.7,.14],[0,-.85,0,.48,.8,.48,130,.6,.13]],FA,rr);sph(.42,C,q.w,[0,0,0]);cyl(V(0,0,0),V(0,-1.4,0),.42,.3,C,q.w);f.fur(q.w,[[0,-.55,0,.46,.8,.46,170,.75,.13],[0,-1.2,0,.36,.25,.36,50,.45,.11]],FA,rr);
const h=q.h;sph(.36,SK,h,[0,-.2,0],[1.05,1,.75]);const FG=[];for(let i=0;i<4;i++){const k=new THREE.Group(),k2=new THREE.Group();k.position.set((i-1.5)*.2,-.48,0);h.add(k);sph(.115,SD,k,[0,0,.03]);cyl(V(0,0,0),V(0,-.3,0),.105,.09,SK,k);k2.position.y=-.3;k.add(k2);sph(.095,SD,k2);cyl(V(0,0,0),V(0,-.24,0),.088,.07,SK,k2);add(new THREE.ConeGeometry(.06,.24,5),CL,k2,[0,-.34,0]).rotation.x=Math.PI;FG.push([k,k2]);}cyl(V(-s*.32,-.12,.06),V(-s*.46,-.42,.2),.1,.08,SK,h);
return Object.assign(q,{FG});});
// 頭：壓在肩膀前面，猿人的臉
const hd=new THREE.Group();hd.position.set(0,2.35,1.22);hd.scale.setScalar(1.55);sp.add(hd);sph(.46,C,hd,[0,.06,-.12],[1,1.08,.9]);f.fur(hd,[[0,.12,-.2,.5,.56,.36,200,.36,.1]],FA,rr,.1);f.fur(hd,[[0,-.42,.06,.32,.1,.2,60,.4,.08]],FA,rr);
sph(.36,SK,hd,[0,.02,.14],[.92,1.12,.75]);sph(.25,SK,hd,[0,-.2,.32],[1.15,.85,.72]);sph(.3,SD,hd,[0,.2,.36],[1.12,.3,.42]);[-1,1].forEach(s=>{sph(.16,SD,hd,[s*.15,.19,.41],[1,.42,.5]).rotation.z=s*.42;sph(.1,VD,hd,[s*.145,.08,.38],[1.1,.8,.5]);sph(.056,RE,hd,[s*.14,.08,.43],[1.2,.8,.7]);f.lock(hd,[V(s*.3,.3,.3),V(s*.42,.05,.34),V(s*.4,-.35,.36)],.1,F2);});[-1,1].forEach(s=>f.glow(hd,[s*.14,.08,.52],.36,'#ff2010',.85));
sph(.1,SD,hd,[0,-.05,.46],[1.1,.7,.7]);[-1,1].forEach(s=>sph(.03,VD,hd,[s*.05,-.07,.53]));const jw=new THREE.Group();jw.position.set(0,-.2,.3);hd.add(jw);sph(.19,VD,hd,[0,-.25,.38],[1.05,.62,.7]);sph(.2,SK,jw,[0,-.15,.1],[1.05,.45,.9]);[-1,1].forEach(s=>{add(new THREE.ConeGeometry(.035,.19,5),TH,jw,[s*.12,0,.24]);add(new THREE.ConeGeometry(.03,.16,5),TH,hd,[s*.09,-.24,.53]).rotation.x=Math.PI;add(new THREE.ConeGeometry(.02,.08,4),TH,hd,[s*.03,-.21,.54]).rotation.x=Math.PI;});
// 姿勢擺好就固定，手臂併進身體，跟著一起起伏
jw.rotation.x=.4;b.position.z=-.3;sp.rotation.set(-.08,-1.05,-.12);A[0].set(f.loc(sp,V(-2.5,5.9,-1.9)),V(-1,.1,-.5));A[1].set(f.loc(sp,V(1.0,4.4,2.5)),V(1,.1,-.5));A.forEach((q,i)=>{q.FG.forEach(k=>{const e=i?.45:1.7;k[0].rotation.x=e*.95;k[1].rotation.x=e*1.05;});if(!i)q.h.scale.setScalar(1.12);});
f.pack(g,[sp,hd]);return t=>{const br=Math.sin(t*1.8);sp.position.y=hipY+br*.05;sp.rotation.x=-.08+br*.02;sp.scale.setScalar(1+br*.018);hd.rotation.set(-.24,.84+Math.sin(t*.7)*.22,0);};});}
// 白蛾仙子（v2.5）：飄在空中的蒼白仙子，羽毛狀的觸角、黑眼睛、蓬鬆的白色毛領、鱗片狀的胸甲和裙甲；四片有眼紋的蛾翅不停抖落發光的鱗粉，手上的哥德式提燈裡燒著火；身體往後弓成一道弧線，胸口往前挺，特別長的腿拖在後面，一邊膝蓋微微抬起
function buildMothfairy(){return piece(g=>{pBase(1,'#2a2840');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#c8c0dc');let _s=67;
// 弓身：先照直立的樣子做，再沿著脊椎的弧線彎過去；TH 是每個高度的傾斜角，bn 彎一個點，回傳 [點, 角度]
const TH=y=>interp([[-1,.72],[1.5,.55],[2.9,.4],[3.5,.08],[4.1,-.32],[4.7,-.52]],y),bn=p=>{const n=24,d=(p.y-3.5)/n;let Y=3.5,Z=.5;for(let i=0;i<n;i++){const a=TH(3.5+d*(i+.5));Y+=Math.cos(a)*d;Z+=Math.sin(a)*d;}const a=TH(p.y);const e=p.y-3.5;return[V(p.x-e*e*(e<0?.045:.16),Y-Math.sin(a)*p.z,Z+Math.cos(a)*p.z),a];};
const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const PL=M('#bab2d0'),PD=M('#6c6488'),WH=M('#e8e2f4'),AR=M('#d0c8e2'),IR=M('#5c5a70'),IL=M('#8a88a0');
[-1,1].forEach(s=>{const Kn=s>0?V(.24,1.42,.82):V(-.2,1.25,.1),An=s>0?V(.2,.08,-.12):V(-.15,-.35,-.04),To=s>0?V(.2,-.44,-.48):V(-.15,-.99,.06),kh=Kn.y-An.y;cyl(V(s*.17,3.15,0),Kn,.17,.105,PL);sph(.107,AR,null,Kn.toArray());cyl(Kn,An,.105,.05,PL);cyl(An,To,.055,.02,PL);f.wrap((p,y)=>[An.x+(Kn.x-An.x)*(y-An.y)/kh+.11*Math.sin(p),y,An.z+(Kn.z-An.z)*(y-An.y)/kh+.11*Math.cos(p)],AR,Kn.y,An.y+.4,-.9,.9,0,12,6);});
const B=f.tb([[3.0,.3],[3.2,.33],[3.7,.2],[4.1,.28],[4.45,.34],[4.6,.22],[4.75,.1]],[[3.0,.24],[3.2,.25],[3.7,.16],[4.1,.25],[4.45,.2],[4.6,.15],[4.75,.1]]);f.wrap(B,PL,4.75,2.98,-Math.PI,Math.PI,0,48,20);f.wrap(B,AR,4.5,3.75,-1.5,1.5,.04,30,8);f.wrap(B,PD,3.78,3.7,-Math.PI,Math.PI,.04,40,2);[4.3,4.1,3.92].forEach(y=>f.wrap(B,PD,y+.02,y-.02,-1.3,1.3,.05,24,2));
f.fur(b,[[0,3.2,0,.34,.14,.27,60,.62,.11],[0,3.0,0,.3,.1,.24,40,.5,.1]],[AR,WH,PD],rr,.7);f.fur(b,[[0,4.5,-.04,.34,.1,.27,100,.5,.09]],[WH,AR,WH],rr,.12);cyl(V(0,4.6,0),V(0,4.95,.02),.09,.08,PL);
const arm=s=>{const q=f.ik(b,bn(V(s*.38,4.45,0))[0],.72,.72);sph(.11,AR,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.72,0),.09,.065,PL,q.u);sph(.068,AR,q.w,[0,0,0]);cyl(V(0,0,0),V(0,-.72,0),.066,.045,PL,q.w);sph(.065,PL,q.h,[0,-.05,0],[1,1.3,.6]);for(let i=0;i<4;i++)f.tube([V((i-1.5)*.035,-.1,0),V((i-1.5)*.06,-.25,s<0?.1:.03),V((i-1.5)*.07,-.36,s<0?.02:.1)],.016,PL,q.h,8);return q;},aR=arm(-1),aL=arm(1);
// 提燈：六角的鐵籠、尖頂、裡面的火焰
const lt=new THREE.Group();b.add(lt);ring(V(0,-.12,0),V(0,0,1),.12,.026,IL,lt);cyl(V(0,-.24,0),V(0,-.34,0),.05,.1,IR,lt);add(new THREE.ConeGeometry(.42,.32,6),IR,lt,[0,-.48,0]);for(let i=0;i<6;i++){const a=i/6*6.283,x=Math.sin(a),z=Math.cos(a);cyl(V(x*.36,-.62,z*.36),V(x*.42,-1.3,z*.42),.028,.032,IL,lt);add(new THREE.ConeGeometry(.045,.24,4),IL,lt,[x*.45,-.56,z*.45]).rotation.set(z*.5,0,-x*.5);add(new THREE.ConeGeometry(.05,.22,4),IR,lt,[x*.44,-1.48,z*.44]).rotation.x=Math.PI;}add(new THREE.CylinderGeometry(.46,.4,.12,6),IR,lt,[0,-1.36,0]);add(new THREE.TorusGeometry(.38,.03,4,6),IL,lt,[0,-.68,0]).rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.33,.38,.62,6,1,true),M('#ffe0a0',{op:.2,e:'#a06020'}),lt,[0,-.98,0]);
const FL=[[.2,.62,'#ff7a1a'],[.14,.46,'#ffb83a'],[.08,.3,'#fff4c0']].map((q,i)=>{const G=new THREE.ConeGeometry(q[0],q[1],7);G.translate(0,q[1]/2,0);return add(G,BM(q[2]),lt,[0,-1.28,.09*i]);}),lg=f.glow(lt,[0,-1,0],1.9,'#ff9a3a',.7),pl=new THREE.PointLight('#ffa050',.4,4.5,1.6);lt.add(pl);pl.position.y=-1;
// 頭：小臉、黑色大眼睛、短短的白髮、羽毛觸角
const hg=new THREE.Group();hg.position.copy(bn(V(0,5.2,.05))[0]);hg.scale.setScalar(.86);b.add(hg);f.head(hg,{raw(x){[[150,1],[362,-1]].forEach(q=>{x.save();x.translate(q[0],140);x.scale(q[1],1);x.fillStyle='rgba(110,96,150,.4)';x.beginPath();x.ellipse(0,0,66,46,.1,0,7);x.fill();x.fillStyle='#0c0814';x.beginPath();x.moveTo(-52,-18);x.quadraticCurveTo(4,-46,48,18);x.quadraticCurveTo(4,40,-52,-18);x.fill();x.fillStyle='#cfe0ff';x.beginPath();x.ellipse(-10,-14,9,7,0,0,7);x.fill();x.strokeStyle='#8a82a8';x.lineWidth=4;x.beginPath();x.moveTo(-50,-46);x.quadraticCurveTo(0,-64,40,-34);x.stroke();x.restore();});x.fillStyle='#8a7aa6';x.beginPath();x.moveTo(226,272);x.quadraticCurveTo(256,262,286,272);x.quadraticCurveTo(256,290,226,272);x.fill();x.fillStyle='#8a82a8';x.beginPath();x.moveTo(256,30);x.lineTo(266,60);x.lineTo(256,90);x.lineTo(246,60);x.fill();}});
f.fur(hg,[[0,.27,-.16,.31,.2,.25,90,.26,.08],[0,-.05,-.3,.28,.25,.12,40,.28,.08]],[WH,AR],rr,0);const AN=[-1,1].map(s=>{const q=new THREE.Group();q.position.set(s*.14,.34,.14);hg.add(q);const c=new THREE.CatmullRomCurve3([V(0,0,0),V(s*.14,.5,.12),V(s*.36,1.1,.02),V(s*.46,1.65,-.22)]);add(new THREE.TubeGeometry(c,16,.022,4,false),IL,q);const P=[];for(let i=2;i<=26;i++){const u=i/26,p=c.getPoint(u),l=.34*Math.sin(Math.PI*Math.pow(u,.7))+.04;[-1,1].forEach(k=>P.push(p.x,p.y-.022,p.z,p.x,p.y+.022,p.z,p.x+k*l,p.y+.12,p.z));}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.computeVertexNormals();add(G,M('#c4bcdc'),q);return q;});
// 蛾翅：眼紋和波浪條紋；上翅、下翅各一對，從背後展開
const wing=lo=>{const[c,x]=cvs(96,128);x.beginPath();x.moveTo(4,121);x.bezierCurveTo(0,70,26,12,82,3);x.bezierCurveTo(99,12,95,52,80,76);x.bezierCurveTo(64,102,30,123,4,121);x.closePath();x.save();x.clip();const gr=x.createLinearGradient(4,121,82,10);gr.addColorStop(0,'#f2eefa');gr.addColorStop(.45,'#c4bdd8');gr.addColorStop(1,'#a29cc0');x.fillStyle=gr;x.fillRect(0,0,96,128);
[[118,'#8a84a8',5],[104,'#eae6f6',4],[92,'#766f98',4],[62,'#9c96ba',5],[48,'#e2dcf0',3]].forEach(q=>{x.strokeStyle=q[1];x.lineWidth=q[2];x.beginPath();for(let i=0;i<=24;i++){const a=-1.75+i/24*2,r=q[0]+Math.sin(i*1.9)*3;x[i?'lineTo':'moveTo'](4+Math.cos(a)*r,121+Math.sin(a)*r);}x.stroke();});x.strokeStyle='rgba(96,88,128,.55)';x.lineWidth=1.5;for(let i=0;i<9;i++){const a=-1.6+i*.16;x.beginPath();x.moveTo(4,121);x.lineTo(4+Math.cos(a)*140,121+Math.sin(a)*140);x.stroke();}
[[60,40,lo?13:17],[34,76,lo?7:9]].forEach(q=>[[1,'#f4f0fc'],[.8,'#4a4468'],[.58,'#9cb4e4'],[.36,'#1c1830'],[.14,'#ffffff']].forEach(k=>{x.fillStyle=k[1];x.beginPath();x.ellipse(q[0],q[1],q[2]*k[0],q[2]*k[0]*.9,-.8,0,7);x.fill();}));x.restore();x.beginPath();x.moveTo(4,121);x.bezierCurveTo(0,70,26,12,82,3);x.bezierCurveTo(99,12,95,52,80,76);x.bezierCurveTo(64,102,30,123,4,121);x.strokeStyle='#6e6790';x.lineWidth=3;x.stroke();const tx=T(c),m=M('#c2bcd0',{map:tx,e:'#1e1c28',em:tx});m.alphaTest=.5;return m;},WM=[wing(0),wing(1)];
const WG=[];[-1,1].forEach(s=>[[0,2.9,3.6,.02,4.4],[1,2.1,2.8,-1.75,4.15]].forEach(q=>{const w=new THREE.Group(),G=new THREE.PlaneGeometry(q[1],q[2],6,6);G.translate(q[1]*.458,q[2]*.445,0);const P=G.attributes.position;for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i);P.setZ(i,-.05*(X*X+Y*Y*.4));}G.computeVertexNormals();const r=new THREE.Group();r.rotation.z=q[3];add(G,WM[q[0]],r);w.add(r);w.position.copy(bn(V(s*.1,q[4],-.24-q[0]*.08))[0]);w.rotation.x=-.2;w.scale.x=s;b.add(w);WG.push({w,s,lo:q[0]});}));
// 鱗粉：64 片合成一個 InstancedMesh，只畫一次
const DU=Array.from({length:64},()=>({s:.035+rr()*.04,a:rr()*6.283,r:.5+rr()*2.1,p:rr(),v:.1+rr()*.12,q:rr()*6.283})),DM=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),BM('#ffffff'),64),dq=new THREE.Object3D();DU.forEach((u,i)=>DM.setColorAt(i,new THREE.Color(['#ffffff','#d8d0ff','#fff0c0'][i%3])));DM.frustumCulled=false;g.add(DM);
f.pack(g,[b,hg,lt,DM,...FL,...AN,...WG.map(q=>q.w),...[aR,aL].flatMap(q=>[q.u,q.w,q.h])]);
b.children.filter(m=>m.isMesh).forEach(m=>{const P=m.geometry.attributes.position,N=m.geometry.attributes.normal,v=V(0,0,0);for(let i=0;i<P.count;i++){const[p,a]=bn(v.fromBufferAttribute(P,i)),c=Math.cos(a),s=Math.sin(a),y=N.getY(i),z=N.getZ(i);P.setXYZ(i,p.x,p.y,p.z);N.setXYZ(i,N.getX(i),y*c-z*s,y*s+z*c);}});
return t=>{b.position.y=2.0+Math.sin(t*1.3)*.14;b.rotation.x=.04;b.rotation.y=.5+Math.sin(t*.4)*.1;hg.rotation.set(-.16+Math.sin(t*.8)*.04,-.35+Math.sin(t*.5)*.18,Math.sin(t*.6)*.06);AN.forEach((q,i)=>{q.rotation.x=Math.sin(t*1.4+i)*.09;q.rotation.z=Math.sin(t*1.1+i*2)*.05;});
WG.forEach(q=>{q.w.rotation.y=q.s*(-.28+Math.sin(t*3.2-q.lo*.6)*.22);q.w.rotation.z=q.s*Math.sin(t*1.6+q.lo)*.04;});
aR.set(V(-.95,3.95+Math.sin(t*1.1)*.05,.62),V(-.8,-.6,-.4));aL.set(V(1.4,4.0+Math.sin(t*1.2)*.07,-.35),V(.3,-1,-.5));lt.position.copy(aR.h.position).add(V(0,-.12,.04));lt.rotation.z=Math.sin(t*1.5)*.09;lt.rotation.x=Math.sin(t*1.2)*.07;
FL.forEach((m,i)=>{m.scale.set(1+.1*Math.sin(t*9+i),.85+.22*Math.sin(t*11+i*2)+.1*Math.sin(t*23+i),1);m.rotation.z=Math.sin(t*6+i)*.1;});lg.scale.setScalar(1.9*(.95+.08*Math.sin(t*13)));pl.intensity=.4+.1*Math.sin(t*11);
DU.forEach((u,i)=>{const p=(t*u.v+u.p)%1,w=u.a+t*.15;dq.position.set(Math.cos(w)*u.r+Math.sin(t*1.4+u.q)*.18,7.9-p*7.1,Math.sin(w)*u.r*.6-.2);dq.rotation.y=t*3+u.q;dq.scale.setScalar(Math.sin(t*4+u.q)>-.7?u.s*1.3*Math.sin(Math.PI*Math.max(.05,p)):0);dq.updateMatrix();DM.setMatrixAt(i,dq.matrix);});DM.instanceMatrix.needsUpdate=true;};});}
// 嬉皮男（v2.6）：中分的銀灰長髮、落腮鬍、圓框紅色太陽眼鏡；敞開領口的花襯衫、串珠項鍊、褪色的喇叭褲；腰帶兩邊的皮槍套各插一把史密斯威森 M36 短管左輪。抽一口手捲菸，再吐出一圈一圈的煙
function buildHippie(){return piece(g=>{pBase(1.02,'#5a3a1e');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#efc6a8'),SKN=f.SKN;
const JN=M('#5f82ac'),JL=M('#8fb0d0'),JD=M('#3f5c82'),BT=M('#8a5a34'),BD=M('#5a3820'),LT=M('#9a5c30'),LD=M('#6a3c1e'),GO=M('#e0b24a'),HR=M('#a39a9c'),HRd=M('#625a60'),HRh=M('#c6c0c4'),BE=M('#4c3a34'),PP=M('#f6f0e2');
// 喇叭褲和麂皮靴
[-1,1].forEach(s=>{cyl(V(s*.2,3.2,0),V(s*.23,1.95,.02),.225,.175,JN);sph(.176,JN,null,[s*.23,1.95,.02]);cyl(V(s*.23,1.95,.02),V(s*.27,.84,.03),.172,.33,JN);ring(V(s*.27,.86,.03),UP,.325,.02,JL);add(new THREE.BoxGeometry(.02,2.2,.02),JD,null,[s*.42,2.05,.02]);add(new THREE.BoxGeometry(.2,.26,.02),JL,null,[s*.23,1.97,.19]);sph(.17,BT,null,[s*.28,.73,.26],[.9,.6,1.6]);add(new THREE.BoxGeometry(.28,.07,.5),BD,null,[s*.28,.64,.24]);});
const B=f.tb([[3.0,.42],[3.3,.42],[3.7,.42],[4.2,.5],[4.6,.55],[4.8,.49],[4.92,.28],[5.0,.14]],[[3.0,.31],[3.3,.31],[3.7,.31],[4.2,.36],[4.6,.34],[4.8,.28],[4.92,.19],[5.0,.13]]);
f.wrap(B,SKN,5.0,3.1,-Math.PI,Math.PI,0,60,20);f.wrap(B,JN,3.4,2.98,-Math.PI,Math.PI,.015,60,5);cyl(V(0,4.85,0),V(0,5.3,-.02),.13,.12,SKN);
// 花襯衫：珊瑚粉底，藍色和桃紅色的五瓣小花
const FW=f.pat(96,96,(x,w)=>{x.fillStyle='#ee8f86';x.fillRect(0,0,w,w);[[12,14,'#2f4fa8'],[44,8,'#a82468'],[76,20,'#2f4fa8'],[28,42,'#fbe3c8'],[60,48,'#2f4fa8'],[90,56,'#a82468'],[10,72,'#a82468'],[42,80,'#2f4fa8'],[74,84,'#fbe3c8']].forEach(q=>{x.fillStyle=q[2];for(let i=0;i<5;i++){const a=i*1.257-.5;x.beginPath();x.arc(q[0]+Math.cos(a)*6.5,q[1]+Math.sin(a)*6.5,4.9,0,7);x.fill();}x.fillStyle='#f6d060';x.beginPath();x.arc(q[0],q[1],3,0,7);x.fill();});},3,2),FS1=FW.clone();FS1.map=FW.map.clone();FS1.map.repeat.set(2,-1);FS1.map.needsUpdate=true;const PKD=M('#b8565c');
const SH=f.tb([[3.22,.5],[3.7,.5],[4.2,.57],[4.6,.62],[4.8,.55],[4.92,.36],[5.02,.22]],[[3.22,.4],[3.7,.39],[4.2,.44],[4.6,.41],[4.8,.35],[4.92,.26],[5.02,.2]]),gp=y=>interp([[3.2,.16],[3.8,.05],[4.1,.06],[4.6,.42],[4.9,.75],[5.0,.8]],y),gq=y=>2*Math.PI-gp(y),pf=(p,y)=>.02*Math.sin(p*5+y*4);
f.wrap(SH,FW,5.0,3.22,gp,gq,pf,72,24);f.wrap(SH,PKD,4.98,3.24,gp,gq,(p,y)=>pf(p,y)-.03,40,10);
[-1,1].forEach(s=>{const P=[];for(let i=0;i<=12;i++){const y=3.24+i*.145,a=s*gp(y);P.push(V(...SH(a,y,pf(a,y)+.005)));}f.tube(P,.022,PKD);const c=add(new THREE.ConeGeometry(.24,.52,3),FS1,null,[s*.33,4.76,.34],[1,1,.28]);c.rotation.set(-.35,s*.3,s*(Math.PI-.75));});
// 胸毛、串珠、和平符號
f.tube([V(-.2,4.9,.2),V(-.16,4.5,.39),V(0,4.2,.44),V(.16,4.5,.39),V(.2,4.9,.2)],.012,BD);for(let i=0;i<11;i++){const a=-1+i*.2,p=V(a*.2,4.42-.22*(1-a*a)+.36*a*a,.42-.1*a*a);sph(.032,[M('#3aa0a0'),M('#d8483a'),GO][i%3],null,p.toArray());}
const pc=new THREE.Group();pc.position.set(0,4.08,.47);b.add(pc);ring(V(0,0,0),V(0,0,1),.1,.018,GO,pc);cyl(V(0,.1,0),V(0,-.1,0),.013,.013,GO,pc);[-1,1].forEach(s=>cyl(V(0,0,0),V(s*.07,-.07,0),.013,.013,GO,pc));
// 腰帶和兩把 M36：短槍管、五發彈巢、胡桃木握把；握把朝前，兩邊各一把
f.wrap(B,LT,3.34,3.16,-Math.PI,Math.PI,.09,60,3);add(new THREE.BoxGeometry(.2,.2,.05),GO,null,[0,3.25,.43]);add(new THREE.BoxGeometry(.1,.1,.06),LD,null,[0,3.25,.435]);
const G1=M('#59616d'),G2=M('#858f9c'),WD=M('#8a4a24'),WDl=M('#b06a38');
const m36=par=>{const q=new THREE.Group();par.add(q);add(new THREE.BoxGeometry(.075,.17,.3),G1,q,[0,0,-.02]);add(new THREE.CylinderGeometry(.095,.095,.18,10),G2,q,[0,-.005,0]).rotation.x=Math.PI/2;for(let i=0;i<5;i++){const a=i*1.257+.3;add(new THREE.BoxGeometry(.03,.03,.13),G1,q,[Math.cos(a)*.092,Math.sin(a)*.092-.005,.03]);}
cyl(V(0,.045,.12),V(0,.045,.36),.04,.036,G1,q);cyl(V(0,-.03,.12),V(0,-.03,.3),.022,.022,G1,q);add(new THREE.BoxGeometry(.02,.045,.07),G2,q,[0,.1,.32]);ring(V(0,-.13,.02),V(1,0,0),.06,.014,G1,q);add(new THREE.BoxGeometry(.03,.11,.05),G2,q,[0,.11,-.17]).rotation.x=-.6;
[[-.1,-.17,.12],[-.2,-.22,.115],[-.3,-.29,.135]].forEach(z=>add(new THREE.BoxGeometry(.1,.15,z[2]),WD,q,[0,z[0],z[1]]).rotation.x=.5);[-1,1].forEach(s=>sph(.028,WDl,q,[s*.052,-.2,-.22]));return q;};
[-1,1].forEach(s=>{const o=new THREE.Group();o.position.set(s*.56,3.06,.08);o.rotation.set(0,Math.PI-s*.5,-s*.1);o.scale.setScalar(1.2);b.add(o);const h=m36(o);h.rotation.x=Math.PI/2;cyl(V(0,-.02,-.02),V(0,-.42,-.02),.135,.085,LT,o);ring(V(0,-.03,-.02),UP,.136,.016,LD,o);ring(V(0,-.42,-.02),UP,.085,.014,LD,o);add(new THREE.BoxGeometry(.2,.2,.05),LD,o,[0,.1,-.1]);sph(.02,GO,o,[0,-.12,-.155]);});
// 手臂：捲到手肘的花袖子
const A=[-1,1].map(s=>{const q=f.ik(b,V(s*.58,4.6,0),.84,.84);sph(.215,FS1,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.74,0),.215,.24,FS1,q.u);ring(V(0,-.74,0),UP,.235,.025,PKD,q.u);cyl(V(0,-.6,0),V(0,-.84,0),.13,.12,SKN,q.u);sph(.122,SKN,q.w);cyl(V(0,0,0),V(0,-.8,0),.12,.085,SKN,q.w);ring(V(0,-.68,0),UP,.1,.024,[LT,M('#3aa0a0')][s>0?1:0],q.w);
const h=q.h;sph(.11,SKN,h,[0,-.1,0],[1,1.15,.65]);for(let i=0;i<4;i++){const x=(i-1.5)*.052,c=s<0&&i>1?.02:.1;cyl(V(x,-.18,0),V(x,-.3,c*.6),.028,.026,SKN,h);cyl(V(x,-.3,c*.6),V(x*.9,-.38,c*1.5),.026,.022,SKN,h);}cyl(V(-s*.08,-.06,.03),V(-s*.07,-.2,.12),.032,.026,SKN,h);return q;});
// 手捲菸：紙捲得有點歪，跟著右手
const cg=new THREE.Group();b.add(cg);cyl(V(0,0,-.07),V(0,0,.26),.02,.034,PP,cg);cyl(V(0,0,.26),V(0,0,.3),.034,.03,M('#6a6468'),cg);sph(.03,BM('#ff7a30'),cg,[0,0,.305]);const s1=f.smoke(cg,[0,.02,.31],4,.3,'#e8e4e0');
// 頭：半瞇的眼睛藏在紅色鏡片後面
const hg=new THREE.Group();hg.position.set(0,5.5,0);b.add(hg);f.head(hg,{raw(x){[[150,1],[362,-1]].forEach(q=>{x.save();x.translate(q[0],144);x.scale(q[1],1);x.fillStyle='#f4e4dc';x.beginPath();x.ellipse(0,4,34,12,0,0,7);x.fill();x.fillStyle='#3a2620';x.beginPath();x.arc(4,3,11,0,7);x.fill();x.lineWidth=7;x.strokeStyle='#4a2e26';x.beginPath();x.moveTo(-42,4);x.quadraticCurveTo(0,-16,42,4);x.stroke();x.strokeStyle='#3c2e2c';x.lineWidth=10;x.beginPath();x.moveTo(-48,-44);x.quadraticCurveTo(4,-64,44,-46);x.stroke();x.restore();});
x.strokeStyle='rgba(150,84,64,.7)';x.lineWidth=5;x.beginPath();x.moveTo(244,206);x.quadraticCurveTo(256,226,272,206);x.stroke();x.fillStyle='#7a3a34';x.beginPath();x.ellipse(256,276,26,11,0,0,7);x.fill();x.fillStyle='#3a1614';x.beginPath();x.ellipse(256,276,13,6,0,0,7);x.fill();}});
add(new THREE.ConeGeometry(.055,.2,5),SKN,hg,[0,-.06,.4],[1,1,.8]).rotation.x=-.25;
// 落腮鬍：從耳朵連到下巴，下巴稍長；八字鬍連著兩邊
add(surf(44,12,(u,v)=>{const a=-1.45+2.9*u,k=f.ss(Math.abs(a),.16,1.15),e0=-.68+.62*k,e=e0+(-1.35-e0)*v,r=1.035+.05*Math.sin(v*Math.PI);return[.372*r*Math.sin(a)*Math.cos(e),.42*r*Math.sin(e)-.03*(1-k)*v,.4*r*Math.cos(a)*Math.cos(e)+.01];}),BE,hg);[[0,.0],[-.09,.02],[.09,.02],[-.17,.05],[.17,.05]].forEach(q=>f.lock(hg,[V(q[0],-.29,.3-q[1]),V(q[0]*.9,-.42,.31-q[1]),V(q[0]*.5,-.58+q[1],.27)],.075,BE));
[-1,1].forEach(s=>f.lock(hg,[V(s*.01,-.145,.385),V(s*.1,-.17,.37),V(s*.16,-.25,.335),V(s*.165,-.34,.3)],.042,BE));
// 圓框太陽眼鏡
const LN=M('#e83a22',{op:.72,e:'#7a1206'});[-1,1].forEach(s=>{const n=V(s*.2,0,1),c=V(s*.148,.015,.4);ring(c,n,.115,.014,GO,hg);f.patch(.2,.2,LN,c.toArray(),n,hg).geometry=new THREE.CircleGeometry(.112,20);f.patch(.05,.03,BM('#ffd8b0'),[s*.148-.035,.055,.415],n,hg);cyl(V(s*.255,.03,.37),V(s*.36,.03,.02),.011,.011,GO,hg);});cyl(V(-.04,.03,.415),V(.04,.03,.415),.013,.013,GO,hg);
// 中分長髮
f.hair(hg,HR,{tilt:.72,wave:.012,back:[[-1.4,.4],[-.9,.46],[-.4,.46],[.08,.47],[.2,.445],[.32,.33]],end:a=>-1.12-.08*Math.sin(a*8),bang:a=>1.18-.22*f.ss(Math.abs(a),.1,.5)-1.1*f.ss(Math.abs(a),.5,1.1),nb:130});
[-1,1].forEach(s=>{f.lock(hg,[V(s*.02,.45,.12),V(s*.24,.37,.2),V(s*.39,.08,.2),V(s*.41,-.4,.2),V(s*.42,-.95,.26)],.1,HRh);f.lock(hg,[V(s*.1,.45,.0),V(s*.36,.28,.12),V(s*.44,-.1,.1),V(s*.46,-.6,.12),V(s*.44,-1.25,.22)],.11,HRd);f.lock(hg,[V(s*.38,.1,.05),V(s*.46,-.4,.02),V(s*.5,-.9,.1),V(s*.46,-1.35,.1)],.1,HR);});f.tube([V(0,.455,.2),V(0,.475,0),V(0,.43,-.2)],.014,HRd,hg);
// O 形煙圈：一圈一圈往前飄、變大、變淡
const OR=[0,1,2].map(()=>{const m=add(new THREE.TorusGeometry(.15,.05,7,26),new THREE.MeshBasicMaterial({color:'#f6f2f4',transparent:true,depthWrite:false,opacity:0}),b);m.renderOrder=16;return m;});
A[1].set(V(.4,3.5,.5),V(1,.1,-.5));f.pack(g,[hg,cg,...OR,A[0].u,A[0].w,A[0].h]);
return t=>{s1(t);const c=t%7,k=f.ss(c,.2,1.1)*(1-f.ss(c,2.1,3));hg.rotation.set(-.04-.1*f.ss(c,2.6,3.2)*(1-f.ss(c,6,6.8)),Math.sin(t*.4)*.08*(1-k),Math.sin(t*.6)*.025);b.rotation.z=Math.sin(t*.7)*.012;
A[0].set(V(-.66,4.35,.82).lerp(V(-.16,4.98,.72),k),V(-1,-.7,-.1));const h=A[0].h;cg.position.set(.05,-.34,.07).applyQuaternion(h.quaternion).add(h.position).lerp(V(-.02,5.29,.5),k);cg.rotation.set(-.1-.15*k,-.6+.45*k,0);
OR.forEach((m,i)=>{const u=(c-3-i*.75)/2.4;m.visible=u>0&&u<1;if(!m.visible)return;m.position.set(.02+Math.sin(t*1.5+i)*.03*u,5.3+u*.38,.52+u*1.5);m.rotation.set(-.12,0,t*.4);m.scale.setScalar(.5+u*1.9);m.material.opacity=.85*Math.min(1,u*6)*(1-u*u);});};});}
// 縱火犯（v2.6）：往後撥的橘色短髮、疲憊的紅褐色眼睛，口鼻罩著畫了骷髏下半臉的黑面罩；黑色皮衣背後是機車黨的大布章。右手點著打火機，左手提著紅色汽油桶
function buildArsonist(){return piece(g=>{pBase(1.08,'#5a1c12');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f2cdb8'),SKN=f.SKN;
const K=M('#17161b'),K1=M('#2c2a32'),K2=M('#4a4753'),PT=M('#25252d'),SV=M('#c2c7cf'),HR=M('#bc4a1e'),HL=M('#dc6e34'),HD=M('#8a3212'),RD=M('#c8241c'),RDd=M('#8c1612'),YE=M('#f0c030');
[-1,1].forEach(s=>{cyl(V(s*.2,3.2,0),V(s*.25,1.95,.04),.215,.17,PT);sph(.172,PT,null,[s*.25,1.95,.04]);add(new THREE.BoxGeometry(.2,.28,.04),K2,null,[s*.25,1.98,.2]);cyl(V(s*.25,1.95,.04),V(s*.29,1.2,0),.17,.155,PT);cyl(V(s*.29,1.36,0),V(s*.3,.84,.01),.185,.165,K);for(let k=0;k<4;k++)add(new THREE.BoxGeometry(.17,.022,.03),SV,null,[s*.295,1.26-k*.1,.175]);sph(.18,K,null,[s*.3,.82,.15],[.92,.65,1.6]);add(new THREE.BoxGeometry(.33,.12,.62),K1,null,[s*.3,.67,.12]);});
const B=f.tb([[3.0,.42],[3.2,.43],[3.6,.36],[4.0,.4],[4.3,.46],[4.6,.5],[4.8,.45],[4.92,.28],[5.0,.16]],[[3.0,.32],[3.2,.33],[3.6,.28],[4.0,.33],[4.3,.4],[4.6,.35],[4.8,.28],[4.92,.2],[5.0,.15]]);
f.wrap(B,K1,5.0,3.1,-Math.PI,Math.PI,0,60,22);f.wrap(B,PT,3.3,2.98,-Math.PI,Math.PI,.02,60,4);f.wrap(B,K,3.36,3.22,-Math.PI,Math.PI,.045,60,2);add(new THREE.BoxGeometry(.18,.14,.04),SV,null,[0,3.29,.39]);
// 皮衣：敞開、銀色粗拉鍊、肩線和袖子的縫線；背後三段式布章
const J=f.tb([[3.0,.56],[3.4,.54],[3.9,.56],[4.4,.63],[4.66,.65],[4.82,.56],[4.94,.4],[5.02,.3]],[[3.0,.44],[3.4,.42],[3.9,.45],[4.4,.5],[4.66,.46],[4.82,.39],[4.94,.32],[5.02,.28]]),gp=y=>interp([[3.0,.62],[3.6,.46],[4.4,.42],[4.8,.5],[5.02,.6]],y),gq=y=>2*Math.PI-gp(y),pf=(p,y)=>.018*Math.sin(p*5+y*4)+.01*Math.sin(y*13);
f.wrap(J,K1,5.0,3.0,gp,gq,pf,72,26);f.wrap(J,K,4.98,3.02,gp,gq,(p,y)=>pf(p,y)-.03,48,12);f.wrap(J,K,3.14,2.98,gp,gq,.03,60,3);
[-1,1].forEach(s=>{const P=[];for(let i=0;i<=26;i++){const y=3.02+i*.074,a=s*gp(y);P.push(V(...J(a,y,pf(a,y)+(i%2?.02:0))));}f.tube(P,.026,SV,null,60);f.wrap(J,K2,4.95,4.2,y=>s*(gp(y)+.04),y=>s*(gp(y)+interp([[4.2,.05],[4.5,.5],[4.65,.36],[4.95,.45]],y)),.045,10,12);f.tube([V(...J(s*1.15,3.05,.035)),V(...J(s*1.2,3.9,.035)),V(...J(s*1.3,4.5,.035))],.013,K2);f.tube([V(...J(s*.75,3.5,.04)),V(...J(s*1.05,3.72,.04))],.02,SV);});
f.wrap(J,f.pat(192,176,x=>{x.fillStyle='#2c2a32';x.fillRect(0,0,192,176);const bar=(y,h,a,txt,sz)=>{x.save();x.beginPath();x.moveTo(12,y+a);x.quadraticCurveTo(96,y-a,180,y+a);x.lineTo(172,y+h+a);x.quadraticCurveTo(96,y+h-a,20,y+h+a);x.closePath();x.fillStyle='#f2e6cc';x.fill();x.lineWidth=4;x.strokeStyle='#d8501c';x.stroke();x.fillStyle='#16141a';x.font='900 '+sz+'px sans-serif';x.textAlign='center';x.textBaseline='middle';[...txt].forEach((c,i,A)=>{const u=(i+.5)/A.length,X=26+u*140;x.fillText(c,X,y+h/2+a-2*a*(1-(2*u-1)*(2*u-1)));});x.restore();};
bar(10,30,7,'ASH RIDERS',25);
[['#b8260e',1],['#f0701c',.8],['#ffc23a',.58]].forEach(q=>{x.fillStyle=q[0];x.beginPath();x.moveTo(96-50*q[1],124);for(let i=0;i<=8;i++){const X=96+(i-4)*13*q[1];x.lineTo(X,124-(i%2?34:66+10*Math.cos(i-4))*q[1]);}x.lineTo(96+50*q[1],124);x.fill();});
x.fillStyle='#f6efe0';x.beginPath();x.ellipse(96,96,27,24,0,0,7);x.fill();x.fillRect(80,108,32,20);x.fillStyle='#16141a';[-1,1].forEach(s=>{x.beginPath();x.ellipse(96+s*11,97,7.5,8.5,0,0,7);x.fill();});x.beginPath();x.moveTo(96,104);x.lineTo(91,112);x.lineTo(101,112);x.fill();for(let i=0;i<5;i++)x.fillRect(82+i*6.6,115,2,12);
x.strokeStyle='#c2c7cf';x.lineWidth=6;[-1,1].forEach(s=>{x.beginPath();x.moveTo(96+s*34,136);x.lineTo(96+s*64,104);x.stroke();x.beginPath();x.arc(96+s*66,102,7,0,7);x.stroke();});bar(142,24,-3,'M.C.',22);},1,1,{e:'#241f1c'}),4.72,3.2,Math.PI-.95,Math.PI+.95,.035,40,22);
// 帽兜堆在脖子後面、黑色高領
add(surf(54,14,(u,v)=>{const a=.75+u*(2*Math.PI-1.5),bk=.5-.5*Math.cos(a),q=v*Math.PI*1.2,R0=.36+.03*bk,tk=.1+.11*bk;return[(R0+tk*Math.sin(q))*1.15*Math.sin(a),4.96+.1*bk+tk*1.1*Math.cos(q),(R0+tk*Math.sin(q)*1.2)*Math.cos(a)-.03];}),K2);cyl(V(0,4.8,.01),V(0,5.26,.02),.24,.215,K);[4.94,5.03,5.12].forEach((y,i)=>ring(V(0,y,.015),V(0,1,(i-1)*.15),.225,.026,K1));
// 手臂：皮衣袖子、露指手套
const A=[-1,1].map(s=>{const q=f.ik(b,V(s*.62,4.6,0),.86,.84);sph(.225,K1,q.u);cyl(V(0,0,0),V(0,-.86,0),.215,.195,K1,q.u);sph(.197,K1,q.w);cyl(V(0,0,0),V(0,-.76,0),.195,.17,K1,q.w);[[q.u,-.35,.212],[q.u,-.62,.207],[q.w,-.3,.19]].forEach(z=>ring(V(0,z[1],0),UP,z[2],.016,K2,z[0]));cyl(V(0,-.66,0),V(0,-.78,0),.182,.18,K,q.w);f.tube([V(s*.17,-.1,.08),V(s*.175,-.72,.06)],.014,SV,q.w,6);
const h=q.h;cyl(V(0,.08,0),V(0,-.06,0),.1,.095,K,h);sph(.115,K,h,[0,-.1,0],[1,1.1,.75]);for(let i=0;i<4;i++){const x=(i-1.5)*.056;cyl(V(x,-.17,0),V(x,-.24,.05),.034,.032,K,h);cyl(V(x,-.24,.05),V(x,-.22,.15),.029,.025,SKN,h);}cyl(V(-s*.09,-.08,.04),V(-s*.06,-.12,.16),.034,.028,SKN,h);return q;});
// 打火機：掀蓋的銀色金屬殼，火苗一直在晃
const lt=new THREE.Group();b.add(lt);add(new THREE.BoxGeometry(.17,.26,.1),SV,lt);add(new THREE.BoxGeometry(.172,.02,.102),K2,lt,[0,.06,0]);add(new THREE.BoxGeometry(.1,.09,.07),K2,lt,[0,.17,0]);const ld=add(new THREE.BoxGeometry(.17,.14,.1),SV,lt,[-.15,.16,0]);ld.rotation.z=1.1;
const FL=[[.085,.38,'#ff6a1a'],[.058,.28,'#ffb030'],[.032,.17,'#fff4c8']].map((q,i)=>{const G=new THREE.ConeGeometry(q[0],q[1],7);G.translate(0,q[1]/2,0);return add(G,BM(q[2]),lt,[0,.19,.025*i]);}),lg=f.glow(lt,[0,.36,.05],1.1,'#ff8a2a',.75);
// 汽油桶：紅色鐵桶，兩面壓出 X 形的凸紋、三根提把、黃色的蓋子和彎嘴；原點在提把中間
const gc=new THREE.Group();b.add(gc);const cn=new THREE.Group();cn.position.y=-.66;gc.add(cn);add(new THREE.BoxGeometry(.3,.86,.74),RD,cn);add(new THREE.BoxGeometry(.24,.94,.66),RD,cn);[-1,1].forEach(s=>{const n=add(new THREE.BoxGeometry(.03,.05,.92),RDd,cn,[s*.155,0,0]);n.rotation.x=.85;add(new THREE.BoxGeometry(.034,.05,.92),RDd,cn,[s*.155,0,0]).rotation.x=-.85;f.patch(.52,.2,f.tag(64,24,x=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,64,24);x.fillStyle='#b01c14';x.font='900 15px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GASOLINE',32,13,60);},{e:'#2a2420'}),[s*.176,0,0],V(s,0,0),cn);});
[-.08,0,.08].forEach(x=>f.tube([V(x,-.21,-.2),V(x,-.01,-.14),V(x,-.01,.14),V(x,-.21,.2)],.02,RDd,gc,10));cyl(V(0,-.2,.28),V(0,-.08,.32),.07,.07,YE,gc);f.tube([V(0,-.1,.31),V(0,.06,.36),V(0,.12,.52),V(0,.06,.64)],.035,K,gc,10);
// 頭：皺著眉的疲憊眼神；面罩蓋到鼻樑
const hg=new THREE.Group();hg.position.set(0,5.52,.02);b.add(hg);f.head(hg,{iris:['#5a1e16','#a8442c','#e09068'],lip:['#b86a5a','#7a3a30'],brow:'#9a4218',lid:7,under:1,open:.62,blush:'rgba(220,120,90,.15)',smoke:'rgba(110,50,46,.42)',draw(x){x.strokeStyle='#9a4218';x.lineWidth=13;[[150,1],[362,-1]].forEach(q=>{x.beginPath();x.moveTo(q[0]-q[1]*52,94);x.quadraticCurveTo(q[0],70,q[0]+q[1]*54,112);x.stroke();});x.strokeStyle='rgba(130,66,50,.8)';x.lineWidth=4;x.beginPath();x.moveTo(240,96);x.lineTo(246,122);x.moveTo(272,96);x.lineTo(266,122);x.stroke();}});
const mk=(a0,a1,mt,n)=>add(surf(n,16,(u,v)=>{const a=a0+(a1-a0)*u,c=Math.cos(a),fr=Math.max(0,c),e0=-.22+.07*Math.exp(-a*a/.03)-.12*(1-fr),e=e0+(-1.32-e0)*v,ns=.05*Math.exp(-a*a/.02)*Math.max(0,1-v*2.6);return[.395*Math.sin(a)*Math.cos(e),.43*Math.sin(e),(.415+ns)*c*Math.cos(e)+.005];}),mt,hg);
mk(1.2,2*Math.PI-1.2,K,48);mk(-1.22,1.22,f.pat(256,160,x=>{x.fillStyle='#17161b';x.fillRect(0,0,256,160);x.fillStyle='#e8dfca';x.beginPath();x.moveTo(40,6);x.lineTo(216,6);x.quadraticCurveTo(226,30,204,44);x.quadraticCurveTo(180,50,186,70);x.lineTo(206,74);x.quadraticCurveTo(206,118,172,150);x.lineTo(84,150);x.quadraticCurveTo(50,118,50,74);x.lineTo(70,70);x.quadraticCurveTo(76,50,52,44);x.quadraticCurveTo(30,30,40,6);x.fill();
for(let i=0;i<60;i++){x.fillStyle=i%2?'rgba(150,130,100,.35)':'rgba(255,255,250,.5)';x.fillRect(50+(i*37)%156,8+(i*53)%138,4+i%5,3);}
x.fillStyle='#17161b';[-1,1].forEach(s=>{x.beginPath();x.moveTo(128+s*3,12);x.quadraticCurveTo(128+s*26,20,128+s*17,48);x.quadraticCurveTo(128+s*6,46,128+s*3,12);x.fill();});x.fillRect(70,60,116,44);
for(let r=0;r<2;r++)for(let i=0;i<8;i++){x.fillStyle=i%2?'#fbf6e6':'#efe6d0';x.beginPath();x.ellipse(79+i*14,r?93:71,6.4,10.5,0,0,7);x.fill();}x.strokeStyle='#17161b';x.lineWidth=3;x.beginPath();x.moveTo(62,82);x.lineTo(194,82);x.stroke();},1,1,{e:'#1c1a16'}),44);
// 頭髮：底層短髮，一束一束從額頭往後撥
f.hair(hg,HR,{tilt:.62,wave:.015,back:[[-.6,.34],[-.35,.4],[0,.46],[.2,.445],[.32,.33]],end:a=>-.36-.06*Math.sin(a*9),bang:a=>.98-.62*f.ss(Math.abs(a),.45,1.12),nb:90});
for(let i=0;i<13;i++){const q=(i-6)/6,x=q*.36,e=Math.sqrt(1-q*q*.8),m=[HR,HL,HR,HD][i%4],d=.03*((i*5)%3);f.lock(hg,[V(x-.03,.24+.1*e,.37*e+.03),V(x+.02,.36+.15*e+d,.24*e),V(x*1.1+.06,.3+.2*e+d,-.12),V(x*1.15+.05,.12+.06*e,-.4*e-.04),V(x*1.1+(i%2?.04:-.03),-.2-(i%3)*.06,-.4*e-.05)],.085,m,.7);}
[-1,1].forEach(s=>{f.lock(hg,[V(s*.24,.34,.26),V(s*.41,.2,.3),V(s*.43,-.08,.3),V(s*.36,-.32,.36),V(s*.43,-.52,.36)],.07,HR);f.lock(hg,[V(s*.34,.25,.1),V(s*.46,-.05,.12),V(s*.42,-.34,.12),V(s*.5,-.55,.14)],.085,s>0?HL:HD);f.lock(hg,[V(s*.33,.2,-.14),V(s*.46,-.1,-.12),V(s*.4,-.42,-.14),V(s*.47,-.6,-.1)],.09,HR);});
A[0].set(V(-.6,4.62,.92),V(-1,-.9,-.1));lt.position.set(0,-.02,0).add(A[0].h.position).add(V(.02,.1,.14));lt.rotation.set(0,.25,.06);A[1].set(V(.94,3.05,.16),V(.7,0,-1));const pv=V(0,-.22,.04).applyQuaternion(A[1].h.quaternion).add(A[1].h.position);gc.position.copy(pv);
f.pack(g,[hg,lt,gc,...FL]);return t=>{hg.rotation.set(.04+Math.sin(t*.8)*.02,-.1+Math.sin(t*.45)*.2,0);gc.rotation.x=Math.sin(t*1.3)*.07;gc.rotation.z=Math.sin(t*.9)*.03;FL.forEach((m,i)=>{m.scale.set(1+.12*Math.sin(t*9+i),.9+.2*Math.sin(t*12+i*2)+.1*Math.sin(t*23+i),1);m.rotation.z=.05+Math.sin(t*6+i)*.12;});lg.scale.setScalar(1.1*(.95+.1*Math.sin(t*13)));};});}
// 咒術師（v2.6）：漆黑的纖維狀身體飄在半空，戴著日本能劇的小面（眼縫透出紅光、墨色的眉、微張的紅唇）；肩膀、腰和手臂纏滿寫著咒文的繃帶，鬆開的長帶子像活的一樣在空中游動，周圍是紅色的咒力
function buildSorcerer(){return piece(g=>{pBase(1.1,'#3a0c14');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f4eee0');let _s=83;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const DK=f.pat(64,64,x=>{x.fillStyle='#2a2329';x.fillRect(0,0,64,64);for(let i=0;i<44;i++){x.strokeStyle=['#140f13','#453a42','#1c161b','#5a2028'][i%9===8?3:i%3];x.lineWidth=2;x.beginPath();const X=(i*23)%64;x.moveTo(X,0);x.bezierCurveTo(X+6,20,X-6,42,X+2,64);x.stroke();}},3,1),C=M('#241d23'),CL=M('#40353d'),BN=M('#e6dcc4'),BS=M('#a89a80'),RE=BM('#ff2838');
const KJ='急急如律令臨兵闘者皆陣列在前呪封縛怨滅鬼';
// 繃帶的布：直排給飄動的長帶子（字的上方朝帶子的根部），橫排給纏在身上的
const cloth=(x,w,h)=>{x.fillStyle='#e6dcc4';x.fillRect(0,0,w,h);for(let i=0;i<w/5;i++){x.fillStyle=['rgba(160,140,104,.3)','rgba(255,250,236,.5)','rgba(120,90,70,.22)'][i%3];x.fillRect((i*67)%w,(i*29)%h,8+i%11,2);}},STR=(()=>{const[c,x]=cvs(640,32);cloth(x,640,32);x.font='900 27px "DotGothic16",serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1a1214';for(let i=0;i<20;i++){if(i%5>2)continue;x.save();x.translate(34+i*31,16);x.rotate(-Math.PI/2);x.fillText(KJ[i%KJ.length],0,1);x.restore();}const t=T(c);t.wrapS=THREE.RepeatWrapping;return M('#ffffff',{map:t,e:'#2a241c'});})();
const HZ=(rx,o)=>f.pat(256,32,(x,w,h)=>{cloth(x,w,h);x.font='900 25px "DotGothic16",serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1a1214';for(let i=0;i<8;i++)if((i+o)%4<2)x.fillText(KJ[(i*3+o)%KJ.length],18+i*32,17);x.fillStyle='rgba(70,40,36,.75)';x.fillRect(0,0,w,2);x.fillRect(0,30,w,2);},rx,1,{e:'#1e1a14'}),H1=HZ(2,0),H2=HZ(2,5),H3=HZ(1,9);
// 身體、破爛的寬褲、垂下的腳尖
const B=f.tb([[2.8,.38],[3.2,.33],[3.6,.34],[4.1,.5],[4.5,.58],[4.75,.52],[4.92,.28],[5.15,.15]],[[2.8,.3],[3.2,.25],[3.6,.26],[4.1,.36],[4.5,.36],[4.75,.28],[4.92,.2],[5.15,.14]]);f.wrap(B,DK,5.15,2.8,-Math.PI,Math.PI,0,48,20);
[[-1,.05],[1,-.12]].forEach(q=>{const s=q[0],z=q[1],Kn=V(s*.3,1.95,.12+z),An=V(s*.24,1.16,z-.1);cyl(V(s*.2,2.95,0),Kn,.28,.35,C);sph(.35,C,null,Kn.toArray());cyl(Kn,An,.35,.13,C);cyl(An,V(s*.22,.92,z-.02),.1,.08,CL);sph(.1,CL,null,[s*.22,.86,z+.04],[.8,1.4,1]);cyl(V(s*.22,.82,z+.06),V(s*.22,.62,z+.14),.07,.02,CL);for(let i=0;i<7;i++){const a=i*.9+s,p=V(Kn.x+Math.sin(a)*.3,1.75,Kn.z+Math.cos(a)*.3);f.lock(b,[p,V(p.x+Math.sin(a)*.1,1.45,p.z+Math.cos(a)*.08),V(p.x+Math.sin(a)*.04,1.05+rr()*.2,p.z-.05)],.1,i%2?C:CL);}for(let k=0;k<3;k++)ring(V(An.x+(Kn.x-An.x)*k*.07,An.y+k*.06,An.z+(Kn.z-An.z)*k*.07),UP,.135+k*.02,.03,BN);});
// 肩膀的繃帶：一層一層堆成斗篷；腰上也纏著
const S=f.tb([[3.95,.66],[4.2,.72],[4.5,.75],[4.72,.66],[4.9,.46],[5.05,.33],[5.2,.27]],[[3.95,.46],[4.2,.52],[4.5,.54],[4.72,.47],[4.9,.38],[5.05,.31],[5.2,.26]]),W=f.tb([[2.5,.5],[2.9,.48],[3.2,.41],[3.6,.39]],[[2.5,.42],[2.9,.4],[3.2,.34],[3.6,.32]]),full=[-Math.PI,Math.PI];
f.wrap(S,BS,5.16,p=>4.12+.1*Math.sin(p*2+1),...full,-.02,60,12);[[4.42,.3,.16,.4,H1,.0],[4.62,.28,-.14,1.2,H2,.035],[4.8,.26,.12,2.6,H3,.05],[4.96,.22,-.08,.2,H2,.06],[5.1,.18,.06,1.5,H3,.05],[4.28,.24,-.12,2.2,H3,.02]].forEach(q=>{f.wrap(S,q[4],p=>q[0]+q[2]*Math.sin(p+q[3])+q[1]/2,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2,...full,q[5]+.02,60,4);f.wrap(S,BS,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2+.02,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2-.03,...full,q[5],60,2);});
[[3.42,.26,.12,0,H2],[3.18,.28,-.16,.8,H1],[2.92,.3,.2,2,H3],[2.68,.28,-.12,1.4,H2]].forEach((q,i)=>{f.wrap(W,q[4],p=>q[0]+q[2]*Math.sin(p+q[3])+q[1]/2,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2,...full,.03+(i%2)*.03,54,4);f.wrap(W,BS,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2+.02,p=>q[0]+q[2]*Math.sin(p+q[3])-q[1]/2-.03,...full,.01+(i%2)*.03,54,2);});
// 手臂：乾枯的黑色纖維、細長的手指
const A=[-1,1].map(s=>{const q=f.ik(b,V(s*.64,4.48,0),.88,.9);sph(.2,C,q.u);cyl(V(0,0,0),V(0,-.88,0),.17,.13,C,q.u);sph(.14,CL,q.w);cyl(V(0,0,0),V(0,-.4,0),.135,.15,C,q.w);cyl(V(0,-.4,0),V(0,-.9,0),.15,.08,C,q.w);for(let i=0;i<6;i++){const a=i*1.047,X=Math.sin(a),Z=Math.cos(a);f.tube([V(X*.17,-.05,Z*.17),V(X*.165,-.45,Z*.165),V(X*.13,-.85,Z*.13)],.026,i%2?CL:M('#5c2028'),q.u,8);f.tube([V(X*.13,-.02,Z*.13),V(X*.155,-.4,Z*.155),V(X*.08,-.88,Z*.08)],.024,i%2?CL:C,q.w,8);}[-.32,-.42,-.52,-.62].forEach((y,i)=>ring(V(0,y,0),V((i%2-.5)*.4,1,.1),.155-i*.008,.042,i%2?BN:BS,q.w));
const h=q.h;sph(.1,C,h,[0,-.08,0],[1,1.2,.6]);for(let i=0;i<4;i++){const x=(i-1.5)*.06;f.tube([V(x,-.14,0),V(x*1.5,-.3,.04),V(x*1.6,-.42,.13)],.026,CL,h,8);add(new THREE.ConeGeometry(.024,.12,5),C,h,[x*1.6,-.46,.16]).rotation.x=2.5;}f.tube([V(-s*.08,-.05,.02),V(-s*.16,-.16,.08),V(-s*.15,-.27,.15)],.026,CL,h,8);return q;});
A[0].set(V(-1.0,3.15,.42),V(-1,0,-.5));A[1].set(V(1.02,3.2,.36),V(1,0,-.5));
// 頭：包著繃帶，正面是能面
const hg=new THREE.Group();hg.position.set(0,5.58,.04);b.add(hg);sph(.38,C,hg,[0,0,-.04],[.95,1.1,.95]);const HB=(p,y,d)=>{const r=Math.sqrt(Math.max(.02,1-(y/.5)*(y/.5)));return[(.4+(d||0))*r*Math.sin(p),y,(.41+(d||0))*r*Math.cos(p)-.05];};DEF=hg;f.wrap(HB,BS,.47,-.4,0,2*Math.PI,0,48,16);[[.34,.2,.08,1],[.18,.2,-.07,0],[.0,.2,.08,2],[-.17,.2,-.06,.6],[-.32,.16,.05,1.6]].forEach((q,i)=>f.wrap(HB,i%2?H3:H2,p=>q[0]+q[2]*Math.sin(p+q[3])+.1,p=>q[0]+q[2]*Math.sin(p+q[3])-.09,.7,2*Math.PI-.7,.02,44,4));DEF=b;
const FM=f.tag(256,288,x=>{const gr=x.createLinearGradient(0,0,0,288);gr.addColorStop(0,'#f4ead4');gr.addColorStop(.5,'#fffaf0');gr.addColorStop(1,'#eadcc2');x.fillStyle=gr;x.fillRect(0,0,256,288);x.lineCap='round';
x.fillStyle='#1c1416';x.beginPath();x.moveTo(0,0);x.lineTo(256,0);x.lineTo(256,84);x.quadraticCurveTo(206,34,128,26);x.quadraticCurveTo(50,34,0,84);x.fill();x.strokeStyle='#1c1416';x.lineWidth=4;[-1,1].forEach(s=>{x.beginPath();x.moveTo(128+s*84,56);x.quadraticCurveTo(128+s*94,120,128+s*88,180);x.stroke();});
[-1,1].forEach(s=>{const g2=x.createRadialGradient(128+s*40,76,2,128+s*40,76,20);g2.addColorStop(0,'rgba(40,30,34,.85)');g2.addColorStop(1,'rgba(40,30,34,0)');x.fillStyle=g2;x.save();x.translate(0,38);x.scale(1,.5);x.beginPath();x.arc(128+s*40,76,24,0,7);x.fill();x.restore();
x.save();x.translate(128+s*40,134);x.scale(s,1);x.fillStyle='rgba(150,110,90,.35)';x.beginPath();x.ellipse(0,-4,30,15,0,0,7);x.fill();x.fillStyle='#0e0809';x.beginPath();x.moveTo(-27,3);x.quadraticCurveTo(0,-13,29,-2);x.quadraticCurveTo(4,12,-27,3);x.fill();x.fillStyle='#ff2a36';x.beginPath();x.ellipse(1,0,11,5,0,0,7);x.fill();x.restore();});
x.strokeStyle='rgba(150,110,86,.75)';x.lineWidth=4;x.beginPath();x.moveTo(112,178);x.quadraticCurveTo(128,190,144,178);x.stroke();x.fillStyle='#b01c26';x.beginPath();x.moveTo(98,212);x.quadraticCurveTo(116,196,128,203);x.quadraticCurveTo(140,196,158,212);x.quadraticCurveTo(128,242,98,212);x.fill();x.fillStyle='#120a0c';x.beginPath();x.moveTo(104,212);x.quadraticCurveTo(128,206,152,212);x.quadraticCurveTo(128,225,104,212);x.fill();
x.strokeStyle='rgba(70,40,34,.8)';x.lineWidth=2;x.beginPath();x.moveTo(176,60);x.lineTo(170,92);x.lineTo(182,112);x.lineTo(178,124);x.stroke();x.strokeStyle='#a01a24';x.lineWidth=4;x.beginPath();x.moveTo(86,142);x.lineTo(84,186);x.moveTo(172,142);x.lineTo(175,172);x.stroke();},{e:'#2c2620'});
add(new THREE.SphereGeometry(.45,40,32,Math.PI/2-1.12,2.24,.35,2.4),FM,hg,[0,-.02,.02],[.88,1.12,.96]);add(new THREE.ConeGeometry(.055,.2,5),M('#fff8ea'),hg,[0,-.07,.455],[1,1,.6]).rotation.x=-.2;const eg=[-1,1].map(s=>f.glow(hg,[s*.15,.035,.5],.3,'#ff2030',.8));
// 飄動的長帶子：肩膀往上、往兩旁，腰上往下繞
const rb=(P,w,ph,o)=>Object.assign({P:P.map(q=>V(...q)),w:u=>w*1.25*(u>.94?(1-u)*12+.28:1),ph,rep:.75,amp:.2,fr:1.15,tw:.45,n:30},o||{}),fl=f.flow(b,STR,[
rb([[-.45,4.75,-.1],[-1.0,5.0,-.35],[-1.6,5.5,-.3],[-1.75,6.2,-.1],[-1.4,6.6,.05],[-1.05,6.5,.1]],.14,0),
rb([[.5,4.8,-.1],[1.1,4.95,-.3],[1.7,4.85,-.2],[2.2,5.2,.1],[2.35,5.7,.2]],.13,1.7),
rb([[.55,4.55,.2],[1.15,4.75,.35],[1.75,4.3,.45],[1.95,3.6,.4],[1.75,2.9,.35],[1.9,2.4,.3]],.16,3.1),
rb([[-.4,3.4,.2],[-1.1,3.85,.3],[-1.7,3.5,.4],[-1.75,2.7,.5],[-1.3,2.15,.6],[-.75,2.3,.7]],.16,4.4),
rb([[.35,3.3,.2],[.95,3.4,.5],[1.35,2.8,.65],[1.25,2.1,.7],[1.0,1.5,.8],[1.25,1.0,.85]],.16,5.2),
rb([[.12,3.25,.4],[.2,2.7,.6],[.05,2.1,.7],[-.3,1.6,.75],[-.85,1.3,.85],[-1.45,1.25,.75]],.17,.8),
rb([[-.1,3.2,.38],[-.15,2.6,.55],[.1,2.0,.62],[.2,1.5,.6],[.1,1.05,.7]],.15,2.4,{amp:.12}),
rb([[0,3.3,-.35],[-.5,2.9,-.8],[-1.1,2.8,-.8],[-1.5,3.3,-.6],[-1.6,4.0,-.6]],.15,3.8),
rb([[.1,4.6,-.45],[.5,5.2,-.9],[.2,5.9,-1.05],[.6,6.6,-.8],[1.2,6.9,-.5]],.13,5.9)]);
// 紅色咒力：碎片和一閃一閃的裂痕
const N=44,SD=Array.from({length:N},()=>({a:rr()*6.283,r:.8+rr()*1.4,y:rr(),v:.05+rr()*.08,s:.02+rr()*.035})),SM=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),RE,N),dq=new THREE.Object3D();SM.frustumCulled=false;g.add(SM);
const ZG=Array.from({length:7},(_,i)=>{const a=i*.9+.4,r=1.05+(i%3)*.28,y=1.0+(i*1.37)%5,P=[];for(let k=0;k<6;k++)P.push(V(Math.sin(a+k*.13)*r+(rr()-.5)*.2,y+(k-2.5)*.1+(rr()-.5)*.28,Math.cos(a+k*.13)*r+(rr()-.5)*.2));const q=new THREE.Group();g.add(q);for(let k=0;k<5;k++)cyl(P[k],P[k+1],.02+.014*(2-Math.abs(k-2)),.02+.014*(2-Math.abs(k-1.5)),RE,q);return q;});
f.pack(g,[b,hg,fl.m,SM,...ZG]);return t=>{b.position.y=.3+Math.sin(t*1.1)*.1;b.rotation.x=.06;b.rotation.z=Math.sin(t*.6)*.025;hg.rotation.set(.06+Math.sin(t*.5)*.04,Math.sin(t*.37)*.16,.1+Math.sin(t*.43)*.08);fl.tick(t);eg.forEach(m=>m.material.opacity=.65+.25*Math.sin(t*3.1));ZG.forEach((q,i)=>{q.visible=Math.sin(t*(2.1+i*.37)+i*2.3)>.35;});
SD.forEach((u,i)=>{const p=(t*u.v+u.y)%1,w=u.a+t*.22;dq.position.set(Math.sin(w)*u.r,.7+p*6,Math.cos(w)*u.r*.85);dq.rotation.set(w*3,t+i,0);dq.scale.set(u.s*Math.sin(Math.PI*p)+.001,u.s*2.4*Math.sin(Math.PI*p)+.001,u.s*Math.sin(Math.PI*p)+.001);dq.updateMatrix();SM.setMatrixAt(i,dq.matrix);});SM.instanceMatrix.needsUpdate=true;};});}
// 大天使加百列（v2.6）：天使和肉體變異的結合。白熾的光環上長滿流血的眼睛，外面是斷裂焦黑的第二圈；一對巨大的黑翼從翻開的血肉裡長出來，羽毛尖端還在滲血；灰色長袍底下垂著肉鬚，腹部裂開一隻直立的巨眼；漆黑的臉上只有一點青光，雙手合十
function buildGabriel(){return piece(g=>{pBase(1.4,'#3a0a1c');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#3a1418');let _s=41;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const RW=M('#7c141e',{e:'#180204'}),RD=M('#5c0e16'),RK=M('#2a0a10'),FL=M('#a4404a',{e:'#180406'}),SC=M('#f6ece0',{e:'#4a4440'}),IR=M('#a80e16',{e:'#4a0206'}),PU=BM('#0a0406'),TE=M('#efe4cc'),VO=M('#0e080c'),CY=BM('#58fff0'),BK=M('#2a2730'),BK2=M('#45404c'),BK3=M('#1a171f'),BR=M('#86121c',{e:'#240204'});
// 瓦礫底座
for(let i=0;i<20;i++){const a=rr()*6.283,r=.2+rr()*.95,s=.16+rr()*.22,m=add(new THREE.BoxGeometry(s*1.5,s,s*1.1),[M('#565a6a'),M('#3a3c48'),M('#7c8292'),RD][i%4],g,[Math.sin(a)*r,.62+(1-r)*.22,Math.cos(a)*r]);m.rotation.set(rr()*2,rr()*3,rr()*2);}
// 眼睛：往 dir 看，lid 是翻開的眼瞼；回傳會轉動的虹膜
const eye=(par,p,r,dir,vert)=>{const o=new THREE.Group(),q=new THREE.Group();o.position.set(...p);o.quaternion.setFromUnitVectors(V(0,0,1),dir.clone().normalize());if(vert)o.rotateZ(Math.PI/2);par.add(o);sph(r,SC,o,[0,0,0],[1.2,.92,.8]);o.add(q);sph(r*.6,IR,q,[0,0,r*.42],[1,1,.75]);sph(r*.32,PU,q,[0,0,r*.72],[1,1.2,.55]);sph(r*.1,BM('#ffffff'),q,[-r*.2,r*.24,r*.84]);
add(new THREE.TorusGeometry(r,r*.2,6,20),RW,o,[0,0,r*.12],[1.32,.92,1]);[-1,1].forEach(s=>{add(new THREE.ConeGeometry(r*.28,r*.95,5),RW,o,[s*r*1.62,-r*.05,0]).rotation.z=-s*1.5;for(let i=0;i<3;i++)add(new THREE.ConeGeometry(r*.07,r*.5,4),RK,o,[s*(i*.42+.1)*r,r*(1.14-i*.14),r*.15]).rotation.z=-s*i*.4;});return q;};
// 長袍：髒灰色的布、深深的垂褶、破爛染血的下襬
const RB=f.pat(128,128,x=>{const gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#8d8896');gr.addColorStop(.6,'#6c6674');gr.addColorStop(.82,'#5a3440');gr.addColorStop(1,'#6a101c');x.fillStyle=gr;x.fillRect(0,0,128,128);for(let i=0;i<26;i++){x.strokeStyle=i%3?'rgba(34,28,40,.55)':'rgba(200,194,206,.45)';x.lineWidth=1+i%3;const X=(i*41)%128;x.beginPath();x.moveTo(X,0);x.bezierCurveTo(X+5,40,X-6,80,X+3,128);x.stroke();}for(let i=0;i<16;i++){x.fillStyle='rgba(120,14,26,.5)';x.beginPath();x.ellipse((i*47)%128,70+(i*31)%58,2+i%4,5+i%7,0,0,7);x.fill();}},2,1);
const B=f.tb([[1.0,.86],[1.8,.68],[2.6,.5],[3.2,.38],[3.6,.34],[4.2,.42],[4.6,.46],[4.82,.38],[4.95,.22],[5.1,.13]],[[1.0,.66],[1.8,.54],[2.6,.42],[3.2,.33],[3.6,.29],[4.2,.34],[4.6,.31],[4.82,.25],[4.95,.18],[5.1,.12]]),fo=(p,y)=>.07*Math.sin(p*9+y*.8)*f.ss(3.6-y,0,1.6)+.02*Math.sin(p*5+y*6);
f.wrap(B,RB,5.0,p=>1.45+.3*Math.sin(p*3+.5)+.16*Math.sin(p*8)+.12*Math.sin(p*17),-Math.PI,Math.PI,fo,96,34);f.wrap(B,RK,4.6,p=>1.6+.3*Math.sin(p*3+.5)+.16*Math.sin(p*8),-Math.PI,Math.PI,(p,y)=>fo(p,y)-.05,60,18);cyl(V(0,4.85,0),V(0,5.3,.02),.11,.1,VO);
[-1,1].forEach(s=>{cyl(V(s*.14,2.0,0),V(s*.13,1.0,.05),.09,.05,VO);cyl(V(s*.13,1.0,.05),V(s*.12,.7,.16),.05,.02,VO);f.wrap(B,M('#a39daa'),4.96,3.3,y=>s*interp([[3.3,.12],[4.0,.3],[4.96,.75]],y),y=>s*interp([[3.3,.42],[4.0,.75],[4.96,1.5]],y),.05,12,16);});
// 腹部裂開一道直立的嘴，兩排交錯的牙齒中間是一隻巨眼
const bel=[eye(b,[0,3.2,.42],.25,V(0,.04,1),1)],gx=a=>.3*Math.sin(a)*Math.pow(Math.abs(Math.sin(a)),.5),gz=y=>interp([[2.4,.52],[3.0,.43],[3.5,.39],[4.0,.38]],y),GP=[];for(let i=0;i<=36;i++){const a=i/36*6.283,y=3.2+.7*Math.cos(a);GP.push(V(gx(a),y,gz(y)));}GP.forEach(p=>p.z+=.05);f.tube(GP,.055,RW,null,60);f.tube(GP.map(p=>V(p.x*1.28,p.y+(p.y-3.2)*.1,p.z-.02)),.035,FL,null,60);f.wrap((p,y)=>{const a=Math.acos(Math.max(-1,Math.min(1,(y-3.2)/.7)));return[gx(a)*p,y,gz(y)+.045];},PU,2.5,3.9,-1,1,0,8,24);
for(let i=0;i<18;i++){const a=(i%9+1)/10*3.1416,k=i<9?1:-1,y=3.2+.7*Math.cos(a)+k*.02,L=.12+rr()*.13,c=add(new THREE.ConeGeometry(.032,L,4),TE,null,[k*(gx(a)-L*.36),y,gz(y)+.095]);c.rotation.z=k*(1.57+(rr()-.5)*.5);}
// 合十的雙手：剝了皮的前臂、太長的手指；寬大的袖子
[-1,1].forEach(s=>{const q=f.ik(b,V(s*.46,4.5,0),.84,.82);sph(.2,RB,q.u);cyl(V(0,0,0),V(0,-.84,0),.18,.21,RB,q.u);sph(.21,RB,q.w);cyl(V(0,0,0),V(0,-.42,0),.2,.27,RB,q.w);cyl(V(0,-.1,0),V(0,-.82,0),.09,.055,RW,q.w);for(let i=0;i<4;i++)f.tube([V(Math.sin(i*1.57)*.08,-.3,Math.cos(i*1.57)*.08),V(Math.sin(i*1.57+.5)*.065,-.8,Math.cos(i*1.57+.5)*.065)],.02,FL,q.w,5);q.set(V(s*.09,4.1,.74),V(s,-.7,.1));const H=V(s*.055,4.2,.78);sph(.1,RW,null,H.toArray(),[.5,1.3,.9]);for(let i=0;i<4;i++)f.tube([V(H.x,H.y+.08,H.z+(i-1.5)*.05),V(H.x-s*.005,H.y+.34,H.z+(i-1.5)*.06+.03),V(H.x-s*.03,H.y+.62-Math.abs(i-1.5)*.07,H.z+(i-1.5)*.05+.02)],.027,i%2?FL:RW,null,8);});
// 頭：看不見五官的黑臉，一點青光、一個空洞；頭髮和血肉糾結在一起
const hg=new THREE.Group();hg.position.set(0,5.55,.05);b.add(hg);sph(.36,VO,hg,[0,0,0],[.88,1.12,.92]);sph(.06,CY,hg,[.12,.06,.31]);const cg=f.glow(hg,[.12,.06,.42],.5,'#40f0e8',.9);sph(.075,RW,hg,[-.12,.06,.28],[1,1.2,.5]);sph(.055,PU,hg,[-.12,.06,.315],[1,1.2,.5]);f.tube([V(-.12,0,.33),V(-.13,-.14,.33),V(-.11,-.3,.27)],.018,BR,hg,8);
add(new THREE.BoxGeometry(.05,.3,.03),RW,hg,[0,-.2,.32]).rotation.x=.25;for(let i=0;i<5;i++)[-1,1].forEach(s=>add(new THREE.ConeGeometry(.014,.055,4),TE,hg,[s*.018,-.09-i*.055,.345-i*.015]).rotation.z=s*1.5);
add(new THREE.SphereGeometry(.4,24,16,0,6.283,0,1.5),RK,hg,[0,.04,-.05],[.95,1.1,1]).rotation.x=-.5;for(let i=0;i<22;i++){const a=.75+i/21*4.78,r=.36+rr()*.06,L=1.1+rr()*1.4,X=Math.sin(a),Z=Math.cos(a);f.lock(hg,[V(X*.14,.42,Z*.14-.06),V(X*r,.16,Z*r-.04),V(X*(r+.1),-.4,Z*(r+.06)-.06),V(X*(r+.2)+(rr()-.5)*.2,-.4-L*.5,Z*(r+.08)-.1),V(X*(r+.12)+(rr()-.5)*.4,-.4-L,Z*(r+.12)-.1)],.085,[RK,RD,BK3][i%3]);}
// 黑翼：前緣的骨架裹著生肉，羽毛一層一層疊上去；羽尖滲血
const wing=s=>{const w=new THREE.Group();w.position.set(s*.26,4.5,-.36);b.add(w);const T3=[[],[],[],[]],X=p=>V(p.x*s,p.y,p.z),S0=V(0,0,0),W0=V(1.25,1.7,-.3),T0=V(1.85,1.35,-.3);
const fe=(P,a,L,wd,z,tn,tip)=>{const D=V(Math.sin(a),-Math.cos(a),0),N=V(Math.cos(a),Math.sin(a),0),pt=(u,k)=>X(P.clone().addScaledVector(D,L*u).addScaledVector(N,k*wd).add(V(0,0,z+.1*Math.sin(u*2.6)-(k?.035:0)))),R=[[0,.35],[.18,.9],[.5,1],[.74,.82],[.9,.45]],tri=(q,A)=>A.forEach(v=>T3[q].push(v.x,v.y,v.z));
for(let i=0;i<5;i++){const q=tip&&i>2?3:tn,a0=R[i],b0=R[i+1]||[1,0];[-1,1].forEach(k=>{tri(q,[pt(a0[0],0),pt(a0[0],k*a0[1]),pt(b0[0],k*b0[1])]);tri(q,[pt(a0[0],0),pt(b0[0],k*b0[1]),pt(b0[0],0)]);});}};
for(let i=0;i<11;i++){const u=i/10;fe(W0.clone().lerp(T0,u),.2+u*.55+(rr()-.5)*.05,3.2+.7*Math.sin(u*2.2)+(rr()-.5)*.3,.17,-.04-i*.014,i%2?2:0,1);}for(let i=0;i<11;i++){const u=i/10;fe(S0.clone().lerp(W0,u),.02+u*.18+(rr()-.5)*.06,2.0+u*1.1+(rr()-.5)*.3,.18,-.02-i*.008,i%2?0:2,i%3===0);}
[[15,1.5,.17,.06,1],[17,.95,.15,.12,0],[18,.55,.12,.17,1]].forEach(q=>{for(let i=0;i<q[0];i++){const u=i/(q[0]-1),P=u<.72?S0.clone().lerp(W0,u/.72):W0.clone().lerp(T0,(u-.72)/.28);fe(P,.08+u*.55+(rr()-.5)*.16,q[1]*(.85+rr()*.35),q[2],q[3],rr()<.12?3:(i+q[4])%2,0);fe(P,.08+u*.55+(rr()-.5)*.16,q[1]*(.85+rr()*.3),q[2],-q[3]-.16,i%2?2:0,0);}});
T3.forEach((P,i)=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.computeVertexNormals();add(G,[BK,BK2,BK3,BR][i],w);});
f.tube([V(0,-.05,.05),V(.5,.75,.08),V(1.2,1.72,-.1),V(1.6,1.62,-.2),V(1.9,1.3,-.25)].map(X),.14,BK3,w,20);f.tube([V(0,0,.17),V(.45,.7,.2),V(.95,1.4,.1)].map(X),.065,RW,w,14);f.tube([V(.05,-.1,.2),V(.4,.45,.26),V(.8,1.05,.16)].map(X),.04,FL,w,12);for(let i=0;i<9;i++)sph(.12+rr()*.1,i%2?RW:FL,w,[s*(rr()*.35-.1),rr()*.55-.35,.05+rr()*.16],[1,1.3,.7]);
const E=[eye(w,[s*.78,.72,.28],.13,V(s*.1,.1,1)),eye(w,[s*1.45,1.2,.2],.1,V(s*.2,0,1))];eye(w,[s*.5,-.25,.27],.085,V(0,-.1,1));return{w,s,E};},WG=[-1,1].map(wing);
// 光環：往前傾的白環和上面的眼睛；外圈焦黑、斷成兩截
const HA=new THREE.Group(),OU=new THREE.Group();[HA,OU].forEach(o=>{o.position.set(0,7.0,-1.15);o.rotation.x=.92;b.add(o);});const spin=new THREE.Group();OU.add(spin);const WT=BM('#fff4f6'),r0=1.22,r1=1.66;
add(surf(72,4,(u,v)=>{const a=u*6.283,q=[[r0,-.05],[r1,-.05],[r1,.05],[r0,.05],[r0,-.05]][Math.min(4,Math.round(v*4))],n=.03*Math.sin(a*13)+.02*Math.sin(a*29);return[(q[0]+n)*Math.sin(a),q[1],(q[0]+n)*Math.cos(a)];}),WT,HA);
[r0,r1].forEach(r=>{const P=[];for(let i=0;i<=40;i++){const a=i/40*6.283;P.push(V(Math.sin(a)*r,.05,Math.cos(a)*r));}f.tube(P,.022,BR,HA,60);});const HE=[0,1.26,2.35,3.14,3.93,5.02].map((a,i)=>eye(HA,[Math.sin(a)*1.44,.08,Math.cos(a)*1.44],[.2,.23,.2,.27,.2,.23][i],V(0,1,0)));
[-1,1].forEach(s=>[1.26,2.35,3.14].forEach(a=>{const x=s*Math.sin(a)*1.44,z=Math.cos(a)*1.44+.2;f.tube([V(x,.08,z),V(x+.02,.1,z+.16),V(x-.02,.05,z+.26)],.026,BR,HA,6);}));
const arc=(a0,a1,n)=>add(surf(n,8,(u,v)=>{const a=a0+(a1-a0)*u,q=v*6.283,e=Math.min(1,Math.min(u,1-u)*9)*.85+.15,R=2.12+(.2*e+.03*Math.sin(a*23))*Math.cos(q);return[R*Math.sin(a),(.07+.02*Math.sin(a*17))*Math.sin(q),R*Math.cos(a)];}),BK3,spin);arc(1.0,3.0,50);arc(3.75,5.05,34);for(let i=0;i<18;i++){const a=i<11?1.1+i*.17:3.85+(i-11)*.17,R=2.0+rr()*.24,m=add(new THREE.BoxGeometry(.03,.02,.2),BR,spin,[Math.sin(a)*R,.085,Math.cos(a)*R]);m.rotation.y=a+(rr()-.5);}const OE=[1.5,2.4,4.4].map(a=>eye(spin,[Math.sin(a)*2.12,.08,Math.cos(a)*2.12],.15,V(0,1,0)));
const G1=f.glow(b,[0,7.0,-1.5],6.2,'#ff2a5a',.28),G2=f.glow(b,[0,7.0,-1.2],4.4,'#ffe0ea',.14);
// 肉鬚：從袍子底下、背後和頭髮裡垂下來，慢慢扭動
const td=(a,y,r,l,ph)=>{const X=Math.sin(a),Z=Math.cos(a);return{P:[V(X*r,y,Z*r*.8),V(X*(r+.18),y-l*.25,Z*(r+.12)),V(X*(r+.42),y-l*.55,Z*(r+.3)),V(X*(r+.3),y-l*.8,Z*(r+.25)),V(X*(r+.75),y-l,Z*(r+.5))],k:3,n:18,w:u=>.065*(1-u)+.012,ph,amp:.28,fr:1.3,tw:0};},T1=[],T2=[];for(let i=0;i<14;i++)(i%2?T1:T2).push(td(i/14*6.283+.2,1.9+(i%3)*.2,.38,1.0+(i%3)*.16,i*1.7));for(let i=0;i<8;i++)(i%2?T1:T2).push(td((i<4?1.1:4.4)+(i%4)*.28,4.5-(i%4)*.35,.36,2.2+(i%3)*.4,i*2.3));
const F1=f.flow(b,RW,T1),F2=f.flow(b,RK,T2);
// 邪氣：貼著地面翻湧的暗紅霧、往上飄的黑羽和碎屑
const MS=Array.from({length:12},(_,i)=>{const m=f.glow(g,[0,1,0],1,i%3?'#5a0a24':'#2a0a3a',0);m.material.blending=THREE.NormalBlending;return m;}),N=34,DB=Array.from({length:N},()=>({a:rr()*6.283,r:.9+rr()*1.9,y:rr(),v:.03+rr()*.05,s:.035+rr()*.05})),DM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1.8,.35),M('#ffffff',{e:'#1a0408'}),N),dq=new THREE.Object3D();DB.forEach((u,i)=>DM.setColorAt(i,new THREE.Color(['#2a2730','#8a1420','#1a171f','#4ab8b4'][i%9===8?3:i%3])));DM.frustumCulled=false;g.add(DM);
const LK=[...bel,...HE,...OE,...WG.flatMap(q=>q.E)];f.pack(g,[b,hg,HA,OU,spin,F1.m,F2.m,DM,...LK,...WG.map(q=>q.w)]);
return t=>{b.position.y=.26+Math.sin(t*.9)*.09;hg.rotation.set(.12+Math.sin(t*.5)*.04,Math.sin(t*.31)*.18,.16+Math.sin(t*.37)*.1);WG.forEach(q=>{q.w.rotation.y=q.s*(.12+Math.sin(t*.9)*.09);q.w.rotation.z=q.s*(Math.sin(t*.9-.5)*.035);});HA.rotation.z=Math.sin(t*.4)*.04;HA.position.y=7.0+Math.sin(t*.8)*.05;spin.rotation.y=Math.sin(t*.13)*.5-.1;
// 每隻眼睛各看各的，偶爾一起猛地盯住前方
const st=f.ss(Math.sin(t*.55),.75,.9);LK.forEach((q,i)=>{const k=Math.floor(t*.7+i*.37),x=Math.sin(k*12.9+i*4.1)*.5,y=Math.sin(k*7.3+i*9.7)*.4;q.rotation.x+=((1-st)*y-q.rotation.x)*.18;q.rotation.y+=((1-st)*x-q.rotation.y)*.18;});cg.material.opacity=.7+.25*Math.sin(t*2.3);G1.material.opacity=.2+.07*Math.sin(t*1.7);G2.scale.setScalar(4.4*(1+.04*Math.sin(t*2.9)));F1.tick(t);F2.tick(t);
MS.forEach((m,i)=>{const u=(t*.07+i/12)%1,a=i*2.4+t*.12;m.position.set(Math.sin(a)*(.6+u*1.5),.75+u*1.1,Math.cos(a)*(.6+u*1.2));m.scale.setScalar(1.1+u*1.6);m.material.opacity=.42*Math.sin(Math.PI*u);});DB.forEach((u,i)=>{const p=(t*u.v+u.y)%1,w=u.a+t*.1;dq.position.set(Math.sin(w)*u.r,.7+p*6.6,Math.cos(w)*u.r*.7);dq.rotation.set(t*.7+i,t*.5+i*2,i);dq.scale.setScalar(u.s*Math.sin(Math.PI*p)+.001);dq.updateMatrix();DM.setMatrixAt(i,dq.matrix);});DM.instanceMatrix.needsUpdate=true;};});}
// 噗卡（v2.7）：發著綠光的小精怪，尖耳朵、長尾巴、四片半透明的翅膀。艾斯林的肩膀上和噗卡群的棋子共用；回傳 {g,tick}
function pucaFay(par,p,s,ph){const g=new THREE.Group();g.position.set(p[0],p[1],p[2]);g.scale.setScalar(s);par.add(g);const b=new THREE.Group();g.add(b);
const C=M('#2f7d4a',{e:'#0f4a26'}),CD=M('#1c5434',{e:'#0a3018'}),EY=BM('#f2ffd0');
// 身體微微弓著，一條腿彎起來；手腳細長
sph(.1,C,b,[0,.1,0],[.95,1.25,.8]);sph(.085,C,b,[0,-.06,0],[1,.95,.85]);cyl(V(0,.2,0),V(0,.3,.01),.035,.03,C,b);
[-1,1].forEach(k=>{cyl(V(k*.09,.17,0),V(k*.2,.05,.07),.026,.02,C,b);cyl(V(k*.2,.05,.07),V(k*.17,-.1,.17),.02,.014,CD,b);const kn=V(k*.09,-.27,k>0?.14:.04),an=V(k*.07,k>0?-.42:-.52,k>0?-.02:-.02);cyl(V(k*.05,-.09,0),kn,.042,.027,C,b);sph(.028,C,b,kn.toArray());cyl(kn,an,.026,.014,CD,b);sph(.026,CD,b,[an.x,an.y-.01,an.z+.03],[.8,.5,1.7]);});
const tl=new THREE.CatmullRomCurve3([V(0,-.1,-.06),V(.03,-.26,-.2),V(.12,-.4,-.2),V(.22,-.42,-.12),V(.27,-.32,-.1)]);add(new THREE.TubeGeometry(tl,16,.013,5,false),CD,b);add(new THREE.OctahedronGeometry(.04),C,b,[.275,-.28,-.1],[.7,1.4,.7]);
// 大頭、杏仁形的亮眼睛、尖耳朵、頭上翹起來的葉子狀頭髮
const h=new THREE.Group();h.position.set(0,.4,.02);b.add(h);sph(.13,C,h,[0,0,0],[1,1.02,.95]);sph(.07,C,h,[0,-.075,.035],[.9,.8,.9]);
[-1,1].forEach(k=>{const e=sph(.036,EY,h,[k*.056,.004,.106],[1.25,.72,.45]);e.rotation.z=k*.5;const a=add(new THREE.ConeGeometry(.042,.26,5),C,h,[k*.2,.06,-.02],[1,1,.5]);a.rotation.z=-k*1.1;});
[[0,0],[-.06,.35],[.06,-.35],[0,.1]].forEach((q,i)=>{const a=add(new THREE.ConeGeometry(.04,.2,4),CD,h,[q[0],.15,-.02-i*.025],[1,1,.6]);a.rotation.set(-.5-i*.15,0,q[1]);});
// 翅膀：葉脈狀的紋路，半透明，自己發光
const tx=(()=>{const[c,x]=cvs(64,96);x.beginPath();x.moveTo(4,92);x.bezierCurveTo(0,50,22,8,58,3);x.bezierCurveTo(64,34,44,76,4,92);x.closePath();x.save();x.clip();const q=x.createLinearGradient(4,92,58,4);q.addColorStop(0,'rgba(60,210,120,.85)');q.addColorStop(.5,'rgba(110,255,170,.6)');q.addColorStop(1,'rgba(200,255,220,.8)');x.fillStyle=q;x.fillRect(0,0,64,96);x.strokeStyle='rgba(225,255,235,.95)';x.lineWidth=1.5;[[56,6],[50,30],[38,54],[24,16]].forEach(e=>{x.beginPath();x.moveTo(4,92);x.quadraticCurveTo(e[0]*.4,e[1]*.4+46,e[0],e[1]);x.stroke();});[.35,.55,.75].forEach(k=>{x.beginPath();x.arc(4,92,k*104,-1.5,-.5);x.stroke();});x.restore();x.beginPath();x.moveTo(4,92);x.bezierCurveTo(0,50,22,8,58,3);x.bezierCurveTo(64,34,44,76,4,92);x.closePath();x.lineWidth=2.5;x.strokeStyle='rgba(60,220,125,1)';x.stroke();return T(c);})();
const WM=new THREE.MeshBasicMaterial({map:tx,transparent:true,side:THREE.DoubleSide,depthWrite:false}),WG=[];
[-1,1].forEach(k=>[[.62,.92,-.12,.17],[.42,.6,-1.5,.08]].forEach((q,i)=>{const w=new THREE.Group(),r=new THREE.Group(),G=new THREE.PlaneGeometry(q[0],q[1]);G.translate(q[0]*.44,q[1]*.46,0);r.rotation.z=q[2];add(G,WM,r).renderOrder=4;w.add(r);w.position.set(k*.03,q[3],-.08-i*.01);w.scale.x=k;b.add(w);WG.push([w,k,i]);}));
const gl=[[1.15,'#2fe07a',.5],[.55,'#b8ffcc',.28]].map(q=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:q[1],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:q[2]}));m.scale.setScalar(q[0]*s);m.position.set(0,.1,-.02);g.add(m);m.scale.setScalar(q[0]);return m;});
// 身邊飄落的光點
const SP=[0,1,2,3,4].map(i=>{const m=add(new THREE.OctahedronGeometry(.022),BM('#b8ffcc'),g);return[m,i/5,i*2.4];});
return{g,tick(t){const u=t+ph;b.position.y=Math.sin(u*1.9)*.05;b.rotation.z=Math.sin(u*1.1)*.08;b.rotation.y=Math.sin(u*.6)*.25;h.rotation.z=Math.sin(u*.9+1)*.14;h.rotation.y=Math.sin(u*.7)*.3;WG.forEach(q=>{q[0].rotation.y=q[1]*(-.35+.45*Math.sin(u*11-q[2]*.7));});gl[0].material.opacity=.45+.12*Math.sin(u*2.3);SP.forEach(q=>{const k=(u*.35+q[1])%1;q[0].position.set(Math.sin(q[2]+u*.5)*.36,.35-k*.95,Math.cos(q[2]+u*.5)*.3);q[0].scale.setScalar(.2+Math.sin(Math.PI*k));});}};}
// 噗卡群（v2.7，一般夥伴）：兩隻噗卡繞著彼此飛；userData.herd(n) 只留下 n 隻
function buildPuca(){return piece(g=>{pBase(.8,'#1c4a34');const A=[pucaFay(g,[-.42,1.45,.18],1.45,0),pucaFay(g,[.46,2.25,-.14],1.3,2.6)],pl=new THREE.PointLight('#5affa0',.5,4,1.6);pl.position.set(0,1.8,.4);g.add(pl);
g.userData.herd=n=>A.forEach((q,i)=>{q.g.visible=i<n;});
return t=>{A.forEach((q,i)=>{const a=t*.5+i*2.2,k=i?1:-1;q.g.position.set(k*.5+Math.sin(a)*.12,(i?2.35:1.4)+Math.sin(t*.8+i*2)*.12,Math.cos(a)*.16-k*.1);q.g.rotation.y=-k*.25+Math.sin(a)*.2;q.tick(t);});pl.intensity=.45+.1*Math.sin(t*2.1);};});}
// 艾斯林・奎因（v2.7，傳奇夥伴）：金髮編成包頭、黑緞帶、湖水綠髮夾，紫眼睛；白色護理制服連身裙、湖水綠長手套、識別證、白色高跟鞋。右手食指抵在唇邊，左肩旁停著一隻噗卡
// 左右以她自己為準（-x 是她的右邊）；對照設計圖的正面、側面、背面圖。userData.perch(v) 肩上的噗卡在不在、userData.miracle() 手套發綠光
function buildAisling(){return piece(g=>{pBase(1,'#2a5a56');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#f8e0d4'),SKN=f.SKN;let _s=59;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const WH=M('#f6f5f8'),WS=M('#dcd8e4'),WL=M('#b9b2c6'),K=M('#1f1e24'),K2=M('#34323a'),SV=M('#c4c8d0'),GV=M('#33988c',{e:'#20d030'}),GD=M('#22736a',{e:'#20d030'}),TL=M('#2f9a90'),ST=M('#bd9583'),SL=M('#ae8473');GV.emissiveIntensity=GD.emissiveIntensity=0;
const HR=f.pat(64,16,(x,w,h)=>{x.fillStyle='#dcc07c';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.fillStyle=['#cdae68','#ecd698','#c2a05c','#e4ca88'][i%4];x.fillRect(Math.floor(rr()*w),0,1+Math.floor(rr()*2),h);}},2,1),H1=M('#dcc07c'),H2=M('#c4a35e'),H3=M('#ecd698');
// 腿：膚色絲襪、白色高跟鞋
[-1,1].forEach(s=>{const X=y=>s*interp([[.9,.15],[2.0,.165],[3.0,.18]],y);add(surf(18,30,(u,v)=>{const y=3.0-v*2.06,a=u*6.283,r=interp([[.9,.062],[1.1,.068],[1.5,.108],[1.75,.112],[2.0,.103],[2.2,.118],[2.6,.155],[3.0,.185]],y),z=interp([[.9,-.06],[1.5,-.035],[2.0,.015],[3.0,0]],y);return[X(y)+r*Math.sin(a),y,z+r*Math.cos(a)];}),ST);sph(.05,SL,null,[X(2.0),2.0,.085],[1.1,1.2,.5]);
const fx=s*.155;f.tube([V(fx,.95,-.07),V(fx,.84,.04),V(fx,.74,.14),V(fx,.68,.2)],.06,ST);sph(.064,ST,null,[fx,.95,-.07]);sph(.088,WH,null,[fx,.83,-.06],[.86,1.05,1]);add(surf(16,16,(u,v)=>{const z=-.1+v*.5,y=interp([[-.1,.82],[.1,.73],[.24,.655],[.4,.63]],z),w=interp([[-.1,.07],[.1,.078],[.24,.092],[.33,.07],[.4,.03]],z),a=Math.PI*(.5+u)+Math.PI*.0;return[fx+w*Math.cos(a-Math.PI/2+Math.PI/2)*0+w*Math.sin((u-.5)*Math.PI*1.25+Math.PI),y+.075*Math.cos((u-.5)*Math.PI*1.25+Math.PI)*(1-v*.35)+.04,z];}),WH);sph(.09,WH,null,[fx,.665,.28],[1.02,.6,1.45]);cyl(V(fx,.79,-.11),V(fx,.585,-.14),.045,.02,WH);});
// 連身裙：上身、腰帶、及膝窄裙（她的左前方開衩）
const B=f.tb([[2.14,.375],[2.5,.425],[2.95,.455],[3.2,.44],[3.45,.375],[3.65,.315],[3.9,.35],[4.2,.415],[4.6,.455],[4.75,.41],[4.9,.25],[5.0,.13]],[[2.14,.3],[2.5,.325],[2.95,.345],[3.2,.335],[3.45,.29],[3.65,.245],[3.9,.275],[4.2,.34],[4.42,.355],[4.6,.31],[4.75,.26],[4.9,.18],[5.0,.12]]),BP=(p,y,d)=>V(...B(p,y,d||0));
f.wrap(B,SKN,5.0,4.5,-Math.PI,Math.PI,0,60,10);
const sl=.5,gp=y=>y<2.86?.02+.17*(2.86-y):.0;f.wrap(B,WH,3.7,2.14,y=>sl+gp(y),y=>sl+2*Math.PI-gp(y),.025,90,26);f.wrap(B,WS,3.6,2.17,y=>sl+gp(y)+.02,y=>sl+2*Math.PI-gp(y)-.02,-.012,60,12);
[-1,1].forEach(s=>{f.tube([2.86,2.6,2.35,2.15].map(y=>BP(sl+s*gp(y),y,.03)),.011,WL,null,12);f.tube([3.6,3.2,2.7,2.16].map(y=>BP(Math.PI+s*.42,y,.028)),.008,WL,null,16);f.tube([BP(s*.5,3.58,.03),BP(s*.95,3.44,.03)],.008,WL,null,6);});f.tube([3.6,3.0,2.5,2.16].map(y=>BP(Math.PI,y,.028)),.008,WL,null,16);
{const P=[];for(let i=0;i<=40;i++){const a=sl+gp(2.16)+(2*Math.PI-2*gp(2.16))*i/40;P.push(BP(a,2.2,.03));}f.tube(P,.007,WL,null,60);}
const blo=(p,y)=>.028+.03*Math.exp(-Math.pow((y-3.95)/.1,2))+.007*Math.sin(p*9+y*5);f.wrap(B,WH,p=>4.93-.2*Math.pow(Math.max(0,Math.cos(p)),8),3.66,-Math.PI,Math.PI,blo,84,24);
f.wrap(B,WS,3.79,3.64,-Math.PI,Math.PI,.05,60,3);f.wrap(B,WL,3.645,3.63,-Math.PI,Math.PI,.052,60,1);f.wrap(B,WL,3.8,3.787,-Math.PI,Math.PI,.052,60,1);
f.tube([4.7,4.4,4.1,3.82].map(y=>BP(.06,y,blo(0,y)+.006)),.007,WL,null,16);[4.62,4.4,4.18,3.96].forEach(y=>sph(.017,WL,null,BP(0,y,blo(0,y)+.008).toArray(),[1,1,.5]));
// 襯衫領：後面貼著脖子，前面兩片尖領
add(surf(56,8,(u,v)=>{const a=.24+u*(2*Math.PI-.48),q=Math.min(a,2*Math.PI-a),k=Math.exp(-Math.pow((q-.24)/.5,2)),r=.145+(.11+.09*k)*v;return[r*1.16*Math.sin(a),5.13-.13*k-(.13+.17*k)*v-.03*Math.sin(v*3.14)*-1,r*(1+.5*k*v)*Math.cos(a)-.005+.05*k];}),WH);
[-1,1].forEach(s=>f.tube([V(s*.05,5.0,.2),V(s*.065,4.84,.31),V(s*.1,4.7,.375)],.009,WL,null,10));
cyl(V(0,4.8,0),V(0,5.36,-.02),.1,.095,SKN);
// 胸前口袋（她的左邊）和藍綠漸層名牌
const pk=BP(.5,4.36,.05),pn=V(.5,-.02,1);f.patch(.24,.26,f.tag(48,52,x=>{x.fillStyle='#f0eef4';x.fillRect(0,0,48,52);x.strokeStyle='#b9b2c6';x.lineWidth=3;x.beginPath();x.moveTo(2,2);x.lineTo(46,2);x.lineTo(46,38);x.lineTo(24,50);x.lineTo(2,38);x.closePath();x.stroke();x.beginPath();x.moveTo(2,9);x.lineTo(46,9);x.stroke();}),pk.toArray(),pn);
{const q=new THREE.Group();q.position.copy(BP(.5,4.52,.075));q.rotation.y=.46;b.add(q);add(new THREE.BoxGeometry(.25,.085,.02),f.tag(64,20,x=>{const e=x.createLinearGradient(0,0,64,0);e.addColorStop(0,'#2f62b8');e.addColorStop(.45,'#3a98a8');e.addColorStop(1,'#9ccc4a');x.fillStyle=e;x.fillRect(0,0,64,20);x.fillStyle='#f4f8ff';x.fillRect(5,5,7,9);x.fillRect(15,5,7,9);x.fillRect(28,9,30,3);}),q);add(new THREE.BoxGeometry(.04,.07,.03),SV,q,[0,.045,.008]);}
// 黑色掛繩和識別證
[-1,1].forEach(s=>f.tube([V(s*.15,5.02,-.02),V(s*.17,4.9,.2),BP(s*.3,4.6,.06),BP(s*.12,4.3,.065),BP(0,4.12,.075)],.016,K,null,28));
const ID=new THREE.Group();ID.position.copy(BP(0,4.13,.08));b.add(ID);add(new THREE.BoxGeometry(.035,.09,.025),SV,ID,[0,-.03,0]);add(new THREE.BoxGeometry(.27,.19,.018),SV,ID,[0,-.16,0]);f.patch(.25,.17,f.tag(64,44,x=>{x.fillStyle='#f7f5fa';x.fillRect(0,0,64,44);x.fillStyle='#6a4a8a';x.fillRect(0,0,64,8);x.fillRect(0,39,64,5);x.fillStyle='#d8cfe4';x.fillRect(5,12,18,23);x.fillStyle='#dcc07c';x.beginPath();x.arc(14,20,7,0,7);x.fill();x.fillStyle='#f8e0d4';x.beginPath();x.arc(14,22,4.5,0,7);x.fill();x.fillStyle='#fff';x.fillRect(7,29,14,6);x.fillStyle='#4a4456';x.fillRect(28,14,28,3);x.fillStyle='#a89cb8';x.fillRect(28,21,22,2);x.fillRect(28,26,26,2);x.fillRect(28,31,16,2);}),[0,-.16,.011],V(0,0,1),ID);
// 手臂：白色短袖、湖水綠長手套（長過手肘，契約的紋路藏在底下）
const arm=(s,cur)=>{const q=f.ik(b,V(s*.43,4.62,0),.78,.74);sph(.15,WH,q.u,[0,-.01,0],[1,1,1]);cyl(V(0,0,0),V(0,-.33,0),.15,.172,WH,q.u);cyl(V(0,-.33,0),V(0,-.34,0),.172,.1,WS,q.u);ring(V(0,-.32,0),UP,.17,.01,WL,q.u);cyl(V(0,-.2,0),V(0,-.6,0),.092,.084,SKN,q.u);
cyl(V(0,-.47,0),V(0,-.78,0),.102,.09,GV,q.u);ring(V(0,-.475,0),UP,.1,.017,GD,q.u);sph(.092,GV,q.w);cyl(V(0,0,0),V(0,-.3,0),.09,.084,GV,q.w);cyl(V(0,-.3,0),V(0,-.74,0),.084,.056,GV,q.w);[-.08,-.2,-.6].forEach((y,i)=>ring(V(0,y,0),V(.12*(i-1),1,.1),interp([[-.74,.056],[-.3,.084],[0,.09]],y)+.001,.006,GD,q.w));
const h=q.h;sph(.072,GV,h,[0,-.075,0],[.92,1.25,.58]);for(let i=0;i<4;i++){const x=(i-1.5)*.036,ix=s<0?i===0:i===3;if(cur&&!ix){cyl(V(x,-.14,0),V(x*.95,-.2,.055),.021,.02,GV,h);cyl(V(x*.95,-.2,.055),V(x*.8,-.14,.1),.02,.017,GV,h);}else{const l=cur?.2:.155-Math.abs(i-1.5)*.018;cyl(V(x,-.14,0),V(x*1.1,-.14-l*.55,.012),.021,.018,GV,h);cyl(V(x*1.1,-.14-l*.55,.012),V(x*1.1,-.14-l,.035),.018,.013,GV,h);}}
cyl(V(-s*.055,-.05,.02),V(-s*.085,-.13,.06),.024,.02,GV,h);cyl(V(-s*.085,-.13,.06),V(-s*.07,-.19,.085),.02,.014,GV,h);return q;},aR=arm(-1,1),aL=arm(1,0);
// 頭：紫色眼睛、帶笑；菱形水晶耳環、圓環、小耳釘
const hg=new THREE.Group();hg.position.set(0,5.6,0);hg.scale.set(.92,1.04,.96);b.add(hg);f.head(hg,{iris:['#4e2a78','#9a66c8','#e2bdf4'],lip:['#e08a94','#b0525e'],mouth:9,brow:'#b08e50',lid:6,open:1.02,blush:'rgba(250,130,140,.42)',draw(x){x.fillStyle='#c8606c';x.beginPath();x.moveTo(228,276);x.quadraticCurveTo(256,284,284,276);x.quadraticCurveTo(256,308,228,276);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(234,278);x.quadraticCurveTo(256,284,278,278);x.lineTo(272,284);x.quadraticCurveTo(256,288,240,284);x.fill();}});
const CR=M('#a8a2b8',{e:'#2c2838'}),ER=[-1,1].map(s=>{ring(V(s*.385,-.1,-.01),V(1,0,.3),.045,.009,SV,hg);sph(.016,SV,hg,[s*.385,-.02,-.02]);const e=new THREE.Group();e.position.set(s*.385,-.15,.01);hg.add(e);cyl(V(0,0,0),V(0,-.06,0),.006,.006,SV,e);sph(.016,SV,e,[0,-.065,0]);add(new THREE.OctahedronGeometry(.055),CR,e,[0,-.15,0],[.72,1.5,.72]);return e;});
// 頭髮：往後盤起；長瀏海從她的左邊分線斜蓋過額頭
f.hair(hg,HR,{tilt:.12,wave:.006,back:[[-.36,.3],[-.14,.385],[.06,.435],[.2,.44],[.32,.33]],end:a=>-.26-.05*Math.cos(a),bang:a=>.14+.05*Math.abs(Math.sin(a*8+.4))+.42*Math.exp(-Math.pow((a-.3)/.13,2))-.36*Math.max(0,(Math.abs(a)-.72)/.4),nb:130});
[[.16,.44,-.02,-.06,.085,H1],[.13,.45,-.16,.0,.08,H3],[.12,.44,-.28,-.1,.085,H2],[.18,.44,.33,-.04,.075,H1]].forEach(q=>f.lock(hg,[V(q[0],q[1],.1),V(q[0]*.7+q[2]*.3,.34,.36),V(q[2]*.8,.15,.46-Math.abs(q[2])*.35),V(q[2]*1.06,q[3],.46-Math.abs(q[2])*.5)],q[4],q[5],.45));
// 兩側垂下來的髮束：捲捲地垂到鎖骨
[-1,1].forEach(s=>{f.lock(hg,[V(s*.22,.34,.26),V(s*.38,.14,.28),V(s*.41,-.1,.27),V(s*.385,-.34,.29),V(s*.44,-.56,.3)],.07,H1,.6);f.lock(hg,[V(s*.26,.3,.2),V(s*.41,.06,.2),V(s*.42,-.18,.2),V(s*.46,-.4,.22)],.06,s>0?H2:H3,.6);});
// 編髮：一節一節交錯的小髮結，沿著曲線
const braid=(P,n,r,par)=>{const c=new THREE.CatmullRomCurve3(P);for(let i=0;i<n;i++){const u=(i+.5)/n,p=c.getPoint(u),d=c.getTangent(u),k=i%2?1:-1,w=typeof r==='function'?r(u):r,o=V(p.x,p.y*.4,p.z).cross(d).normalize().multiplyScalar(k*w*.42);const m=sph(w,[H1,H3,H2][i%3],par,p.add(o).toArray(),[.78,1.25,.78]);m.quaternion.setFromUnitVectors(UP,d.clone().addScaledVector(o,-5).normalize());}};
[-1,1].forEach(s=>braid([V(s*.3,.3,.24),V(s*.43,.14,.06),V(s*.42,.08,-.16),V(s*.28,.08,-.38)],15,.062,hg));
const SB=new THREE.Group();SB.position.set(-.4,-.02,.16);hg.add(SB);braid([V(0,0,0),V(-.04,-.2,.03),V(-.03,-.45,.05),V(-.05,-.72,.05)],17,u=>.042-.016*u,SB);ring(V(-.048,-.71,.05),UP,.022,.01,K,SB);f.lock(SB,[V(-.048,-.72,.05),V(-.05,-.78,.05),V(-.045,-.85,.06)],.03,H2,.8);
// 後腦的包頭：外圈編髮、中間一圈圈盤起來；下面綁黑色緞帶
const BN=V(0,.13,-.49);sph(.235,HR,hg,BN.toArray(),[1.05,1,.72]);{const P=[];for(let i=0;i<=20;i++){const a=i/20*6.283;P.push(V(Math.sin(a)*.235,BN.y+Math.cos(a)*.225,BN.z-.03));}braid(P,26,.07,hg);for(let j=0;j<2;j++){const Q=[];for(let i=0;i<=14;i++){const a=j*3.14+i/14*5,r=.17*(1-i/17);Q.push(V(Math.sin(a)*r,BN.y+Math.cos(a)*r,BN.z-.13-.05*i/14));}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Q),30,.034,6,false),j?H2:H3,hg);}}
const RB=new THREE.Group();RB.position.set(0,-.17,-.55);hg.add(RB);[-1,1].forEach(s=>{[[1,K,-.03],[.5,K2,-.055]].forEach(q=>{const h=new THREE.Shape();h.moveTo(0,0);h.bezierCurveTo(s*.1,.06,s*.18,.17,s*.3,.15);h.bezierCurveTo(s*.36,.12,s*.35,-.1,s*.3,-.11);h.bezierCurveTo(s*.2,-.12,s*.1,-.05,0,0);const m=add(new THREE.ExtrudeGeometry(h,{depth:.035,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8}),q[1],RB,[s*(1-q[0])*.17,0,q[2]-.02],[q[0],q[0],q[0]<1?.6:1]);m.rotation.y=s*.22;});});[-1,1].forEach(s=>{add(surf(6,10,(u,v)=>[s*(.02+.13*v)+(u-.5)*(.05+.09*v),-.02-.42*v+(v>.95?Math.abs(u-.5)*.1:0),-.02-.03*Math.sin(v*5)]),K2,RB);});sph(.048,K,RB,[0,0,-.03],[1,1.1,.7]);
// 湖水綠髮夾（她的左邊）
{const c=new THREE.Group();c.position.set(.335,.25,.265);c.rotation.set(-.35,.86,-.42);hg.add(c);add(new THREE.BoxGeometry(.085,.25,.03),TL,c);add(new THREE.BoxGeometry(.09,.03,.036),K,c,[0,.05,0]);add(new THREE.BoxGeometry(.09,.012,.036),M('#9adcd2'),c,[0,-.06,0]);}
aR.set(V(-.2,5.0,.6),V(-.6,-1.2,.1));aL.set(V(.74,3.2,.16),V(.5,0,-1));
// 肩膀旁邊的噗卡；手套的綠光
const pf=pucaFay(b,[.98,4.98,.05],.74,1.2);pf.g.rotation.y=-.5;const hl=[aR,aL].map(q=>f.glow(b,q.h.position.toArray(),1.1,'#3affa0',0)),ml=new THREE.PointLight('#4affa8',0,5,1.5);ml.position.set(0,4.2,1);b.add(ml);let t0=-1e9;
g.userData.perch=v=>{pf.g.visible=v;};g.userData.miracle=()=>{t0=performance.now();};
f.pack(g,[hg,ID,pf.g,SB,RB,...ER,...[aR,aL].flatMap(q=>[q.u,q.w,q.h])]);
return t=>{b.rotation.z=Math.sin(t*.7)*.012;hg.rotation.y=-.04+Math.sin(t*.42)*.12;hg.rotation.z=.05+Math.sin(t*.55)*.025;hg.rotation.x=Math.sin(t*.8)*.012;aR.set(V(-.2,5.0+Math.sin(t*1.1)*.012,.6),V(-.6,-1.2,.1));aL.set(V(.74,3.2+Math.sin(t*.9)*.015,.16+Math.sin(t*.8)*.02),V(.5,0,-1));
ER.forEach((e,i)=>{e.rotation.z=Math.sin(t*1.6+i)*.1;});ID.rotation.z=Math.sin(t*1.2)*.04;SB.rotation.z=Math.sin(t*1.1)*.03;RB.rotation.z=Math.sin(t*.9)*.04;if(pf.g.visible)pf.tick(t);
const u=(performance.now()-t0)/1000,k=u<3.2?f.ss(u,0,.5)*(1-f.ss(u,2,3.2))*(.88+.12*Math.sin(u*16)):0;GV.emissiveIntensity=GD.emissiveIntensity=k*.7;hl.forEach((m,i)=>{m.visible=k>0;m.material.opacity=k*.9;m.position.copy([aR,aL][i].h.position);m.scale.setScalar(1+.5*k);});ml.intensity=k*.3;};});}
// 達瑞斯・霍克（v2.9）：灰白短髮、髮際線偏高，修短的灰白鬍子；深膚色，深刻的皺紋和斑點，沉重的眼皮、疲憊而悲傷的眼神；一邊耳朵小小的金耳環
// 深海軍藍長版風衣（過膝、磨損沾污），米白襯衫、鬆掉的酒紅領帶；兩肩紫色的外星蟲子甲殼（一節一節往下疊）；棕色露指手套、手錶；深色長褲和皮鞋
// 背上大型戰術背包，機械臂把綠色雷達螢幕伸到右肩上方，旁邊浮著全息介面；雙手端著改裝重型複合槍械：上方六管旋轉槍（彈鏈從背包餵進槍身），下方掛噴火器
// 零件多的地方都簡化成大塊體積。userData.fire('ap'|'flame')：開火演出（槍管旋轉加槍口火光；橘色火焰），都會照亮周圍
// 左右以他自己為準（-x 是他的右邊）
function buildDarius(){return piece(g=>{pBase(1.1,'#1c2638');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#6a4430'),SKN=f.SKN;let _s=29;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
const NV=f.pat(64,64,(x,w,h)=>{x.fillStyle='#283650';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=['#1e2a40','#33425e','#3c3c40','#4e4636'][i%4];x.globalAlpha=.3+rr()*.4;x.beginPath();x.arc(rr()*w,rr()*h,1+rr()*4,0,7);x.fill();}x.globalAlpha=1;for(let i=0;i<8;i++){x.fillStyle='#1e2a3e';x.fillRect(Math.floor(rr()*w),0,1,h);}},2,2),
NVd=M('#1a2234'),NVl=M('#33425e'),SH=M('#e8e0cc'),SHd=M('#c4baa2'),TI=M('#7a2030'),TId=M('#561420'),K=M('#1c1d22'),K2=M('#2c2e34'),CH=M('#3a3d44'),CH2=M('#5c6068'),GL=M('#8a5a36'),GLd=M('#6a4228'),GO=M('#e0b24a'),
HR=f.pat(32,32,(x,w,h)=>{x.fillStyle='#a9a7a1';x.fillRect(0,0,w,h);for(let i=0;i<110;i++){x.fillStyle=['#d2d0ca','#7c7a75','#8e8c87','#bebcb6'][i%4];x.fillRect(Math.floor(rr()*w),Math.floor(rr()*h),1,1);}},4,3),HRd=M('#a8a6a0'),BE=M('#b4b2ac'),
OL=M('#4a5038'),OLd=M('#363a2a'),BK=M('#5a4a34'),CR=M('#a070f0',{op:.7,e:'#4a1aa0'}),CRd=M('#6a3cc0',{op:.82,e:'#2a0c70'}),RG=M('#58ff8a',{e:'#1aa040'}),RGd=M('#0e3a1e',{e:'#0a5a26'});
const slab=(a,c,w,t,mt,par)=>{const d=c.clone().sub(a),m=add(new THREE.BoxGeometry(w,d.length(),t),mt,par);m.position.copy(a).add(c).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,d.normalize());return m;};
// 腿：深色長褲、深色皮鞋
[-1,1].forEach(s=>{cyl(V(s*.25,3.2,0),V(s*.26,1.95,.02),.25,.2,K2);sph(.2,K2,null,[s*.26,1.95,.02]);cyl(V(s*.26,1.95,.02),V(s*.27,.84,0),.2,.17,K2);sph(.18,K,null,[s*.27,.74,.2],[.95,.62,1.7]);add(new THREE.BoxGeometry(.32,.07,.54),K,null,[s*.27,.66,.2]);});
// 身體、米白襯衫（從風衣前面的開口露出來）
const B=f.tb([[3.0,.46],[3.4,.47],[3.8,.5],[4.2,.56],[4.55,.6],[4.8,.54],[4.95,.32],[5.05,.15]],[[3.0,.34],[3.4,.35],[3.8,.37],[4.2,.39],[4.55,.37],[4.8,.31],[4.95,.22],[5.05,.15]]);
f.wrap(B,SH,5.02,3.0,-Math.PI,Math.PI,0,48,14);cyl(V(0,4.9,0),V(0,5.32,-.02),.155,.145,SKN);f.tube([4.62,4.3,3.95,3.6,3.2].map(y=>V(...B(0,y,.012))),.012,SHd,null,10);
[-1,1].forEach(s=>{const c=add(new THREE.BoxGeometry(.19,.12,.03),SH,null,[s*.11,4.94,.2]);c.rotation.set(-.3,s*.4,s*-.5);});
// 酒紅領帶：結鬆鬆地掛在領口，領帶繞過脖子
add(new THREE.BoxGeometry(.11,.11,.06),TI,null,[0,4.74,.355]).rotation.z=.12;[-1,1].forEach(s=>f.tube([V(s*.03,4.78,.35),V(s*.12,4.9,.24),V(s*.155,5.0,.02)],.022,TId,null,8));
f.wrap(B,TI,4.7,3.72,y=>-.11+.02*(4.7-y),y=>.11+.02*(4.7-y),.03,6,10);f.wrap(B,TI,3.73,3.58,y=>-.1*(y-3.58)/.15+.02,y=>.1*(y-3.58)/.15+.02,.03,6,3);
// 長版風衣：過膝、衣襬磨損不齊；前面開著，翻領、腰帶、立起的領子
const C=f.tb([[1.7,.8],[2.2,.72],[2.8,.64],[3.2,.58],[3.6,.58],[4.0,.62],[4.4,.67],[4.7,.69],[4.88,.57],[5.0,.32],[5.08,.2]],[[1.7,.62],[2.2,.56],[2.8,.49],[3.2,.44],[3.6,.44],[4.0,.46],[4.4,.46],[4.7,.43],[4.88,.34],[5.0,.25],[5.08,.2]]);
const gp=y=>interp([[1.7,.36],[2.6,.22],[3.3,.14],[3.6,.14],[4.0,.32],[4.5,.52],[4.9,.62],[5.08,.62]],y),gq=y=>2*Math.PI-gp(y),hem=p=>1.74+.05*Math.sin(p*7)+.03*Math.sin(p*13+1);
f.wrap(C,NV,5.07,hem,gp,gq,0,72,24);f.wrap(C,NVd,5.05,p=>hem(p)+.02,y=>gp(y)+.03,y=>gq(y)-.03,-.025,40,10);
f.wrap(C,NVd,3.5,3.36,y=>gp(y)+.02,y=>gq(y)-.02,.02,48,2);add(new THREE.BoxGeometry(.13,.15,.04),CH2,null,[...C(-.3,3.43,.035)]).rotation.y=-.3;
[-1,1].forEach(s=>{const m=slab(V(s*.13,3.98,.5),V(s*.36,4.84,.43),.22,.04,NVl);m.rotateY(s*.5);f.tube([3.98,4.3,4.6,4.86].map(y=>V(...C(s*gp(y),y,.012))),.014,NVd,null,10);});
f.wrap((ph,y,d)=>[(.22+(y-4.95)*.2+d)*Math.sin(ph),y,(.2+(y-4.95)*.2+d)*Math.cos(ph)],NVl,5.32,4.95,.95,2*Math.PI-.95,0,24,3);
// 兩肩：外星蟲子的甲殼，三大片一節一節往下疊，每片邊緣有幾根往外往下的鋸齒尖刺，最上面一片有朝上翹的角
[-1,1].forEach(s=>{const c=V(s*.64,4.98,0),CA=M('#6a30b8',{op:.94,e:'#2a0a70'}),CB=M('#9a5ae8',{op:.9,e:'#4a1aa0'});for(let i=0;i<3;i++){const r=.34-i*.05,p=c.clone().add(V(s*(.04+i*.1),-i*.25,.02)),m=add(new THREE.SphereGeometry(r,Math.round(12*Q)+6,Math.round(8*Q)+4),i%2?CB:CA,null,p.toArray(),[1.15,.42,1.1]);m.rotation.z=s*(-.32-i*.3);
sph(r*.55,i%2?CA:CB,null,p.clone().add(V(s*-.04,.1-i*.01,0)).toArray(),[1.1,.35,1]);
[-.75,0,.75].forEach((a,k)=>{const d=V(s*Math.cos(a)*.9,-.55-i*.15,Math.sin(a)*.95).normalize(),q=p.clone().addScaledVector(d,r*1.05),n=add(new THREE.ConeGeometry(.07,.24-i*.03+(k==1?.06:0),4),i%2?CA:CB,null,q.clone().addScaledVector(d,.08).toArray());n.quaternion.setFromUnitVectors(UP,d);});}
[[.25,1,-.2,.5],[.55,.85,.3,.38]].forEach(q=>{const d=V(s*q[0],q[1],q[2]).normalize(),m=add(new THREE.ConeGeometry(.1,q[3],5),CB,null,c.clone().addScaledVector(d,.12+q[3]*.45).toArray());m.quaternion.setFromUnitVectors(UP,d);});});
// 大型戰術背包：主袋、上蓋、兩側小包、外袋、頂上捲著睡墊；肩帶從風衣前面扣起來
const PK=new THREE.Group();PK.position.set(0,4.24,-.78);b.add(PK);add(new THREE.BoxGeometry(1.04,1.32,.52),OL,PK);add(new THREE.BoxGeometry(1.06,.34,.57),OLd,PK,[0,.55,0]);add(new THREE.BoxGeometry(.66,.5,.12),OLd,PK,[0,-.24,-.31]);
[-1,1].forEach(s=>{add(new THREE.BoxGeometry(.24,.62,.38),OLd,PK,[s*.64,-.22,0]);add(new THREE.BoxGeometry(.27,.05,.4),K,PK,[s*.64,-.02,0]);add(new THREE.BoxGeometry(.06,1.34,.55),K,PK,[s*.28,0,0]);add(new THREE.BoxGeometry(.09,.1,.04),CH2,PK,[s*.28,.3,-.31]);});
cyl(V(-.56,.84,0),V(.56,.84,0),.17,.17,BK,PK);[-.34,.34].forEach(x=>ring(V(x,.84,0),V(1,0,0),.175,.022,K,PK));
[-1,1].forEach(s=>{f.tube([V(s*.3,4.55,-.5),V(s*.37,5.02,-.22),V(s*.35,4.98,.2),V(s*.32,4.55,.52),V(s*.31,4.0,.55)],.045,K,null,16);add(new THREE.BoxGeometry(.12,.09,.05),CH2,null,[s*.31,4.28,.56]);});
// 改裝重型複合槍械：機匣、提把、握把；上方六管旋轉槍（BR 會轉），下方掛噴火器（燃料罐、帶散熱孔的噴嘴、點火器）
const GN=new THREE.Group();GN.position.set(-.36,3.42,.84);GN.rotation.set(.05,.14,0);GN.scale.setScalar(1.22);b.add(GN);
add(new THREE.BoxGeometry(.3,.3,.66),CH,GN);add(new THREE.BoxGeometry(.32,.08,.5),CH2,GN,[0,.17,-.02]);f.tube([V(0,.2,-.22),V(0,.42,-.12),V(0,.42,.12),V(0,.2,.22)],.035,K,GN,12);
add(new THREE.BoxGeometry(.1,.3,.13),K,GN,[0,-.27,-.2]).rotation.x=-.3;add(new THREE.BoxGeometry(.22,.18,.24),K2,GN,[-.2,-.01,-.1]);cyl(V(0,.02,.32),V(0,.02,.5),.17,.17,K2,GN);
const BR=new THREE.Group();BR.position.set(0,.02,.5);GN.add(BR);for(let i=0;i<6;i++){const a=i*Math.PI/3;cyl(V(Math.cos(a)*.085,Math.sin(a)*.085,0),V(Math.cos(a)*.085,Math.sin(a)*.085,.72),.032,.03,CH2,BR);}[.24,.64].forEach(z=>add(new THREE.CylinderGeometry(.135,.135,.05,8),K,BR,[0,0,z]).rotation.x=Math.PI/2);cyl(V(0,0,0),V(0,0,.72),.03,.03,K,BR);
add(new THREE.CylinderGeometry(.11,.11,.46,10),OL,GN,[0,-.31,.08]).rotation.x=Math.PI/2;sph(.11,OL,GN,[0,-.31,-.15]);sph(.11,OL,GN,[0,-.31,.31]);add(new THREE.BoxGeometry(.06,.1,.3),K,GN,[0,-.2,.08]);
cyl(V(0,-.31,.32),V(0,-.31,.9),.065,.072,CH2,GN);for(let i=0;i<4;i++)ring(V(0,-.31,.48+i*.11),V(0,0,1),.074,.016,K,GN);cyl(V(0,-.31,.9),V(0,-.31,.98),.078,.06,K,GN);
add(new THREE.BoxGeometry(.04,.05,.1),K,GN,[0,-.22,.93]);const IG=f.glow(GN,[0,-.21,.98],.14,'#6ac8ff',.8);
// 彈鏈：從背包右下方繞過右腰，餵進槍身右側
GN.updateMatrix();const FD=V(-.3,-.01,-.1).applyMatrix4(GN.matrix),AC=new THREE.CatmullRomCurve3([V(-.46,3.62,-.92),V(-.76,3.32,-.48),V(-.78,3.22,.12),V(-.62,3.34,.5),FD]);f.tube(AC.getPoints(16),.055,GO,null,24);for(let i=1;i<18;i++)ring(AC.getPoint(i/18),AC.getTangent(i/18),.058,.016,K);
// 雷達：背包上的機械臂伸到右肩上方，前端是綠色掃描的雷達螢幕（SW 掃描線），旁邊浮著全息介面
const J0=V(-.32,4.9,-.66),J1=V(-.64,5.28,-.55),J2=V(-.9,5.76,-.24),SC=V(-.96,6.04,.0);cyl(J0,J1,.05,.045,CH2);sph(.075,K,null,J1.toArray());cyl(J1,J2,.042,.036,CH2);sph(.065,K,null,J2.toArray());cyl(J2,SC,.03,.03,CH2);
const RD=new THREE.Group();RD.position.copy(SC);RD.rotation.set(-.12,.38,0);b.add(RD);add(new THREE.CylinderGeometry(.25,.25,.08,16),K,RD).rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.21,20),RGd,RD,[0,0,.042]);
[.14,.07].forEach(r=>ring(V(0,0,.044),V(0,0,1),r,.008,RG,RD));add(new THREE.BoxGeometry(.4,.01,.004),RG,RD,[0,0,.045]);add(new THREE.BoxGeometry(.01,.4,.004),RG,RD,[0,0,.045]);
const SW=new THREE.Group();SW.position.set(0,0,.05);RD.add(SW);add(new THREE.BoxGeometry(.2,.022,.006),BM('#b4ffcc'),SW,[.1,0,0]);const BL=sph(.025,BM('#d4ffe0'),RD,[.08,.07,.05]);
const[hc,hx2]=cvs(64,48);hx2.strokeStyle='#5affa0';hx2.fillStyle='#5affa0';hx2.lineWidth=2;hx2.strokeRect(2,2,60,44);hx2.lineWidth=1;[10,16,22].forEach((y,i)=>hx2.fillRect(8,y,[34,22,28][i],2));hx2.beginPath();hx2.arc(46,30,9,0,7);hx2.stroke();hx2.fillRect(40,34,14,2);hx2.fillRect(8,32,4,8);hx2.fillRect(14,36,4,4);hx2.fillRect(20,30,4,10);
const HO=add(new THREE.PlaneGeometry(.46,.34),new THREE.MeshBasicMaterial({map:T(hc),transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),RD,[-.45,.04,.12]);HO.rotation.y=.35;HO.renderOrder=6;
// 手臂：風衣袖子、棕色露指手套；左手腕戴錶。右手握後握把，左手抓提把
const arm=s=>{const q=f.ik(b,V(s*.62,4.62,0),.86,.84);sph(.22,NV,q.u,[0,0,0]);cyl(V(0,0,0),V(0,-.86,0),.22,.185,NV,q.u);sph(.185,NV,q.w);cyl(V(0,0,0),V(0,-.68,0),.185,.165,NV,q.w);ring(V(0,-.66,0),UP,.165,.028,NVd,q.w);cyl(V(0,-.62,0),V(0,-.8,0),.1,.095,GL,q.w);
if(s>0){ring(V(0,-.6,0),UP,.105,.024,K,q.w);add(new THREE.BoxGeometry(.08,.03,.08),GO,q.w,[0,-.6,.1]);}
const h=q.h;sph(.12,GL,h,[0,-.1,0],[1.05,1.15,.75]);for(let i=0;i<4;i++){const x=(i-1.5)*.056;cyl(V(x,-.18,0),V(x,-.25,.07),.031,.029,GL,h);cyl(V(x,-.25,.07),V(x*.9,-.21,.14),.027,.022,SKN,h);}cyl(V(-s*.09,-.06,.04),V(-s*.08,-.16,.13),.034,.028,GL,h);return q;},aR=arm(-1),aL=arm(1);
const GR=V(0,-.3,-.24),GH=V(0,.44,-.02),hold=()=>{GN.updateMatrix();aR.set(GR.clone().applyMatrix4(GN.matrix),V(-1,-.3,-.7));aL.set(GH.clone().applyMatrix4(GN.matrix),V(1,-.1,-.5));};hold();
// 頭：深刻的皺紋、斑點，沉重的眼皮和悲傷的眼神；寬鼻子；灰白的短髮和修短的鬍子
const hg=new THREE.Group();hg.position.set(0,5.6,0);hg.scale.set(.97,1.15,1);b.add(hg);f.head(hg,{raw(x){x.lineCap='round';
x.strokeStyle='rgba(52,28,18,.75)';x.lineWidth=3;[[52,.0],[68,.04],[84,.0]].forEach(q=>{x.beginPath();x.moveTo(150,q[0]+8);x.quadraticCurveTo(256,q[0]-10,362,q[0]+8);x.stroke();});[244,268].forEach(X=>{x.beginPath();x.moveTo(X,92);x.lineTo(X+(X<256?4:-4),114);x.stroke();});
[[150,1],[362,-1]].forEach(q=>{x.save();x.translate(q[0],146);x.scale(q[1],1);
x.fillStyle='#e2d4be';x.beginPath();x.ellipse(0,8,30,11,0,0,7);x.fill();x.fillStyle='#2a1810';x.beginPath();x.arc(4,9,10,0,7);x.fill();x.fillStyle='#f4ece0';x.fillRect(8,3,3,3);
x.fillStyle='#55321f';x.beginPath();x.moveTo(-40,14);x.quadraticCurveTo(0,-6,38,2);x.lineTo(40,-16);x.lineTo(-42,-8);x.closePath();x.fill();
x.strokeStyle='#2a160e';x.lineWidth=5;x.beginPath();x.moveTo(-36,13);x.quadraticCurveTo(0,-5,36,2);x.stroke();x.strokeStyle='rgba(42,22,14,.8)';x.lineWidth=3;x.beginPath();x.moveTo(-32,-6);x.quadraticCurveTo(0,-22,32,-12);x.stroke();
x.strokeStyle='rgba(48,26,16,.7)';x.beginPath();x.moveTo(-28,22);x.quadraticCurveTo(0,34,28,20);x.stroke();x.beginPath();x.moveTo(-22,30);x.quadraticCurveTo(2,42,24,30);x.stroke();x.beginPath();x.moveTo(-40,10);x.lineTo(-54,4);x.moveTo(-40,16);x.lineTo(-54,18);x.stroke();
x.strokeStyle='#b8b4ac';x.lineWidth=9;x.beginPath();x.moveTo(-46,-26);x.quadraticCurveTo(-6,-38,36,-50);x.stroke();x.restore();});
x.strokeStyle='rgba(48,26,16,.75)';x.lineWidth=4;[[1,226],[-1,286]].forEach(q=>{x.beginPath();x.moveTo(q[1],222);x.quadraticCurveTo(q[1]-q[0]*22,256,q[1]-q[0]*12,292);x.stroke();});
x.fillStyle='rgba(44,22,14,.75)';[[118,196,5],[138,214,3],[388,192,4],[372,214,3],[402,170,3],[104,172,3],[300,62,3]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();});
x.strokeStyle='#3a1e16';x.lineWidth=5;x.beginPath();x.moveTo(228,292);x.quadraticCurveTo(256,282,284,292);x.stroke();x.fillStyle='rgba(40,20,14,.8)';[[246,232],[266,232]].forEach(q=>{x.beginPath();x.ellipse(q[0],q[1],6,4,0,0,7);x.fill();});}});
sph(.085,SKN,hg,[0,-.1,.38],[1.3,.85,.85]);ring(V(.37,-.15,.01),V(1,0,.2),.034,.009,GO,hg);
// 貼著頭皮的短髮：往後傾的球冠，前面的髮際線高、後面剪到後頸
{const c=add(new THREE.SphereGeometry(.412,Math.round(40*Q)+8,Math.round(20*Q)+6,0,Math.PI*2,0,1.74),HR,hg,[0,.03,-.015],[.925,1.0,.955]);c.rotation.x=-.6;}
add(surf(40,10,(u,v)=>{const a=-1.4+2.8*u,k=f.ss(Math.abs(a),.16,1.1),e0=-.62+.5*k,e=e0+(-1.22-e0)*v,r=1.03+.035*Math.sin(v*Math.PI);return[.372*r*Math.sin(a)*Math.cos(e),.42*r*Math.sin(e)-.02*(1-k)*v,.4*r*Math.cos(a)*Math.cos(e)+.01];}),BE,hg);
f.tube([V(-.16,-.25,.32),V(-.08,-.19,.375),V(0,-.185,.385),V(.08,-.19,.375),V(.16,-.25,.32)],.03,HRd,hg,12);
// 開火演出：MF 槍口火光、FL 火焰，LT 照亮周圍
const MF=f.glow(GN,[0,.02,1.32],.6,'#ffe08a',0),FL=Array.from({length:8},(_,i)=>f.glow(GN,[0,-.31,1.0],.3,i%2?'#ffb040':'#ff6a1a',0)),LT=new THREE.PointLight('#ffb050',0,9,1.4);LT.position.set(0,-.1,1.5);GN.add(LT);
let tA=-1e9,tF=-1e9,spin=0,lt=0;g.userData.fire=k=>{if(k==='ap')tA=performance.now();else if(k==='flame')tF=performance.now();};
f.pack(g,[hg,GN,BR,RD,SW,HO,BL,...[aR,aL].flatMap(q=>[q.u,q.w,q.h])]);
return t=>{const dt=Math.min(.1,Math.max(0,t-lt));lt=t;const now=performance.now(),ua=(now-tA)/1000,uf=(now-tF)/1000,ka=ua<1.6?f.ss(ua,0,.25)*(1-f.ss(ua,1.1,1.6)):0,kf=uf<1.9?f.ss(uf,0,.2)*(1-f.ss(uf,1.35,1.9)):0;
b.position.y=Math.sin(t*1.1)*.012;b.rotation.z=Math.sin(t*.6)*.01;hg.rotation.set(.07+Math.sin(t*.5)*.02,Math.sin(t*.33)*.14,Math.sin(t*.45)*.02);
spin+=dt*(.4+ka*38);BR.rotation.z=spin;GN.position.z=.84-(ka>.2?.035*Math.abs(Math.sin(now*.07)):0);GN.rotation.x=.05-kf*.03;hold();
MF.material.opacity=ka>.2&&Math.random()<.65?.95:0;MF.scale.setScalar(.45+Math.random()*.4);
FL.forEach((m,i)=>{const u=i/(FL.length-1),w=Math.sin(now*.02+i*1.7);m.position.set(w*.05*u,-.31+.12*u+Math.sin(now*.013+i*2)*.035*u,1.0+u*1.8*kf);m.scale.setScalar((.22+u*.95)*(.75+.25*Math.random())*kf+.001);m.material.opacity=kf*(.95-u*.4);});
IG.material.opacity=.55+.3*Math.sin(t*9)+kf*.4;const la=ka>.2?(MF.material.opacity?1.3:.45)*ka:0,lf=kf*(1.7+.5*Math.sin(now*.05)+.3*Math.random());LT.intensity=Math.max(la,lf);LT.color.set(lf>la?'#ff8a30':'#ffd890');
SW.rotation.z=-t*2.4;BL.visible=Math.sin(t*2.4+.9)>.2;RD.rotation.y=.38+Math.sin(t*.55)*.12;HO.material.opacity=.45+.12*Math.sin(t*7)+(Math.random()<.04?-.3:0);};});}
// ===== v2.8 外星異形（xeno 系列）：甲殼一塊一塊蓋在肌肉上，縫隙透出紅色 =====
// 暴君和混種暴君共用的身體：駝背、巨大的斜方肌把頭壓在肩膀前面，垂到膝蓋的長手臂和大爪，往後上方拉長的頭殼、沒有嘴唇的骷髏臉
// o：sk 皮膚、sd 暗部、pl／pd 甲殼、eye／glow 眼睛的光、vel 底座絨布、flesh 混種暴君的裸露血肉和脫落的人皮
function xenoBrute(o){return piece(g=>{pBase(1.4,o.vel);const b=new THREE.Group();g.add(b);DEF=b;const f=folk(o.sk);let _s=o.seed||71;const rr=()=>{_s=(_s*9301+49297)%233280;return _s/233280;};
// 甲殼紋路貼圖：一格一格不規則的甲片，中間亮、邊緣暗，有一圈圈的生長紋，甲片之間的縫是 seam 色。k 是甲殼格子的比例，其他格子畫成皮膚 skin（混種暴君用）
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),chit=(N,base,dark,seam,k,skin,sd)=>(x,W,H)=>{let q=sd;const r2=()=>{q=(q*9301+49297)%233280;return q/233280;};const S=[];for(let i=0;i<N;i++)S.push([r2()*W,r2()*H,r2()<k]);
const B=hx(base),D=hx(dark),R=hx(seam),K=skin&&hx(skin),im=x.createImageData(W,H),rad=W/Math.sqrt(N)*.62;
for(let py=0;py<H;py++)for(let px=0;px<W;px++){let d1=1e9,d2=1e9,a=null,b=null;for(const c of S)for(let ox=-W;ox<=W;ox+=W)for(let oy=-H;oy<=H;oy+=H){const d=Math.hypot(px-c[0]-ox,py-c[1]-oy);if(d<d1){d2=d1;b=a;d1=d;a=c;}else if(d<d2){d2=d;b=c;}}
const e=d2-d1,j=(py*W+px)*4,n=.94+.06*Math.sin(px*1.7+py*.9)*Math.sin(py*1.3-px*.4);let c;
if(!a[2]){c=e<1.3&&b[2]?D:K.map(v=>v*n);}
else if(e<1.5)c=(b[2]||!K)?R:D;
else{const t=Math.min(1,d1/rad),g=(d1%5)<.9?.92:1,ed=e<3.2?.8:1;c=B.map((v,i)=>(v+(D[i]-v)*t*.75)*g*ed*n);}
im.data.set([c[0],c[1],c[2],255],j);}x.putImageData(im,0,0);};
const SF=f.SKN,SK=f.pat(128,128,chit(o.flesh?20:12,o.flesh?o.pl:o.sk,o.flesh?o.pd:o.sd,o.seam,o.flesh?.3:1,o.flesh?o.sk:null,o.seed||71),2,1.5),SD=M(o.sd),PL=f.pat(96,96,chit(12,o.pl,o.pd,'#b0161c',1,null,(o.seed||71)+5),2,1),PD=f.pat(96,96,chit(12,o.pd,'#1e1a1c','#9a1218',1,null,(o.seed||71)+9),2,1),RS=M('#b8141a',{e:'#7a0606'}),VD=M('#120a0c'),TH=M('#e6dcc6'),GU=M('#6a161c'),CL=M('#1c1416'),EY=BM(o.eye),FL=M('#9e2228',{e:'#2a0404'}),FW=M('#c8404a',{e:'#3a0808'});
// 甲殼：一塊壓扁的球，底下墊一圈大一點的紅色，看起來就是縫隙在發光
const pl=(par,p,n,w,h,d,mt)=>{const q=new THREE.Group();q.position.set(p[0],p[1],p[2]);q.quaternion.setFromUnitVectors(V(0,0,1),n.clone().normalize());(par||DEF).add(q);sph(1,RS,q,[0,0,-d*.2],[w*1.07,h*1.07,d*.8]);sph(1,mt||PL,q,[0,0,0],[w,h,d]);return q;};
// 一節一節的護甲環（手臂、小腿），節和節之間是紅色
const bands=(par,y0,y1,n,r0,r1)=>{for(let i=0;i<n;i++){const u=i/(n-1||1),y=y0+(y1-y0)*u,r=r0+(r1-r0)*u;sph(r,i%2?PD:PL,par,[0,y,0],[1,.42,1]);if(i)add(new THREE.TorusGeometry(r*.93,.022,5,16),RS,par,[0,y-(y1-y0)/(n-1)*.5,0]).rotation.x=Math.PI/2;}};
// 腿：粗壯的大腿、後面鼓起的小腿，前面一塊長甲殼；寬大的腳掌和三根粗趾
[-1,1].forEach(s=>{const H=V(s*.6,3.9,-.05),K=V(s*.8,2.4,.3),A=V(s*.74,1.0,-.12);cyl(H,K,.7,.5,SK);sph(.7,SK,null,H.toArray());sph(.5,SK,null,K.toArray());pl(null,[s*.8,2.42,.7],V(s*.1,.25,1),.3,.2,.07);cyl(K,A,.5,.32,SK);
sph(.52,SK,null,[s*.88,3.25,.1],[.8,1.35,.9]);sph(.44,SK,null,[s*.48,3.2,.36],[.8,1.25,.8]);sph(.42,SK,null,[s*.78,1.9,-.16],[1,1.45,1]);
pl(null,[s*.82,1.68,.32],V(s*.15,.05,1),.28,.6,.16);pl(null,[s*1.0,3.3,.32],V(s,.1,.6),.28,.44,.13);
sph(.42,SK,null,[s*.76,.8,.2],[1.05,.5,1.5]);sph(.3,SD,null,[s*.74,.95,-.26]);for(let i=0;i<3;i++){const x=s*.76+(i-1)*.21;sph(.13,SK,null,[x,.72,.74],[1,.75,1.5]);add(new THREE.ConeGeometry(.07,.26,5),CL,null,[x,.7,.98]).rotation.x=Math.PI/2;}});
sph(.78,SK,null,[0,4.05,-.05],[1.15,.72,.82]);
// 上半身：往前駝，跟著呼吸起伏
const sp=new THREE.Group();sp.position.set(0,4.1,0);b.add(sp);DEF=sp;
sph(.56,SK,null,[0,.45,.06],[1.05,1,.8]);sph(1,SK,null,[0,1.45,.1],[1.2,.88,.74]);sph(1,SK,null,[0,2.0,-.25],[1.12,.52,.74]);
// 腹部的甲殼、胸口的 Y 字紅縫、肋骨
for(let r=0;r<3;r++)[-1,1].forEach(s=>pl(sp,[s*.2,.14+r*.29,.6+r*.05],V(s*.25,.05,1),.17,.12,.09));
[-1,1].forEach(s=>{sph(.5,SK,null,[s*.46,1.55,.62],[1.05,.78,.62]);f.tube([V(s*.06,1.2,.98),V(s*.5,1.12,.96),V(s*.86,1.3,.78)],.03,RS,sp,10);for(let i=0;i<3;i++)f.tube([V(s*.66,1.08-i*.2,.62),V(s*1.04,1.0-i*.2,.28),V(s*1.18,.92-i*.2,-.2)],.03,RS,sp,10);
f.tube([V(0,1.92,.82),V(s*.5,2.05,.66),V(s*1.0,2.0,.4)],.035,RS,sp,10);sph(.4,SK,null,[s*.95,.95,.2],[.6,1.2,.9]);});f.tube([V(0,1.95,.88),V(0,1.55,1.0),V(0,1.12,.96)],.03,RS,sp,10);
// 背脊：沿著脊椎的一排暗色甲殼
[[.35,-.62],[.75,-.74],[1.15,-.84],[1.55,-.9],[1.95,-.96],[2.3,-.84]].forEach((q,i)=>{pl(sp,[0,q[0],q[1]],V(0,.25,-1),.32-i*.01,.17,.12,PD);[-1,1].forEach(s=>pl(sp,[s*.42,q[0]+.05,q[1]+.12],V(s*.6,.2,-1),.2,.14,.09));});
// 肩膀：鼓起的三角肌和兩層肩甲
[-1,1].forEach(s=>{sph(.58,SK,null,[s*1.3,1.85,0],[1,1.05,1]);pl(sp,[s*1.42,2.12,.02],V(s,1,0),.5,.44,.2,PD);pl(sp,[s*1.6,1.78,.05],V(s,.35,0),.38,.32,.15);});
// 手臂：上臂是肌肉，前臂套著一節一節的甲殼；手掌很大，四根長爪
const A=[-1,1].map(s=>{const q=f.ik(sp,V(s*1.38,1.72,0),1.45,1.45);sph(.52,SK,q.u);cyl(V(0,0,0),V(0,-1.45,0),.5,.4,SK,q.u);sph(.4,SK,q.u,[0,-.62,.12],[1,1.4,1]);sph(.42,SK,q.w);cyl(V(0,0,0),V(0,-1.45,0),.42,.3,SK,q.w);bands(q.w,-.3,-1.2,4,.47,.36);
const h=q.h;sph(.36,SK,h,[0,-.2,0],[1.1,1.1,.72]);const FG=[];for(let i=0;i<4;i++){const k=new THREE.Group(),k2=new THREE.Group();k.position.set((i-1.5)*.17,-.46,0);h.add(k);sph(.1,SD,k);cyl(V(0,0,0),V(0,-.34,0),.09,.075,SK,k);k2.position.y=-.34;k.add(k2);sph(.08,SD,k2);cyl(V(0,0,0),V(0,-.26,0),.075,.055,SK,k2);
const c=add(new THREE.ConeGeometry(.055,.36,5),CL,k2,[0,-.42,.03]);c.rotation.x=Math.PI-.25;FG.push([k,k2]);}cyl(V(-s*.3,-.12,.06),V(-s*.44,-.44,.2),.09,.07,SK,h);add(new THREE.ConeGeometry(.05,.24,5),CL,h,[-s*.5,-.6,.26]).rotation.x=Math.PI;return Object.assign(q,{FG});});
// 頭：壓在肩膀前面；往後上方拉長的頭殼，頂上一排甲殼
const hd=new THREE.Group();hd.position.set(0,2.5,.98);hd.scale.setScalar(1.35);sp.add(hd);DEF=hd;sph(.3,VD,null,[0,-.12,-.12],[1,1,.8]);
sph(.42,o.flesh?SF:SK,null,[0,.32,-.26],[.84,.86,1.4]).rotation.x=.8;for(let i=0;i<4;i++)pl(hd,[0,.42+i*.12,-.04-i*.15],V(0,.8,.6-i*.25),.09,.15,.05,PD);[-1,1].forEach(s=>f.tube([V(s*.18,.32,.22),V(s*.27,.5,-.1),V(s*.24,.72,-.5)],.025,SD,hd,10));
sph(.34,SF,null,[0,0,.12],[.86,1,.86]);sph(.3,SD,null,[0,.15,.32],[1.08,.28,.52]);[-1,1].forEach(s=>{sph(.17,SF,null,[s*.2,-.05,.28],[.6,.8,.6]);sph(.09,VD,null,[s*.12,.06,.39],[1.25,.8,.5]);sph(.045,EY,null,[s*.12,.06,.43],[1.35,.8,.6]);f.glow(hd,[s*.12,.06,.5],.34,o.glow,.95);});
sph(.05,VD,null,[0,-.06,.45],[1,1.5,.6]);[-1,1].forEach(s=>sph(.03,VD,null,[s*.04,-.08,.46],[.8,1.4,.6]));
// 沒有嘴唇的嘴：牙齦和一整排露出來的牙齒，兩邊拉著肌腱
sph(.17,GU,null,[0,-.2,.3],[1.05,.7,.6]);sph(.16,SD,null,[0,-.32,.27],[1,.5,.7]);sph(.08,VD,null,[0,-.235,.39],[1.3,.3,.4]);for(let i=0;i<8;i++){const a=(i-3.5)*.16,x=Math.sin(a)*.15,z=.31+Math.cos(a)*.085;add(new THREE.ConeGeometry(.018,.07,4),TH,null,[x,-.2,z]).rotation.x=Math.PI;add(new THREE.ConeGeometry(.016,.06,4),TH,null,[x,-.27,z-.01]);}
[-1,1].forEach(s=>{f.tube([V(s*.15,-.2,.36),V(s*.26,-.05,.24),V(s*.32,.08,.08)],.022,SD,hd,8);f.tube([V(s*.1,-.34,.3),V(s*.2,-.52,.12),V(s*.35,-.7,-.05)],.04,SF,hd,8);});
DEF=sp;sph(.28,SD,null,[0,2.1,.72],[1.1,1.1,.9]);
// 混種暴君：好幾處皮被撕開、露出鮮紅的血肉，還掛著一片一片脫落的人皮
if(o.flesh){const FS2=M('#c78872'),flap=(par,p,n,w,L,cv)=>{const q=new THREE.Group();q.position.set(p[0],p[1],p[2]);q.quaternion.setFromUnitVectors(V(0,0,1),n.clone().normalize());par.add(q);add(surf(10,12,(u,v)=>{const x=(u-.5)*w*(1-v*.5)+Math.sin(v*5+u*3)*.03,y=-v*L;return[x,y,.03+v*v*cv+Math.sin(u*3.1)*.03];}),FS2,q);return q;};
const raw=(par,p,n,w,h)=>{const q=new THREE.Group();q.position.set(p[0],p[1],p[2]);q.quaternion.setFromUnitVectors(V(0,0,1),n.clone().normalize());par.add(q);sph(1,FL,q,[0,0,0],[w,h,.16]);for(let i=0;i<6;i++){const x=(rr()-.5)*w*1.3;f.tube([V(x,h*.75,.13),V(x+(rr()-.5)*.08,0,.17),V(x+(rr()-.5)*.1,-h*.75,.13)],.02,FW,q,6);}sph(1,FS2,q,[0,h*.92,-.02],[w*1.05,.07,.18]);return q;};
[[sp,[-.5,1.15,.72],V(-.35,0,1),.5,.48],[sp,[.42,.3,.55],V(.35,-.1,1),.34,.34],[sp,[.3,2.05,-.95],V(.2,.4,-1),.55,.36],[sp,[-1.12,1.2,.25],V(-1,0,.3),.3,.42],[b,[-1.22,3.2,.25],V(-1,0,.5),.3,.5],[b,[.62,2.0,.42],V(.6,0,1),.22,.36]].forEach(q=>raw(q[0],q[1],q[2],q[3],q[4]));
[[sp,[-.5,1.66,.66],V(-.35,.2,1),.5,.5,.18],[sp,[.42,.66,.6],V(.35,0,1),.34,.42,.14],[sp,[-1.18,1.66,.22],V(-1,.2,.3),.3,.5,.18],[sp,[.3,2.38,-.98],V(.2,.6,-1),.44,.42,.16],[b,[-1.25,3.72,.25],V(-1,.1,.5),.3,.5,.14],[b,[.62,2.38,.5],V(.6,.1,1),.24,.38,.12]].forEach(q=>flap(q[0],q[1],q[2],q[3],q[4],q[5]));
A.forEach(q=>{raw(q.u,[0,-.75,.38],V(0,.05,1),.3,.45);flap(q.u,[0,-.28,.42],V(0,.1,1),.28,.42,.14);});
raw(hd,[-.2,.08,.26],V(-.6,0,1),.13,.18);flap(hd,[-.22,.28,.24],V(-.6,.3,1),.16,.24,.08);
// 稀疏的人類長髮：從拉長的頭殼上一撮一撮垂下來，有些地方已經禿了
const HR=[M(o.hair),M('#3e3430'),M('#1a1614')],X=V(1,0,0),PN=V(0,.7,.72).normalize();for(let i=0;i<17;i++){const t=-.35+rr()*1.15,a=(rr()*2-1)*1.75;if(Math.abs(a)<.35&&t>.1&&rr()<.7)continue;const r=.34*Math.sqrt(Math.max(.05,1-t*t)),C=V(0,.32+.42*t,-.26-.41*t),R0=C.clone().addScaledVector(X,Math.sin(a)*r).addScaledVector(PN,Math.cos(a)*r),out=R0.clone().sub(C).normalize(),L=.9+rr()*.9,sw=(rr()-.5)*.25;
f.lock(hd,[R0.clone().addScaledVector(out,-.02),R0.clone().addScaledVector(out,.07),V(R0.x*1.25+out.x*.12,R0.y-.25,R0.z-.08+Math.min(0,out.z)*.1),V(R0.x*1.45+sw,R0.y-.25-L*.5,R0.z-.18),V(R0.x*1.5+sw*1.6,R0.y-.25-L,R0.z-.22+sw*.4)],.028+rr()*.018,HR[i%3]);}}
// 姿勢：前臂垂到膝蓋，手指半握
sp.rotation.x=.16;A[0].set(V(-1.85,-1.5,.45),V(-.5,0,-1));A[1].set(V(1.85,-1.5,.45),V(.5,0,-1));A.forEach(q=>q.FG.forEach((k,i)=>{k[0].rotation.x=.45+i*.05;k[1].rotation.x=.65;}));
f.pack(g,[sp,hd]);return t=>{const br=Math.sin(t*1.5);sp.position.y=4.1+br*.04;sp.scale.setScalar(1+br*.015);hd.rotation.set(-.2+Math.sin(t*.9)*.04,Math.sin(t*.45)*.3,Math.sin(t*.6)*.05);};});}
// 外星異形暴君（v2.8）：灰色的皮膚、灰色的甲殼，縫隙透出紅色，眼睛發出黃光
function buildXenotyrant(){return xenoBrute({sk:'#7e8389',sd:'#575c63',pl:'#6a7078',pd:'#474c53',eye:'#ffe14a',glow:'#ffcc20',vel:'#2a2f38',seed:71,seam:'#7a2a2a'});}
// 外星人類混種暴君（v2.8）：比暴君更高大；皮膚是人的膚色，好幾處裸露血肉、掛著脫落的人皮，縫隙透出紅色，眼睛發出紅光
function buildXenohybrid(){return xenoBrute({sk:'#d6a08a',sd:'#a86c5c',pl:'#b07c6c',pd:'#7c4a42',eye:'#ff3020',glow:'#ff2010',vel:'#4a1a1c',seed:83,flesh:1,seam:'#a01818',hair:'#2a2220'});}
// 外星異形追蹤者（v2.8）：蹲伏的獵手，淡粉紫色的皮膚、紫灰色的四肢；尖長的頭裂成一張大嘴、垂著黑舌頭，頭後一圈甲殼；背脊一排甲殼和骨刺，長尾巴一節一節捲起來，尾端三根鉤爪；縫隙透出紅色。會不停地嗅聞
function buildXenotracker(){return piece(g=>{pBase(1.3,'#3a2434');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#dab6c2');
const SK=f.SKN,SD=M('#b48c9e'),LM=M('#8c7092'),LD=M('#5e4868'),PL=M('#c49cb0'),PD=M('#6e4c62'),RS=M('#b01c2c',{e:'#5a0408'}),VD=M('#140a0e'),TH=M('#efe6d0'),MO=M('#9a2030',{e:'#2a0408'}),TO=M('#2a1820'),CL=M('#1c1218');
const pl=(par,p,n,w,h,d,mt)=>{const q=new THREE.Group();q.position.set(p[0],p[1],p[2]);q.quaternion.setFromUnitVectors(V(0,0,1),n.clone().normalize());(par||DEF).add(q);sph(1,RS,q,[0,0,-d*.2],[w*1.12,h*1.12,d*.8]);sph(1,mt||PL,q,[0,0,0],[w,h,d]);return q;};
const seg=(A,B,r0,r1,mt,par,band)=>{cyl(A,B,r0,r1,mt,par);if(band){const n=B.clone().sub(A),L=n.length();n.normalize();for(let i=1;i<band;i++){const p=A.clone().addScaledVector(n,L*i/band),r=r0+(r1-r0)*i/band;const m=add(new THREE.TorusGeometry(r*.97,r*.08,5,14),RS,par);m.position.copy(p);m.quaternion.setFromUnitVectors(V(0,0,1),n);}}};
const claw=(par,p,d,L,r)=>{const c=add(new THREE.ConeGeometry(r,L,5),CL,par);c.position.copy(p).addScaledVector(d,L/2);c.quaternion.setFromUnitVectors(UP,d.clone().normalize());};
// 身體：屁股壓低、胸口抬高
sph(.5,SK,null,[0,1.75,-.55],[1.02,.9,1.1]);sph(.55,SK,null,[0,2.05,-.05],[.95,1,1.1]);sph(.68,SK,null,[0,2.5,.42],[1.05,1,.95]);sph(.4,SD,null,[0,2.0,.25],[.8,.7,.8]);
[-1,1].forEach(s=>{for(let i=0;i<4;i++)f.tube([V(s*.18,2.55-i*.18,1.02-i*.06),V(s*.52,2.45-i*.18,.82-i*.08),V(s*.7,2.35-i*.18,.35-i*.08)],.025,RS,null,8);});
// 背脊：甲殼一片疊一片，兩側長著骨刺
const DP=new THREE.CatmullRomCurve3([V(0,2.1,-1.0),V(0,2.5,-.45),V(0,2.98,.12),V(0,3.25,.58)]);for(let i=0;i<9;i++){const u=i/8,p=DP.getPoint(u),tg=DP.getTangent(u),n=V(1,0,0).cross(tg).normalize().negate();pl(null,p.toArray(),n.clone().addScaledVector(tg,-.4),.2-u*.04,.16,.08,i%2?PD:PL);
[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(.035,.22+.12*Math.sin(u*3),4),i%3?SD:RS,null);c.position.copy(p).add(V(s*.24,-.06,0));c.quaternion.setFromUnitVectors(UP,n.clone().add(V(s*.9,0,0)).addScaledVector(tg,-.5).normalize());});}
// 前腳：撐在地上，紫灰色，前臂一節一節，四根長爪往前抓
[-1,1].forEach(s=>{const S=V(s*.55,2.45,.62),E=V(s*.98,1.6,.88),W=V(s*.88,.86,1.38);sph(.36,SK,null,[s*.52,2.5,.58]);seg(S,E,.3,.22,SK);sph(.22,LM,null,E.toArray());seg(E,W,.22,.15,LM,null,4);pl(null,[s*1.05,1.25,1.02],V(s,.1,.5),.14,.3,.08,PD);
sph(.2,LM,null,[W.x,.72,W.z+.12],[1.1,.5,1.3]);for(let i=0;i<4;i++){const a=(i-1.5)*.32,P=V(W.x+Math.sin(a)*.14,.7,W.z+.22+Math.cos(a)*.05),D=V(Math.sin(a)*.4,-.25,1).normalize();seg(P,P.clone().addScaledVector(D,.26),.045,.035,LD);claw(null,P.clone().addScaledVector(D,.26),D.clone().add(V(0,-.6,0)).normalize(),.2,.035);}
// 後腳：蹲著，大腿肌肉、往後折的小腿
const H=V(s*.48,1.72,-.5),K=V(s*.86,1.5,.22),Ak=V(s*.74,1.0,-.78),Ft=V(s*.74,.68,-.32);sph(.42,SK,null,H.toArray(),[1,1,1.2]);seg(H,K,.36,.26,SK);sph(.25,SD,null,K.toArray());seg(K,Ak,.24,.15,LM,null,3);sph(.15,LM,null,Ak.toArray());seg(Ak,Ft,.15,.12,LM);
sph(.17,LM,null,[Ft.x,.7,Ft.z+.05],[1.1,.5,1.6]);for(let i=0;i<3;i++){const P=V(Ft.x+(i-1)*.1,.68,Ft.z+.22);claw(null,P,V((i-1)*.2,-.2,1).normalize(),.22,.035);}});
// 頭：尖長的頭裂成上下兩片顎，裡面是一圈一圈的牙齒和黑舌頭；頭後一圈甲殼
const hd=new THREE.Group();hd.position.set(0,3.05,.95);b.add(hd);DEF=hd;const R=.38,Ln=1.45,rp=v=>R*interp([[0,.92],[.18,1],[.55,.7],[1,.12]],v);
const jaw=(par,up,mt,k)=>add(surf(26,18,(u,v)=>{const a=up?u*Math.PI:Math.PI+u*Math.PI,r=rp(v)*k;return[Math.cos(a)*r,Math.sin(a)*r*(up?.86:.55),-.25+v*Ln];}),mt,par);
const uj=new THREE.Group();hd.add(uj);jaw(uj,1,SK,1);jaw(uj,1,MO,.94);const lj=new THREE.Group();lj.position.z=-.2;hd.add(lj);const lw=new THREE.Group();lw.position.z=.2;lj.add(lw);jaw(lw,0,SD,1);jaw(lw,0,MO,.94);
sph(R*.96,SK,hd,[0,0,-.24],[1,.86,.8]);[-1,1].forEach(s=>{sph(.06,VD,hd,[s*.24,.12,.2],[.8,.6,1]);sph(.025,M('#5a0a10',{e:'#ff2a14'}),hd,[s*.25,.12,.24]);sph(.04,VD,uj,[s*.05,.06,1.1],[.6,.6,1.4]);});
for(let i=0;i<9;i++){const v=.22+i*.085,z=-.25+v*Ln;[-1,1].forEach(s=>{add(new THREE.ConeGeometry(.024,.13-i*.006,4),TH,uj,[s*rp(v)*.9,-.04,z]).rotation.x=Math.PI;add(new THREE.ConeGeometry(.022,.11-i*.006,4),TH,lw,[s*rp(v)*.9,.03,z]);});}
const tq=new THREE.Group();tq.position.set(0,-.05,.3);lw.add(tq);f.tube([V(0,0,0),V(0,-.02,.4),V(0,.02,.75),V(.04,-.08,1.05),V(-.02,-.25,1.25),V(.03,-.42,1.3)],.03,TO,tq,18);
for(let i=0;i<9;i++){const a=-1.25+i*.31,c=add(new THREE.ConeGeometry(.08,.34+.12*Math.cos(a),4),i%2?PD:PL,hd);c.position.set(Math.sin(a)*.3,.22+Math.cos(a)*.16,-.32);c.quaternion.setFromUnitVectors(UP,V(Math.sin(a)*.8,.7,-.9).normalize());}pl(hd,[0,.32,.05],V(0,1,-.3),.2,.3,.07,PD);
hd.rotation.x=-.42;uj.rotation.x=-.08;lj.rotation.x=.5;DEF=b;sph(.34,SK,null,[0,2.88,.78],[.9,.9,1]);
// 尾巴：一節一節捲起來，節與節之間是紅縫；尾端三根鉤爪
const tl=new THREE.Group();tl.position.set(0,1.82,-.95);b.add(tl);const TC=new THREE.CatmullRomCurve3([V(0,0,0),V(0,-.38,-.6),V(0,-.42,-1.35),V(0,.12,-1.9),V(0,1.0,-1.98),V(0,1.75,-1.75),V(0,2.12,-1.22),V(0,1.98,-.74)]);const N=22;
for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,A=TC.getPoint(u0),B=TC.getPoint(u1),r0=.3*(1-u0)+.06,r1=.3*(1-u1)+.06,d=B.clone().sub(A).normalize();cyl(A,B,r0*.92,r1*.92,SK,tl);const m=sph(1,i%2?PD:LM,tl,A.toArray(),[r0*1.06,r0*.42,r0*1.06]);m.quaternion.setFromUnitVectors(UP,d);const rg=add(new THREE.TorusGeometry(r0*.98,r0*.07,5,14),RS,tl);rg.position.copy(A).addScaledVector(d,(B.distanceTo(A))*.5);rg.quaternion.setFromUnitVectors(V(0,0,1),d);
if(i<N-3){const o=d.clone().cross(V(1,0,0)).normalize(),c=add(new THREE.ConeGeometry(r0*.22,r0*.9,4),i%2?SD:PD,tl);c.position.copy(A).addScaledVector(o,r0*1.05);c.quaternion.setFromUnitVectors(UP,o.clone().addScaledVector(d,-.6).normalize());}}
const tp=TC.getPoint(1),td=TC.getTangent(1);sph(.1,LM,tl,tp.toArray());[0,1,2].forEach(k=>{const a=k*2.094,sd=V(Math.cos(a),Math.sin(a)*.3,Math.sin(a)).normalize(),p1=tp.clone().addScaledVector(td,.12).addScaledVector(sd,.06),p2=p1.clone().addScaledVector(td,.22).addScaledVector(sd,.14),p3=p2.clone().addScaledVector(td,.1).addScaledVector(sd,-.12);seg(tp,p1,.06,.05,LD,tl);seg(p1,p2,.05,.04,LD,tl);claw(tl,p2,p3.clone().sub(p2).normalize(),.3,.042);});
f.pack(g,[hd,uj,lj,tq,tl]);return t=>{const sn=Math.max(0,Math.sin(t*.9))>.6?Math.sin(t*18)*.035:0;hd.rotation.set(-.42+Math.sin(t*.7)*.06+sn,Math.sin(t*.5)*.22,0);lj.rotation.x=.44+.08*Math.sin(t*1.3);tq.rotation.y=Math.sin(t*2.1)*.12;tl.rotation.y=Math.sin(t*.8)*.12;tl.rotation.x=Math.sin(t*1.1)*.03;};});}
// 外星異形吸食者（v2.8）：蒼白的光頭、細長的頸子一圈一圈；駝著的身體背上一排骨刺，兩側是暗紅色的肋紋；四條腿是長長的刀刃，上半段暗紅、下半段發亮的黑，刀尖插在地上
function buildXenoleech(){return piece(g=>{pBase(1.6,'#2a1a24');const b=new THREE.Group();g.add(b);DEF=b;const f=folk('#ddd2c6');
const SK=f.SKN,SD=M('#ada094'),RB=M('#6a3048'),RD=M('#7c1a2c',{e:'#200206'}),BR=M('#7a1222',{e:'#160204'}),BK=M('#140a10'),HL=M('#d87888'),HK=M('#5c4c5c'),SP=M('#ece2d6'),VD=M('#0c0608');
// 刀刃腿：從關節一路收尖到地面，上半段暗紅、下半段黑，前緣一條反光
const blade=(A,B,r)=>{const mid=A.clone().lerp(B,.42),d=B.clone().sub(A).normalize(),sd=V(0,1,0).cross(d).normalize();cyl(A,mid,r,r*.62,BR).scale.x=.6;cyl(mid,B,r*.62,.006,BK).scale.x=.6;
f.tube([A.clone().addScaledVector(sd,r*.5),mid.clone().addScaledVector(sd,r*.34)],.012,HL,null,4);f.tube([mid.clone().addScaledVector(sd,r*.34),B.clone().addScaledVector(d,-.15)],.01,HK,null,4);};
const ribbed=(A,B,r0,r1,n,par)=>{cyl(A,B,r0*.9,r1*.9,RB,par);const d=B.clone().sub(A);for(let i=0;i<=n;i++){const u=i/n,r=r0+(r1-r0)*u,m=add(new THREE.TorusGeometry(r*.92,r*.18,5,14),i%2?RD:RB,par);m.position.copy(A).addScaledVector(d,u);m.quaternion.setFromUnitVectors(V(0,0,1),d.clone().normalize());}};
// 身體：駝著的軀幹，背上是一片蒼白的皮，底下是暗紅色的肋紋
const tb=new THREE.Group();b.add(tb);DEF=tb;const SPN=new THREE.CatmullRomCurve3([V(0,3.45,-.95),V(0,3.95,-.4),V(0,4.38,.15),V(0,4.75,.42)]);
for(let i=0;i<=10;i++){const u=i/10,p=SPN.getPoint(u),r=.36+.12*Math.sin(u*Math.PI);sph(r,RB,null,p.toArray(),[1,.9,1]);const m=add(new THREE.TorusGeometry(r*.98,r*.13,5,16),i%2?RD:RB,null);m.position.copy(p);m.quaternion.setFromUnitVectors(V(0,0,1),SPN.getTangent(u));}
for(let i=0;i<=14;i++){const u=i/14,p=SPN.getPoint(u),tg=SPN.getTangent(u),n=V(1,0,0).cross(tg).normalize().negate(),r=.36+.12*Math.sin(u*Math.PI);const m=sph(r*1.02,SK,null,p.clone().addScaledVector(n,r*.32).toArray(),[1.1,.6,1.5]);m.quaternion.setFromUnitVectors(UP,n);}sph(.42,SK,null,[0,4.5,.22],[1.1,.8,.9]);[-1,1].forEach(s=>sph(.26,SK,null,[s*.36,4.38,.25],[.9,.8,1.1]));
for(let i=0;i<11;i++){const u=i/10,p=SPN.getPoint(u*.92),tg=SPN.getTangent(u*.92),n=V(1,0,0).cross(tg).normalize().negate(),L=.3+.25*Math.sin(u*Math.PI);const c=add(new THREE.ConeGeometry(.032,L,4),i%3?SP:RD,null);c.position.copy(p).addScaledVector(n,.38+L*.4);c.quaternion.setFromUnitVectors(UP,n.clone().addScaledVector(tg,-.45).normalize());}
// 脖子和頭：一圈一圈的細頸，蒼白的大頭，黑色的小眼睛和一張會吸的小嘴
ribbed(V(0,4.62,.38),V(0,5.15,.68),.17,.13,7,tb);const hd=new THREE.Group();hd.position.set(0,5.52,.78);hd.scale.setScalar(1.18);tb.add(hd);DEF=hd;sph(.36,SK,null,[0,.22,-.16],[.9,1,1.05]);
sph(.4,SK,null,[0,.06,-.04],[.86,1.08,.98]);sph(.3,SK,null,[0,-.14,.1],[.8,.9,.85]);sph(.28,SD,null,[0,.06,.22],[1.05,.3,.5]);[-1,1].forEach(s=>{sph(.075,VD,null,[s*.13,-.02,.3],[1.2,.8,.5]);sph(.018,BM('#ffffff'),null,[s*.13-.02,0,.335]);f.tube([V(s*.05,.32,.28),V(s*.2,.26,.24),V(s*.3,.12,.16)],.012,SD,hd,6);});
sph(.03,VD,null,[0,-.12,.36],[1,1.4,.6]);add(new THREE.TorusGeometry(.04,.016,6,14),M('#5a2430'),hd,[0,-.25,.31]);sph(.03,VD,null,[0,-.25,.32],[1,1,.5]);
// 四條刀刃腿：前腳從肩膀往前插進地面，後腳膝蓋抬高、往後插；關節上各有一根短刺
DEF=b;[-1,1].forEach(s=>{const S=V(s*.46,4.3,.3),E=V(s*.92,3.5,1.0),T=V(s*1.2,.6,1.62);ribbed(S,E,.17,.13,6,b);sph(.14,RD,null,E.toArray());blade(E,T,.13);const c=add(new THREE.ConeGeometry(.03,.5,4),BK,null,E.clone().add(V(s*.05,.25,0)).toArray());c.rotation.z=-s*.25;
const H=V(s*.36,3.5,-.82),K=V(s*.9,4.0,-1.45),T2=V(s*1.1,.6,-1.75);ribbed(H,K,.18,.14,6,b);sph(.15,RD,null,K.toArray());blade(K,T2,.14);const c2=add(new THREE.ConeGeometry(.03,.55,4),BK,null,K.clone().add(V(s*.04,.3,-.05)).toArray());c2.rotation.z=-s*.2;});
f.pack(g,[tb,hd]);return t=>{const br=Math.sin(t*1.2);tb.position.y=br*.03;hd.rotation.set(.1+Math.sin(t*.8)*.08,Math.sin(t*.5)*.35,Math.sin(t*.65)*.12);};});}
const PIECE={dog:buildDog,crow:buildCrow,rat:buildRat,shadow:buildShadow,doll:buildDoll,drowned:buildDrowned,tentacle:buildTentacle,cultist:buildCultist,deer:buildDeer,ghost:buildGhost,fly:buildFly,armor:buildArmor,owl:buildOwl,woman:buildWoman,man:buildMan,angler:buildAngler,burning:buildBurning,skinless:buildSkinless,alien:buildAlien,skullslug:buildSkullslug,hamster:buildHamster,lanky:buildLanky,devourer:buildDevourer,cow:buildCow,xiaoling:buildXiaoling,imp:buildImp,palewhale:buildPalewhale,noctis:buildNoctis,vittorio:buildVittorio,chihaya:buildChihaya,goth:buildGoth,moto:buildMoto,police:buildPolice,houndmaster:buildHoundmaster,ironfist:buildIronfist,kingpin:buildKingpin,bigfoot:buildBigfoot,mothfairy:buildMothfairy,hippie:buildHippie,arsonist:buildArsonist,sorcerer:buildSorcerer,gabriel:buildGabriel,puca:buildPuca,aisling:buildAisling,darius:buildDarius,xenotyrant:buildXenotyrant,xenohybrid:buildXenohybrid,xenotracker:buildXenotracker,xenoleech:buildXenoleech};
// ===== 棋子擺位 =====
const FS=.55,FG=ROOM.figs||{t:[1.5,.8,.8],m:[2.4,-1.2,.9]};
const tFig=buildT(),mFig=buildM();
const FP=V(FG.t[0],F,FG.t[1]),MP=V(FG.m[0],F,FG.m[1]);
[[tFig,FP,FG.t[2]],[mFig,MP,FG.m[2]]].forEach(q=>{q[0].scale.setScalar(FS);q[0].position.copy(q[1]);q[0].rotation.y=q[2]!=null?q[2]:Math.PI/4;room.add(q[0]);});
const PCS=[];
function spawn(kind,at,ry,sc){const g=(PIECE[kind]||PIECE.shadow)();g.position.set(at[0],F,at[1]);g.rotation.y=ry!=null?ry:Math.PI/4;g.scale.setScalar(.001);room.add(g);const q={g,ts:sc||FS,s:0};PCS.push(q);return q;}
const cl=v=>Math.max(-4.2,Math.min(4.2,v));
// v2.4 千早的發光門：沿用夢核的 fdoor，立起來、打開、關上、消散（約 4 秒）；畫面用 performance.now 計時
const DOORS=[];
function keyDoor(x,z,ry){const g=new THREE.Group();g.position.set(x,F,z);g.rotation.y=ry;g.scale.setScalar(.001);room.add(g);const pd=DEF;DEF=g;const dg=PROP.fdoor({c:'#4e9497',fc:'#e8eef0',glow:'#b8f4e8',open:0});DEF=pd;
const glow=(s,p,c)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex(),color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));sp.scale.set(s[0],s[1],1);sp.position.set(p[0],p[1],p[2]);g.add(sp);return sp;};
DOORS.push({g,dg,h:[glow([4.6,6],[0,1.8,-.1],'#58b8b0'),glow([1.9,3.6],[0,1.7,.1],'#d8fff6')],t0:performance.now()});}
function doorTick(now){for(let i=DOORS.length-1;i>=0;i--){const d=DOORS[i],u=(now-d.t0)/1000,c=(a,b)=>{const k=Math.max(0,Math.min(1,(u-a)/(b-a)));return k*k*(3-2*k);},op=c(.4,1)*(1-c(3,3.6)),sc=c(0,.4)*(1-c(3.6,4.1));
if(u>4.1){room.remove(d.g);DOORS.splice(i,1);continue;}d.g.scale.set(Math.max(.001,sc),Math.max(.001,.3+.7*sc)*(sc>0?1:.001),Math.max(.001,sc));d.dg.rotation.y=-1.85*op;d.h[0].material.opacity=.5*op*(.9+.1*Math.sin(u*9));d.h[1].material.opacity=.55*op;}}
// 她身後的門；walk：從門裡走出來
function doorAt(p,walk){const q=AM[p.id];if(!q)return;const P=q.g.position,ry=q.g.rotation.y,x=P.x-Math.sin(ry)*1.5,z=P.z-Math.cos(ry)*1.5;keyDoor(x,z,ry);if(walk){q.to=P.clone();P.x=x;P.z=z;q.g.visible=false;q.hold=performance.now()+950;}}
// ===== v2.0 棋子不重疊：擺棋子前先看 1.6 以內有沒有別的棋子，有就往外繞圈找最近的空地 =====
const NEAR=1.6;
const pieces=()=>[tFig.position,mFig.position].concat(PCS.filter(q=>q.ts>0).map(q=>q.to||q.g.position));
const hit=(x,z,L,d)=>L.find(p=>Math.hypot(p.x-x,p.z-z)<(d||NEAR));
// 道具佔的地方：每個零件的外框，貼地的（地毯、血泊）、掛在高處的、發光的光束不算；第一次用到時才量
let OBS=null;
function obstacles(){if(OBS)return OBS;OBS=[];const B=new THREE.Box3();room.updateMatrixWorld(true);PGS.forEach(([g,o])=>{
if(o.k==='cornfield'||o.k==='wheat'){const q=Math.abs(Math.round((o.ry||0)/(Math.PI/2)))%2,c=o.k==='cornfield',w=(o.w||(c?10:2.6))*(o.s||1)/2,d=(o.d||(c?2.5:9))*(o.s||1)/2,x=g.position.x,z=g.position.z;OBS.push(q?[x-d,z-w,x+d,z+w]:[x-w,z-d,x+w,z+d]);return;}
g.traverse(m=>{if(!m.isMesh||!m.geometry||m.material.blending===THREE.AdditiveBlending)return;B.setFromObject(m);if(B.max.y>F+.15&&B.min.y<F+1.8)OBS.push([B.min.x,B.min.z,B.max.x,B.max.z]);});});return OBS;}
const inBox=(x,z,b,m)=>x>b[0]-m&&x<b[2]+m&&z>b[1]-m&&z<b[3]+m;
const inPit=(x,z,m)=>PITS.some(p=>inBox(x,z,[p.x0,p.z0,p.x1,p.z1],m));
const inExit=(x,z)=>!!XT&&XT.dist(x,z)<.9;
// 回傳 [x,z]。wet：蒼白人鯨只能待在水裡，從水池裡找
function freeAt(at,me,wet){const L=pieces().filter(p=>p!==me),x0=at[0],z0=at[1],h=hit(x0,z0,L);if(!h&&!(G&&G.cleared&&inExit(x0,z0)))return at;
const pool=wet&&inPit(x0,z0,0),ok=(x,z)=>x>=-4.2&&x<=X1-.8&&z>=-4.2&&z<=Z1-.8&&!hit(x,z,L,1.85)&&!inExit(x,z)&&(wet?!pool||inPit(x,z,-.3):!inPit(x,z,.5)&&!obstacles().some(b=>inBox(x,z,b,.6)));
const a0=h&&Math.hypot(x0-h.x,z0-h.z)>.05?Math.atan2(z0-h.z,x0-h.x):Math.PI/4;
for(let r=.5;r<=7;r+=.5)for(let i=0;i<8;i++){const a=a0+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/4,x=x0+Math.cos(a)*r,z=z0+Math.sin(a)*r;if(ok(x,z))return[x,z];}
console.warn('[箱庭] 找不到空地，棋子照原本的位置擺：',at);return at;}
const SLOT=(ROOM.allyAt||[[FP.x-1.4,FP.z+1.1],[MP.x+1.3,MP.z+1.2],[FP.x+.3,FP.z+2]]).map(s=>[cl(s[0]),cl(s[1])]);
// ===== 燈光：GM 依場景挑選 =====
const amb=new THREE.AmbientLight(0xffffff,.5),sun=new THREE.DirectionalLight(0xffffff,.8),fill=new THREE.DirectionalLight(0xffffff,.25);S.add(amb,sun,fill,sun.target,fill.target);
sun.target.position.set(0,1,0);fill.target.position.set(0,1,0);fill.position.set(8,6,10);
const LP={morning:{a:'#a4a9b4',s:'#fff0dc',d:[-9,8,3],l:.25,e:.55,sh:.75},noon:{a:'#ababab',s:'#ffffff',d:[-6,12,5],l:.15,e:.45,sh:.8},
dusk:{a:'#8a6a72',s:'#ffa060',d:[-10,4,1],l:.7,e:.75,sh:.7},night:{a:'#3c4672',s:'#8095d6',d:[5,10,-3],l:1.4,e:1,sh:.28},
dread:{a:'#3a2436',s:'#a05a6a',d:[4,10,-4],l:.85,e:.7,sh:.12,fl:.5},candle:{a:'#3a2a24',s:'#ff9a50',d:[2,6,4],l:1.6,e:1,sh:.1,fl:.2},
cave:{a:'#1e3c4c',s:'#5fc8dc',d:[0,10,0],l:.4,e:.4,sh:.05,wv:1},
moon:{a:'#2e3550',s:'#b8c8ff',d:[-8,10,4],l:1.1,e:.9,sh:.4},storm:{a:'#2a3038',s:'#9aa8b8',d:[-6,10,2],l:1.0,e:.8,sh:.25,fl:.35},
blood:{a:'#3a1418',s:'#ff4a3a',d:[3,8,5],l:1.2,e:.9,sh:.15,fl:.3},
neon:{a:'#3a2a5a',s:'#ff6ac8',d:[6,8,4],l:1.3,e:1,sh:.5},projector:{a:'#1c1e2c',s:'#c8d4ff',d:[0,6,10],l:.9,e:.8,sh:.2,fl:.12},
stained:{a:'#4a3850',s:'#ffcf8a',d:[-10,8,-2],l:.8,e:.8,sh:.9},pastel:{a:'#9a88a8',s:'#e8d0e0',d:[-5,12,6],l:.3,e:.5,sh:.55},fluor:{a:'#9a9a78',s:'#f4f4d0',d:[0,14,0],l:.5,e:.6,sh:.6,fl:.06},
museum:{a:'#8a8070',s:'#fff0d8',d:[-4,14,5],l:.7,e:.7,sh:.55},aquarium:{a:'#1a3450',s:'#5ac0f0',d:[0,10,6],l:.5,e:.6,sh:.35,wv:1},
redneon:{a:'#3a2a30',s:'#ff9a8a',d:[5,8,5],l:1.2,e:1,sh:.75},sodium:{a:'#2a2430',s:'#ffae50',d:[6,9,4],l:1.2,e:1,sh:.75},
hearth:{a:'#4a3028',s:'#ffa060',d:[4,6,6],l:1.2,e:1,sh:.45},ruin:{a:'#3c4048',s:'#d0c8b8',d:[-10,9,-1],l:.6,e:.6,sh:.85,fl:.04},club:{a:'#22163a',s:'#a050ff',d:[6,8,4],l:1.3,e:1,sh:.6},
emergency:{a:'#2a1418',s:'#ff4a3a',d:[3,8,5],l:.5,e:.45,sh:.3,fl:.25},arctic:{a:'#7a88a8',s:'#e0ecff',d:[-6,10,4],l:.5,e:.6,sh:.55},toxic:{a:'#2a3026',s:'#8ac870',d:[4,9,5],l:.8,e:.8,sh:.45,fl:.05},
subway:{a:'#3a3440',s:'#ffcf90',d:[-4,9,6],l:1.2,e:.9,sh:.35,fl:.04},poolglow:{a:'#163038',s:'#58b0b8',d:[2,10,6],l:.9,e:.9,sh:.3,wv:1},sanctum:{a:'#33443a',s:'#ffc890',d:[-5,9,5],l:1.1,e:.85,sh:.45},riad:{a:'#c4b8ae',s:'#fff4e4',d:[-7,12,5],l:.4,e:.5,sh:.65},
train:{a:'#3a3446',s:'#ffcf96',d:[4,8,6],l:1.3,e:1,sh:.55,fl:.03},cafe:{a:'#8a7462',s:'#ffd9a8',d:[-8,7,4],l:.8,e:.8,sh:.75},attic:{a:'#6a5448',s:'#ffc890',d:[-6,8,3],l:1.1,e:.9,sh:.6},onsen:{a:'#5e5a66',s:'#ffcf9a',d:[-7,7,4],l:1.0,e:.85,sh:.5,wv:.3},fog:{a:'#8a9096',s:'#c8ccd0',d:[-4,12,4],l:.7,e:.6,sh:.45},rooftop:{a:'#323c6a',s:'#6a78b8',d:[4,10,-3],l:1.6,e:1.1,sh:.3},
stairwell:{a:'#3a382c',s:'#e8dca0',d:[3,9,5],l:1.4,e:1,sh:.3,fl:.05},laundry:{a:'#3e3460',s:'#ff8ad8',d:[5,9,5],l:1.2,e:1,sh:.55,fl:.03},restroom:{a:'#3e5a5e',s:'#c8f4f0',d:[-3,12,4],l:.8,e:.8,sh:.5,fl:.08},
greenhouse:{a:'#7a5a3a',s:'#ffc870',d:[-8,7,4],l:.6,e:.9,sh:.8},freezer:{a:'#5a7488',s:'#d8f0ff',d:[0,12,3],l:.5,e:.7,sh:.45,fl:.04},hospital:{a:'#34444a',s:'#c8e8e0',d:[-2,12,4],l:1.0,e:.85,sh:.4,fl:.06},arcade:{a:'#6a5a90',s:'#d8c0ff',d:[4,9,5],l:1.2,e:1,sh:.55},
grocery:{a:'#403f3c',s:'#8e8468',d:[4,10,5],l:.9,e:.85,sh:.3},bunker:{a:'#454a40',s:'#c0b088',d:[3,9,5],l:1.1,e:.9,sh:.32,fl:.04},redroom:{a:'#5e2c3e',s:'#c04a44',d:[4,10,5],l:1.4,e:1.1,sh:.3},siumei:{a:'#5c645e',s:'#6c766e',d:[3,11,6],l:.7,e:.8,sh:.3}};
const LS=ROOM.light||{seq:['dusk','night','dread'],at:[0,4,8]};
let flickT=0;
function setNight(n,tt){let A,B,t=0;if(G.cleared&&ROOM.exit&&ROOM.exit.light){A=B=LP[ROOM.exit.light];}else{const at=LS.at,ls=LS.seq;let i=0;while(i<at.length-2&&n>=at[i+1])i++;A=LP[ls[i]];B=LP[ls[i+1]]||A;t=Math.max(0,Math.min(1,(n-at[i])/((at[i+1]!=null?at[i+1]:at[i]+1)-at[i])));}
const c=(p,q)=>new THREE.Color(p).lerp(new THREE.Color(q),t),f=(p,q)=>p+(q-p)*t;
amb.color.copy(c(A.a,B.a));sun.color.copy(c(A.s,B.s));sun.position.set(f(A.d[0],B.d[0]),f(A.d[1],B.d[1]),f(A.d[2],B.d[2]));fill.color.copy(amb.color);
let lk=f(A.l,B.l);const fl=f(A.fl||0,B.fl||0)+(flickT>0?1:0);if(fl>0&&Math.random()<fl*.25)lk*=.25+Math.random()*.6;
const wv=f(A.wv||0,B.wv||0);amb.intensity=wv>0?.5+wv*(.12*Math.sin(tt*1.7)+.08*Math.sin(tt*4.3)):.5;
lamps.forEach(l=>l.intensity=lk);const ge=f(A.e,B.e)*(lk/Math.max(.01,f(A.l,B.l)));GLOW.forEach(m=>m.emissiveIntensity=ge);WIN.forEach(m=>m.emissiveIntensity=f(A.sh,B.sh));}
// ===== 出口：完成時出現的通道 =====
const EX=ROOM.exit||{};const RV=EX.reveal||{wall:'B',at:-3.4};
const revT=(function(){const[c,x]=cvs(48,84),col=new THREE.Color(RV.c||'#4fc3d8');x.fillStyle='#08080a';x.fillRect(0,0,48,84);for(let i=0;i<7;i++){const y=84-12-i*10,s=i*3;x.fillStyle=`rgb(${50-i*6},${48-i*6},${50-i*6})`;x.fillRect(4+s,y,40-2*s,4);}
for(let i=0;i<3;i++){x.fillStyle='#'+col.clone().multiplyScalar(.7+i*.15).getHexString();x.fillRect(10+i*6,15+i*3,28-i*12,2);}return T(c);})();
const door=plane(RV.w||1.7,RV.h||2.8,M('#ffffff',{map:revT,e:RV.c||'#4fc3d8'}),RV.wall==='L'?[-4.96,F+(RV.h||2.8)/2,RV.at||0]:[RV.at||0,F+(RV.h||2.8)/2,-4.96],RV.wall==='L'?Math.PI/2:0);door.visible=false;
const doorL=new THREE.PointLight(RV.c||'#4fc3d8',0,6,1.4);doorL.position.set(RV.wall==='L'?-4.2:(RV.at||0),F+1.3,RV.wall==='L'?(RV.at||0):-4.2);room.add(doorL);
// v2.0 出口的樣子：k 是 car（開進來的車）、path（地上的光路）、hatch（地板的井口）。沒寫或 door 就是上面牆上的通道
// 每一種都回傳 {dist(x,z) 離出口多遠, open() 房間完成, reset() 重新開始, tick(dt)}
const XK=RV.show===false?'door':RV.k||'door';
const rectD=(x,z,x0,z0,x1,z1)=>Math.hypot(Math.max(x0-x,0,x-x1),Math.max(z0-z,0,z-z1));
const ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
const addM=(c,op,map)=>new THREE.MeshBasicMaterial({color:c,map:map||null,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
// 車從房間前方或右方的開放側開進來，轉個彎停好；車燈先微亮，停好以後閃一下才全亮
function exitCar(){const px=RV.x||0,pz=RV.z||0,ry=RV.ry||0,lc=RV.lc||'#ffe0a0',g=placeProp({k:'car',x:px,z:pz,ry,c:RV.c,lights:true});PGS.pop();
const D=CARWAY(px,pz,ry),ms=[],A=[];let sp=null,hl=null;
const bg=new THREE.Group();bg.rotation.y=Math.PI/2;g.add(bg);const tone=(op,map)=>{const m=addM(lc,op,map);A.push([m,op]);return m;};
const bt=(()=>{const[k,x]=cvs(2,32);for(let j=0;j<32;j++){x.fillStyle=`rgba(255,255,255,${Math.pow(1-j/31,1.5).toFixed(3)})`;x.fillRect(0,j,2,1);}return T(k);})(),pt=(()=>{const[k,x]=cvs(24,48);for(let j=0;j<48;j++)for(let i=0;i<24;i++){const v=j/47,u=Math.abs(i/23-.5)*2,e=.3+v*.7,q=Math.max(0,1-Math.pow(u/e,2))*Math.min(1,v*5)*(1-v);x.fillStyle=`rgba(255,255,255,${(Math.round(q*7)/7).toFixed(3)})`;x.fillRect(i,j,1,1);}return T(k);})();
const bl=6;[-1,1].forEach(s=>{const X=s*.55;[[1.05,.16],[.5,.24]].forEach(q=>{const m=add(new THREE.ConeGeometry(q[0],bl,18,1,true).translate(0,-bl/2,0),tone(q[1],bt),bg,[X,.74,1.93]);m.rotation.set(-Math.PI/2+.05,0,-s*.03);m.renderOrder=6;});
add(new THREE.CircleGeometry(.42,14),tone(.5),bg,[X,.74,1.97]);add(new THREE.PlaneGeometry(2.4,bl+.6),tone(.45,pt),bg,[X*1.1,.04+.004*s,2+bl/2]).rotation.x=-Math.PI/2;});
g.traverse(m=>{if(m.isSpotLight){sp=m;m.color.set(lc);m.intensity=0;m.distance=14;}else if(m.isMesh){ms.push(m);m.visible=false;if(m.material.color&&m.material.color.getHexString()==='fff4c0'&&m.material.blending===THREE.NormalBlending)hl=m.material;}});
let t=-1;const on=new THREE.Color(lc).lerp(new THREE.Color('#ffffff'),.5),off=new THREE.Color('#6a6250');
return{dist(x,z){const c=Math.cos(ry),s=Math.sin(ry),dx=x-px,dz=z-pz;return rectD(dx*c-dz*s,dx*s+dz*c,-1.95,-.86,1.95,.86);},
open(){t=0;},reset(){t=-1;ms.forEach(m=>m.visible=false);sp.intensity=0;},
tick(dt){if(t<0)return;t+=dt;const q=D(ease(t/3.2));g.position.set(q[0],F,q[1]);g.rotation.y=q[2];ms.forEach(m=>m.visible=true);
const k=t<3.2?.55:t<3.4?.05:t<3.55?1:t<3.65?.15:.97+.03*Math.sin(t*17)*Math.sin(t*3.1);sp.intensity=1.8*k;hl.color.copy(off).lerp(on,k);A.forEach(a=>a[0].opacity=a[1]*k);}};}
// 車的路線：二次貝茲曲線，最後停在 (px,pz)、車頭朝 ry（0 朝 +x）。回傳 u(0～1) → [x,z,車頭方向]。build.py 的 car_way() 是同一條
function CARWAY(px,pz,ry){const h=[Math.cos(ry),-Math.sin(ry)],out=Math.max(h[0],h[1])>.5,r=out?2.6:4.5;let e;
if(out)e=h[0]>=h[1]?[0,-1]:[-1,0];else{const R=a=>[h[0]*Math.cos(a)-h[1]*Math.sin(a),h[0]*Math.sin(a)+h[1]*Math.cos(a)],a=R(.6),b=R(-.6);e=a[0]+a[1]<b[0]+b[1]?a:b;}
const C=[px-h[0]*r,pz-h[1]*r],S=[C[0]-e[0]*17,C[1]-e[1]*17];
return u=>{const v=1-u,x=v*v*S[0]+2*v*u*C[0]+u*u*px,z=v*v*S[1]+2*v*u*C[1]+u*u*pz,dx=v*(C[0]-S[0])+u*(px-C[0]),dz=v*(C[1]-S[1])+u*(pz-C[1]);return[x,z,Math.atan2(-dz,dx)];};}
// 地上的光路：一塊一塊從起點亮到箱庭外，外面那段越遠越淡
function exitPath(){const px=RV.x||0,pz=RV.z||0,w=RV.w||1.4,c=RV.c||'#ffe0a0',ax=RV.dir==='x',a0=ax?px:pz,E=ax?X1:Z1,n=Math.ceil((E+3.5-a0)/.5),L=[];
const tx=(()=>{const[k,x]=cvs(28,10);for(let j=0;j<10;j++)for(let i=0;i<28;i++){const u=Math.abs(i/27-.5)*2,v=(j===0||j===9?.45:1)*(u>.86?.35:u>.7?.75:1)*(.72+rnd()*.28);x.fillStyle=`rgba(255,255,255,${v.toFixed(2)})`;x.fillRect(i,j,1,1);}return T(k);})();
for(let i=0;i<n;i++){const a=a0+(i+.5)*.5,o=Math.max(0,a-E),fd=Math.max(0,1-o/3.5),y=F+(a>E+.05?.02:a>E-.42?.135:.045);const B=new THREE.MeshBasicMaterial({color:shade(c,-.25),map:tx,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}),G2=addM(c,0,tx),q=[];
[B,G2].forEach((m,j)=>{const p=add(new THREE.PlaneGeometry(w,.46),m,null,ax?[a,y+j*.006,pz]:[px,y+j*.006,a]);p.rotation.set(-Math.PI/2,0,ax?Math.PI/2:0);p.visible=false;p.renderOrder=3+j;q.push(p);});L.push({q,B,G2,fd});}
const SPK=[];for(let i=0;i<12;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({color:c,transparent:true,opacity:0,depthWrite:false}));s.scale.set(.07,.07,1);s.visible=false;room.add(s);SPK.push({s,a:rnd(),o:(rnd()-.5)*w,p:rnd()});}
const ml=Math.min((E-a0)/2,2);doorL.position.set(ax?px+ml:px,F+.9,ax?pz:pz+ml);doorL.color.set(c);let t=-1;
return{dist:(x,z)=>ax?rectD(x,z,px,pz-w/2,E+9,pz+w/2):rectD(x,z,px-w/2,pz,px+w/2,E+9),
open(){t=0;},reset(){t=-1;L.forEach(b=>b.q.forEach(p=>p.visible=false));SPK.forEach(b=>b.s.visible=false);doorL.intensity=0;},
tick(dt){if(t<0)return;t+=dt;L.forEach((b,i)=>{const k=Math.min(1,Math.max(0,(t-i*.11)/.35)),wv=.78+.22*Math.sin(t*2.6-i*.55);b.q.forEach(p=>p.visible=k>0);b.B.opacity=.5*k*b.fd;b.G2.opacity=.75*k*b.fd*wv;});
doorL.intensity=Math.min(1.3,t*.8)*(.9+.1*Math.sin(t*2.6));SPK.forEach(b=>{const u=(t*.3+b.p)%1,a=a0+b.a*(E-a0);b.s.visible=t>1.2;b.s.position.set(ax?a:px+b.o,F+.1+u*1.3,ax?pz+b.o:a);b.s.material.opacity=Math.sin(Math.PI*u)*.9;});}};}
// 地板打開的井口（well 石砌井圈、石板滑開）或活板門（trapdoor 木門往後掀），往下看得到發光的井壁和鐵梯
function exitHatch(){const r=HT.r,c=RV.c||'#4fc3d8',tr=HT.trap,g=new THREE.Group();g.position.set(HT.x,F,HT.z);room.add(g);const dp=1.2,hid=[];
const[wc,wx]=cvs(64,32),[ec,ex]=cvs(1,32);if(tr){wx.fillStyle='#5a4230';wx.fillRect(0,0,64,32);for(let i=0;i<8;i++){wx.fillStyle=shade('#6a4c34',(rnd()-.5)*.3);wx.fillRect(i*8,0,7,32);}}else{wx.fillStyle='#3a3c3a';wx.fillRect(0,0,64,32);for(let j=0;j<5;j++)for(let i=-1;i<8;i++){wx.fillStyle=shade('#82847c',(rnd()-.5)*.35);wx.fillRect(i*8+(j%2?4:0),j*6.4,7,5.4);}}
for(let j=0;j<32;j++){const v=Math.round(Math.pow(j/31,1.7)*8)/8;ex.fillStyle=`rgb(${v*255},${v*255},${v*255})`;ex.fillRect(0,j,1,1);}
const wm=M(tr?'#a8a8a8':'#707070',{map:T(wc),e:c,em:T(ec)}),bm=glowM(new THREE.Color(c).lerp(new THREE.Color('#ffffff'),.12).getHex());wm.emissiveIntensity=1.1;
if(tr){const q=r-.01;[[0,-q,0],[0,q,Math.PI],[-q,0,Math.PI/2],[q,0,-Math.PI/2]].forEach(k=>{add(new THREE.PlaneGeometry(q*2,dp),wm,g,[k[0],-dp/2,k[1]]).rotation.y=k[2];});add(new THREE.PlaneGeometry(q*2,q*2),bm,g,[0,-dp+.02,0]).rotation.x=-Math.PI/2;}
else{add(new THREE.CylinderGeometry(r-.01,r-.01,dp,20,1,true),wm,g,[0,-dp/2,0]);add(new THREE.CircleGeometry(r-.01,20),bm,g,[0,-dp+.02,0]).rotation.x=-Math.PI/2;}
const ir=M('#2a2a2e'),pd=DEF;DEF=g;[-.2,.2].forEach(x=>bx(x-.025,-dp,-r*.94,x+.025,.02,-r*.94+.05,ir));for(let i=0;i<4;i++)bx(-.2,-.15-i*.28,-r*.94,.2,-.1-i*.28,-r*.94+.06,ir);
const rim=new THREE.Group(),lid=new THREE.Group();g.add(rim,lid);DEF=rim;
if(tr){const k=M('#4a3222');[[-r-.14,-r-.14,r+.14,-r],[-r-.14,r,r+.14,r+.14],[-r-.14,-r,-r,r],[r,-r,r+.14,r]].forEach(q=>bx(q[0],0,q[1],q[2],.08,q[3],k));
lid.position.set(0,.09,-r);DEF=lid;const n=5;for(let i=0;i<n;i++){const w=r*2/n;bx(-r+i*w+.01,0,0,-r+(i+1)*w-.01,.09,r*2,M(shade('#7a5636',(rnd()-.5)*.25)));}[.35,r*2-.35].forEach(z=>bx(-r+.06,.09,z-.08,r-.06,.13,z+.08,k));const rg=add(new THREE.TorusGeometry(.13,.03,5,10),ir,lid,[0,.12,r*2-.18]);rg.rotation.x=Math.PI/2;}
else{const N=12;for(let j=0;j<2;j++)for(let i=0;i<N;i++){const a=(i+j*.5)/N*Math.PI*2,m=add(new THREE.BoxGeometry(.24,.23,(r+.14)*Math.PI*2/N-.03),M(shade('#8c8c86',(rnd()-.5)*.3)),rim,[Math.cos(a)*(r+.12),.12+j*.24,Math.sin(a)*(r+.12)]);m.rotation.y=-a;}
DEF=lid;const st=M('#7c7c76');add(new THREE.CylinderGeometry(r+.1,r+.12,.13,18),st,lid);add(new THREE.TorusGeometry(r*.55,.03,4,16),M('#5a5a56'),lid,[0,.07,0]).rotation.x=Math.PI/2;bx(-.3,.06,-.04,.3,.1,.04,M('#5a5a56'));}
DEF=pd;
const bt=(()=>{const[k,x]=cvs(2,32);for(let j=0;j<32;j++){x.fillStyle=`rgba(255,255,255,${Math.pow(j/31,1.6).toFixed(3)})`;x.fillRect(0,j,2,1);}return T(k);})(),ray=[];[[1,1.25,.13],[.55,.7,.1]].forEach(q=>{const m=add(new THREE.CylinderGeometry(r*q[1],r*q[0]*.95,3,tr?4:20,1,true,tr?Math.PI/4:0),addM(c,0,bt),g,[0,1.3,0]);if(tr)m.scale.set(1.35,1,1.35);m.renderOrder=6;ray.push([m.material,q[2]]);});
const SPK=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({color:c,transparent:true,opacity:0,depthWrite:false}));s.scale.set(.07,.07,1);g.add(s);SPK.push({s,a:rnd()*6.28,d:rnd()*r*.7,p:rnd()});}
doorL.position.set(HT.x+.3,F+1.7,HT.z+.3);doorL.color.set(c);doorL.distance=7;let t=-1;g.visible=false;
return{dist:(x,z)=>tr?rectD(x,z,HT.x-r-.14,HT.z-r-.14,HT.x+r+.14,HT.z+r+.14):Math.max(0,Math.hypot(x-HT.x,z-HT.z)-r-.24),
open(){t=0;},reset(){t=-1;g.visible=false;HT.plug.visible=true;doorL.intensity=0;},
tick(dt){if(t<0)return;t+=dt;g.visible=true;HT.plug.visible=false;const a=ease(t/.8),b=Math.min(1,Math.max(0,(t-1)/1.5)),e=b*b*(3-2*b);
if(tr){rim.position.y=-.1*(1-a);lid.position.y=.09-.1*(1-a);lid.rotation.x=-e*1.95;}
else{rim.position.y=-.5*(1-a);rim.visible=t>.02;// 石板先跟著井圈升起來，再往左滑開，最後斜靠在井圈旁邊
const sl=Math.min(1,e/.6),fa=Math.max(0,(e-.6)/.4),th=1.3*fa,R=r+.12,ex2=-(r+.3+Math.cos(1.3)*R),sx=-R*1.15*sl;lid.position.set(sx+(ex2-sx)*fa,(.56-.5*(1-a))*(1-fa)+(Math.sin(1.3)*R+.04)*fa,0);lid.rotation.z=th;}
const k=e*(.9+.1*Math.sin(t*2.1)+.04*Math.sin(t*5.3));doorL.intensity=.75*k;wm.emissiveIntensity=(tr?.75:1)*k+.03;ray.forEach(q=>q[0].opacity=q[1]*k);SPK.forEach(q=>{const u=(t*.22+q.p)%1;q.s.position.set(Math.cos(q.a+t*.3)*q.d,-.8+u*3,Math.sin(q.a+t*.3)*q.d);q.s.material.opacity=Math.sin(Math.PI*u)*e;});}};}
const XT=XK==='car'?exitCar():XK==='path'?exitPath():XK==='hatch'?exitHatch():null;
// 房間完成時，站在出口上的棋子先讓開（GM 已經檢查過，這是保險）
const HOME=[[tFig,FP.clone()],[mFig,MP.clone()]];
function makeWay(){if(!XT)return;HOME.forEach(([g])=>{const p=g.position;if(!inExit(p.x,p.z))return;const q=freeAt([p.x,p.z],p);p.x=q[0];p.z=q[1];syncFig();});
PCS.forEach(q=>{const p=q.g.position;if(q.ts<=0||!inExit(p.x,p.z))return;const a=freeAt([p.x,p.z],p);q.to=V(a[0],F,a[1]);});}
function syncFig(){FP.copy(tFig.position);MP.copy(mFig.position);VW.t.t.set(FP.x,FP.y+1.75,FP.z);VW.m.t.set(MP.x,MP.y+1.8,MP.z);}
// ===== 狀態與規則 =====
const RUN=ROOM.run||{title:'調查',goal:'',no:1,total:6};
const CK=RUN.clock||'夜色';
const DEFPC=[{id:'t',name:'特蕾西婭',hp:11,hpM:11,san:60,sk:{偵查:55,聆聽:60,圖書館使用:50,神秘學:35,鎖匠:45,藝術鑑賞:40,說服:50,急救:55,閃避:45,心理學:50,格鬥:45,射擊:30,駕駛:30}},
{id:'m',name:'主人',hp:12,hpM:12,san:65,sk:{偵查:50,聆聽:40,圖書館使用:45,神秘學:20,鎖匠:20,藝術鑑賞:70,說服:55,急救:30,閃避:40,心理學:45,格鬥:50,射擊:45,駕駛:45}}];
const ALLY={dog:{name:'狗狗',hp:6,sk:{偵查:75,聆聽:70,格鬥:50,閃避:50},atk:'咬',dmg:'1d4'},
crow:{name:'烏鴉',hp:4,sk:{偵查:70,叼取:65,格鬥:35,閃避:65},atk:'啄',dmg:'1d2'},
rat:{name:'老鼠',hp:3,sk:{聆聽:65,鑽縫:75,格鬥:30,閃避:70},atk:'咬',dmg:'1d2'},
owl:{name:'白色貓頭鷹',hp:4,sk:{偵查:80,聆聽:75,叼取:55,格鬥:35,閃避:60},atk:'抓',dmg:'1d2'},
woman:{name:'受傷的女子',hp:8,cur:4,human:1,sk:{偵查:45,聆聽:50,急救:60,說服:45,心理學:50,閃避:35,格鬥:25},atk:'推開',dmg:'1d2'},
man:{name:'受傷的男子',hp:10,cur:5,human:1,sk:{偵查:45,鎖匠:50,格鬥:50,閃避:40,射擊:40,急救:30},atk:'揮拳',dmg:'1d3'},
hamster:{name:'敘利亞倉鼠',hp:3,luck:1,sk:{幸運:85,鑽縫:70,聆聽:60,格鬥:20,閃避:70},atk:'咬',dmg:'1d2'},
// v2.2 三位都市的人類夥伴：沒有受傷（well），加入時滿血；guns 是她自己的槍，不放進背包
goth:{name:'哥德風女子',hp:8,human:1,well:1,icon:'ghost',sk:{偵查:45,聆聽:55,神秘學:60,藝術鑑賞:50,心理學:50,閃避:40,格鬥:30},atk:'甩動鏈條皮帶',dmg:'1d3'},
moto:{name:'機車外套女子',hp:10,human:1,well:1,icon:'motorbike',sk:{偵查:45,駕駛:70,鎖匠:55,說服:40,閃避:50,格鬥:50},atk:'甩動銀鏈條',dmg:'1d4'},
police:{name:'武裝女警',hp:12,human:1,well:1,icon:'shield',sk:{偵查:55,聆聽:45,說服:45,急救:45,閃避:45,格鬥:50,射擊:55,駕駛:45},guns:[{n:'用「衝鋒槍」點放',dmg:'1d8',sk:'射擊'}],atk:'用槍托攻擊',dmg:'1d4'},
hippie:{name:'嬉皮男子',hp:9,human:1,well:1,icon:'peace',sk:{說服:60,心理學:55,駕駛:50,聆聽:45,藝術鑑賞:45,射擊:40,閃避:40,格鬥:35},guns:[{n:'用兩把「M36」連射',dmg:'1d4',sk:'射擊',shots:2}],atk:'用槍柄敲',dmg:'1d3'},
// v2.7 噗卡群：只能由艾斯林的「召喚奇蹟」登場（only），HP 同時代表剩幾隻（HP ÷ 2 無條件進位），也就是因果律吞噬還能用幾次
puca:{name:'噗卡群',hp:4,only:'aisling',icon:'butterfly',sk:{鎖匠:75,聆聽:60,閃避:70,格鬥:30},atk:'抓',dmg:'1d2'}};
// v1.5 傳奇夥伴：完整數值、有 SAN、一個專屬能力，可以依劇情退場；一局最多 2 位，退場後不會回來（rules.md「傳奇夥伴」）
// bored：嫌無聊（v2.4，每個房間開始時檢查，主角沒有變糟就離開）；bail：開場落跑（有怪物的房間，d100 擲出這個數字以下就離開）；flee：途中撤退（看到理智損失很大的怪物、HP 掉到一半以下）
const LEG={xiaoling:{name:'李曉玲',short:'曉玲',hp:8,san:40,icon:'bolt',
sk:{偵查:40,聆聽:30,圖書館使用:70,神秘學:15,鎖匠:65,藝術鑑賞:60,說服:50,急救:10,閃避:20,心理學:50,格鬥:40,射擊:45,駕駛:30},
guns:[{n:'用「Glock 手槍」射擊',dmg:'1d6',sk:'射擊'}],fist:{n:'近身攻擊',dmg:'1d3',sk:'格鬥'},bail:50,flee:1,
ab:{id:'raven',name:'渡鴉低語',icon:'feather',night:1,san:['0','1d3'],note:'花 1 格{ck}・主角兩人理智 0/1d3・換一條線索・整場限一次'},
look:['看什麼看？要刺青的話先預約喔。','這套衣服很貴的，弄髒了要賠。','放心，情報費我算你們便宜一點。','天上的眼睛，什麼都看得見喔。','我只是來收錢的，打架別找我。','這裡訊號好差……我的網路呢。','特蕾西婭小姐，妳的耳環哪裡買的？'],
lookLow:['……我說，現在走還來得及吧？','這不在合約裡，要加錢的。','我的指甲斷了……今天真是夠了。'],
hello:['嗨，兩位。錢帶來了嗎？','先說好，危險的事我可不幹喔。','又是你們啊。這次要查什麼？'],
join:['曉玲小姐，這次也拜託您了。','……曉玲小姐，報酬的事等等再談。'],
okL:['小事一樁，記得付錢。','看吧，專業的就是不一樣。','這個算額外服務喔。'],ngL:['嘖，今天手感不好。','……別看我，這不是我的專長。'],
ok:['不愧是曉玲小姐。','曉玲小姐，幫了大忙。'],ng:['曉玲小姐也沒辦法嗎……','沒關係，換我們來。'],
abT:['曉玲的手機震了一下，她把螢幕轉向我們，傳來一串檔案。打開的那一刻，兩人都看見了不該看的東西……','曉玲敲了幾下鍵盤，螢幕上跳出一張模糊的照片。照片角落，有什麼東西正盯著鏡頭……'],
abLine:['這條很貴的喔，記在主人的帳上。','情報到了。錢照舊匯到老地方。','渡鴉說的話，從來不會錯。'],
bailT:['曉玲看了一眼手機：「店裡有客人臨時預約，我先回去啦。情報費記得匯。」她揮揮手，那隻霓虹色的腿很快就消失在轉角。','「這地方的氣氛不太妙……啊，我突然想起來還有一單生意。」曉玲說完，頭也不回地走了。','曉玲把耳機塞回耳朵：「接下來是你們的工作。有新情報我再傳訊息。」靴子的聲音漸漸遠了。'],
leave:{hurt:'「……不行，這樣下去會留疤的。」曉玲按著傷口往後退：「剩下的交給你們，帳單照寄！」說完就溜走了。',
scary:'曉玲盯著那東西，臉色一下子變得慘白：「這、這不在合約裡！」她轉身就跑，靴子的聲音很快就聽不見了。',
mad:'曉玲抱著頭笑了起來，笑聲越來越尖……「天上的眼睛在看……」她跌跌撞撞地跑了出去，再也叫不回來了。',
down:'曉玲倒在地上，勉強撐起身子：「……我、我先撤了……」她扶著牆，一拐一拐地離開了。'},
stay:'曉玲想往後退，卻發現退路被堵死了。「……可惡，這筆算你們欠我的！」她拔出大腿上的 Glock。',
bye:{bail:'……曉玲小姐還是走了呢。',hurt:'曉玲小姐，路上小心。',scary:'曉玲小姐！……算了，她跑得比誰都快。',mad:'曉玲小姐！……不行，追不上了。',down:'曉玲小姐……請保重。'},
why:{bail:'開場落跑',hurt:'受傷撤退',scary:'被怪物嚇跑',mad:'發瘋離開',down:'倒下撤退'}},noctis:{name:'諾克提斯',short:'諾克提斯',hp:6,san:60,icon:'eye',
sk:{偵查:35,聆聽:50,圖書館使用:70,神秘學:70,鎖匠:10,藝術鑑賞:30,說服:45,急救:30,閃避:40,心理學:30,格鬥:40,射擊:10,駕駛:55},
guns:[],fist:{n:'近身攻擊',dmg:'1d2',sk:'格鬥'},bail:0,flee:0,
ab:{id:'fortune',name:'幸與不幸',icon:'clover',passive:1,ok:30,note:'被動・她的非戰鬥檢定失敗時再擲 d100：30 以下改成成功；31 以上照常失敗，還會召喚一隻低階惡魔'},
look:['嗨嗨！今天的部落格素材就靠你們了！','主人先生，要不要幫你看手相？免費喔。','這個捕夢網會幫我擋掉壞東西……大概啦。','大腿上的眼睛？它會幫我看著背後喔。','特蕾西婭，別瞪我嘛，我只是站近一點。','鬼屋探險第 47 回，開始直播！……開玩笑的。','我聽到了……啊不是，是我肚子在叫。'],
lookLow:['……呃，我是不是又搞砸了什麼？','我沒事！……應該啦，大概。','這裡好吵……好多人在哭。'],
hello:['哈囉！又見面了，主人先生！','我來了！今天的鬼故事從哪裡開始？','嘿，特蕾西婭！別那種表情嘛～'],
join:['……諾克提斯小姐，請離主人遠一點。','諾克提斯小姐，這次請不要再闖禍了。','……又是妳啊。主人，請站到我這邊來。'],
okL:['看吧！我就說我很可靠！','耶！這段一定要寫進部落格！','小意思～靈媒的直覺很準的。'],ngL:['哎呀，手滑了一下……','咦？剛剛那個不算啦！'],
ok:['……做得不錯，諾克提斯小姐。','這次總算幫上忙了呢。'],ng:['……果然。','諾克提斯小姐，請小心一點。'],
luckT:['諾克提斯「哇啊」一聲差點跌倒，手卻剛好按到了該按的地方——竟然成了。','眼看就要搞砸，諾克提斯卻歪打正著，莫名其妙地成功了。','諾克提斯閉上眼睛亂猜一通……結果偏偏猜中了。'],
luckL:['……看吧，我就說會成功的！','運氣也是實力的一部分嘛！','是捕夢網保佑我！'],
oopsT:['諾克提斯腳邊冒出一陣紅霧，霧裡傳來尖細的竊笑——她好像又叫出了什麼不該叫的東西。','空氣裡突然多了一股硫磺味。紅霧裡，一雙黃色的眼睛眨了眨……','諾克提斯嘴裡唸唸有詞想挽回，紅霧卻「噗」地一聲冒了出來。'],
oopsL:['啊……那個，不是我叫的喔？','糟糕，又來了！對不起對不起！','嗚哇，牠又跟過來了！'],
bailT:['諾克提斯看了一眼手機：「啊，我的火車快開了！」她揮揮手跑走了。'],
leave:{hurt:'諾克提斯按著傷口往後退：「抱歉，我、我先撤一下……」說完就躲進了安全的地方。',
scary:'諾克提斯盯著那東西，連笑都笑不出來了：「這個……這個不行……」她轉身就跑。',
mad:'諾克提斯摀著耳朵尖叫：「好多聲音……全都在叫我的名字！」她跌跌撞撞地衝了出去，再也叫不回來了。',
down:'諾克提斯倒在地上，捕夢網的羽毛散了一地：「……抱歉，我先……休息一下……」我們只好讓她躲在安全的角落等待救援。'},
stay:'諾克提斯吞了吞口水：「好啦好啦，我不跑就是了！」她握緊拳頭站到主人身邊。',
bye:{bail:'……諾克提斯小姐走了呢。',hurt:'諾克提斯小姐，請好好休息。',scary:'諾克提斯小姐！……算了，她跑得真快。',mad:'諾克提斯小姐！……不行，追不上了。',down:'諾克提斯小姐……請保重。'},
why:{bail:'開場落跑',hurt:'受傷撤退',scary:'被怪物嚇跑',mad:'發瘋離開',down:'倒下退場'}},vittorio:{name:'維托里奧',short:'維托里奧',hp:13,san:55,icon:'cross',
sk:{偵查:55,聆聽:40,圖書館使用:20,神秘學:50,鎖匠:10,藝術鑑賞:10,說服:35,急救:50,閃避:50,心理學:40,格鬥:65,射擊:70,駕駛:30},
guns:[{n:'用「銀彈左輪」射擊',dmg:'1d10',sk:'射擊'},{n:'用「十字弓」射擊',dmg:'1d8',sk:'射擊'}],fist:{n:'用「念珠指虎」攻擊',dmg:'1d4',sk:'格鬥'},bail:0,flee:0,
ab:{id:'venatio',name:'Venatio Domini',icon:'flame',combat:1,dmg:'2d7+2',san:['0','1d5'],note:'戰鬥中・必定命中・傷害 2d7+2・無視護甲・他自己理智 0/1d5・整場限一次'},
look:['保護羔羊是牧羊人的職責。','精靈女士，我還在看著妳。','銀彈還有十二發，夠用了。','我見過比這還殘酷千倍的煉獄。'],
lookLow:['天父，請再給我一點力氣。','主，給我最後一擊的力量。','拉斐爾的聖火在我體內燃燒'],
hello:['孩子，又見面了。真是如此地湊巧！','把門關上，接下來是我的工作。'],
join:['神父，請不要再用那種眼神看我。','維托里奧神父，主人就拜託您了。'],
okL:['主與我同在。','看清楚了。','下一個。'],ngL:['……嘖。','主在考驗我。'],
ok:['身手還是一樣可怕呢。','神父，幫大忙了。'],ng:['神父也有失手的時候呢。','沒關係，換我們來。'],
abT:['維托里奧咬開聖水瓶淋在銀彈上，低聲唸了一句拉丁文。槍聲響起，子彈拖著一道白光——','他把箭頭浸進聖水：「Venatio Domini。」箭離弦的聲音，像一聲禱告。'],
abLine:['Venatio Domini。','以主之名，退下。','我的主，獵殺開始了。','以主之怒，燃盡罪海','拉斐爾的怒火！','你的死期到了，螻蟻。'],
// v1.7 諾克提斯叫出低階惡魔、而他也在隊上時說的話
impL:['……女巫，我們得好好談談。','你以為你能戰勝我嗎？低階螻蟻！','瑪門骯髒的信徒！','回去告訴路西法，我回來了！'],
leave:{chase:'維托里奧退出空彈殼：「這裡交給你們，我去追那東西。」大衣的下襬消失在黑暗裡。',
mad:'維托里奧跪了下來，念珠纏在指間，一遍又一遍地禱告。不管怎麼叫他，他都聽不見了。',
down:'維托里奧倒在地上，還想撐起身子：「……別管我，去關上那扇門。」'},
bye:{chase:'神父……請保重。',mad:'神父！……不行，他聽不見了。',down:'神父，請在這裡等我們回來。'},
why:{chase:'追擊離開',mad:'禱告不止',down:'倒下撤退'}},chihaya:{name:'綾瀨千早',short:'千早',hp:9,san:60,icon:'key',bored:1,
sk:{偵查:40,聆聽:60,圖書館使用:65,神秘學:50,鎖匠:10,藝術鑑賞:70,說服:65,急救:10,閃避:45,心理學:25,格鬥:40,射擊:10,駕駛:10},
guns:[{n:'門之「側踢」',dmg:'1d7',sk:'格鬥',v:45}],fist:{n:'近身攻擊',dmg:'1d3',sk:'格鬥'},star:{n:'繁星之彩',dmg:'1d20',sk:'繁星之彩',v:45},bail:0,flee:0,
doorT:'空氣裡浮出一道門縫的光。一扇發光的門憑空立了起來，門打開，千早從光裡走出來。門在她身後關上，消散了。',
ab:{id:'doorkey',name:'門之「鑰」',icon:'key',table:1,uses:2,note:'擲 1d100 決定門後有什麼・不能重骰'},
look:['……看什麼。我臉上有字嗎。','截稿日？那種東西，門的另一邊沒有。','我只是剛好站在你旁邊。沒有別的意思。','這個房間的開頭寫得不錯。結尾呢？','走慢一點。……我是說，你會漏看線索。','鑰匙很涼。你要摸摸看嗎。……開玩笑的。'],
lookLow:['……沒事。借我靠一下，一下就好。','這一段，我不想寫進小說裡。','你走前面。……我會跟著的。'],
hello:['聽說這裡有故事。我來看看。','好久不見。……我只是對案子有興趣。','別誤會，是門自己開在這裡的。'],
join:['千早小姐，您來得真安靜。','綾瀨老師，這次也請多多指教。'],
okL:['嗯，和我想的一樣。','這句可以留下來。','……你剛才有在看嗎。'],ngL:['無聊。','這一頁，撕掉重寫。'],
ok:['不愧是千早小姐。','老師的眼光真好。'],ng:['千早小姐好像沒什麼興趣呢……','沒關係，換我們來。'],
abT:['千早握住胸前的鑰匙，往空無一物的地方輕輕一轉。一扇發光的門立了起來。','「開門。」千早的聲音很輕。鑰匙轉動的聲音，卻像是從很遠的地方傳來。'],
abLine:['給什麼，不是我決定的。','祂說，這是我現在最需要的。','……你可以站過來一點。'],
leave:{bored:['千早闔上筆記本：「太平靜了，寫不成故事。」她用鑰匙開了一扇門，走進光裡。','「這一章沒有我的戲份。」千早看了主人一眼，停了半拍，還是轉身走進了發光的門。'],
mad:'千早望著沒有人的地方點了點頭，像是在回答誰。門自己打開了，她頭也不回地走了進去。',
down:'千早靠著牆慢慢坐下，鑰匙從指間滑落。一扇門在她身後無聲地打開，把她接了進去。'},
bye:{bored:'千早小姐還是走了呢……好像有點捨不得的樣子。',mad:'千早小姐！……門已經關上了。',down:'千早小姐……請好好休息。'},
why:{bored:'覺得無聊離開',mad:'走進門裡沒有回來',down:'倒下退場'}},aisling:{name:'艾斯林・奎因',short:'艾斯林',hp:9,san:60,icon:'butterfly',
sk:{偵查:55,聆聽:40,圖書館使用:35,神秘學:40,鎖匠:60,藝術鑑賞:15,說服:40,急救:75,閃避:30,心理學:45,格鬥:30,射擊:15,駕駛:30},
guns:[{n:'用「骨鋸」攻擊',dmg:'1d4',sk:'格鬥',v:45}],fist:{n:'近身攻擊',dmg:'1d3',sk:'格鬥'},bail:0,flee:0,
ab:{id:'miracle',name:'召喚奇蹟',icon:'butterfly',summon:'puca',note:'不需擲骰・噗卡群加入隊伍・整場限一次',done:'這場冒險已經用過了'},
// 戰鬥選項「因果律吞噬」：要有噗卡群在場，成功、失敗都扣牠們 2 HP
eat:{id:'devour',name:'因果律吞噬',v:80,hp:'1d5',san:'1d5',night:1},
look:['請先別動，讓我看看傷口。','手套……不能脫。對不起，這個我還說不清楚。','你今天又沒睡飽吧？我看得出來喔。','噗卡說你身上有好玩的味道。別擔心，大概是稱讚。','以前的事？……我只記得你說給我聽的那些。','會痛就說一聲，不用在我面前逞強。','我……真的幫得上忙嗎？','特蕾西婭小姐，妳也要坐下來休息喔。'],
lookLow:['……沒事，我可是上夜班的人。','護理師不會先倒下的。……大概吧。','噗卡，別吵。我還站得住。'],
hello:['晚安。兩位都平安嗎？我一直有點擔心。','我剛下夜班。走吧，路上說給我聽。','又見面了。謝謝你們還願意找我。'],
join:['奎因小姐，有您在就安心多了。','奎因小姐，主人要是逞強，請儘管罵。'],
okL:['看吧，一點都不痛。','好，下一位。','這點小事，比找血管簡單多了。'],ngL:['唉呀，今天手氣不太好。','別那樣看我，我也是會累的。'],
ok:['不愧是奎因小姐。','好俐落的手法。'],ng:['沒關係，奎因小姐，換我們來。','奎因小姐，您是不是太累了？'],
abT:['艾斯林拉緊手套，底下透出綠色的光。紋路一條一條亮了起來，空氣裡多了翅膀拍動的聲音。','「出來吧，別躲了。」艾斯林攤開雙手，綠光從手套的縫隙裡滿了出來，像一群醒過來的螢火蟲。'],
abLine:['出來吧，這兩位是我的恩人。','放心，代價早就付過了。','別盯著牠們看太久，會被捉弄喔。'],
eatT:['艾斯林抬起手，手套發出綠光。噗卡張開小小的嘴，朝著空無一物的地方咬了下去。','「把剛才那些，都吃掉吧。」噗卡笑了起來，綠光掠過所有人的傷口。'],
eatL:['好了，剛才那一下，沒有發生過。','好了……已經不痛了，對吧？','可能性而已，吃掉就沒有了。'],eatNg:['……牠今天好像不想聽話。','唉呀，吃錯了。'],
leave:{mad:'艾斯林慢慢脫下手套，盯著掌心的紋路：「……那個名字，到底是誰的？」她笑著走進黑暗裡，怎麼叫都沒有回頭。',
down:'艾斯林扶著牆坐了下來，還不忘對我們笑一笑：「……換我當病人了呢。」我們把她安置在安全的地方，等待救援。'},
bye:{mad:'奎因小姐！……不行，她聽不見了。',down:'奎因小姐，請好好休息。接下來換我們照顧您。'},
why:{mad:'發瘋離開',down:'倒下等待救援'}},darius:{name:'達瑞斯・霍克',short:'達瑞斯',hp:14,san:45,icon:'radar-2',
sk:{偵查:70,聆聽:50,圖書館使用:50,神秘學:10,鎖匠:20,藝術鑑賞:10,說服:20,急救:50,閃避:25,心理學:30,格鬥:50,射擊:70,駕駛:50},
// v2.9 同一把改裝重型複合槍械：上方六管旋轉槍射穿甲彈（pierce 削護甲、hunt 吃星骸獵殺），下方掛噴火器（hits 次獨立傷害，每次都扣護甲；不算火屬性）
guns:[{n:'異形穿甲彈',dmg:'1d9',sk:'射擊',pierce:2,hunt:1,fx:'ap'},{n:'煉獄噴火器',dmg:'1d3',sk:'射擊',hits:3,fx:'flame'}],fist:{n:'槍托重擊',dmg:'1d3',sk:'格鬥'},bail:0,flee:0,
ab:{id:'hunt',name:'星骸獵殺',icon:'radar-2',hunt:1,note:'被動・隊伍每拿到一項弱點物品就多一層解析，異形穿甲彈追加 1d2／1d4／1d6'},
look:['先弄懂獵物，再扣扳機。','孩子，你的推理不輸我們部門的分析師。','精靈小姐，別站在槍口前面。','雷達很安靜。安靜通常不是好事。','這把槍？曉玲弄來的。別問來源。','我不信鬼神，只信解剖台上看得到的東西。','電影裡這時候總有人說「我們分頭行動」。別。','睡不著。……老毛病了。'],
lookLow:['……還不到倒下的時候。','別讓我想起那間汽車旅館。','還能扣扳機。這就夠了。'],
hello:['孩子，精靈小姐。又是同一隻獵物，對吧？','我追這東西追了三個州。你們也是？','曉玲把情報賣了兩次。……算了，一起走。'],
join:['霍克先生，這次也請多指教。','霍克先生，請別把整棟房子燒掉。'],
okL:['目標確認。','和檔案寫的一樣。','追跡的本事還沒退步。'],ngL:['……嘖。老了。','雷達有雜訊。'],
ok:['霍克先生的眼睛還是一樣利。','不愧是前特工。'],ng:['霍克先生也有看漏的時候呢。','沒關係，換我們來。'],
huntL:['弱點記下了。下一發會更痛。','又一個弱點。獵物的底牌越來越少了。','解析完成。……該收網了。'],
fireL:{ap:['穿甲彈，上膛。','別眨眼。','這一發，替他們打的。'],flame:['燒乾淨。','退後，孩子們。','火不會說謊。']},
leave:{mad:'達瑞斯盯著自己的雙手，像在看別人的手：「……汽車旅館。我又回到那間房間了。」他放下槍，頭也不回地走進黑暗。',
down:'達瑞斯單膝跪下，用槍托撐著地面：「……去。獵物還沒倒下。」我們把他安置在安全的地方，等待救援。'},
bye:{mad:'霍克先生！……他聽不見了。',down:'霍克先生，請在這裡等我們回來。'},
why:{mad:'發瘋離開',down:'倒下等待救援'}}};
const MON={shadow:{name:'影子人',hp:9,atk:45,dmg:'1d4',san:['0','1d4']},doll:{name:'會動的人偶',hp:6,atk:40,dmg:'1d3',san:['0','1d3']},
drowned:{name:'溺死者',hp:12,atk:50,dmg:'1d6',san:['1','1d6']},tentacle:{name:'深淵觸手',hp:15,atk:55,dmg:'1d6',armor:1,attacks:2,san:['1','1d8']},
cultist:{name:'黃袍邪教徒',hp:10,atk:50,dmg:'1d6',san:['0','1d3']},deer:{name:'菌化的鹿',hp:11,atk:45,dmg:'1d6',san:['1','1d4']},ghost:{name:'幽靈',hp:8,atk:40,dmg:'1d4',armor:2,san:['1','1d6']},
fly:{name:'腫脹的巨蠅',hp:12,atk:45,dmg:'1d6',san:['1','1d6']},armor:{name:'生鏽的鎧甲',hp:14,atk:50,dmg:'1d8',armor:2,san:['0','1d6']},
angler:{name:'燈籠魚頭的漁夫',hp:13,atk:55,dmg:'1d8',san:['1','1d6']},burning:{name:'燃燒的男人',hp:11,atk:50,dmg:'1d6',san:['1','1d6']},
skinless:{name:'無皮者',hp:12,atk:50,dmg:'1d6',san:['1','1d6']},alien:{name:'外星軟體異形',hp:10,atk:50,dmg:'1d4',attacks:2,san:['1','1d8']},skullslug:{name:'骷髏頭骨蛞蝓',hp:14,atk:45,dmg:'1d8',armor:1,san:['1','1d6']},
lanky:{name:'害羞的瘦長者',hp:12,atk:40,dmg:'1d8',san:['1','1d6']},devourer:{name:'吞食者',hp:16,atk:55,dmg:'1d8',san:['1','1d10']},cow:{name:'肉體變異的乳牛',hp:16,atk:45,dmg:'1d8',armor:1,san:['1','1d6']},
houndmaster:{name:'馴犬師',hp:13,atk:50,dmg:'1d4',attacks:3,san:['0','1d3'],vs:5.8,moves:['第一條杜賓犬撲咬','第二條杜賓犬撲咬','甩出鐵鍊'],t:'鐵鍊拖過地面的聲音停了。一個穿著灰綠色西裝的人站在那裡，腳邊兩條杜賓犬同時抬起頭，露出牙齒。',die:'馴犬師倒了下去，鐵鍊從手裡滑落。兩條杜賓犬停下來，低聲嗚咽著退進了黑暗裡。',fleeT:'我們甩上門，把狗吠聲關在後面。門板被撞了幾下，接著傳來一聲口哨，安靜了。'},
ironfist:{name:'鐵拳黑手黨',hp:16,atk:55,dmg:'1d8+1',san:['0','1d2'],scale:.61,vy:2.1,vs:6.2,moves:['黃銅指虎重拳'],t:'一個高大的光頭壯漢擋住了去路。他捲起袖子，把黃銅指虎一根一根套上手指，對我們笑了笑。',die:'壯漢晃了兩下，像一堵牆一樣倒在地上。黃銅指虎滾到我們腳邊。',fleeT:'我們從他身邊鑽了過去。他沒有追，只是在後面慢慢地把指節按得喀喀響。'},
kingpin:{name:'殘廢的毒梟',hp:11,atk:50,dmg:'1d6',attacks:2,san:['0','1d2'],vy:1.6,vs:5.2,moves:['衝鋒槍掃射'],t:'輪椅的輪子慢慢轉了過來。那個男人晃了晃杯子裡的冰塊，另一隻手舉起了衝鋒槍。',die:'衝鋒槍掉在地上，酒杯也碎了。毒梟癱在輪椅裡，再也舉不起手。',fleeT:'子彈打在我們身後的牆上。我們頭也不回地拐過轉角，輪椅的聲音被甩在後面。'},
bigfoot:{name:'大腳怪',hp:18,atk:55,dmg:'1d10',armor:1,san:['1','1d10'],scale:.64,vy:2.5,vs:8,moves:['掄起巨拳砸下'],t:'一團巨大的黑影站了起來，比門還要高。長毛底下，一雙眼睛亮起了紅光。',die:'大腳怪發出一聲悶吼，重重倒下，地板都跟著震了一下。長毛底下的紅光慢慢熄滅。'},
mothfairy:{name:'白蛾仙子',hp:10,atk:45,dmg:'1d4',san:['0','1d6'],vy:2.75,vs:7.8,moves:['鱗粉旋風'],weak:['滅火器','水桶','水壺','水瓶','濕毛巾','濕毯子'],weakT:'{n}把水霧潑了出去——白蛾仙子縮起翅膀，提燈裡的火也縮成一小點！',
blast:{every:2,dmg:'1d6',n:'塵爆',warn:'發光的鱗粉越飄越濃，提燈裡的火焰不安地跳動……下一輪，牠就會點火！',t:'火焰從提燈裡竄了出來——漫天的鱗粉一口氣炸開！'},t:'燈火飄了過來。提著燈的是一個蒼白的仙子，背上四片蛾翅輕輕一振，發光的粉末就落了滿地。',die:'提燈掉在地上，火熄了。白蛾仙子碎成無數隻小小的白蛾，朝著黑暗飛散。'},
arsonist:{name:'縱火犯',hp:11,atk:50,dmg:'1d6',san:['0','1d3'],vs:5.6,moves:['潑出點燃的汽油'],weak:['滅火器','水桶','水壺','水瓶','濕毛巾','濕毯子'],weakT:'{n}把火撲滅了——縱火犯手上的打火機「嗤」的一聲熄掉，她往後退了好幾步！',t:'刺鼻的汽油味飄了過來。橘色頭髮的女人站在那裡，骷髏面罩底下看不出表情，拇指「喀」的一聲打著了打火機。',die:'縱火犯跪倒在地，汽油桶滾到一旁。打火機從她手裡滑落，火苗閃了兩下，熄了。',fleeT:'身後「轟」的一聲亮了起來，熱氣追著我們的背。我們衝出火光的範圍，遠遠聽見機車發動的聲音。'},
sorcerer:{name:'咒術師',hp:12,atk:50,dmg:'1d6',san:['1','1d6'],vy:2.5,vs:7,moves:['咒文繃帶絞緊'],weak:['御札','護符','鹽','聖水','打火機','火柴','火把'],weakT:'{n}衝上前去——寫滿咒文的繃帶像被燙到一樣縮了回去，能面底下傳出沙啞的慘叫！',t:'寫滿咒文的繃帶在空中慢慢游動。繃帶的中央浮著一張白色的能面，眼縫裡亮起了紅光。',die:'繃帶一條一條失去力氣，落在地上。能面裂成兩半，底下什麼也沒有。',fleeT:'繃帶擦過我們的腳踝，又縮了回去。誦經一樣的低語聲，過了好久才聽不見。'},
gabriel:{name:'大天使加百列',hp:22,atk:60,dmg:'2d6',armor:2,san:['1','1d10'],scale:.58,vy:2.7,vs:8.4,moves:['血肉之翼橫掃'],weak:['聖水','十字架','聖經','鏡子'],weakT:'{n}把它舉了起來——光環上的眼睛一隻接一隻閉上，黑色的翅膀痛苦地蜷縮起來！',t:'燈光變成了血一樣的紅色。黑色的翅膀從翻開的血肉裡展開，光環上的每一隻眼睛，同時轉過來看著我們。',die:'光環「啪」地裂開，上面的眼睛全部失去了光。祂散成一地焦黑的羽毛，空氣裡只剩下走了調的聖歌。',fleeT:'我們不敢回頭，只是一直跑。背後那些視線，過了很久很久才消失。'},
xenotyrant:{name:'外星異形暴君',hp:16,atk:55,dmg:'1d8',armor:1,san:['1','1d10'],scale:.6,vy:2.5,vs:8.2,moves:['巨爪橫掃'],weak:['打火機','火把','火柴','汽油','燃燒瓶','噴燈','火焰噴射器','液態氮','超聲波','超音波'],weakT:'{n}把它對準了牠——甲殼的縫隙冒出白煙，外星異形暴君發出刺耳的尖嘯，往後退了好幾步！',t:'通風口的鐵網整片飛了出來。一個灰色的巨大身影從裡面擠出來，慢慢站直，甲殼的縫隙裡透出紅光，一雙黃色的眼睛亮了起來。',die:'外星異形暴君的甲殼一片一片裂開，紅光從縫隙裡熄滅。牠跪了下去，再也沒有站起來。',fleeT:'我們頭也不回地跑。背後傳來牆壁被撞穿的聲音，一次、兩次……然後安靜了。'},
xenohybrid:{name:'外星人類混種暴君',hp:24,atk:60,dmg:'3d4',armor:2,san:['1','1d10'],scale:.7,vy:2.9,vs:9.4,moves:['利爪撕裂','甲殼重拳'],weak:['打火機','火把','火柴','汽油','燃燒瓶','噴燈','火焰噴射器','液態氮','超聲波','超音波'],weakT:'{n}把它對準了牠——甲殼的縫隙冒出白煙，掛在牠身上的人皮跟著抽搐起來，牠用好幾個人的聲音同時慘叫！',t:'黑暗裡有人在喊救命，聲音很熟悉。我們轉過轉角——站在那裡的東西比門框還高，身上掛著一片一片的人皮，一雙紅色的眼睛低頭看著我們。',say:'……主人，那不是人。不要回應牠。',die:'外星人類混種暴君倒了下去。牠最後發出的聲音，像是很多人同時嘆了一口氣。紅色的眼睛慢慢暗了。',fleeT:'我們拚命地跑。身後那個聲音一直在叫我們的名字，用的是我們認識的人的聲音。'},
xenotracker:{name:'外星異形追蹤者',hp:12,atk:50,dmg:'1d6',san:['1','1d6'],vy:1.7,vs:6.8,moves:['循著血味撲咬'],scent:1,weak:['打火機','火把','火柴','汽油','燃燒瓶','噴燈','火焰噴射器','液態氮','芳香劑','香水','空氣清新劑'],lose:['芳香劑','香水','空氣清新劑'],weakT:'{n}把它朝牠用了下去——外星異形追蹤者往後一縮，發出尖銳的嘶叫！',loseT:'刺鼻的香味蓋過了一切。追蹤者甩著頭不停地嗅，一時間找不到我們在哪裡。',lostT:'外星異形追蹤者抽動著頭，在原地打轉嗅聞……牠找不到目標，這一輪沒有撲過來。',t:'黑暗裡傳來一陣急促的嗅聞聲。一隻淡粉色的東西貼著地面爬了出來，尖長的頭左右擺動，最後停在我們身上，慢慢裂開了嘴。',die:'外星異形追蹤者抽搐了幾下，捲起來的尾巴慢慢鬆開。嗅聞聲停了。',fleeT:'我們拚命地跑，身後的嗅聞聲一路跟著……直到再也聽不見。'},
xenoleech:{name:'外星異形吸食者',hp:11,atk:45,dmg:'2d2',san:['1','1d6'],vy:2.6,vs:7.6,moves:['口器吸食'],weak:['打火機','火把','火柴','汽油','燃燒瓶','噴燈','火焰噴射器','液態氮'],weakT:'{n}把它對準了牠——外星異形吸食者的刀刃腿一陣亂顫，整個身體往後縮了起來！',t:'一陣濕黏的吸吮聲停了下來。那東西從屍體上抬起蒼白的大頭，四條刀刃一樣的長腿一根一根插進地板，朝我們轉了過來。',die:'外星異形吸食者的長腿一根一根折斷，蒼白的頭重重落在地上。吸吮聲終於停了。',fleeT:'牠沒有追上來。回頭看的時候，牠已經又低下頭，回到那具屍體上。'},
imp:{name:'低階惡魔',hp:3,atk:40,dmg:'1d2',san:['0','1d2'],weak:['鹽','聖水','十字架'],banish:'神秘學',poof:'#d42a2a',t:'紅霧散開，一隻小小的紅色惡魔蹲在那裡，咧嘴露出滿口尖牙，兩手冒著火。',say:'……諾克提斯小姐，又是妳。',die:'「噗」的一聲，低階惡魔散成一團紅霧，只留下一股硫磺味。'},
palewhale:{name:'蒼白人鯨',hp:22,atk:60,dmg:'2d6',armor:2,san:['1','1d10'],scale:.85,vy:2.6,vs:8.5,ambush:1,mist:10,face:1,weak:['石油','汽油','燃油','魚叉','探照燈','照明彈','電線','電纜'],t:'水面猛地炸開——一頭蒼白的巨鯨躍出水面，牠的頭是一張人類的骷髏臉！',ambushT:'牠躍出水面的那一刻，就朝我們撲了下來！',mistT:'水面上湧起一片蒼白的海霧，四周一下子看不清楚了（閃避 -10）。',die:'蒼白人鯨發出一聲像人一樣的哀號，翻著灰白的肚子沉回水底，再也沒有浮上來……',fleeT:'我們拚命往離水最遠的地方跑。身後傳來巨大的拍水聲——牠離不開水，追不上來了。'}};
const WP=Object.assign({'武士刀':'1d8','日本刀':'1d8','斧':'1d8','刀':'1d6','球棒':'1d6','鐵管':'1d6','撬棍':'1d6','鏟':'1d6','鍬':'1d6','手電筒':'1d4','燭台':'1d4','手杖':'1d4','匕首':'1d4','剪刀':'1d4','手槍':{dmg:'1d10',sk:'射擊'},'左輪':{dmg:'1d10',sk:'射擊'},'獵槍':{dmg:'2d6',sk:'射擊'}},RUN.weapons||{},ROOM.weapons||{});
const WK=Object.keys(WP).sort((a,b)=>b.length-a.length);
// v1.4 時裝固定加成：萬全準備帶著武器、戰鬥技能固定加成；其他時裝（shopping、resort）沒有任何加成
const OFX={t:{ready:{name:'萬全準備',bonus:{射擊:30,閃避:10},gun:{n:'Schofield 左輪 ×2',dmg:'1d10',sk:'射擊',shots:2,v:'雙槍連射'}}},
m:{ready:{name:'萬全準備',bonus:{射擊:25,格鬥:10},gun:{n:'Berthier 栓動步槍',dmg:'2d6+2',sk:'射擊',v:'射擊'}}}};
const ofx=pc=>pc&&!pc.ally&&OFX[pc.id]&&OFX[pc.id][OUTFIT[pc.id]]||null;
const ofB=(pc,sk)=>{const o=ofx(pc);return o&&o.bonus[sk]||0;};
const ofTag=(pc,sk)=>{const b=ofB(pc,sk),f=fxB(pc,sk);return(b?`（${ofx(pc).name} +${b}）`:'')+(f?`（狀態 ${sgn(f)}）`:'');};
// v2.3 傳奇道具：名稱、效果固定，和劇情、怪物標籤無關；一局 0～1 件。判定只擲一次（不能孤注一擲，好運瓜子、幸與不幸也不適用）
// ok／fail：t 敘述、fx 狀態、hp、san、mon 召喚怪物。cost 每次使用都扣；fx.freeze：夜色不流逝，每停一格就套用 fx.san
const RELIC={stopped_watch:{name:'停在 3:17 的懷錶',uses:1,check:'聆聽',desc:'生鏽的銅懷錶，指針不動。',origin:'某個沒等到人的車站。',
ok:{t:'指針顫了一下，又停住了。四周的聲音忽然全部消失，連灰塵都懸在半空中。',fx:{name:'凝滯的三點十七分',tone:'neutral',nights:1,freeze:1,san:-1,t:'時限暫停，接下來的夜色不會流逝，但靜止的時間會磨損理智。'}},
fail:{t:'錶殼裡傳來滴答聲，越來越快，越來越近——可是指針一動也沒動。',san:['0','1d4']}},
king_yellow_book:{name:'《黃衣之王》的繪本',uses:2,check:'偵查',desc:'封面的金漆剝落了大半，裡面是畫給小孩看的圓潤筆觸。最後幾頁黏在一起，怎麼翻都翻不開。',origin:'一間小出版社印給孩子的讀本，只印了一刷。負責上色的畫家交稿之後，把家裡的窗戶全都塗成了黃色。',
ok:{t:'書頁上的黃色像是會流動。有人在耳邊輕聲說話，告訴你該往哪裡看。',fx:{name:'卡爾克薩的低語',tone:'buff',nights:4,mod:{偵查:15},t:'有個聲音在耳邊指點，該看的地方會自己變得顯眼。'}},
fail:{t:'黏住的那幾頁自己翻開了。畫裡那個披著黃衣的人，轉過頭來看著你。',san:['1d4','1d10']}},
blacked_tape:{name:'標籤被塗黑的錄音帶',uses:1,check:'聆聽',desc:'標籤被黑色簽字筆塗了一層又一層，對著光也看不出原本寫了什麼。磁帶停在中間。',origin:'某個深夜電台的側錄帶。電台的人說，那天晚上沒有播出任何節目。',
ok:{t:'雜音底下還有另一層聲音。聽久了，連牆後的動靜都變得清清楚楚，只是身體總會慢半拍。',fx:{name:'錯頻的聲音',tone:'neutral',nights:4,mod:{聆聽:20,閃避:-10},t:'聽得見另一個頻率的聲音，但眼前的動靜會慢半拍才傳到。'}},
fail:{t:'錄音帶裡的聲音停了一下，接著說出了你的名字。有什麼東西循著聲音過來了。',mon:'shadow'}},
soshiro_wakizashi:{name:'宗四郎的脇差',uses:3,check:'格鬥',cost:{san:-1},desc:'刀鞘纏著褪色的念珠，刀鍔內側刻著不屬於宗四郎的家紋。',origin:'江戶幕府時期，刀狩僧人宗四郎嗜好殺戮，會收繳被他擊敗之人的兵器。這把脇差是他的戰利品之一，刀身至今記得兩任主人的殺意。',
ok:{t:'刀出鞘的瞬間，呼吸靜了下來。手腕自己記起了從來沒學過的架式。',fx:{name:'殘心',tone:'buff',nights:2,mod:{格鬥:20},t:'出刀之後心神不散，身體記得前任主人的架式。'}},
fail:{t:'刀身在鞘裡掙扎了一下，刀刃轉向了握刀的人。',hp:'1d3',fx:{name:'刃的反噬',tone:'debuff',nights:2,mod:{格鬥:-10},t:'刀不承認這個主人，握刀的手還在發抖。'}}},
eye_butterfly:{name:'人眼蝴蝶的標本',uses:1,check:'偵查',desc:'玻璃框裡的蝴蝶，翅膀上有兩枚像瞳孔的斑紋。換個角度看，斑紋好像也跟著轉了過來。',origin:'一位昆蟲學家在同一個地方採集了七年，只得到這一隻。他的筆記最後一頁寫著：不是我找到牠的。',
ok:{t:'翅膀上的瞳孔眨了一下。視野忽然多了一個角度，像是有誰把眼睛借給了你。',fx:{name:'蝶之眼',tone:'buff',nights:3,mod:{偵查:20},t:'多了一雙借來的眼睛，連死角都看得見。'}},
fail:{t:'翅膀上的瞳孔縮小了，對準了你。從這一刻起，背後一直有視線。',fx:{name:'被注視',tone:'debuff',nights:3,mod:{閃避:-15},t:'一直有視線黏在背上，身體忍不住僵住。'}}},
weeping_viscera:{name:'流出黑色膿血的內臟',uses:2,check:'偵查',desc:'不知道屬於什麼生物的器官，摸起來還是溫的。黑色的膿血底下，好像包著一顆又圓又硬的東西。',origin:'某個漁村祭神的供品。村民說，內臟裡的珍珠越大，代表神明那一年吃得越飽。',
ok:{t:'手指在膿血裡摸到一顆珍珠。握住它的時候，周圍的每一個細節都湧了過來。',fx:{name:'穢神內臟的珍珠',tone:'buff',nights:6,mod:{偵查:10,聆聽:10},t:'握著珍珠，眼睛和耳朵都變得異常敏銳。'}},
fail:{t:'那團器官在手裡收縮了一下，像是還在呼吸。黑色的血順著手腕往上爬。',san:['1d3','1d8']}}};
// 16×16 像素 icon：'.' 透明，其他字元對照 RPAL。道具和它給的狀態共用同一個
const RPAL={k:'#241c1a',b:'#8a5a30',g:'#c98d4a',c:'#efe3c2',d:'#3a2c28',r:'#8c2f38',R:'#b84a50',y:'#e2bf3a',Y:'#f5dc74',w:'#f4f1e8',s:'#b9c3c9',S:'#7f8b94',n:'#5c4a78',p:'#8f78b0',P:'#c3b0dc',x:'#08060a',m:'#5a1a26',t:'#9a938a',e:'#4e9497',E:'#8ed0d0',K:'#3a3b3f',j:'#1f5a38',f:'#2f9e5c',F:'#6fe89a',h:'#d4ffe0'};
const RICO={stopped_watch:['......kkkk......','......kggk......','.......gg.......','....kkkkkkkk....','...kggggggbbk...','..kggccddccbbk..','.kggccccccccbbk.','.kgccccccccccbk.','.kgdccckkkcccbk.','.kgdccckcckkdbk.','.kgccccccccccbk.','.kbbccccccccbbk.','..kbbccddccbbk..','...kbbbbbbbbk...','....kkkkkkkk....','................'],
king_yellow_book:['................','................','..kkkkk..kkkkk..','.kcccccckcccccck','.kcddddckcyyyyck','.kcccccckcyYYyck','.kcdddcckcyYYyck','.kcccccckcyyyyck','.kcddddckcyyyyck','.kcccccckccyyyck','.kcdddcckcccyyck','.kcccccckcccycck','.krrrrrrkrrrrrrk','..kkkkkkkkkkkkk.','................','................'],
blacked_tape:['................','................','.kkkkkkkkkkkkkk.','.kttttttttttttk.','.ktwwwwwwwwwwtk.','.ktwxxxxxxxxwtk.','.ktwxxxxxxxxwtk.','.ktwwwwwwwwwwtk.','.ktkkkkkkkkkktk.','.ktkwwkkkkwwktk.','.ktkwwkkkkwwktk.','.ktkkkkkkkkkktk.','.kttttttttttttk.','.kttSSSSSSSSttk.','.kkkkkkkkkkkkkk.','................'],
soshiro_wakizashi:['.............kk.','............kwk.','...........kwsk.','..........kwsk..','.........kwsk...','........kwsk....','.......kwsk.....','......kwsk......','..kk.kwsk.......','..kgkwsk........','...kYgk.........','...krgYk........','..krkkkgk.......','.krk...kk.......','krk.............','.k..............'],
eye_butterfly:['................','.....k....k.....','......k..k......','.kkk..k..k..kkk.','knnnk..kk..knnnk','knppnk.kk.knppnk','npPPPnkkkknPPPpn','npPwwPnkknPwwPpn','npwxxwnkknwxxwpn','npPwwPnkknPwwPpn','knpPPnkkkknPPpnk','.knnnk.kk.knnnk.','.knppnkkkknppnk.','..knpnk..knpnk..','...kkk....kkk...','................'],
weeping_viscera:['.......rr.......','.......rR.......','...kkkkrRkkk....','..krrrrrRrrrk...','.krRRrrrrrrrmk..','.krRrrrrRRrrmk..','krRrrmrrrRrrrmk.','krrrmmrrrrrrrmk.','krrrrmmrrwcrmmk.','.krrrrrrrccrmk..','.kmrrrxxrrrmmk..','..kmmxxxxmmxk...','...kkxxkkkxxk...','.....xx...xx....','.....x....x.....','.....x..........']};
// v2.4 狀態用的像素 icon（傳奇夥伴給的狀態）；角色卡、按鈕、記錄一律用 LEG 的白色線條 icon
const LICO={chihaya:['................','...KKKK.........','..KeEEeK........','.KeEKKeeK.......','.KEK..KeK.......','.KEK..KeK.......','.KeeKKeeK.......','..KeeeeeeK......','...KKKKeEeK.....','.......KeEeK....','........KeEeKK..','.........KeEeeK.','..........KeeKK.','.........KeeEeK.','..........KKKeeK','.............KK.']};
// v2.6 行動選項的圖示規則：傳奇夥伴的專屬能力、傳奇道具的按鈕一律用 16×16 彩色像素 icon（和狀態同一種），不用白色線條。
// 以能力 id 查表；千早的能力和她給的狀態是同一把鑰匙。新增主動能力時要在這裡補一個
const ACICO={doorkey:LICO.chihaya,
raven:['................','..........KKKK..','........KKnnnpK.','.......KnnnppPK.','......KnnnpPpnK.','.....KnnnpPpnnK.','....KnnnpPpnnK..','....KnnpPpnnnK..','...KnnpPpnnnK...','...KnpPpnnKK....','...KpPpnnnK.....','...KPpnKKK......','..KPKKK.........','.KPK............','.KK.............','................'],
// v2.7 艾斯林的專屬 icon（綠色小妖精）：召喚奇蹟的按鈕用；角色卡和記錄和其他傳奇夥伴一樣用白色線條；devour 是因果律吞噬
miracle:['................','.ff..........ff.','fFFf..j..j..fFFf','fFhFf.jjjj.fFhFf','fFhhFfjwwjfFhhFf','.fFhhFjjjjFhhFf.','.fFFhhFjjFhhFFf.','..ffFFFjjFFFff..','...fffjjjjfff...','..fFFfjjjjfFFf..','.fFhFf.jj.fFhFf.','.fFhf..jj..fhFf.','..ff..j..j..ff..','......j..j......','.....j....j.....','................'],
devour:['................','.....jjjjj......','...jjFFFFFjj....','..jFFFFFFFFFj...','..jFFwkFFFFwj...','.jFFFwkFFwkj....','.jFFFFFFwkj...h.','.jFFFFFwkj...hwh','.jfFFFFFwkj...h.','.jfFFFFFFwkj....','..jfFFFFFFFwj...','..jffFFFFFFFj...','...jjffFFFjj....','.....jjjjj......','................','................'],
// v2.9 達瑞斯的星骸獵殺（綠色雷達）：被動能力沒有按鈕，用在角色卡的弱點解析層數
hunt:['.......kk.......','....kkkjjkkk....','...kjjjfjjhhk...','..kjjjjffjhFjk..','.kjjjffffhhFfjk.','.kjjffjfhhFfjjk.','.kjjfjjhhFjfjjk.','kjfffffhFfffffjk','kjjffjjfjjjffjjk','.kjjfjjfjjjfjjk.','.kjjFhjfjjffjjk.','.kjjFffffffjjjk.','..kjjjjffjjjjk..','...kjjjfjjjjk...','....kkkjjkkk....','.......kk.......'],
venatio:['................','.......R........','.......RR.......','......RRR.......','......RgRR......','.....RRgRR.R....','...R.RgggRRR....','..RR.RgygRRR....','..RRRRgyggRRR...','..RRggyyygRRR...','..RRgyyYyyggRR..','..RRgyYYYyygRR..','..RRgyYwYYygRR..','...RRgyYwYygR...','....RRggggRR....','......RRRR......']};
const icoC={};
function pxIco(id){const A=RICO[id]||LICO[id]||ACICO[id];if(!A)return'';if(!icoC[id]){let r='';A.forEach((l,y)=>{for(let x=0;x<16;){const c=l[x];let n=1;while(x+n<16&&l[x+n]===c)n++;if(c!=='.')r+=`<rect x="${x}" y="${y}" width="${n}" height="1" fill="${RPAL[c]}"/>`;x+=n;}});
icoC[id]=`<span class="px" aria-hidden="true"><svg viewBox="0 0 16 16" shape-rendering="crispEdges">${r}</svg></span>`;}return icoC[id];}
const abIco=ab=>pxIco(ab.id)||`<i class="ti ti-${ab.icon||'sparkles'}" aria-hidden="true"></i>`;
// 傳奇夥伴的白色線條 icon：角色卡的名字前面，和記錄裡他們的對話、能力、判定前面（v2.6 起每一位都有）
const lgIco=k=>`<i class="ti ti-${LEG[k].icon}" aria-hidden="true"></i>`;
// ===== 狀態系統（v2.3） =====
// p.fx：[{name,tone,src,mod,left,t,freeze,san,skip}]，跟著狀態碼帶到下一間。tone 是 buff／debuff／neutral；src 是傳奇道具 id、傳奇夥伴 kind，其他來源不寫（齒輪）
// 框色表示好壞，icon 表示來源；持續時間一律用夜色計算
const FXT={buff:'增益',debuff:'減益',neutral:'中立'};
const fxCol=f=>f.tone==='buff'?'#6E9BB0':f.tone==='debuff'?'#A8565A':RELIC[f.src]?'#C2AE4A':LEG[f.src]?'#8C76A8':'#D9D4C7';
const fxIco=f=>RELIC[f.src]?pxIco(f.src):LICO[f.src]?pxIco(f.src):LEG[f.src]?lgIco(f.src):'<i class="ti ti-settings" aria-hidden="true"></i>';
const fxB=(pc,sk)=>(pc&&pc.fx||[]).reduce((t,f)=>t+(f.mod&&f.mod[sk]||0),0);
const sgn=n=>(n>0?'+':'−')+Math.abs(n);
const fxEff=f=>(f.freeze?[`${CK}不流逝`,f.san?`期間 SAN ${sgn(f.san)}`:'']:[]).concat(Object.entries(f.mod||{}).map(([k,v])=>k+' '+sgn(v))).filter(Boolean).join('、')||'沒有數值影響';
const hx=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let FXSKIP=false;// 這次行動結束時夜色會前進：剛得到的狀態不算那一格
function addFx(p,o,src){const f={name:o.name||'異樣',tone:FXT[o.tone]?o.tone:'neutral',left:Math.max(1,o.nights||1)};if(src)f.src=src;['mod','t','freeze','san'].forEach(k=>{if(o[k])f[k]=o[k];});if(FXSKIP&&!f.freeze)f.skip=1;
p.fx=p.fx||[];const i=p.fx.findIndex(q=>q.name===f.name),from=RELIC[src]?RELIC[src].name:LEG[src]?LEG[src].name:'';
if(i>=0){f.left=Math.max(f.left,p.fx[i].left);p.fx[i]=f;}else p.fx.push(f);
log(`狀態｜${p.name}${i>=0?'重新得到':'得到'}「${f.name}」（${FXT[f.tone]}・${fxEff(f)}・持續 ${f.left} 個${CK}）${from?`，來自「${from}」`:''}。${f.t||''}`,'fx',fxCol(f));}
function fxEnd(p,f){p.fx.splice(p.fx.indexOf(f),1);log(`狀態｜${p.name}的「${f.name}」結束了。`,'fx',fxCol(f));}
// 夜色要前進時先問：有沒有人讓它停住。停住的那一格不算時間，其他狀態也不會減少
function fxFreeze(){for(const p of G.pc){const f=(p.fx||[]).find(q=>q.freeze);if(!f)continue;
log(`「${f.name}」讓${CK}停住了，這一格沒有流逝。`,'fx',fxCol(f));if(f.san&&p.san!=null){p.san=Math.max(0,p.san+f.san);log(`${p.name} 理智 ${sgn(f.san)}`,'san');}
if(--f.left<=0)fxEnd(p,f);if(LG(p)&&p.san<=0)legLeave(p,'mad');return true;}return false;}
function fxTick(){G.pc.forEach(p=>(p.fx||[]).slice().forEach(f=>{if(f.skip){delete f.skip;return;}if(--f.left<=0)fxEnd(p,f);}));}
const fxRow=p=>(p.fx||[]).length?`<span class="fxr">${p.fx.map(f=>`<span class="fxi" style="border-color:${fxCol(f)}" role="img" title="${hx(f.name)}：${hx(fxEff(f))}，剩 ${f.left} 個${CK}" aria-label="${hx(f.name)}">${fxIco(f)}</span>`).join('')}</span>`:'';
const fxList=p=>(p.fx||[]).length?`<div class="fxl"><b>${p.name}的狀態</b>${p.fx.map(f=>`<div><span class="fxi" style="border-color:${fxCol(f)}">${fxIco(f)}</span><span><b style="color:${fxCol(f)}">${hx(f.name)}</b>　${hx(fxEff(f))}・剩 ${f.left} 個${CK}</span></div>`).join('')}</div>`:'';
// ===== 使用傳奇道具（v2.3） =====
// G.relic：{id,left,mon}，一局只會有一件。主角和傳奇夥伴可以用；戰鬥中使用會花掉這次行動，平常使用不花夜色
const canRel=p=>p&&(!p.ally||LG(p));
function getRelic(o){const k=typeof o==='string'?{id:o}:o,d=RELIC[k.id];if(!d)return;if(G.relic){if(G.relic.id!==k.id)log('（這局已經有傳奇道具了，不能再拿第二件）','roll');return;}
G.relic={id:k.id,left:d.uses};if(k.monster)G.relic.mon=k.monster;log(`獲得傳奇道具：${d.name}。${d.desc}`,'rel');}
function relBtn(p){const q=G.relic,d=q&&RELIC[q.id];if(!d||q.left<=0||!p)return'';const ok=canRel(p);
return`<button class="act rel" id="bRel" ${busy||!ok?'disabled':''}>${pxIco(q.id)} 使用 〔${d.name}〕<small>${ok?`${d.check} ${skillOf(p,{sk:d.check})}%${ofTag(p,d.check)}・剩 ${q.left} 次・只擲一次${d.cost?`・代價 SAN ${sgn(d.cost.san)}`:''}`:p.name+'不會用'}</small></button>`;}
function useRelic(){const q=G.relic,d=q&&RELIC[q.id],p=FT?actor():PC();if(!d||q.left<=0||!canRel(p)||busy||G.cleared||G.over)return;
const id=q.id,first=q.left===d.uses,fight=!!FT;q.left--;busy=true;log(`${p.name}｜使用傳奇道具「${d.name}」（剩 ${q.left} 次）`,'rel');
if(d.cost){p.san=Math.max(0,p.san+d.cost.san);log(`${p.name} 理智 ${sgn(d.cost.san)}（使用的代價）`,'san');if(p.san<=0){busy=false;if(LG(p))legLeave(p,'mad');checkOver();if(fight)nextActor();else render();return;}}
const s=skillOf(p,{sk:d.check}),r=roll(100),lv=level(r,s);render();
showDice(r,d.check,s,lv,()=>{busy=false;const win=lv.t==='great'||lv.t==='ok',o=win?d.ok:d.fail;
log(`${p.name}｜${d.check} ${s}% → 擲出 ${r}　${lv.n}`,'roll');log(o.t,'narr');if(first)log(`來歷｜${d.origin}`,'rel');
FXSKIP=fight;if(o.hp||o.san)applyO({hp:o.hp,san:o.san},p);if(o.fx&&G.pc.includes(p))addFx(p,o.fx,id);FXSKIP=false;checkOver();
if(q.left<=0)log(`「${d.name}」不會再有反應了。`,'rel');
let sp=null;if(o.mon){const m=q.mon||o.mon;sp=Object.assign({},typeof m==='string'?{kind:m}:m,{at:nearAt(p)});}
if(fight){if(sp)NEXTM.push(sp);nextActor();}else{render();if(sp&&!G.over)startFight(sp,null);}});}
const G0=JSON.stringify(Object.assign({inv:[],clues:[],night:0,pc:DEFPC,note:'',legends:[],legOut:{},relic:null,hunt:[]},ROOM.state||{},{cleared:false,over:false,timeup:false,who:0,luck:0}));
const HS=ROOM.hs||[];
// 值寫成字串時當成只有一句，不然會把字串拆開、每次只說一個字
const TALK={};['early','mid','late','low','done'].forEach(k=>TALK[k]=[].concat((ROOM.talk||{})[k]||[]).filter(Boolean));if(!TALK.early.length)TALK.early=['……'];
const EV=ROOM.events||{};
const SAY={tok:['主人，請看這個。','找到了。','果然藏著東西。'],tf:['……抱歉，我什麼也沒看出來。','再給我一點時間就好。'],mok:['不愧是主人。','主人的眼光真好。'],mf:['沒關係，換我試試看吧？','主人別急，我們慢慢來。'],bad:['主人，請待在我身後。','……主人，您還好嗎？'],
aok:['{n}，好孩子！','做得好，{n}！','{n}真聰明呢。'],af:['{n}也不知道呢……','沒關係的，{n}。'],hit:['主人！','……還撐得住。','不准碰主人！'],win:['……結束了。主人沒受傷吧？','呼……我們贏了。'],hok:['謝謝您，{n}。','{n}，幫了大忙。','做得很好，{n}。'],hf:['別勉強，{n}，傷口會裂開的。','沒關係，{n}，換我們來。'],wf:['沒關係，{n}，換我們來。','{n}，別放在心上。'],hj:['{n}，接下來請多多指教。','{n}，路上請不要離我們太遠。']};
const LEAVE={dog:'{n}受了重傷，嗚咽著逃走了……',crow:'{n}受了重傷，拍著翅膀飛走了……',rat:'{n}受了重傷，吱吱叫著鑽進牆縫裡不見了……',owl:'{n}受了重傷，無聲地拍著白色的翅膀飛走了……',woman:'{n}撐不下去了，我們只好讓她躲在安全的角落等待救援……',man:'{n}傷得太重，倒下後站不起來，只能先讓他留在這裡……',hamster:'{n}受了重傷，抱著瓜子鑽進角落的縫隙裡不見了……',goth:'{n}按著傷口靠在牆邊，苦笑著擺擺手：「……你們先走吧。」我們只好讓她留在安全的地方……',moto:'{n}咬著牙拉緊外套：「嘖，這件很貴的……我去外面等你們。」她一拐一拐地離開了……',police:'{n}靠著牆壓住傷口，用無線電呼叫支援：「……這裡交給你們了。」她傷得太重，沒辦法再跟上來……',puca:'{n}的最後一點綠光閃了一下，消失在空氣裡。只剩下很輕的笑聲……',hippie:'{n}按著傷口慢慢坐下，還是笑了笑：「……沒事，兄弟，我在這裡抽根菸等你們。」他傷得太重，沒辦法再跟上來……'};
const fm=(s,n)=>s.replace(/\{n\}/g,n);
let G,AST={},sel=null,busy=false,FT=null,pendM=null,AM={},aIdx=0;
const AS=a=>AST[a.key]||(AST[a.key]={done:false,fail:{},pushed:{}});
const has=s=>G.clues.some(c=>c.includes(s))||G.inv.some(c=>c.includes(s));
const any=v=>(Array.isArray(v)?v:[v]).some(has);
const reqOK=a=>!a.req||any(a.req);
// v2.0 unless：手上已經有其中一樣，還沒做過的行動就不出現
const gone=a=>!!a.unless&&!AS(a).done&&any(a.unless);
const isAuto=a=>a.auto===true||(typeof a.auto==='string'||Array.isArray(a.auto))&&any(a.auto);
const PC=()=>G.pc[G.who]||G.pc[0];
const luckP=()=>G.pc.find(p=>p.ally&&ALLY[p.kind]&&ALLY[p.kind].luck&&p.hp>0);
const HUM=()=>G.pc.filter(p=>!p.ally);
// 傳奇夥伴：p.legend；SANP 是要做理智檢定的人（主角＋傳奇夥伴）
const LG=p=>p&&p.legend&&LEG[p.kind]||null;
const SANP=()=>G.pc.filter(p=>!p.ally||LG(p));
const RLEG=ROOM.legend||{};
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const canSk=(p,a)=>!p.ally||LG(p)||p.sk[a.sk]!=null||isAuto(a);
function canDo(a,pc){const st=AS(a);if(!reqOK(a))return null;if(st.done)return '已完成';if(gone(a))return null;if(!canSk(pc,a))return pc.name+'不會'+a.sk;if(!a.retry&&st.fail[pc.id])return pc.name+'已經失敗了，換人試試';return '';}
const hsDone=h=>h.acts.every(a=>{const s=AS(a);if(s.done)return true;if(!reqOK(a)||gone(a))return true;if(a.retry)return false;return G.pc.filter(p=>canSk(p,a)).every(p=>s.fail[p.id]);});
const exitAv=h=>h.acts.some(a=>a.exit&&reqOK(a)&&!gone(a)&&!AS(a).done);
function hint(){if(G.cleared)return null;for(const h of ROOM.hints||[]){if(h.has&&!any(h.has))continue;if(h.notDone&&AST[h.notDone]&&AST[h.notDone].done)continue;return h.say;}return null;}
let lastTalk='';
function talk(){let p;const h=hint();if(FT)p=['主人，小心牠的動作。','別慌，一次一下。我在這裡。','……牠也會痛的，繼續！'];else if(h&&Math.random()<.5)p=[h];else if(G.cleared&&TALK.done.length)p=TALK.done;else if(HUM().some(x=>x.san<50)&&TALK.low.length)p=TALK.low.concat(TALK.mid);else{const n=G.night-N0;p=n>=6&&TALK.late.length?TALK.late:n>=3&&TALK.mid.length?TALK.mid:TALK.early;}
let s=pickR(p);for(let i=0;i<4&&s===lastTalk&&p.length>1;i++)s=pickR(p);lastTalk=s;say(s);}
let bubT=0;function say(s){log('特蕾西婭：「'+s+'」','say');const b=$('bub');b.textContent=s;b.className='';b.style.display='block';bubT=4.5;}
// 傳奇夥伴用自己的口吻說話（泡泡換成桃紅框）；quiet 只寫進記錄
function sayL(p,s,quiet){const d=LG(p);if(!d||!s)return;log(d.short+'：「'+s+'」','lsay','',p.kind);if(quiet)return;const b=$('bub');b.textContent=s;b.className='lg';b.style.display='block';bubT=4.5;}
// ico：傳奇夥伴的 kind，有像素 icon 的會標在最前面
function log(t,c,col,ico){const d=document.createElement('div');d.className='l '+(c||'narr');d.textContent=t;if(col)d.style.color=col;if(LEG[ico])d.insertAdjacentHTML('afterbegin',lgIco(ico)+' ');const Lg=$('log');Lg.appendChild(d);Lg.scrollTop=Lg.scrollHeight;}
function roll(n){return 1+Math.floor(Math.random()*n);}
function dice(s){const m=/^(\d+)d(\d+)(?:\+(\d+))?$/.exec(String(s));if(m){let t=+(m[3]||0);for(let i=0;i<+m[1];i++)t+=roll(+m[2]);return t;}return +s||0;}
function dmax(s){const m=/^(\d+)d(\d+)(?:\+(\d+))?$/.exec(String(s));return m?(+m[1])*(+m[2])+(+(m[3]||0)):+s||0;}
function level(r,s){if(r===1)return{n:'大成功',t:'great',c:'#f2c14e'};if(s<50?r>=96:r===100)return{n:'大失敗',t:'bad',c:'#e05a5a'};
if(r<=Math.floor(s/5))return{n:'極難成功',t:'great',c:'#f2c14e'};if(r<=Math.floor(s/2))return{n:'困難成功',t:'ok',c:'#9bd06a'};if(r<=s)return{n:'成功',t:'ok',c:'#9bd06a'};return{n:'失敗',t:'fail',c:'#b0a8b8'};}
function sanCheck(pc,ss){if(pc.ally&&!LG(pc))return;const r=roll(100),ok=r<=pc.san,loss=dice(ok?ss[0]:ss[1]);log(`${pc.name}｜理智檢定 ${pc.san} → 擲出 ${r}　${ok?'成功':'失敗'}，失去 ${loss} 點理智`,'san');pc.san=Math.max(0,pc.san-loss);if(LG(pc)&&pc.san<=0)legLeave(pc,'mad');}
function showDice(r,lab,s,lv,cb){const d=$('dice');d.style.display='flex';let k=0;const pad=n=>String(n).padStart(2,'0');
const tick=()=>{if(k<14){d.innerHTML=`<div class="dn">${pad(roll(100))}</div><div class="dl">${lab}${s==null?'':` ${s}%`}</div>`;k++;setTimeout(tick,55);}
else{d.innerHTML=`<div class="dn" style="color:${lv.c}">${pad(r)}</div><div class="dl" style="color:${lv.c}">${lv.n}</div>`;setTimeout(()=>{d.style.display='none';cb();},950);}};tick();}
// v1.6 蒼白海霧：和 mist 怪物戰鬥時，所有人的閃避 -mist
const mistB=sk=>sk==='閃避'&&FT&&FT.m.mist?FT.m.mist:0;
const skillOf=(pc,a)=>Math.max(0,(pc.ally&&!LG(pc)?(pc.sk[a.sk]||0):(pc.sk[a.sk]!=null?pc.sk[a.sk]:(a.base||25))+ofB(pc,a.sk))+fxB(pc,a.sk)-mistB(a.sk));
// ===== 夜色（回合）與時限 =====
// EVD：這個房間已經發生過怪事的夜色。因果律吞噬會讓夜色倒退，同一格的怪事不會再來一次
let EVD=new Set();
function tickNight(){if(fxFreeze())return;G.night++;fxTick();const e=EVD.has(G.night)?null:EV[G.night];EVD.add(G.night);if(e&&!G.cleared){log(e.t,'event');flickT=1.6;if(e.san)SANP().forEach(p=>sanCheck(p,e.san));if(e.hp)HUM().forEach(p=>{p.hp=Math.max(0,p.hp-dice(e.hp));});if(e.status)giveFx(e.status,e,HUM()[0]);if(e.leave)legGo(e.leave);if(e.monster&&!FT)pendM=e.monster;}
const lim=RUN.limit;if(lim&&!G.cleared&&!G.timeup){const left=lim-G.night;if(left===5)log(`（${CK}只剩 5 格了……）`,'event');if(left<=0){G.over=true;G.timeup=true;log(RUN.timeT||`${CK}走到了盡頭。來不及了……`,'event');}}}
function checkOver(){if(!G.over&&HUM().some(p=>p.hp<=0||p.san<=0)){G.over=true;log('有人撐不下去了。這次的調查，到此為止。','event');}}
function clearRoom(){G.cleared=true;door.visible=RV.show!==false&&!XT;if(XT){makeWay();XT.open();if(view!=='room')setView('room');}if(EX.say)say(EX.say);log(EX.log||'房間完成。','get');}
// ===== 結果套用（物品、線索、生命、理智、夥伴、怪物） =====
// 回復的對象：結果寫了 who 就照 who；否則行動按鈕上寫了誰的名字就給誰（例如「幫主人包紮」）；
// 急救、心理學沒寫名字時，給傷得最重（理智最低）的人；其餘情況是行動的人自己。
function tgtOf(o,pc,a,st){const H=HUM(),w=o.who;
if(w){if(w==='all')return H;if(w==='other')return[H.find(p=>p!==pc)||pc];return[G.pc.find(p=>p.id===w||p.name===w||LG(p)&&LG(p).short===w)||pc];}
const v=o[st];if(!a||typeof v!=='number'||v<=0)return[pc];
const k=a.k||'',nm=G.pc.filter(p=>p!==pc&&(k.includes(p.name)||LG(p)&&k.includes(LG(p).short)));if(nm.length)return[nm[0]];if(k.includes('自己'))return[pc];
if(a.sk===(st==='hp'?'急救':'心理學')){const L=(st==='hp'?G.pc.filter(p=>p.hp<p.hpM):SANP()).sort((p,q)=>(st==='hp'?p.hp/p.hpM-q.hp/q.hpM:p.san-q.san)||((p===pc)-(q===pc)));if(L.length)return[L[0]];}
return[pc];}
// status：GM 給的狀態（一個或陣列）。對象照 status.who、結果的 who，都沒寫就是行動的人
function giveFx(S,o,pc){[].concat(S).forEach(s=>tgtOf({who:s.who||o.who},pc).forEach(p=>{if(G.pc.includes(p))addFx(p,s,LEG[s.src]?s.src:'');}));}
function applyO(o,pc,a){if(o.relic)getRelic(o.relic);(o.items||[]).forEach(i=>{if(!G.inv.includes(i)){G.inv.push(i);log('獲得物品：'+i,'get');}});huntSync();
(o.lose||[]).forEach(i=>{const k=G.inv.indexOf(i);if(k>=0){G.inv.splice(k,1);log('失去物品：'+i,'san');}});
[].concat(o.clue||[]).forEach(c=>{if(!G.clues.includes(c)){G.clues.push(c);log('獲得線索：'+c,'get');}});
if(o.hp){const v=typeof o.hp==='string'?-dice(o.hp):o.hp;tgtOf(o,pc,a,'hp').forEach(p=>{p.hp=Math.max(0,Math.min(p.hpM,p.hp+v));log(`${p!==pc&&v>0?pc.name+'幫'+p.name+'治療':p.name+' '+(v<0?'受了傷':'恢復了')}，HP ${v>0?'+':''}${v}（${p.hp}/${p.hpM}）`,'san');if(p.ally&&p.hp<=0)allyLeave(p);else if(LG(p))legCheck(p);});}
if(o.san){if(typeof o.san==='number'){tgtOf(o,pc,a,'san').forEach(p=>{const t=p.ally&&!LG(p)?HUM()[0]:p;t.san=Math.max(0,t.san+o.san);log(`${t.name} 理智 ${o.san>0?'+':''}${o.san}`,'san');if(LG(t)&&t.san<=0)legLeave(t,'mad');});}else sanCheck(pc,o.san);}
if(o.sanAll)SANP().forEach(p=>sanCheck(p,o.sanAll));if(o.status)giveFx(o.status,o,pc);if(o.leave)legGo(o.leave);}
// ===== 夥伴 =====
// own：由能力召喚（v2.7 噗卡群）；GM 用 ally 寫 only 的夥伴不會出現
function addAlly(spec,own){const k=typeof spec==='string'?{kind:spec}:spec;if(LEG[k.kind])return addLegend(k);if((ALLY[k.kind]||{}).only&&!own){log(`（${ALLY[k.kind].name}只會由${LEG[ALLY[k.kind].only].short}召喚）`,'roll');return;}const kind=ALLY[k.kind]?k.kind:'dog',d=ALLY[kind];let n=1;while(G.pc.some(p=>p.id==='a'+n))n++;
const hM=k.hp||d.hp,p={id:'a'+n,ally:true,kind,name:k.name||d.name,hp:k.cur!=null?k.cur:k.hp?hM:(d.cur||hM),hpM:hM,sk:Object.assign({},d.sk,k.sk||{}),atk:k.atk||d.atk,dmg:k.dmg||d.dmg};
G.pc.push(p);log(`${p.name}成為了我們的夥伴！（${Object.keys(p.sk).map(s=>s+' '+p.sk[s]).join('、')}）`,'get');showAlly(p,k.at);say(k.say||fm(pickR(d.well?SAY.hj:['{n}要跟我們一起走嗎？……好，那就拜託你了。','主人，{n}好像很喜歡您呢。']),p.name));}
// 沒寫 at 就用 allyAt 裡第一個沒人站的格子
function showAlly(p,at){const i=G.pc.filter(x=>x.ally).indexOf(p),L=pieces();AM[p.id]=spawn(p.kind,freeAt(at||SLOT.find(s=>!hit(s[0],s[1],L)&&!(G.cleared&&inExit(s[0],s[1])))||SLOT[i%SLOT.length]),Math.PI/4+.3,FS);}
function allyLeave(p){if(LG(p))return legLeave(p,'down');log(fm(LEAVE[p.kind]||LEAVE.dog,p.name),'event');allyOff(p);}
function allyOff(p){if(AM[p.id])AM[p.id].ts=0;delete AM[p.id];const i=G.pc.indexOf(p);if(i>=0)G.pc.splice(i,1);if(G.who>=G.pc.length)G.who=0;if(view==='a')setView('room');}
// ===== 傳奇夥伴（v1.5） =====
// 加入：一局最多 2 位；已經在隊上、或這局退場過的不會再加入。數值一律用 LEG 的
function addLegend(k,quiet){const d=LEG[k.kind];G.legends=G.legends||[];if(G.pc.some(p=>p.kind===k.kind))return;
if(G.legends.includes(k.kind)){log(`（${d.name}這局已經退場了，不會再回來）`,'roll');return;}
if(G.legends.length>=2){log('（這局的傳奇夥伴已經有 2 位了，不能再加入）','roll');return;}
let n=1;while(G.pc.some(p=>p.id==='a'+n))n++;const p={id:'a'+n,ally:true,legend:true,kind:k.kind,name:d.name,hp:d.hp,hpM:d.hp,san:d.san,sk:Object.assign({},d.sk),used:[]};
G.pc.push(p);G.legends.push(k.kind);log(`${d.name}加入了調查！（傳奇夥伴｜HP ${d.hp}・SAN ${d.san}・${Object.keys(d.sk).filter(s=>d.sk[s]>=60).map(s=>s+' '+d.sk[s]).join('、')}）`,'get','',p.kind);if(d.doorT)log(d.doorT,'narr');
showAlly(p,k.at||(RLEG[k.kind]||{}).at);if(d.doorT)doorAt(p,1);if(d.ab&&(d.ab.passive||d.ab.combat||d.ab.table||d.ab.summon||d.ab.hunt))log(`${d.short}的專屬能力「${d.ab.name}」：${d.ab.note}${d.ab.hunt?`（目前 ${huntN()} 層）`:''}`,'get','',p.kind);if(!quiet){say(k.say||pickR(d.join));sayL(p,pickR(d.hello),true);}}
// 退場：why 是 bail 開場落跑、hurt 受傷撤退、scary 被怪物嚇跑、mad 發瘋、down 倒下、chase 追擊（v1.7，GM 用 leave 安排）
function legLeave(p,why){const d=LG(p),i=G.pc.indexOf(p);if(!d||i<0)return;
log((why==='bail'||why==='bored')&&(RLEG[p.kind]||{}).bail||(why==='bail'?pickR(d.bailT):pickR([].concat(d.leave[why]||d.leave.down))),'event','',p.kind);
G.legOut=G.legOut||{};G.legOut[p.kind]=why;if(AM[p.id])AM[p.id].ts=0;delete AM[p.id];G.pc.splice(i,1);if(G.who>=G.pc.length)G.who=0;
G.pc.filter(q=>(ALLY[q.kind]||{}).only===p.kind).forEach(q=>{log(`${d.short}一離開，${q.name}的綠光也跟著熄滅，消失在空氣裡。`,'event');allyOff(q);});
if(why!=='bail')say(d.bye[why]||d.bye.down);if(view==='L'+p.id)setView('room');}
// 還有沒有退路：被困住的房間、不能逃的怪物，都沒有
const canRun=()=>!ROOM.trapped&&!(FT&&FT.m.noflee);
let STAY=new Set();
function legStay(p){if(STAY.has(p.id))return;STAY.add(p.id);log(LG(p).stay,'event');}
// v1.7 劇情退場：結果、events、怪物的 win 寫 leave:{vittorio:'chase'}；只有 LEG 裡有這種 leave 敘述的傳奇夥伴才會照做，不在隊上就略過
function legGo(lv){Object.keys(lv||{}).forEach(k=>{const p=G.pc.find(q=>LG(q)&&q.kind===k),why=lv[k];if(!p)return;if(why==='bail'||!LG(p).leave[why]){log(`（${LG(p).short}不會用「${why}」的方式退場）`,'roll');return;}legLeave(p,why);});}
// HP 掉到一半以下：有退路就撤退，沒有就留下來
function legCheck(p){const d=LG(p);if(!d||!d.flee||p.hp<=0||p.hp*2>p.hpM)return;if(canRun())legLeave(p,'hurt');else legStay(p);}
// 渡鴉低語沒寫線索時，自己挑一條：這個房間還沒拿到、優先挑能解開其他行動（req／auto）的
function abClue(){const keys=[],C=[];HS.forEach(h=>h.acts.forEach(a=>{if(AS(a).done||gone(a))return;[].concat(a.req||[],typeof a.auto==='boolean'?[]:a.auto||[]).forEach(k=>keys.push(k));
['great','ok'].forEach(t=>{const o=a.r&&a.r[t];if(o)[].concat(o.clue||[]).forEach(c=>{if(!G.clues.includes(c)&&!C.includes(c))C.push(c);});});}));
return C.find(c=>keys.some(k=>c.includes(k)))||C[0]||null;}
// 專屬能力還剩幾次（uses 沒寫就是 1 次）
const abLeft=p=>{const ab=(LG(p)||{}).ab;return ab?(ab.uses||1)-(p.used||[]).filter(x=>x===ab.id).length:0;};
const abOf=p=>{const d=LG(p);if(!d||!d.ab||d.ab.passive||d.ab.combat||d.ab.hunt)return null;if(d.ab.summon)return{d,ab:d.ab,ok:abLeft(p)>0,no:d.ab.done};if(abLeft(p)<=0)return null;if(d.ab.table)return{d,ab:d.ab,ok:true};const o=(ROOM.ability||{})[d.ab.id];return{d,ab:d.ab,o,ok:!!(o&&(o.clue||o.items))||!!abClue()};};
// 專屬能力：花夜色、主角兩人理智檢定，換到一條線索（兩人都失敗也拿得到）；整場限一次，記在 p.used
function legAb(p){const q=abOf(p);if(!q||!q.ok||busy||FT||G.cleared||G.over)return;if(q.ab.table)return useKey(p);if(q.ab.summon)return miracle(p);const{d,ab}=q,o=Object.assign({},q.o||{});if(!o.clue&&!o.items)o.clue=abClue();
p.used=(p.used||[]).concat(ab.id);log(`${d.short}｜${ab.name}（${ab.note.replace('{ck}',CK)}）`,'roll','',p.kind);log(o.t||pickR(d.abT),'narr');
HUM().forEach(h=>sanCheck(h,ab.san));applyO({clue:o.clue,items:o.items,lose:o.lose},p);if(o.say)say(o.say);else sayL(p,o.line||pickR(d.abLine));
for(let i=0;i<(ab.night||1)&&!G.over;i++)tickNight();checkOver();const mon=pendM;pendM=null;render();if(mon&&!G.over&&!G.cleared)startFight(mon,null);}
// v2.4 門之「鑰」（千早）：擲一次 d100 決定開出什麼，不能重骰；不花夜色；戰鬥中不能使用。對象「主角與傳奇夥伴」包含她自己
const KEYT=[{max:25,n:'繁星之彩',c:'#f2c14e',t:'門後是一整片星空。一縷說不出名字的顏色流了出來，纏上千早的指尖。',run(p){const had=p.star;p.star=1;log(had?'「繁星之彩」的光更亮了一點，但沒有多出什麼。':`${LG(p).short}獲得戰鬥選項「繁星之彩」（45%，傷害 ${LG(p).star.dmg}），持續到本場冒險結束。`,'get','',p.kind);}},
{max:50,n:'門裏霧裏',c:'#6E9BB0',t:'門後只有霧。霧慢慢漫了過來，我們的輪廓變得模糊，好像同時站在好幾個地方。',run(p){SANP().forEach(q=>addFx(q,{name:'門裏霧裏',tone:'buff',nights:6,mod:{閃避:20},t:'身影一半在門裡、一半在霧裡，誰也抓不準位置。'},p.kind));}},
{max:75,n:'理智錯位',c:'#a487d6',t:'門後是同一個房間，同樣的我們站在裡面，正回過頭來看。',run(){SANP().forEach(q=>sanCheck(q,['1d3','1d12']));}},
{max:100,n:'因果閉合',c:'#e05a5a',t:'門後什麼也沒有。門關上的那一刻，身上多了一道還沒發生的傷。',run(){SANP().forEach(q=>{if(G.pc.includes(q))hurt(q,dice('1d2'));});}}];
function useKey(p){const d=LG(p),ab=d&&d.ab;if(!ab||!ab.table||abLeft(p)<=0||busy||FT||G.cleared||G.over)return;p.used=(p.used||[]).concat(ab.id);busy=true;
log(`${d.short}｜${ab.name}（剩 ${abLeft(p)} 次）`,'roll','',p.kind);log(pickR(d.abT),'narr');doorAt(p);sayL(p,pickR(d.abLine));render();
const r=roll(100),k=KEYT.find(q=>r<=q.max);showDice(r,ab.name,null,k,()=>{busy=false;log(`${d.short}｜${ab.name}・d100 → ${r}　${k.n}`,'roll','',p.kind);log(k.t,'event');k.run(p);checkOver();render();});}
// v2.7 召喚奇蹟（艾斯林）：不擲骰、不花夜色、整場 1 次，只能在非戰鬥時使用。手套先發綠光，噗卡群晚一點才出現
const pucaP=()=>G.pc.find(p=>p.kind==='puca'&&p.hp>0),herdN=p=>Math.ceil(p.hp/2);
const fxOf=(p,k)=>{const q=AM[p.id],f=q&&q.g.userData[k];return f||(()=>{});};
function miracle(p){const d=LG(p),ab=d&&d.ab;if(!ab||!ab.summon||abLeft(p)<=0||busy||FT||G.cleared||G.over)return;p.used=(p.used||[]).concat(ab.id);
log(`${d.short}｜${ab.name}（不需要擲骰）`,'roll','',p.kind);log(pickR(d.abT),'narr');fxOf(p,'miracle')();
addAlly({kind:ab.summon,at:nearAt(p),say:pickR(['……好漂亮的綠光。主人，您也看見了嗎？','主人，請看好口袋。牠們的眼神很調皮呢。'])},true);sayL(p,pickR(d.abLine));
const u=pucaP(),q=u&&AM[u.id];if(q){const P=q.g.position;q.g.visible=false;q.hold=performance.now()+1000;setTimeout(()=>{if(PCS.includes(q))burst(P.x,P.z,'#4affa0');},900);}render();}
// 肩上的噗卡：召喚之後就飛下來了。噗卡群的棋子：剩幾隻就畫幾隻
function syncHerd(){G.pc.forEach(p=>{if(p.kind==='puca')fxOf(p,'herd')(herdN(p));else if(LG(p)&&LG(p).ab.summon)fxOf(p,'perch')(abLeft(p)>0);});}
// 有怪物可能出現的房間：調查結果、怪事或 preload 裡有怪物
const MONROOM=HS.some(h=>(h.acts||[]).some(a=>Object.values(a.r||{}).some(o=>o&&o.monster)))||Object.values(EV).some(e=>e&&e.monster)||(ROOM.preload||[]).some(k=>MON[typeof k==='string'?k:(k||{}).kind]);
let BAIL={};// 開場落跑的擲骰，重新開始同一個房間時不重擲
// 進房間時：legend.<kind>.join 開場就在；有怪物的房間做開場落跑判定；跟過來的傳奇夥伴說一句話
// v2.4 離場判定（曉玲的落跑、千早的嫌無聊）只看從上一間跟過來的人：登場的那個房間不檢查，從下一個房間開始
// 嫌無聊：G.prev 是上一個房間開始前的 HP、SAN。現在的數值一項都沒有比較低，就是上一個房間沒有「故事」；倒下的主角不算，沒有人可以比就不離開
const prevOf=()=>Object.fromEntries(HUM().map(p=>[p.id,[p.hp,p.san]]));
function bored(p){const B=G.prev;if(!B)return false;const H=HUM().filter(q=>B[q.id]&&B[q.id][0]>0&&q.hp>0);if(!H.length)return false;
const low=H.filter(q=>q.hp<B[q.id][0]||q.san<B[q.id][1]),go=!low.length;log(`${LG(p).short}的離場判定：${H.map(q=>`${q.name} HP ${B[q.id][0]}→${q.hp}、SAN ${B[q.id][1]}→${q.san}`).join('｜')}　${go?'太平靜了，她覺得無聊':'有故事可寫，她決定留下來'}`,'roll','',p.kind);return go;}
function legStart(){const old=new Set(G.pc.filter(p=>LG(p)));Object.keys(RLEG).forEach(k=>{if(LEG[k]&&RLEG[k]&&RLEG[k].join)addLegend(Object.assign({kind:k},RLEG[k]),true);});
G.pc.filter(p=>LG(p)).forEach(p=>{const d=LG(p);if(d.bored&&old.has(p)&&bored(p)){legLeave(p,'bored');return;}if(MONROOM&&d.bail&&old.has(p)){if(BAIL[p.kind]==null)BAIL[p.kind]=roll(100);const r=BAIL[p.kind],go=r<=d.bail;
log(`${d.short}的開場落跑判定：d100 → ${r}（${d.bail} 以下就離開）　${go?'她決定先走一步':'她決定留下來'}`,'roll','',p.kind);if(go){legLeave(p,'bail');return;}}
const hl=(RLEG[p.kind]||{}).hello||(RLEG[p.kind]&&RLEG[p.kind].join?pickR(d.hello):null);if(hl)sayL(p,hl,!!ROOM.hello);});G.prev=prevOf();}
// 「看〇〇」：拉近看傳奇夥伴的棋子，說一句他自己口吻的話
function lookLine(p){const d=LG(p),r=(RLEG[p.kind]||{}).look,L=r?[].concat(r):(p.hp*2<=p.hpM||p.san<20?d.lookLow:d.look);return pickR(L);}
let legKey='';
function legBtns(){const L=G.pc.filter(p=>LG(p)&&AM[p.id]),k=L.map(p=>p.id+p.kind).join();if(k===legKey)return;legKey=k;
$('vL').innerHTML=L.map(p=>`<button data-v="L${p.id}" aria-pressed="${view==='L'+p.id}">${lgIco(p.kind)} 看${LG(p).short}</button>`).join('');
$('vL').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v));}
// ===== 戰鬥 =====
function startFight(spec,a){const k=typeof spec==='string'?{kind:spec}:spec,kind=MON[k.kind]?k.kind:'shadow',d=MON[kind],m=Object.assign({},d,k,{kind});m.name=k.name||d.name;m.hpM=m.hp;
const at=freeAt(k.at||[0,-.6],null,kind==='palewhale'),mid=FP.clone().add(MP).multiplyScalar(.5);
FT={m,q:spawn(kind,at,Math.atan2(mid.x-at[0],mid.z-at[1]),m.scale||FS),src:a,i:0,order:[]};sel=null;flickT=1.4;if(m.poof)burst(at[0],at[1],m.poof);
log(m.t||`${m.name}出現了！`,'event');say(m.say||pickR(['主人，退後！','……來了。主人，準備好。']));
if(k.legL){const lq=G.pc.find(x=>x.id===k.legL.id);if(lq)setTimeout(()=>{if(!G.over)sayL(lq,k.legL.s);},1600);}
SANP().forEach(p=>sanCheck(p,m.san||['0','1d3']));
// 理智損失很大的怪物：傳奇夥伴有退路就撤退，被困住才留下來
if(m.scary||dmax((m.san||['0','1d3'])[1])>=8)G.pc.filter(p=>LG(p)&&LG(p).flee).forEach(p=>{if(canRun())legLeave(p,'scary');else legStay(p);});
// v1.6 蒼白海霧：天氣變成霧；躍出水面：第一輪先撲擊一次，大家不能先動
if(m.mist){if(!FOGON)mkFog('fog',true);log(m.mistT||`四周湧起一片霧（閃避 -${m.mist}）。`,'event');}
checkOver();if(m.ambush&&!G.over){log(m.ambushT||`${m.name}搶先撲了過來！`,'event');FT.order=[];busy=true;render();setTimeout(()=>{if(FT&&!G.over)monsterTurn(true);},600);return;}newRound();render();}
function newRound(){FT.order=G.pc.map(p=>p.id);FT.i=0;setWho();}
function actor(){return FT?G.pc.find(p=>p.id===FT.order[FT.i]):null;}
function setWho(){while(FT.i<FT.order.length&&!actor())FT.i++;const p=actor();if(p)G.who=G.pc.indexOf(p);}
function nextActor(){if(!FT)return;if(G.over){render();return;}FT.i++;setWho();if(FT.i>=FT.order.length)monsterTurn();else render();}
function hurt(p,d){p.hp=Math.max(0,p.hp-d);log(`${p.name}受到 ${d} 點傷害（HP ${p.hp}/${p.hpM}）`,'san');if(p.ally){if(p.hp<=0)allyLeave(p);else if(LG(p))legCheck(p);}else if(p.hp>0&&p.id==='m')say(pickR(SAY.hit));}
// v2.5 塵爆（blast）：每 every 輪一次，不用擲命中、波及所有人；傷害只擲一次，各自閃避，成功就減半
function blastTurn(m,done){const B=m.blast;m.dust=0;setTimeout(()=>{if(!FT||G.over){done();return;}flickT=1;log(B.t,'event');const d=dice(B.dmg);log(`${m.name}｜${B.n}・所有人 ${d} 點傷害，閃避成功減半`,'roll');
G.pc.slice().forEach(p=>{if(!G.pc.includes(p))return;const s=skillOf(p,{sk:'閃避'}),r=roll(100),l=level(r,s),ok=l.t==='great'||l.t==='ok',v=ok?Math.floor(d/2):d;log(`${p.name}｜閃避 ${s}% → 擲出 ${r}　${l.n}`,'roll');if(v)hurt(p,v);else log(`${p.name}撲倒在地，火焰從頭頂掠過。`,'narr');});checkOver();render();setTimeout(done,1300);},500);}
function monsterTurn(first){const m=FT.m;let n=first?1:m.attacks||1,c=0;busy=true;render();
const step=()=>{if(!FT||G.over||n<=0){busy=false;if(FT&&!G.over){if(!first)tickNight();checkOver();if(!G.over){if(m.blast&&m.dust===m.blast.every-1)log(m.blast.warn,'event');newRound();}}render();return;}n--;
const hurtP=m.scent?G.pc.filter(p=>p.hp<p.hpM):[],tg=pickR(hurtP.length?hurtP:G.pc),r=roll(100),lv=level(r,m.atk),mi=m.moves?c++%m.moves.length:0,mv=m.moves?m.moves[mi]+'・':'';
showDice(r,m.name+' 攻擊',m.atk,lv,()=>{log(`${m.name}｜${mv}攻擊${tg.name} ${m.atk}% → 擲出 ${r}　${lv.n}`,'roll');
if(lv.t==='fail'||lv.t==='bad'){log(`${m.name}撲了個空。`,'narr');setTimeout(step,250);return;}
const ds=skillOf(tg,{sk:'閃避'}),r2=roll(100),l2=level(r2,ds);
showDice(r2,tg.name+' 閃避',ds,l2,()=>{log(`${tg.name}｜閃避 ${ds}% → 擲出 ${r2}　${l2.n}`,'roll');
if(l2.t==='great'||(l2.t==='ok'&&lv.t!=='great'))log(`${tg.name}閃開了！`,'narr');else hurt(tg,lv.t==='great'?dmax(m.dmg):dice(m.dmg));
checkOver();setTimeout(step,250);});});};
if(m.lost&&!first){m.lost=0;log(m.lostT,'event');n=0;step();return;}
if(m.blast&&!first){m.dust=(m.dust||0)+1;if(m.dust>=m.blast.every){blastTurn(m,()=>{n=0;step();});return;}}step();}
// v：固定的命中率（千早的側踢、繁星之彩），只再加上狀態的加減
const skW=(p,w)=>w.v==null?skillOf(p,{sk:w.sk}):Math.max(0,w.v+fxB(p,w.sk));
function weapons(p){const lg=LG(p);if(lg)return(p.star&&lg.star?[lg.star]:[]).concat(lg.guns.map(w=>w.hunt&&huntN()?Object.assign({},w,{xd:huntDie()}):w),[lg.fist]);if(p.ally)return((ALLY[p.kind]||{}).guns||[]).concat([{n:p.atk||'攻擊',dmg:p.dmg||'1d3',sk:'格鬥'}]);const out=[],seen={},of=ofx(p);
if(of&&of.gun){const g=of.gun;out.push({n:'用「'+g.n+'」'+g.v,dmg:g.dmg,sk:g.sk,shots:g.shots});}
G.inv.forEach(it=>{const key=WK.find(k=>it.includes(k));if(key&&!seen[it]){seen[it]=1;const w=WP[key],o=typeof w==='string'?{dmg:w}:w;out.push({n:'用「'+it+'」攻擊',dmg:o.dmg,sk:o.sk||'格鬥'});}});
out.push({n:'徒手攻擊',dmg:'1d3',sk:'格鬥'});return out;}
const weakIt=()=>{const w=FT.m.weak?[].concat(FT.m.weak):[];return G.inv.filter(it=>w.some(x=>it.includes(x)));};
// v2.9 星骸獵殺（達瑞斯，被動）：這場拿到的弱點物品記在 G.hunt（物品名），拿到的當下就算，之後用掉、遺失都不會減少；他還沒加入時也照算
// 弱點物品＝比對得到任何一隻怪物 weak 的物品（引擎預設的，加上這個房間設定裡寫的；只走一般的物件和陣列，棋子、材質不看），不限眼前的對手。n 層 → 穿甲彈追加 1d(2n)，最多 1d6
let WEAKS=null;const weakAll=()=>{if(WEAKS)return WEAKS;const S=new Set(),seen=new Set(),go=o=>{if(!o||typeof o!=='object'||seen.has(o)||(!Array.isArray(o)&&Object.getPrototypeOf(o)!==Object.prototype))return;seen.add(o);if(Array.isArray(o)){o.forEach(go);return;}if(o.weak)[].concat(o.weak).forEach(w=>{if(typeof w==='string'&&w)S.add(w);});Object.values(o).forEach(go);};Object.values(MON).forEach(go);go(ROOM);return WEAKS=[...S];};
const huntN=()=>(G.hunt||[]).length,huntDie=()=>{const n=huntN();return n?'1d'+Math.min(6,n*2):'';};
function huntSync(quiet){const W=weakAll(),p=G.pc.find(q=>q.kind==='darius'&&LG(q));G.hunt=G.hunt||[];let k=0;G.inv.forEach(it=>{if(G.hunt.includes(it)||!W.some(w=>it.includes(w)))return;G.hunt.push(it);k++;
if(p&&!quiet)log(`${LEG.darius.short}｜星骸獵殺：「${it}」是弱點物品，弱點解析 ${huntN()} 層（異形穿甲彈追加 ${huntDie()}）`,'get','',p.kind);});if(k&&p&&!quiet)sayL(p,pickR(LEG.darius.huntL));}
const huntRow=()=>{const n=huntN();return `<span class="hunt" title="星骸獵殺：弱點解析 ${n} 層${n?`，異形穿甲彈追加 ${huntDie()}`:''}（${hx((G.hunt||[]).join('、')||'還沒有弱點物品')}）">${pxIco('hunt')} 弱點解析 ${n} 層${n?`・+${huntDie()}`:''}</span>`;};
function dmgMon(d){const m=FT.m;m.hp=Math.max(0,m.hp-d);log(`${m.name}受到 ${d} 點傷害（HP ${m.hp}/${m.hpM}）`,'get');if(m.hp<=0){endFight('win');return true;}return false;}
function attack(w,k,aim){k=k||1;const p=actor(),m=FT.m,s0=skW(p,w),s=aim?Math.floor(s0/2):s0,r=roll(100),lv=level(r,s);busy=true;render();
showDice(r,w.sk,s,lv,()=>{busy=false;log(`${p.name}｜${aim?'瞄準那張人臉・':''}${w.n}${w.shots?`（第 ${k} 槍）`:''}・${w.sk} ${s}%${aim?'（困難）':''} → 擲出 ${r}　${lv.n}`,'roll');if(w.fx){fxOf(p,'fire')(w.fx);const fl=(LG(p)||{}).fireL;if(fl&&k===1)sayL(p,pickR(fl[w.fx]));}
// v2.9 pierce：先削掉目標的護甲（最低 0）；hits：一次攻擊擲好幾次傷害，每次都扣護甲；xd：星骸獵殺追加的傷害骰，命中才擲，和本來的傷害加在一起再扣護甲
if(lv.t==='great'||lv.t==='ok'){const R=x=>lv.t==='great'?dmax(x):dice(x),ar=aim?0:Math.max(0,(m.armor||0)-(w.pierce||0));let d;
if(w.hits){const H=[];for(let i=0;i<w.hits;i++)H.push(Math.max(0,R(w.dmg)-ar));d=H.reduce((a,b)=>a+b,0);log(`${w.n}｜${w.hits} 次傷害判定 ${w.dmg}${ar?`，每次扣護甲 ${ar}`:''} → ${H.join('、')}`,'roll','',LG(p)?p.kind:null);}
else{const b0=R(w.dmg),x=w.xd?R(w.xd):0;d=Math.max(0,b0+x-ar);if(w.xd)log(`星骸獵殺｜弱點解析 ${huntN()} 層：${w.dmg} → ${b0}，追加 ${w.xd} → ${x}`,'roll','',p.kind);if(w.pierce&&m.armor&&!aim)log(`穿甲彈削去了 ${Math.min(w.pierce,m.armor)} 點護甲。`,'get');}
if(aim)log('正中那張骷髏臉！護甲擋不住。','get');log(`${p.name}擊中了${m.name}！`,'narr');if(dmgMon(d))return;}
else if(lv.t==='bad'){log(`${p.name}失手了，反而傷到自己。`,'narr');hurt(p,1);checkOver();}else log(`${p.name}沒有打中。`,'narr');
if(w.shots&&k<w.shots&&FT&&!G.over){busy=true;render();setTimeout(()=>attack(w,k+1,aim),300);return;}nextActor();});}
// v1.6 驅散（低階惡魔）：擲 banish 技能，成功就直接消散
function banish(){const p=actor(),m=FT.m,sk=m.banish,s=skillOf(p,{sk}),r=roll(100),lv=level(r,s);busy=true;render();
showDice(r,sk,s,lv,()=>{busy=false;log(`${p.name}｜念咒文驅散・${sk} ${s}% → 擲出 ${r}　${lv.n}`,'roll');if(lv.t==='great'||lv.t==='ok'){log(m.banishT||`${p.name}念出驅散的咒文——${m.name}尖叫著扭曲起來！`,'get');dmgMon(m.hp);return;}
log(lv.t==='bad'?`${p.name}唸錯了一個字，${m.name}笑得更開心了。`:`咒文斷斷續續的，${m.name}一點也不在意。`,'narr');nextActor();});}
// v1.7 戰鬥中的主動能力（維托里奧的 Venatio Domini）：必定命中、ab.dmg 傷害、無視護甲；之後他自己做理智檢定，整場限一次（記在 p.used）
function combatAb(){const p=actor(),d=LG(p),ab=d&&d.ab,m=FT.m;if(!ab||!ab.combat||(p.used||[]).includes(ab.id))return;p.used=(p.used||[]).concat(ab.id);busy=true;
log(`${d.short}｜${ab.name}（${ab.note}）`,'roll','',p.kind);log(pickR(d.abT),'narr');sayL(p,pickR(d.abLine));render();flickT=1;
setTimeout(()=>{if(!FT){busy=false;render();return;}const dm=dice(ab.dmg);log(`聖水的白光貫穿了${m.name}——必定命中，無視護甲！`,'get');m.hp=Math.max(0,m.hp-dm);log(`${m.name}受到 ${dm} 點傷害（HP ${m.hp}/${m.hpM}）`,'get');
sanCheck(p,ab.san);busy=false;checkOver();if(m.hp<=0){endFight('win');return;}nextActor();},900);}
// v2.7 因果律吞噬（艾斯林）：80 以下成功，不能孤注一擲。夜色倒退 1 格，兩位主角和在場的傳奇夥伴（含她自己）各回復 1d5 HP、1d5 SAN，不超過最大值；倒下的人救不回來
// 成功、失敗都扣噗卡群 2 HP，上限也跟著少 2：被吃掉的那一隻，治療也補不回來，所以最多就是 2 次
const sanMax=p=>LG(p)?LG(p).san:(DEFPC.find(q=>q.id===p.id)||{}).san||99;
function devour(){const p=actor(),d=LG(p),e=d&&d.eat,u=pucaP();if(!e||!u||busy||!FT||G.over)return;const r=roll(100),ok=r<=e.v,lv=level(r,e.v);busy=true;log(pickR(d.eatT),'narr');fxOf(p,'miracle')();render();
showDice(r,e.name,e.v,lv,()=>{busy=false;log(`${d.short}｜${e.name} ${e.v}% → 擲出 ${r}　${lv.n}`,'roll','',p.kind);
if(ok){if(G.night>0){G.night=Math.max(0,G.night-e.night);log(`剛才的那一段時間被吃掉了，${CK}回復 ${e.night} 格（${CK} ${G.night}）。`,'get');}
SANP().filter(q=>q.hp>0&&q.san>0).forEach(q=>{const h0=q.hp,s0=q.san,h=dice(e.hp),n=dice(e.san);q.hp=Math.max(h0,Math.min(q.hpM,h0+h));q.san=Math.max(s0,Math.min(sanMax(q),s0+n));log(`${q.name} HP +${q.hp-h0}（${q.hp}/${q.hpM}）、SAN +${q.san-s0}（${q.san}）`,'get');});sayL(p,pickR(d.eatL));}
else{log('噗卡心滿意足地舔了舔嘴——牠吃到了別的可能性。什麼也沒有改變。','narr');sayL(p,pickR(d.eatNg));}
u.hp=Math.max(0,u.hp-2);u.hpM=Math.max(u.hp,u.hpM-2);if(u.hp<=0)allyLeave(u);else log(`一隻噗卡吃飽了，化成綠色的光點。噗卡群剩 ${herdN(u)} 隻（HP ${u.hp}/${u.hpM}）。`,'narr');nextActor();});}
function useWeak(it){const p=actor(),m=FT.m;log(m.weakT?fm(m.weakT,p.name):`${p.name}拿出「${it}」——${m.name}發出刺耳的尖叫！`,'get');if(!m.keepWeak){G.inv.splice(G.inv.indexOf(it),1);log('失去物品：'+it,'san');}if(m.blast&&m.dust){m.dust=0;log('空中的鱗粉散了，塵爆要重新累積。','get');}if(m.lose&&m.lose.some(x=>it.includes(x))){m.lost=1;log(m.loseT,'get');}
if(dmgMon(dice(m.weakDmg||'2d6')))return;nextActor();}
function flee(){const p=actor(),s=skillOf(p,{sk:'閃避'}),r=roll(100),lv=level(r,s);busy=true;render();
showDice(r,'閃避',s,lv,()=>{busy=false;log(`${p.name}｜逃跑・閃避 ${s}% → 擲出 ${r}　${lv.n}`,'roll');if(lv.t==='great'||lv.t==='ok')endFight('flee');else{log(`${p.name}想逃，卻被擋住了去路！`,'narr');nextActor();}});}
function endFight(how){const m=FT.m,a=FT.src,p=actor()||PC(),qp=FT.q.g.position;FT.q.ts=0;if(how==='win'&&m.poof)burst(qp.x,qp.z,m.poof);FT=null;busy=false;G.who=0;if(view==='x')setView('room');
if(how==='win'){log(m.die||`${m.name}倒下了，化成一縷黑煙消散……`,'get');say(pickR(SAY.win));if(m.win){if(m.win.t)log(m.win.t,'narr');applyO(m.win,p);if(m.win.ally)addAlly(m.win.ally);if(m.win.clear)clearRoom();}}
else{log(m.fleeT||'我們拉開距離逃開了。那東西沒有追上來……但牠還在這裡。','narr');if(a){const st=AS(a);st.done=false;st.fail={};st.pushed={};}tickNight();}
checkOver();render();if(NEXTM.length&&!G.over&&!G.cleared){const s2=NEXTM.shift();setTimeout(()=>{if(!FT&&!G.over)startFight(s2,null);},900);}}
// ===== 調查行動 =====
function doAct(h,a,push,lucky){if(busy||G.cleared||G.over||FT)return;const pc=PC();
if(isAuto(a)){log(`${pc.name}｜${a.k}（不需要擲骰）`,'roll');finish(h,a,'great',pc,false);return;}
const s0=skillOf(pc,a),s=a.diff==='hard'?Math.floor(s0/2):a.diff==='extreme'?Math.floor(s0/5):s0,r=roll(100),lv=level(r,s);busy=true;render();
showDice(r,a.sk,s,lv,()=>{busy=false;log(`${pc.name}｜${a.sk} ${s}% → 擲出 ${r}　${lv.n}${push?'（孤注一擲）':lucky?'（好運瓜子）':''}`,'roll');let t=lv.t;if(push&&t==='fail')t='bad';if((t==='fail'||t==='bad')&&fortune(h,a,t,pc,push,lucky))return;finish(h,a,t,pc,push,lucky);});}
// v1.6 諾克提斯「幸與不幸」（被動）：她的非戰鬥檢定失敗（含大失敗）時再擲 d100；ok 以下改成成功，
// 否則照常套用失敗的結果，再召喚一隻低階惡魔（已經有戰鬥要開始時，打完再出來）
function fortune(h,a,t,pc,push,lucky){const d=LG(pc),ab=d&&d.ab;if(!ab||!ab.passive)return false;const r=roll(100),ok=r<=ab.ok,lv={n:ok?'幸運！':'不幸……',c:ok?'#9bd06a':'#e05a5a'};busy=true;render();
showDice(r,ab.name,ab.ok,lv,()=>{busy=false;log(`${d.short}｜${ab.name}（被動）・d100 → ${r}　${ok?`${ab.ok} 以下：失敗變成成功！`:`${ab.ok+1} 以上：照常${t==='bad'?'大失敗':'失敗'}，還召喚了低階惡魔`}`,'roll','',pc.kind);
if(ok){log(pickR(d.luckT),'get');finish(h,a,'ok',pc,push,lucky,1);sayL(pc,pickR(d.luckL));return;}
finish(h,a,t,pc,push,lucky);impCall(pc);});return true;}
let NEXTM=[];// 排隊等著出場的怪物（戰鬥中又被召喚的）
function nearAt(p){const q=AM[p.id],P=q?q.g.position:FP,d=V((X1-5)/2-P.x,0,(Z1-5)/2-P.z);if(d.length()<.01)d.set(1,0,0);d.normalize().multiplyScalar(1.7);return[cl(P.x+d.x),cl(P.z+d.z)];}
function impCall(p){if(G.over||G.cleared)return;const d=LG(p);log(pickR(d.oopsT),'event');sayL(p,pickR(d.oopsL),true);
const q=G.pc.find(q=>q!==p&&LG(q)&&LG(q).impL);
const sp={kind:'imp',at:nearAt(p),legL:q?{id:q.id,s:pickR(LG(q).impL)}:null};
if(FT)NEXTM.push(sp);else startFight(sp,null);}
// 一陣霧（低階惡魔出現、消散時）：幾團慢慢擴散、變淡的霧
function burst(x,z,c){const pm=puffTex();for(let i=0;i<10;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:pm,color:c,transparent:true,depthWrite:false,opacity:0}));const a=Math.random()*6.28,r=Math.random()*.5,s0=.9+Math.random()*.9,t0=performance.now();
sp.position.set(x+Math.cos(a)*r,F+.3+Math.random()*1.3,z+Math.sin(a)*r);sp.renderOrder=15;room.add(sp);const f=()=>{const k=(performance.now()-t0)/2800;if(k>=1){room.remove(sp);sp.material.dispose();return;}
sp.material.opacity=Math.min(1,k*6)*.8*(1-k);const s=s0*(1+k*2.4);sp.scale.set(s,s*.75,1);sp.position.x+=Math.cos(a)*.008;sp.position.z+=Math.sin(a)*.008;sp.position.y+=.004;requestAnimationFrame(f);};requestAnimationFrame(f);}}
function finish(h,a,t,pc,push,lucky,quiet){const st=AS(a);G.push=null;
if(t==='great'||t==='ok')st.done=true;else if(!a.retry){st.fail[pc.id]=true;if(push)st.pushed[pc.id]=true;else if(t==='fail')G.push={h,a,pc:pc.id};}
const o=a.r[t]||(t==='great'?a.r.ok:t==='bad'?a.r.fail:null)||a.r.ok;log(o.t,'narr');FXSKIP=!lucky;applyO(o,pc,a);FXSKIP=false;
if(o.say)say(o.say);else if(!quiet&&!(a.exit&&st.done)&&!o.ally&&!o.monster&&(t==='bad'||Math.random()<.65)){const lg=LG(pc),okk=t==='great'||t==='ok';if(lg){if(Math.random()<.5)sayL(pc,pickR(okk?lg.okL:lg.ngL));else say(pickR(okk?lg.ok:lg.ng));}else if(pc.ally){const hu=ALLY[pc.kind]&&ALLY[pc.kind].human;say(fm(pickR(t==='great'||t==='ok'?(hu?SAY.hok:SAY.aok):(hu?(ALLY[pc.kind].well?SAY.wf:SAY.hf):SAY.af)),pc.name));}else{const k=t==='bad'?'bad':pc.id==='t'?(t==='fail'?'tf':'tok'):(t==='fail'?'mf':'mok');say(pickR(SAY[k]));}}
if(a.exit&&st.done)clearRoom();
if(!lucky)tickNight();checkOver();
if(o.ally&&!G.over)addAlly(o.ally);
const mon=o.monster||pendM;pendM=null;render();
if(mon&&!G.over&&!G.cleared)startFight(mon,o.monster?a:null);}
function state(){const out=(G.legends||[]).filter(k=>LEG[k]&&!G.pc.some(p=>p.kind===k)).map(k=>`${LEG[k].name}（${LEG[k].why[(G.legOut||{})[k]]||'已退場'}）`);
return G.pc.map(p=>LG(p)?`${p.name}（傳奇夥伴）HP ${p.hp}/${p.hpM} SAN ${p.san}`:p.ally?`${p.name}（夥伴）HP ${p.hp}/${p.hpM}`:`${p.name} HP ${p.hp}/${p.hpM} SAN ${p.san}`).join('｜')+(out.length?`\n已退場的傳奇夥伴：${out.join('、')}`:'')+`\n物品：${G.inv.join('、')||'無'}${G.relic&&RELIC[G.relic.id]?`\n傳奇道具：${RELIC[G.relic.id].name}（${G.relic.left>0?`剩 ${G.relic.left} 次`:'已用完'}）`:''}${G.pc.some(p=>(p.fx||[]).length)?`\n狀態：${G.pc.filter(p=>(p.fx||[]).length).map(p=>p.name+' '+p.fx.map(f=>`「${f.name}」剩 ${f.left} 個${CK}`).join('、')).join('｜')}`:''}\n線索：${G.clues.join('、')||'無'}\n${CK}：${G.night}${RUN.limit?' / '+RUN.limit:''}`
+`\n狀態碼：${JSON.stringify({pc:G.pc,inv:G.inv,clues:G.clues,night:G.night,legends:G.legends||[],legOut:G.legOut||{},relic:G.relic||undefined,prev:G.prev,hunt:(G.hunt||[]).length?G.hunt:undefined,note:G.note||''})}`;}
const noteTxt=()=>`\n推理筆記：${(G.note||'').trim()||'（主人沒有寫）'}`;
$('note').addEventListener('input',e=>{G.note=e.target.value;});
const where=()=>`${RUN.title}・${ROOM.name}（第 ${RUN.no}/${RUN.total} 間）`;
function send(s){if(typeof sendPrompt==='function')sendPrompt(s);else{if(navigator.clipboard)navigator.clipboard.writeText(s);log('（已複製目前進度，貼給特蕾西婭就能繼續）','roll');}}
// ===== 畫面 =====
function render(){const pc=PC(),lim=RUN.limit,n=G.night,fillN=lim?Math.min(12,Math.round(n/lim*12)):Math.min(12,n);
$('pcs').innerHTML=G.pc.map((p,i)=>`<button class="card${i===G.who?' on':''}${LG(p)?' leg':p.ally?' ally':''}" data-i="${i}" aria-pressed="${i===G.who}" ${FT?'disabled':''}><b>${LG(p)?lgIco(p.kind)+' ':p.ally?`<i class="ti ti-${(ALLY[p.kind]||{}).icon||({crow:'feather',owl:'feather',rat:'mouse',hamster:'clover',woman:'user',man:'user'})[p.kind]||'paw'}" aria-hidden="true"></i> `:''}${p.name}</b>${i===G.who?'<span class="tag">行動中</span>':LG(p)?'<span class="tag">傳奇夥伴</span>':''}<br><i class="ti ti-heart" aria-hidden="true"></i> HP ${p.hp}/${p.hpM}${p.ally&&!LG(p)?'':`　<i class="ti ti-brain" aria-hidden="true"></i> SAN ${p.san}`}${p.kind==='darius'&&LG(p)?'<br>'+huntRow():''}${fxRow(p)}</button>`).join('')
+`<div class="card night${lim&&lim-n<=5?' warn':''}"><b><i class="ti ti-${RUN.clockIcon||'moon'}" aria-hidden="true"></i> ${CK} ${n}${lim?' / '+lim:''}</b><br>${'■'.repeat(fillN)}${'□'.repeat(12-fillN)}</div>`;
document.querySelectorAll('#pcs [data-i]').forEach(b=>b.onclick=()=>{if(FT)return;G.who=+b.dataset.i;render();});
let h='';
if(G.over)h=G.timeup?`<p><b>時間到了</b></p><p class="desc">${CK}已經走到盡頭，這次的調查來不及完成。</p><div class="acts wrap"><button id="bEnd"><i class="ti ti-hourglass-empty" aria-hidden="true"></i> 交給特蕾西婭收尾</button><button id="bRe"><i class="ti ti-refresh" aria-hidden="true"></i> 重新開始這個房間</button></div>`
:`<p class="desc">調查無法繼續了。</p><div class="acts wrap"><button id="bEnd"><i class="ti ti-skull" aria-hidden="true"></i> 交給特蕾西婭收尾</button><button id="bRe"><i class="ti ti-refresh" aria-hidden="true"></i> 重新開始這個房間</button></div>`;
else if(G.cleared)h=`<p><b>房間完成</b></p><p class="desc">${EX.desc||'找到了離開的路。'}</p><div class="acts wrap"><button id="bNext"><i class="ti ti-${ROOM.final?'flag':'door-exit'}" aria-hidden="true"></i> ${ROOM.final?'迎接結局':'前往下一個房間'}</button><button id="bRe"><i class="ti ti-refresh" aria-hidden="true"></i> 重新開始這個房間</button></div>`;
else if(FT){const m=FT.m,p=actor();let b='';
if(p){b=weapons(p).map((w,i)=>`<button class="act" data-w="${i}" ${busy?'disabled':''}><i class="ti ti-sword" aria-hidden="true"></i> ${w.n}<small>傷害 ${w.dmg}${w.xd?` + ${w.xd}`:''}${w.shots?` × ${w.shots} 發`:''}${w.hits?` × ${w.hits} 次`:''}${w.pierce?`・無視 ${w.pierce} 點護甲`:''}・${w.sk} ${skW(p,w)}%${ofTag(p,w.sk)}</small></button>`).join('');
if((!p.ally||LG(p))&&m.face){const w=weapons(p)[0];b+=`<button class="act" id="bAim" ${busy?'disabled':''}><i class="ti ti-target" aria-hidden="true"></i> 瞄準那張人臉：${w.n}<small>困難・${w.sk} ${Math.floor(skW(p,w)/2)}%・命中時無視護甲</small></button>`;}
if((!p.ally||LG(p))&&m.banish)b+=`<button class="act" id="bBan" ${busy?'disabled':''}><i class="ti ti-book-2" aria-hidden="true"></i> 念咒文驅散<small>${m.banish} ${skillOf(p,{sk:m.banish})}%・成功就直接驅散</small></button>`;
if(LG(p)&&LG(p).ab&&LG(p).ab.combat&&abLeft(p)>0){const ab=LG(p).ab;b+=`<button class="act leg" id="bCab" ${busy?'disabled':''}>${abIco(ab)} ${ab.name}<small>${ab.note}${ab.uses?`・剩 ${abLeft(p)} 次`:''}</small></button>`;}
if(LG(p)&&LG(p).eat){const e=LG(p).eat,u=pucaP();b+=`<button class="act leg" id="bEat" ${busy||!u?'disabled':''}>${abIco(e)} ${e.name}<small>${u?`${e.v}%・${CK}回復 ${e.night} 格・主角和傳奇夥伴各回復 ${e.hp} HP、${e.san} SAN・剩 ${herdN(u)} 次`:'場上沒有噗卡群'}</small></button>`;}
if(!p.ally||LG(p))b+=weakIt().map((it,i)=>`<button class="act" data-k="${i}" ${busy?'disabled':''}><i class="ti ti-sparkles" aria-hidden="true"></i> 使用「${it}」<small>不需擲骰</small></button>`).join('');
if((!p.ally||LG(p))&&!m.noflee)b+=`<button class="act" id="bFlee" ${busy?'disabled':''}><i class="ti ti-run" aria-hidden="true"></i> 逃跑<small>閃避 ${skillOf(p,{sk:'閃避'})}%${ofTag(p,'閃避')}${m.mist?`（海霧 -${m.mist}）`:''}・成功就全員脫離戰鬥</small></button>`;
b+=relBtn(p);}
h=`<div class="ph"><b><i class="ti ti-skull" aria-hidden="true"></i> 戰鬥：${m.name}</b><span>HP ${m.hp}/${m.hpM}</span></div><div class="hpb"><i style="width:${Math.round(m.hp/m.hpM*100)}%"></i></div>
<p class="desc">${busy?(p?'……':`${m.name}的回合……`):`輪到 <b>${p.name}</b> 行動。每一輪大家各行動一次，然後${m.name}反擊。`}</p><div class="acts">${b}</div>`;}
else if(sel){const acts=sel.acts.map((a,i)=>{const why=canDo(a,pc);if(why===null)return '';const s0=skillOf(pc,a),lab=isAuto(a)?'不需擲骰':`${a.sk} ${a.diff==='hard'?Math.floor(s0/2)+'%（困難）':a.diff==='extreme'?Math.floor(s0/5)+'%（極難）':s0+'%'}${ofTag(pc,a.sk)}`;
return `<button class="act" data-a="${i}" ${why||busy?'disabled':''}><i class="ti ti-${a.exit?'door':'dice-5'}" aria-hidden="true"></i> ${a.k}<small>${why||lab}</small></button>`;}).join('');
const pg=G.push&&gone(G.push.a),pu=!pg&&G.push&&G.push.h===sel&&G.push.pc===pc.id?`<button id="bPush" class="act push" ${busy?'disabled':''}><i class="ti ti-flame" aria-hidden="true"></i> 孤注一擲：再試一次「${G.push.a.k}」<small>失敗的話會更糟</small></button>`:'';
const lk=luckP();const lu=!pg&&lk&&G.push&&G.push.h===sel&&G.push.pc===pc.id&&!G.luck?`<button id="bLuck" class="act luck" ${busy?'disabled':''}><i class="ti ti-clover" aria-hidden="true"></i> ${lk.name}的好運：重擲「${G.push.a.k}」<small>這個房間限一次・不花${CK}・結果照常</small></button>`:'';
h=`<div class="ph"><b>${sel.name}</b><button id="bBack" class="mini"><i class="ti ti-arrow-left" aria-hidden="true"></i> 返回</button></div><p class="desc">${sel.desc}</p><div class="acts">${acts}${lu}${pu}</div>`;}
else{const ab=G.pc.filter(p=>abOf(p)).map(p=>{const q=abOf(p);return `<button class="act leg" data-ab="${p.id}" ${busy||!q.ok?'disabled':''}>${abIco(q.ab)} ${q.ab.name}（${q.d.short}）<small>${q.ok?q.ab.note.replace('{ck}',CK)+(q.ab.uses?`・剩 ${abLeft(p)} 次`:''):q.no||'這裡沒有能買的情報'}</small></button>`;}).join('')+relBtn(pc);
h=`<p class="desc">點箱庭裡的 ? 標記，或從下面選一個地方調查。現在行動的是 <b>${pc.name}</b>，點上面的角色卡可以換人。</p><div class="acts wrap">${HS.map((x,i)=>`<button class="chip" data-h="${i}">${x.name}${exitAv(x)?' ！':hsDone(x)?' ✓':''}</button>`).join('')}</div>${ab?`<div class="acts" style="margin-top:8px">${ab}</div>`:''}`;}
if(!G.over&&!G.cleared)h+=fxList(pc);
$('panel').innerHTML=h;
if($('bRel'))$('bRel').onclick=useRelic;
document.querySelectorAll('#panel [data-a]').forEach(b=>b.onclick=()=>doAct(sel,sel.acts[+b.dataset.a],false));
document.querySelectorAll('#panel [data-h]').forEach(b=>b.onclick=()=>{sel=HS[+b.dataset.h];render();});
document.querySelectorAll('#panel [data-ab]').forEach(b=>b.onclick=()=>legAb(G.pc.find(p=>p.id===b.dataset.ab)));
document.querySelectorAll('#panel [data-w]').forEach(b=>b.onclick=()=>{if(!busy)attack(weapons(actor())[+b.dataset.w]);});
document.querySelectorAll('#panel [data-k]').forEach(b=>b.onclick=()=>{if(!busy)useWeak(weakIt()[+b.dataset.k]);});
if($('bFlee'))$('bFlee').onclick=()=>{if(!busy)flee();};
if($('bAim'))$('bAim').onclick=()=>{if(!busy)attack(weapons(actor())[0],1,true);};
if($('bBan'))$('bBan').onclick=()=>{if(!busy)banish();};
if($('bEat'))$('bEat').onclick=devour;
if($('bCab'))$('bCab').onclick=()=>{if(!busy)combatAb();};
if($('bPush'))$('bPush').onclick=()=>doAct(G.push.h,G.push.a,true);
if($('bLuck'))$('bLuck').onclick=()=>{const lk=luckP(),q=G.push,who=G.pc.find(p=>p.id===q.pc);if(!lk||!q||busy)return;G.luck=1;log(`${lk.name}抱著瓜子跑到${who.name}腳邊，把瓜子舉高高遞了過來。好像……運氣變好了？`,'get');const st=AS(q.a);delete st.fail[q.pc];G.who=G.pc.indexOf(who);doAct(q.h,q.a,false,true);};
if($('bBack'))$('bBack').onclick=()=>{sel=null;render();};
if($('bRe'))$('bRe').onclick=init;
if($('bNext'))$('bNext').onclick=()=>send(`【${ROOM.final?'調查結束':'房間完成'}】${where()} → ${EX.to||'下一個房間'}\n${state()}${ROOM.final?noteTxt():''}`);
if($('bEnd'))$('bEnd').onclick=()=>send(`【${G.timeup?'時限已到':'調查中斷'}】${where()}\n${state()}${noteTxt()}`);
$('bag').innerHTML=`<span><i class="ti ti-backpack" aria-hidden="true"></i> 物品 </span>${(G.relic&&RELIC[G.relic.id]?`<span class="it ${G.relic.left>0?'rel':'used'}">${pxIco(G.relic.id)} ${RELIC[G.relic.id].name}</span>`:'')+G.inv.map(i=>`<span class="it">${i}</span>`).join('')||'<span class="none">還沒有</span>'}<br><span><i class="ti ti-search" aria-hidden="true"></i> 線索 </span>${G.clues.map(i=>`<span class="it">${i}</span>`).join('')||'<span class="none">還沒有</span>'}`;
$('vA').hidden=!G.pc.some(p=>p.ally&&!LG(p));$('vX').hidden=!FT;legBtns();syncHerd();
HS.forEach(x=>{x.sp.material.map=x===sel?TX.sel:exitAv(x)?TX.ex:hsDone(x)?TX.done:TX.on;x.sp.visible=!G.cleared&&!FT;});}
// ===== 追加碼：GM 判定自由行動後給的一段碼，貼進輸入框就套用，不必重生房間 =====
const ADDED=new Set();
function parseAdd(v){const b=v.replace(/^【?追加(碼)?】?[:：]?\s*/,'').trim();if(b.startsWith('{'))return JSON.parse(b);
const o={};b.split(/[；;\n]/).forEach(seg=>{const m=/^\s*([^=＝]+)[=＝](.*)$/.exec(seg);if(!m)return;const k=m[1].trim(),vs=m[2].split(/[、,，]/).map(x=>x.trim()).filter(Boolean);
if(k==='線索')o.clue=vs;else if(k==='物品')o.items=vs;else if(k==='失去')o.lose=vs;else if(k==='生命')o.hp=parseInt(vs[0]);else if(k==='理智')o.san=parseInt(vs[0]);else if(k==='夜色'||k===CK)o.night=parseInt(vs[0]);else if(k==='完成')o.clear=vs[0]!=='0';else if(k==='傳奇道具')o.relic=Object.keys(RELIC).find(i=>i===vs[0]||RELIC[i].name===vs[0]);else if(k==='誰')o.who=vs[0];else if(k==='說')o.say=m[2].trim();else if(k==='敘述')o.t=m[2].trim();});return o;}
function applyAdd(v){if(G.over||FT){log('（現在不能套用追加碼）','roll');return;}let o;try{o=parseAdd(v);}catch(e){log('（追加碼的格式看不懂，請把特蕾西婭給的那一行整段貼上）','roll');return;}
const key=JSON.stringify(o);if(ADDED.has(key)){log('（這段追加碼已經套用過了）','roll');return;}ADDED.add(key);
const pc=o.who?(G.pc.find(p=>p.name===o.who||p.id===o.who||LG(p)&&LG(p).short===o.who)||PC()):PC();if(typeof o.hp==='number'&&isNaN(o.hp))delete o.hp;if(typeof o.san==='number'&&isNaN(o.san))delete o.san;
log(o.t||`${pc.name}的自由行動有了結果。`,'narr');const n=o.night==null||isNaN(o.night)?1:o.night;
FXSKIP=n>0;applyO(o,pc);FXSKIP=false;if(o.say)say(o.say);if(o.ally)addAlly(o.ally);if(o.clear&&!G.cleared)clearRoom();
for(let i=0;i<n&&!G.over;i++)tickNight();checkOver();const mon=o.monster||pendM;pendM=null;render();if(mon&&!G.over&&!G.cleared)startFight(mon,null);}
$('bFree').onclick=()=>{const v=$('free').value.trim();if(!v)return;$('free').value='';if(/^【?追加/.test(v)){applyAdd(v);return;}send(`【自由行動】${PC().name}想要：${v}\n地點：${where()}\n${state()}`);};
$('free').addEventListener('keydown',e=>{if(e.key==='Enter')$('bFree').click();});
function mkTex(bg,ch){const[c,x]=cvs(16,16);x.fillStyle='#1a1010';x.beginPath();x.moveTo(8,0);x.lineTo(16,8);x.lineTo(8,16);x.lineTo(0,8);x.fill();x.fillStyle=bg;x.beginPath();x.moveTo(8,1.5);x.lineTo(14.5,8);x.lineTo(8,14.5);x.lineTo(1.5,8);x.fill();x.fillStyle='#2a1a10';x.font='bold 10px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,8,8.5);return T(c);}
const TX={on:mkTex('#f2c14e','?'),sel:mkTex('#ffffff','?'),done:mkTex('#8a8a8a','-'),ex:mkTex('#e05a5a','!')};
const mk=HS.map(h=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TX.on,depthTest:false,transparent:true}));sp.position.set(h.pos[0],h.pos[1],h.pos[2]);sp.scale.set(.8,.8,1);sp.renderOrder=20;sp.userData.h=h;room.add(sp);h.sp=sp;return sp;});
const rc=new THREE.Raycaster();
function pick(e){const b=el.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:-(e.clientY-b.top)/b.height*2+1},cam);const hit=rc.intersectObjects(mk);return hit.length?hit[0].object.userData.h:null;}
const A0=Math.PI/4,E0=.62;let az=A0,elv=E0,view='room';VS=17;
const VW={room:{t:V((X1-5)/2,1.9,(Z1-5)/2+.2),s:17.5*Math.max(.78,(RW+RD)/20)},t:{t:V(FP.x,FP.y+1.75,FP.z),s:4.4},m:{t:V(MP.x,MP.y+1.8,MP.z),s:4.4}};const ct=VW.room.t.clone();
function setView(v){let lp=null;if(v[0]==='L'){lp=G.pc.find(p=>'L'+p.id===v&&LG(p)&&AM[p.id]);if(!lp)v='room';else VW[v]={t:(AM[lp.id].to||AM[lp.id].g.position).clone().add(V(0,1.75,0)),s:4};}
if(v==='a'){const al=G.pc.filter(p=>p.ally&&!LG(p)&&AM[p.id]);if(!al.length)v='room';else{const ap=al[aIdx++%al.length],hu=(ALLY[ap.kind]||{}).human;VW.a={t:AM[ap.id].g.position.clone().add(V(0,hu?1.75:1.1,0)),s:hu?4.4:3.4};}}
if(v==='x'){if(!FT)v='room';else VW.x={t:FT.q.g.position.clone().add(V(0,FT.m.vy||1.7,0)),s:FT.m.vs||5.2};}
view=v;document.querySelectorAll('#vb [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));if(v==='room'){az=A0;elv=E0;}if(v==='m'&&ROOM.lookM)say(ROOM.lookM);if(v==='t'&&ROOM.lookT)say(ROOM.lookT);if(lp)sayL(lp,lookLine(lp));}
document.querySelectorAll('#vb [data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v));$('bTalk').onclick=talk;
let drag=false,lx=0,ly=0,mv=0;
el.addEventListener('pointerdown',e=>{drag=true;mv=0;lx=e.clientX;ly=e.clientY;el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{if(!drag){if(!G.cleared&&!FT)el.style.cursor=pick(e)?'pointer':'grab';return;}const dx=e.clientX-lx,dy=e.clientY-ly;mv+=Math.abs(dx)+Math.abs(dy);
if(mv>4){el.style.cursor='grabbing';az=Math.min(1.45,Math.max(.12,az-dx*.006));elv=Math.min(.95,Math.max(.3,elv+dy*.004));}lx=e.clientX;ly=e.clientY;});
const up=e=>{if(!drag)return;drag=false;el.style.cursor='grab';if(mv<=4&&!G.cleared&&!G.over&&!FT){const h=pick(e);if(h){sel=h;render();}}};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{drag=false;});
$('hud').textContent=`${RUN.title}・${ROOM.name}　${ROOM.time||''}`;
let N0=0;
// v1.6 駕駛升格為通用技能：舊狀態碼裡少的技能用預設值補上；傳奇夥伴的數值一律用 LEG 的
function fixPC(){G.pc.forEach(p=>{const d=LG(p);if(d){p.sk=Object.assign({},d.sk);return;}if(p.ally)return;const D=DEFPC.find(q=>q.id===p.id);if(D)Object.keys(D.sk).forEach(k=>{if(p.sk[k]==null)p.sk[k]=D.sk[k];});});}
function init(){ADDED.clear();EVD=new Set();const keepNote=G?G.note:null;G=JSON.parse(G0);fixPC();NEXTM=[];if(keepNote!=null)G.note=keepNote;$('note').value=G.note||'';N0=G.night;AST={};sel=null;busy=false;FT=null;pendM=null;door.visible=false;doorL.intensity=0;if(XT){XT.reset();HOME.forEach(q=>q[0].position.copy(q[1]));syncFig();}$('log').innerHTML='';
PCS.forEach(q=>room.remove(q.g));PCS.length=0;DOORS.forEach(d=>room.remove(d.g));DOORS.length=0;AM={};STAY=new Set();legKey='';G.pc.filter(p=>p.ally).forEach(p=>showAlly(p));setView('room');
if(RUN.no===1&&RUN.goal)log('目標：'+RUN.goal,'get');if(RUN.no===1&&RUN.limit)log(`時限：${CK}到 ${RUN.limit} 之前完成。每做一次行動、每打一輪，${CK}都會加 1。`,'get');
(ROOM.intro||[]).forEach(x=>log(Array.isArray(x)?x[0]:x,Array.isArray(x)?x[1]:'narr'));
HUM().forEach(p=>{const o=ofx(p);if(o)log(`${o.name}｜${p.name}帶著${o.gun.n}（傷害 ${o.gun.dmg}${o.gun.shots?` × ${o.gun.shots} 發`:''}），`+Object.entries(o.bonus).map(([k,v])=>`${k} +${v}`).join('、'),'get');});
huntSync(true);legStart();if(ROOM.hello)say(ROOM.hello);render();}
init();
let nv=0,tt=0,last=performance.now();nv=G.night;
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;tt+=dt;proj();
nv+=(G.night-nv)*Math.min(1,dt*1.5);flickT=Math.max(0,flickT-dt);setNight(nv,tt);
const g=VW[view]||VW.room,k=Math.min(1,dt*4);ct.lerp(g.t,k);VS+=(g.s-VS)*k;
if(bubT>0){bubT-=dt;if(bubT<=0)$('bub').style.display='none';}
cam.position.set(ct.x+Math.sin(az)*Math.cos(elv)*60,ct.y+Math.sin(elv)*60,ct.z+Math.cos(az)*Math.cos(elv)*60);cam.lookAt(ct);
mk.forEach((s,i)=>{s.position.y=s.userData.h.pos[1]+Math.sin(tt*3+i)*.08;});
for(let i=PCS.length-1;i>=0;i--){const q=PCS[i];q.s+=(q.ts-q.s)*Math.min(1,dt*5);if(q.hold){if(now<q.hold)continue;q.hold=0;q.slow=1;q.s=q.ts*.75;q.g.visible=true;}q.g.scale.setScalar(Math.max(.001,q.s));if(q.to)q.g.position.lerp(q.to,Math.min(1,dt*(q.slow?1.8:4)));if(q.g.userData.tick)q.g.userData.tick(tt+i);if(q.ts===0&&q.s<.01){room.remove(q.g);PCS.splice(i,1);}}
doorTick(now);
if(G.cleared&&door.visible){const wv=1.5+.45*Math.sin(tt*2.1)+.25*Math.sin(tt*5.3);doorL.intensity+=(wv-doorL.intensity)*Math.min(1,dt*3);door.material.emissiveIntensity=.8+.3*Math.sin(tt*2.6);}
if(XT)XT.tick(dt);
for(const q of steam){q.t+=dt*.35;if(q.t>1){q.t-=1;q.ox=Math.random()*.2-.1;}const s=.08+q.t*.12,wp=q.g.localToWorld(V(q.ox+Math.sin(q.t*6)*.05,.4+q.t*1.1,0));q.sp.scale.set(s,s,1);q.sp.position.copy(wp);q.sp.material.opacity=Math.sin(Math.PI*q.t)*.7;}
ANIM.forEach(f=>f(tt));R.render(S,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
