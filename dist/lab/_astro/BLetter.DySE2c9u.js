import{t as e}from"./gsap.DLtO1XXh.js";import{t}from"./ScrollTrigger.DcXRsn5E.js";import{t as n}from"./MorphSVGPlugin.C4sMHCqu.js";import{t as r}from"./CustomEase.ChOwvScG.js";import{t as i}from"./Plane.CSARY0Md.js";import{f as a,t as o}from"./Texture.XDTYAOG1.js";import{t as s}from"./Vec2.BaQWhCpd.js";import{t as c}from"./Vec4.Bcp8ecVo.js";import{n as l,r as u}from"./GLUtils.BYX1BpfY.js";import{n as d}from"./field.D-9b75LE.js";import{t as f}from"./vertex.DPYEvTyc.js";var p=4,m=[`-21vw`,`21vw`],h=class{constructor(e){this.root=e,this.slides=[...e.querySelectorAll(`.bf_bleed-slide`)],this.crumbs=[...e.querySelectorAll(`.bf_bleed-crumb`)],this.counter=e.querySelector(`.bf_bleed-active`),this.clients=e.querySelector(`.bf_bleed-clients-track`),this.explore=e.querySelector(`.bf_bleed-explore`),this.view={from:0,to:0,edge:1,fromShift:0,toShift:0},this.index=0,this.enabled=!1,this.visible=!1,this.changing=!1,this.destroyed=!1,this.slides.forEach(e=>this.scatter(e)),this.crumbs.forEach((e,t)=>e.addEventListener(`click`,()=>this.go(t))),this.onDown=e=>{this.downX=e.clientX,this.downY=e.clientY},this.onUp=e=>{if(this.downX===void 0)return;let t=e.clientX-this.downX;Math.abs(t)>25&&Math.abs(t)>Math.abs(e.clientY-this.downY)&&this.go((this.index+(t<0?1:-1)+this.slides.length)%this.slides.length),this.downX=void 0},e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointerup`,this.onUp),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.schedule()},{threshold:.3}),this.observer.observe(e)}scatter(t){t.querySelectorAll(`.bf-letters_row`).forEach(t=>{let n=[...t.querySelectorAll(`.bf-letters_item`)],r=(t,n)=>e.set(t.querySelectorAll(`.char`),{"--x":m[n]});n.length===1?r(n[0],Math.random()<.5?0:1):(r(n[0],0),r(n[n.length-1],1))})}letters(t){let n=this.slides[this.index];t?e.set(n.querySelectorAll(`.char`),{"--x":`0vw`}):this.scatter(n)}enable(e){this.enabled=e,this.schedule()}schedule(){this.timer?.kill(),!this.destroyed&&this.enabled&&this.visible&&(this.timer=e.delayedCall(p,()=>this.go((this.index+1)%this.slides.length)))}go(t){if(t===this.index||this.changing||!this.enabled||this.destroyed)return;this.tl?.progress(1);let n=this.slides[this.index],r=this.slides[t];this.view.from=this.index,this.view.to=t,this.index=t,this.changing=!0,this.crumbs.forEach((e,n)=>e.classList.toggle(`is-active`,n===t)),this.counter.textContent=t+1,this.explore.href=r.dataset.href,e.to(this.clients,{yPercent:-t*100,duration:1,ease:`bpSlowOut`,overwrite:!0}),n.classList.remove(`is-active`),n.classList.add(`is-from`),r.classList.add(`is-to`),this.scatter(r),this.tl=e.timeline({onUpdate:()=>this.sync(),onComplete:()=>this.settle(n,r)}).set(n.querySelectorAll(`.char`),{"--x":e.utils.wrap(m)},0).fromTo(this.view,{fromShift:0},{fromShift:-.25,duration:.5,ease:`power1.out`},0).fromTo(this.view,{edge:0,toShift:.2},{edge:1,toShift:0,duration:1.2,ease:`bpSlowOut`},0).call(()=>{this.enabled&&e.set(r.querySelectorAll(`.char`),{"--x":`0vw`}),this.changing=!1},null,.45).fromTo(r.querySelectorAll(`.bf_bleed-stamp-line`),{yPercent:25,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.5,ease:`power1.out`,stagger:{each:.1,from:`end`}},.65),this.schedule()}sync(){let{edge:e,fromShift:t,toShift:n}=this.view;this.root.style.setProperty(`--edge`,e),this.root.style.setProperty(`--from-shift`,t),this.root.style.setProperty(`--to-shift`,n)}settle(e,t){e.classList.remove(`is-from`),t.classList.remove(`is-to`),t.classList.add(`is-active`),this.view.from=this.view.to,this.view.fromShift=0,this.changing=!1,this.sync()}destroy(){this.destroyed=!0,this.timer?.kill(),this.tl?.kill(),e.killTweensOf(this.clients),this.observer.disconnect(),this.root.removeEventListener(`pointerdown`,this.onDown),this.root.removeEventListener(`pointerup`,this.onUp)}},g=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform sampler2D uMask;
uniform sampler2D uText;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform vec3 uFromTint;
uniform vec3 uToTint;
uniform vec4 uBox;
uniform vec2 uItemRes;
uniform vec2 uScreen;
uniform float uEdge;
uniform float uFromShift;
uniform float uToShift;
uniform float uAlpha;
uniform float uVelocity;
uniform float uDistortion;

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

const float PI = 3.1415926535897932384626433832795;

vec2 uvDx = vec2(0.0);
vec2 uvDy = vec2(0.0);

vec2 coverScale(vec2 size)
{
    float box = uBox.z / uBox.w;
    float image = size.x / size.y;
    return box < image ? vec2(box / image, 1.0) : vec2(1.0, image / box);
}

vec3 slide(sampler2D map, vec2 size, vec2 b, float shift, vec2 chroma)
{
    vec2 scale = coverScale(size);
    vec2 uv = (b - vec2(shift, 0.0) - 0.5) * scale + 0.5;
    
    vec2 gx = uvDx * scale;
    vec2 gy = uvDy * scale;
    vec3 color = textureGrad(map, uv, gx, gy).rgb;
    float velocity = uVelocity / 85.0 / PI * uDistortion;
    if(chroma == vec2(0.0) && velocity == 0.0) return color;

    vec2 curved = vec2(uv.x, 1.0 - uv.y - sin(uv.x * PI) * velocity);
    float dist = distance(curved, vec2(0.5));
    float r = textureGrad(map, uv + chroma * scale - vec2(0.0, velocity * 0.1), gx, gy).r;
    float g = textureGrad(map, uv - vec2(0.0, velocity * 0.2), gx, gy).g;
    float bl = textureGrad(map, uv - chroma * scale - vec2(0.0, velocity * 0.3), gx, gy).b;
    return vec3(mix(r, color.r, dist), mix(g, color.g, dist), mix(bl, color.b, dist));
}

vec4 photo(vec2 local, vec2 chroma)
{
    vec2 p = vec2(local.x, 1.0 - local.y) * uItemRes;
    vec2 b = (p - uBox.xy) / uBox.zw;
    vec2 aa = max(photoAA * uItemRes / uBox.zw, vec2(1e-6));
    vec2 inside = min(b, 1.0 - b) / aa;
    float alpha = clamp(min(inside.x, inside.y) + 0.5, 0.0, 1.0) * texture(uMask, p / uItemRes).r * uAlpha;
    if(alpha <= 0.0) return vec4(0.0);

    vec2 c = vec2(chroma.x, -chroma.y) * uItemRes / uBox.zw;
    vec2 ink = texture(uText, p / uItemRes).rg;
    vec3 color = slide(uTo, uToSize, b, uToShift, c);
    color = mix(color, abs(color - uToTint), ink.g);

    float into = clamp((b.x - (1.0 - uEdge)) / aa.x + 0.5, 0.0, 1.0);
    if(into < 1.0)
    {
        vec3 from = slide(uFrom, uFromSize, b, uFromShift, c);
        from = mix(from, abs(from - uFromTint), ink.r);
        color = mix(from, color, into);
    }

    return vec4(color, alpha);
}

float bend(float x)
{
    return sin(x * PI) * 300.0 * (uItemRes.x / uScreen.x) * (uVelocity / 85.0) * uDistortion;
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    vec2 toLocal = uScreen / uItemRes;

    vec2 uv = vUv - cursorPush(screenUv, toLocal);
    uv.y += (bend(vUv.x) - bend(uv.x)) / uItemRes.y;
    photoAA = fwidth(uv);
    vec2 toBox = uItemRes / uBox.zw;
    uvDx = vec2(dFdx(vUv.x), -dFdx(vUv.y)) * toBox;
    uvDy = vec2(dFdy(vUv.x), -dFdy(vUv.y)) * toBox;

    vec4 color = smearedPhoto(uv, screenUv, toLocal);
    if(color.a <= 0.0) discard;
    fragColor = color;
}`,_=[[f,g]],v={width:637,height:856},y=class{constructor(t){this.letter=t,this.app=t.app,this.gl=this.app.gl,this.ctx=this.gl.ctx,this.photos=this.gl.world.photos,this.sizes=this.app.sizes,this.boxEl=t.mask,this.slides=t.slider.slides,this.box={x:0,y:0,w:1,h:1},this.alpha=0,this.velocity={value:0},this.bend=0,this.lastTop=null,this.inkKey=``,this.maskDirty=!0,this.destroyed=!1,this.inks=this.slides.map(e=>[...e.querySelectorAll(`.char, .bf_bleed-stamp p`)]),this.images=this.slides.map(e=>{let t=new Image;return t.src=e.querySelector(`.bf_bleed-bg`).getAttribute(`src`),t}),this.tints=this.slides.map(e=>{let[t,n,r]=getComputedStyle(e.querySelector(`.bf_bleed-ink`)).color.match(/[\d.]+/g).map(Number);return new a(t/255,n/255,r/255)}),this.setScene(),this.resize(),this.photos.add(this.boxEl,this.uniforms),this.lenis=this.app.scroll.lenis,this.quick=e.quickTo(this.velocity,`value`,{duration:.2}),this.onScroll=e=>{this.quick(e.velocity*d.scrollBend),this.place()},this.lenis.on(`scroll`,this.onScroll),this.app.on(`tick.bulletproofStage`,()=>this.update())}setScene(){let e=this.ctx,t=(t,n)=>new o(e,{image:t,generateMipmaps:!1,minFilter:e.LINEAR,magFilter:e.LINEAR,flipY:!1,...n});this.maskCanvas=document.createElement(`canvas`),this.maskCtx=this.maskCanvas.getContext(`2d`),this.textCanvas=document.createElement(`canvas`),this.textCtx=this.textCanvas.getContext(`2d`),this.mask=t(this.maskCanvas,{format:e.RED,internalFormat:e.R8}),this.text=t(this.textCanvas),this.still=new o(e,{image:new Uint8Array(4),width:1,height:1,generateMipmaps:!1,flipY:!1}),this.slots=[0,1].map(()=>({index:-1,ready:!1,size:new s(1,1),texture:new o(e,{generateMipmaps:!0,minFilter:e.LINEAR_MIPMAP_LINEAR,flipY:!1})})),this.uniforms={uFrom:{value:this.slots[0].texture},uTo:{value:this.slots[0].texture},uMask:{value:this.mask},uText:{value:this.text},uFromSize:{value:this.slots[0].size},uToSize:{value:this.slots[0].size},uFromTint:{value:this.tints[0]},uToTint:{value:this.tints[0]},uBox:{value:new c},uItemRes:{value:new s(1,1)},uScreen:{value:new s(this.sizes.width,this.sizes.height)},uEdge:{value:1},uFromShift:{value:0},uToShift:{value:0},uAlpha:{value:0},uVelocity:{value:0},uDistortion:{value:1},uField:{value:this.still},uFlow:{value:this.still},uPush:{value:0},uShift:{value:0},uHover:{value:0}},this.program=u(e,{vertex:f,fragment:g,transparent:!0,uniforms:this.uniforms}),this.mesh=l(e,{geometry:new i(e,{widthSegments:100,heightSegments:100}),program:this.program,parent:this.gl.scene})}slot(e,t){let n=this.slots.find(t=>t.index===e);return n||(n=this.slots.find(e=>e.index!==t),this.load(n,e),n)}load(e,t){e.index=t,e.ready=!1;let n=this.images[t],r=()=>{!this.destroyed&&e.index===t&&n.naturalWidth&&(e.texture.image=n,e.texture.needsUpdate=!0,e.texture.update(),e.size.set(n.naturalWidth,n.naturalHeight),e.ready=!0)};n.decode().then(r,r)}frame(e,t){Object.assign(this.box,e),this.alpha=t,this.maskDirty=!0}lettering(e){let t=`${e.from}:${e.to}`;for(let n of e.from===e.to?[e.to]:[e.from,e.to])for(let e of this.inks[n]){let n=e.getBoundingClientRect();t+=`|${n.left.toFixed(1)},${n.top.toFixed(1)},${getComputedStyle(e).opacity},${getComputedStyle(e.parentElement).opacity}`}return t!==this.inkKey&&(this.inkKey=t,!0)}place(){let e=this.boxEl.getBoundingClientRect(),{width:t,height:n}=this.sizes;return this.mesh.position.set(e.left+e.width/2-t/2,-e.top-e.height/2+n/2,0),this.mesh.scale.set(e.width,e.height,1),this.uniforms.uItemRes.value.set(e.width,e.height),this.uniforms.uScreen.value.set(t,n),e}drawMask(){let{width:e,height:t}=this.maskCanvas,{x:n,y:r,w:i,h:a}=this.box,o=this.maskCtx;o.setTransform(1,0,0,1,0,0),o.fillStyle=`#000`,o.fillRect(0,0,e,t),o.fillStyle=`#fff`,o.setTransform(i/v.width,0,0,a/v.height,n,r),o.fill(new Path2D(this.letter.path.getAttribute(`d`))),this.mask.needsUpdate=!0,this.maskDirty=!1}drawText(e,t){let n=this.textCtx,r=this.textScale;n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=`source-over`,n.globalAlpha=1,n.fillStyle=`#000`,n.fillRect(0,0,this.textCanvas.width,this.textCanvas.height),n.globalCompositeOperation=`lighter`,n.setTransform(r,0,0,r,-t.left*r,-t.top*r),e.from!==e.to&&this.ink(this.slides[e.from],`#f00`),this.ink(this.slides[e.to],`#0f0`),this.text.needsUpdate=!0}ink(e,t){let n=this.textCtx;n.fillStyle=t,e.querySelectorAll(`.bf-letters_item`).forEach(e=>{let t=e.getBoundingClientRect();n.save(),n.beginPath(),n.rect(t.left,t.top,t.width,t.height),n.clip(),e.querySelectorAll(`.char`).forEach(e=>this.write(e)),n.restore()}),e.querySelectorAll(`.bf_bleed-stamp p`).forEach(e=>{let t=Number(getComputedStyle(e).opacity)*Number(getComputedStyle(e.parentElement).opacity);t<=0||(n.globalAlpha=t,this.write(e),n.globalAlpha=1)})}write(e){let t=this.textCtx,n=getComputedStyle(e),r=e.getBoundingClientRect();t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,t.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing;let i=t.measureText(e.textContent);t.fillText(e.textContent,r.left,r.top+r.height/2+(i.fontBoundingBoxAscent-i.fontBoundingBoxDescent)/2)}update(){if(this.destroyed)return;let e=this.place(),t=this.lastTop!==null&&Math.abs(e.top-this.lastTop)>.5;if(this.lastTop=e.top,e.bottom<0||e.top>this.sizes.height)return;let n=this.uniforms,r=this.letter.slider.view,i=r.from===r.to,a=this.slot(r.to,r.from),o=i?a:this.slot(r.from,r.to),s=this.slots.find(e=>e!==a),c=(r.to+1)%this.images.length;i&&s.index!==c&&this.load(s,c),this.maskDirty&&this.drawMask(),this.lettering(r)&&this.drawText(r,e),n.uTo.value=a.texture,n.uToSize.value=a.size,n.uToTint.value=this.tints[r.to],n.uFrom.value=o.texture,n.uFromSize.value=o.size,n.uFromTint.value=this.tints[r.from],n.uEdge.value=i?1:a.ready?r.edge:0,n.uFromShift.value=r.fromShift,n.uToShift.value=r.toShift,n.uAlpha.value=a.ready||o.ready?this.alpha:0,n.uBox.value.set(this.box.x,this.box.y,this.box.w,this.box.h);let l=t&&this.letter.open?this.velocity.value:0;this.bend+=(l-this.bend)*.15,Math.abs(this.bend)<.01&&(this.bend=0),n.uVelocity.value=this.bend}resize(){if(this.destroyed)return;let e=this.boxEl.getBoundingClientRect();this.textScale=Math.min(this.sizes.pixelRatio,1.5),this.maskCanvas.width=Math.round(e.width),this.maskCanvas.height=Math.round(e.height),this.textCanvas.width=Math.round(e.width*this.textScale),this.textCanvas.height=Math.round(e.height*this.textScale),this.maskDirty=!0,this.inkKey=``,this.place()}destroy(){this.destroyed=!0,this.app.off(`tick.bulletproofStage`),this.lenis?.off(`scroll`,this.onScroll);let t=this.photos.list.findIndex(e=>e.uniforms===this.uniforms);t>-1&&this.photos.list.splice(t,1),e.killTweensOf(this.uniforms.uHover),this.mesh.setParent(null),this.mesh.geometry.remove(),this.program.remove(),[this.mask,this.text,this.still,...this.slots.map(e=>e.texture)].forEach(e=>this.ctx.deleteTexture(e.texture))}};e.registerPlugin(t,n,r),r.create(`bpReveal`,`0.53, 0.02, 0, 0.99`),r.create(`bpSlowOut`,`0.19, 1, 0.22, 1`);var b=`M569.861 226.809L443.183 315.79C518.673 330.577 575.785 382.126 603.537 430.556C645.08 503.046 643.188 575.629 623.547 634.502V634.496L449.186 757.832L448.402 758.391L448.396 758.383L311.413 855.403C306.406 856.261 287.331 857.967 267.119 845.543C215.713 813.939 154.928 776.463 49.941 711.661C24.4629 695.934 3.0283 707.777 3.0283 707.777L0 703.558L89.7138 639.984C96.6836 634.207 117.354 612.272 117.354 569.719V254.976C117.354 197.775 73.1868 207.445 73.1868 207.445L70.1585 203.186L218.268 98.1758C218.779 97.8468 219.288 97.5515 219.795 97.2881L355.671 1.344C414.76 -4.61475 477.253 8.00591 528.474 64.2106C567.992 107.57 584.12 174.505 569.861 226.809Z`,x=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.path=this.instance.closest(`main`).querySelector(`#b-mask path`),this.sticky=this.instance.querySelector(`.b-letter_sticky`),this.wrap=this.instance.querySelector(`.b-letter_wrap`),this.mask=this.instance.querySelector(`.b-letter_mask`),this.container=this.instance.querySelector(`.b-letter_container`),this.inner=this.instance.querySelector(`.b-inner`),this.innerPath=this.inner.querySelector(`path`),this.outerPath=this.instance.querySelector(`.b-outer path`),this.nav=this.instance.querySelector(`.bf_bleed-nav`),this.stamps=[...this.instance.querySelectorAll(`.bf_bleed-stamp p`)],this.box={x:0,y:0,w:1,h:1},this.fade={value:0},this.revealed=!1,this.destroyed=!1,this.slider=new h(this.instance.querySelector(`.bf_bleed`)),this.setStage(),this.init(),this.app.on(`resize.bulletproofBLetter`,()=>this.resize()),this.app.on(`destroy.bulletproofBLetter`,()=>this.destroy())}glReady(){let e=this.app.gl;return this.masked&&!!e?.loaded&&!!e.world?.photos}setStage(){this.masked=this.sizes.width>=480;let e=this.glReady();this.instance.classList.toggle(`is-gl`,e),e&&!this.stage?this.stage=new y(this):!e&&this.stage&&(this.stage.destroy(),this.stage=null),this.app.off(`tick.bulletproofWait`),this.masked&&!this.stage&&this.sizes.width>1024&&this.app.on(`tick.bulletproofWait`,()=>{this.glReady()&&this.resize()})}fullScreen(){let e=this.sizes.width,t=this.sizes.height*1.4;return`M0,0 L${e*.25},0 L${e*.75},0 L${e},0 L${e},${t*.25} L${e},${t*.75} L${e},${t} L${e*.75},${t} L${e*.25},${t} L0,${t} L0,${t*.75} L0,${t*.25} Z`}measure(){let e=parseFloat(getComputedStyle(this.sticky).paddingTop)||0,t=this.sticky.clientWidth,n=this.sticky.clientHeight-e*2,r=this.sizes.width*.35,i=this.sizes.width*.47;this.full={x:0,y:0,w:t,h:n},this.start={x:(t-r)/2,y:(n-i)/2,w:r,h:i}}init(){if(this.path.setAttribute(`d`,b),!this.masked)return this.initMobile();this.measure(),Object.assign(this.box,this.start),this.fade.value=0,e.set(this.nav,{autoAlpha:0,yPercent:50}),e.set(this.stamps,{autoAlpha:0,yPercent:75}),e.set(this.outerPath,{strokeDashoffset:2750,opacity:1}),e.set(this.innerPath,{strokeDashoffset:-1950}),e.set(this.inner,{"--scale":1}),this.apply(),this.trigger=t.create({trigger:this.instance,start:`top top`,end:`max`,onEnter:()=>this.play(!0)}),this.back=t.create({trigger:this.instance,start:`top 15%`,end:`max`,onLeaveBack:()=>this.play(!1)}),this.intro=e.timeline({defaults:{duration:1,ease:`linear`}}).fromTo(this.wrap,{yPercent:-30},{yPercent:0}),this.scrollIntro=t.create({trigger:this.instance,start:`top 90%`,end:`top 40%`,scrub:!0,animation:this.intro,onEnter:()=>this.draw(!0),onLeaveBack:()=>this.draw(!1)})}initMobile(){this.trigger=t.create({trigger:this.instance,start:`top 60%`,end:`max`,onEnter:()=>{this.slider.letters(!0),this.slider.enable(!0)},onLeaveBack:()=>{this.slider.enable(!1),this.slider.letters(!1)}})}get open(){return this.revealed&&!this.tl?.isActive()}play(e){e===this.revealed||this.destroyed||(this.revealed=e,this.tl?.kill(),this.tl=e?this.reveal():this.conceal())}reveal(){return e.timeline({defaults:{duration:1.4,ease:`bpReveal`},onUpdate:()=>this.apply(),onComplete:()=>this.slider.enable(!0)}).to(this.outerPath,{opacity:0,duration:.1},0).to(this.fade,{value:1,duration:.3},0).to(this.path,{morphSVG:{shape:this.fullScreen(),shapeIndex:18,type:`rotational`},duration:.9},.05).to(this.inner,{"--scale":0,duration:.45},0).to(this.box,{...this.full,duration:.9},0).call(()=>this.slider.letters(!0),null,.7).to(this.nav,{autoAlpha:1,yPercent:0,duration:1},.75).to(this.stamps,{autoAlpha:1,yPercent:0,duration:1,stagger:.01},.75)}conceal(){return this.slider.enable(!1),this.slider.letters(!1),e.timeline({defaults:{duration:1.4,ease:`bpReveal`},onUpdate:()=>this.apply()}).to(this.stamps,{autoAlpha:0,yPercent:75,duration:1,stagger:.01},0).to(this.nav,{autoAlpha:0,yPercent:50,duration:1},0).to(this.path,{morphSVG:{shape:b,origin:`10% 30%`,type:`rotational`},duration:.85},.4).to(this.box,{...this.start,duration:.9},.45).to(this.inner,{"--scale":1,duration:.9},.45).to(this.fade,{value:0,duration:.25},1.05).to(this.outerPath,{opacity:1,duration:.1},1.2)}apply(){if(this.stage)return this.stage.frame(this.box,this.fade.value);e.set(this.mask,{width:this.box.w,height:this.box.h}),e.set(this.container,{opacity:this.fade.value})}draw(t){e.to(this.outerPath,{strokeDashoffset:t?0:2750,duration:1,ease:`power2.inOut`,overwrite:`auto`}),e.to(this.innerPath,{strokeDashoffset:t?0:-1950,duration:1,delay:.25,ease:`power2.inOut`,overwrite:`auto`})}kill(){this.tl?.kill(),this.trigger?.kill(),this.back?.kill(),this.scrollIntro?.kill(),this.intro?.kill()}resize(){this.destroyed||(this.kill(),this.revealed=!1,this.slider.enable(!1),this.slider.letters(!1),e.set([this.outerPath,this.innerPath,this.inner,this.wrap,this.nav,this.mask,this.container,...this.stamps],{clearProps:`all`}),this.setStage(),this.stage?.resize(),this.init())}destroy(){this.destroyed=!0,this.kill(),this.slider.destroy(),this.stage?.destroy(),this.app.off(`tick.bulletproofWait`),this.app.off(`resize.bulletproofBLetter`),this.app.off(`destroy.bulletproofBLetter`)}};export{x as default,_ as shaders};