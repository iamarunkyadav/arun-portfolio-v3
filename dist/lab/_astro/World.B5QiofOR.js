import{t as e}from"./RenderTarget.DGcWpgFV.js";import{t}from"./CoverSrc.BEr2Q6S1.js";import{t as n}from"./gsap.DLtO1XXh.js";import{t as r}from"./tempus.CccGzU8n.js";import{t as i}from"./Draggable.ChYcX38q.js";import{n as a}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";import{t as o}from"./Plane.CSARY0Md.js";import{t as s}from"./Vec2.BaQWhCpd.js";import{t as c}from"./ScrollTrigger.DcXRsn5E.js";import{a as l,n as u,o as d,r as f,t as p}from"./GLUtils.BYX1BpfY.js";import{t as m}from"./Texture.XDTYAOG1.js";import{t as h}from"./Resources.BbMojuZL.js";import{n as g}from"./field.D-9b75LE.js";import{t as _}from"./Photos.Bu2cHfTo.js";var v,y,b,x,S,C,w,T,E=function(){return v||typeof window<`u`&&(v=window.gsap)},D={},ee=function(e){return Math.round(e*1e4)/1e4},O=function(e){return T(e).id},k=function(e){return D[O(typeof e==`string`?b(e)[0]:e)]},A=function(e){var t=S,n;if(e-w>=.05)for(w=e;t;)n=t.g(t.t,t.p),(n!==t.v1||e-t.t1>.2)&&(t.v2=t.v1,t.v1=n,t.t2=t.t1,t.t1=e),t=t._next},te={deg:360,rad:Math.PI*2},j=function(){v=E(),v&&(b=v.utils.toArray,x=v.utils.getUnit,T=v.core.getCache,C=v.ticker,y=1)},ne=function(e,t,n,r){this.t=e,this.p=t,this.g=e._gsap.get,this.rCap=te[n||x(this.g(e,t))],this.v1=this.v2=0,this.t1=this.t2=C.time,r&&(this._next=r,r._prev=this)},M=function(){function e(e,t){y||j(),this.target=b(e)[0],D[O(this.target)]=this,this._props={},t&&this.add(t)}e.register=function(e){v=e,j()};var t=e.prototype;return t.get=function(e,t){var n=this._props[e]||console.warn(`Not tracking `+e+` velocity.`),r=parseFloat(t?n.v1:n.g(n.t,n.p))-parseFloat(n.v2),i=n.rCap;return i&&(r%=i,r!==r%(i/2)&&(r=r<0?r+i:r-i)),ee(r/((t?n.t1:C.time)-n.t2))},t.getAll=function(){var e={},t=this._props,n;for(n in t)e[n]=this.get(n);return e},t.isTracking=function(e){return e in this._props},t.add=function(e,t){e in this._props||(S||(C.add(A),w=C.time),S=this._props[e]=new ne(this.target,e,t,S))},t.remove=function(e){var t=this._props[e],n,r;t&&(n=t._prev,r=t._next,n&&(n._next=r),r?r._prev=n:S===t&&(C.remove(A),S=0),delete this._props[e])},t.kill=function(e){for(var t in this._props)this.remove(t);e||delete D[O(this.target)]},e.track=function(t,n,r){y||j();for(var i=[],a=b(t),o=n.split(`,`),s=(r||``).split(`,`),c=a.length,l,u;c--;){for(l=k(a[c])||new e(a[c]),u=o.length;u--;)l.add(o[u],s[u]||s[0]);i.push(l)}return i},e.untrack=function(e,t){var n=(t||``).split(`,`);b(e).forEach(function(e){var t=k(e);t&&(n.length?n.forEach(function(e){return t.remove(e)}):t.kill(1))})},e.isTracking=function(e,t){var n=k(e);return n&&n.isTracking(t)},e.getVelocity=function(e,t){var n=k(e);return!n||!n.isTracking(t)?console.warn(`Not tracking velocity of `+t):n.get(t)},e}();M.getByTarget=k,E()&&v.registerPlugin(M);var N,P,F,I,L,R,re,ie,ae,z,B,V,H,U,W=M.getByTarget,G=function(){return N||typeof window<`u`&&(N=window.gsap)&&N.registerPlugin&&N},oe=function(e){return typeof e==`string`},K=function(e){return typeof e==`number`},q=function(e){return typeof e==`object`},J=function(e){return typeof e==`function`},se=1,Y=Array.isArray,ce=function(e){return e},X=1e10,le=1/X,ue=.05,de=function(e){return Math.round(e*1e4)/1e4},fe=function(e,t,n){for(var r in t)!(r in e)&&r!==n&&(e[r]=t[r]);return e},pe=function e(t){var n={},r,i;for(r in t)n[r]=q(i=t[r])&&!Y(i)?e(i):i;return n},me=function(e,t,n,r,i){var a=t.length,o=0,s=X,c,l,u,d;if(q(e)){for(;a--;){for(u in c=t[a],l=0,e)d=c[u]-e[u],l+=d*d;l<s&&(o=a,s=l)}if((i||X)<X&&i<Math.sqrt(s))return e}else for(;a--;)c=t[a],l=c-e,l<0&&(l=-l),l<s&&c>=r&&c<=n&&(o=a,s=l);return t[o]},he=function(e,t,n,r,i,a,o){if(e.end===`auto`)return e;var s=e.end,c,l;if(n=isNaN(n)?X:n,r=isNaN(r)?-X:r,q(t)){if(c=t.calculated?t:(J(s)?s(t,o):me(t,s,n,r,a))||t,!t.calculated){for(l in c)t[l]=c[l];t.calculated=!0}c=c[i]}else c=J(s)?s(t,o):Y(s)?me(t,s,n,r,a):parseFloat(s);return c>n?c=n:c<r&&(c=r),{max:c,min:c,unitFactor:e.unitFactor}},Z=function(e,t,n){return isNaN(e[t])?n:+e[t]},Q=function(e,t){return t*ue*e/z},ge=function(e,t,n){return Math.abs((t-e)*z/n/ue)},_e={resistance:1,checkpoint:1,preventOvershoot:1,linkedProps:1,radius:1,duration:1},ve=function(e,t,n,r){if(t.linkedProps){for(var i=t.linkedProps.split(`,`),a={},o=0,s,c,l,u,d;o<i.length;o++)s=i[o],c=t[s],c&&(K(c.velocity)?l=c.velocity:(u||=W(e),l=u&&u.isTracking(s)?u.get(s):0),d=Math.abs(l/Z(c,`resistance`,r)),a[s]=parseFloat(n(e,s))+Q(l,d));return a}},ye=function(e,t,n,r,i,a){if(n===void 0&&(n=10),r===void 0&&(r=.2),i===void 0&&(i=1),a===void 0&&(a=0),oe(e)&&(e=I(e)[0]),!e)return 0;var o=0,s=X,c=t.inertia||t,l=ae(e).get,u=Z(c,`resistance`,R.resistance),d,f,p,m,h,g,_,v,y,b=ve(e,c,l,u);for(d in c)_e[d]||(f=c[d],q(f)||(v||=W(e),v&&v.isTracking(d)?f=K(f)?{velocity:f}:{velocity:v.get(d)}:(m=+f||0,p=Math.abs(m/u))),q(f)&&(K(f.velocity)?m=f.velocity:(v||=W(e),m=v&&v.isTracking(d)?v.get(d):0),p=B(r,n,Math.abs(m/Z(f,`resistance`,u))),h=parseFloat(l(e,d))||0,g=h+Q(m,p),`end`in f&&(f=he(f,b&&d in b?b:g,f.max,f.min,d,c.radius,m),a&&(V===t&&(V=c=pe(t)),c[d]=fe(f,c[d],`end`))),`max`in f&&g>+f.max+le?(y=f.unitFactor||R.unitFactors[d]||1,_=h>f.max&&f.min!==f.max||m*y>-15&&m*y<45?r+(n-r)*.1:ge(h,f.max,m),_+i<s&&(s=_+i)):`min`in f&&g<+f.min-le&&(y=f.unitFactor||R.unitFactors[d]||1,_=h<f.min&&f.min!==f.max||m*y>-45&&m*y<15?r+(n-r)*.1:ge(h,f.min,m),_+i<s&&(s=_+i)),_>o&&(o=_)),p>o&&(o=p));return o>s&&(o=s),o>n?n:o<r?r:o},be=function(){N=G(),N&&(F=N.parseEase,I=N.utils.toArray,re=N.utils.getUnit,ae=N.core.getCache,B=N.utils.clamp,H=N.core.getStyleSaver,U=N.core.reverting||function(){},L=F(`power3`),z=L(.05),ie=N.core.PropTween,N.config({resistance:100,unitFactors:{time:1e3,totalTime:1e3,progress:1e3,totalProgress:1e3}}),R=N.config(),N.registerPlugin(M),P=1)},$={version:`3.11.4`,name:`inertia`,register:function(e){N=e,be()},init:function(e,t,n,r,i){P||be();var a=W(e);if(t===`auto`){if(!a){console.warn(`No inertia tracking on `+e+`. InertiaPlugin.track(target) first.`);return}t=a.getAll()}this.styles=H&&typeof e.style==`object`&&H(e),this.target=e,this.tween=n,V=t;var o=e._gsap,s=o.get,c=t.duration,l=q(c),u=t.preventOvershoot||l&&c.overshoot===0,d=Z(t,`resistance`,R.resistance),f=K(c)?c:ye(e,t,l&&c.max||10,l&&c.min||.2,l&&`overshoot`in c?+c.overshoot:+!u,!0),p,m,h,g,_,v,y,b,x;for(p in t=V,V=0,x=ve(e,t,s,d),t)_e[p]||(m=t[p],J(m)&&(m=m(r,e,i)),K(m)?_=m:q(m)&&!isNaN(m.velocity)?_=+m.velocity:a&&a.isTracking(p)?_=a.get(p):console.warn(`ERROR: No velocity was defined for `+e+` property: `+p),v=Q(_,f),b=0,h=s(e,p),g=re(h),h=parseFloat(h),q(m)&&(y=h+v,`end`in m&&(m=he(m,x&&p in x?x:y,m.max,m.min,p,t.radius,_)),`max`in m&&+m.max<y?u||m.preventOvershoot?v=m.max-h:b=m.max-h-v:`min`in m&&+m.min>y&&(u||m.preventOvershoot?v=m.min-h:b=m.min-h-v)),this._props.push(p),this.styles&&this.styles.save(p),this._pt=new ie(this._pt,e,p,h,0,ce,0,o.set(e,p,this)),this._pt.u=g||0,this._pt.c1=v,this._pt.c2=b);return n.duration(f),se},render:function(e,t){var n=t._pt;if(e=L(t.tween._time/t.tween._dur),e||!U())for(;n;)n.set(n.t,n.p,de(n.s+n.c1*e+n.c2*e*e)+n.u,n.d,e),n=n._next;else t.styles.revert()}};`track,untrack,isTracking,getVelocity,getByTarget`.split(`,`).forEach(function(e){return $[e]=M[e]}),G()&&N.registerPlugin($),n.registerPlugin(i,$);var xe=class extends a{constructor(e,t,n){super(),this.app=e,this.gl=t,this.main=n,this.sizes=this.app.sizes,this.ALLsplitItems=[...this.main.querySelectorAll(`.project_item-split`)],this.nums=this.main.querySelectorAll(`.num_item`),this.currentWidth=window.innerWidth,this.breakpoint={tablet:1024,mobile:479},this.cols=this.getColLength(),this.resizeCounter=0,this.requests=[],this.projectsSplit=this.cols==5?this.ALLsplitItems.filter(e=>e.classList.contains(`is-pc`)):this.cols==3?this.ALLsplitItems.filter(e=>e.classList.contains(`is-tablet`)):this.ALLsplitItems.filter(e=>e.classList.contains(`is-mob`)),this.projectsSplit.forEach(e=>{let t=Math.floor(Math.random()*window.innerHeight);this.init(e,t)}),this.setNumber(this.nums),this.projectScrollSpeed=[0,0,0,0,0],this.projectScrollDelta=[0,0,0,0,0]}init(e,t){let a=window.innerWidth<this.breakpoint.mobile?100:t,o=0,s=a,c=a,l=a,u=Array.from(e.parentElement.children).indexOf(e),d=e,f=d.querySelectorAll(`.project_item`),p=d.querySelectorAll(`.num_item`),m=e.querySelector(`a`),h=f[0].clientHeight,g=f.length*h,_=p[0].clientHeight,v=p.length*_;this.updateScroll(a,f,p,h,g,_,v),d.addEventListener(`wheel`,e=>c=this.handleMouseWheel(e,c)),i.create(e,{type:`y`,inertia:!0,onDragStart:()=>m.style.setProperty(`pointer-events`,`none`),onDrag:function(){n.set(e,{y:0,zIndex:1}),c+=this.deltaY*.8},onDragEnd:()=>m.style.setProperty(`pointer-events`,`all`)}),this.on(`resize`,()=>{h=f[0].clientHeight,g=f.length*h,_=p[0].clientHeight,v=p.length*_,this.updateScroll(l,f,p,h,g,_,v,u)});let y=r.add(()=>{l=this.lerp(l,c,.1),o=l-s,this.projectScrollDelta[u]=o,Math.floor(s)!=Math.floor(l)&&(this.updateScroll(l,f,p,h,g,_,v,u),this.projectScrollSpeed[u]=Math.abs(o)),s=l});this.on(`destroy`,()=>y())}lerp(e,t,n){return e*(1-n)+t*n}handleMouseWheel(e,t){return t-=e.deltaY*.9}updateScroll(e,t,r,i,a,o,s,c){n.set(t,{"--y":t=>t*i+e,modifiers:{"--y":(e,t)=>`${n.utils.wrap(-i,a-i,parseInt(e))}px`},onUpdate:()=>this.trigger(`scroll${c}`)}),n.set(r,{"--y":t=>t*o+e,modifiers:{"--y":(e,t)=>`${n.utils.wrap(-o,s-o,parseInt(e))}px`}})}getColLength(){return this.sizes.width>this.breakpoint.tablet?5:this.sizes.width>this.breakpoint.mobile?3:1}resize(){this.currentWidth!=window.innerWidth&&(this.currentWidth>this.breakpoint.tablet&&window.innerWidth<this.breakpoint.tablet||this.currentWidth<this.breakpoint.tablet&&window.innerWidth>this.breakpoint.tablet||this.currentWidth>this.breakpoint.mobile&&window.innerWidth<this.breakpoint.mobile||this.currentWidth<this.breakpoint.mobile&&window.innerWidth>this.breakpoint.mobile?(this.resizeCounter++,this.trigger(`destroy`),this.cols=this.getColLength(),this.projectsSplit=this.cols==5?this.ALLsplitItems.filter(e=>e.classList.contains(`is-pc`)):this.cols==3?this.ALLsplitItems.filter(e=>e.classList.contains(`is-tablet`)):this.ALLsplitItems.filter(e=>e.classList.contains(`is-mob`)),this.projectsSplit.forEach(e=>{let t=Math.floor(Math.random()*window.innerHeight);this.init(e,t)})):this.trigger(`resize`)),this.currentWidth=window.innerWidth}setNumber(e){let t=[...e].map(e=>e.querySelector(`.num_dot`).getBoundingClientRect().top.toFixed(0));e.forEach((e,n)=>{e.setAttribute(`data-top`,t[n]),e.querySelector(`.num_text`).textContent=t[n]})}},Se=`#version 300 es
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
}`,Ce=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform vec2 uImageAspect;
uniform vec2 uItemRes;
uniform vec2 uQuad;
uniform vec2 uScreen;
uniform float uAlpha;

in vec2 vUv;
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

vec4 sampleImage(vec2 local)
{
    float frame = photoFrame(local);
    if(frame <= 0.0) return vec4(0.0);
    return vec4(texture(uTexture, getCoverUv(local, uImageAspect, uItemRes)).rgb, frame);
}

void main()
{
    vec2 screenUv = vClip.xy / vClip.w * 0.5 + 0.5;
    
    vec2 local = (vUv - 0.5) * uQuad / uItemRes + 0.5;
    photoAA = fwidth(local);

    vec4 color = smearedPhoto(local, screenUv, uScreen / uItemRes);
    fragColor = vec4(color.rgb, color.a * uAlpha);
}`;n.registerPlugin(c);var we=.12,Te=class{constructor(e,t,n,r){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.ALLsplitItems=[...this.main.querySelectorAll(`.project_item-split`)],this.scene=this.gl.scene,this.sizes=this.app.sizes,this.breakpoint={tablet:1024,mobile:479},this.init()}init(){this.currentWidth=window.innerWidth,this.cols=this.getColLength(),this.splitItems=this.cols==5?this.ALLsplitItems.filter(e=>e.classList.contains(`is-pc`)):this.cols==3?this.ALLsplitItems.filter(e=>e.classList.contains(`is-tablet`)):this.ALLsplitItems.filter(e=>e.classList.contains(`is-mob`)),this.imgsPerProject=this.splitItems[0].querySelectorAll(`.project_item`).length,this.items=Array.from({length:this.splitItems.length},(e,t)=>Array.from(this.splitItems[t].querySelectorAll(`.project_item`))).flat(),this.imgs=Array.from({length:this.splitItems.length},(e,t)=>Array.from(this.splitItems[t].querySelectorAll(`img`))).flat(),this.settings(),this.setMaterial(),this.addImgs(),this.setPosition(`all`)}settings(){this.setts={}}getColLength(){return this.sizes.width>this.breakpoint.tablet?5:this.sizes.width>this.breakpoint.mobile?3:1}setMaterial(){this.program=f(this.ctx,{vertex:Se,fragment:Ce,transparent:!0,uniforms:{uTexture:{value:0},uFlow:{value:0},uItemRes:{value:new s},uImageAspect:{value:new s},uQuad:{value:new s},uScreen:{value:new s},uAlpha:{value:0},uHover:{value:0},uShift:{value:0}}})}addImgs(){this.projects=Array.from({length:this.cols},()=>[]),this.imgsStore=this.items.map(e=>{let t=e.querySelector(`.project_img`),n=t.querySelector(`img`),r=Number(n.getAttribute(`width`)),i=Number(n.getAttribute(`height`)),a=t.getBoundingClientRect(),s=p(this.program.uniforms);s.uTexture.value=this.resources.items[n.alt],s.uImageAspect.value.set(r,i),s.uItemRes.value.set(a.width,a.height);let c=new o(this.ctx),l=u(this.ctx,{geometry:c,program:this.program,uniforms:s,parent:this.scene});l.scale.set(a.width,a.height,1);let d=t.closest(`.project_item-split`),f=Array.from(d.parentElement.children).indexOf(d),m={item:t,mesh:l,material:l.material};return this.projects[f].push(m),l.visible=!1,m})}setPosition(e){if(e==`all`)this.imgsStore.forEach(e=>this.place(e));else{if(e>this.cols-1)return;this.projects[e].forEach(e=>this.place(e))}}place(e){let t=e.item.getBoundingClientRect();e.mesh.position.x=t.left+t.width/2-this.sizes.width/2,e.mesh.position.y=-t.top-t.height/2+this.sizes.height/2,this.fit(e)}fit({mesh:e,material:t}){let{uItemRes:n,uQuad:r,uScreen:i,uHover:a}=t.uniforms,o=a.value>0?this.sizes.width*we*2:0;r.value.set(n.value.x+o,n.value.y+o),i.value.set(this.sizes.width,this.sizes.height),e.scale.set(r.value.x,r.value.y,1)}resize(e){e||(this.cols=this.getColLength(),this.imgsStore.forEach(({item:e,material:t})=>{let n=e.getBoundingClientRect();t.uniforms.uItemRes.value.set(n.width,n.height)}),this.setPosition(`all`))}update(){this.imgsStore.forEach(e=>{let t=e.material.uniforms.uHover.value>0;(t||e.padded)&&(this.fit(e),e.padded=t)})}destroy(){this.imgsStore.forEach(({mesh:e})=>{e.setParent(null),e.geometry.remove()}),this.program.remove()}},Ee=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,De=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;

uniform sampler2D uMap;
uniform float uOpacity;
uniform vec3 uColor;

in vec2 vUv;

void main()
{
    fragColor = vec4(uColor, texture(uMap, vUv).a * uOpacity);
}`;n.registerPlugin(c);var Oe=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),ke=class{constructor(e,t,n,r){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.resources=r,this.images=this.gl.world.images,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.fill=`#ffffff`,this.color=Oe(getComputedStyle(document.documentElement).getPropertyValue(`--red`).trim()),this.init()}init(){this.destroyed=!1,this.dpr=this.sizes.pixelRatio,this.cols=this.images.cols,this.splitItems=this.images.splitItems,this.items=this.images.items,this.projects=Array.from({length:this.cols},()=>[]),this.textItems=[...this.items.map(e=>[...e.querySelectorAll(`._24`)])].flat(),this.settings(),this.setMaterial(),this.getItems(),this.setPosition(`all`),document.fonts.ready.then(()=>{this.destroyed||this.itemsStore.forEach(e=>this.drawText(e))})}settings(){this.setts={}}getItems(){this.itemsStore=this.textItems.map(e=>{let t=document.createElement(`canvas`),n=new m(this.ctx,{generateMipmaps:!1,minFilter:this.ctx.LINEAR,magFilter:this.ctx.LINEAR}),r=p(this.program.uniforms);r.uMap.value=n;let i=e.getBoundingClientRect(),a=new o(this.ctx),s=u(this.ctx,{geometry:a,program:this.program,uniforms:r,parent:this.scene});s.scale.set(i.width,i.height,1);let c=e.closest(`.project_item-split`),l=Array.from(c.parentElement.children).indexOf(c),d={item:e,mesh:s,material:s.material,canvas:t,texture:n};return this.drawText(d),this.projects[l].push(d),s.visible=!1,d})}setMaterial(){this.program=f(this.ctx,{vertex:Ee,fragment:De,transparent:!0,uniforms:{uMap:{value:0},uOpacity:{value:0},uColor:{value:this.color}}})}drawText({item:e,canvas:t,texture:n,mesh:r}){let i=getComputedStyle(e),a=e.getBoundingClientRect(),o=e.textContent.trim(),s=t.getContext(`2d`);t.isConnected||(t.style.cssText=`position:fixed;left:-9999px;top:0;-webkit-font-smoothing:antialiased`,document.body.appendChild(t)),t.width=Math.max(1,Math.ceil(a.width*this.dpr)),t.height=Math.max(1,Math.ceil(a.height*this.dpr)),r.scale.set(t.width/this.dpr,t.height/this.dpr,1),s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),s.scale(this.dpr,this.dpr),s.font=`${i.fontWeight} ${i.fontSize} ${i.fontFamily}`,`letterSpacing`in s&&(s.letterSpacing=i.letterSpacing),s.textBaseline=`alphabetic`,s.fillStyle=this.fill;let c=s.measureText(o),l=c.fontBoundingBoxAscent??c.actualBoundingBoxAscent,u=c.fontBoundingBoxDescent??c.actualBoundingBoxDescent,d=Math.round(((a.height-(l+u))/2+l)*this.dpr)/this.dpr;s.fillText(o,0,d),n.image=t,n.needsUpdate=!0}setPosition(e){e==`all`?this.itemsStore.forEach(e=>this.place(e)):e<=this.cols-1&&this.projects[e].forEach(e=>this.place(e))}place({mesh:e,item:t}){let n=t.getBoundingClientRect(),r=e=>Math.round(e*this.dpr)/this.dpr;e.position.x=r(n.left)+e.scale.x/2-this.sizes.width/2,e.position.y=-(r(n.top)+e.scale.y/2)+this.sizes.height/2}resize(e){e||(this.dpr=this.sizes.pixelRatio,this.itemsStore.forEach(e=>{this.drawText(e),this.place(e)}))}update(){}destroy(){this.destroyed=!0,this.itemsStore.forEach(({mesh:e,texture:t,canvas:n})=>{e.setParent(null),e.geometry.remove(),d(t),n.remove()}),this.program.remove()}},Ae=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uScrollSpeed;
uniform float uLeft;
uniform vec2 uBounds;
out vec2 vUv;

void main()
{
    
    float stretch = 1.0 - 0.01 * clamp(uScrollSpeed, 0.0, 60.0);
    vec2 reach = clamp(uLeft + (uBounds - uLeft) / stretch + vec2(-0.05, 0.05), 0.0, 1.0);
    float x = mix(reach.x, reach.y, uv.x);

    vUv = vec2(x, uv.y);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(x - 0.5, position.yz, 1.0);
}`,je=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform float uScrollSpeed;
uniform float uLeft;
uniform float uHover;
uniform vec2 uBounds;

float PI = 3.1415926535897932384626433832795;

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

vec2 deformationCurve(vec2 uv, vec2 offset)
{
    vec2 tempPos = uv;
    tempPos.x = uv.x + sin(uv.y * PI) * offset.x;
    tempPos.y = uv.y + sin(uv.x * PI) * offset.y;
    return tempPos;
}

vec4 rgbShift(sampler2D textureImage, vec2 uv, vec2 offset)
{
    float r = texture(textureImage, uv + offset).r;
    float g = texture(textureImage, uv).g;
    float b = texture(textureImage, uv - offset).b;
    float alpha = texture(textureImage, uv).a ;
    return vec4(r, g, b, alpha);
}

float disp = 0.0;
float pushed = 0.0;

vec4 sampleColumn(vec2 uv)
{
    if(uv.x < uBounds.x || uv.x > uBounds.y) return vec4(0.0);
    
    vec2 res = vec2(textureSize(uTexture, 0));
    return texture(uTexture, mix((floor(uv * res) + 0.5) / res, uv, pushed));
}

void main()
{
    
    vec4 trail = min(texture(uDisplacement, vUv), vec4(1.0));
    vec2 push = cursorPush(vUv, vec2(1.0));
    pushed = clamp(length(push * vec2(textureSize(uTexture, 0))), 0.0, 1.0);
    vec2 screenUv = vUv - push;
    vec2 uv = screenUv;

    float speed = clamp(uScrollSpeed, 0.0, 60.0);
    float normalizedSpeed = clamp(uScrollSpeed / 20.0, 0.0, 1.0);
    float invertStrength = pow(normalizedSpeed, 1.2); 

    float area = smoothstep(0.3, 0., screenUv.y);
    area = pow(area, 2.0);

    float area2 = smoothstep(0.7, 1.0, screenUv.y);
    area2 = pow(area2, 2.0);

    area += area2;

    uv.x -= (screenUv.x - uLeft) * 0.1 * area * speed * 0.1;
    
    vec4 displacement = trail;
    
    
    

    vec2 redUv = uv;
    vec2 greenUv = uv;
    vec2 blueUv = uv;

    vec4 textureColor = sampleColumn(uv);

    vec2 shift = displacement.rg * 0.0005;
    float displacementStength = length(displacement.rg);
    displacementStength = clamp(displacementStength, 0.0, 0.6);

    float redStrength = 1.0 + displacementStength * .25;
    redUv += shift * redStrength;

    float greenStrength = 1.0 + displacementStength * 1.5;
    greenUv += shift * greenStrength;

    float blueStrength = 1.0 + displacementStength * 2.;
    blueUv += shift * blueStrength;

    redUv += photoShift;
    blueUv -= photoShift;

    float red = sampleColumn(redUv).r;
    float green = sampleColumn(greenUv).g;
    float blue = sampleColumn(blueUv).b;

    textureColor.r = red;
    textureColor.g = green;
    textureColor.b = blue;

    vec4 visualDisplacement = displacement;
    visualDisplacement *= 0.5;
    visualDisplacement += 0.5;

    float displacementStep = step(0.5, disp);

    vec4 final = displacementStep * visualDisplacement + (1.0 - displacementStep) * textureColor;

    
    fragColor = vec4(final.rgb, textureColor.a);

    
}`;n.registerPlugin(c);var Me=class{constructor(e,t,n){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.init()}init(){this.images=this.gl.world.images,this.cols=this.images.cols,this.items=this.images.items,this.settings(),this.setMaterial(),this.setMesh()}settings(){this.setts={}}setMaterial(){this.program=f(this.ctx,{vertex:Ae,fragment:je,transparent:!0,uniforms:{uTexture:{value:0},uScrollSpeed:{value:0},uHover:{value:0},uLeft:{value:0},uBounds:{value:new s(-1,2)},uDisplacement:{value:this.gl.fluidTexture},uField:{value:0},uPush:{value:0},uShift:{value:0}}}),this.program.setBlendFunc(this.ctx.ONE,this.ctx.ONE_MINUS_SRC_ALPHA,this.ctx.ONE,this.ctx.ONE_MINUS_SRC_ALPHA)}setMesh(){this.geometry=new o(this.ctx),this.leftProject=Array.from({length:this.cols},(e,t)=>(this.items[this.images.imgsPerProject*t].getBoundingClientRect().left+this.items[this.images.imgsPerProject*t].clientWidth/2)/this.sizes.width),this.meshs=Array.from({length:this.cols},(e,t)=>{let n=u(this.ctx,{geometry:this.geometry,program:this.program,uniforms:p(this.program.uniforms),parent:this.scene});return n.scale.set(this.sizes.width,this.sizes.height,1),n.material.uniforms.uLeft.value=this.leftProject[t],n.visible=!1,n}),this.setBounds()}setBounds(){this.meshs.forEach((e,t)=>{let n=this.leftProject[t],r=-1,i=2;this.leftProject.forEach(e=>{e<n&&(r=Math.max(r,(e+n)/2)),e>n&&(i=Math.min(i,(e+n)/2))}),e.material.uniforms.uBounds.value.set(r,i)})}resize(e){e||(this.cols=this.images.cols,this.items=this.images.items,this.leftProject=Array.from({length:this.cols},(e,t)=>(this.items[this.images.imgsPerProject*t].getBoundingClientRect().left+this.items[this.images.imgsPerProject*t].clientWidth/2)/this.sizes.width),this.meshs.forEach((e,t)=>{e.scale.set(this.sizes.width,this.sizes.height,1),e.material.uniforms.uLeft.value=this.leftProject[t]}),this.setBounds())}update(){this.meshs.forEach(e=>e.material.uniforms.uDisplacement.value=this.gl.fluidTexture)}destroy(){this.meshs.forEach(e=>e.setParent(null)),this.geometry.remove(),this.program.remove()}},Ne=e=>{let n=[];return e.forEach((e,r)=>{let i=e.querySelector(`img`);if(i){let e=t(i),r=i.alt;n.push({url:e,name:r,type:`textureLoader`})}}),n},Pe=class extends a{constructor(e,t,n){super(),this.app=e,this.gl=t,this.main=n,this.sizes=this.app.sizes,this.ctx=this.gl.ctx,this.renderer=this.gl.renderer.instance,this.camera=this.gl.camera.instance,this.scene=this.gl.scene,this.currentWidth=this.sizes.width,this.initWidth=this.sizes.width,this.breakpoint={tablet:1024,mobile:479},this.destroyed=!1,this.loadedOnce=!1,this.first=!0,this.resized=!1,this.isLoading=!1,this.hovered=[],this.gl.getPaint=!1,this.initWidth>1024?this.load():setTimeout(()=>this.trigger(`loaded`)),this.initWidth<=1024&&this.loadImages(),this.scroll=new xe(this.app,this.gl,this.main)}load(){this.splitItems=this.main.querySelectorAll(`.project_item-split.is-pc`),this.projectItems=[],this.splitItems.forEach(e=>this.projectItems.push(e.querySelector(`.project_img`))),this.splitsContainer=this.main.querySelector(`.projects_grid.is-pc`),this.splits=Array.from(this.splitsContainer.querySelectorAll(`.project_item-split`));for(let e=this.splits.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.splits[e],this.splits[t]]=[this.splits[t],this.splits[e]]}this.splitsContainer.innerHTML=``,this.splits.forEach(e=>this.splitsContainer.appendChild(e)),this.sources=Ne(this.projectItems),this.resources=new h(this.sources,this.ctx),this.loadedOnce=!0,this.resources.on(`ready`,()=>this.init())}init(){this.target||=new e(this.ctx,{width:this.sizes.width*this.sizes.pixelRatio,height:this.sizes.height*this.sizes.pixelRatio}),this.loaded=!0,this.images=new Te(this.app,this.main,this.gl,this.resources),this.text=new ke(this.app,this.main,this.gl,this.resources),this.output=new Me(this.app,this.main,this.gl),this.setPhotos(),this.cols=this.images.cols,this.projects=this.images.projects,this.textProjects=this.text.projects,this.setScroll(),this.trigger(`loaded`),this.gl.loaded=!0}iniAfterDestroy(){this.loaded=!0,this.output.meshs=[],this.images.init(),this.text.init(),this.output.init(),this.cols=this.images.cols,this.projects=this.images.projects,this.textProjects=this.text.projects,this.target||=new e(this.ctx,{width:this.sizes.width*this.sizes.pixelRatio,height:this.sizes.height*this.sizes.pixelRatio}),this.setPhotos(),n.delayedCall(.1,()=>{this.first=!0,this.destroyed=!1,this.images.setPosition(`all`),this.images.resize(!1),this.text.resize(!1),this.output.resize(!1)})}setScroll(){this.loaded&&(this.scroll.on(`scroll0`,()=>{this.images.setPosition(0),this.text.setPosition(0)}),this.scroll.on(`scroll1`,()=>{this.images.setPosition(1),this.text.setPosition(1)}),this.scroll.on(`scroll2`,()=>{this.images.setPosition(2),this.text.setPosition(2)}),this.scroll.on(`scroll3`,()=>{this.images.setPosition(3),this.text.setPosition(3)}),this.scroll.on(`scroll4`,()=>{this.images.setPosition(4),this.text.setPosition(4)}))}setPhotos(){this.photos=new _(this.app,this.gl),this.images.imgsStore.forEach(({item:e,material:t})=>this.photos.add(e,t.uniforms))}update(){this.loaded&&this.photos&&(this.photos.update(!this.destroyed,-this.columnFlow())&&(this.gl.renderer.dirty=!0),this.getTexure())}columnFlow(){let e=this.photos.field.pointer.x/this.sizes.width,t=this.output.leftProject,n=0;return t.forEach((r,i)=>{Math.abs(r-e)<Math.abs(t[n]-e)&&(n=i)}),this.scroll.projectScrollDelta[n]??0}getTexure(){let e=this.output.meshs,t=this.images.cols;if(this.destroyed||!this.target||e.length!==t){e.forEach(e=>e.visible=!1);return}this.images.update();let n=this.resized===!0||this.first||this.isLoading;for(let r=0;r<t;r++){let t=e[r].material.uniforms,i=this.projects[r].some(e=>e.material.uniforms.uHover.value!=0);(t.uScrollSpeed.value!=this.scroll.projectScrollSpeed[r]||i||this.hovered[r])&&(n=!0),this.hovered[r]=i,t.uScrollSpeed.value=this.scroll.projectScrollSpeed[r],t.uTexture.value=this.target.texture,t.uDisplacement.value=this.gl.fluidTexture,t.uField.value=this.photos.field.texture,t.uPush.value=g.distort*.1,t.uShift.value=g.shift}n&&this.updateTexture(),this.first=!1,e.forEach(e=>e.visible=!0)}updateTexture(){let e=[...this.projects,...this.textProjects].flat(),t=this.gl.bg.mesh.visible;this.gl.bg.mesh.visible=!1,this.output.meshs.forEach(e=>e.visible=!1),e.forEach(({mesh:e})=>e.visible=!0),this.renderer.render({scene:this.scene,camera:this.camera,target:this.target}),e.forEach(({mesh:e})=>e.visible=!1),this.gl.bg.mesh.visible=t}alwaysResize(){this.scroll.resize()}resize(){this.loaded&&(this.checkDestroy(),this.images&&this.images.resize(this.destroyed),this.text&&this.text.resize(this.destroyed),this.output&&this.output.resize(this.destroyed),this.images&&(this.cols=this.images.cols),this.images&&(this.projects=this.images.projects),this.text&&(this.textProjects=this.text.projects),this.target?.setSize(window.innerWidth*this.sizes.pixelRatio,window.innerHeight*this.sizes.pixelRatio),this.resized=!0,setTimeout(()=>this.resized=!1,1e3))}resizeToMobile(){this.loaded=!1,this.imgsLoaded||this.loadImages()}resizeFromMobile(){this.loadedOnce?setTimeout(()=>{this.images.imgsStore.forEach(({material:e})=>e.uniforms.uAlpha.value=1),this.text.itemsStore.forEach(({material:e})=>e.uniforms.uOpacity.value=1),this.first=!0},500):this.on(`loaded`,()=>{setTimeout(()=>{this.images.imgsStore.forEach(({material:e})=>e.uniforms.uAlpha.value=1),this.text.itemsStore.forEach(({material:e})=>e.uniforms.uOpacity.value=1),this.first=!0},500)})}onMouseMove(e,t){this.photos?.move(e)}resetPointer(e){this.photos?.reset(e)}checkDestroy(){this.currentWidth!=window.innerWidth&&(this.currentWidth>this.breakpoint.tablet&&window.innerWidth<this.breakpoint.tablet||this.currentWidth<this.breakpoint.tablet&&window.innerWidth>this.breakpoint.tablet||this.currentWidth>this.breakpoint.mobile&&window.innerWidth<this.breakpoint.mobile||this.currentWidth<this.breakpoint.mobile&&window.innerWidth>this.breakpoint.mobile)&&(this.destroyed=!0,this.destroy(),this.scroll.trigger(`destroy`),this.loaded=!1,n.delayedCall(.01,async()=>{this.iniAfterDestroy()})),this.currentWidth=window.innerWidth}destroy(){this.loaded&&(this.images.destroy(),this.text.destroy(),this.output.destroy(),l(this.target),this.target=null,this.photos?.destroy(),this.photos=null)}loadImages(){this.imgsLoaded=!0,this.gl.loaded=!0,this.mobImgs=this.main.querySelectorAll(`.project_img`),this.mobImgs.forEach(e=>{let n=e.querySelector(`img`),r=t(n);r&&(n.src=r)})}};export{Pe as default};