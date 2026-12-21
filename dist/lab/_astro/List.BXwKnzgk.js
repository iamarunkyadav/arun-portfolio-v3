import{t as e}from"./gsap.DLtO1XXh.js";import{t}from"./ScrollTrigger.DcXRsn5E.js";import{t as n}from"./Plane.CSARY0Md.js";import{f as r,t as i}from"./Texture.XDTYAOG1.js";import{t as a}from"./Vec2.BaQWhCpd.js";import{n as o,r as s}from"./GLUtils.BYX1BpfY.js";import{t as c}from"./vertex.DPYEvTyc.js";import{t as l}from"./Vec4.Bcp8ecVo.js";var u=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uAlpha;
uniform vec2 uItemRes;
uniform vec2 uScreen;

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

vec4 photo(vec2 local, vec2 chroma)
{
    float frame = photoFrame(local);
    if(frame <= 0.0) return vec4(0.0);

    vec2 b = vec2(local.x, 1.0 - local.y);
    vec2 split = vec2(chroma.x, -chroma.y);
    vec3 ink = vec3(texture(uMap, b + split).r, texture(uMap, b).r, texture(uMap, b - split).r);
    float alpha = max(ink.r, max(ink.g, ink.b));
    if(alpha <= 0.0) return vec4(0.0);

    return vec4(uColor * ink / alpha, alpha * frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    vec2 toLocal = uScreen / uItemRes;

    vec2 uv = vUv - cursorPush(screenUv, toLocal);
    photoAA = fwidth(uv);

    vec4 color = smearedPhoto(uv, screenUv, toLocal);
    if(color.a <= 0.0) discard;
    fragColor = vec4(color.rgb, color.a * uAlpha);
}`,d=e=>{let t=document.createElement(`canvas`);return{el:t,ctx:t.getContext(`2d`),texture:new i(e,{image:t,generateMipmaps:!1,minFilter:e.LINEAR,magFilter:e.LINEAR,flipY:!1})}},f=(e,t,n)=>{let r=getComputedStyle(t),i=[...t.childNodes].find(e=>e.nodeType===Node.TEXT_NODE),a=r.textTransform===`uppercase`?i.data.toUpperCase():i.data;e.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,e.letterSpacing=r.letterSpacing===`normal`?`0px`:r.letterSpacing;let o=e.measureText(a);e.fillText(a,n.left,n.top+n.height/2+(o.fontBoundingBoxAscent-o.fontBoundingBoxDescent)/2)},p=(e,t,n,r,i)=>{let a=t.map(e=>e.getBoundingClientRect()),o=Math.min(...a.map(e=>e.left))-r,s=Math.min(...a.map(e=>e.top))-r,c=Math.max(...a.map(e=>e.right))+r-o,l=Math.max(...a.map(e=>e.bottom))+r-s,u=e.ctx;return e.el.width=Math.ceil(c*i),e.el.height=Math.ceil(l*i),u.fillStyle=`#000`,u.fillRect(0,0,e.el.width,e.el.height),u.fillStyle=`#fff`,u.setTransform(i,0,0,i,-o*i,-s*i),t.forEach((e,t)=>f(u,e,a[t])),e.texture.needsUpdate=!0,{x:o-n.left,y:s-n.top,w:c,h:l}},m=[[c,u]],h=class{constructor(e){this.list=e,this.app=e.app,this.gl=this.app.gl,this.ctx=this.gl.ctx,this.photos=this.gl.world.photos,this.sizes=this.app.sizes,this.shown=!1,this.destroyed=!1;let t=this.ctx,[l,f,p]=getComputedStyle(e.instance).color.match(/[\d.]+/g).map(Number);this.still=new i(t,{image:new Uint8Array(4),width:1,height:1,generateMipmaps:!1,flipY:!1}),this.shared={uField:{value:this.still},uFlow:{value:this.still},uPush:{value:0},uShift:{value:0},uHover:{value:0},uColor:{value:new r(l/255,f/255,p/255)},uScreen:{value:new a(this.sizes.width,this.sizes.height)},uVelocity:{value:0},uDistortion:{value:1}};let m=()=>({...this.shared,uMap:{value:this.still},uAlpha:{value:.5},uItemRes:{value:new a(1,1)}});this.program=s(t,{vertex:c,fragment:u,transparent:!0,uniforms:m()}),this.geometry=new n(t),this.items=e.texts.map(([e])=>{let n=d(t),r={...m(),uMap:{value:n.texture}},i=o(t,{geometry:this.geometry,program:this.program,uniforms:r,parent:this.gl.scene});return i.visible=!1,{el:e,target:n,uniforms:r,mesh:i,box:{x:0,y:0,w:1,h:1},rect:{left:0,top:0,width:1,height:1}}}),this.draw(),document.fonts.status!==`loaded`&&document.fonts.ready.then(()=>this.draw()),this.photos.add(e.titles,this.shared),this.show(e.active,!0)}draw(){if(this.destroyed)return;let e=Math.min(this.sizes.pixelRatio,2);for(let t of this.items){let n=t.el.getBoundingClientRect();t.box=p(t.target,[t.el,t.el.querySelector(`.bf_item-index`)],n,parseFloat(getComputedStyle(t.el).fontSize)*.3,e),t.uniforms.uItemRes.value.set(t.box.w,t.box.h)}this.place()}show(t,n=!1){this.items.forEach(({uniforms:r},i)=>e.to(r.uAlpha,{value:i===t?1:.5,duration:n?0:.1,ease:`expo.out`,overwrite:!0}))}toggle(e){this.shown=e,this.items.forEach(({mesh:t})=>t.visible=e),e&&this.place()}place(){if(!this.shown||this.destroyed)return;let{width:e,height:t}=this.sizes;this.shared.uScreen.value.set(e,t);for(let n of this.items){let r=n.el.getBoundingClientRect(),{x:i,y:a,w:o,h:s}=n.box;n.rect={left:r.left+i,top:r.top+a,width:o,height:s},n.mesh.position.set(n.rect.left+o/2-e/2,-n.rect.top-s/2+t/2,0),n.mesh.scale.set(o,s,1)}}destroy(){this.destroyed=!0;let t=this.photos.list.findIndex(e=>e.uniforms===this.shared);t>-1&&this.photos.list.splice(t,1),e.killTweensOf([this.shared.uHover,...this.items.map(({uniforms:e})=>e.uAlpha)]),this.items.forEach(({mesh:e,target:t})=>{e.setParent(null),this.ctx.deleteTexture(t.texture.texture)}),this.geometry.remove(),this.program.remove(),this.ctx.deleteTexture(this.still.texture)}},g=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uMap;
uniform sampler2D uStamp;
uniform sampler2D uTitle;
uniform vec2 uSize;
uniform vec4 uStampBox;
uniform vec3 uStampColor;
uniform float uDifference;
uniform vec4 uTitleBox;
uniform vec3 uDiff;
uniform vec4 uLight;
uniform vec2 uItemRes;
uniform vec2 uScreen;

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

vec2 uvDx = vec2(0.0);
vec2 uvDy = vec2(0.0);

vec2 coverScale()
{
    float box = uItemRes.x / uItemRes.y;
    float image = uSize.x / uSize.y;
    return box < image ? vec2(box / image, 1.0) : vec2(1.0, image / box);
}

vec4 photo(vec2 local, vec2 chroma)
{
    float frame = photoFrame(local);
    if(frame <= 0.0) return vec4(0.0);

    vec2 b = vec2(local.x, 1.0 - local.y);
    vec2 scale = coverScale();
    vec2 uv = (b - 0.5) * scale + 0.5;
    vec2 split = vec2(chroma.x, -chroma.y);
    vec2 gx = uvDx * scale;
    vec2 gy = uvDy * scale;
    vec3 color = textureGrad(uMap, uv, gx, gy).rgb;
    if(split != vec2(0.0)) color = vec3(textureGrad(uMap, uv + split * scale, gx, gy).r, color.g, textureGrad(uMap, uv - split * scale, gx, gy).b);

    color *= 1.0 - clamp((b.y - 0.385) / 0.615, 0.0, 1.0);
    float stamp = texture(uStamp, (b * uItemRes - uStampBox.xy) / uStampBox.zw).r;
    color = mix(color, mix(uStampColor, abs(color - uStampColor), uDifference), stamp);

    vec2 t = (b * uItemRes - uTitleBox.xy) / uTitleBox.zw;
    vec2 ts = split * uItemRes / uTitleBox.zw;
    vec3 ink = vec3(texture(uTitle, t + ts).r, texture(uTitle, t).r, texture(uTitle, t - ts).r);
    color = mix(color, abs(color - uDiff), ink);
    color = mix(color, max(color, uLight.rgb), ink * uLight.a);

    return vec4(color, frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    vec2 toLocal = uScreen / uItemRes;

    vec2 uv = vUv - cursorPush(screenUv, toLocal);
    photoAA = fwidth(uv);
    
    uvDx = vec2(dFdx(vUv.x), -dFdx(vUv.y));
    uvDy = vec2(dFdy(vUv.x), -dFdy(vUv.y));

    vec4 color = smearedPhoto(uv, screenUv, toLocal);
    if(color.a <= 0.0) discard;
    fragColor = color;
}`,_=[[c,g]],v=e=>{let[t,n,r,i=1]=getComputedStyle(e).color.match(/[\d.]+/g).map(Number);return[t/255,n/255,r/255,i]},y=class{constructor(e,t){this.list=e,this.rows=t,this.app=e.app,this.gl=this.app.gl,this.ctx=this.gl.ctx,this.photos=this.gl.world.photos,this.sizes=this.app.sizes,this.frame=e.frame,this.posters=e.posters,this.sources=this.posters.map(e=>e.querySelector(`img`).getAttribute(`src`)),this.images=[],this.target=-1,this.shown=-1,this.destroyed=!1,this.setScene(),this.place(),this.photos.add(this.frame,this.uniforms)}setScene(){let e=this.ctx;this.stamp=d(e),this.still=new i(e,{image:new Uint8Array(4),width:1,height:1,generateMipmaps:!1,flipY:!1}),this.slots=[0,1,2].map(()=>({index:-1,ready:!1,size:new a(1,1),texture:new i(e,{generateMipmaps:!0,minFilter:e.LINEAR_MIPMAP_LINEAR,flipY:!1})})),this.uniforms={uMap:{value:this.slots[0].texture},uSize:{value:this.slots[0].size},uStamp:{value:this.stamp.texture},uStampBox:{value:new l(0,0,1,1)},uStampColor:{value:new r(1,1,1)},uDifference:{value:1},uTitle:{value:this.still},uTitleBox:{value:new l(0,0,1,1)},uDiff:{value:new r(1,1,1)},uLight:{value:new l(0,0,0,0)},uItemRes:{value:new a(1,1)},uScreen:{value:new a(this.sizes.width,this.sizes.height)},uVelocity:{value:0},uDistortion:{value:1},uField:{value:this.still},uFlow:{value:this.still},uPush:{value:0},uShift:{value:0},uHover:{value:0}},this.program=s(e,{vertex:c,fragment:g,transparent:!0,uniforms:this.uniforms}),this.mesh=o(e,{geometry:new n(e),program:this.program,parent:this.gl.scene}),this.mesh.renderOrder=1,this.mesh.visible=!1}take(e,t){let n=this.slots.find(t=>t.index===e);return n||(n=this.slots.find(e=>e.index<0)??this.slots.find(e=>!t.includes(e.index)),n&&this.load(n,e),n)}load(e,t){e.index=t,e.ready=!1;let n=this.images[t]??=Object.assign(new Image,{src:this.sources[t]}),r=()=>{!this.destroyed&&e.index===t&&n.naturalWidth&&(e.texture.image=n,e.texture.needsUpdate=!0,e.texture.update(),e.size.set(n.naturalWidth,n.naturalHeight),e.ready=!0,this.target===t&&this.shown!==t&&this.display(t))};n.decode().then(r,r)}warm(e){this.take(e,[e,this.shown])}show(e){let t=e>this.target?1:-1;if(this.target=e,e<0)return this.display(-1);let n=[e,this.shown],r=this.take(e,n);for(let r of[e+t,e-t])n.push(r),this.sources[r]&&this.take(r,n);r.ready&&this.display(e)}display(e){if(this.shown=e,this.mesh.visible=e>-1,e<0)return;let t=this.slots.find(t=>t.index===e),n=this.list.copyRows[e],[r,i,a]=v(n.querySelector(`.is-diff`));this.uniforms.uMap.value=t.texture,this.uniforms.uSize.value=t.size,this.uniforms.uTitle.value=this.rows.items[e].target.texture,this.uniforms.uDiff.value.set(r,i,a),this.uniforms.uLight.value.set(...v(n.querySelector(`.is-light`))),this.place(),this.drawStamp(),document.fonts.status!==`loaded`&&document.fonts.ready.then(()=>{!this.destroyed&&this.shown===e&&this.drawStamp()})}place(){let e=this.frame.getBoundingClientRect(),{width:t,height:n}=this.sizes;this.mesh.position.set(e.left+e.width/2-t/2,-e.top-e.height/2+n/2,0),this.mesh.scale.set(e.width,e.height,1),this.uniforms.uItemRes.value.set(e.width,e.height),this.uniforms.uScreen.value.set(t,n),this.frameRect=e,this.track()}drawStamp(){let e=this.posters[this.shown].querySelector(`.bf_item-stamp`),t=[...e.querySelectorAll(`p`)],n=p(this.stamp,t,this.frameRect,t[0].getBoundingClientRect().height,Math.min(this.sizes.pixelRatio,2)),[r,i,a]=v(e);this.uniforms.uStampBox.value.set(n.x,n.y,n.w,n.h),this.uniforms.uStampColor.value.set(r,i,a),this.uniforms.uDifference.value=+(getComputedStyle(e).mixBlendMode===`difference`)}track(){if(this.shown<0)return;let{left:e,top:t,width:n,height:r}=this.rows.items[this.shown].rect;this.uniforms.uTitleBox.value.set(e-this.frameRect.left,t-this.frameRect.top,n,r)}resize(){this.destroyed||(this.place(),this.shown>-1&&this.drawStamp())}destroy(){this.destroyed=!0;let t=this.photos.list.findIndex(e=>e.uniforms===this.uniforms);t>-1&&this.photos.list.splice(t,1),e.killTweensOf(this.uniforms.uHover),this.mesh.setParent(null),this.mesh.geometry.remove(),this.program.remove(),[this.stamp.texture,this.still,...this.slots.map(e=>e.texture)].forEach(e=>this.ctx.deleteTexture(e.texture))}};e.registerPlugin(t);var b=[...m,..._],x=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.titles=this.instance.querySelector(`.bf_list-titles`),this.frame=this.instance.querySelector(`.bf_list-posters`),this.rows=[...this.instance.querySelectorAll(`.bf_item`)],this.copyRows=[...this.instance.querySelectorAll(`.bf_item-copy`)],this.posters=[...this.instance.querySelectorAll(`.bf_item-poster`)],this.texts=this.rows.map((e,t)=>[e,this.copyRows[t]].flatMap(e=>[...e.querySelectorAll(`.bf_item-text`)])),this.active=-1,this.near=!1,this.triggers=[],this.drifts=[],this.destroyed=!1,this.setStage(),this.init(),this.lenis=this.app.scroll.lenis,this.onScroll=()=>this.follow(),this.lenis.on(`scroll`,this.onScroll),this.observer=new ResizeObserver(()=>this.refresh()),this.observer.observe(this.instance.closest(`.case_body`)),this.app.on(`resize.bulletproofList`,()=>this.resize()),this.app.on(`destroy.bulletproofList`,()=>this.destroy())}glReady(){let e=this.app.gl;return this.sizes.width>1024&&!!e?.loaded&&!!e.world?.photos}setStage(){let e=this.glReady();this.instance.classList.toggle(`is-gl`,e),e&&!this.poster?(this.glRows=new h(this),this.poster=new y(this,this.glRows),this.glRows.toggle(this.near),this.active>-1&&this.poster.show(this.active),this.follow()):!e&&this.poster&&(this.poster.destroy(),this.glRows.destroy(),this.poster=this.glRows=null),this.app.off(`tick.bulletproofListWait`),!this.poster&&this.sizes.width>1024&&this.app.on(`tick.bulletproofListWait`,()=>{this.glReady()&&this.setStage()})}setNear(e){this.near=e,this.instance.classList.toggle(`is-near`,e),this.glRows?.toggle(e)}init(){let n=this.rows.length-1;this.triggers.push(t.create({trigger:this.instance,start:()=>`top bottom+=${this.sizes.height}`,end:()=>`bottom top-=${this.sizes.height}`,onToggle:e=>this.setNear(e.isActive),onEnter:()=>this.poster?.warm(0),onEnterBack:()=>this.poster?.warm(n)})),this.triggers.push(t.create({trigger:this.rows[0],start:`top 48%`,onLeaveBack:()=>this.show(-1)})),this.rows.forEach((e,n)=>{this.triggers.push(t.create({trigger:e,start:`center 54%`,end:`center 46%`,onEnter:()=>this.show(n),onEnterBack:()=>this.show(n)}))}),this.triggers.push(t.create({trigger:this.rows[n],start:`top 48%`,end:`bottom 48%`,onLeave:()=>this.show(-1)})),this.sizes.width>=480&&(this.drifts=this.rows.map((t,n)=>e.fromTo(this.texts[n],{xPercent:0},{xPercent:n%2==0?-5:5,scrollTrigger:{trigger:t,start:`top bottom`,end:`bottom top`,scrub:!0}}))),this.sync()}sync(){let e=this.sizes.height/2,t=this.rows[0].getBoundingClientRect(),n=this.rows.at(-1).getBoundingClientRect();if(this.setNear(this.triggers[0].isActive),t.top>this.sizes.height*.48||n.bottom<this.sizes.height*.48)return this.show(-1,!0);let r=this.rows.map(t=>{let n=t.getBoundingClientRect();return Math.abs(n.top+n.height/2-e)});this.show(r.indexOf(Math.min(...r)),!0)}show(e,t=!1){(e!==this.active||t)&&(this.active=e,this.rows.forEach((t,n)=>{t.classList.toggle(`active`,n===e),t.classList.toggle(`faded`,n!==e)}),this.copyRows.forEach((t,n)=>t.classList.toggle(`active`,n===e)),this.posters.forEach((t,n)=>t.classList.toggle(`active`,n===e)),e>-1&&this.clip(),this.glRows?.show(e),this.poster?.show(e),this.follow())}clip(){let e=this.frame.getBoundingClientRect(),t=this.instance.getBoundingClientRect();this.instance.style.setProperty(`--clip`,`inset(0 ${t.right-e.right}px 0 ${e.left-t.left}px)`)}follow(){this.glRows&&(this.glRows.place(),this.poster.track())}refresh(){cancelAnimationFrame(this.frameId),this.frameId=requestAnimationFrame(()=>{t.refresh(),this.follow()})}kill(){this.triggers.forEach(e=>e.kill()),this.drifts.forEach(e=>{e.scrollTrigger?.kill(),e.kill()}),this.triggers=[],this.drifts=[],e.set(this.texts.flat(),{clearProps:`transform`})}resize(){this.destroyed||(this.kill(),this.setStage(),this.glRows?.draw(),this.poster?.resize(),this.init())}destroy(){this.destroyed=!0,this.kill(),this.observer.disconnect(),cancelAnimationFrame(this.frameId),this.lenis?.off(`scroll`,this.onScroll),this.poster?.destroy(),this.glRows?.destroy(),this.app.off(`tick.bulletproofListWait`),this.app.off(`resize.bulletproofList`),this.app.off(`destroy.bulletproofList`)}};export{x as default,b as shaders};