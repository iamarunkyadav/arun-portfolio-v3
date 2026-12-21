import{t as e}from"./gsap.DLtO1XXh.js";import{t}from"./ScrollTrigger.DcXRsn5E.js";import{t as n}from"./Renderer.X5dkpSHb.js";import{d as r,n as i,t as a}from"./Texture.XDTYAOG1.js";import{t as o}from"./Triangle.Cal7tHcB.js";import{t as s}from"./RenderTarget.DGcWpgFV.js";import{t as c}from"./Vec2.BaQWhCpd.js";var l=`#version 300 es

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,u=`#version 300 es
precision highp float;

uniform sampler2D tMap;
uniform vec2 uStep;
uniform float uSigma;

in vec2 vUv;

out vec4 fragColor;

void main()
{
    int radius = int(ceil(uSigma * 3.0));
    vec3 sum = vec3(0.0);
    float total = 0.0;

    for (int i = -radius; i <= radius; i++)
    {
        float weight = exp(-0.5 * float(i * i) / (uSigma * uSigma));
        sum += texture(tMap, vUv + uStep * float(i)).rgb * weight;
        total += weight;
    }

    fragColor = vec4(sum / total, 1.0);
}`,d=`#version 300 es
precision highp float;

uniform sampler2D tMap;
uniform vec2 uScale;
uniform vec2 uCenter;
uniform float uShade;

in vec2 vUv;

out vec4 fragColor;

void main()
{
    vec3 color = texture(tMap, (vUv - 0.5) * uScale + uCenter).rgb * uShade;
    
    color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    fragColor = vec4(color, 1.0);
}`,f={blur:35.5,zoom:1,shade:.41,x:.495,y:.529},p=class{constructor(e){this.canvas=e,this.destroyed=!1,this.io=new IntersectionObserver(([e])=>{e.isIntersecting&&(this.io.disconnect(),this.load())},{rootMargin:`100% 0px`}),this.io.observe(this.canvas)}async load(){if(!this.canvas.dataset.src)return;let e=new Image;if(e.src=this.canvas.dataset.src,await e.decode().catch(()=>null),this.destroyed||!e.naturalWidth)return;this.renderer=new n({canvas:this.canvas,dpr:.5,alpha:!1,antialias:!1,depth:!1,powerPreference:`low-power`});let t=this.renderer.gl,p={width:e.naturalWidth,height:e.naturalHeight,depth:!1};this.aspect=p.width/p.height,this.geometry=new o(t);let m=new a(t,{image:e,generateMipmaps:!1}),h=new s(t,p);this.baked=new s(t,p);let g=new r(t,{vertex:l,fragment:u,depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:m},uStep:{value:new c},uSigma:{value:Math.max(.01,f.blur*p.width/(1920*f.zoom))}}}),_=new i(t,{geometry:this.geometry,program:g});g.uniforms.uStep.value.set(1/p.width,0),this.renderer.render({scene:_,target:h}),g.uniforms.tMap.value=h.texture,g.uniforms.uStep.value.set(0,1/p.height),this.renderer.render({scene:_,target:this.baked}),g.remove(),t.deleteTexture(m.texture),t.deleteTexture(h.texture.texture),t.deleteFramebuffer(h.buffer),this.program=new r(t,{vertex:l,fragment:d,depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:this.baked.texture},uScale:{value:new c(1,1)},uCenter:{value:new c(.5,.5)},uShade:{value:f.shade}}}),this.mesh=new i(t,{geometry:this.geometry,program:this.program}),this.observer=new ResizeObserver(()=>this.draw()),this.observer.observe(this.canvas.parentElement)}draw(){let{offsetWidth:e,offsetHeight:t}=this.canvas.parentElement;if(this.destroyed||!this.renderer||!e||!t)return;let n=this.aspect/(e/t),r=Math.max(f.zoom,n),i=1/r,a=n/r,o=this.program.uniforms;o.uScale.value.set(i,a),o.uCenter.value.set(Math.min(Math.max(f.x,i/2),1-i/2),Math.min(Math.max(f.y,a/2),1-a/2)),this.renderer.setSize(e,t),this.renderer.render({scene:this.mesh}),this.canvas.classList.add(`is-ready`)}destroy(){this.destroyed=!0,this.io.disconnect(),this.observer?.disconnect(),this.renderer?.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};e.registerPlugin(t);var m=.6,h=class{constructor(e,t){this.instance=e,this.app=t,this.destroyed=!1;let n=e=>this.instance.querySelector(e);this.wrapper=n(`.lp-distraction_wrapper`),this.titleWrapper=n(`.lp-distraction_titles`),this.titles=[...this.instance.querySelectorAll(`.lp-distraction_title`)],this.frame=[...this.instance.querySelectorAll(`.lp-distraction_frame > div`)],this.parens=[...this.instance.querySelectorAll(`.lp-distraction_paren`)],this.tags=[...this.instance.querySelectorAll(`.lp-distraction_tag`)],this.tagsWrapper=n(`.lp-distraction_tags`),this.touch=window.matchMedia(`(hover: none) and (pointer: coarse)`).matches,this.photo=new p(n(`.lp-distraction_photo`)),this.init(),this.app.on(`resize.loopsiiDistraction`,()=>this.resize()),this.app.on(`destroy.loopsiiDistraction`,()=>this.destroy())}init(){e.set(this.wrapper,{"--intro":1,"--leave":0});let n=[...this.titles,...this.frame];e.set([...this.tags,...this.parens],{clearProps:`transform,opacity,visibility`}),e.set(n,{clearProps:`transform`}),e.set(this.titleWrapper,{width:`auto`,height:`auto`}),this.fitTags();let r=n.map(e=>e.getBoundingClientRect()),i=e.getProperty(this.wrapper,`paddingLeft`)*2,a=e.getProperty(this.titles[0],`fontSize`),o=this.parens[0].parentElement.getBoundingClientRect(),s=this.parens[1].parentElement.getBoundingClientRect().left-o.right,c=this.tagsWrapper.getBoundingClientRect().height,l=window.matchMedia(`(max-width: 479px)`).matches,u=l?c+this.titles.reduce((e,t)=>e+t.getBoundingClientRect().height,0)+i+a*2.2:c+this.titleWrapper.getBoundingClientRect().height+i-this.tags[0].getBoundingClientRect().height*2-a*.2;e.set(this.titleWrapper,{width:this.wrapper.clientWidth-i,height:u});let d=n.map(e=>e.getBoundingClientRect());this.tl=e.timeline({paused:!0,defaults:{ease:`power4`,force3D:!0}}),this.tl.fromTo(n,{x:e=>r[e].left-d[e].left,y:e=>r[e].top-d[e].top},{x:0,y:0}),this.tl.fromTo(this.parens[0],{x:0,y:0},{x:this.tags[0].getBoundingClientRect().left-o.left-o.width-s,y:-c/2+a*.38},`<`),this.tl.fromTo(this.parens[1],{x:0,y:0},{x:this.tags[this.tags.length-1].getBoundingClientRect().right+s-this.parens[1].parentElement.getBoundingClientRect().left,y:c/2-a*.38},`<`);let f=this.tags.findIndex(e=>e.textContent.includes(`Just one more change`));this.tl.fromTo(this.tags,{opacity:0,scale:.01,force3D:!0},{opacity:1,scale:1,duration:.4,ease:`back(1.2)`,stagger:{each:.02,from:f>=0?f:`center`}},`<`);let p=!this.touch||.1;this.scroll=t.create({trigger:this.instance,start:`top top`,end:l?`bottom bottom`:`bottom bottom+=50%`,scrub:p,animation:this.tl}),this.leaveTl=e.timeline({paused:!0,defaults:{ease:`none`,duration:1}}).fromTo(this.wrapper,{"--leave":0},{"--leave":1}),this.leaveScroll=t.create({trigger:this.instance,start:`bottom bottom`,end:`+=100%`,scrub:p,animation:this.leaveTl}),this.revealTl=e.timeline({paused:!0,defaults:{ease:`none`,duration:1}}).fromTo(this.wrapper,{"--intro":0},{"--intro":1}),this.revealScroll=t.create({trigger:this.instance,start:`top bottom`,end:`top top`,scrub:p,animation:this.revealTl})}fitTags(){if(this.tagsWrapper.style.removeProperty(`--tag`),!window.matchMedia(`(min-width: 1024px)`).matches)return;let t=e.getProperty(this.wrapper,`paddingLeft`)*2,n=e.getProperty(this.titles[0],`fontSize`),r=window.innerHeight-40,i=1;for(let e=0;e<3&&i>m;e++){let e=this.tagsWrapper.getBoundingClientRect().height-this.tags[0].getBoundingClientRect().height*2,a=e+this.titleWrapper.getBoundingClientRect().height+t-n*.2;if(a<=r)return;i=Math.max(m,i*(e-(a-r))/e),this.tagsWrapper.style.setProperty(`--tag`,i)}}kill(){this.tl?.kill(),this.scroll?.kill(),this.leaveTl?.kill(),this.leaveScroll?.kill(),this.revealTl?.kill(),this.revealScroll?.kill()}resize(){this.destroyed||(this.kill(),this.init())}destroy(){this.destroyed=!0,this.kill(),this.photo.destroy(),this.app.off(`resize.loopsiiDistraction`),this.app.off(`destroy.loopsiiDistraction`)}};export{h as default};