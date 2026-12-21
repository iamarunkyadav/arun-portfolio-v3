import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,n as r,r as i}from"./Texture.XDTYAOG1.js";import{t as a}from"./Plane.CSARY0Md.js";import{t as o}from"./Vec2.BaQWhCpd.js";import{t as s}from"./gsap.DLtO1XXh.js";import{t as c}from"./ScrollTrigger.DcXRsn5E.js";import l from"./Clip.B_mcgQGQ.js";var u=`#version 300 es

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uBend;

out vec2 vUv;

void main()
{
    vUv = uv;
    vec3 pos = position;
    
    float xOff = uv.x - 0.5;
    float yOff = uv.y - 0.5;
    pos.z += uBend * (xOff * xOff + yOff * yOff) * 4.0;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
}`,d=`#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform vec2 uRes;
uniform vec2 uAspect;
uniform float uOpacity;
uniform float uVelocity;
uniform float uTime;
uniform float uImageScale;

in vec2 vUv;

out vec4 fragColor;

vec2 containUv(vec2 uv, vec2 container, vec2 image)
{
    float containerAspect = container.x / container.y;
    float imageAspect = image.x / image.y;
    float wider = step(containerAspect, imageAspect);
    vec2 scale = mix(vec2(containerAspect / imageAspect, 1.0), vec2(1.0, imageAspect / containerAspect), wider);
    return (uv - 0.5) * scale + 0.5;
}

float inBounds(vec2 uv)
{
    vec2 s = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return s.x * s.y;
}

void main()
{
    vec2 uv = containUv(vUv, uRes, uAspect);
    uv = mix(vec2(0.5), uv, uImageScale);
    float bounds = inBounds(uv);
    vec3 color = texture(uTexture, clamp(uv, 0.0, 1.0)).rgb * bounds;

    float vel = clamp(abs(uVelocity) * 0.03, 0.0, 1.0);
    float luma = pow(dot(color, vec3(0.299, 0.587, 0.114)), 1.8);
    color = mix(color, vec3(luma) * vec3(0.933, 0.820, 0.816), vel);

    float amount = 3.0 + 0.3 * sin(uTime + 5.0 * cos(uTime * 5.0));
    float vignette = (1.0 - amount * (vUv.y - 0.5) * (vUv.y - 0.5)) * (1.0 - amount * (vUv.x - 0.5) * (vUv.x - 0.5));
    color *= mix(1.0, vignette, vel);

    float alpha = uOpacity * bounds;
    fragColor = vec4(color * alpha, alpha);
}`;s.registerPlugin(c);var f=700,p=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.lenis=this.app.scroll?.lenis,this.destroyed=!1,this.hover=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,this.canvas=this.instance.querySelector(`canvas`),this.sticky=this.instance.querySelector(`.cs-projects_sticky`),this.rows=[...this.instance.querySelectorAll(`.cs-projects_row`)],this.textures=new Map,this.triggers=[],this.visible=!1,this.mouse={x:0,y:0},this.smooth={x:0,y:0},this.prev={x:0,y:0},this.speed=0,this.scrollVelocity={value:0},this.slow=s.quickTo(this.scrollVelocity,`value`,{duration:.4,ease:`power2`}),this.active=[],this.pool=[],this.order=0,this.width=0,this.height=0,this.left=0,this.setGL(),this.resize(),this.setRows(),this.onMove=e=>{this.mouse.x=e.clientX-this.left-this.width/2,this.mouse.y=-(e.clientY-this.height/2)},this.onScroll=e=>this.slow(e.velocity),this.hover&&(window.addEventListener(`mousemove`,this.onMove,{passive:!0}),this.lenis?.on(`scroll`,this.onScroll),this.onEnter=e=>this.show(e.currentTarget),this.onLeave=()=>this.hideAll(),this.rows.forEach(e=>e.addEventListener(`mouseenter`,this.onEnter)),this.instance.querySelector(`.cs-projects_list`).addEventListener(`mouseleave`,this.onLeave)),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.visible||this.hideAll()},{rootMargin:`20% 0px`}),this.observer.observe(this.instance),this.app.on(`tick.caseyProjects`,()=>this.update()),this.app.on(`resize.caseyProjects`,()=>this.resize()),this.app.on(`destroy.caseyProjects`,()=>this.destroy())}setGL(){this.renderer=new e({canvas:this.canvas,alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,dpr:Math.min(this.sizes.pixelRatio,2)}),this.gl=this.renderer.gl,this.gl.clearColor(0,0,0,0),this.scene=new i,this.camera=new t(this.gl,{fov:45,near:1,far:3e3}),this.camera.position.z=1200,this.geometry=new a(this.gl,{width:1,height:1,widthSegments:10,heightSegments:10})}get scale(){return Math.min(Math.max(window.innerWidth,1200),2560)/2560}make(){let e=new n(this.gl,{vertex:u,fragment:d,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTexture:{value:null},uRes:{value:new o(1,1)},uAspect:{value:new o(1,1)},uOpacity:{value:1},uVelocity:{value:0},uBend:{value:0},uTime:{value:0},uImageScale:{value:0}}}),t=new r(this.gl,{geometry:this.geometry,program:e,frustumCulled:!1});return t.setParent(this.scene),t.visible=!1,{mesh:t,program:e,tween:null,out:null,clip:null}}load(e){if(this.textures.has(e))return this.textures.get(e);let t=new l(this.gl,e.dataset);return t.whenReady(()=>{this.pending===e&&this.show(e)}),this.textures.set(e,t),t}show(e){let t=this.load(e);if(!t.ready){this.pending=e;return}this.pending=null,t.play();let n=this.active[this.active.length-1],r=this.pool.pop()||this.make(),i=f*this.scale;r.mesh.visible=!0,r.mesh.scale.set(0,0,1),r.mesh.renderOrder=this.order++,r.clip=t;let a=r.program.uniforms;a.uTexture.value=t.texture,a.uRes.value.set(i,i),a.uAspect.value.set(...t.aspect),a.uOpacity.value=1,a.uImageScale.value=.2,r.out?.kill(),r.tween?.kill(),r.tween=s.timeline({onComplete:()=>{n&&this.fade(n,.2)}}).fromTo(r.mesh.scale,{x:0,y:0},{x:i,y:i,duration:.5,ease:`power3`},0).to(a.uImageScale,{value:1,duration:.6,ease:`power4`},0),this.active.push(r)}fade(e,t){e.tween?.kill(),e.out?.kill(),e.out=s.to(e.program.uniforms.uOpacity,{value:0,duration:t,ease:`power3`,onComplete:()=>this.release(e)})}release(e){let t=this.active.indexOf(e);t!==-1&&this.active.splice(t,1),e.mesh.visible=!1,e.clip&&!this.active.some(t=>t.clip===e.clip)&&e.clip.pause(),e.clip=null,this.pool.push(e)}hideAll(){this.pending=null,[...this.active].forEach(e=>this.fade(e,.2))}setRows(){this.rows.forEach(e=>{let t=e.querySelector(`.cs-projects_item`),n=e.querySelector(`.is-static`),r=e.querySelector(`.is-active`),i=s.timeline({defaults:{ease:`power3`}}).fromTo(t,{yPercent:100,autoAlpha:0},{yPercent:0,autoAlpha:1}),a=e.getBoundingClientRect().height;this.triggers.push(c.create({trigger:e,start:`bottom bottom+=${a}`,end:`+=${a*2}`,scrub:!0,animation:i})),this.hover&&(e.addEventListener(`mouseenter`,t=>{let i=t.clientY-e.getBoundingClientRect().top<e.offsetHeight/2?-1:1;s.to(n,{yPercent:-100*i,duration:.6,ease:`power3`,overwrite:!0}),s.set(r,{visibility:`visible`}),s.fromTo(r,{yPercent:100*i},{yPercent:0,duration:.6,ease:`power3`,overwrite:!0})}),e.addEventListener(`mouseleave`,t=>{let i=t.clientY-e.getBoundingClientRect().top<e.offsetHeight/2?-1:1;s.fromTo(n,{yPercent:100*-i},{yPercent:0,duration:.6,ease:`power3`,overwrite:!0}),s.to(r,{yPercent:100*i,duration:.6,ease:`power3`,overwrite:!0,onComplete:()=>s.set(r,{visibility:`hidden`})})}))})}update(){if(this.destroyed||!this.visible||!this.active.length)return;this.smooth.x+=(this.mouse.x-this.smooth.x)*.1,this.smooth.y+=(this.mouse.y-this.smooth.y)*.1;let e=Math.hypot(this.smooth.x-this.prev.x,this.smooth.y-this.prev.y);this.prev.x=this.smooth.x,this.prev.y=this.smooth.y,this.speed+=(e-this.speed)*.1;let t=this.scrollVelocity.value+this.speed,n=Math.min(this.speed*.5,80),r=(this.app.time?.elapsed??performance.now())*.001;this.active.forEach(e=>{e.clip?.update(),e.mesh.position.set(this.smooth.x,this.smooth.y,0);let i=e.program.uniforms;i.uVelocity.value=t,i.uBend.value=n,i.uTime.value=r}),this.renderer.render({scene:this.scene,camera:this.camera})}resize(){if(this.destroyed)return;let e=this.sticky.getBoundingClientRect();this.left=e.left,(e.width!==this.width||e.height!==this.height)&&(this.width=e.width,this.height=e.height,this.renderer.setSize(e.width,e.height),this.camera.fov=Math.atan(e.height/2/1200)*2*(180/Math.PI),this.camera.perspective({aspect:e.width/e.height}))}destroy(){this.destroyed=!0,this.triggers.forEach(e=>e.kill()),this.observer.disconnect(),window.removeEventListener(`mousemove`,this.onMove),this.lenis?.off(`scroll`,this.onScroll),this.app.off(`tick.caseyProjects`),this.app.off(`resize.caseyProjects`),this.app.off(`destroy.caseyProjects`),[...this.active,...this.pool].forEach(e=>{e.tween?.kill(),e.out?.kill(),e.program.remove()}),this.textures.forEach(e=>e.destroy()),this.geometry.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{p as default};