import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{d as n,f as r,r as i,t as a}from"./Texture.XDTYAOG1.js";import{t as o}from"./GLTFLoader.Br7sAc6d.js";import{t as s}from"./Vec2.BaQWhCpd.js";import{t as c}from"./gsap.DLtO1XXh.js";import{t as l}from"./ScrollTrigger.DcXRsn5E.js";var u=`#version 300 es
precision highp float;

in vec3 position;
in vec3 normal;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

out vec3 vNormal;
out vec3 vPos;

void main()
{
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vPos = mv.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
}`,d=`#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vPos;

uniform vec3 uColor;
uniform vec3 uLight;
uniform sampler2D uMap;
uniform vec2 uResolution;
uniform float uGlass;

out vec4 fragColor;

void main()
{
    vec3 N = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 V = normalize(-vPos);
    vec3 L = normalize(uLight);
    vec3 rim = normalize(vec3(0.35, -0.3, -1.0));

    float diffuse = max(dot(N, L), 0.0);
    float back = max(dot(N, rim), 0.0);
    float spec = pow(max(dot(N, normalize(L + V)), 0.0), 28.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3 lit = uColor * (0.22 + 0.7 * diffuse + 0.3 * back) + uColor * (0.9 * spec + 0.5 * fresnel);

    
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec2 shift = refract(normalize(vPos), N, 1.0 / 1.2).xy * 0.08;
    vec3 glass = vec3(texture(uMap, uv + shift * 0.92).r, texture(uMap, uv + shift).g, texture(uMap, uv + shift * 1.08).b);

    fragColor = vec4(mix(lit, glass * 1.1 + lit * 0.4, uGlass), 1.0);
}`,f=`/lab/_astro/logo.B65Wliuk.glb`;c.registerPlugin(l);var p=[.933,.82,.816],m=class{constructor(n,o){this.instance=n,this.app=o,this.sizes=this.app.sizes,this.destroyed=!1,this.canvas=this.instance.querySelector(`canvas`),this.picture=this.instance.parentElement.querySelector(`img`),this.mouse=new s,this.tilt=0,this.appear={value:0},this.visible=!0,this.dirty=!1,this.renderer=new e({canvas:this.canvas,alpha:!0,antialias:!0,dpr:this.sizes.pixelRatio,premultipliedAlpha:!0}),this.gl=this.renderer.gl,this.gl.clearColor(0,0,0,0),this.scene=new i,this.pivot=new i,this.holder=new i,this.pivot.setParent(this.scene),this.holder.setParent(this.pivot),this.holder.rotation.x=Math.PI/2,this.pivot.rotation.y=-.6,this.camera=new t(this.gl,{fov:35,near:.1,far:100}),this.camera.position.z=9,this.uniforms={uColor:{value:p},uLight:{value:new r(-.3,.6,1)},uMap:{value:new a(this.gl,{generateMipmaps:!1})},uResolution:{value:new s},uGlass:{value:.3}},this.resize(),this.load(),this.onMove=e=>this.mouse.set(e.clientX/window.innerWidth*2-1,e.clientY/window.innerHeight*2-1),this.sizes.width>1024&&window.addEventListener(`mousemove`,this.onMove),this.scroll=l.create({trigger:this.instance,start:`top bottom`,end:`bottom top`,onUpdate:e=>this.tilt=(e.progress-.5)*.5}),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.dirty=!0},{rootMargin:`20% 0px`}),this.observer.observe(this.instance),this.app.on(`tick.caseyLogo`,()=>this.update()),this.app.on(`resize.caseyLogo`,()=>this.resize()),this.app.on(`destroy.caseyLogo`,()=>this.destroy())}async load(){let[e,t]=await Promise.all([o.load(this.gl,f),this.loadPicture()]);if(this.destroyed)return;let i=e.meshes[0].primitives[0];i.geometry.computeBoundingBox();let{center:a,scale:s}=i.geometry.bounds;this.extent=new r().copy(s),i.program=new n(this.gl,{vertex:u,fragment:d,uniforms:this.uniforms,cullFace:null}),i.frustumCulled=!1,i.position.set(-a.x,-a.y,-a.z),i.setParent(this.holder),this.mesh=i,t&&(this.uniforms.uMap.value.image=t),this.fit(),c.to(this.appear,{value:1,duration:1.6,ease:`expo.out`,onUpdate:()=>{this.applyScale(),this.dirty=!0}})}loadPicture(){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=this.picture.currentSrc||this.picture.src})}fit(){if(!this.extent)return;let e=2*this.camera.position.z*Math.tan(this.camera.fov*Math.PI/360),t=e*this.camera.aspect;this.fitScale=Math.min(t*.4/this.extent.x,e*.32/this.extent.z),this.applyScale()}applyScale(){let e=this.fitScale*(.7+.3*this.appear.value);this.holder.scale.set(e,e,e)}update(){if(this.destroyed||!this.mesh||!this.visible)return;let e=this.pivot.rotation,t=this.mouse.y*.18-e.x,n=this.mouse.x*.1+this.tilt-e.y,r=-this.mouse.x*.2-e.z;Math.abs(t)+Math.abs(n)+Math.abs(r)>4e-4&&(e.x+=t*.08,e.y+=n*.08,e.z+=r*.08,this.uniforms.uLight.value.set(-.3+this.mouse.x*.6,.6-this.mouse.y*.5,1),this.dirty=!0),this.dirty&&=(this.renderer.render({scene:this.scene,camera:this.camera}),!1)}resize(){if(this.destroyed)return;let e=this.instance.getBoundingClientRect();this.renderer.setSize(e.width,e.height),this.camera.perspective({aspect:e.width/e.height}),this.uniforms.uResolution.value.set(this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),this.fit(),this.dirty=!0}destroy(){this.destroyed=!0,window.removeEventListener(`mousemove`,this.onMove),this.scroll.kill(),this.observer.disconnect(),this.app.off(`tick.caseyLogo`),this.app.off(`resize.caseyLogo`),this.app.off(`destroy.caseyLogo`),this.mesh?.geometry.remove(),this.mesh?.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{m as default};