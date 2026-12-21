import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,f as r,i,n as a,r as o,t as s}from"./Texture.XDTYAOG1.js";import{t as c}from"./Geometry.CHd4cJJR.js";import{t as l}from"./RenderTarget.DGcWpgFV.js";import{t as u}from"./Triangle.Cal7tHcB.js";import{t as d}from"./gsap.DLtO1XXh.js";import{t as f}from"./model-1.1osnel2-.js";var p=`#version 300 es

in vec2 position;

void main()
{
    gl_Position = vec4(position, 0.0, 1.0);
}`,m=`#version 300 es
precision highp float;

uniform sampler2D uPos;
uniform sampler2D uPrev;
uniform sampler2D uRest;
uniform sampler2D uDensity;
uniform int uN;
uniform float uDamping;
uniform float uStiffness;
uniform float uStiffEnds;
uniform float uEndPow;
uniform float uFreedom;
uniform float uLeash;
uniform float uDelta;
uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseFreq;
uniform float uNoiseSpeed;
uniform vec3 uWind;
uniform float uWindGust;
uniform vec3 uMouseOrigin;
uniform vec3 uMouseDir;
uniform vec3 uMouseVel;
uniform float uMouseRadius;
uniform float uMouseDrag;
uniform float uDragDensity;
uniform vec3 uClickPos;
uniform float uClickTime;
uniform float uImpulse;
uniform float uWaveSpeed;
uniform float uWaveWidth;

layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oPrev;

float hash(vec3 p)
{
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
}

float noise(vec3 p)
{
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y);
    float b = mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y);
    return mix(a, b, f.z) * 2.0 - 1.0;
}

void main()
{
    ivec2 id = ivec2(gl_FragCoord.xy);
    int li = id.x;
    float t = float(li) / float(uN - 1);
    vec3 rest = texelFetch(uRest, id, 0).xyz;
    vec3 pos = texelFetch(uPos, id, 0).xyz;
    vec3 prev = texelFetch(uPrev, id, 0).xyz;
    float density = texelFetch(uDensity, id, 0).r;

    vec3 vel = (pos - prev) * uDamping;

    
    float endW = pow(abs(t * 2.0 - 1.0), uEndPow);
    float k = uStiffness * (1.0 + uStiffEnds * endW);
    vec3 force = (rest - pos) * k;
    float midW = pow(sin(t * 3.14159265), uFreedom);

    float phase = fract(sin(float(id.y) * 127.1) * 43758.5453) * 6.28;
    float t1 = uTime * uNoiseSpeed + phase;
    vec3 np = pos * uNoiseFreq;
    force += vec3(noise(np + t1), noise(np + t1 + 17.3), noise(np + t1 + 31.7)) * uNoiseAmp * midW;

    float gust = sin(uTime * 1.7 + phase) * uWindGust + 1.0;
    force += uWind * gust * midW;

    vec3 q = pos - uMouseOrigin;
    vec3 closest = uMouseOrigin + uMouseDir * dot(q, uMouseDir);
    float fall = 1.0 - smoothstep(0.0, uMouseRadius, distance(pos, closest));
    float dragScale = 1.0 / (max(density - 1.0, 0.0) * uDragDensity + 1.0);
    force += uMouseVel * fall * uMouseDrag * dragScale * midW;

    float age = uTime - uClickTime;
    float r = distance(pos, uClickPos);
    float x = (r - age * uWaveSpeed) / uWaveWidth;
    float crest = exp(-x * x * 3.0) * exp(-age * 1.4) * uImpulse;
    force += (pos - uClickPos) / max(r, 1e-4) * crest * midW;

    vec3 newPos = pos + vel + force * uDelta * uDelta;
    vec3 cleanPrev = pos;
    vec3 away = newPos - rest;
    float dist = length(away);
    if(dist != dist) { newPos = rest; cleanPrev = rest; }
    else if(dist > uLeash) newPos = rest + away / dist * uLeash;

    oPos = vec4(newPos, 1.0);
    oPrev = vec4(cleanPrev, 1.0);
}`,h=`#version 300 es
precision highp float;

uniform sampler2D uPos;
uniform sampler2D uPrev;
uniform sampler2D uRest;
uniform int uN;
uniform int uParity;
uniform float uConstraint;

layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oPrev;

void main()
{
    ivec2 id = ivec2(gl_FragCoord.xy);
    int li = id.x;
    vec3 pos = texelFetch(uPos, id, 0).xyz;
    oPrev = texelFetch(uPrev, id, 0);

    if(li % 2 == uParity)
    {
        if(li > 0)
        {
            ivec2 j = ivec2(li - 1, id.y);
            float restLen = texelFetch(uRest, j, 0).w;
            vec3 d = texelFetch(uPos, j, 0).xyz - pos;
            float l = length(d);
            pos += d / max(l, 1e-6) * (l - restLen) * 0.5 * uConstraint;
        }
        if(li < uN - 1)
        {
            ivec2 j = ivec2(li + 1, id.y);
            float restLen = texelFetch(uRest, id, 0).w;
            vec3 d = texelFetch(uPos, j, 0).xyz - pos;
            float l = length(d);
            pos += d / max(l, 1e-6) * (l - restLen) * 0.5 * uConstraint;
        }
    }
    oPos = vec4(pos, 1.0);
}`,g=`#version 300 es
precision highp float;

in float aCtrl;
in vec3 aOffset;

uniform sampler2D uPos;
uniform int uN;
uniform float uReveal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out float vAlpha;

void main()
{
    int i0 = int(floor(aCtrl));
    float f = fract(aCtrl);
    int s = i0 / uN;
    int l0 = i0 - s * uN;
    vec3 p0 = texelFetch(uPos, ivec2(l0, s), 0).xyz;
    vec3 p1 = texelFetch(uPos, ivec2(min(l0 + 1, uN - 1), s), 0).xyz;
    vec3 pos = mix(p0, p1, f) + aOffset;

    
    float rand = fract(sin(float(s) * 12.9898) * 43758.5453);
    float localT = (aCtrl - float(s * uN)) / float(uN - 1);
    float head = clamp((uReveal - rand * 0.55) / 0.45, 0.0, 1.0) * 1.12;
    vAlpha = 1.0 - smoothstep(head - 0.08, head, localT);

    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
}`,_=`#version 300 es
precision highp float;

uniform vec3 uColor;
uniform float uOpacity;

in float vAlpha;

out vec4 fragColor;

void main()
{
    float a = clamp(vAlpha * uOpacity, 0.0, 1.0);
    if(a < 0.002) discard;
    fragColor = vec4(uColor * a, a);
}`,v=`#version 300 es
precision highp float;

in vec3 position;
in vec3 normal;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

out vec3 vLocal;
out float vFront;

void main()
{
    vLocal = position;
    vFront = (normalMatrix * normal).z;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}`,y=`#version 300 es
precision highp float;

uniform vec3 uFadeStart;
uniform vec3 uFadeEnd;
uniform float uFadeOn;
uniform float uDither;
uniform float uReveal;

in vec3 vLocal;
in float vFront;

out vec4 fragColor;

float hash(vec2 st)
{
    vec3 p = fract(vec3(st.x, st.y, st.x) * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
}

void main()
{
    vec3 axis = uFadeEnd - uFadeStart;
    float total = max(length(axis), 1e-4);
    float progress = clamp(dot(vLocal - uFadeStart, axis / total) / total, 0.0, 1.0);
    float fadeMask = mix(1.0, smoothstep(0.0, 1.0, progress), uFadeOn);
    float front = smoothstep(-0.1, 0.1, vFront);
    float finalMask = smoothstep(0.0, 1.0, fadeMask * front) * uReveal;

    vec2 c = (vLocal.xy + vLocal.z * 0.5) * (500.0 / max(uDither, 0.1));
    float threshold = fract(hash(floor(c)) + hash(floor(c * 0.5)) * 0.5 + hash(floor(c * 2.0)) * 0.25);
    if(threshold > finalMask) discard;
    fragColor = vec4(0.0);
}`,b={stiffness:37.86,endStiffness:41,damping:.82288,settleDamping:.5,constraint:.951,endPow:2,freedom:1,leash:2,noiseFreq:1.6,noiseSpeed:.524,cursorRadius:.1805,cursorDrag:3.28,dragDensity:10,impulse:.68,waveSpeed:.4964,waveWidth:.1241},x={max:145,noise:6.3,wind:2.135,gust:1.03,dir:new r(1,.338,0)},S={scale:7.9,anchor:.36,posX:1.6,posY:-2.3,mPosX:0,rotX:-.147,rotY:-.467,rotZ:0,opacity:1.1,fadeStart:[.06,1.36,.4],fadeEnd:[.15,1.34,.63],dither:.5},C={start:1,end:.45},w=15.857,T=10,E=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.lenis=this.app.scroll?.lenis,this.destroyed=!1,this.desktop=this.sizes.width>1024&&window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,this.canvas=this.instance.querySelector(`canvas`),this.sticky=this.instance.querySelector(`.mn-strands_sticky`),this.ready=!1,this.visible=!1,this.width=0,this.height=0,this.reveal=0,this.simTime=0,this.lastTime=0,this.idle=0,this.scrollState={vel:0},this.scrollTo=d.quickTo(this.scrollState,`vel`,{duration:.7,ease:`power3.out`}),this.lastScroll=null,this.scrollK=0,this.ndc={x:0,y:0},this.pointer=!1,this.moved=!1,this.click=!1,this.vel=new r,this.velTarget=new r,this.hit=new r,this.lastHit=null,this.rayOrigin=new r,this.rayDir=new r,this.inverse=new i,this.setGL(),this.resize(),this.load(),this.observer=new IntersectionObserver(([e])=>this.visible=e.isIntersecting,{rootMargin:`20% 0px`}),this.observer.observe(this.instance),this.desktop&&(this.onMove=e=>{let t=this.sticky.getBoundingClientRect();this.ndc.x=(e.clientX-t.left)/t.width*2-1,this.ndc.y=-((e.clientY-t.top)/t.height)*2+1,this.pointer=!0,this.moved=!0},this.onDown=e=>{this.onMove(e),this.click=!0},window.addEventListener(`pointermove`,this.onMove,{passive:!0}),window.addEventListener(`pointerdown`,this.onDown,{passive:!0})),this.app.on(`tick.mantisStrands`,()=>this.update()),this.app.on(`resize.mantisStrands`,()=>this.resize()),this.app.on(`destroy.mantisStrands`,()=>this.destroy())}setGL(){this.renderer=new e({canvas:this.canvas,alpha:!0,antialias:!0,dpr:Math.min(this.sizes.pixelRatio,2)}),this.gl=this.renderer.gl,this.gl.getExtension(`EXT_color_buffer_float`),this.camera=new t(this.gl,{fov:35,near:.01,far:100}),this.camera.position.z=w,this.scene=new o,this.group=new o,this.group.setParent(this.scene),this.pose=new o,this.pose.rotation.order=`XYZ`,this.pose.rotation.set(S.rotX,S.rotY,S.rotZ),this.pose.setParent(this.group),this.inner=new o,this.inner.setParent(this.pose)}load(){this.worker=new Worker(new URL(`/lab/_astro/worker-oQdfkK2w.js`,``+import.meta.url),{type:`module`}),this.worker.onmessage=({data:e})=>{if(this.worker.terminate(),this.worker=null,!this.destroyed){if(e.error)return console.error(`strands:`,e.error);this.build(e)}},this.worker.postMessage({url:new URL(f,location.href).href})}build(e){let t=this.gl,i=e.N,o=e.strandCount;this.N=i,this.maxDim=e.box.maxDim,this.inner.position.set(-e.box.center[0],-e.box.center[1],-e.box.center[2]);let d=new Float32Array(o*i*4),f=new Float32Array(o*i*4);for(let t=0;t<o*i;t++)d[t*4]=e.restPoints[t*3],d[t*4+1]=e.restPoints[t*3+1],d[t*4+2]=e.restPoints[t*3+2],d[t*4+3]=e.restSeg[t],f[t*4]=e.density[t];let x=e=>new s(t,{image:e,width:i,height:o,type:t.FLOAT,format:t.RGBA,internalFormat:t.RGBA32F,minFilter:t.NEAREST,magFilter:t.NEAREST,generateMipmaps:!1,flipY:!1});this.restTexture=x(d),this.densityTexture=x(f);let C=()=>new l(t,{width:i,height:o,color:2,depth:!1,type:t.FLOAT,format:t.RGBA,internalFormat:t.RGBA32F,minFilter:t.NEAREST,magFilter:t.NEAREST});this.targets=[C(),C()];let w=new u(t);this.integrate=new a(t,{geometry:w,program:new n(t,{vertex:p,fragment:m,depthTest:!1,depthWrite:!1,uniforms:{uPos:{value:this.restTexture},uPrev:{value:this.restTexture},uRest:{value:this.restTexture},uDensity:{value:this.densityTexture},uN:{value:i},uDamping:{value:b.damping},uStiffness:{value:b.stiffness},uStiffEnds:{value:b.endStiffness},uEndPow:{value:b.endPow},uFreedom:{value:b.freedom},uLeash:{value:b.leash},uDelta:{value:0},uTime:{value:0},uNoiseAmp:{value:0},uNoiseFreq:{value:b.noiseFreq},uNoiseSpeed:{value:b.noiseSpeed},uWind:{value:new r},uWindGust:{value:0},uMouseOrigin:{value:new r},uMouseDir:{value:new r(0,0,-1)},uMouseVel:{value:new r},uMouseRadius:{value:b.cursorRadius},uMouseDrag:{value:b.cursorDrag},uDragDensity:{value:b.dragDensity},uClickPos:{value:new r},uClickTime:{value:-1e6},uImpulse:{value:b.impulse},uWaveSpeed:{value:b.waveSpeed},uWaveWidth:{value:b.waveWidth}}})}),this.constrain=new a(t,{geometry:w,program:new n(t,{vertex:p,fragment:h,depthTest:!1,depthWrite:!1,uniforms:{uPos:{value:this.restTexture},uPrev:{value:this.restTexture},uRest:{value:this.restTexture},uN:{value:i},uParity:{value:-1},uConstraint:{value:b.constraint}}})}),this.read=0,this.pass(this.constrain,this.restTexture,this.restTexture),this.strands=new a(t,{geometry:new c(t,{aCtrl:{size:1,data:e.ctrlAttr},aOffset:{size:3,data:e.offsetAttr},index:{data:e.veins.index}}),program:new n(t,{vertex:g,fragment:_,transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{uPos:{value:this.targets[0].textures[0]},uN:{value:i},uReveal:{value:0},uColor:{value:new r(0,0,0)},uOpacity:{value:S.opacity}}}),frustumCulled:!1}),this.strands.program.setBlendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.strands.setParent(this.inner),this.mask=new a(t,{geometry:new c(t,{position:{size:3,data:e.mask.position},normal:{size:3,data:e.mask.normal},index:{data:e.mask.index}}),program:new n(t,{vertex:v,fragment:y,depthTest:!0,depthWrite:!0,uniforms:{uFadeStart:{value:new r(...S.fadeStart)},uFadeEnd:{value:new r(...S.fadeEnd)},uFadeOn:{value:1},uDither:{value:S.dither},uReveal:{value:0}}}),frustumCulled:!1}),this.mask.setParent(this.inner),this.lastTime=performance.now(),this.ready=!0}pass(e,t,n){let r=e.program.uniforms;r.uPos.value=t,r.uPrev.value=n;let i=this.targets[1-this.read];this.renderer.render({scene:e,target:i}),this.read=1-this.read}get state(){return this.targets[this.read].textures}simulate(e){let t=this.integrate.program.uniforms;t.uDelta.value=Math.min(e,1/30),t.uTime.value=this.simTime,this.pass(this.integrate,this.state[0],this.state[1]);for(let e=0;e<2;e++)this.constrain.program.uniforms.uParity.value=0,this.pass(this.constrain,this.state[0],this.state[1]),this.constrain.program.uniforms.uParity.value=1,this.pass(this.constrain,this.state[0],this.state[1]);this.strands.program.uniforms.uPos.value=this.state[0]}place(){let e=T/this.height,t=this.height*S.anchor*e/(3.2*this.maxDim),n=this.sizes.width>1024?S.posX:S.mPosX;this.group.position.set(n*t,S.posY*t,0),this.group.scale.set(S.scale*t,S.scale*t,S.scale*t),this.scene.updateMatrixWorld(!0)}updateScroll(){if(!this.desktop||!this.lenis)return this.scrollK=0;let e=this.lenis.scroll??0,t=this.lastScroll!==null&&Math.abs(e-this.lastScroll)>.1;this.lastScroll=e;let n=t?this.lenis.velocity??0:0;this.scrollTo(Math.min(Math.max(n,-x.max),x.max)),this.scrollK=Math.min(Math.max(this.scrollState.vel/x.max,-1),1);let r=this.integrate.program.uniforms,i=this.scrollK;r.uNoiseAmp.value=Math.abs(i)*x.noise,r.uWind.value.copy(x.dir).multiply(-i*x.wind),r.uWindGust.value=Math.abs(i)*x.gust}updatePointer(e){let t=this.integrate.program.uniforms;if(!this.pointer){this.vel.lerp(this.velTarget.set(0,0,0),.2),t.uMouseVel.value.copy(this.vel);return}this.rayDir.set(this.ndc.x,this.ndc.y,.5),this.camera.unproject(this.rayDir),this.rayDir.sub(this.camera.position).normalize(),this.rayOrigin.copy(this.camera.position);let n=(this.group.position.z-this.rayOrigin.z)/this.rayDir.z;this.hit.copy(this.rayDir).multiply(n).add(this.rayOrigin),this.inverse.inverse(this.inner.worldMatrix),this.hit.applyMatrix4(this.inverse),t.uMouseOrigin.value.copy(this.rayOrigin).applyMatrix4(this.inverse),t.uMouseDir.value.copy(this.rayDir).transformDirection(this.inverse).normalize(),this.moved&&this.lastHit&&e>0?(this.velTarget.copy(this.hit).sub(this.lastHit).multiply(1/e),this.velTarget.len()>10&&this.velTarget.normalize().multiply(10)):this.velTarget.set(0,0,0),this.vel.lerp(this.velTarget,.2),t.uMouseVel.value.copy(this.vel),this.lastHit=this.lastHit||new r,this.lastHit.copy(this.hit),this.click&&(t.uClickPos.value.copy(this.hit),t.uClickTime.value=this.simTime)}update(){if(this.destroyed||!this.ready||!this.visible)return;let e=performance.now(),t=Math.min(Math.max((e-this.lastTime)*.001,0),.05);this.lastTime=e,this.simTime+=t;let n=this.instance.getBoundingClientRect().top/this.sizes.height,r=Math.min(Math.max((C.start-n)/(C.start-C.end),0),1);this.reveal+=(r-this.reveal)*Math.min(1,t*12),this.place(),this.updateScroll(),this.updatePointer(t);let i=this.simTime-this.integrate.program.uniforms.uClickTime.value,a=Math.abs(this.scrollK)>.002||this.vel.squaredLen()>1e-5||Math.abs(r-this.reveal)>.001||i<2;if(this.idle=a?0:this.idle+t,this.moved=!1,this.click=!1,this.idle>1.5)return;let o=Math.min(Math.max((this.idle-.4)/.4,0),1);this.integrate.program.uniforms.uDamping.value=b.damping+(b.settleDamping-b.damping)*o,this.simulate(t),this.strands.program.uniforms.uReveal.value=this.reveal,this.mask.program.uniforms.uReveal.value=this.reveal,this.draw()}draw(){let e=this.gl;this.renderer.bindFramebuffer(),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),this.strands.visible=!1,this.mask.visible=!0,e.colorMask(!1,!1,!1,!1),this.renderer.render({scene:this.scene,camera:this.camera,clear:!1}),e.colorMask(!0,!0,!0,!0),this.mask.visible=!1,this.strands.visible=!0,this.renderer.render({scene:this.scene,camera:this.camera,clear:!1})}resize(){if(this.destroyed)return;let e=this.sticky.getBoundingClientRect();(e.width!==this.width||e.height!==this.height)&&(this.width=e.width,this.height=e.height,this.renderer.setSize(e.width,e.height),this.camera.perspective({aspect:e.width/e.height}),this.idle=0)}destroy(){this.destroyed=!0,this.worker?.terminate(),this.observer.disconnect(),this.onMove&&window.removeEventListener(`pointermove`,this.onMove),this.onDown&&window.removeEventListener(`pointerdown`,this.onDown),this.app.off(`tick.mantisStrands`),this.app.off(`resize.mantisStrands`),this.app.off(`destroy.mantisStrands`),this.strands?.geometry.remove(),this.strands?.program.remove(),this.mask?.geometry.remove(),this.mask?.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{E as default};