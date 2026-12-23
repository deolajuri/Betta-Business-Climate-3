import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const TAU=Math.PI*2;
function studio(canvas,kind){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,100), root=new T.Group();scene.add(root);
 const env=document.createElement('canvas');env.width=1024;env.height=512;const c=env.getContext('2d');c.fillStyle='#283746';c.fillRect(0,0,1024,512);for(const [x,y,w,h,col] of [[70,65,170,350,'#dce9f4'],[390,30,95,410,'#ffffff'],[720,120,200,230,'#d2a17b']]){c.fillStyle=col;c.fillRect(x,y,w,h);}const tex=new T.CanvasTexture(env);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;const pm=new T.PMREMGenerator(renderer);const target=pm.fromEquirectangular(tex);scene.environment=target.texture;tex.dispose();pm.dispose();
 scene.add(new T.HemisphereLight(0xe4f1ff,0x34313a,2));for(const [x,y,z,col,intensity] of [[5,8,5,0xffffff,3],[-5,3,-4,0x9acaff,2],[3,2,-5,0xffb77d,2]]){const l=new T.DirectionalLight(col,intensity);l.position.set(x,y,z);scene.add(l);}
 const metal=new T.MeshPhysicalMaterial({color:0xb9c4cc,metalness:.93,roughness:.23,clearcoat:1}), bronze=new T.MeshStandardMaterial({color:0xa76b43,metalness:.85,roughness:.27}), glass=new T.MeshPhysicalMaterial({color:0x416b83,metalness:.48,roughness:.12,clearcoat:1,envMapIntensity:1.6}), dark=new T.MeshStandardMaterial({color:0x243747,metalness:.6,roughness:.35});
 function mesh(g,m,p=root){const o=new T.Mesh(g,m);p.add(o);return o;}
 function tube(points,r,m,p=root){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(48,points.length*3),r,8,false),m,p);}
 function ribbon(fn,m,p){const pos=[],idx=[],N=100,M=10;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const v=fn(i/N,j/M);pos.push(...v);}for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=i*(M+1)+j,b=a+M+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const mat=m.clone();mat.side=T.DoubleSide;mesh(g,mat,p);for(let j of [0,1])tube(Array.from({length:65},(_,i)=>new T.Vector3(...fn(i/64,j))),.022,bronze,p);}
 const moving=[];
 if(kind===0){
 // Architectural armillary: open structural globe with independent orbital assemblies.
 const globe=new T.Group();root.add(globe);
 const R=1.48;
 for(let j=0;j<12;j++){const a=j*TAU/12;tube(Array.from({length:97},(_,i)=>{const t=i*TAU/96;return new T.Vector3(R*Math.sin(t)*Math.cos(a),R*Math.cos(t),R*Math.sin(t)*Math.sin(a));}),.012,metal,globe);}
 for(let j=-3;j<=3;j++){const y=j*.34,r=Math.sqrt(R*R-y*y);tube(Array.from({length:97},(_,i)=>{const a=i*TAU/96;return new T.Vector3(r*Math.cos(a),y,r*Math.sin(a));}),.014,metal,globe);}
 const core=mesh(new T.IcosahedronGeometry(1.38,4),new T.MeshPhysicalMaterial({color:0x19384d,metalness:.65,roughness:.26,clearcoat:1}),globe);
 for(let j=0;j<3;j++){const pivot=new T.Group();root.add(pivot);moving.push(pivot);const ring=new T.Group();pivot.add(ring);ring.rotation.set(.48+j*.62,.5+j*.8,.25+j*.72);const r=1.83+j*.22;
 ribbon((t,u)=>{const a=t*TAU,w=.15*Math.sin(a*2+j)+.22,rr=r+(u-.5)*w;return [rr*Math.cos(a),.10*Math.sin(a*3+j),rr*Math.sin(a)];},j===1?bronze:metal,ring);
 for(let k=0;k<2;k++){const rr=r+(k-.5)*.27;tube(Array.from({length:129},(_,i)=>{const a=i*TAU/128;return new T.Vector3(rr*Math.cos(a),.10*Math.sin(a*3+j),rr*Math.sin(a));}),.022,k?metal:bronze,ring);}
 for(let k=0;k<12;k++){const a=k*TAU/12;const o=mesh(new T.BoxGeometry(.055,.045,.26),metal,ring);o.position.set(r*Math.cos(a),.10*Math.sin(a*3+j),r*Math.sin(a));o.rotation.y=-a;}
 }
  }else{
 for(let i=0;i<7;i++){let o=mesh(new T.CylinderGeometry(1.32-i*.035,1.32-i*.035,.21,48),glass);o.scale.z=.78;o.position.y=-.95+i*.24;let rim=mesh(new T.CylinderGeometry(1.35-i*.035,1.35-i*.035,.035,48),metal);rim.scale.z=.78;rim.position.y=o.position.y+.12;}
 for(let k=0;k<4;k++){const group=new T.Group();root.add(group);moving.push(group);ribbon((t,s)=>{let a=-.23*Math.PI+t*1.46*Math.PI+k*TAU/4, r=1.7+.65*Math.sin(Math.PI*t)+(s-.5)*.72;return [r*Math.cos(a),-.85+2.1*Math.sin(Math.PI*t)+.42*Math.sin(a*2)+(s-.5)*.5,r*Math.sin(a)];},k===2?bronze:metal,group);}
 }
 const base=mesh(new T.CylinderGeometry(kind?2.65:1.75,kind?2.72:1.82,.12,80),dark);base.position.y=kind?-1.25:-2.38;
 let yaw=.55,pitch=.18,drag=null,visible=true,last=0,elapsed=0,raf=0;
 function draw(t){raf=0;if(!visible||document.hidden)return;const dt=last?Math.min(t-last,50):0;last=t;if(!reduced.matches&&!drag){yaw+=dt*.00024;elapsed+=dt*.001;}root.rotation.y=yaw;for(let i=0;i<moving.length;i++){moving[i].rotation.y=kind?.11*Math.sin(elapsed*.55+i*1.7):elapsed*(i%2?-.12:.09)+i*.4;if(kind)moving[i].position.y=.19*Math.sin(elapsed*.65+i*1.5);}const w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();const d=(kind?9.8:10.6)*Math.max(1,.85/camera.aspect);camera.position.set(0,d*Math.sin(pitch),d*Math.cos(pitch));camera.lookAt(0,kind?.15:0,0);renderer.render(scene,camera);}if(!reduced.matches)raf=requestAnimationFrame(draw);}
 function wake(){if(!raf){last=0;raf=requestAnimationFrame(draw);}}canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;pitch=Math.max(-.1,Math.min(.75,pitch+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY];wake();});for(const e of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(e,()=>{drag=null;wake();});canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0;pitch=Math.max(-.1,Math.min(.75,pitch+(e.key==='ArrowUp'?.1:e.key==='ArrowDown'?-.1:0)));wake();});new ResizeObserver(wake).observe(canvas);new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)wake();}).observe(canvas);document.addEventListener('visibilitychange',wake);reduced.addEventListener('change',wake);wake();
}
for(const [selector,kind] of [['.hero-sculpture',0],['.lab-stage',1]]){const host=document.querySelector(selector);if(!host)continue;const canvas=document.createElement('canvas');canvas.className=kind?'studio-canvas':'mini-model';canvas.tabIndex=0;canvas.setAttribute('aria-label','Interactive architectural sculpture. Drag or use arrow keys to rotate.');host.append(canvas);try{studio(canvas,kind);host.classList.add('studio-ready');}catch(e){canvas.remove();}}
