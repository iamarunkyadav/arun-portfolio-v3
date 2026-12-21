import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,n as r,r as i,t as a}from"./Texture.XDTYAOG1.js";import{t as o}from"./Plane.CSARY0Md.js";import{t as s}from"./Triangle.Cal7tHcB.js";import{t as c}from"./RenderTarget.DGcWpgFV.js";import{t as l}from"./Vec2.BaQWhCpd.js";import{t as u}from"./gsap.DLtO1XXh.js";import{t as d}from"./ScrollTrigger.DcXRsn5E.js";import{t as f}from"./vertex.DTwhrz76.js";import p from"./Clip.B_mcgQGQ.js";var m=`#version 300 es

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uBend;
uniform float uDissolveStart;
uniform float uDissolveEnd;
uniform float uRevealStart;
uniform float uRevealEnd;

out vec2 vUv;
out float vDissolve;
out float vReveal;

void main()
{
    vUv = uv;
    vec3 pos = position;
    float xOff = uv.x - 0.5;
    float yOff = uv.y - 0.5;
    pos.z += uBend * (xOff * xOff + yOff * yOff) * 4.0;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vReveal = clamp((world.z - uRevealStart) / (uRevealEnd - uRevealStart), 0.0, 1.0);
    vDissolve = clamp((world.z - uDissolveStart) / (uDissolveEnd - uDissolveStart), 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
}`,h=`#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform vec2 uRes;
uniform vec2 uAspect;
uniform float uTime;

in vec2 vUv;
in float vDissolve;
in float vReveal;

out vec4 fragColor;

vec2 coverUv(vec2 uv, vec2 container, vec2 image)
{
    float containerAspect = container.x / container.y;
    float imageAspect = image.x / image.y;
    float wider = step(containerAspect, imageAspect);
    vec2 scale = mix(vec2(1.0, imageAspect / containerAspect), vec2(containerAspect / imageAspect, 1.0), wider);
    return (uv - 0.5) * scale + 0.5;
}

void main()
{
    vec3 color = texture(uTexture, coverUv(vUv, uRes, uAspect)).rgb;

    
    float luma = pow(dot(color, vec3(0.299, 0.587, 0.114)), 1.8);
    color = mix(color, vec3(luma) * vec3(0.933, 0.820, 0.816), vDissolve);
    float amount = 3.0 + 0.3 * sin(uTime + 5.0 * cos(uTime * 5.0));
    float vignette = (1.0 - amount * (vUv.y - 0.5) * (vUv.y - 0.5)) * (1.0 - amount * (vUv.x - 0.5) * (vUv.x - 0.5));
    color *= mix(1.0, vignette, vDissolve);

    float alpha = vReveal * (1.0 - vDissolve);
    if(alpha < 0.01) discard;
    fragColor = vec4(color * alpha, alpha);
}`,g=`#version 300 es
precision mediump float;

uniform sampler2D uTexture;
uniform float uK;
uniform float uKube;
uniform float uVelocity;
uniform float uRgbShift;

in vec2 vUv;

out vec4 fragColor;

vec2 barrel(vec2 uv, float k, float kcube)
{
    vec2 t = uv - 0.5;
    float r2 = dot(t, t);
    return (1.0 + r2 * (k + kcube * sqrt(r2))) * t + 0.5;
}

void main()
{
    vec4 color = texture(uTexture, barrel(vUv, uK, uKube));
    color.g = texture(uTexture, barrel(vUv, uK + uRgbShift * uVelocity, uKube)).g;
    fragColor = vec4(color.rgb, 1.0);
}`,_={baseViewport:{width:1920,height:1080},zSpacing:2e3,images:[{index:0,x:-1600,y:800,width:2400},{index:1,x:2560,y:-1600,width:2240},{index:2,x:-3040,y:-700,width:2320},{index:3,x:1440,y:1856,width:2270},{index:4,x:-800,y:-2080,width:2400},{index:5,x:2944,y:512,width:2210},{index:6,x:-2624,y:1920,width:2340},{index:7,x:1920,y:-1216,width:2270},{index:8,x:-2176,y:-1696,width:2400},{index:9,x:2304,y:1440,width:2240},{index:10,x:-3200,y:320,width:2370},{index:11,x:1120,y:-2240,width:2270},{index:12,x:2100,y:600,width:2350},{index:13,x:-1200,y:-1800,width:2280},{index:14,x:3100,y:-900,width:2400},{index:15,x:-2800,y:1400,width:2220},{index:16,x:600,y:2100,width:2360},{index:17,x:-1900,y:-400,width:2300},{index:18,x:2700,y:1700,width:2250},{index:19,x:-500,y:-2400,width:2380},{index:20,x:1800,y:-1900,width:2270},{index:21,x:-3100,y:-1100,width:2340},{index:22,x:400,y:1500,width:2290},{index:23,x:-2400,y:-200,width:2410},{index:24,x:3200,y:200,width:2230},{index:25,x:-1400,y:2200,width:2370},{index:26,x:2200,y:-700,width:2310},{index:27,x:-700,y:-1400,width:2260},{index:28,x:1300,y:900,width:2400},{index:29,x:-2900,y:-1600,width:2280}]};u.registerPlugin(d);var v={maxImageHeight:1600,dissolveStart:.35,dissolveEnd:.16,revealFade:.15,revealDistance:11e3,bendStrength:125,parallax:4500,mouseLerp:.05,drift:12,rotation:.2,detectionOffset:3800,zBehind:400},y={sensitivity:.024,k:.9,kube:.2,rgbShift:.04,smoothing:.3},b=1200,x=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.destroyed=!1,this.hover=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,this.canvas=this.instance.querySelector(`canvas`),this.sticky=this.instance.querySelector(`.cs-tunnel_sticky`),this.counter=this.instance.querySelector(`.cs-tunnel_active`),this.frames=JSON.parse(this.instance.dataset.frames),this.playing=this.sizes.width<=1024?2:3,this.visible=!1,this.scroll={current:-_.zSpacing*.9,target:-_.zSpacing*.9,last:-_.zSpacing*.9},this.progress=0,this.lastProgress=0,this.mouse={x:.5,y:.5},this.smooth={x:.5,y:.5},this.bend=0,this.k=0,this.kube=0,this.velocity=0,this.active=-1,this.width=0,this.height=0,this.setGL(),this.setPlanes(),this.resize(),this.trigger=d.create({trigger:this.instance,start:`top bottom`,end:`bottom top`,onUpdate:e=>this.progress=e.progress}),this.hover&&(this.onMove=e=>{this.mouse.x=e.clientX/window.innerWidth,this.mouse.y=e.clientY/window.innerHeight},window.addEventListener(`mousemove`,this.onMove,{passive:!0})),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.visible||this.planes.forEach(e=>e.clip?.pause())},{rootMargin:`10% 0px`}),this.observer.observe(this.instance),this.app.on(`tick.caseyTunnel`,()=>this.update()),this.app.on(`resize.caseyTunnel`,()=>this.resize()),this.app.on(`destroy.caseyTunnel`,()=>this.destroy())}setGL(){this.renderer=new e({canvas:this.canvas,alpha:!1,antialias:!1,dpr:Math.min(this.sizes.pixelRatio,1.5)}),this.gl=this.renderer.gl,this.gl.clearColor(.04,.04,.04,1),this.scene=new i,this.camera=new t(this.gl,{fov:45,near:10,far:4e4}),this.camera.position.z=b,this.target=new c(this.gl,{width:1,height:1,depth:!1}),this.output=new r(this.gl,{geometry:new s(this.gl),program:new n(this.gl,{vertex:f,fragment:g,uniforms:{uTexture:{value:this.target.texture},uK:{value:0},uKube:{value:0},uVelocity:{value:0},uRgbShift:{value:y.rgbShift}}})})}get scale(){return Math.min(this.width/_.baseViewport.width,this.height/_.baseViewport.height)}setPlanes(){this.depth=this.frames.length*_.zSpacing+200,this.geometry=new o(this.gl,{width:1,height:1,widthSegments:20,heightSegments:20}),this.planes=this.frames.map((e,t)=>{let i=_.images[t%_.images.length],o=new n(this.gl,{vertex:m,fragment:h,transparent:!0,depthTest:!1,depthWrite:!1,cullFace:null,uniforms:{uTexture:{value:new a(this.gl,{generateMipmaps:!1})},uRes:{value:new l(1,1)},uAspect:{value:new l(e.width,e.height)},uTime:{value:0},uBend:{value:0},uDissolveStart:{value:0},uDissolveEnd:{value:0},uRevealStart:{value:0},uRevealEnd:{value:0}}}),s=new r(this.gl,{geometry:this.geometry,program:o,frustumCulled:!1});return s.setParent(this.scene),{mesh:s,program:o,slot:i,frame:e,z:-t*_.zSpacing,extra:0,loaded:!1,clip:null}})}load(){this.loading||(this.loading=!0,this.planes.forEach(e=>{e.clip=new p(this.gl,e.frame),e.clip.whenReady(t=>{e.program.uniforms.uTexture.value=t.texture,e.program.uniforms.uAspect.value.set(...t.aspect),e.loaded=!0})}))}layout(){let e=this.scale;this.planes.forEach(t=>{let n=t.frame.width/t.frame.height,r=t.slot.width*e,i=r/n,a=v.maxImageHeight*e;i>a&&(i=a,r=i*n),r*=1.15,i*=1.15,t.mesh.scale.set(r,i,1),t.program.uniforms.uRes.value.set(r,i),t.x=t.slot.x*e,t.y=t.slot.y*e})}update(){if(this.destroyed||!this.visible)return;this.loading||this.load();let e=this.scroll;e.target+=v.drift+(this.progress-this.lastProgress)*this.depth,this.lastProgress=this.progress,e.current+=(e.target-e.current)*.06;let t=e.last-e.current;e.last=e.current,this.bend+=(t-this.bend)*.1;let n=Math.max(-1,Math.min(1,this.bend*.01))*v.bendStrength;this.smooth.x+=(this.mouse.x-this.smooth.x)*v.mouseLerp,this.smooth.y+=(this.mouse.y-this.smooth.y)*v.mouseLerp,this.camera.position.x=(this.smooth.x-.5)*v.parallax*this.scale,this.camera.position.y=-(this.smooth.y-.5)*v.parallax*this.scale;let r=(this.app.time?.elapsed??performance.now())*.001,i=this.depth*.5,a=b-i*v.dissolveStart,o=b-i*v.dissolveEnd,s=b-v.revealDistance,c=s+v.revealDistance*v.revealFade,l=-1,u=-1/0;this.planes.forEach((t,i)=>{let d=t.z+e.current+t.extra;d>b+v.zBehind?t.extra-=this.depth:d<b+v.zBehind-this.depth&&(t.extra+=this.depth),d=t.z+e.current+t.extra,t.mesh.position.set(t.x,t.y,d),t.mesh.rotation.set(-Math.max(-1,Math.min(1,(this.camera.position.y-t.y)*.001))*v.rotation,Math.max(-1,Math.min(1,(this.camera.position.x-t.x)*.001))*v.rotation*.5,0);let f=t.program.uniforms;f.uBend.value=n,f.uTime.value=r,f.uDissolveStart.value=a,f.uDissolveEnd.value=o,f.uRevealStart.value=s,f.uRevealEnd.value=c;let p=Math.max(0,Math.min(1,(d-a)/(o-a))),m=Math.max(0,Math.min(1,(d-s)/(c-s)));t.mesh.visible=t.loaded&&p<.85&&m>.15,t.mesh.visible&&d<b-v.detectionOffset&&d>u&&(u=d,l=i)});let d=this.planes.filter(e=>e.mesh.visible).sort((e,t)=>t.mesh.position.z-e.mesh.position.z);this.planes.forEach(e=>e.clip&&(d.indexOf(e)>-1&&d.indexOf(e)<this.playing?e.clip.play():e.clip.pause())),this.planes.forEach(e=>e.clip?.update()),l!==this.active&&this.counter&&(this.active=l,this.counter.textContent=String((l<0?0:l)+1).padStart(3,`0`));let f=Math.min(Math.abs(t)*y.sensitivity,1);this.k+=(-y.k*f-this.k)*y.smoothing,this.kube+=(-y.kube*f-this.kube)*y.smoothing,this.velocity+=(f-this.velocity)*y.smoothing;let p=this.output.program.uniforms;p.uK.value=this.k,p.uKube.value=this.kube,p.uVelocity.value=this.velocity,this.renderer.render({scene:this.scene,camera:this.camera,target:this.target}),this.renderer.render({scene:this.output})}resize(){if(this.destroyed)return;let e=this.sticky.getBoundingClientRect();(e.width!==this.width||e.height!==this.height)&&(this.width=e.width,this.height=e.height,this.renderer.setSize(e.width,e.height),this.camera.fov=Math.atan(e.height/2/b)*2*(180/Math.PI),this.camera.perspective({aspect:e.width/e.height}),this.target.setSize(Math.round(e.width*this.renderer.dpr),Math.round(e.height*this.renderer.dpr)),this.layout())}destroy(){this.destroyed=!0,this.trigger.kill(),this.observer.disconnect(),this.onMove&&window.removeEventListener(`mousemove`,this.onMove),this.app.off(`tick.caseyTunnel`),this.app.off(`resize.caseyTunnel`),this.app.off(`destroy.caseyTunnel`),this.planes.forEach(e=>{e.clip?.destroy(),e.program.remove()}),this.geometry.remove(),this.output.geometry.remove(),this.output.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{x as default};