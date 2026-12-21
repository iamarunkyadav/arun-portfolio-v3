import{t as e}from"./RenderTarget.DGcWpgFV.js";import{t}from"./Plane.CSARY0Md.js";import{t as n}from"./Vec2.BaQWhCpd.js";import{a as r,n as i,r as a}from"./GLUtils.BYX1BpfY.js";import{n as o}from"./field.D-9b75LE.js";import{t as s}from"./Resources.BbMojuZL.js";import{t as c}from"./Photos.Bu2cHfTo.js";import{t as l}from"./sources.0F7k7uD9.js";import{n as u}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";var d=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;
out vec4 vClip;

void main()
{
    vUv = uv;
    vClip = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    gl_Position = vClip;
}`,f=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform float uAlpha;
uniform vec2 uImageAspect;
uniform vec2 uItemRes;
uniform vec2 uQuad;
uniform vec2 uScreen;

in vec2 vUv;
in vec4 vClip;

#define PHOTO_SPLIT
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

vec2 getUv(vec2 uv, vec2 uImageAspect, vec2 uItemRes)
{
    vec2 tempUv = uv - vec2(0.5);

    float quadAspectRatio = uItemRes.x / uItemRes.y;
    float textureAspectRatio = uImageAspect.x / uImageAspect.y;

    if (quadAspectRatio < textureAspectRatio) {
        tempUv = tempUv * vec2(quadAspectRatio / textureAspectRatio, 1.0);
    } else {
        tempUv = tempUv * vec2(1.0, textureAspectRatio / quadAspectRatio);
    }

    return tempUv + vec2(0.5);
}

vec4 sampleImage(vec2 local)
{
    float frame = photoFrame(local);
    if(frame <= 0.0) return vec4(0.0);
    vec4 color = texture(uTexture, getUv(local, uImageAspect, uItemRes));
    return vec4(color.rgb, color.a * frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    
    vec2 local = (vUv - 0.5) * uQuad / uItemRes + 0.5;
    photoAA = fwidth(local);

    vec4 color = smearedPhoto(local, screenUv, uScreen / uItemRes);
    fragColor = vec4(color.rgb, color.a * uAlpha);
}`,p=.12,m=class{constructor(e,t,n,r,i){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.items=i[0],this.img=this.main.querySelector(`.contact_image`).querySelector(`img`),this.scene=this.gl.scene,this.sizes=this.app.sizes,this.init()}init(){this.settings(),this.setMaterial(),this.addImgs(),this.setPosition()}settings(){this.setts={}}setMaterial(){this.program=a(this.ctx,{vertex:d,fragment:f,transparent:!0,uniforms:{uTexture:{value:0},uFlow:{value:0},uItemRes:{value:new n},uImageAspect:{value:new n},uQuad:{value:new n},uScreen:{value:new n},uAlpha:{value:0},uHover:{value:0},uShift:{value:0}}})}addImgs(){let e=Number(this.img.getAttribute(`width`)),r=Number(this.img.getAttribute(`height`)),a=this.img.getBoundingClientRect();this.program.uniforms.uTexture.value=this.resources.items[this.img.alt],this.program.uniforms.uImageAspect.value=new n(e,r),this.program.uniforms.uItemRes.value=new n(a.width,a.height),this.geometry=new t(this.ctx),this.mesh=i(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.fit()}fit(){let{uItemRes:e,uQuad:t,uScreen:n,uHover:r}=this.material.uniforms,i=r.value>0?this.sizes.width*p*2:0;t.value.set(e.value.x+i,e.value.y+i),n.value.set(this.sizes.width,this.sizes.height),this.mesh.scale.set(t.value.x,t.value.y,1)}setPosition(e){let t=this.img.getBoundingClientRect();this.mesh.position.x=t.left+t.width/2-this.sizes.width/2,this.mesh.position.y=-t.top-t.height/2+this.sizes.height/2}resize(){let e=this.img.getBoundingClientRect();this.material.uniforms.uItemRes.value=new n(e.width,e.height),this.fit(),setTimeout(()=>this.setPosition(),10)}update(){let e=this.material.uniforms.uHover.value>0;(e||this.padded)&&(this.fit(),this.padded=e)}destroy(){this.mesh.setParent(null),this.program.remove(),this.geometry.remove()}},h=`#version 300 es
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
}`,g=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;

in vec2 vUv;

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

void main()
{
    
    fragColor = pushedTexture(uTexture, vUv);
}`,_=class{constructor(e,t,n){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.init()}init(){this.settings(),this.setMaterial(),this.setMesh()}settings(){this.setts={}}setMaterial(){this.program=a(this.ctx,{vertex:h,fragment:g,transparent:!0,uniforms:{uTexture:{value:0},uField:{value:0},uPush:{value:0},uShift:{value:0}}})}setMesh(){this.geometry=new t(this.ctx),this.mesh=i(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width,this.sizes.height,1)}resize(){this.mesh.scale.set(this.sizes.width,this.sizes.height,1)}update(e){this.material.uniforms.uField.value=e.texture,this.material.uniforms.uPush.value=o.distort*.1,this.material.uniforms.uShift.value=o.shift}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}},v=class extends u{constructor(e,t,n){super(),this.app=e,this.gl=t,this.ctx=this.gl.ctx,this.main=n,this.sizes=this.app.sizes,this.renderer=this.gl.renderer.instance,this.camera=this.gl.camera.instance,this.scene=this.gl.scene,this.gl.getPaint=!1,this.initWidth=this.sizes.width,this.initWidth>1024?this.load():setTimeout(()=>this.trigger(`loaded`)),this.initWidth<=1024&&this.loadImages()}load(){this.hero=this.main.querySelector(`.case-hero`),this.section=this.main.querySelector(`.case_container`),this.image=this.main.querySelectorAll(`.contact_image`),this.sources=l(this.image),this.resources=new s(this.sources,this.ctx),this.resources.on(`ready`,()=>this.init())}init(){this.target||=new e(this.ctx,{width:this.sizes.width*this.sizes.pixelRatio,height:this.sizes.height*this.sizes.pixelRatio}),this.photos=new c(this.app,this.gl),this.imgs=new m(this.app,this.main,this.gl,this.resources,this.image),this.output=new _(this.app,this.main,this.gl),this.photos.add(this.imgs.img,this.imgs.material.uniforms),this.trigger(`loaded`),this.loaded=!0,this.gl.loaded=!0}setScroll(e){}update(){this.loaded&&(this.imgs.update(),this.imgs.mesh.visible=!0,this.output.mesh.visible=!1,this.renderer.render({scene:this.scene,camera:this.camera,target:this.target}),this.imgs.mesh.visible=!1,this.output.mesh.visible=!0,this.output.material.uniforms.uTexture.value=this.target.texture,this.photos.update(!0)&&(this.gl.renderer.dirty=!0),this.output.update(this.photos.field))}alwaysResize(){}resize(){this.output&&this.output.resize(),this.imgs&&this.imgs.resize(),this.target?.setSize(this.sizes.width*this.sizes.pixelRatio,this.sizes.height*this.sizes.pixelRatio)}resizeToMobile(){this.imgsLoaded||this.loadImages()}resizeFromMobile(){this.loadedOnce?setTimeout(()=>this.imgs.material.uniforms.uAlpha.value=1,1e3):this.on(`loaded`,()=>{setTimeout(()=>this.imgs.material.uniforms.uAlpha.value=1,1e3)})}onMouseMove(e,t){this.photos?.move(e)}resetPointer(e){this.photos?.reset(e)}destroy(){this.loaded&&(this.imgs.destroy(),this.output.destroy(),this.photos.destroy(),r(this.target),this.target=null)}loadImages(){this.imgsLoaded=!0,this.gl.loaded=!0,this.mobImgs=this.main.querySelectorAll(`.contact_image`),this.mobImgs.forEach(e=>{let t=e.querySelector(`img`),n=t.getAttribute(`data-src`);n&&(t.src=n)})}};export{v as default};