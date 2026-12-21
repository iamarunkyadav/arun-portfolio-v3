import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,f as r,r as i}from"./Texture.XDTYAOG1.js";import{t as a}from"./GLTFLoader.Br7sAc6d.js";import{t as o}from"./Vec2.BaQWhCpd.js";import{t as s}from"./gsap.DLtO1XXh.js";import{t as c}from"./ScrollTrigger.DcXRsn5E.js";import{t as l}from"./model-1.1osnel2-.js";var u=`#version 300 es
precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

out vec2 vUv;
out vec2 vScreenUv;
out vec3 vPosition;
out vec3 vViewNormal;
out vec3 vModelPosition;

void main()
{
    vUv = uv;
    vModelPosition = position;

    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosition = world.xyz;
    vViewNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * viewMatrix * world;
    vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
}`,d=`#version 300 es
precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;
out vec2 vScreenUv;
out vec3 vPosition;

void main()
{
    vUv = position.xy;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosition = world.xyz;

    gl_Position = projectionMatrix * viewMatrix * world;
    vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
}`,f=`#version 300 es
precision highp float;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v)
  {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  
  
  
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; 
  vec3 x3 = x0 - D.yyy;      

  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 0.142857142857; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  
  
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
m = m * m;
return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                            dot(p2,x2), dot(p3,x3) ) );
}
float clipMask(vec2 uv, vec3 worldPos, vec2 screenUv, float loading, float time, float m1, float m2, float minZ, float maxZ, vec2 direction, vec3 cameraPos)
{
    float plain = clamp((abs(worldPos.z - cameraPos.z) - minZ) / (maxZ - minZ), 0.0, 1.0) + dot(screenUv - vec2(0.5), direction) * 0.5;
    
    if(loading >= 1.0 && plain < 0.96) return 1.0;

    vec2 displaced = uv + snoise(vec3(uv * m1, time * 0.05));
    float noiseValue = snoise(vec3(displaced * m2, time * 0.1));

    float depth = clamp((abs(worldPos.z - cameraPos.z) - minZ) / (maxZ - minZ), 0.0, 1.0);
    depth += dot(screenUv - vec2(0.5), direction) * 0.5;

    float progress = loading + noiseValue * 0.02;

    return smoothstep(depth - 0.001, depth + 0.001, progress);
}

uniform float uLoading;
uniform float uTime;
uniform float uMinZ;
uniform float uMaxZ;
uniform float uMultiplier1;
uniform float uMultiplier2;
uniform vec2 uDirection;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uDitherSize;
uniform vec3 uFadeStart;
uniform vec3 uFadeEnd;
uniform vec3 uFadeStart2;
uniform vec3 uFadeEnd2;
uniform float uSecondFade;
uniform vec3 cameraPosition;

in vec2 vUv;
in vec2 vScreenUv;
in vec3 vPosition;
in vec3 vViewNormal;
in vec3 vModelPosition;

out vec4 fragColor;

float random(vec2 st)
{
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float ditherThreshold(vec2 coords, float size)
{
    vec2 scaled = coords * 500.0 / max(size, 0.1);
    return fract(random(floor(scaled)) + random(floor(scaled * 0.5)) * 0.5 + random(floor(scaled * 2.0)) * 0.25);
}

float fade(vec3 p, vec3 a, vec3 b)
{
    vec3 axis = b - a;
    float len = length(axis);
    if(len < 0.001) return 0.0;
    return smoothstep(0.0, 1.0, clamp(dot(p - a, axis / len) / len, 0.0, 1.0));
}

void main()
{
    float fadeMask = fade(vModelPosition, uFadeStart, uFadeEnd);
    if(uSecondFade > 0.5) fadeMask = max(fadeMask, fade(vModelPosition, uFadeStart2, uFadeEnd2));

    float facing = smoothstep(-0.1, 0.1, vViewNormal.z);
    float mask = fadeMask * facing;

    float threshold = ditherThreshold(vModelPosition.xy + vModelPosition.z * 0.5, uDitherSize);
    float dithered = step(threshold, smoothstep(0.0, 1.0, mask));

    float clip = clipMask(vUv, vPosition, vScreenUv, uLoading, uTime, uMultiplier1, uMultiplier2, uMinZ, uMaxZ, uDirection, cameraPosition);
    float alpha = clip * uOpacity;
    if(clip > 0.001) alpha *= dithered;

    fragColor = vec4(uColor, dithered * alpha);
}`,p=`#version 300 es
precision highp float;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v)
  {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  
  
  
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; 
  vec3 x3 = x0 - D.yyy;      

  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 0.142857142857; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  
  
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
m = m * m;
return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                            dot(p2,x2), dot(p3,x3) ) );
}
float clipMask(vec2 uv, vec3 worldPos, vec2 screenUv, float loading, float time, float m1, float m2, float minZ, float maxZ, vec2 direction, vec3 cameraPos)
{
    float plain = clamp((abs(worldPos.z - cameraPos.z) - minZ) / (maxZ - minZ), 0.0, 1.0) + dot(screenUv - vec2(0.5), direction) * 0.5;
    
    if(loading >= 1.0 && plain < 0.96) return 1.0;

    vec2 displaced = uv + snoise(vec3(uv * m1, time * 0.05));
    float noiseValue = snoise(vec3(displaced * m2, time * 0.1));

    float depth = clamp((abs(worldPos.z - cameraPos.z) - minZ) / (maxZ - minZ), 0.0, 1.0);
    depth += dot(screenUv - vec2(0.5), direction) * 0.5;

    float progress = loading + noiseValue * 0.02;

    return smoothstep(depth - 0.001, depth + 0.001, progress);
}

uniform float uLoading;
uniform float uTime;
uniform float uMinZ;
uniform float uMaxZ;
uniform float uMultiplier1;
uniform float uMultiplier2;
uniform vec2 uDirection;
uniform vec3 uColor;
uniform float uOpacity;
uniform vec3 cameraPosition;

in vec2 vUv;
in vec2 vScreenUv;
in vec3 vPosition;

out vec4 fragColor;

void main()
{
    
    float clip = clipMask(vPosition.xy * 0.2, vPosition, vScreenUv, uLoading, uTime, uMultiplier1, uMultiplier2, uMinZ, uMaxZ, uDirection, cameraPosition);
    fragColor = vec4(uColor, clip * uOpacity);
}`,m={name:`model1`,index:0,modelPath:`@static/models/model-1.glb`,scale:5.59,position:{x:2.93,y:-7.54,z:0},rotate:{x:0,y:-.641592653589793,z:0},direction:{x:.6,y:-.5},materialType:`TestMaterial`,fadePoints:{fadeStartPoint:{x:.0600000000000001,y:1.36,z:.4},fadeEndPoint:{x:.15,y:1.34,z:.63},fadeStartPoint2:{x:0,y:-2,z:0},fadeEndPoint2:{x:0,y:-3.5,z:0}},animationConfig:{multiStage:!0,showMarkers:!1,stages:{pointA:{position:{x:2.93,y:-7.54,z:0},rotation:{x:0,y:0,z:0},scale:5.59},pointB:{position:{x:-1.93,y:-7.75,z:-.4699},rotation:{x:-.0615,y:1.3084,z:.1284},scale:5.41},pointC:{position:{x:0,y:-7.75,z:-4.11},rotation:{x:.3984,y:2.5884,z:-.0615},scale:7.57},pointD:{position:{x:-.4699,y:-12.12,z:-6.29},rotation:{x:.3984,y:3.72681,z:.0284},scale:12.16}},segments:{AB:{trigger:0,endTrigger:0,start:`top top+=1%`,end:`top top-=390%`},BC:{trigger:0,endTrigger:0,start:`top top-=500%`,end:`top top-=920%`},CD:{trigger:0,endTrigger:0,start:`top top-=1000%`,end:`bottom -60%`}},visibilityTrigger:{trigger:1,endTrigger:1,start:`top 70%`,end:`bottom top`}},mobileAnimationConfig:{multiStage:!0,showMarkers:!1,stages:{pointA:{position:{x:2.51,y:-6.75,z:-2.51},rotation:{x:0,y:0,z:0},scale:5.8},pointB:{position:{x:-.739999999999998,y:-6.35,z:-4.29},rotation:{x:-.0615,y:1.3084,z:.1284},scale:5.24},pointC:{position:{x:-1.93,y:-8.1,z:-7.84},rotation:{x:.3984,y:2.5884,z:-.0615},scale:9.38},pointD:{position:{x:-.4699,y:-12.24,z:-6.29},rotation:{x:.3984,y:3.72681,z:.0284},scale:11.64}},segments:{AB:{trigger:0,endTrigger:0,start:`top top+=1%`,end:`top top-=250%`},BC:{trigger:0,endTrigger:0,start:`top top-=310%`,end:`top top-=540%`},CD:{trigger:0,endTrigger:0,start:`top top-=600%`,end:`bottom -60%`}},visibilityTrigger:{trigger:1,endTrigger:0,start:`top 70%`,end:`bottom -40%`}}};s.registerPlugin(c);var h=[.8671875,.8671875,.8671875],g=[.871,.871,.871],_=[[0,.325],[.417,.767],[.833,.967]],v=e=>new r(e.x,e.y,e.z),y=s.parseEase(`expo.inOut`),b=(e,[t,n])=>Math.min(1,Math.max(0,(e-t)/(n-t))),x=class{constructor(n,r){this.instance=n,this.app=r,this.sizes=this.app.sizes,this.destroyed=!1,this.mobile=this.sizes.width<=768,this.canvas=this.instance.querySelector(`canvas`),this.sticky=this.instance.querySelector(`.mn-models_sticky`),this.titles=[...this.instance.querySelectorAll(`.mn-models_title`)];let a=this.mobile&&m.mobileAnimationConfig?m.mobileAnimationConfig:m.animationConfig;this.stages=[`pointA`,`pointB`,`pointC`,`pointD`].map(e=>a.stages[e]),this.progress=0,this.mouse=new o,this.swing={x:0,y:0},this.visible=!1,this.loaded=!1,this.dirty=!0,this.last={progress:-1,x:0,y:0},this.renderer=new e({canvas:this.canvas,alpha:!1,antialias:!0,dpr:Math.min(this.sizes.pixelRatio,this.mobile?1.5:2)}),this.gl=this.renderer.gl,this.gl.clearColor(g[0],g[1],g[2],1),this.gl.depthFunc(this.gl.LEQUAL),this.scene=new i,this.group=new i,this.group.rotation.order=`XYZ`,this.group.setParent(this.scene),this.camera=new t(this.gl,{fov:65,near:.1,far:1e3}),this.camera.position.z=5,this.shared={uLoading:{value:0},uTime:{value:0},uMinZ:{value:-2},uMaxZ:{value:16},uMultiplier1:{value:2.8},uMultiplier2:{value:.82},uDirection:{value:new o(m.direction.x,m.direction.y)},uOpacity:{value:1}},this.resize(),this.setTitles(),this.scroll=c.create({trigger:this.instance,start:`top top`,end:`bottom bottom`,onUpdate:e=>this.progress=e.progress}),this.app.on(`resize.mantisModels`,()=>this.resize()),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,e.isIntersecting&&!this.loading&&this.load()},{rootMargin:`120% 0px`}),this.observer.observe(this.instance),this.mobile||(this.onMove=e=>this.mouse.set(e.clientX/window.innerWidth*2-1,e.clientY/window.innerHeight*2-1),window.addEventListener(`mousemove`,this.onMove)),this.app.on(`tick.mantisModels`,()=>this.update()),this.app.on(`destroy.mantisModels`,()=>this.destroy())}async load(){this.loading=!0;let e=await a.load(this.gl,l);if(this.destroyed)return;let t=[];e.scene.forEach(e=>{e.setParent(this.group),e.traverse(e=>{e.geometry&&t.push(e)})}),t.sort((e,t)=>t.geometry.attributes.position.count-e.geometry.attributes.position.count);let[r,i]=t,o=m.fadePoints;r.program=new n(this.gl,{vertex:d,fragment:p,transparent:!0,cullFace:null,uniforms:{...this.shared,uColor:{value:[0,0,0]}}}),i.program=new n(this.gl,{vertex:u,fragment:f,transparent:!0,cullFace:null,uniforms:{...this.shared,uColor:{value:h},uDitherSize:{value:.2},uFadeStart:{value:v(o.fadeStartPoint)},uFadeEnd:{value:v(o.fadeEndPoint)},uFadeStart2:{value:v(o.fadeStartPoint2)},uFadeEnd2:{value:v(o.fadeEndPoint2)},uSecondFade:{value:0}}});for(let e of t)e.program.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA,this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA),e.frustumCulled=!1;i.renderOrder=10,this.meshes=t,this.loaded=!0,this.reveal=s.to(this.shared.uLoading,{value:1,duration:2.2,ease:`power2.inOut`,onUpdate:()=>this.dirty=!0})}setTitles(){s.set(this.titles,{autoAlpha:0,y:40}),s.set(this.titles[0],{autoAlpha:1,y:0}),this.titleTl=s.timeline({defaults:{ease:`none`}}).to({},{duration:1},0).to(this.titles[0],{autoAlpha:0,y:-40,duration:.06},.02).to(this.titles[1],{autoAlpha:1,y:0,duration:.04},.09).to(this.titles[1],{autoAlpha:0,y:-40,duration:.05},.49).to(this.titles[2],{autoAlpha:1,y:0,duration:.04},.56),this.titleScroll=c.create({trigger:this.instance,start:`top top`,end:`bottom bottom`,scrub:!0,animation:this.titleTl})}pose(e){let[t,n,r,i]=this.stages,a=this.mobile?0:Math.max(-.2,this.camera.aspect-1.8),o={...n,position:{...n.position,x:n.position.x-a*6},rotation:{...n.rotation,y:n.rotation.y+a*1.2}},s=[[t,o],[o,r],[r,i]],c={position:v(t.position),rotation:v(t.rotation),scale:t.scale};return s.forEach(([t,n],r)=>{let i=y(b(e,_[r]));i<=0||(c.position.set(t.position.x+(n.position.x-t.position.x)*i,t.position.y+(n.position.y-t.position.y)*i,t.position.z+(n.position.z-t.position.z)*i),c.rotation.set(t.rotation.x+(n.rotation.x-t.rotation.x)*i,t.rotation.y+(n.rotation.y-t.rotation.y)*i,t.rotation.z+(n.rotation.z-t.rotation.z)*i),c.scale=t.scale+(n.scale-t.scale)*i)}),c}update(){if(this.destroyed||!this.loaded||!this.visible)return;let e=this.mouse.y*.08,t=this.mouse.x*.14;if(Math.abs(e-this.swing.x)+Math.abs(t-this.swing.y)>3e-4&&(this.swing.x+=(e-this.swing.x)*.06,this.swing.y+=(t-this.swing.y)*.06,this.dirty=!0),this.progress!==this.last.progress&&(this.last.progress=this.progress,this.dirty=!0),this.reveal?.isActive()&&(this.shared.uTime.value=(this.app.time?.elapsed??0)*.001),!this.dirty)return;this.dirty=!1;let{position:n,rotation:r,scale:i}=this.pose(this.progress);this.group.position.copy(n),this.group.scale.set(i,i,i),this.group.rotation.set(m.rotate.x+r.x+this.swing.x,m.rotate.y+r.y+this.swing.y,m.rotate.z+r.z),this.renderer.render({scene:this.scene,camera:this.camera})}resize(){if(this.destroyed)return;let e=this.sticky.getBoundingClientRect();this.renderer.setSize(e.width,e.height),this.camera.perspective({aspect:e.width/e.height}),this.dirty=!0}destroy(){this.destroyed=!0,this.scroll.kill(),this.titleScroll.kill(),this.titleTl.kill(),this.observer.disconnect(),this.onMove&&window.removeEventListener(`mousemove`,this.onMove),this.app.off(`tick.mantisModels`),this.app.off(`resize.mantisModels`),this.app.off(`destroy.mantisModels`),this.meshes?.forEach(e=>{e.geometry.remove(),e.program.remove()}),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{x as default};