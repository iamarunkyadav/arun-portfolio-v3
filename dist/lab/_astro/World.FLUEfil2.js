import{t as e}from"./Plane.CSARY0Md.js";import{t}from"./Vec2.BaQWhCpd.js";import{t as n}from"./Vec4.Bcp8ecVo.js";import{t as r}from"./RenderTarget.DGcWpgFV.js";import{d as i,n as a}from"./Texture.XDTYAOG1.js";import{t as o}from"./Triangle.Cal7tHcB.js";import{t as s}from"./gsap.DLtO1XXh.js";import{n as c,r as l}from"./GLUtils.BYX1BpfY.js";import{t as u}from"./Resources.BbMojuZL.js";import{n as d}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";import{t as f}from"./sources.0F7k7uD9.js";import{n as p}from"./presets.D6rZJWMj.js";var m=class{constructor(e,{size:n=128,falloff:s=.3,alpha:c=1,dissipation:l=.98,type:u}={}){let d=this;this.gl=e,this.uniform={value:null},this.mask={read:null,write:null,swap:()=>{let e=d.mask.read;d.mask.read=d.mask.write,d.mask.write=e,d.uniform.value=d.mask.read.texture}},f(),this.aspect=1,this.mouse=new t,this.velocity=new t,this.mesh=p();function f(){u||=e.HALF_FLOAT||e.renderer.extensions.OES_texture_half_float.HALF_FLOAT_OES;let t=e.renderer.isWebgl2||e.renderer.extensions[`OES_texture_${u===e.FLOAT?``:`half_`}float_linear`]?e.LINEAR:e.NEAREST,i={width:n,height:n,type:u,format:e.RGBA,internalFormat:e.renderer.isWebgl2?u===e.FLOAT?e.RGBA32F:e.RGBA16F:e.RGBA,minFilter:t,depth:!1};d.mask.read=new r(e,i),d.mask.write=new r(e,i),d.mask.swap()}function p(){return new a(e,{geometry:new o(e),program:new i(e,{vertex:h,fragment:g,uniforms:{tMap:d.uniform,uFalloff:{value:s*.5},uAlpha:{value:c},uDissipation:{value:l},uAspect:{value:1},uMouse:{value:d.mouse},uVelocity:{value:d.velocity}},depthTest:!1})})}}update(){this.mesh.program.uniforms.uAspect.value=this.aspect,this.gl.renderer.render({scene:this.mesh,target:this.mask.write,clear:!1}),this.mask.swap()}},h=`
    attribute vec2 uv;
    attribute vec2 position;

    varying vec2 vUv;

    void main() {
        vUv = uv;
        gl_Position = vec4(position, 0, 1);
    }
`,g=`
    precision highp float;

    uniform sampler2D tMap;

    uniform float uFalloff;
    uniform float uAlpha;
    uniform float uDissipation;
    
    uniform float uAspect;
    uniform vec2 uMouse;
    uniform vec2 uVelocity;

    varying vec2 vUv;

    void main() {
        vec4 color = texture2D(tMap, vUv) * uDissipation;

        vec2 cursor = vUv - uMouse;
        cursor.x *= uAspect;

        vec3 stamp = vec3(uVelocity * vec2(1, -1), 1.0 - pow(1.0 - min(1.0, length(uVelocity)), 3.0));
        float falloff = smoothstep(uFalloff, 0.0, length(cursor)) * uAlpha;

        color.rgb = mix(color.rgb, stamp, vec3(falloff));

        gl_FragColor = color;
    }
`,_=`#version 300 es
precision highp float;
precision highp int;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uVelocity;
uniform int uMode;
uniform float uHover;
uniform float uStrength;
uniform float uEdge;

out vec4 vClip;
out vec2 vUv;

float edgeArea(vec2 p, float t)
{
    return smoothstep(0.0, t, p.x) * smoothstep(1.0, 1.0 - t, p.x) * smoothstep(0.0, t, p.y) * smoothstep(1.0, 1.0 - t, p.y);
}

void main()
{
    vec4 clip = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);

    if(uMode == 6)
    {
        vec2 screenUv = clip.xy / clip.w * 0.5 + 0.5;
        vec2 vel = texture(uVelocity, screenUv).rg;
        clip.xy += vel * uStrength * 2.0 * edgeArea(screenUv, uEdge) * uHover * clip.w;
    }

    vClip = clip;
    vUv = uv;
    gl_Position = clip;
}`,v=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uTexture;
uniform sampler2D uDye;
uniform sampler2D uVelocity;
uniform sampler2D uFlowmap;
uniform vec2 uImageAspect;
uniform vec2 uItemRes;
uniform vec4 uRect;
uniform vec2 uQuadScale;
uniform vec2 uOffset;
uniform int uMode;
uniform float uHover;
uniform float uStrength;
uniform float uChroma;
uniform float uSmear;
uniform float uRefract;
uniform float uPixel;
uniform float uFlow;
uniform float uWarp;
uniform float uShift;
uniform float uDyeShift;
uniform float uEdge;
uniform float uAlpha;

in vec4 vClip;
in vec2 vUv;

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

const float PI = 3.1415926535897932384626433832795;
const int SMEAR_TAPS = 8;

const float bayer8[64] = float[64](
    0.0/ 64.0, 48.0/ 64.0, 12.0/ 64.0, 60.0/ 64.0,  3.0/ 64.0, 51.0/ 64.0, 15.0/ 64.0, 63.0/ 64.0,
  32.0/ 64.0, 16.0/ 64.0, 44.0/ 64.0, 28.0/ 64.0, 35.0/ 64.0, 19.0/ 64.0, 47.0/ 64.0, 31.0/ 64.0,
    8.0/ 64.0, 56.0/ 64.0,  4.0/ 64.0, 52.0/ 64.0, 11.0/ 64.0, 59.0/ 64.0,  7.0/ 64.0, 55.0/ 64.0,
  40.0/ 64.0, 24.0/ 64.0, 36.0/ 64.0, 20.0/ 64.0, 43.0/ 64.0, 27.0/ 64.0, 39.0/ 64.0, 23.0/ 64.0,
    2.0/ 64.0, 50.0/ 64.0, 14.0/ 64.0, 62.0/ 64.0,  1.0/ 64.0, 49.0/ 64.0, 13.0/ 64.0, 61.0/ 64.0,
  34.0/ 64.0, 18.0/ 64.0, 46.0/ 64.0, 30.0/ 64.0, 33.0/ 64.0, 17.0/ 64.0, 45.0/ 64.0, 29.0/ 64.0,
  10.0/ 64.0, 58.0/ 64.0,  6.0/ 64.0, 54.0/ 64.0,  9.0/ 64.0, 57.0/ 64.0,  5.0/ 64.0, 53.0/ 64.0,
  42.0/ 64.0, 26.0/ 64.0, 38.0/ 64.0, 22.0/ 64.0, 41.0/ 64.0, 25.0/ 64.0, 37.0/ 64.0, 21.0 / 64.0
);

float edgeArea(vec2 p, float t)
{
    return smoothstep(0.0, t, p.x) * smoothstep(1.0, 1.0 - t, p.x) * smoothstep(0.0, t, p.y) * smoothstep(1.0, 1.0 - t, p.y);
}

vec2 deformationCurve(vec2 p, vec2 offset)
{
    return vec2(p.x + sin(p.y * PI) * offset.x, p.y + sin(p.x * PI) * offset.y);
}

vec2 toLocal(vec2 screenUv)
{
    return (screenUv - uRect.xy) / uRect.zw;
}

vec4 sampleLocal(vec2 local)
{
    if(any(lessThan(local, vec2(0.0))) || any(greaterThan(local, vec2(1.0)))) return vec4(0.0);
    return vec4(texture(uTexture, getCoverUv(local, uImageAspect, uItemRes)).rgb, 1.0);
}

vec4 sampleScreen(vec2 screenUv)
{
    return sampleLocal(toLocal(screenUv));
}

vec4 rgbSplit(vec2 p, vec2 off)
{
    vec4 c = sampleScreen(p);
    vec4 r = sampleScreen(p + off);
    vec4 b = sampleScreen(p - off);
    return vec4(mix(c.r, r.r, r.a), c.g, mix(c.b, b.b, b.a), c.a);
}

vec2 dyeGradient(vec2 p)
{
    vec2 e = vec2(1.0 / 512.0, 0.0);
    float dx = texture(uDye, p + e.xy).r - texture(uDye, p - e.xy).r;
    float dy = texture(uDye, p + e.yx).r - texture(uDye, p - e.yx).r;
    return vec2(dx, dy);
}

vec3 ditherGray(vec2 local, vec3 color)
{
    float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
    int x = int(local.x * uItemRes.x) % 8;
    int y = int(local.y * uItemRes.y) % 8;
    float v = lum + bayer8[y * 8 + x] - 0.88;
    return vec3(floor(v * 4.0 + 0.5) / 4.0);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    float area = edgeArea(screenUv, uEdge);
    vec3 dye = texture(uDye, screenUv).rgb;
    float density = min(dye.r, 1.0);
    vec2 vel = texture(uVelocity, screenUv).rg;

    
    vec2 p = mix(screenUv, deformationCurve(screenUv, uOffset * uWarp), area);
    p += (vec2(density) - 0.5) * 2.0 * uDyeShift;
    vec2 baseShift = uOffset * uShift;

    float h = uHover;
    vec4 color;

    if(uMode == 0)
    {
        color = rgbSplit(p, baseShift);
        color.rgb = mix(color.rgb, ditherGray(toLocal(p), color.rgb), h);
    }
    
    else if(uMode == 1)
    {
        p -= vel * uStrength * area * h;
        color = rgbSplit(p, baseShift + vel * uChroma * h);
    }
    else if(uMode == 2)
    {
        vec2 g = dyeGradient(screenUv);
        p -= g * uRefract * area * h;
        color = rgbSplit(p, baseShift + g * uChroma * h);
    }
    else if(uMode == 3)
    {
        p -= vel * uStrength * area * h;
        vec2 stride = -vel * uSmear * area * h;
        vec4 acc = vec4(0.0);
        for(int i = 0; i < SMEAR_TAPS; i++)
        {
            float t = float(i) / float(SMEAR_TAPS - 1);
            vec4 s = rgbSplit(p + stride * t, baseShift + vel * uChroma * h);
            acc += vec4(s.rgb * s.a, s.a);
        }
        color = vec4(acc.rgb / max(acc.a, 0.0001), acc.a / float(SMEAR_TAPS));
    }
    else if(uMode == 4)
    {
        float speed = length(vel);
        vec2 dir = speed > 0.0001 ? vel / speed : vec2(0.0);
        color = rgbSplit(p, baseShift + dir * density * uChroma * area * h);
    }
    else if(uMode == 5)
    {
        vec2 local = toLocal(p);
        float cell = density * uPixel * area * h;
        if(cell > 1.0) local = (floor(local * uItemRes / cell) + 0.5) * cell / uItemRes;
        color = sampleLocal(local);
    }
    else if(uMode == 6)
    {
        color = sampleLocal((vUv - 0.5) * uQuadScale + 0.5);
    }
    else if(uMode == 7)
    {
        
        p -= dye.rg * uStrength * area * h;
        color = rgbSplit(p, baseShift + dye.rg * uChroma * h);
    }
    else if(uMode == 8)
    {
        vec3 flow = texture(uFlowmap, screenUv).rgb;
        p -= flow.xy * uFlow * area * h;
        color = rgbSplit(p, baseShift + flow.xy * flow.b * uChroma * h);
    }
    else if(uMode == 9)
    {
        p -= vel * uStrength * area * h;
        vec2 local = toLocal(p);
        color = sampleLocal(local);
        float reveal = smoothstep(0.05, 0.4, density) * area * h;
        color.rgb = mix(color.rgb, ditherGray(local, color.rgb), reveal);
    }
    else
    {
        p -= vel * uStrength * area * h;
        vec2 local = toLocal(p);
        color = sampleLocal(local);
        float reveal = smoothstep(0.05, 0.5, density) * area;
        vec3 hovered = mix(ditherGray(local, color.rgb), color.rgb, reveal);
        color.rgb = mix(color.rgb, hovered, h);
    }

    fragColor = vec4(color.rgb, color.a * uAlpha);
}`,y=.12,b=[`strength`,`chroma`,`smear`,`refract`,`pixel`,`flow`,`warp`,`shift`,`dyeShift`,`edge`],x=e=>`u`+e[0].toUpperCase()+e.slice(1),S=class{constructor(e,n,r,i,a,o){this.app=e,this.gl=r,this.ctx=this.gl.ctx,this.main=n,this.resources=i,this.params=o,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.items=[...a],this.mouse=new t,this.offset=new t,this.outputOffset=new t,this.offsetQuickX=s.quickTo(this.outputOffset,`x`,{duration:.4,ease:`power2`}),this.offsetQuickY=s.quickTo(this.outputOffset,`y`,{duration:.4,ease:`power2`}),this.flowmap=new m(this.ctx,{size:128,falloff:.3,alpha:1,dissipation:.98}),this.flowVelocity=new t,this.flowLast=new t,this.flowTime=0,this.flowMoved=!1,this.setMaterial(),this.addImgs(),this.setHover()}setMaterial(){let e={uTexture:{value:0},uDye:{value:0},uVelocity:{value:0},uFlowmap:this.flowmap.uniform,uImageAspect:{value:new t},uItemRes:{value:new t},uRect:{value:new n},uQuadScale:{value:new t(1,1)},uOffset:{value:new t},uMode:{value:0},uHover:{value:0},uAlpha:{value:1}};b.forEach(t=>e[x(t)]={value:0}),this.program=l(this.ctx,{vertex:_,fragment:v,transparent:!0,uniforms:e})}addImgs(){this.imgsStore=this.items.map(r=>{let i=r.querySelector(`img`),a={uTexture:{value:this.resources.items[i.alt]},uImageAspect:{value:new t(Number(i.getAttribute(`width`)),Number(i.getAttribute(`height`)))},uItemRes:{value:new t},uRect:{value:new n},uQuadScale:{value:new t(1,1)},uHover:{value:0}},o=new e(this.ctx,{widthSegments:32,heightSegments:32}),s=c(this.ctx,{geometry:o,program:this.program,uniforms:a,parent:this.scene,frustumCulled:!1});return{item:r,mesh:s,material:s.material}}),this.resize()}setHover(){this.imgsStore.forEach(({item:e,material:t})=>{e.addEventListener(`mouseenter`,()=>s.to(t.uniforms.uHover,{value:1,duration:.4})),e.addEventListener(`mouseleave`,()=>s.to(t.uniforms.uHover,{value:0,duration:.4}))})}onMouseMove(e){this.mouse.set(e.clientX-this.sizes.width/2,e.clientY-this.sizes.height/2);let t=performance.now(),n=Math.max(14,t-this.flowTime);this.flowTime=t,this.flowmap.mouse.set(e.clientX/this.sizes.width,1-e.clientY/this.sizes.height),this.flowVelocity.set((e.clientX-this.flowLast.x)/n,-(e.clientY-this.flowLast.y)/n),this.flowLast.set(e.clientX,e.clientY),this.flowMoved=!0}setPosition(){let{width:e,height:t}=this.sizes;this.imgsStore.forEach(({mesh:n,item:r,material:i})=>{let a=r.getBoundingClientRect();n.position.x=a.left+a.width/2-e/2,n.position.y=-a.top-a.height/2+t/2,i.uniforms.uRect.value.set(a.left/e,1-(a.top+a.height)/t,a.width/e,a.height/t)})}resize(){let e=this.sizes.width*y*2;this.imgsStore.forEach(({mesh:t,item:n,material:r})=>{let i=n.getBoundingClientRect();r.uniforms.uItemRes.value.set(i.width,i.height),r.uniforms.uQuadScale.value.set((i.width+e)/i.width,(i.height+e)/i.height),t.scale.set(i.width+e,i.height+e,1)}),this.setPosition()}updateFlowmap(){this.flowMoved||(this.flowmap.mouse.set(-1,-1),this.flowVelocity.set(0,0)),this.flowMoved=!1,this.flowmap.velocity.lerp(this.flowVelocity,this.flowVelocity.len()?.5:.1),this.flowmap.update()}update(){this.offset.x+=(this.mouse.x-this.offset.x)*.1,this.offset.y+=(this.mouse.y-this.offset.y)*.1,this.offsetQuickX((this.mouse.x-this.offset.x)*.09),this.offsetQuickY(-(this.mouse.y-this.offset.y)*.09);let e=Number(this.params.mode);this.gl.fluid.velocityDye=e===7,e===8&&this.updateFlowmap();let t=this.program.uniforms;t.uOffset.value.set(this.outputOffset.x,this.outputOffset.y),t.uDye.value=this.gl.fluidTexture,t.uVelocity.value=this.gl.fluidVelocity,t.uMode.value=e,b.forEach(e=>t[x(e)].value=this.params[e])}destroy(){this.gl.fluid.velocityDye=!1,this.imgsStore.forEach(({mesh:e})=>{e.setParent(null),e.geometry.remove()}),this.program.remove()}},C=class extends d{constructor(e,t,n){super(),this.app=e,this.gl=t,this.ctx=this.gl.ctx,this.main=n,this.params={...p},this.loaded=!1,this.load()}load(){this.items=this.main.querySelectorAll(`.lab_img`),this.resources=new u(f(this.items),this.ctx),this.resources.on(`ready`,()=>this.init())}init(){this.images=new S(this.app,this.main,this.gl,this.resources,this.items,this.params),this.loaded=!0,this.trigger(`loaded`),this.gl.loaded=!0}update(){this.loaded&&this.images.update()}setScroll(){this.loaded&&this.images.setPosition()}onMouseMove(e){this.loaded&&this.images.onMouseMove(e)}resize(){this.loaded&&this.images.resize()}alwaysResize(){}resizeToMobile(){}resizeFromMobile(){}destroy(){this.loaded&&this.images.destroy(),this.loaded=!1}};export{C as default};