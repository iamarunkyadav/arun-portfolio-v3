import{t as e}from"./Triangle.Cal7tHcB.js";import{t}from"./RenderTarget.DGcWpgFV.js";import{t as n}from"./Vec2.BaQWhCpd.js";import{a as r,n as i,r as a}from"./GLUtils.BYX1BpfY.js";import{n as o,r as s,t as c}from"./devPanes.BhMDxwv4.js";import{f as l}from"./Layout.astro_astro_type_script_index_0_lang.V01KhsVc.js";var u=`#version 300 es
precision highp float;

in vec2 position;
in vec2 uv;

out vec2 vUv;

void main()
{
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
in vec2 vUv;

uniform sampler2D uPrevious;
uniform vec2 uPoint;
uniform vec2 uVector;
uniform float uAspect;
uniform float uRadius;
uniform float uDecay;

void main()
{
    vec2 d = (vUv - uPoint) * vec2(uAspect, 1.0);
    float influence = exp(-dot(d, d) / (uRadius * uRadius));
    fragColor = vec4(texture(uPrevious, vUv).rg * uDecay + uVector * influence, 0.0, 1.0);
}`,f={radius:.055,force:6,punch:.185,decay:210,distort:.6,shift:.3,scrollForce:.15,bend:.0012,scrollBend:.4},p=512,m=1500,h=class{constructor(t,r){this.app=t,this.gl=r,this.ctx=this.gl.ctx,this.renderer=this.gl.renderer.instance,this.sizes=this.app.sizes,this.scroll=this.app.scroll.lenis,this.pointer=new n(-1e4),this.last=null,this.scrollY=this.scroll.scroll,this.time=performance.now(),this.hotAt=-1/0,this.cleared=!0,this.destroyed=!1,this.read=this.createTarget(),this.write=this.createTarget(),this.program=a(this.ctx,{vertex:u,fragment:d,depthTest:!1,depthWrite:!1,uniforms:{uPrevious:{value:this.read.texture},uPoint:{value:new n},uVector:{value:new n},uAspect:{value:1},uRadius:{value:f.radius},uDecay:{value:1}}}),this.mesh=i(this.ctx,{geometry:new e(this.ctx),program:this.program,frustumCulled:!1}),o()&&this.setPane()}createTarget(){let e=this.ctx;return new t(e,{width:p,height:p,type:e.HALF_FLOAT,format:e.RGBA,internalFormat:e.RGBA16F,minFilter:e.LINEAR,magFilter:e.LINEAR,depth:!1})}get texture(){return this.read.texture}move(e){this.pointer.set(e.clientX,e.clientY),this.last||=this.pointer.clone(),this.hotAt=performance.now()}reset(e){this.pointer.set(e.clientX,e.clientY),this.last=this.pointer.clone(),this.scrollY=this.scroll.scroll}update(e,t=0){if(this.destroyed)return!1;let n=performance.now(),r=Math.min(n-this.time,100);this.time=n;let i=(this.scroll.scroll-this.scrollY+t)*f.scrollForce;if(this.scrollY=this.scroll.scroll,!e||!this.last)return this.last?.copy(this.pointer),this.clear();let{width:a,height:o}=this.sizes,s=e=>Math.max(-f.punch,Math.min(f.punch,e)),c=(this.pointer.x-this.last.x)/a*f.force,l=(this.pointer.y-this.last.y+i)/o*f.force;if(this.last.copy(this.pointer),(Math.abs(c)>1e-5||Math.abs(l)>1e-5)&&(this.hotAt=n),n-this.hotAt>m)return this.clear();let u=this.program.uniforms;return u.uPoint.value.set(this.pointer.x/a,1-this.pointer.y/o),u.uVector.value.set(s(c),-s(l)),u.uAspect.value=a/o,u.uRadius.value=f.radius,u.uDecay.value=1-Math.min(.5,r/f.decay),this.cleared=!1,this.step(),!0}clear(){return!this.cleared&&(this.cleared=!0,this.program.uniforms.uDecay.value=0,this.program.uniforms.uVector.value.set(0,0),this.step(),!0)}step(){this.program.uniforms.uPrevious.value=this.read.texture,this.renderer.render({scene:this.mesh,target:this.write,sort:!1,update:!1}),[this.read,this.write]=[this.write,this.read]}async setPane(){let{Pane:e}=await l(async()=>{let{Pane:e}=await import(`./tweakpane.nGJHF4Qe.js`);return{Pane:e}},[]);if(this.destroyed)return;this.pane=new e({title:`Photo distortion`}),this.offPane=s(`Photo distortion`,this.pane),c();let t={radius:[.01,.2,.005],force:[0,20,.5],punch:[0,.5,.005],decay:[50,1e3,10],distort:[0,4,.05],shift:[0,1.5,.05],scrollForce:[0,1,.01],bend:[0,.01,1e-4],scrollBend:[0,1,.05]};for(let e in t){let[n,r,i]=t[e];this.pane.addBinding(f,e,{min:n,max:r,step:i})}this.pane.addButton({title:`Copy values`}).on(`click`,()=>navigator.clipboard.writeText(JSON.stringify(f))),(this.pane.element.parentElement||this.pane.element).setAttribute(`data-lenis-prevent`,``)}destroy(){this.destroyed=!0,this.pane?.dispose(),this.offPane?.(),r(this.read),r(this.write),this.mesh.geometry.remove(),this.program.remove()}};export{f as n,h as t};