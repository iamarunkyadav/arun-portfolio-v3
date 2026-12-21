const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["/lab/_astro/runwayBg.BYRn5bJo.js","/lab/_astro/Plane.CSARY0Md.js","/lab/_astro/Geometry.CHd4cJJR.js","/lab/_astro/Texture.XDTYAOG1.js","/lab/_astro/Color.xVu7ktDx.js","/lab/_astro/Vec2.BaQWhCpd.js","/lab/_astro/GLUtils.BYX1BpfY.js","/lab/_astro/sky.CYe4S-p3.js","/lab/_astro/Camera.DZvZAjW2.js","/lab/_astro/skyOutput.C9XIGny1.js"])))=>i.map(i=>d[i]);
import{t as e}from"./RenderTarget.DGcWpgFV.js";import{t}from"./Plane.CSARY0Md.js";import{t as n}from"./Vec2.BaQWhCpd.js";import{t as r}from"./Vec4.Bcp8ecVo.js";import{t as i}from"./gsap.DLtO1XXh.js";import{t as a}from"./vertex.DPYEvTyc.js";import{a as o,c as s,i as c,n as l,o as u,r as d,t as f}from"./GLUtils.BYX1BpfY.js";import{n as p}from"./field.D-9b75LE.js";import{t as m}from"./Resources.BbMojuZL.js";import{t as h}from"./Photos.Bu2cHfTo.js";import{f as g,n as _}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";var v=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform float uAlpha;
uniform float uVelocity;
uniform float uDistortion;
uniform vec2 uImageAspect;
uniform vec2 uItemRes;
uniform vec2 uScreen;
uniform vec4 uClip;
uniform float uSplit;
uniform vec2 uFocus;

in vec2 vUv;
in vec4 vClip;

uniform sampler2D uField;
uniform float uPush;
uniform float uShift;

vec2 photoShift = vec2(0.0);

vec2 cursorPush(vec2 screenUv, vec2 toLocal)
{
    vec2 push = texture(uField, screenUv).rg * uPush * toLocal;
    photoShift = push * uShift;
    return push;
}

vec4 pushedTexture(sampler2D map, vec2 uv)
{
    vec2 push = cursorPush(uv, vec2(1.0));
    vec4 color = texture(map, uv - push);
    if(photoShift == vec2(0.0)) return color;
    return vec4(texture(map, uv - push + photoShift).r, color.g, texture(map, uv - push - photoShift).b, color.a);
}

uniform sampler2D uFlow;
uniform float uHover;

const int SMEAR_TAPS = 8;
const float SMEAR_PUSH = 0.0002;
const float SMEAR_LENGTH = 0.0008;
const float SMEAR_CHROMA = 0.00005;

vec2 photoAA = vec2(1.0);

vec4 photo(vec2 local, vec2 chroma);

float photoFrame(vec2 local)
{
    vec2 edge = min(local, 1.0 - local) / max(photoAA, vec2(1e-6));
    return clamp(min(edge.x, edge.y) + 0.5, 0.0, 1.0);
}

float edgeArea(vec2 uv)
{
    float t = 0.12;
    float areaX = smoothstep(0.0, t, uv.x) * smoothstep(1.0, 1.0 - t, uv.x);
    float areaY = smoothstep(0.0, t, uv.y) * smoothstep(1.0, 1.0 - t, uv.y);
    return areaX * areaY;
}

#ifdef PHOTO_SPLIT
vec4 sampleImage(vec2 local);

vec4 photo(vec2 local, vec2 chroma)
{
    vec4 c = sampleImage(local);
    if(chroma == vec2(0.0)) return c;

    vec4 r = sampleImage(local + chroma);
    vec4 b = sampleImage(local - chroma);
    return vec4(mix(c.r, r.r, r.a), c.g, mix(c.b, b.b, b.a), c.a);
}
#endif

vec4 smearedPhoto(vec2 local, vec2 screenUv, vec2 toLocal)
{
    if(uHover < 0.001) return photo(local, photoShift);

    vec2 vel = texture(uFlow, screenUv).rg;
    float h = uHover * edgeArea(screenUv);
    vec2 warped = local - vel * SMEAR_PUSH * h * toLocal;
    vec2 stride = -vel * SMEAR_LENGTH * h * toLocal;
    vec2 chroma = vel * SMEAR_CHROMA * uHover * toLocal * (1.0 + uShift) + photoShift;

    vec4 acc = vec4(0.0);
    for(int i = 0; i < SMEAR_TAPS; i++)
    {
        vec4 s = photo(warped + stride * (float(i) / float(SMEAR_TAPS - 1)), chroma);
        acc += vec4(s.rgb * s.a, s.a);
    }

    return vec4(acc.rgb / max(acc.a, 0.0001), acc.a / float(SMEAR_TAPS));
}

float PI = 3.1415926535897932384626433832795;

vec2 getUv(vec2 uv, vec2 uImageAspect, vec2 uItemRes)
{
    float quadAspectRatio = uItemRes.x / uItemRes.y;
    float textureAspectRatio = uImageAspect.x / uImageAspect.y;
    vec2 scale = quadAspectRatio < textureAspectRatio ? vec2(quadAspectRatio / textureAspectRatio, 1.0) : vec2(1.0, textureAspectRatio / quadAspectRatio);

    return uv * scale + (1.0 - scale) * uFocus;
}

vec2 curveUv(vec2 uv, float offset)
{
    uv.y = uv.y + sin(uv.x * PI) * -offset;
    return uv;
}

float bend(float x)
{
    return sin(x * PI) * 300.0 * (uItemRes.x / uScreen.x) * (uVelocity / 85.0) * uDistortion;
}

vec4 photo(vec2 uv, vec2 chroma)
{
    float frame = photoFrame(uv);
    if(frame <= 0.0) return vec4(0.0);

    float velocity = uVelocity / 85.0 / PI;
    vec2 correctUv = getUv(uv, uImageAspect, uItemRes);
    float dist = distance(curveUv(correctUv, velocity), vec2(0.5));
    vec4 textureOutput = texture(uTexture, correctUv);

    float redTexture = texture(uTexture, getUv(uv + chroma, uImageAspect, uItemRes) + vec2(0.0, velocity * 0.1 * uDistortion)).r;
    float greenTexture = texture(uTexture, correctUv + vec2(0.0, velocity * 0.2 * uDistortion)).g;
    float blueTexture = texture(uTexture, getUv(uv - chroma, uImageAspect, uItemRes) + vec2(0.0, velocity * 0.3 * uDistortion)).b;

    vec3 color = vec3(mix(redTexture, textureOutput.r, dist), mix(greenTexture, textureOutput.g, dist), mix(blueTexture, textureOutput.b, dist));
    return vec4(color, textureOutput.a * frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    if(any(lessThan(screenUv, uClip.xy)) || any(greaterThan(screenUv, uClip.zw))) discard;
    vec2 toLocal = uScreen / uItemRes;

    
    vec2 uv = vUv - cursorPush(screenUv, toLocal);
    uv.y += (bend(vUv.x) - bend(uv.x)) / uItemRes.y;
    photoAA = fwidth(uv);

    vec4 color = smearedPhoto(uv, screenUv, toLocal);
    if(color.a <= 0.0) discard;
    if(screenUv.y > uSplit) color.rgb = 1.0 - color.rgb;
    fragColor = vec4(color.rgb, uAlpha * color.a);
}`,y=[[a,v]],b=class{constructor(e,t,n,r,i){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.items=i,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.z=0,this.init()}init(){this.settings(),this.setMaterial(),this.addImgs(),this.velocity={value:0},this.quick=i.quickTo(this.velocity,`value`,{duration:.2,onUpdate:()=>{this.imgsStore.length>0&&this.imgsStore.forEach(e=>{e.material.uniforms.uVelocity.value=this.velocity.value})}}),this.setPosition()}settings(){this.setts={}}setMaterial(){this.program=d(this.ctx,{vertex:a,fragment:v,transparent:!0,uniforms:{uTexture:{value:0},uField:{value:0},uFlow:{value:0},uPush:{value:0},uShift:{value:0},uHover:{value:0},uItemRes:{value:new n},uImageAspect:{value:new n},uAlpha:{value:1},uDistortion:{value:1},uVelocity:{value:0},uScreen:{value:new n(this.sizes.width,this.sizes.height)},uClip:{value:new r(0,0,1,1)},uSplit:{value:2},uFocus:{value:new n(.5,.5)}}})}addImgs(){this.imgsStore=this.items.map((e,r)=>{this.z++;let i=e.parentElement,a,o,s;e.tagName===`VIDEO`?(s=c(this.ctx,e),a=e.getAttribute(`data-width`),o=e.getAttribute(`data-height`),i.style.setProperty(`--aspect`,`${a} / ${o}`)):(a=i.getAttribute(`data-width`),o=i.getAttribute(`data-height`),s=this.resources.items[e.getAttribute(`data-name`)]);let u=e.getBoundingClientRect(),d=f(this.program.uniforms);s?d.uTexture.value=s:d.uAlpha.value=0,d.uImageAspect.value=new n(Number(a),Number(o)),!a&&s?.image&&d.uImageAspect.value.set(s.image.naturalWidth||s.image.width,s.image.naturalHeight||s.image.height),d.uItemRes.value=new n(u.width,u.height),e.getAttribute(`data-distort`)==0&&(d.uDistortion.value=0);let p=new t(this.ctx,{widthSegments:100,heightSegments:100}),m=l(this.ctx,{geometry:p,program:this.program,uniforms:d,parent:s?this.scene:null});return m.scale.set(u.width,u.height,1),m.position.z=r===0?0:3+this.z*.1,{item:e,mesh:m,material:m.material,texture:s,ready:!!s}}),this.resources.on(`source.images`,(e,t)=>this.reveal(e.el,t)),this.setPosition()}reveal(e,t){let n=this.imgsStore.find(({item:t})=>t===e);n&&!n.ready&&(t.update(),this.fit(n),n.texture=t,n.material.uniforms.uTexture.value=t,n.material.uniforms.uImageAspect.value.x||n.material.uniforms.uImageAspect.value.set(t.image.naturalWidth||t.image.width,t.image.naturalHeight||t.image.height),n.mesh.setParent(this.scene),n.ready=!0,n.frame?n.material.uniforms.uAlpha.value=1:i.to(n.material.uniforms.uAlpha,{value:1,duration:.8,ease:`power2.out`}))}frame(e,{clip:t,split:n=null,follow:r=!1}){let i=this.imgsStore.find(t=>t.item===e);if(!i)return;let[a,o]=getComputedStyle(e).objectPosition.split(` `).map(e=>e.endsWith(`%`)?parseFloat(e)/100:.5);i.material.uniforms.uFocus.value.set(a,1-o),i.frame={clip:t,split:n,follow:r},this.setFrames()}setFrames(){let{width:e,height:t}=this.sizes,n=this.gl.camera.fovNum;this.imgsStore.forEach(({mesh:r,item:i,material:a,frame:o})=>{if(!o)return;let s=i.getBoundingClientRect(),c=a.uniforms,l=(n-r.position.z)/n;r.position.x=(s.left+s.width/2-e/2)*l,r.position.y=(-s.top-s.height/2+t/2)*l,r.scale.set(s.width*l,s.height*l,1),o.follow&&c.uItemRes.value.set(s.width,s.height);let u=o.clip.getBoundingClientRect();c.uClip.value.set(u.left/e,1-u.bottom/t,u.right/e,1-u.top/t),c.uSplit.value=o.split?1-o.split.getBoundingClientRect().top/t:2})}setPosition(e){this.quick&&e&&this.quick(e.velocity*p.scrollBend),this.imgsStore.forEach(({mesh:e,item:t,frame:n})=>{if(n)return;let r=t.getBoundingClientRect();e.position.x=r.left+r.width/2-this.sizes.width/2,e.position.y=-r.top-r.height/2+this.sizes.height/2})}fit({mesh:e,item:t,material:r}){let i=t.getBoundingClientRect();r.uniforms.uItemRes.value=new n(i.width,i.height),r.uniforms.uScreen.value=new n(this.sizes.width,this.sizes.height),e.scale.set(i.width,i.height,1)}resize(){this.imgsStore.forEach(e=>this.fit(e)),this.setPosition()}update(){}destroy(){this.resources.off(`source.images`),this.imgsStore.forEach(({mesh:e,material:t,texture:n})=>{i.killTweensOf(t.uniforms.uAlpha),e.setParent(null),e.geometry.remove(),n&&u(n)}),this.program.remove()}},x=`#version 300 es
precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

void main()
{
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}`,S=`#version 300 es
precision highp float;

out vec4 fragColor;

void main()
{
    fragColor = vec4(0.0);
}`,C=[[x,S]],w=class{constructor(e,t,n){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.init()}init(){this.settings(),this.setMaterial(),this.setMesh()}settings(){this.setts={}}setMaterial(){this.program=d(this.ctx,{vertex:x,fragment:S,transparent:!0,depthTest:!1,depthWrite:!1}),this.program.setBlendFunc(this.ctx.ONE,this.ctx.DST_ALPHA,this.ctx.ONE,this.ctx.ONE)}setMesh(){this.geometry=new t(this.ctx),this.mesh=l(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene,frustumCulled:!1}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.mesh.renderOrder=1}resize(){this.mesh.scale.set(this.sizes.width,this.sizes.height,1)}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}},T=`#version 300 es
precision highp float;

in vec3 position;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,E=`#version 300 es
precision highp float;

uniform vec3 uColor;

out vec4 fragColor;

void main()
{
    fragColor = vec4(uColor, 1.0);
}`,D=[[T,E]],O=class{constructor(e,n,r,i){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.banner=r,this.scene=this.gl.scene,this.sizes=this.app.sizes;let a=(getComputedStyle(r).backgroundColor.match(/\d+(\.\d+)?/g)||[235,234,228]).slice(0,3).map(e=>e/255);this.program=d(this.ctx,{vertex:T,fragment:E,transparent:!0,uniforms:{uColor:{value:a}}}),this.geometry=new t(this.ctx),this.mesh=l(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.mesh.position.z=i,this.setPosition()}setPosition(){let{width:e,height:t}=this.sizes,n=this.banner.getBoundingClientRect(),r=(this.gl.camera.fovNum-this.mesh.position.z)/this.gl.camera.fovNum;this.mesh.scale.set(n.width*r,n.height*r,1),this.mesh.position.x=(n.left+n.width/2-e/2)*r,this.mesh.position.y=(-n.top-n.height/2+t/2)*r}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}},k=`data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`,A=e=>{let t=0,n=e.map((e,n)=>{let r=e.getAttribute(`data-src`);if(e.tagName==`VIDEO`){let n=`video${t++}`;return e.setAttribute(`data-name`,n),{url:r,name:n,type:`video`,el:e}}let i=`image${n}`;e.setAttribute(`data-name`,i),e.getAttribute(`src`)||(e.src=k);let a=e.parentElement,o=a.getAttribute(`data-width`),s=a.getAttribute(`data-height`);return o&&!a.classList.contains(`case-hero_image`)&&(a.style.aspectRatio=`${o} / ${s}`),{url:r,name:i,type:`textureLoader`,el:e}});return n.forEach((e,t)=>{if(e.type===`video`)return;let{top:n,bottom:r}=e.el.getBoundingClientRect();e.eager=t===0||r>0&&n<window.innerHeight}),n},j=`/lab/_astro/cloud.7X8VmfOr.png`,M=()=>Promise.all([g(()=>import(`./runwayBg.BYRn5bJo.js`),__vite__mapDeps([0,1,2,3,4,5,6])),g(()=>import(`./sky.CYe4S-p3.js`),__vite__mapDeps([7,1,2,3,8,4,6])),g(()=>import(`./skyOutput.C9XIGny1.js`),__vite__mapDeps([9,1,2,3,5,6]))]),N=(e,t,n)=>{e.sizes.width<=1024||(s(t.ctx,[...y,...C,...D]),n.querySelector(`.case-hero`)?.getAttribute(`case-name`)===`runway`&&(new Image().src=j,M().then(e=>s(t.ctx,e.flatMap(e=>e.shaders)))))},P=class extends _{constructor(e,t,n){super(),this.app=e,this.gl=t,this.main=n,this.sizes=this.app.sizes,this.ctx=this.gl.ctx,this.renderer=this.gl.renderer.instance,this.camera=this.gl.camera.instance,this.scene=this.gl.scene,this.gl.getPaint=!1,this.loadFooterOnce=!1,this.initWidth=this.sizes.width,this.initWidth>1024?this.load():setTimeout(()=>this.trigger(`loaded`)),this.initWidth<=1024&&this.loadImages()}load(){if(this.hero=this.main.querySelector(`.case-hero`),this.section=this.main.querySelector(`.case_container`),this.caseName=this.hero.getAttribute(`case-name`),this.images=[this.hero.querySelector(`img`),...this.section.querySelectorAll(`img:not([data-static])`)],this.videos=[...this.section.querySelectorAll(`video`)],this.footer=this.main.querySelector(`.case-footer`),this.footerCover=this.footer.querySelector(`.case-footer_cover img`),this.footerThumb=this.footer.querySelector(`.case-footer_banner .case_transition-img`),this.items=[...this.images,...this.videos,this.footerCover,this.footerThumb],this.sources=A(this.items),this.sources.forEach(e=>{(e.el===this.footerCover||e.el===this.footerThumb)&&Object.assign(e,{eager:!1,prefetch:!0})}),this.caseName==`runway`){let e={url:j,type:`textureLoader`,name:`cloud`,eager:!0};this.sources.push(e),this.runwayModules=M()}this.resources?.destroy(),this.resources=new m(this.sources,this.ctx,{lazy:!0}),this.resources.on(`ready`,()=>this.init())}async init(){if(!this.targetSky&&this.caseName==`runway`&&(this.targetSky=new e(this.ctx,{width:this.sizes.width*this.sizes.pixelRatio,height:this.sizes.height*this.sizes.pixelRatio})),this.hero.querySelector(`img`).classList.add(`loaded`),this.caseName==`runway`){let[e,t,n]=await this.runwayModules;this.runwayBg=new e.default(this.app,this.main,this.gl),this.sky=new t.default(this.app,this.main,this.gl,this.resources),this.skyOutput=new n.default(this.app,this.main,this.gl)}this.photos=new h(this.app,this.gl),this.imgs=new b(this.app,this.main,this.gl,this.resources,this.items),this.output=new w(this.app,this.main,this.gl),this.imgs.imgsStore.forEach(({item:e,material:t})=>this.photos.add(e,t.uniforms)),this.setFooter(),this.loadFooterImgs(),this.trigger(`loaded`),this.loaded=!0,this.gl.loaded=!0}setFooter(){let e=this.footer.querySelector(`.case-footer_banner`);this.imgs.frame(this.footerCover,{clip:this.footerCover.parentElement,follow:!0}),this.imgs.frame(this.footerThumb,{clip:this.footer.querySelector(`.case-footer_body`),split:e}),this.footerStores=[this.footerCover,this.footerThumb].map(e=>this.imgs.imgsStore.find(t=>t.item===e)),this.caseBody=this.footer.previousElementSibling,this.footerLive=!1;let[t,n]=this.footerStores;n.material.uniforms.uDistortion.value=0,this.banner=new O(this.app,this.gl,e,(t.mesh.position.z+n.mesh.position.z)/2)}clipBody(e){let t=this.caseBody.getBoundingClientRect().bottom-e,n=t>0?`inset(0 0 ${t}px 0)`:``;this.caseBody.style.clipPath!==n&&(this.caseBody.style.clipPath=n)}setScroll(e){this.imgs&&this.imgs.setPosition(e),this.caseName==`runway`&&(this.skyOutput&&this.skyOutput.setPosition(),this.runwayBg&&this.runwayBg.setPosition())}update(){if(this.loaded){let e=this.gl.fluidTexture;this.photos.update(!0)&&(this.gl.renderer.dirty=!0),!this.footerLive&&this.footerStores.every(e=>e.ready)&&(this.footerLive=!0,this.footer.classList.add(`is-gl`));let t=this.footer.getBoundingClientRect().top,n=t<this.sizes.height*1.5;if(n&&(this.imgs.setFrames(),this.banner.setPosition()),this.clipBody(t),this.output.mesh.visible=!0,this.imgs.imgsStore.forEach(({mesh:e})=>e.visible=!0),this.footerStores.forEach(({mesh:e})=>e.visible=n),this.banner.mesh.visible=n,this.caseName==`runway`){this.runwayBg.mesh.visible=!0,this.runwayBg.material.uniforms.uDisplacement.value=e;let t=this.skyOutput.visibleRect(this.runwayBg.mesh,this.gl.fluid.active);this.skyOutput.mesh.visible=!!t,t&&(this.sky.render(this.targetSky,t),this.skyOutput.material.uniforms.uTexture.value=this.targetSky.texture,this.skyOutput.material.uniforms.uDisplacement.value=e),this.sky.update()}}}alwaysResize(){}resize(){this.imgs&&this.imgs.resize(),this.imgs?.setFrames(),this.banner?.setPosition(),this.output&&this.output.resize(),this.caseName==`runway`&&(this.skyOutput.resize(),this.runwayBg.resize()),this.targetSky?.setSize(this.sizes.width*this.sizes.pixelRatio,this.sizes.height*this.sizes.pixelRatio)}resizeToMobile(){this.imgsLoaded?this.streamVideos():this.loadImages()}resizeFromMobile(){}onMouseMove(e,t){this.photos?.move(e),this.caseName==`runway`&&this.loaded&&this.sky.onMouseMove(e,t)}resetPointer(e){this.photos?.reset(e)}destroy(){this.resources?.destroy(),this.videoResources?.destroy(),this.loaded&&(this.imgs.destroy(),this.output.destroy(),this.photos.destroy(),this.banner.destroy(),this.footer.classList.remove(`is-gl`),this.caseBody.style.clipPath=``,this.caseName==`runway`&&(this.skyOutput.destroy(),this.sky.destroy(),this.runwayBg.destroy()),this.targetSky&&o(this.targetSky),this.targetSky=null)}loadFooterImgs(){this.loadFooterOnce||=(this.footer=this.main.querySelector(`.case-footer`),this.footerImgs=[...this.footer.querySelectorAll(`img`)],this.footerImgs.map(e=>{let t=e.getAttribute(`data-src`);t&&e.getAttribute(`src`)!==t&&(e.src=t),e.removeAttribute(`data-src`)}),!0)}loadImages(){this.imgsLoaded=!0,this.gl.loaded=!0;let e=new Set(this.main.querySelectorAll(`.case_container img`));this.mobImgs=this.main.querySelectorAll(`img`),this.mobImgs.forEach(t=>{let n=t.getAttribute(`data-src`);n&&(e.has(t)&&(t.loading=`lazy`),t.decoding=`async`,t.src=n)}),this.streamVideos()}streamVideos(){this.videoResources?.destroy(),this.videoResources=new m(A([...this.main.querySelectorAll(`video[data-src]`)]),this.ctx,{lazy:!0})}};export{P as default,N as prepare};