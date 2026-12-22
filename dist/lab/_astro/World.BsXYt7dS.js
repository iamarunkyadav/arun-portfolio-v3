import{t as e}from"./Plane.CSARY0Md.js";import{t}from"./Vec2.BaQWhCpd.js";import{f as n,t as r}from"./Texture.XDTYAOG1.js";import{t as i}from"./gsap.DLtO1XXh.js";import{i as a,n as o,o as s,r as c}from"./GLUtils.BYX1BpfY.js";import{t as l}from"./Color.xVu7ktDx.js";import{t as u}from"./Vec4.Bcp8ecVo.js";import{n as d}from"./field.D-9b75LE.js";import{t as f}from"./Photos.Bu2cHfTo.js";import{t as p}from"./cube.DVB6MSfN.js";import{t as m}from"./Geometry.CHd4cJJR.js";import{n as h}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";import{t as g}from"./Resources.BbMojuZL.js";import{t as _}from"./CoverSrc.BEr2Q6S1.js";import{t as v}from"./sources.0F7k7uD9.js";var y=`#version 300 es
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
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}`,b=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform sampler2D uMask;
uniform sampler2D uDisplacement;
uniform vec3 uFillColor;
uniform vec2 uRes;
uniform float uColorNum;
uniform float uPixelSize;
uniform float uProgress;
uniform float uScroll;
uniform float uLoading;
uniform float uFillValue;

in vec2 vUv;

const float bayerMatrix8x8[64] = float[64](
    0.0/ 64.0, 48.0/ 64.0, 12.0/ 64.0, 60.0/ 64.0,  3.0/ 64.0, 51.0/ 64.0, 15.0/ 64.0, 63.0/ 64.0,
  32.0/ 64.0, 16.0/ 64.0, 44.0/ 64.0, 28.0/ 64.0, 35.0/ 64.0, 19.0/ 64.0, 47.0/ 64.0, 31.0/ 64.0,
    8.0/ 64.0, 56.0/ 64.0,  4.0/ 64.0, 52.0/ 64.0, 11.0/ 64.0, 59.0/ 64.0,  7.0/ 64.0, 55.0/ 64.0,
  40.0/ 64.0, 24.0/ 64.0, 36.0/ 64.0, 20.0/ 64.0, 43.0/ 64.0, 27.0/ 64.0, 39.0/ 64.0, 23.0/ 64.0,
    2.0/ 64.0, 50.0/ 64.0, 14.0/ 64.0, 62.0/ 64.0,  1.0/ 64.0, 49.0/ 64.0, 13.0/ 64.0, 61.0/ 64.0,
  34.0/ 64.0, 18.0/ 64.0, 46.0/ 64.0, 30.0/ 64.0, 33.0/ 64.0, 17.0/ 64.0, 45.0/ 64.0, 29.0/ 64.0,
  10.0/ 64.0, 58.0/ 64.0,  6.0/ 64.0, 54.0/ 64.0,  9.0/ 64.0, 57.0/ 64.0,  5.0/ 64.0, 53.0/ 64.0,
  42.0/ 64.0, 26.0/ 64.0, 38.0/ 64.0, 22.0/ 64.0, 41.0/ 64.0, 25.0/ 64.0, 37.0/ 64.0, 21.0 / 64.0
);

float remap(float value, float originMin, float originMax, float destinationMin, float destinationMax)
{
    return destinationMin + (value - originMin) * (destinationMax - destinationMin) / (originMax - originMin);
}

vec3 orderedDither(vec2 uv, vec3 color)
{
    float threshold = 0.0;

    int x = int(uv.x * uRes.x) % 8;
    int y = int(uv.y * uRes.y) % 8;
    threshold = bayerMatrix8x8[y * 8 + x] - 0.88;

    color.rgb += threshold;
    color.r = floor(color.r * (uColorNum - 1.0) + 0.5) / (uColorNum - 1.0);
    color.g = floor(color.g * (uColorNum - 1.0) + 0.5) / (uColorNum - 1.0);
    color.b = floor(color.b * (uColorNum - 1.0) + 0.5) / (uColorNum - 1.0);

    return color;
}

void main()
{
    vec2 uv = vUv;

    float scrollProgress = remap(uScroll, 0.2, 1., 0., 1.);
    scrollProgress = clamp(scrollProgress, 0., 1.);
    scrollProgress = pow(scrollProgress, 2.);

    float maskProgress = max(uProgress, scrollProgress);

    vec2 maskedUv = uv;
    maskedUv *= 1. - (1. * maskProgress);
    maskedUv.x += 0.5 * maskProgress;
    maskedUv.y += 0.52 * maskProgress;

    vec4 displacement = texture(uDisplacement, uv);
    vec4 mask = texture(uMask, maskedUv);

    vec3 color = vec3(0.0);
    float pxileStep = displacement.r;
    float pixelSize = mix(uPixelSize, 1.0, uProgress);

    vec2 normalPixelSize = pixelSize / uRes;
    vec2 uvPixel = normalPixelSize * floor(uv / normalPixelSize);

    vec4 textureColor = texture(uTexture, uvPixel);
    float lum = dot(vec3(0.2126, 0.7152, 0.0722), textureColor.rgb);

    vec3 dither = orderedDither(uvPixel, vec3(lum));

    color = mix(dither, textureColor.rgb, uProgress);
    float alpha = mix(0.35 * mask.a, mask.a, uProgress);
    float startAlpha = mix(0.0, alpha, uLoading) * (1.0 - uFillValue);

    vec3 outPutColor = mix(color, uFillColor, uFillValue);
    float outPutAlpha = mix(startAlpha, 1.0, uFillValue);

    fragColor = vec4(outPutColor, outPutAlpha);
    
}`,x=class{constructor(e,t,n,r){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.scroll=this.app.scroll.lenis,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.time=this.app.time,this.item=this.main.querySelector(`.hero_video`),this.videoEl=this.item.querySelector(`video`),this.texture=a(this.ctx,this.videoEl),this.mask=this.resources.items.videoMask,this.header=this.main.querySelector(`.header`),this.currentScroll=0,this.videoPosition=0,this.mouse={x:0,y:0},this.rects=this.item.getBoundingClientRect(),this.init()}init(){this.settings(),this.setMaterial(),this.setMesh(),this.setScroll(),this.mouseMove()}settings(){this.setts={color:`#0022FF`,offset:.5,radius:.95,strength:1.1,colorOffset:.001,texture:this.mask,loading:0,time:0,displacement:0,transparent:.25,colorNum:2,pixelSize:5,progress:0}}setScroll(){this.rects=this.item.getBoundingClientRect(),this.setPosition()}setPosition(){this.mesh.scale.set(this.rects.width,this.rects.height,1),this.mesh.position.y=-this.rects.top+this.sizes.height/2-this.rects.height/2,this.mesh.position.x=this.rects.left-this.sizes.width/2+this.rects.width/2}setMaterial(){this.program=c(this.ctx,{vertex:y,fragment:b,uniforms:{uTexture:{value:this.texture},uProgress:{value:this.setts.progress},uScroll:{value:0},uMask:{value:this.setts.texture},uLoading:{value:this.setts.loading},uFillColor:{value:new n(.06640625,.06640625,.06640625)},uFillValue:{value:0},uDisplacement:{value:0},uPixelSize:{value:0},uColorNum:{value:this.setts.colorNum},uRes:{value:new t(this.sizes.width*this.sizes.pixelRatio,this.sizes.height*this.sizes.pixelRatio)}},transparent:!0})}setMesh(){this.geometry=new e(this.ctx),this.mesh=o(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.position.set(0,0,0),this.material.uniforms.uPixelSize.value=this.setts.pixelSize}mouseMove(){this.item.addEventListener(`mouseenter`,()=>{i.to(this.material.uniforms.uProgress,{value:1,duration:1,ease:`power3.inOut`})}),this.item.addEventListener(`mouseleave`,()=>{i.to(this.material.uniforms.uProgress,{value:+!this.videoEl.muted,duration:1,ease:`power3.inOut`})})}resize(){this.setPosition()}update(){this.material.uniforms.uDisplacement.value=this.gl.fluidTexture}hold(){let e=this.material.uniforms.uFillValue.value>=1||this.rects.bottom<=0||this.rects.top>=this.sizes.height;e&&!this.videoEl.paused?(this.held=!0,this.videoEl.pause()):!e&&this.held&&(this.held=!1,this.videoEl.play().catch(()=>{}))}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove(),s(this.texture)}},S=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;
in vec3 normal;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;
out vec3 vNormal;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

    vUv = uv;
    vNormal = normal;
}`,C=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uCursorTexture;
uniform sampler2D uPrev;
uniform sampler2D uLogoMask;
uniform vec3 uMainColor;
uniform vec3 uBlack;
uniform vec2 uRes;
uniform vec2 uItemSize;
uniform vec2 uItemPos;
uniform float uTime;
uniform float uGap;
uniform float uAlpha;
uniform float uMask;

in vec2 vUv;

float rand(vec2 n)
{
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}

float noise(vec2 p)
{
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);

    float res = mix(
        mix(rand(ip), rand(ip + vec2(1., 0.)), u.x),
        mix(rand(ip + vec2(0., 1.)), rand(ip + vec2(1., 1.)), u.x),
        u.y
    );

    return res * res;
}

float fbm(vec2 x, int numOctaves)
{
    float v = 0.;
    float a = 0.5;
    vec2 shift = vec2(100);

    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));

    for(int i = 0; i < numOctaves; i++)
    {
        v += a * noise(x);
        x = rot * x * 2.0 + shift;
        a *= 0.5;
    }

    return v;
}
float blendDarken(float base, float blend)
{
    return max(base, blend);
}

vec3 blendDarken(vec3 base, vec3 blend)
{
    return vec3(blendDarken(base.r, blend.r), blendDarken(base.g, blend.g), blendDarken(base.b, blend.b));
}

vec3 blendDarken(vec3 base, vec3 blend, float opacity)
{
    return (blendDarken(base, blend) * opacity + base * (1.0 - opacity));
}
vec2 getContainUv(vec2 uv, vec2 uScreenRes, vec2 uItemSizes)
{
    float screenAspect = uScreenRes.x / uScreenRes.y;
    float textTextureAspect = uItemSizes.x / uItemSizes.y;

    vec2 scale = vec2(1.0);
    scale.y = textTextureAspect / screenAspect;

    vec2 tempUv = (uv - 0.5) * scale + 0.5;
    tempUv = clamp(tempUv, 0.0, 1.0);

    return tempUv;
}

void main()
{
    vec2 uv = vUv;
    vec2 itemPos = gl_FragCoord.xy / uItemSize;

    itemPos.y -= uGap;
    float mask = texture(uLogoMask, vec2(itemPos.x, itemPos.y)).r;
    vec3 fluidTexture = texture(uCursorTexture, uv).rgb;
    vec3 coloredFluid = fluidTexture * uMainColor;

    float alpha = clamp(0.0, 1.0, (mask + uMask)) * uAlpha;

    
    fragColor = vec4(coloredFluid, alpha * fluidTexture);
    
    
}`,w=class{constructor(e,t,n,r){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.scene=this.gl.scene,this.camera=this.gl.camera.instance,this.renderer=this.gl.renderer.instance,this.sizes=this.app.sizes,this.time=this.app.time,this.mask=this.resources.items.logoMask,this.item=this.main.querySelector(`.empty-letter`),this.rects=this.item.getBoundingClientRect(),this.topOffset=(this.sizes.height-this.rects.top-this.rects.height)/this.sizes.height,this.init()}init(){this.settings(),this.setMaterial(),this.setMesh()}settings(){this.setts={}}setMaterial(){this.program=c(this.ctx,{vertex:S,fragment:C,uniforms:{uCursorTexture:{value:0},uPrev:{value:0},uRes:{value:new t(this.sizes.width*this.sizes.pixelRatio,this.sizes.height*this.sizes.pixelRatio)},uTime:{value:0},uMainColor:{value:new l(184/255,19/255,.06666666667)},uBlack:{value:new l(.06666666667,.06666666667,.06666666667)},uLogoMask:{value:this.mask},uItemPos:{value:new t(this.rects.left*this.sizes.pixelRatio,this.rects.top*this.sizes.pixelRatio)},uItemSize:{value:new t(this.rects.width*this.sizes.pixelRatio,this.rects.height*this.sizes.pixelRatio)},uGap:{value:this.topOffset*this.sizes.pixelRatio},uAlpha:{value:1},uMask:{value:0}},transparent:!0})}setMesh(){this.geometry=new e(this.ctx),this.mesh=o(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width,this.sizes.height,1)}resize(){this.rects=this.item.getBoundingClientRect(),this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.material.uniforms.uRes.value=new t(this.sizes.width*this.sizes.pixelRatio,this.sizes.height*this.sizes.pixelRatio),this.topOffset=(this.sizes.height-this.rects.top-this.rects.height)/this.sizes.height,this.material.uniforms.uGap.value=this.topOffset,this.material.uniforms.uItemPos.value=new t(this.rects.left*this.sizes.pixelRatio,this.rects.top*this.sizes.pixelRatio),this.material.uniforms.uItemSize.value=new t(this.rects.width*this.sizes.pixelRatio,this.rects.height*this.sizes.pixelRatio)}update(){this.material.uniforms.uCursorTexture.value=this.gl.fluidTexture}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}},T=`#version 300 es
precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec4 vClip;

void main()
{
    vClip = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    gl_Position = vClip;
}`,E=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform vec2 uImageAspect;
uniform vec2 uItemRes;
uniform vec4 uRect;
uniform vec2 uOffset;
uniform float uBend;
uniform float uAlpha;

in vec4 vClip;

#define PHOTO_SPLIT
vec2 getCoverUv(vec2 uv, vec2 uTextureResolution, vec2 uItemSizes)
{
    vec2 tempUv = uv - vec2(0.5);

    float quadAspectRatio = uItemSizes.x / uItemSizes.y;
    float textureAspectRatio = uTextureResolution.x / uTextureResolution.y;

    if (quadAspectRatio < textureAspectRatio) {
        tempUv = tempUv * vec2(quadAspectRatio / textureAspectRatio, 1.0);
    } else {
        tempUv = tempUv * vec2(1.0, textureAspectRatio / quadAspectRatio);
    }

    return tempUv + vec2(0.5);
}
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

vec4 sampleImage(vec2 local)
{
    float frame = photoFrame(local);
    if(frame <= 0.0) return vec4(0.0);
    return vec4(texture(uTexture, getCoverUv(local, uImageAspect, uItemRes)).rgb, frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;

    
    vec2 bend = vec2(sin(screenUv.y * PI), sin(screenUv.x * PI)) * uOffset * uBend;
    vec2 local = (screenUv + bend - uRect.xy) / uRect.zw - cursorPush(screenUv, 1.0 / uRect.zw);
    photoAA = fwidth(local);

    vec4 color = smearedPhoto(local, screenUv, 1.0 / uRect.zw);
    fragColor = vec4(color.rgb, color.a * uAlpha);
}`,D=.12,O=class{constructor(e,n,r,a,o){this.app=e,this.gl=r,this.ctx=this.gl.ctx,this.main=n,this.resources=a,this.section=this.main.querySelector(`.projects`),this.scene=this.gl.scene,this.sizes=this.app.sizes,this.items=[...o],this.mouse=new t,this.offset=new t,this.outputOffset=new t,this.offsetQuickX=i.quickTo(this.outputOffset,`x`,{duration:.6,ease:`power2`}),this.offsetQuickY=i.quickTo(this.outputOffset,`y`,{duration:.6,ease:`power2`}),this.photos=new f(this.app,this.gl),this.init()}init(){this.setMaterial(),this.addImgs(),this.setQuicks(),this.parallax()}setMaterial(){this.program=c(this.ctx,{vertex:T,fragment:E,transparent:!0,uniforms:{uTexture:{value:0},uField:{value:0},uFlow:{value:0},uImageAspect:{value:new t},uItemRes:{value:new t},uRect:{value:new u},uOffset:{value:new t},uBend:{value:0},uPush:{value:0},uShift:{value:0},uAlpha:{value:0},uHover:{value:0}}})}addImgs(){this.imgsStore=this.items.map(n=>{let r=n.querySelector(`img`),i=Number(r.getAttribute(`width`)),a=Number(r.getAttribute(`height`)),s={uTexture:{value:this.resources.items[r.alt]},uImageAspect:{value:new t(i,a)},uItemRes:{value:new t},uRect:{value:new u},uField:{value:this.photos.field.texture},uFlow:{value:0},uPush:{value:0},uShift:{value:0},uAlpha:{value:0},uHover:{value:0}},c=new e(this.ctx),l=o(this.ctx,{geometry:c,program:this.program,uniforms:s,parent:this.scene});return l.visible=!1,this.photos.add(n,s),{img:r,mesh:l,material:l.material}}),this.resize()}setQuicks(){this.quicksX=[],this.quicksY=[],this.ramdoms=[],this.items.forEach(e=>{let t=i.quickTo(e,`--x`,{duration:.6,ease:`power2`,onUpdate:()=>this.setPosition()}),n=i.quickTo(e,`--y`,{duration:.6,ease:`power2`}),r=i.utils.random(.9,1.1,.05);this.quicksX.push(t),this.quicksY.push(n),this.ramdoms.push(r)})}parallax(){let e=()=>[...this.quicksX,...this.quicksY,this.offsetQuickX,this.offsetQuickY].map(e=>e.tween);this.gl.on(`pause.images`,()=>this.held=e().filter(e=>e.isActive()).map(e=>e.pause())),this.gl.on(`resume.images`,()=>this.held?.forEach(e=>e.resume())),window.addEventListener(`mousemove`,e=>{if(!this.gl.world.allowProjectsRender||this.gl.paused)return;let t=e.clientX-window.innerWidth/2,n=e.clientY-window.innerHeight/2;this.items.forEach((e,r)=>{this.quicksX[r](t*.6*-1*this.ramdoms[r]),this.quicksY[r](n*.6*-1*this.ramdoms[r])})})}onMouseMove(e){this.mouse.set(e.clientX-this.sizes.width/2,e.clientY-this.sizes.height/2),this.photos.move(e)}resetPointer(e){this.onMouseMove(e),this.offset.copy(this.mouse),this.photos.reset(e)}setPosition(){let{width:e,height:t}=this.sizes;this.imgsStore.forEach(({mesh:n,img:r,material:i})=>{let a=r.parentElement.getBoundingClientRect();n.position.x=a.left+a.width/2-e/2,n.position.y=-a.top-a.height/2+t/2,i.uniforms.uRect.value.set(a.left/e,1-(a.top+a.height)/t,a.width/e,a.height/t)})}resize(){let e=this.sizes.width*D*2;this.imgsStore.forEach(({mesh:t,img:n,material:r})=>{let i=n.parentElement.getBoundingClientRect();r.uniforms.uItemRes.value.set(i.width,i.height),t.scale.set(i.width+e,i.height+e,1)}),this.setPosition()}update(){this.offset.x+=(this.mouse.x-this.offset.x)*.1,this.offset.y+=(this.mouse.y-this.offset.y)*.1,this.offsetQuickX((this.mouse.x-this.offset.x)*.09),this.offsetQuickY(-(this.mouse.y-this.offset.y)*.09);let e=this.gl.world.allowProjectsRender,t=Math.abs(this.outputOffset.x)+Math.abs(this.outputOffset.y)>.01;if((this.photos.update(e)||e&&t)&&(this.gl.renderer.dirty=!0),this.imgsStore.forEach(({mesh:t})=>t.visible=e),!e)return;let n=this.program.uniforms;n.uOffset.value.set(this.outputOffset.x,this.outputOffset.y),n.uBend.value=d.bend}destroy(){this.gl.world.allowProjectsRender=!1,this.gl.off(`pause.images`),this.gl.off(`resume.images`),this.photos.destroy(),this.imgsStore.forEach(({mesh:e})=>{e.setParent(null),e.geometry.remove()}),this.program.remove()}},k=`#version 300 es
precision highp float;

in vec2 position;
in vec4 aRect;
in vec4 aUv;
in vec4 aInfo;
in vec3 aMove;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uAppear;
uniform float uColor;
uniform float uReveal;
uniform float uFall;
uniform float uCrumble;
uniform float uDrift;
uniform sampler2D uVelocity;
uniform vec3 uRed;
uniform vec3 uWhite;

out vec2 vUv;
out vec4 vColor;

const float MAX_DRIFT = 28.0;

const float GRAVITY = 1000.0;
const float DRAG = 0.603;

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main()
{
    float highlight = step(0.0, aInfo.y);
    vec2 pivot = aInfo.zw;

    
    float r1 = hash(pivot);
    float r2 = hash(pivot + 31.7);
    float r3 = hash(pivot + 57.3);
    float t = (1.0 - highlight) * uCrumble;
    float eased = (1.0 - exp(-DRAG * t)) / DRAG;
    float terminal = GRAVITY / DRAG;
    vec2 crumble = vec2((r3 - 0.5) * 200.0 * eased, terminal * t + ((r1 - 0.5) * 2400.0 - terminal) * eased);
    float hidden = uCrumble > 0.0 ? smoothstep(0.7, 1.5, t) : uReveal;

    
    float start = aInfo.x * 0.5;
    float appear = smoothstep(start, start + 0.5, uAppear);
    float alpha = appear * mix(1.0 - hidden, 1.0, highlight);
    float tintStart = aInfo.y * 0.01 / 0.6;
    float tint = smoothstep(tintStart, tintStart + 0.5 / 0.6, uColor) * highlight;

    if(alpha < 0.001)
    {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
    }

    vec2 local = aRect.xy + position * aRect.zw - pivot;
    float angle = aMove.z * uFall + (r2 - 0.5) * 8.0 * eased;
    float c = cos(angle);
    float s = sin(angle);
    vec2 p = pivot + aMove.xy * uFall + crumble + vec2(c * local.x - s * local.y, s * local.x + c * local.y);

    
    vec2 center = pivot + aMove.xy * uFall + crumble;
    vec4 clipPivot = projectionMatrix * modelViewMatrix * vec4(center.x, -center.y, 0.0, 1.0);
    vec2 drift = texture(uVelocity, clipPivot.xy / clipPivot.w * 0.5 + 0.5).xy * uDrift;
    float m = length(drift);
    if(m > MAX_DRIFT) drift *= MAX_DRIFT / m;
    p += vec2(drift.x, -drift.y);

    vUv = vec2(mix(aUv.x, aUv.z, position.x), mix(aUv.w, aUv.y, position.y));
    vColor = vec4(mix(uRed, uWhite, tint), alpha);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, -p.y, 0.0, 1.0);
}`,A=`#version 300 es
precision highp float;

uniform sampler2D uMap;

in vec2 vUv;
in vec4 vColor;

out vec4 fragColor;

void main()
{
    float a = texture(uMap, vUv).a * vColor.a;

    if(a < 0.002) discard;

    fragColor = vec4(vColor.rgb * a, a);
}`,j=/\s/,M=(e,{family:t,weight:n=400,size:r,pad:i=Math.ceil(r*.1),maxWidth:a=2048})=>{let o=document.createElement(`canvas`),s=o.getContext(`2d`),c=`${n} ${r}px ${t}`;o.style.cssText=`position:fixed;left:-9999px;top:0;-webkit-font-smoothing:antialiased`,document.body.appendChild(o),s.font=c;let l=[...new Set(e)].filter(e=>!j.test(e)).map(e=>{let t=s.measureText(e),n=Math.ceil(t.actualBoundingBoxLeft),r=Math.ceil(t.actualBoundingBoxAscent),a=n+Math.ceil(t.actualBoundingBoxRight)+i*2,o=r+Math.ceil(t.actualBoundingBoxDescent)+i*2;return{ch:e,adv:t.width,l:n,a:r,w:a,h:o,x:0,y:0}}),u=l.reduce((e,t)=>e+t.w*t.h,0),d=Math.min(a,2**Math.ceil(Math.log2(Math.max(Math.sqrt(u),1)))),f=0,p=0,m=0;l.forEach(e=>{f+e.w>d&&(f=0,p+=m,m=0),e.x=f,e.y=p,f+=e.w,m=Math.max(m,e.h)}),o.width=d,o.height=2**Math.ceil(Math.log2(Math.max(p+m,1))),s.font=c,s.fillStyle=`#0C0C0E`,s.textBaseline=`alphabetic`,s.textAlign=`left`,l.forEach(e=>s.fillText(e.ch,e.x+i+e.l,e.y+i+e.a));let h=s.measureText(`H`);return o.remove(),{canvas:o,size:r,pad:i,width:d,height:o.height,ascent:h.fontBoundingBoxAscent,descent:h.fontBoundingBoxDescent,glyphs:new Map(l.map(e=>[e.ch,e]))}},N={family:`NeueMachina`,weight:400},P=/\s/,F=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),I=e=>{let t=Array.from({length:e},(e,t)=>t);for(let n=e-1;n>0;n--){let e=Math.floor(Math.random()*(n+1));[t[n],t[e]]=[t[e],t[n]]}return t},L=class extends h{constructor(e,t,n){super(),this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.container=this.main.querySelector(`.falling-text`),this.text=this.container.querySelector(`p`),this.ready=!1,this.destroyed=!1,this.glyphs=[],this.words=0;let i=getComputedStyle(document.documentElement).getPropertyValue(`--red`).trim();this.uniforms={uMap:{value:null},uAppear:{value:0},uColor:{value:0},uReveal:{value:0},uFall:{value:0},uCrumble:{value:0},uDrift:{value:.25},uVelocity:{value:new r(this.ctx)},uRed:{value:F(i)},uWhite:{value:[1,1,1]}},this.setMaterial(),this.container.classList.add(`is-gl`),document.fonts.load(`${N.weight} 16px ${N.family}`).then(()=>{this.destroyed||(this.build(),this.ready=!0,this.trigger(`ready`))})}setMaterial(){this.program=c(this.ctx,{vertex:k,fragment:A,uniforms:this.uniforms,transparent:!0,depthWrite:!1}),this.program.setBlendFunc(this.ctx.ONE,this.ctx.ONE_MINUS_SRC_ALPHA,this.ctx.ONE,this.ctx.ONE_MINUS_SRC_ALPHA)}build(){this.dpr=this.sizes.pixelRatio,this.fontSize=parseFloat(getComputedStyle(this.text).fontSize),this.layout(),this.setAtlas(),this.setGeometry(),this.setMesh(),this.setScroll()}layout(){let e=this.container.getBoundingClientRect(),t=[...this.text.querySelectorAll(`span`)],n=document.createTreeWalker(this.text,NodeFilter.SHOW_TEXT),r=document.createRange(),i=[],a=-1,o;for(;o=n.nextNode();){let n=t.indexOf(o.parentElement),s=o.data,c=!0;for(let t=0;t<s.length;t++){let l=s[t];if(P.test(l)){c=!0;continue}c&&=(a++,!1),r.setStart(o,t),r.setEnd(o,t+1);let u=r.getBoundingClientRect();u.width&&i.push({ch:l,word:a,span:n,x:u.left-e.left,y:u.top-e.top,w:u.width,h:u.height})}}this.glyphs=i,this.words=a+1}setAtlas(){let e=Math.round(this.fontSize*this.dpr);this.atlas&&this.atlas.size===e||(this.atlas=M(this.glyphs.map(e=>e.ch),{...N,size:e}),this.texture?(this.texture.image=this.atlas.canvas,this.texture.needsUpdate=!0):this.texture=new r(this.ctx,{image:this.atlas.canvas,generateMipmaps:!1,minFilter:this.ctx.LINEAR,magFilter:this.ctx.LINEAR}),this.uniforms.uMap.value=this.texture)}setGeometry(){let{pad:e,width:t,height:n,glyphs:r,ascent:i}=this.atlas,a=this.dpr,o=e=>Math.round(e*a)/a,s=I(this.words),c=this.glyphs.length,l=new Float32Array(c*4),u=new Float32Array(c*4),d=new Float32Array(c*4);this.move=new Float32Array(c*3),this.glyphs.forEach((c,f)=>{let p=r.get(c.ch),m=c.y+i/a;l.set([o(c.x-(e+p.l)/a),o(m-(e+p.a)/a),p.w/a,p.h/a],f*4),u.set([p.x/t,1-(p.y+p.h)/n,(p.x+p.w)/t,1-p.y/n],f*4),d.set([s[c.word]/Math.max(this.words-1,1),c.span,c.x+c.w/2,c.y+c.h/2],f*4)}),this.geometry&&this.geometry.remove(),this.geometry=new m(this.ctx,{position:{size:2,data:new Float32Array([0,0,1,0,0,1,1,1])},index:{data:new Uint16Array([0,2,1,1,2,3])},aRect:{size:4,data:l,instanced:1},aUv:{size:4,data:u,instanced:1},aInfo:{size:4,data:d,instanced:1},aMove:{size:3,data:this.move,instanced:1,usage:this.ctx.DYNAMIC_DRAW}})}setMesh(){this.mesh?this.mesh.geometry=this.geometry:(this.mesh=o(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene,frustumCulled:!1}),this.mesh.renderOrder=1,this.mesh.visible=!1)}setScroll(){if(!this.mesh)return;let e=this.container.getBoundingClientRect();this.mesh.position.x=e.left-this.sizes.width/2,this.mesh.position.y=this.sizes.height/2-e.top}update(){this.gl.fluidVelocity&&this.visible&&(this.uniforms.uVelocity.value=this.gl.fluidVelocity)}get highlights(){return this.glyphs.map((e,t)=>({...e,index:t})).filter(e=>e.span>=0)}get visible(){return this.mesh?this.mesh.visible:!1}set visible(e){this.mesh&&(this.mesh.visible=e)}setMove(e,t,n,r){let i=e*3;this.move[i]=t,this.move[i+1]=n,this.move[i+2]=r}commit(){this.geometry&&(this.geometry.attributes.aMove.needsUpdate=!0)}resetMoves(){this.move&&(this.move.fill(0),this.commit())}resize(){this.ready&&!this.destroyed&&(this.build(),this.trigger(`rebuilt`))}destroy(){this.destroyed=!0,this.mesh&&this.mesh.setParent(null),this.geometry&&this.geometry.remove(),this.texture&&this.ctx.deleteTexture(this.texture.texture),this.container.classList.remove(`is-gl`)}},R=`/lab/_astro/Video-mask.BiUbVwq1.png`,z=`/lab/_astro/logo-mask.Sz_JTJ3U.svg`,B=class extends h{constructor(e,t,n){super(),this.app=e,this.gl=t,this.ctx=this.gl.ctx,this.main=n,this.sizes=this.app.sizes,this.renderer=this.gl.renderer.instance,this.camera=this.gl.camera.instance,this.scene=this.gl.scene,this.allowRenderHero=!0,this.allowRenderAwards=!1,this.allowProjectsRender=!1,this.loadedOnce=!1,this.initWidth=this.sizes.width,this.cube=new p(this.app,this.main,this.gl),this.initWidth>1024?this.load():setTimeout(()=>this.trigger(`loaded`)),this.initWidth<=1024&&this.loadImages()}load(){this.projectItems=this.main.querySelectorAll(`.projects_img`),this.sources=v(this.projectItems);let e={url:R,type:`textureLoader`,name:`videoMask`};this.sources.push(e);let t={url:z,type:`textureLoader`,name:`logoMask`};this.sources.push(t),this.resources=new g(this.sources,this.ctx),this.loadedOnce=!0,this.resources.on(`ready`,()=>this.init())}init(){this.loaded=!0,this.video=new x(this.app,this.main,this.gl,this.resources),this.paint=new w(this.app,this.main,this.gl,this.resources),this.images=new O(this.app,this.main,this.gl,this.resources,this.projectItems),this.about=new L(this.app,this.main,this.gl),this.trigger(`loaded`),this.gl.loaded=!0}setScroll(){this.video&&this.video.setScroll(),this.images&&this.images.setPosition(),this.about&&this.about.setScroll()}update(){this.loaded&&(this.paint.update(),this.images.update(),this.about.update(),this.video.hold())}alwaysUpdate(){this.cube.update()}afterRender(){this.cube.render()}alwaysResize(){}resize(){this.video.resize(),this.paint.resize(),this.images.resize(),this.about.resize()}resizeToMobile(){this.imgsLoaded||this.loadImages()}resizeFromMobile(){this.loaded?setTimeout(()=>this.video.material.uniforms.uLoading.value=1,1e3):this.on(`loaded`,()=>{setTimeout(()=>this.video.material.uniforms.uLoading.value=1,1e3)})}resetPointer(e){this.loaded&&this.images.resetPointer(e)}onMouseMove(e,t){this.loaded&&(this.images.onMouseMove(e),this.gl.getPaint=!this.allowProjectsRender)}destroy(){this.loaded&&(this.video.destroy(),this.paint.destroy(),this.images.destroy(),this.about.destroy())}loadImages(){this.imgsLoaded=!0,this.gl.loaded=!0,this.projectItems=this.main.querySelectorAll(`.projects_img`),this.projectItems.forEach(e=>{let t=e.querySelector(`img`),n=t&&_(t);n&&(t.src=n)})}};export{B as default};