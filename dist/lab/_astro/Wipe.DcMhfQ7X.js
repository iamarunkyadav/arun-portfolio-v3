import{t as e}from"./Renderer.X5dkpSHb.js";import{d as t,n,t as r}from"./Texture.XDTYAOG1.js";import{t as i}from"./Geometry.CHd4cJJR.js";import{t as a}from"./Vec2.BaQWhCpd.js";import{t as o}from"./gsap.DLtO1XXh.js";import{t as s}from"./ScrollTrigger.DcXRsn5E.js";var c=`#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,l=`#version 300 es
precision highp float;

in vec2 vUv;

uniform sampler2D uOld;
uniform sampler2D uNew;
uniform float uEdge;
uniform vec2 uAspect;

out vec4 fragColor;

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main()
{
    vec2 p = vUv * uAspect;
    float grain = noise(p * 9.0) * 0.6 + noise(p * 23.0) * 0.4;
    float edge = uEdge + (grain - 0.5) * 0.16;
    float side = smoothstep(edge - 0.012, edge + 0.012, vUv.x);

    vec3 color = mix(texture(uNew, vUv).rgb, texture(uOld, vUv).rgb, side);
    
    float seam = 1.0 - smoothstep(0.0, 0.008, abs(vUv.x - edge));
    color += seam * vec3(0.24, 1.0, 0.09) * 0.85;

    fragColor = vec4(color, 1.0);
}`;o.registerPlugin(s);var u=class{constructor(o,u){this.instance=o,this.app=u,this.sizes=this.app.sizes,this.destroyed=!1,this.canvas=this.instance.querySelector(`canvas`),this.old=this.instance.querySelector(`img[data-v1]`),this.fresh=this.instance.querySelector(`img[data-v2]`),this.progress=0,this.hover=null,this.edge=0,this.dirty=!1,this.renderer=new e({canvas:this.canvas,alpha:!1,antialias:!1,dpr:Math.min(this.sizes.pixelRatio,2),premultipliedAlpha:!0}),this.gl=this.renderer.gl,this.uniforms={uOld:{value:new r(this.gl,{generateMipmaps:!1})},uNew:{value:new r(this.gl,{generateMipmaps:!1})},uEdge:{value:0},uAspect:{value:new a(1.6,1)}},this.geometry=new i(this.gl,{position:{size:2,data:new Float32Array([-1,-1,3,-1,-1,3])},uv:{size:2,data:new Float32Array([0,0,2,0,0,2])}}),this.program=new t(this.gl,{vertex:c,fragment:l,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.mesh=new n(this.gl,{geometry:this.geometry,program:this.program}),this.resize(),this.load(),this.scroll=s.create({trigger:this.instance,start:`top 85%`,end:`bottom 15%`,onUpdate:e=>this.progress=e.progress}),this.sizes.width>1024&&(this.onMove=e=>{let t=this.instance.getBoundingClientRect();this.hover=(e.clientX-t.left)/t.width},this.onLeave=()=>this.hover=null,this.instance.addEventListener(`pointermove`,this.onMove),this.instance.addEventListener(`pointerleave`,this.onLeave)),this.app.on(`tick.mantisWipe`,()=>this.update()),this.app.on(`resize.mantisWipe`,()=>this.resize()),this.app.on(`destroy.mantisWipe`,()=>this.destroy())}async load(){let[e,t]=await Promise.all([this.picture(this.old),this.picture(this.fresh)]);!this.destroyed&&e&&t&&(this.uniforms.uOld.value.image=e,this.uniforms.uNew.value.image=t,this.ready=!0,this.dirty=!0,this.instance.classList.add(`is-ready`))}picture(e){return new Promise(t=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e.currentSrc||e.src})}update(){if(this.destroyed||!this.ready)return;let e=(this.hover??o.utils.clamp(0,1,(this.progress-.15)/.7))-this.edge;Math.abs(e)<5e-4&&!this.dirty||(this.edge+=e*.1,this.uniforms.uEdge.value=this.edge,this.renderer.render({scene:this.mesh}),this.dirty=!1)}resize(){if(this.destroyed)return;let e=this.instance.getBoundingClientRect();this.renderer.setSize(e.width,e.height),this.uniforms.uAspect.value.set(e.width/e.height,1),this.dirty=!0}destroy(){this.destroyed=!0,this.scroll.kill(),this.onMove&&this.instance.removeEventListener(`pointermove`,this.onMove),this.onLeave&&this.instance.removeEventListener(`pointerleave`,this.onLeave),this.app.off(`tick.mantisWipe`),this.app.off(`resize.mantisWipe`),this.app.off(`destroy.mantisWipe`),this.geometry.remove(),this.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{u as default};