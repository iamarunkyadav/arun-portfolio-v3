import{t as e}from"./Renderer.X5dkpSHb.js";import{d as t,n,t as r}from"./Texture.XDTYAOG1.js";import{t as i}from"./Triangle.Cal7tHcB.js";import{t as a}from"./Vec2.BaQWhCpd.js";import{t as o}from"./Color.xVu7ktDx.js";import{t as s}from"./gsap.DLtO1XXh.js";import{t as c}from"./fluid.By1jK6PX.js";import{t as l}from"./MorphSVGPlugin.C4sMHCqu.js";var u={square:`M0,0 H100 V100 H0 Z`,scoopBr:`M0,0 H100 V50 C72.39,50 50,72.39 50,100 H0 Z`,scoopBl:`M0,0 H100 V100 H50 C50,72.39 27.61,50 0,50 Z`,scoopTr:`M0,0 H50 C50,27.61 72.39,50 100,50 V100 H0 Z`,scoopTl:`M50,0 H100 V100 H0 V50 C27.61,50 50,27.61 50,0 Z`,circle:`M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z`,diamond:`M50,0 L100,50 L50,100 L0,50 Z`,triTl:`M0,0 H100 L0,100 Z`,triTr:`M0,0 H100 V100 Z`,triBr:`M100,0 V100 H0 Z`,triBl:`M0,0 V100 H100 Z`,arch:`M0,100 V50 C0,22.39 22.39,0 50,0 C77.61,0 100,22.39 100,50 V100 Z`,leaf:`M100,0 C44.77,0 0,44.77 0,100 C55.23,100 100,55.23 100,0 Z`,quarter:`M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z`},d=Object.keys(u),f={square:8,circle:2,scoopBr:1,scoopBl:1,scoopTr:1,scoopTl:1,diamond:1,triTl:1,triTr:1,triBr:1,triBl:1,arch:1,leaf:1,quarter:1};s.registerPlugin(l);var p=3,m=1,h=2,g=5,_=4,v=.5,y=.2,b=.8,x=2,S=100,C=.72,w=class{constructor(e,t){this.instance=e,this.app=t,this.destroyed=!1,this.inView=!1,this.grid=this.instance.querySelector(`.lp-shapes_grid`),this.box=this.instance,this.hover=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,this.fit(),this.setCells(),this.generateCompact(),this.composeSteps(),this.build(),this.hover&&this.startSpotlight(),this.observer=new IntersectionObserver(([e])=>{this.inView=e.isIntersecting,e.isIntersecting?this.tl.play():this.tl.pause()},{rootMargin:`120px`}),this.observer.observe(this.instance),this.app.on(`resize.loopsiiShapes`,()=>this.fit())}fit(){let e=window.innerWidth<=1024?7:11;this.box.style.setProperty(`--cell-px`,`${this.box.clientWidth/e}px`)}setCells(){let e=e=>({col:parseInt(e.style.gridColumn,10)||1,row:parseInt(e.style.gridRow,10)||1}),t=[...this.grid.querySelectorAll(`.lp-shapes_cell`)];t.forEach(t=>{let{col:n,row:r}=e(t);t.style.setProperty(`--col0`,n),t.style.setProperty(`--row0`,r),t.style.setProperty(`--col`,n),t.style.setProperty(`--row`,r)}),this.cells=t.filter(e=>!e.classList.contains(`is-loop`)).map(t=>{let{col:n,row:r}=e(t);return{el:t,col0:n,row0:r,col:n,row:r,compact:n,svg:t.querySelector(`svg`),path:t.querySelector(`path`),shape:t.dataset.shape}});let n=t.filter(e=>e.classList.contains(`is-loop`)).map(e);this.fixed=n,this.blocked=new Set(n.map(e=>e.col+`:`+e.row));let r=t.map(e);this.cols=Math.max(...r.map(e=>e.col)),this.rows=Math.max(...r.map(e=>e.row))}generateCompact(){let e=this.cols-2,t=new Map;this.cells.forEach(e=>{t.has(e.row0)||t.set(e.row0,[]),t.get(e.row0).push(e)});let n=new Map;this.fixed.forEach(e=>{n.has(e.row)||n.set(e.row,new Set),n.get(e.row).add(e.col)}),t.forEach((t,r)=>{t.sort((e,t)=>e.col0-t.col0);let i=[...n.get(r)||[]].sort((e,t)=>e-t);if(!i.length){let n=2+Math.floor((e-t.length)/2);t.forEach(e=>e.compact=n++);return}let a=i[0],o=i[i.length-1],s=a-1;t.filter(e=>e.col0<a).reverse().forEach(e=>e.compact=s--),s=o+1,t.filter(e=>e.col0>o).forEach(e=>e.compact=s++),t.filter(e=>e.col0>a&&e.col0<o).forEach(e=>e.compact=e.col0)}),this.movers=this.cells.filter(e=>e.compact!==e.col0)}genShuffle(){let e=(e,t)=>e+`:`+t,t=[[1,0],[-1,0],[0,1],[0,-1]],n=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e};this.cells.forEach(e=>{e.col=e.col0,e.row=e.row0});let r=new Map;this.cells.forEach((t,n)=>r.set(e(t.col,t.row),n));let i=new Map,a=()=>{let t=[];for(let n=1;n<=this.rows;n++)for(let i=1;i<=this.cols;i++)!r.has(e(i,n))&&!this.blocked.has(e(i,n))&&t.push([i,n]);return t},o=(e,t)=>e>=1&&e<=this.cols&&t>=1&&t<=this.rows,s=(t,n,a)=>{let o=[];if(t.forEach(([t,s])=>{let c=r.get(e(n+t,a+s));if(i.has(c)){let[e,n]=i.get(c);if(e===t&&n===s)return}o.push({dir:[t,s],weight:s===0?1:g})}),!o.length)return null;let s=0;o.forEach(e=>s+=e.weight);let c=Math.random()*s;for(let e of o)if(c-=e.weight,c<0)return e.dir;return o[o.length-1].dir},c=[];for(let l=0;l<p;l++){let l=new Set,u=[];n(a()).forEach(([n,i])=>{let a=t.filter(([t,a])=>r.has(e(n+t,i+a))&&!l.has(e(n+t,i+a))),c=s(a,n,i);if(!c)return;let[d,f]=c,p=f===0?m:h,g=n+d,_=i+f,v=0;for(;v<p&&o(g,_)&&r.has(e(g,_))&&!l.has(e(g,_));)v++,u.push({index:r.get(e(g,_)),fromCol:g,fromRow:_,col:g-d,row:_-f}),l.add(e(g,_)),g+=d,_+=f}),u.forEach(t=>r.delete(e(t.fromCol,t.fromRow)));let d=new Map;u.forEach(t=>{r.set(e(t.col,t.row),t.index),this.cells[t.index].col=t.col,this.cells[t.index].row=t.row,d.set(t.index,[t.col-t.fromCol,t.row-t.fromRow])}),i=d,c.push(u)}let l=[];for(let e=2;e>=0;e--)l.push(c[e].map(e=>({index:e.index,fromCol:e.col,fromRow:e.row,col:e.fromCol,row:e.fromRow})));return this.cells.forEach(e=>{e.col=e.col0,e.row=e.row0}),[...c,...l]}compactMoves(e){return this.movers.map(t=>{let n=this.cells.indexOf(t);return e?{index:n,fromCol:t.col0,fromRow:t.row0,col:t.compact,row:t.row0}:{index:n,fromCol:t.compact,fromRow:t.row0,col:t.col0,row:t.row0}})}composeSteps(){this.steps=[];for(let e=0;e<_;e++){let e=this.genShuffle().map(e=>({moves:e,frame:null,hold:y}));this.steps.push(...e,{moves:this.compactMoves(!0),frame:1,hold:b},{moves:this.compactMoves(!1),frame:0,hold:y})}}build(){this.cells.forEach(e=>{e.el.style.setProperty(`--col`,e.col0),e.el.style.setProperty(`--row`,e.row0)}),this.box.style.setProperty(`--g`,0),this.tl=s.timeline({repeat:-1,paused:!0,defaults:{duration:v,ease:`power2.inOut`}});let e=0;this.steps.forEach(t=>{t.moves.forEach(t=>this.tl.to(this.cells[t.index].el,{"--col":t.col,"--row":t.row},e)),t.frame!==null&&this.tl.to(this.box,{"--g":t.frame,duration:v},e),this.tl.call(()=>this.morphStep(),null,e),e+=v+t.hold})}morphStep(){let e=this.cells.filter(e=>e.path);for(let t=0;t<Math.min(x,e.length);t++){let t=e.splice(Math.floor(Math.random()*e.length),1)[0],n=d.filter(e=>e!==t.shape),r=n.reduce((e,t)=>e+(f[t]||1),0),i=Math.random()*r,a=n[n.length-1];for(let e of n)if(i-=f[e]||1,i<0){a=e;break}t.shape=a,s.to(t.path,{morphSVG:u[a],duration:v,ease:`power2.inOut`,overwrite:`auto`})}}startSpotlight(){this.mouse={x:-9999,y:-9999},this.active=!1,this.frame=0,this.cells.forEach(e=>{let t=s.quickTo(e.svg,`scaleX`,{duration:.4,ease:`power3.out`}),n=s.quickTo(e.svg,`scaleY`,{duration:.4,ease:`power3.out`});e.scaleTo=e=>{t(e),n(e)}}),this.onMove=e=>{this.mouse.x=e.clientX,this.mouse.y=e.clientY},window.addEventListener(`pointermove`,this.onMove,{passive:!0}),this.app.on(`tick.loopsiiShapes`,()=>this.spotlight())}spotlight(){if(this.destroyed||!this.inView)return;let e=this.instance.getBoundingClientRect();if(!(this.mouse.x>=e.left-S&&this.mouse.x<=e.right+S&&this.mouse.y>=e.top-S&&this.mouse.y<=e.bottom+S))this.active&&this.cells.forEach(e=>e.scaleTo(1)),this.active=!1;else{this.active&&(this.frame=this.frame+1&3)!=0||this.cells.forEach(e=>{let t=e.svg.getBoundingClientRect();e.cx=t.left+t.width/2,e.cy=t.top+t.height/2}),this.active=!0;for(let e of this.cells){let t=Math.hypot(e.cx-this.mouse.x,e.cy-this.mouse.y);e.scaleTo(s.utils.clamp(C,1,s.utils.mapRange(0,S,C,1,t)))}}}destroy(){this.destroyed=!0,this.tl.kill(),this.observer.disconnect(),this.onMove&&window.removeEventListener(`pointermove`,this.onMove),this.app.off(`tick.loopsiiShapes`),this.app.off(`resize.loopsiiShapes`),this.cells.forEach(e=>{s.killTweensOf(e.path),s.killTweensOf(e.svg)})}},T=`#version 300 es

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,E=`#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform sampler2D uTrail;
uniform float uCellSize;
uniform float uThickness;
uniform float uThicknessBoost;
uniform vec3 uColor;
uniform vec3 uColorHot;
uniform float uBaseAlpha;
uniform float uHotAlpha;
uniform float uRevealOn;
uniform float uRevealT;
uniform float uRevealDur;
uniform float uRevealSpread;

in vec2 vUv;

out vec4 fragColor;

float ease(float t)
{
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

float lineReveal(float n, float a)
{
    float delay = uRevealSpread * abs(n - 0.5) * 2.0;
    float p = ease((uRevealT - delay) / max(uRevealDur, 1e-4));
    return clamp((p - abs(a - 0.5) * 2.0) * 200.0, 0.0, 1.0);
}

void main()
{
    vec2 px = vUv * uResolution;
    vec2 cell = px / uCellSize;
    vec2 deriv = fwidth(cell);

    float spot = clamp(texture(uTrail, vUv).r, 0.0, 1.0);

    vec2 gridDist = abs(fract(cell - 0.5) - 0.5) / max(deriv, vec2(1e-5));
    float thickness = uThickness + spot * uThicknessBoost;
    float coverV = 1.0 - smoothstep(0.0, 1.0, gridDist.x - (thickness - 1.0));
    float coverH = 1.0 - smoothstep(0.0, 1.0, gridDist.y - (thickness - 1.0));

    if(uRevealOn > 0.5)
    {
        float nV = floor(cell.x + 0.5) * uCellSize / uResolution.x;
        float nH = 1.0 - floor(cell.y + 0.5) * uCellSize / uResolution.y;
        coverV *= lineReveal(nV, 1.0 - vUv.y);
        coverH *= lineReveal(nH, vUv.x);
    }

    float coverage = max(coverV, coverH);
    float alpha = mix(uBaseAlpha, uHotAlpha, spot) * coverage;
    if(alpha < 0.001) discard;

    vec3 color = mix(uColor, uColorHot, spot);
    fragColor = vec4(color * alpha, alpha);
}`,D={cellSize:34,thickness:1,thicknessBoost:.5,color:`#FF6E6E`,baseAlpha:.15,hotAlpha:.4},O={duration:1,spread:.5},k=2500,A=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.destroyed=!1,this.mobile=this.sizes.width<=1024,this.canvas=this.instance.querySelector(`canvas`),this.word=this.instance.querySelector(`.lp-hero_word`),this.words=JSON.parse(this.word?.dataset.words||`[]`),this.wordIndex=0,this.visible=!1,this.dirty=!0,this.last=null,this.input=-1/0,this.stage={width:1,height:1},this.setGL(),this.resize();let n=this.instance.querySelector(`.lp-shapes`);n&&(this.shapes=new w(n,this.app)),this.mobile||(this.onMove=e=>this.move(e),window.addEventListener(`pointermove`,this.onMove,{passive:!0})),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,e.isIntersecting?this.reveal():this.uniforms.uRevealOn.value=0},{rootMargin:`-10% 0px`}),this.observer.observe(this.instance),this.layout=new ResizeObserver(()=>this.resize()),this.layout.observe(this.instance),this.words.length>1&&(this.cycle=s.delayedCall(2.4,()=>this.swap())),this.app.on(`tick.loopsiiHero`,()=>this.update()),this.app.on(`destroy.loopsiiHero`,()=>this.destroy())}setGL(){this.renderer=new e({canvas:this.canvas,alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,dpr:Math.min(this.sizes.pixelRatio,2)}),this.gl=this.renderer.gl,this.gl.clearColor(0,0,0,0);let s=new r(this.gl,{image:new Uint8Array([0,0,0,255]),width:1,height:1,generateMipmaps:!1});this.uniforms={uResolution:{value:new a(1,1)},uTrail:{value:s},uCellSize:{value:D.cellSize},uThickness:{value:D.thickness},uThicknessBoost:{value:D.thicknessBoost},uColor:{value:new o(D.color)},uColorHot:{value:new o(D.color)},uBaseAlpha:{value:D.baseAlpha},uHotAlpha:{value:D.hotAlpha},uRevealOn:{value:0},uRevealT:{value:0},uRevealDur:{value:O.duration},uRevealSpread:{value:O.spread}},this.mesh=new n(this.gl,{geometry:new i(this.gl),program:new t(this.gl,{vertex:T,fragment:E,uniforms:this.uniforms,transparent:!0,depthTest:!1,depthWrite:!1})}),this.mobile||(this.fluid=new c({sizes:this.stage,time:this.app.time},{renderer:{instance:this.renderer}}))}move(e){if(!this.visible)return;let t=this.instance.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height;if(n<0||n>1||r<0||r>1){this.last=null;return}let i=performance.now();if(this.last){let e=this.fluid.params.splatForce;this.fluid.splats.push({x:n,y:r,dx:(n-this.last.x)*e,dy:(r-this.last.y)*e}),this.fluid.lastInput=this.app.time?.elapsed??i,this.input=i}this.last={x:n,y:r}}swap(){this.wordIndex=(this.wordIndex+1)%this.words.length,s.timeline({onComplete:()=>this.cycle=s.delayedCall(2.4,()=>this.swap())}).to(this.word,{yPercent:-60,opacity:0,duration:.35,ease:`power2.in`}).add(()=>this.word.textContent=this.words[this.wordIndex]).fromTo(this.word,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.45,ease:`power3.out`})}reveal(){this.tween?.kill();let e=O.duration+O.spread;this.uniforms.uRevealOn.value=1,this.uniforms.uRevealT.value=0,this.tween=s.to(this.uniforms.uRevealT,{value:e,duration:e,ease:`none`,onUpdate:()=>this.dirty=!0,onComplete:()=>{this.uniforms.uRevealOn.value=0,this.dirty=!0}})}update(){if(this.destroyed||!this.visible)return;let e=!1;this.fluid&&performance.now()-this.input<k&&(e=this.fluid.update(),this.uniforms.uTrail.value=this.fluid.density.read.texture),(e||this.dirty)&&(this.dirty=!1,this.renderer.render({scene:this.mesh}))}resize(){if(this.destroyed)return;this.rect=this.instance.getBoundingClientRect();let e=Math.round(this.rect.width),t=Math.round(this.rect.height);(e!==this.stage.width||t!==this.stage.height)&&(this.stage.width=e,this.stage.height=t,this.renderer.setSize(e,t),this.uniforms.uResolution.value.set(e,t),this.fluid?.resize(),this.dirty=!0)}destroy(){this.destroyed=!0,this.tween?.kill(),this.cycle?.kill(),s.killTweensOf(this.word),this.observer.disconnect(),this.layout.disconnect(),this.onMove&&window.removeEventListener(`pointermove`,this.onMove),this.app.off(`tick.loopsiiHero`),this.app.off(`destroy.loopsiiHero`),this.fluid?.destroy(),this.shapes?.destroy(),this.mesh.geometry.remove(),this.mesh.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{A as default};