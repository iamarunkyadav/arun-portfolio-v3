import{t as e}from"./gsap.DLtO1XXh.js";import{d as t,n,r,t as i}from"./Texture.XDTYAOG1.js";import{t as a}from"./Camera.DZvZAjW2.js";import{t as o}from"./Plane.CSARY0Md.js";import{t as s}from"./Geometry.CHd4cJJR.js";import{n as c}from"./GL.VZxrKOI1.js";import{t as l}from"./RenderTarget.DGcWpgFV.js";var u=`#version 300 es
`,d=null,f=e=>d=e.gl,p=()=>new r,m=()=>new r,h=(e,t)=>t.setParent(e),g=(e,t)=>e.removeChild(t),_=()=>new a(d),v=()=>new a(d,{left:-1,right:1,top:1,bottom:-1,near:0,far:1}),y=(e,{fov:t,aspect:n,near:r,far:i,z:a})=>{e.perspective({fov:t,aspect:n,near:r,far:i}),e.position.z=a},b=(e,{position:t,rotation:n,scale:r})=>{t&&e.position.set(t[0],t[1],t[2]),n&&(e.rotation.order=`YXZ`,e.rotation.set(n[0],n[1],n[2])),r!==void 0&&e.scale.set(r,r,r)},x=()=>new o(d),ee=({index:e,attributes:t})=>{let n={index:{data:e}};for(let[e,{data:r,size:i,dynamic:a}]of Object.entries(t))n[e]={data:r,size:i,usage:a?d.DYNAMIC_DRAW:d.STATIC_DRAW};return new s(d,n)},S=(e,t)=>e.attributes[t].needsUpdate=!0,C=({vertex:e,fragment:n,uniforms:r,transparent:i=!1,depthWrite:a=!0,premultiplied:o=!1})=>{let s=new t(d,{vertex:u+e,fragment:u+n,uniforms:r,transparent:i,depthWrite:a,depthTest:!0});return o?s.setBlendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA,d.ONE,d.ONE_MINUS_SRC_ALPHA):i&&s.setBlendFunc(d.SRC_ALPHA,d.ONE_MINUS_SRC_ALPHA,d.ONE,d.ONE_MINUS_SRC_ALPHA),s},w=(e,t,r=0)=>{let i=new n(d,{geometry:e,program:t,frustumCulled:!1,renderOrder:r});return i.matrixAutoUpdate=!1,i},T=(e,t)=>e.matrix.fromArray(t),E=e=>new i(d,{image:e,generateMipmaps:!0,minFilter:d.LINEAR_MIPMAP_LINEAR,magFilter:d.LINEAR,anisotropy:4}),D=(e,t)=>{e.image=t,e.needsUpdate=!0},O=()=>!1,k=(e=4)=>{let t=new l(d,{width:1,height:1,depth:!1}),n=d.createFramebuffer();return t.msaa={samples:Math.min(e,d.getParameter(d.MAX_SAMPLES)),color:d.createRenderbuffer(),depthBuffer:d.createRenderbuffer(),pseudo:{target:d.FRAMEBUFFER,buffer:n,width:1,height:1,depth:!0}},t},A=(e,t,n)=>{e.setSize(t,n);let{samples:r,color:i,depthBuffer:a,pseudo:o}=e.msaa;d.bindRenderbuffer(d.RENDERBUFFER,i),d.renderbufferStorageMultisample(d.RENDERBUFFER,r,d.RGBA8,t,n),d.bindRenderbuffer(d.RENDERBUFFER,a),d.renderbufferStorageMultisample(d.RENDERBUFFER,r,d.DEPTH_COMPONENT24,t,n),d.bindRenderbuffer(d.RENDERBUFFER,null),d.bindFramebuffer(d.FRAMEBUFFER,o.buffer),d.framebufferRenderbuffer(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.RENDERBUFFER,i),d.framebufferRenderbuffer(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.RENDERBUFFER,a),d.bindFramebuffer(d.FRAMEBUFFER,null),o.width=t,o.height=n},j=e=>({x:e.width,y:e.height}),M=(e,t,n)=>e.setSize(t,n),N=(e,t,n,{target:r=null,clear:i=!1,clearDepth:a=!1}={})=>{r&&r.msaa?(e.render({scene:t,camera:n,target:r.msaa.pseudo,clear:i}),d.bindFramebuffer(d.READ_FRAMEBUFFER,r.msaa.pseudo.buffer),d.bindFramebuffer(d.DRAW_FRAMEBUFFER,r.buffer),d.blitFramebuffer(0,0,r.width,r.height,0,0,r.width,r.height,d.COLOR_BUFFER_BIT,d.NEAREST),e.bindFramebuffer()):(a&&(e.bindFramebuffer(r||void 0),e.setDepthMask(!0),d.clear(d.DEPTH_BUFFER_BIT)),e.render({scene:t,camera:n,target:r,clear:i}))},P=(...e)=>e.forEach(e=>{e&&(e.remove?e.remove():e.buffer instanceof WebGLFramebuffer?(d.deleteFramebuffer(e.buffer),e.textures?.forEach(e=>d.deleteTexture(e.texture)),e.msaa&&(d.deleteFramebuffer(e.msaa.pseudo.buffer),d.deleteRenderbuffer(e.msaa.color),d.deleteRenderbuffer(e.msaa.depthBuffer))):e.texture instanceof WebGLTexture&&d.deleteTexture(e.texture))}),F=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,I=`precision highp float;

out vec4 fragColor;

uniform float uSize;
uniform vec3 uBg;
uniform vec3 uText;
uniform vec4 uPill1;
uniform vec4 uPill2;
uniform vec4 uPill3;
uniform vec4 uPill;
uniform float uFade;
uniform float uTime;
uniform float uExit;
uniform vec4 uInfo;
uniform vec4 uCell;

in vec2 vUv;

float roundBox(vec2 p, vec2 b, float r)
{
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float strokeMask(vec2 px)
{
    float stagger = uInfo.x * 0.08 + uInfo.y * 0.04;
    float d = clamp((uTime - stagger) / 0.45, 0.0, 1.0);
    float e = clamp((uExit - 0.3 - stagger) / 0.45, 0.0, 1.0);
    bool horizontal = min(px.y, uSize - px.y) <= min(px.x, uSize - px.x);
    float along = horizontal ? (uCell.x + px.x / uSize) / uCell.z : (uCell.y + px.y / uSize) / uCell.w;
    float tip = 12.0 / uSize;
    return (1.0 - smoothstep(d, d + tip, along)) * smoothstep(e - tip, e, along);
}

float pill(vec2 px, vec4 rect)
{
    float d = roundBox(px - rect.xy - rect.zw * 0.5, rect.zw * 0.5, rect.w * 0.5);
    float aa = fwidth(d);
    return 1.0 - smoothstep(-aa, aa, d);
}

void main()
{
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uSize;

    float edge = min(min(px.x, uSize - px.x), min(px.y, uSize - px.y));
    float aa = fwidth(edge);
    float border = (1.0 - smoothstep(1.0 - aa, 1.0 + aa, edge)) * strokeMask(px);

    vec2 px2 = uPill.w > 0.5 ? vec2(px.y, uSize - px.x) : px;
    vec2 px3 = uPill.w > 0.5 ? vec2(uSize - px.x, uSize - px.y) : px;
    float p = max(max(pill(px, uPill1) * uPill.x, pill(px2, uPill2) * uPill.y), pill(px3, uPill3) * uPill.z) * (1.0 - smoothstep(0.0, 0.3, uExit));

    fragColor = vec4(mix(uBg, uText, max(border, p)), 1.0);
}`,L=`precision highp float;

in vec3 position;
in vec2 uv;
in vec4 aRand0;
in vec4 aRand1;
in vec4 aRand2;
in vec4 aGlyph;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec4 uInfo;
uniform vec4 uPill;
uniform float uTime;
uniform float uExit;
uniform float uSize;
uniform float uPad;
uniform float uTextScale;

out vec2 vUv;
out float vAlpha;
out float vPill;

float easeOut(float p)
{
    p = clamp(p, 0.0, 1.0);
    return 1.0 - (1.0 - p) * (1.0 - p);
}

void main()
{
    
    float tTime = uTime - 0.35;
    
    float delay = 0.6 * (uInfo.z + aGlyph.x) / max(uInfo.w, 1.0);
    float start = uInfo.x * 0.1 + uInfo.y * 0.05 + delay;
    float opacity;
    float reveal;

    if(aGlyph.w < 1.5)
    {
        float startB = start + 1.5;

        if(tTime < startB)
        {
            opacity = easeOut((tTime - start) / 0.3);
            reveal = opacity;
        }
        else
        {
            reveal = easeOut((tTime - startB) / 0.3);
            opacity = 1.0 - reveal;
        }
    }
    else if(aGlyph.w < 2.5)
    {
        float startB = start + 2.9;

        if(tTime < startB)
        {
            opacity = easeOut((tTime - start - 1.8) / 0.3);
            reveal = opacity;
        }
        else
        {
            reveal = easeOut((tTime - startB) / 0.3);
            opacity = 1.0 - reveal;
        }
    }
    else
    {
        opacity = easeOut((tTime - start - 3.1) / 0.3);
        reveal = opacity;
    }

    float ex = clamp(uExit / 0.3, 0.0, 1.0);
    opacity *= 1.0 - ex;
    reveal = min(reveal, 1.0 - ex);

    bool real = reveal <= 0.0 || aGlyph.y < floor(reveal * aGlyph.z + 0.5);
    vec2 pos = position.xy;
    vec2 st = uv;

    if(!real)
    {
        float v = mod(uInfo.z * 0.25 + uInfo.x * 2.0 + uInfo.y + aGlyph.x + aGlyph.y, 3.0);
        vec4 rand = v < 0.5 ? aRand0 : v < 1.5 ? aRand1 : aRand2;
        pos = rand.xy;
        st = rand.zw;
    }

    vec2 px = uPad + pos * uTextScale;
    
    if(uPill.w > 0.5 && aGlyph.w > 1.5) px = aGlyph.w < 2.5 ? vec2(uSize - px.y, px.x) : vec2(uSize - px.x, uSize - px.y);

    vec3 local = vec3(px.x / uSize - 0.5, 0.5 - px.y / uSize, 8.0 / uSize);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 1.0);

    vUv = st;
    vAlpha = opacity;
    vPill = aGlyph.x > 2.5 ? (aGlyph.w < 1.5 ? uPill.x : aGlyph.w < 2.5 ? uPill.y : uPill.z) : 0.0;
}`,R=`precision highp float;

out vec4 fragColor;

uniform sampler2D uMap;
uniform vec3 uBg;
uniform vec3 uText;
uniform float uFade;

in vec2 vUv;
in float vAlpha;
in float vPill;

void main()
{
    float a = texture(uMap, vUv).a * vAlpha;

    if(a < 0.002) discard;

    
    fragColor = vec4(mix(uText, uBg, vPill) * a, a);
}`,z=`precision highp float;

in vec3 position;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,B=`precision highp float;

out vec4 fragColor;

uniform vec3 uColor;
uniform float uAlpha;

void main()
{
    fragColor = vec4(uColor, uAlpha);
}`,V=`precision highp float;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}`,H=`precision highp float;

out vec4 fragColor;

uniform sampler2D uMap;
uniform float uFade;

in vec2 vUv;

void main()
{
    fragColor = texture(uMap, vUv) * uFade;
}`,U={default:{bg:`#F2F3EE`,text:`#0C0C0E`,alpha:0},red:{bg:`#0022FF`,text:`#F2F3EE`,alpha:1},light:{bg:`#0C0C0E`,text:`#0022FF`,alpha:1}},W={top:0,left:1,front:2,bottom:3,back:4,right:5},G=`abcdefghijklmnopqrstuvwxyz`,K=`NeueMachina`,q=Math.PI/180,J=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),Y=e=>{let[t,n,r]=J(e);return{r:t,g:n,b:r}},X=e=>(e=Math.min(Math.max(e,0),1),1-(1-e)*(1-e)),Z=(e,t,n)=>Math.min(Math.max(e,t),n),Q=(e,t,n)=>{let r=Z((n-e)/(t-e),0,1);return r*r*(3-2*r)},$=(e,t,n,r,i)=>e.set([t[0],t[1],t[2],0,n[0],n[1],n[2],0,r[0],r[1],r[2],0,i[0],i[1],i[2],1]),te=(e,t,n,r,i)=>{let a=Math.cos(t),o=Math.sin(t);e.set([1,0,0,0,0,a,o,0,0,-o,a,0,n,r,i,1])},ne=(e,t,n,r)=>e.set([t,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1]),re=(e,t,n)=>{for(let r=0;r<4;r++)for(let i=0;i<4;i++)e[r*4+i]=t[i]*n[r*4]+t[4+i]*n[r*4+1]+t[8+i]*n[r*4+2]+t[12+i]*n[r*4+3]},ie=class{constructor(e,t,n){this.app=e,this.main=t,this.gl=n,this.sizes=this.app.sizes,this.renderer=this.gl.renderer.instance,f(this.renderer),this.state={time:0,fade:0,active:!1,rot:{x:-24,y:52},twist:[]},this.lines=[1,2,3].map(e=>[...this.main.querySelectorAll(`[data-cube-text="${e}"] span`)].map(e=>e.textContent.trim())),this.pillLines=[1,2,3].map(e=>Number(this.main.querySelector(`[data-cube-text="${e}"]`)?.getAttribute(`data-cube-pill`)??-1)),this.theme=`default`,this.colors={bg:Y(U.default.bg),text:Y(U.default.text)},this.uniforms={uBg:{value:J(U.default.bg)},uText:{value:J(U.default.text)},uFade:{value:0},uExit:{value:0},uTime:{value:0},uSize:{value:1},uPad:{value:0},uTextScale:{value:1},uPill1:{value:[0,0,0,0]},uPill2:{value:[0,0,0,0]},uPill3:{value:[0,0,0,0]},uMap:{value:null},uAlpha:{value:0}},this.visible=!1,this.destroyed=!1,this.fontReady=!1,this.lastScramble=-1,this.twistKey=``,this.column=new Float32Array(16),this.signature=[],this.changed=!1,this.scene=p(),this.camera=_(),this.outer=m(),this.cube=m(),b(this.outer,{scale:1.2}),h(this.outer,this.cube),h(this.scene,this.outer),this.plane=x(),this.setBg(),this.setOutput(),this.resize(),document.fonts.load(`400 100px ${K}`).then(()=>{this.destroyed||(this.fontReady=!0,this.setText())}),this.app.on(`resize`,()=>this.resize()),this.app.on(`destroy`,()=>this.destroy())}layout(){let e=this.sizes.width,t=e>1024?{cw:1920,size:600,persp:3e3,tx:106,ty:0,cols:3,n:3}:e>479?{cw:768,size:250,persp:1e3,tx:159,ty:0,cols:2,n:2}:{cw:375,size:180,persp:1e3,tx:127.2,ty:20,cols:2,n:2},n=e/t.cw,r=t.size*n,i=Z(Math.round(r*.144*this.sizes.pixelRatio/16)*16,64,192);return{...t,k:n,s:r,pad:20*n,f:r*.12,P:t.persp*n,x:t.tx*n,y:t.ty*n,atlasSize:i}}setBg(){this.bgProgram=C({vertex:z,fragment:B,uniforms:{uColor:this.uniforms.uBg,uAlpha:this.uniforms.uAlpha},transparent:!0,depthWrite:!1,depthTest:!1}),this.bgMesh=w(this.plane,this.bgProgram,-1),this.bgMatrix=new Float32Array(16),h(this.scene,this.bgMesh)}setOutput(){O(this.renderer)||(this.target=k(this.sizes.width>1024?4:2),this.outputScene=p(),this.outputCamera=v(),this.outputProgram=C({vertex:V,fragment:H,uniforms:{uMap:{value:this.target.texture},uFade:this.uniforms.uFade},transparent:!0,depthWrite:!1,depthTest:!1,premultiplied:!0}),h(this.outputScene,w(this.plane,this.outputProgram)))}buildAtlas(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`400 ${e}px ${K}`,i=Math.ceil(e*.08),a=[...new Set([...this.lines.flat().join(``),...G])].filter(e=>e!==` `);n.font=r;let o=a.map(e=>{let t=n.measureText(e);return{ch:e,adv:t.width,l:Math.ceil(t.actualBoundingBoxLeft),r:Math.ceil(t.actualBoundingBoxRight),a:Math.ceil(t.actualBoundingBoxAscent),d:Math.ceil(t.actualBoundingBoxDescent)}}),s=e>112?2048:1024,c=0,l=0,u=0;o.forEach(e=>{e.w=e.l+e.r+i*2,e.h=e.a+e.d+i*2,c+e.w>s&&(c=0,l+=u,u=0),e.x=c,e.y=l,c+=e.w,u=Math.max(u,e.h)});let d=2**Math.ceil(Math.log2(l+u));t.width=s,t.height=d,n.font=r,n.fillStyle=`#0C0C0E`,n.textBaseline=`alphabetic`,n.textAlign=`left`,o.forEach(e=>n.fillText(e.ch,e.x+i+e.l,e.y+i+e.a));let f=n.measureText(`Nominee`),p=n.measureText(` `);this.atlasSize=e,this.atlasDims=[s,d],this.fontAscent=f.fontBoundingBoxAscent,this.fontDescent=f.fontBoundingBoxDescent,this.glyphs=new Map(o.map(e=>[e.ch,e])),this.glyphs.set(` `,{ch:` `,adv:p.width,l:0,r:0,a:0,d:0,w:0,h:0,x:0,y:0}),this.measure=e=>n.measureText(e).width,this.atlas?D(this.atlas,t):this.atlas=E(t),this.uniforms.uMap.value=this.atlas}setText(){let e=this.l.atlasSize;this.buildAtlas(e);let t=this.fontAscent+(e-this.fontAscent-this.fontDescent)/2,n=[];this.lineWidths=[],this.pillRows=[],this.lines.forEach((r,i)=>{let a=[],o=this.pillLines[i];this.pillRows.push(o),r.forEach((r,s)=>{let c=[...r],l=s===o,u=s*e+t+(l?.01*e:0),d=l?.12*e:0;c.forEach((e,t)=>{let a=d+this.measure(r.slice(0,t));n.push({layer:i+1,line:l?3:s,letter:t,lineLen:c.length,pen:a,y:u,glyph:this.glyphs.get(e)||this.glyphs.get(` `)})}),a.push(this.measure(r))}),this.lineWidths.push(a)}),this.slots=n;let r=n.length,i=new Float32Array(r*12),a=new Float32Array(r*8),o=new Float32Array(r*16),s=new Uint16Array(r*6);this.random=[0,1,2].map(()=>new Float32Array(r*16)),n.forEach((e,t)=>{this.quad(e.glyph,e.pen,e.y).forEach(([e,n,r,o],s)=>{i.set([e,n,0],(t*4+s)*3),a.set([r,o],(t*4+s)*2)});for(let n=0;n<4;n++)o.set([e.line,e.letter,e.lineLen,e.layer],t*16+n*4);s.set([t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3],t*6)}),this.disposeText(),this.textGeometry=ee({index:s,attributes:{position:{data:i,size:3},uv:{data:a,size:2},aGlyph:{data:o,size:4},aRand0:{data:this.random[0],size:4,dynamic:!0},aRand1:{data:this.random[1],size:4,dynamic:!0},aRand2:{data:this.random[2],size:4,dynamic:!0}}}),this.scramble(),this.setPills(),this.buildTextMeshes(),this.twistKey=``}quad(e,t,n){let[r,i]=this.atlasDims,a=Math.ceil(this.atlasSize*.08),o=t-e.l-a,s=n-e.a-a,c=e.x/r,l=(e.x+e.w)/r,u=1-(e.y+e.h)/i,d=1-e.y/i;return[[o,s+e.h,c,u],[o+e.w,s+e.h,l,u],[o+e.w,s,l,d],[o,s,c,d]]}scramble(){this.textGeometry&&this.random.forEach((e,t)=>{this.slots.forEach((t,n)=>{let r=this.glyphs.get(G[Math.floor(Math.random()*26)]),i=t.pen+(t.glyph.adv-r.adv)/2;this.quad(r,i,t.y).forEach((t,r)=>e.set(t,(n*4+r)*4))}),S(this.textGeometry,`aRand${t}`)})}build(){let{cols:e,n:t}=this.l,n=[],r=(e,r,i,a,o,s,c)=>n.push({part:e,side:r,col:o,row:s,face:c,e:i*4,nm1:a*4-1,faceMatrix:new Float32Array(16),matrix:new Float32Array(16),uInfo:{value:[e,r,i*4,a*4-1]},uPill:{value:[0,0,0,+(c===`left`||c===`right`)]},uCell:{value:[o,s,c===`left`||c===`right`?t:1,t]}});for(let n=0;n<e;n++){for(let e=0;e<t;e++)r(n,W.top,e,3,0,e,`top`);for(let e=0;e<t;e++)for(let i=0;i<t;i++)r(n,W.left,e*3+i,9,i,e,`left`);for(let e=0;e<t;e++)r(n,W.front,e,3,0,e,`front`);for(let e=0;e<t;e++)r(n,W.bottom,e,3,0,e,`bottom`);for(let e=0;e<t;e++)r(n,W.back,e,3,0,e,`back`);for(let e=0;e<t;e++)for(let i=0;i<t;i++)r(n,W.right,e*3+i,9,i,e,`right`)}this.disposeTiles(),this.tiles=n,this.cols=e,this.state.twist=Array.from({length:e},()=>({v:0}));let i=this.uniforms;n.forEach(e=>{e.program=C({vertex:F,fragment:I,uniforms:{uSize:i.uSize,uBg:i.uBg,uText:i.uText,uPill1:i.uPill1,uPill2:i.uPill2,uPill3:i.uPill3,uFade:i.uFade,uExit:i.uExit,uTime:i.uTime,uInfo:e.uInfo,uCell:e.uCell,uPill:e.uPill},transparent:!0}),e.mesh=w(this.plane,e.program),h(this.cube,e.mesh)}),this.buildTextMeshes()}buildTextMeshes(){if(!this.textGeometry||!this.tiles)return;let e=this.uniforms;this.tiles.forEach(t=>{t.textMesh||(t.textProgram=C({vertex:L,fragment:R,uniforms:{uMap:e.uMap,uBg:e.uBg,uText:e.uText,uFade:e.uFade,uExit:e.uExit,uTime:e.uTime,uSize:e.uSize,uPad:e.uPad,uTextScale:e.uTextScale,uInfo:t.uInfo,uPill:t.uPill},transparent:!0,depthWrite:!1,premultiplied:!0}),t.textMesh=w(this.textGeometry,t.textProgram,1),T(t.textMesh,t.matrix),h(this.cube,t.textMesh))})}setFaces(){let{s:e,n:t}=this.l,n=t*e/2,r=[e,0,0],i=[0,e,0],a=[0,0,e],o=[0,-e,0],s=[-e,0,0],c=[0,0,-e];this.tiles.forEach(t=>{switch(t.face){case`front`:$(t.faceMatrix,r,i,a,[0,n-(t.row+.5)*e,n]);break;case`top`:$(t.faceMatrix,a,r,i,[0,n,-n+(t.row+.5)*e]);break;case`bottom`:$(t.faceMatrix,r,a,o,[0,-n,n-(t.row+.5)*e]);break;case`left`:$(t.faceMatrix,a,i,s,[-e/2,n-(t.row+.5)*e,-n+(t.col+.5)*e]);break;case`back`:$(t.faceMatrix,r,o,c,[0,n-(t.row+.5)*e,-n]);break;case`right`:$(t.faceMatrix,c,i,r,[e/2,n-(t.row+.5)*e,n-(t.col+.5)*e])}})}updateMatrices(){let{s:e}=this.l;this.tiles.forEach(t=>{let n=this.state.twist[t.part]?this.state.twist[t.part].v:0;te(this.column,-Math.PI/2*n,(t.part-1)*e,0,-.5*e),re(t.matrix,this.column,t.faceMatrix),T(t.mesh,t.matrix),t.textMesh&&T(t.textMesh,t.matrix)})}setPills(){if(!this.lineWidths)return;let{pad:e,f:t}=this.l,n=t/this.atlasSize;[`uPill1`,`uPill2`,`uPill3`].forEach((r,i)=>{let a=this.pillRows[i];this.uniforms[r].value=a<0?[-1e4,-1e4,0,0]:[e,e+a*t,.24*t+this.lineWidths[i][a]*n,.83*t]}),this.uniforms.uTextScale.value=n}resize(){if(this.destroyed)return;this.l=this.layout();let{P:e,s:t,pad:n,x:r,y:i,cols:a,atlasSize:o}=this.l,s=this.sizes.width,c=this.sizes.height,l=j(this.renderer);(l.x!==s||l.y!==c)&&M(this.renderer,s,c),this.target&&A(this.target,s*this.sizes.pixelRatio,c*this.sizes.pixelRatio),y(this.camera,{fov:Math.atan(c/2/e)*2*(180/Math.PI),aspect:s/c,near:25,far:e*5,z:e}),this.cols!==a&&this.build(),this.fontReady&&this.atlasSize!==o&&this.setText(),b(this.cube,{position:[r,i,-t]}),this.setFaces(),this.twistKey=``,this.uniforms.uSize.value=t,this.uniforms.uPad.value=n,this.setPills(),ne(this.bgMatrix,s+4,c+4,1),T(this.bgMesh,this.bgMatrix)}setTheme(t){if(t===this.theme||!U[t])return;this.theme=t;let n=U[t],r={duration:.4,ease:`power1.out`,overwrite:!0};e.to(this.colors.bg,{...Y(n.bg),...r}),e.to(this.colors.text,{...Y(n.text),...r}),e.to(this.uniforms.uAlpha,{value:n.alpha,...r})}lineOpacity(e,t,n,r){let i=.6*(n.e+r)/Math.max(n.nm1,1),a=n.part*.1+n.side*.05+i;if(t===1){let t=a+1.5;return e<t?X((e-a)/.3):1-X((e-t)/.3)}if(t===2){let t=a+2.9;return e<t?X((e-a-1.8)/.3):1-X((e-t)/.3)}return X((e-a-3.1)/.3)}updatePills(){let e=this.state.time,t=1-Math.exp(-this.app.time.delta/130);this.tiles.forEach(n=>{for(let r=1;r<=3;r++){if(this.pillRows[r-1]<0)continue;let i=+(this.lineOpacity(e-.35,r,n,3)>=.999),a=n.uPill.value[r-1];if(a===i)continue;let o=a+(i-a)*t;Math.abs(i-o)<.005&&(o=i),n.uPill.value[r-1]=o}})}update(){if(this.destroyed)return;let e=this.state;if(this.visible=e.active&&e.fade>0,!this.visible){this.signature.length=0;return}let t=this.uniforms,{bg:n,text:r}=this.colors;t.uBg.value[0]=n.r,t.uBg.value[1]=n.g,t.uBg.value[2]=n.b,t.uText.value[0]=r.r,t.uText.value[1]=r.g,t.uText.value[2]=r.b;let i=e.time>2.5?1-e.fade:0;t.uExit.value=i,t.uFade.value=i>0?1-Q(.75,1,i):e.fade,t.uTime.value=e.time;if(!this._arunFollowInit){this._arunFollowInit=1;this._tx=0;this._ty=0;this._mx=0;this._my=0;this._onPM=ev=>{if(ev.pointerType&&ev.pointerType!==`mouse`)return;this._tx=(ev.clientX/(window.innerWidth||1))*2-1;this._ty=(ev.clientY/(window.innerHeight||1))*2-1;};this._onPL=()=>{this._tx=0;this._ty=0;};window.addEventListener(`pointermove`,this._onPM,{passive:!0});window.addEventListener(`pointerleave`,this._onPL,{passive:!0});window.addEventListener(`blur`,this._onPL,{passive:!0});}this._mx+=(this._tx-this._mx)*0.08;this._my+=(this._ty-this._my)*0.08;if(Math.abs(this._tx-this._mx)<0.001)this._mx=this._tx;if(Math.abs(this._ty-this._my)<0.001)this._my=this._ty;b(this.cube,{rotation:[(-e.rot.x-this._my*6)*q,(e.rot.y+this._mx*8)*q,28*q]});let a=e.twist.map(e=>e.v).join();a!==this.twistKey&&(this.twistKey=a,this.updateMatrices()),Math.abs(e.time-this.lastScramble)>=.05&&(this.lastScramble=e.time,this.scramble()),this.updatePills(),this.changed=c(this.signature,this.scene,this.camera,[this.target?this.target.width:0,this.target?this.target.height:0,this.uniforms.uFade.value]),this.changed&&(this.gl.renderer.dirty=!0)}render(){if(window.innerWidth<=768)return;if(this.visible&&!this.destroyed&&(this.changed||this.gl.renderer.rendered)){if(this.gl.renderer.rendered=!0,this.target){if(this.changed){let e=this.gl.renderer.dirty;N(this.renderer,this.scene,this.camera,{target:this.target,clear:!0}),this.gl.renderer.dirty=e}N(this.renderer,this.outputScene,this.outputCamera,{clearDepth:!0})}else N(this.renderer,this.scene,this.camera,{clearDepth:!0})}}disposeText(){this.textGeometry&&=(this.tiles.forEach(e=>{e.textMesh&&=(g(this.cube,e.textMesh),P(e.textProgram),null)}),P(this.textGeometry),null)}disposeTiles(){this.tiles&&=(this.tiles.forEach(e=>{g(this.cube,e.mesh),P(e.program),e.textMesh&&(g(this.cube,e.textMesh),P(e.textProgram))}),null)}destroy(){this.destroyed||(this.destroyed=!0,this._onPM&&window.removeEventListener(`pointermove`,this._onPM),this._onPL&&(window.removeEventListener(`pointerleave`,this._onPL),window.removeEventListener(`blur`,this._onPL)),this.disposeTiles(),P(this.textGeometry,this.plane,this.bgProgram,this.atlas,this.target,this.outputProgram))}};export{ie as t};