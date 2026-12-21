import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,f as r,n as i,r as a,t as o}from"./Texture.XDTYAOG1.js";import{t as s}from"./Geometry.CHd4cJJR.js";import{t as c}from"./RenderTarget.DGcWpgFV.js";import{t as l}from"./Triangle.Cal7tHcB.js";import{t as u}from"./Vec2.BaQWhCpd.js";import{t as d}from"./Color.xVu7ktDx.js";import{t as f}from"./gsap.DLtO1XXh.js";var p=`#version 300 es

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uSize;
uniform vec2 uDir;
uniform float uFold;
uniform float uRadius;
uniform vec4 uProfile[128];
uniform float uProfileLength;
uniform float uTaper;
uniform float uTCorner;
uniform float uHalfFold;
uniform float uWave;
uniform float uWaveTime;
uniform float uArc;
uniform vec2 uEye;
uniform float uEyeZ;

out vec2 vUv;
out vec3 vNormal;
out float vS;
out vec2 vP;
out float vZ;
out vec2 vBase;

vec3 profile(float s)
{
    float x = sqrt(clamp(s / uProfileLength, 0.0, 1.0)) * 127.0;
    int i = int(floor(x));
    float f = x - float(i);
    return mix(uProfile[i].xyz, uProfile[min(i + 1, 127)].xyz, f);
}

void main()
{
    float s = position.x;
    float t = position.y;
    vec2 d = uDir;
    vec2 perp = vec2(-d.y, d.x);
    vec2 p = d * (uFold - s) + perp * t;

    vP = p;
    vUv = p / uSize + 0.5;
    vS = s;

    vec3 o = vec3(p, 0.0);
    vec2 tangent = vec2(1.0, 0.0);

    if(s > 0.0)
    {
        float along = (t - uTCorner) / max(uHalfFold, 1.0);
        float k = 1.0 + 3.0 * uTaper * min(1.0, along * along);
        vec3 prof = profile(s / k);
        prof.xy *= k;
        o.xy += d * (s - prof.x);
        o.z = prof.y;
        tangent = vec2(cos(prof.z), sin(prof.z));
    }

    vec3 normal = vec3(d * tangent.y, tangent.x);
    float lift = smoothstep(0.0, uRadius * 2.0, s);

    if(lift > 0.0 && (uWave > 0.0 || uArc > 0.0))
    {
        float k = 6.2832 / (uSize.x * 0.8);
        float phase = (t * 0.819 + s * 0.574) * k + uWaveTime;
        float wave = uWave * (sin(phase) + 0.35 * sin(phase * 2.7 + 1.3));
        float dwave = uWave * k * (cos(phase) + 0.945 * cos(phase * 2.7 + 1.3));
        float hx = uSize.x * 0.5;
        float arc = uArc * max(0.0, 1.0 - (t * t) / (hx * hx));
        float darc = abs(t) < hx ? uArc * (-2.0 * t) / (hx * hx) : 0.0;
        float x = clamp(s / (uRadius * 2.0), 0.0, 1.0);
        float dlift = 6.0 * x * (1.0 - x) / (uRadius * 2.0);
        float hs = dwave * 0.574 * lift + (wave + arc) * dlift;
        float ht = (dwave * 0.819 + darc) * lift;
        o.z += (wave + arc) * lift;
        
        normal = normalize(vec3(d * (tangent.y + hs) - perp * (ht * tangent.x), tangent.x));
    }

    vZ = o.z;
    vBase = d * uFold + perp * t;
    vNormal = normalize(mat3(modelMatrix) * normal);
    
    o.xy -= uEye * (o.z / uEyeZ);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(o, 1.0);
}`,m=`#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vNormal;
in float vS;
in vec2 vP;
in float vZ;
in vec2 vBase;

uniform sampler2D uMap;
uniform sampler2D uScene;
uniform vec3 uPageColor;
uniform sampler2D uPatch;
uniform vec4 uPatchRect;
uniform float uPatchOn;
uniform float uOverlap;
uniform float uDim;
uniform vec2 uSize;
uniform float uRadius;
uniform vec3 uBack;
uniform float uAutoBack;
uniform vec2 uCornerUv;
uniform float uBackContent;
uniform vec3 uLight;
uniform float uAmbient;
uniform float uWrap;
uniform float uSheen;
uniform float uRim;
uniform float uSky;
uniform float uOcclusion;
uniform float uEdge;
uniform float uGrain;
uniform float uAlpha;
uniform sampler2D uShade;
uniform float uOuterAmt;
uniform float uShadeTexel;
uniform vec2 uDir;
uniform float uDarkShade;

out vec4 fragColor;

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

vec3 toLinear(vec3 c)
{
    return pow(c, vec3(2.2));
}

vec3 toSrgb(vec3 c)
{
    return pow(max(c, 0.0), vec3(1.0 / 2.2));
}

vec3 page(vec2 uv)
{
    if(uPatchOn > 0.5 && all(greaterThanEqual(uv, uPatchRect.xy)) && all(lessThanEqual(uv, uPatchRect.zw))) return texture(uPatch, (uv - uPatchRect.xy) / (uPatchRect.zw - uPatchRect.xy)).rgb;
    vec4 scene = texture(uScene, uv);
    vec4 dom = texture(uMap, uv);
    return dom.rgb + (scene.rgb + uPageColor * (1.0 - scene.a)) * (1.0 - dom.a);
}

void main()
{
    bool front = gl_FrontFacing;
    bool flat_ = vS <= 0.0;

    vec2 inset = uSize * 0.5 - abs(vP);
    float edge = min(inset.x, inset.y);
    
    float cover = clamp(edge / max(fwidth(edge), 1e-3) + 0.5 + max(0.0, 2.0 - vZ), 0.0, 1.0);

    
    float alpha = uAlpha * cover;
    if(front && vS <= -uOverlap)
    {
        if(alpha * uDim <= 0.002) discard;
        fragColor = vec4(0.0, 0.0, 0.0, alpha * uDim);
        return;
    }
    if(alpha <= 0.002) discard;

    
    vec2 uv = clamp(vUv, 0.0, 1.0);
    vec3 tex = page(uv);

    
    vec3 back = uBack;
    if(uAutoBack > 0.5)
    {
        vec3 corner = page(uCornerUv);
        float lum = dot(corner, vec3(0.2126, 0.7152, 0.0722));
        back = lum < 0.5 ? min(corner + 0.05, 1.0) : corner * 0.93;
    }

    
    float receive = front ? 1.0 - smoothstep(0.0, uRadius, vS) : 0.0;
    vec2 beside = (vBase + uDir * uShadeTexel) / uSize + 0.5;
    float shadow = receive > 0.0 ? receive * texture(uShade, clamp(beside, 0.0, 1.0)).r * uOuterAmt : 0.0;

    if(front && flat_)
    {
        fragColor = vec4(tex * (1.0 - uDim) * (1.0 - shadow), 1.0) * alpha;
        return;
    }

    vec3 n = normalize(vNormal);
    if(!front) n = -n;

    vec3 L = normalize(uLight);
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 H = normalize(L + V);
    float diff = clamp((dot(n, L) + uWrap) / (1.0 + uWrap), 0.0, 1.0);
    float diffFlat = clamp((L.z + uWrap) / (1.0 + uWrap), 0.0, 1.0);
    float shade = mix(uAmbient, 1.0, diff) / mix(uAmbient, 1.0, diffFlat);
    float sky = 1.0 + uSky * n.y;
    
    float fresnel = pow(1.0 - max(dot(n, V), 0.0), 4.0);
    float spec = max(0.0, pow(max(dot(n, H), 0.0), 16.0) * uSheen * (0.6 + 2.0 * fresnel) - pow(max(H.z, 0.0), 16.0) * uSheen * 0.6);
    float rim = fresnel * uRim;
    float occlusion = 1.0 - uOcclusion * (1.0 - exp(-vS / (uRadius * 0.25))) * exp(-vS / (uRadius * 0.9));
    float tooth = 1.0 + (hash(floor(vP * 0.7)) - 0.5) * uGrain * smoothstep(0.0, uRadius, vS);

    
    vec3 base = front ? toLinear(tex * (1.0 - uDim)) : mix(toLinear(back), toLinear(tex), uBackContent);
    
    float gloss = front ? 0.3 : 1.0;
    
    float dark = 1.0 - smoothstep(0.0, 0.05, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    float turn = pow(1.0 - max(dot(n, V), 0.0), 1.5);
    vec3 lin = base * shade * sky * tooth * occlusion + vec3(spec + rim * (1.0 - 0.6 * dark)) * gloss + uDarkShade * dark * turn;
    vec3 col = toSrgb(lin) * (1.0 - shadow);
    if(!front) col += uEdge * (1.0 - smoothstep(0.0, 1.5 * max(fwidth(edge), 1e-3), edge));

    fragColor = vec4(col, 1.0) * alpha;
}`,h=`#version 300 es

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uSize;
uniform vec2 uDir;
uniform float uFold;
uniform float uRadius;
uniform vec4 uProfile[128];
uniform float uProfileLength;
uniform float uTaper;
uniform float uTCorner;
uniform float uHalfFold;
uniform float uWave;
uniform float uWaveTime;
uniform float uArc;
uniform vec2 uShadowDir;

out float vS;
out vec2 vP;
out float vZ;

vec3 profile(float s)
{
    float x = sqrt(clamp(s / uProfileLength, 0.0, 1.0)) * 127.0;
    int i = int(floor(x));
    float f = x - float(i);
    return mix(uProfile[i].xyz, uProfile[min(i + 1, 127)].xyz, f);
}

void main()
{
    float s = position.x;
    float t = position.y;
    vec2 d = uDir;
    vec2 perp = vec2(-d.y, d.x);
    vec2 p = d * (uFold - s) + perp * t;

    vP = p;
    vS = s;

    vec3 o = vec3(p, 0.0);

    if(s > 0.0)
    {
        float along = (t - uTCorner) / max(uHalfFold, 1.0);
        float k = 1.0 + 3.0 * uTaper * min(1.0, along * along);
        vec3 prof = profile(s / k);
        prof.xy *= k;
        o.xy += d * (s - prof.x);
        o.z = prof.y;
    }

    float lift = smoothstep(0.0, uRadius * 2.0, s);

    if(lift > 0.0 && (uWave > 0.0 || uArc > 0.0))
    {
        float k = 6.2832 / (uSize.x * 0.8);
        float phase = (t * 0.819 + s * 0.574) * k + uWaveTime;
        float hx = uSize.x * 0.5;
        o.z += (uWave * (sin(phase) + 0.35 * sin(phase * 2.7 + 1.3)) + uArc * max(0.0, 1.0 - (t * t) / (hx * hx))) * lift;
    }

    
    vZ = o.z;
    vec2 onPage = o.xy + o.z * vec2(uShadowDir.x, -uShadowDir.y);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(onPage, 0.0, 1.0);
}`,g=`#version 300 es
precision highp float;

in float vS;
in vec2 vP;
in float vZ;

uniform vec2 uSize;
uniform float uZScale;
uniform float uRadius;

out vec4 fragColor;

void main()
{
    vec2 inset = uSize * 0.5 - abs(vP);
    if(min(inset.x, inset.y) < 0.0) discard;

    
    if(vS <= uRadius) discard;

    
    fragColor = vec4(0.0, clamp(vZ / uZScale, 0.0, 1.0), 0.0, 0.0);
}`,_=`#version 300 es

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,v=`#version 300 es
precision highp float;

in vec2 vUv;

uniform sampler2D uMap;
uniform vec2 uStep;

out vec4 fragColor;

void main()
{
    vec2 m = texture(uMap, vUv).rg * 0.227027;
    m += (texture(uMap, vUv + uStep * 1.384615).rg + texture(uMap, vUv - uStep * 1.384615).rg) * 0.316216;
    m += (texture(uMap, vUv + uStep * 3.230769).rg + texture(uMap, vUv - uStep * 3.230769).rg) * 0.070270;
    fragColor = vec4(m, 0.0, 0.0);
}`,y=`#version 300 es
precision highp float;

in vec2 vUv;

uniform sampler2D uOuterMap;
uniform sampler2D uInnerMap;
uniform vec2 uTexel;
uniform float uTexelPx;
uniform float uZScale;
uniform float uReach;
uniform float uOuterSoft;
uniform float uOuterMin;
uniform float uInnerSoft;
uniform float uInnerMin;

out vec4 fragColor;

const vec2 DISK[16] = vec2[](
    vec2(-0.942, -0.399), vec2(0.946, -0.769), vec2(-0.094, -0.929), vec2(0.345, 0.294),
    vec2(-0.916, 0.458), vec2(-0.815, -0.879), vec2(-0.383, 0.277), vec2(0.975, 0.756),
    vec2(0.443, -0.975), vec2(0.537, -0.474), vec2(-0.265, -0.419), vec2(0.792, 0.191),
    vec2(-0.242, 0.997), vec2(-0.814, 0.914), vec2(0.200, 0.786), vec2(0.144, -0.141)
);

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

float shade(sampler2D map, float soft, float minRadius, mat2 turn)
{
    float search = clamp(soft * uZScale * 0.5 / uTexelPx, max(1.5, minRadius), 12.0);
    float sum = 0.0;
    float count = 0.0;
    for(int i = 0; i < 16; i++)
    {
        vec4 o = texture(map, vUv + turn * DISK[i] * search * uTexel);
        if(o.r < 0.5) { sum += o.g; count += 1.0; }
    }
    if(count < 0.5) return 0.0;

    float height = sum / count * uZScale;
    float radius = clamp(soft * height / uTexelPx, minRadius, search);
    float covered = 0.0;
    for(int i = 0; i < 16; i++) covered += step(texture(map, vUv + turn * DISK[i] * radius * uTexel).r, 0.5);
    return covered / 16.0 * exp(-height / uReach);
}

void main()
{
    
    float a = hash(gl_FragCoord.xy) * 6.2832;
    mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
    fragColor = vec4(shade(uOuterMap, uOuterSoft, uOuterMin, turn), shade(uInnerMap, uInnerSoft, uInnerMin, turn), 0.0, 0.0);
}`,b=`#version 300 es
precision highp float;

in vec2 vUv;

uniform sampler2D uMap;
uniform float uOuter;
uniform float uInner;
uniform vec2 uSize;
uniform vec2 uDir;
uniform float uFold;

out vec4 fragColor;

void main()
{
    
    vec2 m = texture(uMap, vUv).rg;
    float past = uFold - dot((vUv - 0.5) * uSize, uDir);
    float a = past > 0.0 ? m.g * uInner : m.r * uOuter;
    if(a <= 0.002) discard;
    fragColor = vec4(0.0, 0.0, 0.0, a);
}`,x=Math.PI/180,S=6.5,C=1500,w=3,T={rows:220,cols:96,angle:45,cameraZ:5340,bend:.9,back:`#f2f1ec`,autoBack:!0,backContent:.68,edge:.04,grain:.07,shadowReach:730,shadowSoft:.36,darkShade:.03,waveSpeed:2.2,holdAt:.3,clearance:60,restEdge:129,peekEdge:609,idleAt:.08,hoverAt:.2,zone:220,parallaxHover:180,parallaxOpen:90},E={idle:{lightX:-.37,lightY:-.35,lightZ:.59,ambient:.55,wrap:.4,sheen:.05,rim:.03,sky:.11,occlusion:.04},open:{lightX:-.5,lightY:-.33,lightZ:.6,ambient:.25,wrap:.35,sheen:.16,rim:.04,sky:.1,occlusion:.16}},D={rest:{radius:14,roll:180,drop:2.6,land:3,taper:.4,dim:0,wave:0,arc:0,light:0,outer:.27,outerSoft:3,outerBlur:49,outerX:0,outerY:0,inner:.73,innerSoft:3,innerBlur:12,innerX:.3,innerY:.45},peek:{radius:70,roll:145,drop:3.2,land:.5,taper:.5,dim:0,wave:0,arc:0,light:0,outer:.15,outerSoft:1.85,outerBlur:12,outerX:0,outerY:-.22,inner:.45,innerSoft:1,innerBlur:12,innerX:.3,innerY:.45},hold:{radius:384,roll:180,drop:3,land:5,taper:0,dim:.12,wave:3.5,arc:6.5,light:1,outer:.45,outerSoft:1,outerBlur:12,outerX:0,outerY:0,inner:.45,innerSoft:1,innerBlur:12,innerX:.83,innerY:-.55}},O=[`outer`,`outerSoft`,`outerBlur`,`outerX`,`outerY`,`inner`,`innerSoft`,`innerBlur`,`innerX`,`innerY`],k=class{constructor(e,t){this.app=e,this.sizes=e.sizes,this.time=e.time,this.canvas=t,this.params={...T},this.state={front:0,...D.rest},this.head={t:0},this.mix={alpha:1},this.eye=new u,this.glance=0,this.dir=new u,this.size=new u(1,1),this.extent=1,this.unit=1,this.clear=[],this.still=!1,this.waveTime=0,this.shown=!1,this.version=0,this.signature=``,this.setRenderer(),this.gl&&(this.setCamera(),this.setPrograms(),this.setMeshes(),this.setDirection(this.params.angle),this.resize(),this.build())}setRenderer(){try{this.renderer=new e({canvas:this.canvas,alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,dpr:this.sizes.pixelRatio,width:this.sizes.width,height:this.sizes.height})}catch(e){console.warn(`[Sheet] no WebGL context:`,e.message);return}this.gl=this.renderer.gl,this.gl.clearColor(0,0,0,0),this.scene=new a}setCamera(){this.camera=new t(this.gl,{fov:45,aspect:1,near:1,far:12e3}),this.camera.position.z=this.params.cameraZ}setPrograms(){let e=this.params;this.texture=new o(this.gl,{generateMipmaps:!1,minFilter:this.gl.LINEAR,magFilter:this.gl.LINEAR,premultiplyAlpha:!0}),this.sceneTexture=new o(this.gl,{generateMipmaps:!1,minFilter:this.gl.LINEAR,magFilter:this.gl.LINEAR,premultiplyAlpha:!0}),this.patch=new o(this.gl,{generateMipmaps:!1,minFilter:this.gl.LINEAR,magFilter:this.gl.LINEAR,premultiplyAlpha:!1}),this.lights={idle:{...E.idle},open:{...E.open}},this.light=new r(E.idle.lightX,E.idle.lightY,E.idle.lightZ),this.profile=Array(512).fill(0),this.curl={uSize:{value:this.size},uDir:{value:this.dir},uFold:{value:0},uRadius:{value:40},uProfile:{value:this.profile},uProfileLength:{value:1},uTaper:{value:1},uTCorner:{value:0},uHalfFold:{value:1},uWave:{value:0},uWaveTime:{value:0},uArc:{value:0}},this.program=new n(this.gl,{vertex:p,fragment:m,transparent:!0,depthTest:!1,depthWrite:!1,cullFace:!1,uniforms:{...this.curl,uMap:{value:this.texture},uScene:{value:this.sceneTexture},uPageColor:{value:new d(1,1,1)},uPatch:{value:this.patch},uPatchRect:{value:[0,0,0,0]},uPatchOn:{value:0},uEye:{value:this.eye},uEyeZ:{value:1},uShade:{value:null},uOuterAmt:{value:0},uShadeTexel:{value:S},uDarkShade:{value:e.darkShade},uOverlap:{value:w},uDim:{value:0},uBack:{value:new d(e.back)},uAutoBack:{value:+!!e.autoBack},uCornerUv:{value:new u(.97,.03)},uBackContent:{value:e.backContent},uLight:{value:this.light},uAmbient:{value:E.idle.ambient},uWrap:{value:E.idle.wrap},uSheen:{value:E.idle.sheen},uRim:{value:E.idle.rim},uSky:{value:E.idle.sky},uOcclusion:{value:E.idle.occlusion},uEdge:{value:e.edge},uGrain:{value:e.grain},uAlpha:{value:1}}}),this.shadow=new n(this.gl,{vertex:h,fragment:g,transparent:!0,depthTest:!1,depthWrite:!1,cullFace:!1,uniforms:{...this.curl,uShadowDir:{value:new u},uZScale:{value:C}}}),this.shadow.setBlendFunc(this.gl.ONE,this.gl.ONE),this.shadow.setBlendEquation(this.gl.MIN,this.gl.MIN),this.pcss=new n(this.gl,{vertex:_,fragment:y,depthTest:!1,depthWrite:!1,uniforms:{uOuterMap:{value:null},uInnerMap:{value:null},uTexel:{value:new u},uTexelPx:{value:1},uZScale:{value:1},uReach:{value:1},uOuterSoft:{value:0},uOuterMin:{value:1},uInnerSoft:{value:0},uInnerMin:{value:1}}}),this.blur=new n(this.gl,{vertex:_,fragment:v,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:null},uStep:{value:new u}}}),this.composite=new n(this.gl,{vertex:_,fragment:b,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:null},uOuter:{value:0},uInner:{value:0},uSize:this.curl.uSize,uDir:this.curl.uDir,uFold:this.curl.uFold}})}setTargets(){let e=Math.max(1,Math.round(this.size.x/(this.unit*S))),t=Math.max(1,Math.round(this.size.y/(this.unit*S)));this.targets?.forEach(e=>{this.gl.deleteTexture(e.texture.texture),this.gl.deleteFramebuffer(e.buffer)});let n=n=>new c(this.gl,{width:e,height:t,depth:!1,minFilter:n,magFilter:n});this.targets=[n(this.gl.NEAREST),n(this.gl.NEAREST),n(this.gl.LINEAR),n(this.gl.LINEAR)],this.step=new u(1/e,1/t)}setGeometry(){let e=this.extent,{rows:t,cols:n}=this.params,r=[-3,...Array.from({length:t+1},(n,r)=>e*(r/t)**2.5)];this.liftGeometry?.remove(),this.flatGeometry?.remove(),this.liftGeometry=this.grid(r,n,e),this.flatGeometry=this.grid([-e,0],n,e),this.liftMesh&&(this.liftMesh.geometry=this.liftGeometry,this.flatMesh.geometry=this.flatGeometry,this.shadowMesh.geometry=this.liftGeometry)}grid(e,t,n){let r=e.length,i=t+1,a=new Float32Array(r*i*3),o=new Uint16Array((r-1)*t*6);for(let o=0;o<r;o++)for(let r=0;r<i;r++){let s=(o*i+r)*3;a[s]=e[o],a[s+1]=-n+2*n*r/t}let c=0;for(let e=0;e<r-1;e++)for(let n=0;n<t;n++){let t=e*i+n,r=t+1,a=t+i;o.set([t,r,a,r,a+1,a],c),c+=6}return new s(this.gl,{position:{size:3,data:a},index:{data:o}})}setMeshes(){this.setGeometry(),this.flatMesh=new i(this.gl,{geometry:this.flatGeometry,program:this.program,frustumCulled:!1,renderOrder:0}),this.flatMesh.setParent(this.scene),this.shadowScene=new a,this.shadowMesh=new i(this.gl,{geometry:this.liftGeometry,program:this.shadow,frustumCulled:!1}),this.shadowMesh.setParent(this.shadowScene),this.screen=new l(this.gl),this.blurMesh=new i(this.gl,{geometry:this.screen,program:this.blur,frustumCulled:!1}),this.pcssMesh=new i(this.gl,{geometry:this.screen,program:this.pcss,frustumCulled:!1}),this.compositeMesh=new i(this.gl,{geometry:this.screen,program:this.composite,frustumCulled:!1,renderOrder:1}),this.compositeMesh.setParent(this.scene),this.liftMesh=new i(this.gl,{geometry:this.liftGeometry,program:this.program,frustumCulled:!1,renderOrder:2}),this.liftMesh.setParent(this.scene)}renderShadow(){let[e,t,n,r]=this.targets,i=this.gl,a=this.params,o=this.state,s=this.unit*S,c=this.shadow.uniforms;c.uZScale.value=C*this.unit,i.clearColor(1,1,1,1),c.uShadowDir.value.set(o.outerX,o.outerY),this.renderer.render({scene:this.shadowScene,camera:this.camera,target:e,clear:!0}),c.uShadowDir.value.set(o.innerX,o.innerY),this.renderer.render({scene:this.shadowScene,camera:this.camera,target:t,clear:!0}),i.clearColor(0,0,0,0);let l=this.pcss.uniforms;l.uOuterMap.value=e.texture,l.uInnerMap.value=t.texture,l.uTexel.value.copy(this.step),l.uTexelPx.value=s,l.uZScale.value=C*this.unit,l.uReach.value=a.shadowReach*this.unit,l.uOuterSoft.value=a.shadowSoft*Math.max(o.outerSoft,0),l.uOuterMin.value=Math.max(o.outerBlur,0)*this.unit/s,l.uInnerSoft.value=a.shadowSoft*Math.max(o.innerSoft,0),l.uInnerMin.value=Math.max(o.innerBlur,0)*this.unit/s,this.renderer.render({scene:this.pcssMesh,camera:this.camera,target:n,clear:!0}),this.blur.uniforms.uMap.value=n.texture,this.blur.uniforms.uStep.value.set(this.step.x,0),this.renderer.render({scene:this.blurMesh,camera:this.camera,target:r,clear:!0}),this.blur.uniforms.uMap.value=r.texture,this.blur.uniforms.uStep.value.set(0,this.step.y),this.renderer.render({scene:this.blurMesh,camera:this.camera,target:n,clear:!0}),this.composite.uniforms.uMap.value=this.program.uniforms.uShade.value=n.texture,this.program.uniforms.uShadeTexel.value=s*1.5}setDirection(e){let t=e*x;this.dir.set(-Math.cos(t),Math.sin(t)),this.touch()}get half(){return(Math.abs(this.dir.x)*this.size.x+Math.abs(this.dir.y)*this.size.y)/2}frontAtTop(e){let{x:t,y:n}=this.size,r=(e*t-t/2)*this.dir.x+n/2*this.dir.y;return Math.min(1,(r+this.half)/(2*this.half))}frontAt(e){let{x:t,y:n}=this.size;return((t/2-e*this.unit)*this.dir.x+-n/2*this.dir.y+this.half)/(2*this.half)}pose(e){let t=this.params,n=e===`rest`?this.frontAt(t.restEdge):e===`peek`?this.frontAt(t.peekEdge):this.holdFront();return{...D[e],front:n}}holdFront(){let e=this.params;if(!this.clear.length)return this.frontAtTop(e.holdAt);let{x:t,y:n}=this.size,r=this.dir,i=-1/0;for(let[e,a,o,s]of this.clear)for(let[c,l]of[[e,a],[e+o,a],[e,a+s],[e+o,a+s]])i=Math.max(i,(c-t/2)*r.x+(n/2-l)*r.y);let a=i+this.reach(D.hold.radius*this.unit)+e.clearance*this.unit;return Math.min(1,Math.max(this.frontAt(e.peekEdge),(a+this.half)/(2*this.half)))}reach(e){let t=Math.max(e,.5),n=Math.max(this.params.bend,.02)*t,r=Math.max(t/64,.25),i=0,a=0,o=0;for(;o<Math.PI/2;){let e=Math.min(i/n,1);o+=e*e*(3-2*e)/t*r,a+=Math.cos(o)*r,i+=r}return a}setClear(e){this.clear=e,this.gl&&this.build()}build(){let e=this.state,t=this.params,n=this.pose(`rest`),r=this.pose(`peek`),i=this.pose(`hold`),a=t.idleAt,o=Math.max(t.hoverAt,a+.01),s=1-o;this.tl?.kill();let c=this.tl=f.timeline({paused:!0});c.set(e,{...n,front:0,outer:0,inner:0},0).to(e,{front:n.front,outer:n.outer,inner:n.inner,duration:a,ease:`none`},0).to(e,{...r,duration:o-a,ease:`none`},a).to(e,{front:i.front,radius:i.radius,drop:i.drop,land:i.land,dim:i.dim,...Object.fromEntries(O.map(e=>[e,i[e]])),duration:s,ease:`none`},o).to(e,{taper:i.taper,light:i.light,roll:i.roll,duration:s*.6,ease:`power2.inOut`},o).to(e,{wave:15,arc:13,duration:s*.35,ease:`power1.out`},o).to(e,{wave:i.wave,arc:i.arc,duration:s*.6,ease:`power2.out`},o+s*.4),c.time(this.head.t),this.touch()}drive(e,{duration:t=1,ease:n=`power3.inOut`,onComplete:r}={}){this.halt(),f.to(this.head,{t:e,duration:t,ease:n,onUpdate:()=>{this.tl.time(this.head.t),this.touch()},onComplete:r})}seek(e){this.halt(),this.head.t=e,this.tl.time(e),this.touch()}glide(e,{duration:t=1,ease:n=`power3.inOut`,onComplete:r}={}){this.halt();let i={...this.state};this.tl.time(e);let a={...this.state};Object.assign(this.state,i),f.to(this.head,{t:e,duration:t,ease:n}),this.loose=f.to(this.state,{...a,duration:t,ease:n,onUpdate:()=>this.touch(),onComplete:()=>{this.loose=null,this.seek(e),r?.()}})}halt(){f.killTweensOf(this.head),this.loose?.kill(),this.loose=null}away(e){this.halt(),this.loose=f.to(this.state,{front:1,duration:e,ease:`power2.in`,onUpdate:()=>this.touch()})}buildProfile(){let e=this.state,t=Math.max(e.radius*this.unit,.5),n=Math.max(this.params.bend,.02)*t,r=Math.max(e.drop*t,1),i=e.land*this.unit,a=Math.min(Math.max(e.roll,20),180)*x,o=this.extent,s=Math.max(t/64,.25),c=[[0,0,0]],l=0,u=0,d=0,f=0;for(;f<a-1e-4&&l<40*t+n;){let e=Math.min(l/n,1),r=Math.max(.12,Math.min(1,(a-f)/.5));f=Math.min(a,f+e*e*(3-2*e)/t*r*s),u+=Math.cos(f)*s,d+=Math.sin(f)*s,l+=s,c.push([u,d,f])}let p=e=>{let t=0;for(let n=0;n<64;n++)t+=Math.sin(a+e*Math.sin(Math.PI*(n+.5)/64));return t/64*r},m=Math.sin(a)*r,h=Math.min(1,Math.max(0,(a-Math.PI+.4)/.4)),g=m-h*h*(3-2*h)*(d+m-i),_=0,v=1.3;for(let e=0;e<24;e++){let e=(_+v)/2;p(e)>g?_=e:v=e}let y=v,b=[],S=u,C=d;for(let e=0;e<=96;e++){let t=e/96,n=a+y*Math.sin(Math.PI*t);b.push([S,C,n]),S+=Math.cos(n)*r/96,C+=Math.sin(n)*r/96}let w=b[96][1],T=d+g,E=l,D=this.profile;for(let e=0;e<128;e++){let t=e/127*o*(e/127),n,i,l;if(t<=E){let e=Math.min(c.length-2,Math.floor(t/s)),r=t/s-e,a=c[e],o=c[e+1];n=a[0]+(o[0]-a[0])*r,i=a[1]+(o[1]-a[1])*r,l=a[2]+(o[2]-a[2])*r}else if(t<=E+r){let e=(t-E)/r*96,a=Math.min(95,Math.floor(e)),o=e-a,s=b[a],c=b[a+1];n=s[0]+(c[0]-s[0])*o,i=s[1]+(c[1]-s[1])*o-(w-T)*(t-E)/r,l=s[2]+(c[2]-s[2])*o}else{let e=t-E-r;n=b[96][0]+Math.cos(a)*e,i=T+Math.sin(a)*e,l=a}D[e*4]=n,D[e*4+1]=i,D[e*4+2]=l}}foldSpan(){let{x:e,y:t}=this.size,n=this.dir,r=[-n.y,n.x],i=-this.half+this.state.front*2*this.half,a=[e/2,-t/2],o=a[0]*r[0]+a[1]*r[1],s=[],c=[[0,-t/2],[1,e/2],[0,t/2],[1,-e/2]];for(let[a,o]of c){let c=a===0?(i-o*n.y)/n.x:(i-o*n.x)/n.y,l=a===0?[c,o]:[o,c];Math.abs(l[0])<=e/2+.5&&Math.abs(l[1])<=t/2+.5&&s.push(l[0]*r[0]+l[1]*r[1])}let l=s.length>=2?(Math.max(...s)-Math.min(...s))/2:this.extent;return{tCorner:s.length>=2?(Math.max(...s)+Math.min(...s))/2:o,halfFold:l}}setRegion(e){this.region=e,this.touch()}setPatch(e,t){this.patch.image=e,this.patch.needsUpdate=!0;let n=this.program.uniforms;n.uPatchRect.value=t,n.uPatchOn.value=1,this.redraw()}patchOff(){this.program.uniforms.uPatchOn.value&&(this.program.uniforms.uPatchOn.value=0,this.redraw())}setMap(e){this.texture.image=e,this.texture.needsUpdate=!0,this.redraw()}setScene(e){this.sceneTexture.image=e,this.sceneTexture.needsUpdate=!0,this.redraw()}setPageColor(e){let[t=255,n=255,r=255]=(e.match(/[\d.]+/g)||[]).map(Number);this.program.uniforms.uPageColor.value.set(t/255,n/255,r/255),this.redraw()}look(e,t){this.eye.set(e,t),this.redraw()}warm(){this.gl&&!this.shown&&(this.shown=!0,this.signature=``,this.update(),this.shown=!1,this.signature=``)}show(e){e!==this.shown&&(this.shown=e,this.canvas.classList.toggle(`is-shown`,e),this.signature=``,this.touch())}touch(){this.version++}redraw(){this.glance++}apply(){let e=this.params,t=this.program.uniforms;t.uBack.value.set(e.back),t.uAutoBack.value=+!!e.autoBack,t.uBackContent.value=e.backContent,t.uEdge.value=e.edge,t.uGrain.value=e.grain,t.uDarkShade.value=e.darkShade,this.fit(),this.touch()}fit(){let{x:e,y:t}=this.size,{x:n,y:r,w:i,h:a}=this.view||{x:0,y:0,w:e,h:t},o=this.params.cameraZ*this.unit,s=Math.max(12e3,o*2),c=1/o;this.camera.position.z=o;let l=(n-e/2)*c,u=(n+i-e/2)*c,d=(t/2-r)*c,f=(t/2-r-a)*c;this.camera.projectionMatrix.set(2/(u-l),0,0,0,0,2/(d-f),0,0,(u+l)/(u-l),(d+f)/(d-f),-(s+1)/(s-1),-1,0,0,-2*s/(s-1),0)}setView(e){let{x:t,y:n}=this.size,r={x:0,y:0,w:t,h:n};if(e){let i=Math.max(0,Math.floor(e[0]/128)*128),a=Math.max(0,Math.floor(e[1]/128)*128);r={x:i,y:a,w:Math.min(t,Math.ceil((e[0]+e[2])/128)*128)-i,h:Math.min(n,Math.ceil((e[1]+e[3])/128)*128)-a}}let i=[r.x,r.y,r.w,r.h].join();if(i===this.viewKey)return;this.viewKey=i,this.view=r;let a=this.canvas.style;a.left=r.x+`px`,a.top=r.y+`px`,a.width=r.w+`px`,a.height=r.h+`px`,this.renderer.setSize(r.w,r.h),this.fit(),this.signature=``,this.touch()}update(){if(!this.gl||!this.shown)return;let e=this.state;this.still||(this.waveTime=this.time.elapsed/1e3*this.params.waveSpeed),!this.still&&(e.wave>0||e.arc>0)&&this.version++;let t=String(this.version),n=t!==this.signature;if(!n&&this.glance===this.glanced)return;this.signature=t,this.glanced=this.glance,n&&this.shape();let r=this.program.uniforms;r.uEyeZ.value=this.params.cameraZ*this.unit;let i=this.gl,a=this.region;if(a){let e=this.renderer.dpr,[t,n,r,o]=a;i.enable(i.SCISSOR_TEST),i.scissor(Math.floor(t*e),Math.floor((this.size.y-n-o)*e),Math.ceil(r*e)+1,Math.ceil(o*e)+1)}this.renderer.render({scene:this.scene,camera:this.camera}),a&&i.disable(i.SCISSOR_TEST)}shape(){let e=this.state,t=this.mix,n=this.curl,r=Math.max(e.radius*this.unit,.5);n.uFold.value=-this.half+e.front*2*this.half,n.uRadius.value=r,n.uProfileLength.value=this.extent,this.buildProfile();let i=this.foldSpan();n.uTaper.value=e.taper,n.uTCorner.value=i.tCorner,n.uHalfFold.value=i.halfFold,n.uWave.value=e.wave*this.unit,n.uArc.value=e.arc*this.unit,n.uWaveTime.value=this.waveTime;let a=this.program.uniforms;a.uDim.value=e.dim,a.uAlpha.value=t.alpha;let o=this.lights.idle,s=this.lights.open,c=Math.min(Math.max(e.light,0),1),l=e=>o[e]+(s[e]-o[e])*c;this.light.set(l(`lightX`),l(`lightY`),l(`lightZ`)),a.uAmbient.value=l(`ambient`),a.uWrap.value=l(`wrap`),a.uSheen.value=l(`sheen`),a.uRim.value=l(`rim`),a.uSky.value=l(`sky`),a.uOcclusion.value=l(`occlusion`),this.composite.uniforms.uOuter.value=a.uOuterAmt.value=e.outer*t.alpha,this.composite.uniforms.uInner.value=e.inner*t.alpha,this.flatMesh.visible=e.dim>.001,this.renderShadow()}resize(){if(!this.gl)return;let e=this.sizes.width,t=this.sizes.height,n=getComputedStyle(document.documentElement);this.unit=parseFloat(n.fontSize)*100/(parseFloat(n.getPropertyValue(`--cw`))||1920),this.renderer.dpr=this.sizes.pixelRatio,this.size.set(e,t),this.extent=Math.hypot(e,t),this.viewKey=null,this.setView(null),this.setTargets(),this.setGeometry(),this.apply(),this.signature=``,this.touch()}destroy(){this.tl?.kill(),f.killTweensOf(this.head),f.killTweensOf(this.state),f.killTweensOf(this.mix),this.gl&&(this.liftGeometry?.remove(),this.flatGeometry?.remove(),this.program?.remove(),this.shadow?.remove(),this.blur?.remove(),this.pcss?.remove(),this.composite?.remove(),this.screen?.remove(),this.targets?.forEach(e=>{this.gl.deleteTexture(e.texture.texture),this.gl.deleteFramebuffer(e.buffer)}),this.texture?.texture&&this.gl.deleteTexture(this.texture.texture),this.sceneTexture?.texture&&this.gl.deleteTexture(this.sceneTexture.texture),this.patch?.texture&&this.gl.deleteTexture(this.patch.texture),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext())}};export{E as LIGHTS,T as PARAMS,D as POSES,k as default};