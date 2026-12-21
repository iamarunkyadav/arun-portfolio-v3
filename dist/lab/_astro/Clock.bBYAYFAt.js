import{t as e}from"./Renderer.X5dkpSHb.js";import{d as t,n,t as r}from"./Texture.XDTYAOG1.js";import{t as i}from"./Geometry.CHd4cJJR.js";import{t as a}from"./Triangle.Cal7tHcB.js";import{t as o}from"./RenderTarget.DGcWpgFV.js";import{t as s}from"./Vec2.BaQWhCpd.js";import{t as c}from"./Vec4.Bcp8ecVo.js";import{t as l}from"./fluid.By1jK6PX.js";var u=[`#bce6fa`,`#fa8e66`,`#f3bd77`,`#c4f041`,`#aac2aa`,`#e0f661`],d={timeScale:11,count:84,countMobile:84,size:.07,sizeVariance:.1,drawScale:1,gravity:2e3,wind:.3,sweep:1.45,sweepAll:!1,relax:.7,contactDamping:6,contactFriction:.5,spin:1.5,spinDrag:3.2,spinContactDrag:7,maxSpin:11,sleep:14,jitter:0,drag:1.5,restitution:.24,friction:.23,maxSpeed:1350,rim:.498,handWidth:1,handBand:0,pushLimit:150,pointerRadius:.22,pointerPush:0,pointerSweep:0,fluidForce:30,fluidSplat:2500,fluidRadius:.8,fluidCurl:14,fluidFade:.95},f={hour:.55,minute:.68,second:.86},p={square:`M0,0 H100 V100 H0 Z`,scoopBr:`M0,0 H100 V50 C72.39,50 50,72.39 50,100 H0 Z`,scoopBl:`M0,0 H100 V100 H50 C50,72.39 27.61,50 0,50 Z`,scoopTr:`M0,0 H50 C50,27.61 72.39,50 100,50 V100 H0 Z`,scoopTl:`M50,0 H100 V100 H0 V50 C27.61,50 50,27.61 50,0 Z`,circle:`M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z`,diamond:`M50,0 L100,50 L50,100 L0,50 Z`,triTl:`M0,0 H100 L0,100 Z`,triTr:`M0,0 H100 V100 Z`,triBr:`M100,0 V100 H0 Z`,triBl:`M0,0 V100 H100 Z`,arch:`M0,100 V50 C0,22.39 22.39,0 50,0 C77.61,0 100,22.39 100,50 V100 Z`,leaf:`M100,0 C44.77,0 0,44.77 0,100 C55.23,100 100,55.23 100,0 Z`,quarter:`M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z`};Object.keys(p);var m={square:8,circle:2,scoopBr:1,scoopBl:1,scoopTr:1,scoopTl:1,diamond:1,triTl:1,triTr:1,triBr:1,triBl:1,arch:1,leaf:1,quarter:1},h=Object.keys(p),g=Math.ceil(h.length/4);function _(e=128){let t=document.createElement(`canvas`);t.width=4*e,t.height=g*e;let n=t.getContext(`2d`),r=e*.02;return h.forEach((t,i)=>{let a=i%4,o=Math.floor(i/4);n.save(),n.translate(a*e+r,o*e+r),n.scale((e-r*2)/100,(e-r*2)/100),n.fillStyle=`#fff`,n.fill(new Path2D(p[t])),n.restore()}),{canvas:t,cols:4,rows:g,count:h.length,cell:e}}var v=h.map(e=>m[e]??1),y=v.reduce((e,t)=>e+t,0),b=()=>{let e=Math.random()*y;for(let t=0;t<v.length;t++)if(e-=v[t],e<0)return t;return v.length-1};function x(e,t,n,r){let i=new Float32Array(e*4),a=t*n.size*.5;for(let t=0;t<e;t++)i[t*4]=b(),i[t*4+1]=a*(1+(Math.random()*2-1)*n.sizeVariance),i[t*4+2]=t%r,i[t*4+3]=Math.random();return i}function S(e,t,n,r){let i=new Float32Array(e*4),a=t/2,o=t*r.rim,s=0;for(let t=0;t<e;t++)s=Math.max(s,n[t*4+1]);let c=s*2.15,l=0;for(let r=o*.1+s;l<e&&r<t;r+=c){let u=(Math.random()-.5)*c*.5;for(let d=s+u;l<e&&d<t;d+=c){let e=n[l*4+1];Math.hypot(d-a,r-a)>o-e||(i[l*4]=d+(Math.random()-.5)*c*.2,i[l*4+1]=r+(Math.random()-.5)*c*.2,l++)}}for(;l<e;l++)i[l*4]=a+(Math.random()-.5)*t*.5,i[l*4+1]=t*.15+Math.random()*t*.3;return i}function C(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4]=Math.random()*Math.PI*2;return t}var w=`#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,T=`#version 300 es
precision highp float;
precision highp sampler2D;

uniform sampler2D uState;
uniform sampler2D uRot;
uniform sampler2D uMeta;
uniform int uCount;
uniform float uT;
uniform float uSize;
uniform float uDt;
uniform float uFrame;
uniform float uGravity;
uniform float uWind;
uniform float uSweep;
uniform float uRelax;
uniform float uContactDamping;
uniform float uContactFriction;
uniform float uSpin;
uniform float uSpinDrag;
uniform float uSpinContactDrag;
uniform float uMaxSpin;
uniform float uSleep;
uniform float uJitter;
uniform float uDrag;
uniform float uRestitution;
uniform float uFriction;
uniform float uMaxSpeed;
uniform float uRim;
uniform float uHandWidth;
uniform float uHandBand;
uniform vec4 uSecond;
uniform vec4 uMinute;
uniform vec4 uHour;
uniform vec4 uPointer;
uniform vec4 uPointerFx;
uniform sampler2D uFluid;
uniform vec4 uFluidFx;
uniform float uPushLimit;

layout(location = 0) out vec4 outState;
layout(location = 1) out vec4 outSpin;

const float PI = 3.141592653589793;
const int MAX_PAIRS = 2048;

uint hashU(uint x)
{
    x ^= x >> 16u;
    x *= 0x7feb352du;
    x ^= x >> 15u;
    x *= 0x846ca68bu;
    x ^= x >> 16u;
    return x;
}

vec2 hash2(uint i, uint seed)
{
    uint h = hashU(i * 747796405u + seed * 2891336453u);
    uint k = hashU(h ^ 0x9e3779b9u);
    return vec2(float(h & 0x00ffffffu), float(k & 0x00ffffffu)) / 16777216.0;
}

void hand(vec4 h, vec2 c, float sweep, float w, float band, float r, inout vec2 p, inout vec2 v, inout float av)
{
    if (h.w < 0.5) return;

    vec2 dh = vec2(sin(h.x), -cos(h.x));
    vec2 th = vec2(cos(h.x), sin(h.x));
    vec2 rv = p - c;
    float s = dot(rv, dh);
    if (s <= 0.0 || s >= h.z) return;

    vec2 q = rv - s * dh;
    float n = length(q);
    if (n >= w + band) return;

    float side = dot(q, th) >= 0.0 ? 1.0 : -1.0;
    float u = h.y * s;
    float k = sweep * clamp(1.0 - (n - w) / max(band, 1e-3), 0.0, 1.0);

    if (side > 0.0)
    {
        float vt = dot(v, th);
        if (vt < u)
        {
            v += th * (u - vt) * k;
            av += (u - vt) * k * 0.5 / r;
        }
    }

    v += th * side * 7200.0 * uDt * k;
}

void clear(vec4 h, vec2 c, float w, inout vec2 p)
{
    if (h.w < 0.5) return;

    vec2 dh = vec2(sin(h.x), -cos(h.x));
    vec2 th = vec2(cos(h.x), sin(h.x));
    vec2 rv = p - c;
    float s = dot(rv, dh);
    if (s <= 0.0 || s >= h.z) return;

    vec2 q = rv - s * dh;
    if (length(q) >= w) return;

    float side = dot(q, th) >= 0.0 ? 1.0 : -1.0;
    p = c + dh * s + th * side * w;
}

void main()
{
    ivec2 coord = ivec2(gl_FragCoord.xy);
    int T = int(uT + 0.5);
    int i = coord.y * T + coord.x;
    uint id = uint(i);
    uint frame = uint(uFrame);

    vec4 s = texelFetch(uState, coord, 0);
    vec2 rot = texelFetch(uRot, coord, 0).xy;
    float ri = max(texelFetch(uMeta, coord, 0).y, 1e-3);

    if (i >= uCount)
    {
        outState = s;
        outSpin = vec4(rot, 0.0, 0.0);
        return;
    }

    vec2 p = s.xy;
    vec2 v = s.zw;
    float ang = rot.x;
    float av = rot.y;

    float dt = uDt;
    vec2 c = vec2(uSize * 0.5);
    float R = uSize * uRim;

    vec2 rv = p - c;
    float r = max(length(rv), 1e-3);
    float phi = atan(rv.x, -rv.y);
    vec2 tcw = vec2(cos(phi), sin(phi));

    vec2 a = vec2(0.0, uGravity);

    float wd = mod(phi - uSecond.x + PI, 2.0 * PI) - PI;
    float angular = 0.12 + 0.88 * pow(1.0 - abs(wd) / PI, 3.0);
    a += tcw * 600.0 * uWind * angular * clamp(r / R, 0.2, 1.0);

    float angAcc = 0.0;
    float contacts = 0.0;
    a += uJitter * (hash2(id, frame) * 2.0 - 1.0);

    if (uPointerFx.w > 0.5)
    {
        vec2 dv = p - uPointer.xy;
        float pd = length(dv);
        float Rp = uSize * uPointerFx.x;
        if (pd < Rp)
        {
            float f = pow(1.0 - pd / Rp, 2.0);
            vec2 dir = dv / max(pd, 1e-5);
            if (pd < 1.0)
            {
                float rnd = hash2(id, frame + 5501u).x * 2.0 * PI;
                dir = vec2(cos(rnd), sin(rnd));
            }
            a += dir * uPointerFx.y * f;

            float ps = length(uPointer.zw);
            if (ps > 1e-4) a += (uPointer.zw / ps) * uPointerFx.z * min(ps, 3.0) * f;
        }
    }

    if (uFluidFx.y > 0.5)
    {
        vec2 fv = texture(uFluid, vec2(p.x / uSize, 1.0 - p.y / uSize)).xy;
        a += vec2(fv.x, -fv.y) * (uSize / uFluidFx.z) * uFluidFx.x;
    }

    v *= exp(-uDrag * dt);
    v += a * dt;
    av *= exp(-uSpinDrag * dt);

    hand(uSecond, c, uSweep, uHandWidth + ri, uHandBand, ri, p, v, av);
    hand(uMinute, c, uSweep, uHandWidth + ri, uHandBand, ri, p, v, av);
    hand(uHour, c, uSweep, uHandWidth + ri, uHandBand, ri, p, v, av);

    vec2 pOld = s.xy;
    vec2 pPred = p + v * dt;
    vec2 corr = vec2(0.0);
    for (int j = 0; j < MAX_PAIRS; j++)
    {
        if (j >= uCount) break;
        if (j == i) continue;

        ivec2 jc = ivec2(j % T, j / T);
        vec4 sj = texelFetch(uState, jc, 0);
        float rj = texelFetch(uMeta, jc, 0).y;

        vec2 dv = pPred - sj.xy;
        float d = length(dv);
        float rr = ri + rj;
        if (d >= rr || d <= 1e-4) continue;

        vec2 n = dv / d;
        corr += n * (rr - d) * 0.5;

        vec2 vrel = v - sj.zw;
        vec2 vt = vrel - n * dot(vrel, n);
        corr -= vt * dt * uContactFriction * 0.5;

        float slip = n.x * vt.y - n.y * vt.x;
        angAcc += -slip / ri * uSpin;
        contacts += 1.0;
    }

    
    vec2 push = corr * uRelax / max(dt, 1e-4);
    float pushSpeed = length(push);
    p = pPred + corr * uRelax;
    v = (pPred - pOld) / max(dt, 1e-4) + (pushSpeed > uPushLimit ? push * (uPushLimit / pushSpeed) : push);
    av += angAcc * dt;
    if (contacts > 0.0)
    {
        v *= exp(-uContactDamping * dt);
        av *= exp(-uSpinContactDrag * dt);
        if (length(v) < uSleep)
        {
            v = vec2(0.0);
            av = 0.0;
        }
    }
    ang += av * dt;

    clear(uSecond, c, uHandWidth + ri, p);
    clear(uMinute, c, uHandWidth + ri, p);
    clear(uHour, c, uHandWidth + ri, p);

    float lim = R - ri;
    vec2 rv2 = p - c;
    float r2 = length(rv2);
    if (r2 > lim)
    {
        vec2 rh = rv2 / max(r2, 1e-5);
        p = c + rh * lim;
        float vr = dot(v, rh);
        if (vr > 0.0) v -= (1.0 + uRestitution) * vr * rh;
        vec2 vrad = rh * dot(v, rh);
        v = vrad + (v - vrad) * (1.0 - 0.5 * uFriction);
        av = dot(v, vec2(-rh.y, rh.x)) / ri;
    }

    av = clamp(av, -uMaxSpin, uMaxSpin);

    float sp = length(v);
    if (sp > uMaxSpeed) v = v / sp * uMaxSpeed;

    if (!(dot(p, p) < 1e12) || !(dot(v, v) < 1e12) || !(abs(ang) < 1e12) || !(abs(av) < 1e12))
    {
        vec2 rs = hash2(id, frame + 9871u);
        p = vec2(c.x + (rs.x - 0.5) * uSize * 0.5, uSize * 0.15 + rs.y * uSize * 0.3);
        v = vec2(0.0);
        av = 0.0;
        ang = 0.0;
    }

    outState = vec4(p, v);
    outSpin = vec4(ang, av, 0.0, 0.0);
}`,E=`#version 300 es
precision highp float;
precision highp sampler2D;

in vec2 position;
in vec2 uv;
in float aIndex;

uniform sampler2D uState;
uniform sampler2D uRot;
uniform sampler2D uMeta;
uniform float uT;
uniform float uSize;
uniform float uDrawScale;
uniform vec2 uAtlasGrid;
uniform vec3 uPalette[6];

out vec2 vUv;
out vec3 vColor;

void main()
{
    int T = int(uT + 0.5);
    int i = int(aIndex);
    ivec2 coord = ivec2(i % T, i / T);

    vec2 p = texelFetch(uState, coord, 0).xy;
    float ang = texelFetch(uRot, coord, 0).x;
    vec4 meta = texelFetch(uMeta, coord, 0);

    float hs = meta.y * uDrawScale;
    float sa = sin(ang);
    float ca = cos(ang);
    vec2 corner = vec2(position.x * ca - position.y * sa, position.x * sa + position.y * ca) * hs;
    vec2 world = p + corner;

    gl_Position = vec4(2.0 * world.x / uSize - 1.0, 1.0 - 2.0 * world.y / uSize, 0.0, 1.0);

    float sh = floor(meta.x + 0.5);
    float col = mod(sh, uAtlasGrid.x);
    float row = floor(sh / uAtlasGrid.x);
    vUv = vec2((col + uv.x) / uAtlasGrid.x, 1.0 - (row + uv.y) / uAtlasGrid.y);
    vColor = uPalette[int(meta.z + 0.5) % 6];
}`,D=`#version 300 es
precision highp float;
precision highp sampler2D;

in vec2 vUv;
in vec3 vColor;

uniform sampler2D uAtlas;

out vec4 fragColor;

void main()
{
    float alpha = texture(uAtlas, vUv).a;
    if (alpha < 0.01) discard;

    fragColor = vec4(vColor * alpha, alpha);
}`,O=new Float32Array([-1,-1,1,-1,1,1,-1,1]),k=new Float32Array([0,0,1,0,1,1,0,1]),A=new Uint16Array([0,1,2,0,2,3]);function j(e){let t=1;for(;t*t<e;)t*=2;return t}function M(e){let t=parseInt(e.replace(`#`,``),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var N=class{constructor(e,{size:t,dpr:n,count:r,palette:i,atlas:a,params:o}){this.canvas=e,this.size=t,this.dpr=n,this.count=Math.max(1,Math.floor(r)),this.atlas=a,this.params=o,this.paletteCount=i.length,this.palette=[];for(let e=0;e<6;e++)this.palette.push(...M(i[e%i.length]));this.frame=0,this.ready=!1,this.destroyed=!1}async init(){try{let t=Math.round(this.size*this.dpr);return this.renderer=new e({canvas:this.canvas,webgl:2,alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,dpr:1,width:t,height:t}),this.gl=this.renderer.gl,this.canvas.style.removeProperty(`width`),this.canvas.style.removeProperty(`height`),!this.renderer.isWebgl2||!this.renderer.getExtension(`EXT_color_buffer_float`)||(this.gl.clearColor(0,0,0,0),this.T=j(this.count),this.read=this.createTarget(),this.write=this.createTarget(),!this.isComplete(this.read)||!this.isComplete(this.write))?!1:(this.metaTexture=this.createDataTexture(),this.atlasTexture=new r(this.gl,{image:this.atlas.canvas,generateMipmaps:!0,minFilter:this.gl.LINEAR_MIPMAP_LINEAR,magFilter:this.gl.LINEAR,premultiplyAlpha:!0}),this.fluid=new l({sizes:{width:1,height:1}},{renderer:{instance:this.renderer}}),this.createUniforms(),this.createPasses(),this.respawn(),this.ready=!0,!0)}catch(e){return console.warn(`[Clock] webgl backend init failed`,e),!1}}createTarget(){return new o(this.gl,{width:this.T,height:this.T,color:2,type:this.gl.FLOAT,format:this.gl.RGBA,internalFormat:this.gl.RGBA32F,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,depth:!1,stencil:!1})}createDataTexture(){return new r(this.gl,{image:new Float32Array(this.T*this.T*4),width:this.T,height:this.T,type:this.gl.FLOAT,format:this.gl.RGBA,internalFormat:this.gl.RGBA32F,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,generateMipmaps:!1,flipY:!1})}isComplete(e){this.renderer.bindFramebuffer(e);let t=this.gl.checkFramebufferStatus(this.gl.FRAMEBUFFER);return this.renderer.bindFramebuffer(),t===this.gl.FRAMEBUFFER_COMPLETE}createUniforms(){this.u={uState:{value:this.read.textures[0]},uRot:{value:this.read.textures[1]},uMeta:{value:this.metaTexture},uAtlas:{value:this.atlasTexture},uAtlasGrid:{value:new s(this.atlas.cols,this.atlas.rows)},uPalette:{value:this.palette},uCount:{value:this.count},uT:{value:this.T},uSize:{value:this.size},uDrawScale:{value:1},uDt:{value:0},uFrame:{value:0},uGravity:{value:0},uWind:{value:0},uSweep:{value:0},uRelax:{value:.6},uContactDamping:{value:0},uContactFriction:{value:0},uSpin:{value:0},uSpinDrag:{value:0},uSpinContactDrag:{value:0},uMaxSpin:{value:15},uSleep:{value:10},uJitter:{value:0},uDrag:{value:0},uRestitution:{value:0},uFriction:{value:0},uMaxSpeed:{value:0},uRim:{value:.485},uHandWidth:{value:4},uHandBand:{value:14},uSecond:{value:new c},uMinute:{value:new c},uHour:{value:new c},uPointer:{value:new c},uPointerFx:{value:new c},uFluid:{value:this.fluid.velocity.read.texture},uFluidFx:{value:new c},uPushLimit:{value:this.params.pushLimit}}}createPasses(){let e=this.gl,r=this.u;this.simProgram=new t(e,{vertex:w,fragment:T,uniforms:{uState:r.uState,uRot:r.uRot,uMeta:r.uMeta,uCount:r.uCount,uT:r.uT,uSize:r.uSize,uDt:r.uDt,uFrame:r.uFrame,uGravity:r.uGravity,uWind:r.uWind,uSweep:r.uSweep,uRelax:r.uRelax,uContactDamping:r.uContactDamping,uContactFriction:r.uContactFriction,uSpin:r.uSpin,uSpinDrag:r.uSpinDrag,uSpinContactDrag:r.uSpinContactDrag,uMaxSpin:r.uMaxSpin,uSleep:r.uSleep,uJitter:r.uJitter,uDrag:r.uDrag,uRestitution:r.uRestitution,uFriction:r.uFriction,uMaxSpeed:r.uMaxSpeed,uRim:r.uRim,uHandWidth:r.uHandWidth,uHandBand:r.uHandBand,uSecond:r.uSecond,uMinute:r.uMinute,uHour:r.uHour,uPointer:r.uPointer,uPointerFx:r.uPointerFx,uFluid:r.uFluid,uFluidFx:r.uFluidFx,uPushLimit:r.uPushLimit},depthTest:!1,depthWrite:!1}),this.simMesh=new n(e,{geometry:new a(e),program:this.simProgram,frustumCulled:!1}),this.shapeProgram=new t(e,{vertex:E,fragment:D,uniforms:{uState:r.uState,uRot:r.uRot,uMeta:r.uMeta,uAtlas:r.uAtlas,uAtlasGrid:r.uAtlasGrid,uPalette:r.uPalette,uT:r.uT,uSize:r.uSize,uDrawScale:r.uDrawScale},depthTest:!1,depthWrite:!1,cullFace:null}),this.shapeProgram.setBlendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),this.shapeProgram.transparent=!0,this.quad=this.createQuad(),this.shapeMesh=new n(e,{geometry:this.quad,program:this.shapeProgram,frustumCulled:!1})}createQuad(){let e=new Float32Array(this.count);for(let t=0;t<this.count;t++)e[t]=t;return new i(this.gl,{position:{size:2,data:O},uv:{size:2,data:k},index:{size:1,data:A},aIndex:{size:1,data:e,instanced:1}})}respawn(){if(this.destroyed||!this.u)return;let e=x(this.count,this.size,this.params,this.paletteCount),t=[e,S(this.count,this.size,e,this.params),C(this.count)].map(e=>{let t=new Float32Array(this.T*this.T*4);return t.set(e.subarray(0,Math.min(e.length,t.length))),t});this.upload(this.metaTexture,t[0]);for(let e of[this.read,this.write])this.upload(e.textures[0],t[1]),this.upload(e.textures[1],t[2]);this.frame=0,this.u.uState.value=this.read.textures[0],this.u.uRot.value=this.read.textures[1]}upload(e,t){e.image=t,e.needsUpdate=!0,e.update()}step(e,{hands:t,pointer:n,params:r,fluid:i,steps:a=1}){if(!this.ready||this.destroyed)return;this.stepFluid(i?.dt??e,i,r);let o=this.u;this.frame=(this.frame+1)%65536,o.uDt.value=e,o.uFrame.value=this.frame,o.uSize.value=this.size,o.uT.value=this.T,o.uCount.value=this.count,o.uGravity.value=r.gravity,o.uWind.value=r.wind,o.uSweep.value=r.sweep,o.uRelax.value=r.relax,o.uContactDamping.value=r.contactDamping,o.uContactFriction.value=r.contactFriction,o.uSpin.value=r.spin,o.uSpinDrag.value=r.spinDrag,o.uSpinContactDrag.value=r.spinContactDrag,o.uMaxSpin.value=r.maxSpin,o.uSleep.value=r.sleep,o.uJitter.value=r.jitter,o.uDrag.value=r.drag,o.uRestitution.value=r.restitution,o.uFriction.value=r.friction,o.uMaxSpeed.value=r.maxSpeed,o.uRim.value=r.rim,o.uHandWidth.value=r.handWidth,o.uHandBand.value=r.handBand,o.uPushLimit.value=r.pushLimit;let s=this.size*.5,c=+!!r.sweepAll;o.uSecond.value.set(t.second.angle,t.second.omega,t.second.length*s,1),o.uMinute.value.set(t.minute.angle,t.minute.omega,t.minute.length*s,c),o.uHour.value.set(t.hour.angle,t.hour.omega,t.hour.length*s,c),o.uPointer.value.set(n.x,n.y,n.vx,n.vy),o.uPointerFx.value.set(r.pointerRadius,r.pointerPush,r.pointerSweep,+!!n.active),o.uFluid.value=this.fluid.velocity.read.texture,o.uFluidFx.value.set(r.fluidForce,+!!i?.active,this.fluid.params.simRes,0);for(let e=0;e<a;e++){o.uState.value=this.read.textures[0],o.uRot.value=this.read.textures[1],this.renderer.render({scene:this.simMesh,target:this.write,clear:!1});let e=this.read;this.read=this.write,this.write=e}}stepFluid(e,t,n){let r=this.fluid;t?.splat&&r.splats.push(t.splat),t?.active&&(r.params.radius=n.fluidRadius,r.params.velocityDissipation=n.fluidFade,r.vorticityPass.program.uniforms.curl.value=n.fluidCurl,r.vorticityPass.program.uniforms.dt.value=e,r.advectionPass.program.uniforms.dt.value=e,r.simulate())}render(){this.ready&&!this.destroyed&&(this.u.uState.value=this.read.textures[0],this.u.uRot.value=this.read.textures[1],this.u.uSize.value=this.size,this.u.uDrawScale.value=this.params.drawScale,this.renderer.render({scene:this.shapeMesh,clear:!0}))}setCount(e){if(!this.ready||this.destroyed)return;this.count=Math.max(1,Math.floor(e)),this.u.uCount.value=this.count;let t=j(this.count);t!==this.T&&(this.T=t,this.u.uT.value=t,this.disposeTarget(this.read),this.disposeTarget(this.write),this.gl.deleteTexture(this.metaTexture.texture),this.read=this.createTarget(),this.write=this.createTarget(),this.metaTexture=this.createDataTexture(),this.u.uMeta.value=this.metaTexture,!this.isComplete(this.read)||!this.isComplete(this.write))?this.ready=!1:(this.quad.remove(),this.quad=this.createQuad(),this.shapeMesh.geometry=this.quad,this.respawn())}resize(e,t){if(!this.ready||this.destroyed)return;this.size=e,this.dpr=t;let n=Math.round(e*t);this.canvas.width=n,this.canvas.height=n,this.renderer.width=n,this.renderer.height=n,this.renderer.dpr=1,this.u.uSize.value=e}disposeTarget(e){if(e){this.gl.deleteFramebuffer(e.buffer);for(let t of e.textures)this.gl.deleteTexture(t.texture)}}destroy(){this.destroyed||(this.destroyed=!0,this.ready=!1,this.gl&&(this.simMesh?.geometry.remove(),this.quad?.remove(),this.simProgram?.remove(),this.shapeProgram?.remove(),this.disposeTarget(this.read),this.disposeTarget(this.write),this.metaTexture&&this.gl.deleteTexture(this.metaTexture.texture),this.atlasTexture&&this.gl.deleteTexture(this.atlasTexture.texture),this.fluid?.destroy(),this.renderer.getExtension(`WEBGL_lose_context`)?.loseContext()))}},P=2500,F=1024,I=1/240,L=8,R=class{constructor(e,t){this.instance=e,this.app=t,this.destroyed=!1,this.mobile=this.app.sizes.width<=1024,this.canvas=this.instance.querySelector(`.clock_canvas`),this.handEls={hour:this.instance.querySelector(`.clock_hand--hour`),minute:this.instance.querySelector(`.clock_hand--minute`),second:this.instance.querySelector(`.clock_hand--second`)},this.params={...d,count:this.mobile?d.countMobile:d.count},this.clockMs=Date.now(),this.hands={};for(let e of Object.keys(f))this.hands[e]={angle:0,omega:0,length:f[e]};this.pointer={x:0,y:0,vx:0,vy:0,t:0,active:!1},this.fluid={last:null,splat:null,input:-1/0},this.inView=!1,this.backend=null,this.updateHands(0),this.app.on(`destroy.loopsiiClock`,()=>this.destroy()),this.init()}async init(){this.size=this.instance.clientWidth||460,this.dpr=this.pixelRatio();let e=this.size*this.params.size*this.dpr;this.atlas=_(Math.round(Math.min(128,Math.max(48,e*2))));let t=new N(this.canvas,{size:this.size,dpr:this.dpr,count:this.params.count,palette:u,atlas:this.atlas,params:this.params});!await t.init()||this.destroyed?t.destroy():(this.backend=t,this.warm(),this.mobile||(this.onPointerMove=e=>this.move(e),window.addEventListener(`pointermove`,this.onPointerMove,{passive:!0})),this.observer=new IntersectionObserver(e=>this.inView=e[0].isIntersecting,{rootMargin:`15%`}),this.observer.observe(this.instance),this.app.on(`tick.loopsiiClock`,()=>this.update()),this.app.on(`resize.loopsiiClock`,()=>this.resize()))}warm(){let e={splat:null,active:!0,dt:I};this.backend.step(I,{hands:this.hands,pointer:this.pointer,params:this.params,fluid:e,steps:1}),this.backend.render()}move(e){let t=this.instance.getBoundingClientRect(),n=performance.now(),r=Math.min(n-this.pointer.t,100),i=e.clientX-t.left,a=e.clientY-t.top;this.pointer.t>0&&r>0&&(this.pointer.vx=(i-this.pointer.x)/r,this.pointer.vy=(a-this.pointer.y)/r),this.pointer.x=i,this.pointer.y=a,this.pointer.t=n,this.pointer.active=!0,this.feedFluid(i,a,n)}feedFluid(e,t,n){let r=this.fluid;if(e<0||t<0||e>this.size||t>this.size){r.last=null;return}let i=e/this.size,a=1-t/this.size;if(r.last){let e=this.params.fluidSplat;r.splat={x:i,y:a,dx:(r.splat?.dx??0)+(i-r.last.x)*e,dy:(r.splat?.dy??0)+(a-r.last.y)*e},r.input=n}r.last={x:i,y:a}}update(){if(this.destroyed||!this.backend||!this.inView)return;let e=Math.min(this.app.time?.delta??16.666,33)/1e3;this.clockMs+=e*1e3*this.params.timeScale,this.updateHands(e),this.simTime=Math.min((this.simTime??0)+e,I*L);let t=Math.floor(this.simTime/I);this.simTime-=t*I;let n={splat:this.fluid.splat,active:performance.now()-this.fluid.input<P,dt:e};this.fluid.splat=null,this.backend.step(I,{hands:this.hands,pointer:this.pointer,params:this.params,fluid:n,steps:t}),this.backend.render(),this.pointer.vx*=.85,this.pointer.vy*=.85}updateHands(e){let t=new Date(this.clockMs),n=t.getSeconds()+t.getMilliseconds()/1e3,r=t.getMinutes()+n/60,i=t.getHours()%12+r/60,a=this.params.timeScale;this.setHand(`second`,n/60*Math.PI*2,Math.PI*2/60*a),this.setHand(`minute`,r/60*Math.PI*2,Math.PI*2/3600*a),this.setHand(`hour`,i/12*Math.PI*2,Math.PI*2/43200*a)}setHand(e,t,n){let r=this.hands[e];r.angle=t,r.omega=n;let i=this.handEls[e];i&&(i.style.transform=`translateX(-50%) rotate(${t}rad)`)}resize(){if(this.destroyed||!this.backend)return;let e=this.instance.clientWidth;!e||Math.abs(e-this.size)<2||(this.size=e,this.dpr=this.pixelRatio(),this.backend.resize(this.size,this.dpr))}pixelRatio(){return Math.min(window.devicePixelRatio||1,1.5,F/this.size)}destroy(){this.destroyed||(this.destroyed=!0,this.observer?.disconnect(),this.onPointerMove&&window.removeEventListener(`pointermove`,this.onPointerMove),this.app.off(`tick.loopsiiClock`),this.app.off(`resize.loopsiiClock`),this.app.off(`destroy.loopsiiClock`),this.backend?.destroy(),this.backend=null)}};export{R as default};