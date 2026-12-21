import{t as e}from"./Plane.CSARY0Md.js";import{r as t}from"./Texture.XDTYAOG1.js";import{t as n}from"./Camera.DZvZAjW2.js";import{t as r}from"./Color.xVu7ktDx.js";import{n as i,r as a}from"./GLUtils.BYX1BpfY.js";var o=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;

void main()
{
    vUv = uv;

    
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`,s=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;

uniform vec3 fogColor;
uniform float fogNear;
uniform float fogFar;
uniform float uOpacity;

in vec2 vUv;

void main()
{

    float depth = gl_FragCoord.z / gl_FragCoord.w;
    float fogFactor = smoothstep( fogNear, fogFar, depth );

    vec4 color = texture( uTexture, vUv );
    color.a *= pow( gl_FragCoord.z, 60.0 );

    fragColor = mix( color, vec4( fogColor, color.w ), fogFactor );

    
}`,c=[[o,s]],l=class{constructor(e,r,i,a){this.app=e,this.gl=i,this.ctx=this.gl.ctx,this.main=r,this.resources=a,this.renderer=this.gl.renderer.instance,this.sizes=this.app.sizes,this.texture=this.resources.items.cloud,this.sceneDepth=8e3,this.scene=new t,this.camera=new n(this.ctx,{fov:30,aspect:this.sizes.width/this.sizes.height,near:1,far:3e3}),this.mouse={x:0,y:0},this.init()}init(){this.settings(),this.setMaterial(),this.setPositions(),this.createMeshs()}settings(){this.setts={}}setMaterial(){this.program=a(this.ctx,{vertex:o,fragment:s,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{uTexture:{value:this.texture},fogColor:{value:new r(1,1,1)},fogNear:{value:-100},fogFar:{value:3e3},uOpacity:{value:1}}})}setPositions(){this.positions=Array.from({length:8e3}).map((e,t)=>({x:Math.random()*1e3-500,y:-Math.random()*Math.random()*200-15,z:t,scale:Math.random()*Math.random()*1.5+.5,rotationZ:Math.random()*Math.PI}))}createMeshs(){let t=this.positions.length*2,n=new Float32Array(t*16);this.positions.forEach(({x:e,y:t,z:r,scale:i,rotationZ:a},o)=>{let s=Math.cos(a)*i,c=Math.sin(a)*i,l=[s,c,0,0,-c,s,0,0,0,0,i,0,e,t,r-500,1];n.set(l,o*16),n.set(l,(o+this.positions.length)*16)}),this.geometry=new e(this.ctx,{width:64,height:64,attributes:{instanceMatrix:{instanced:1,size:16,data:n}}}),this.mesh=i(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene,frustumCulled:!1}),this.material=this.mesh.material}onMouseMove(e,t){this.mouse.x=t.x*20,this.mouse.y=t.y*20}resize(){this.camera.perspective({aspect:this.sizes.width/this.sizes.height})}render(e,t){let n=this.ctx,r=e.width/this.sizes.width,i=Math.floor(t.x*r),a=Math.floor(e.height-(t.y+t.height)*r);n.enable(n.SCISSOR_TEST),n.scissor(i,a,Math.ceil(t.width*r)+1,Math.ceil(t.height*r)+1),this.renderer.render({scene:this.scene,camera:this.camera,target:e}),n.disable(n.SCISSOR_TEST)}update(){let e=this.app.time.elapsed/1e3*20%this.sceneDepth;this.camera.position.x+=this.mouse.x-this.camera.position.x,this.camera.position.y+=-this.mouse.y-this.camera.position.y,this.camera.position.z=-e+this.sceneDepth}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}};export{l as default,c as shaders};