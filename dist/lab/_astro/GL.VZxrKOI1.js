const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["/lab/_astro/World.BsXYt7dS.js","/lab/_astro/Plane.CSARY0Md.js","/lab/_astro/Geometry.CHd4cJJR.js","/lab/_astro/Texture.XDTYAOG1.js","/lab/_astro/Vec2.BaQWhCpd.js","/lab/_astro/gsap.DLtO1XXh.js","/lab/_astro/GLUtils.BYX1BpfY.js","/lab/_astro/Color.xVu7ktDx.js","/lab/_astro/Vec4.Bcp8ecVo.js","/lab/_astro/field.D-9b75LE.js","/lab/_astro/Triangle.Cal7tHcB.js","/lab/_astro/RenderTarget.DGcWpgFV.js","/lab/_astro/devPanes.BhMDxwv4.js","/lab/_astro/Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js","/lab/_astro/rolldown-runtime.BLXQ4ufn.js","/lab/_astro/Photos.Bu2cHfTo.js","/lab/_astro/cube.DVB6MSfN.js","/lab/_astro/Camera.DZvZAjW2.js","/lab/_astro/Resources.BbMojuZL.js","/lab/_astro/CoverSrc.BEr2Q6S1.js","/lab/_astro/sources.0F7k7uD9.js","/lab/_astro/World.B5QiofOR.js","/lab/_astro/tempus.CccGzU8n.js","/lab/_astro/Draggable.ChYcX38q.js","/lab/_astro/matrix.DJPzlfyp.js","/lab/_astro/ScrollTrigger.DcXRsn5E.js","/lab/_astro/World.B5VWD2jH.js","/lab/_astro/vertex.DPYEvTyc.js","/lab/_astro/World.BEF6cyCw.js","/lab/_astro/World.BCoLhzJo.js","/lab/_astro/World.FLUEfil2.js","/lab/_astro/presets.D6rZJWMj.js","/lab/_astro/World.Caz_iXNQ.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime.BLXQ4ufn.js";import{r as t}from"./Texture.XDTYAOG1.js";import{t as n}from"./Vec2.BaQWhCpd.js";import{t as r}from"./Camera.DZvZAjW2.js";import{t as i}from"./Renderer.X5dkpSHb.js";import{f as a,n as o}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";import{t as s}from"./Triangle.Cal7tHcB.js";import{t as c}from"./RenderTarget.DGcWpgFV.js";import{t as l}from"./Color.xVu7ktDx.js";import{n as u,r as d}from"./GLUtils.BYX1BpfY.js";import{t as f}from"./Plane.CSARY0Md.js";var p=class{constructor(e,t){this.app=e,this.gl=t,this.sizes=this.app.sizes,this.setInstance()}setInstance(){this.fovNum=600,this.fov=Math.atan(this.sizes.height/2/this.fovNum)*2*(180/Math.PI),this.instance=new r(this.gl.ctx,{fov:this.fov,aspect:this.sizes.width/this.sizes.height,near:1,far:2500}),this.instance.position.z=this.fovNum}resize(){this.fov=Math.atan(this.sizes.height/2/this.fovNum)*2*(180/Math.PI),this.instance.perspective({fov:this.fov,aspect:this.sizes.width/this.sizes.height})}update(){}},m=(e,t,n,r=[])=>{let i=0,a=!1,o=t=>{e[i]!==t&&(e[i]=t,a=!0),i++},s=e=>{if(typeof e!=`object`||!e)return o(e);if(e.texture!==void 0)return(e.needsUpdate||e.image!==e.store?.image)&&(a=!0),o(e.id);if(e.length!==void 0)for(let t=0;t<e.length;t++)s(e[t]);else o(e)};return t.updateMatrixWorld(),n.updateMatrixWorld(),n.updateFrustum(),r.forEach(o),s(n.projectionMatrix),s(n.worldMatrix),t.traverse(e=>{if(!e.visible)return!0;if(e.program&&e.frustumCulled&&!n.frustumIntersectsMesh(e))return o(-e.id);if(o(e.id),s(e.worldMatrix),!e.program)return;o(e.program.id),o(e.geometry.id),o(e.geometry.instancedCount);for(let t in e.geometry.attributes)e.geometry.attributes[t].needsUpdate&&(a=!0);let t=e.material?.uniforms??e.program.uniforms;for(let e in t)s(t[e].value)}),e.length!==i&&(e.length=i,a=!0),a},h=class{constructor(e,t){this.app=e,this.gl=t,this.canvas=this.gl.canvas,this.sizes=this.app.sizes,this.signature=[],this.dirty=!0,this.setInstance(),document.addEventListener(`visibilitychange`,()=>this.dirty=!0)}setInstance(){this.instance=new i({canvas:this.canvas,alpha:!0,antialias:!1,premultipliedAlpha:!0,dpr:this.sizes.pixelRatio,width:this.sizes.width,height:this.sizes.height}),this.instance.gl.depthFunc(this.instance.gl.LEQUAL),this.instance.sortTransparent=(e,t)=>e.renderOrder===t.renderOrder?e.zDepth===t.zDepth?e.id-t.id:t.zDepth-e.zDepth:e.renderOrder-t.renderOrder;let e=this.instance.render.bind(this.instance);this.instance.render=t=>(t.target&&(this.dirty=!0),e(t))}resize(){this.instance.dpr=this.sizes.pixelRatio,this.instance.setSize(this.sizes.width,this.sizes.height),this.dirty=!0}changed(){let{width:e,height:t,dpr:n}=this.instance,r=m(this.signature,this.gl.scene,this.gl.camera.instance,[e,t,n])||this.dirty;return this.dirty=!1,r}update(){this.rendered=this.changed(),this.rendered&&this.instance.render({scene:this.gl.scene,camera:this.gl.camera.instance})}},g=`#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;

out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;

uniform vec2 texelSize;

void main()
{
    vUv = uv;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);

    gl_Position = vec4(position, 0.0, 1.0);
}`,_=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in vec2 vUv;

uniform sampler2D uTexture;
uniform float value;

void main ()
{
    fragColor = value * texture(uTexture, vUv);
}`,v=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in vec2 vUv;

uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;

void main ()
{
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = pow(2.0, -dot(p, p) / radius) * color;
    vec3 base = texture(uTarget, vUv).xyz;
    fragColor = vec4(base + splat, 1.0);
}`,y=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in vec2 vUv;

uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;

void main ()
{
    vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
    fragColor = dissipation * texture(uSource, coord);
    fragColor.a = 1.0;
}`,b=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in highp vec2 vUv;
in highp vec2 vL;
in highp vec2 vR;
in highp vec2 vT;
in highp vec2 vB;

uniform sampler2D uVelocity;

void main ()
{
    float L = texture(uVelocity, vL).x;
    float R = texture(uVelocity, vR).x;
    float T = texture(uVelocity, vT).y;
    float B = texture(uVelocity, vB).y;
    vec2 C = texture(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    float div = 0.6 * (R - L + T - B);
    fragColor = vec4(div, 0.0, 0.0, 1.0);
}`,x=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in highp vec2 vUv;
in highp vec2 vL;
in highp vec2 vR;
in highp vec2 vT;
in highp vec2 vB;

uniform sampler2D uVelocity;

void main ()
{
    float L = texture(uVelocity, vL).y;
    float R = texture(uVelocity, vR).y;
    float T = texture(uVelocity, vT).x;
    float B = texture(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    fragColor = vec4(0.05 * vorticity, 0.0, 0.0, 1.0);
}`,S=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;

uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;

void main ()
{
    float L = texture(uCurl, vL).x;
    float R = texture(uCurl, vR).x;
    float T = texture(uCurl, vT).x;
    float B = texture(uCurl, vB).x;
    float C = texture(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;
    vec2 vel = texture(uVelocity, vUv).xy;
    fragColor = vec4(vel + force * dt, 0.0, 1.0);
}`,C=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in highp vec2 vUv;
in highp vec2 vL;
in highp vec2 vR;
in highp vec2 vT;
in highp vec2 vB;

uniform sampler2D uPressure;
uniform sampler2D uDivergence;

void main ()
{
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    float C = texture(uPressure, vUv).x;
    float divergence = texture(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    fragColor = vec4(pressure, 0.0, 0.0, 1.0);
}`,w=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in highp vec2 vUv;
in highp vec2 vL;
in highp vec2 vR;
in highp vec2 vT;
in highp vec2 vB;

uniform sampler2D uPressure;
uniform sampler2D uVelocity;

void main ()
{
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    vec2 velocity = texture(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    fragColor = vec4(velocity, 0.0, 1.0);
}`,T=class{constructor(e,t){this.app=e,this.gl=t,this.ctx=this.gl.ctx,this.renderer=this.gl.renderer.instance,this.sizes=this.app.sizes,this.mouse=new n,this.lastMouse=new n(-1),this.splats=[],this.framesSinceInput=0,this.active=!0,this.simRes=128,this.dyeRes=512,this.iterations=3,this.densityDissipation=.95,this.velocityDissipation=.95,this.pressureDissipation=.8,this.curlStrength=36,this.radius=this.sizes.width/1e4,this.splatForce=2e3,this.outputColor=new l(1,1,1),this.decayFrames=Math.ceil(Math.log(.005)/Math.log(Math.max(this.densityDissipation,this.velocityDissipation))),this.init()}init(){this.createFramebuffers(),this.createSimulationMeshes()}createFramebuffers(){let e=this.ctx,t=this.renderer.isWebgl2?e.HALF_FLOAT:this.renderer.getExtension(`OES_texture_half_float`)?.HALF_FLOAT_OES;this.type=t||e.UNSIGNED_BYTE,this.internalFormat=this.renderer.isWebgl2?e.RGBA16F:e.RGBA,this.texelSize=new n(1/this.simRes,1/this.simRes),this.dyeTexelSize=new n(1/this.dyeRes,1/this.dyeRes),this.density=this.createDoubleFBO(this.dyeRes,e.LINEAR),this.velocity=this.createDoubleFBO(this.simRes,e.LINEAR),this.pressure=this.createDoubleFBO(this.simRes,e.NEAREST),this.curl=this.createFBO(this.simRes,e.NEAREST),this.divergence=this.createFBO(this.simRes,e.NEAREST)}createFBO(e,t){return new c(this.ctx,{width:e,height:e,type:this.type,format:this.ctx.RGBA,internalFormat:this.internalFormat,minFilter:t,magFilter:t,depth:!1})}createDoubleFBO(e,t){return{read:this.createFBO(e,t),write:this.createFBO(e,t),swap(){let e=this.read;this.read=this.write,this.write=e}}}createSimulationMeshes(){this.geometry=new s(this.ctx),this.clearMesh=this.createShaderMesh(_,{texelSize:{value:this.texelSize},uTexture:{value:0},value:{value:this.pressureDissipation}}),this.splatMesh=this.createShaderMesh(v,{texelSize:{value:this.texelSize},uTarget:{value:0},aspectRatio:{value:this.sizes.width/this.sizes.height},color:{value:new l},point:{value:new n},radius:{value:this.radius/100}}),this.advectionMesh=this.createShaderMesh(y,{texelSize:{value:this.texelSize},dyeTexelSize:{value:this.dyeTexelSize},uVelocity:{value:0},uSource:{value:0},dt:{value:.016},dissipation:{value:1}}),this.divergenceMesh=this.createShaderMesh(b,{texelSize:{value:this.texelSize},uVelocity:{value:0}}),this.curlMesh=this.createShaderMesh(x,{texelSize:{value:this.texelSize},uVelocity:{value:0}}),this.vorticityMesh=this.createShaderMesh(S,{texelSize:{value:this.texelSize},uVelocity:{value:0},uCurl:{value:0},curl:{value:this.curlStrength},dt:{value:.016}}),this.pressureMesh=this.createShaderMesh(C,{texelSize:{value:this.texelSize},uPressure:{value:0},uDivergence:{value:0}}),this.gradientSubtractMesh=this.createShaderMesh(w,{texelSize:{value:this.texelSize},uPressure:{value:0},uVelocity:{value:0}})}createShaderMesh(e,t){let n=d(this.ctx,{vertex:g,fragment:e,uniforms:t,depthTest:!1,depthWrite:!1});return u(this.ctx,{geometry:this.geometry,program:n,frustumCulled:!1})}renderPass(e,t){this.renderer.render({scene:e,target:t,sort:!1,update:!1})}splat({x:e,y:t,dx:n,dy:r}){let i=this.splatMesh.material.uniforms;i.uTarget.value=this.velocity.read.texture,i.aspectRatio.value=this.sizes.width/this.sizes.height,i.point.value.set(e,t),i.color.value.set(n,r,1),i.radius.value=this.radius/100,this.renderPass(this.splatMesh,this.velocity.write),this.velocity.swap(),i.uTarget.value=this.density.read.texture,this.velocityDye?i.color.value.set(n,r,1):i.color.value.set(this.outputColor),this.renderPass(this.splatMesh,this.density.write),this.density.swap()}simulateFluid(){for(let e=this.splats.length-1;e>=0;e--)this.splat(this.splats.splice(e,1)[0]);this.curlMesh.material.uniforms.uVelocity.value=this.velocity.read.texture,this.renderPass(this.curlMesh,this.curl),this.vorticityMesh.material.uniforms.uVelocity.value=this.velocity.read.texture,this.vorticityMesh.material.uniforms.uCurl.value=this.curl.texture,this.renderPass(this.vorticityMesh,this.velocity.write),this.velocity.swap(),this.divergenceMesh.material.uniforms.uVelocity.value=this.velocity.read.texture,this.renderPass(this.divergenceMesh,this.divergence),this.clearMesh.material.uniforms.uTexture.value=this.pressure.read.texture,this.clearMesh.material.uniforms.value.value=this.pressureDissipation,this.renderPass(this.clearMesh,this.pressure.write),this.pressure.swap(),this.pressureMesh.material.uniforms.uDivergence.value=this.divergence.texture;for(let e=0;e<this.iterations;e++)this.pressureMesh.material.uniforms.uPressure.value=this.pressure.read.texture,this.renderPass(this.pressureMesh,this.pressure.write),this.pressure.swap();this.gradientSubtractMesh.material.uniforms.uPressure.value=this.pressure.read.texture,this.gradientSubtractMesh.material.uniforms.uVelocity.value=this.velocity.read.texture,this.renderPass(this.gradientSubtractMesh,this.velocity.write),this.velocity.swap();let e=this.advectionMesh.material.uniforms;e.dyeTexelSize.value.copy(this.texelSize),e.uVelocity.value=this.velocity.read.texture,e.uSource.value=this.velocity.read.texture,e.dissipation.value=this.velocityDissipation,this.renderPass(this.advectionMesh,this.velocity.write),this.velocity.swap(),e.dyeTexelSize.value.copy(this.dyeTexelSize),e.uVelocity.value=this.velocity.read.texture,e.uSource.value=this.density.read.texture,e.dissipation.value=this.densityDissipation,this.renderPass(this.advectionMesh,this.density.write),this.density.swap(),this.gl.fluidTexture=this.density.read.texture,this.gl.fluidVelocity=this.velocity.read.texture}resize(){this.texelSize.set(1/this.simRes,1/this.simRes),this.dyeTexelSize.set(1/this.dyeRes,1/this.dyeRes)}update(){this.active=this.splats.length>0||this.framesSinceInput<this.decayFrames,this.active?(this.cleared=!1,this.framesSinceInput++,this.simulateFluid()):this.cleared||this.clearFields()}clearFields(){this.cleared=!0,[this.velocity,this.density].forEach(e=>{this.clearMesh.material.uniforms.uTexture.value=e.read.texture,this.clearMesh.material.uniforms.value.value=0,this.renderPass(this.clearMesh,e.write),e.swap()}),this.gl.fluidTexture=this.density.read.texture,this.gl.fluidVelocity=this.velocity.read.texture}getMouse(e,t){let n=e.clientX/this.sizes.width,r=1-e.clientY/this.sizes.height;if(this.lastMouse.x<0){this.lastMouse.set(n,r);return}let i=(n-this.lastMouse.x)*this.splatForce,a=(r-this.lastMouse.y)*this.splatForce;this.lastMouse.set(n,r),(Math.abs(i)>0||Math.abs(a)>0)&&(this.splats.push({x:n,y:r,dx:i,dy:a}),this.framesSinceInput=0)}},E=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`,D=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uTexture;
uniform vec3 uBlack;

in vec2 vUv;

void main()
{
    
    vec3 fluid = texture(uTexture, vUv).rgb;
    vec4 color = vec4(vec3(0.322, 0.322, 0.357), clamp(fluid.r * 0.32, 0.0, 0.42));

    
    
    

    
    
    fragColor = color;

    
    

    
    

    
    
    
}`,O=class{constructor(e,t){this.app=e,this.gl=t,this.ctx=this.gl.ctx,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.init()}init(){this.setProgram(),this.setMesh()}setProgram(){this.program=d(this.ctx,{vertex:E,fragment:D,transparent:!0,uniforms:{uTexture:{value:0},uBlack:{value:new l(242/255,243/255,238/255)}}})}setMesh(){this.geometry=new f(this.ctx),this.mesh=u(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width+4,this.sizes.height+4,1),this.mesh.position.z=-1}resize(){this.mesh.scale.set(this.sizes.width+4,this.sizes.height+4,1)}update(){this.material.uniforms.uTexture.value=this.gl.fluidTexture;let e=this.gl.fluid.active;e!==this.active&&(this.mesh.visible=e),this.active=e}destroy(){}},k=e({default:()=>j}),A={home:()=>a(()=>import(`./World.BsXYt7dS.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])),projects:()=>a(()=>import(`./World.B5QiofOR.js`),__vite__mapDeps([21,11,3,19,5,22,23,24,13,14,1,2,4,25,6,18,9,10,12,15])),"case-inner":()=>a(()=>import(`./World.B5VWD2jH.js`),__vite__mapDeps([26,11,3,1,2,4,8,5,27,6,9,10,12,13,14,18,15])),contact:()=>a(()=>import(`./World.BEF6cyCw.js`),__vite__mapDeps([28,11,3,1,2,4,6,9,10,12,13,14,18,15,5,20,19])),404:()=>a(()=>import(`./World.BCoLhzJo.js`),__vite__mapDeps([29,11,3,13,14,18,6])),test:()=>a(()=>import(`./World.FLUEfil2.js`),__vite__mapDeps([30,1,2,3,4,8,11,10,5,6,18,13,14,20,19,31])),flip:()=>a(()=>import(`./World.Caz_iXNQ.js`),__vite__mapDeps([32,16,5,3,17,1,2,11,13,14]))},j=class extends o{constructor(e,r,i){super(),this.app=r,this.main=i,this.isPaused=!1,this.scroll=this.app.scroll.lenis,this.loaded=!1,this.getPaint=!0,this.sizes=this.app.sizes,this.canvas=e,this.scene=new t,this.renderer=new h(this.app,this),this.ctx=this.renderer.instance.gl,this.camera=new p(this.app,this),this.fluid=new T(this.app,this),this.bg=new O(this.app,this),this.loadWorld(i),this.app.debug.active&&this.loadStats(),this.initWidth=window.innerWidth,this.app.on(`tick`,()=>this.update()),this.app.on(`resize`,()=>this.resize()),this.app.on(`destroy`,()=>this.destroy()),this.mouse=new n,window.addEventListener(`mousemove`,e=>this.onMouseMove(e)),this.scroll.on(`scroll`,e=>this.setScroll(e))}get paused(){return this.isPaused}set paused(e){e!==this.isPaused&&(this.isPaused=e,this.trigger(e?`pause`:`resume`))}async loadStats(){let e=await a(()=>import(`./main.C8duqlrt.js`).then(e=>e.default),[]);this.stats=new e({trackGPU:!0}),this.stats.init(this.ctx),document.body.appendChild(this.stats.dom),this.stats.dom.style.left=`50%`,this.stats.dom.style.translate=`-50%`}onMouseMove(e){if(this.paused)return this.pointerHeld=!0;this.pointerHeld&&(this.pointerHeld=!1,this.fluid?.lastMouse.set(-1),this.world&&this.loaded&&this.world.resetPointer&&this.world.resetPointer(e)),this.mouse.x=e.clientX/window.innerWidth*2-1,this.mouse.y=e.clientY/window.innerHeight*-2+1,this.fluid?.getMouse(e,this.mouse),this.world&&this.loaded&&this.world.onMouseMove(e,this.mouse)}setScroll(e){this.world&&this.loaded&&this.world.setScroll(e)}resize(){this.initWidth>1024&&this.sizes.width>1024?(this.camera.resize(),this.renderer.resize(),this.fluid.resize(),this.bg.resize(),this.world&&this.loaded&&setTimeout(()=>this.world.resize(),10),this.initWidth=this.sizes.width):this.initWidth>1024&&this.sizes.width<=1024?(this.loaded&&=(this.destroy(),this.world.resizeToMobile(),!1),this.initWidth=this.sizes.width):this.initWidth<=1024&&this.sizes.width>1024&&(this.world.loadedOnce?this.world.init():(this.world.load(),this.world.on(`loaded.fromMobile`,()=>{this.world.off(`loaded.fromMobile`),setTimeout(()=>this.app.trigger(`resize`))})),this.world.resizeFromMobile(),this.initWidth=this.sizes.width),this.world&&this.world.alwaysResize()}update(){this.paused?this.renderer.rendered=!1:(this.stats&&this.stats.begin(),this.fluid.update(),this.bg.update(),this.camera.update(),this.world&&this.loaded&&this.world.update(),this.world&&this.world.alwaysUpdate&&this.world.alwaysUpdate(),this.renderer.update(),this.world&&this.world.afterRender&&this.world.afterRender(),this.stats&&(this.stats.end(),this.stats.update()))}destroy(){this.world&&this.world.destroy()}prepareWorld(e){A[e.getAttribute(`data-transition-page`)]?.().then(t=>t.prepare?.(this.app,this,e))}async loadWorld(e){let t=A[e.getAttribute(`data-transition-page`)];t?await t().then(t=>this.world=new t.default(this.app,this,e)):setTimeout(()=>this.trigger(`loaded`),10),this.world&&await this.world.on(`loaded`,()=>this.trigger(`loaded`))}};export{j as default,m as n,k as t};