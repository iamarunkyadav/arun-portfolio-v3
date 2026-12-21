import{t as e}from"./Plane.CSARY0Md.js";import{t}from"./Color.xVu7ktDx.js";import{t as n}from"./Vec2.BaQWhCpd.js";import{n as r,r as i}from"./GLUtils.BYX1BpfY.js";var a=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uRes;
out vec2 vUv;
out vec4 vClip;

const float MARGIN = 32.0;

void main()
{
    vec2 grow = 1.0 + 2.0 * MARGIN / uRes;
    vUv = (uv - 0.5) * grow + 0.5;

    vClip = projectionMatrix * viewMatrix * modelMatrix * vec4(position.xy * grow, position.z, 1.0);
    gl_Position = vClip;
}`,o=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uDisplacement;
uniform float uBorder;
uniform vec2 uRes;
uniform vec2 uScreen;
uniform vec3 uColor;

in vec2 vUv;
in vec4 vClip;

float getAlpha(vec2 uRes, float uBorder, vec2 uv)
{
    vec2 aspect = uRes / max(uRes.x, uRes.y);

    vec2 alphaUv = uv - 0.5;

    float borderRadius = min(uBorder, min(uRes.x, uRes.y) * 0.5);

    vec2 offset = vec2(borderRadius) / uRes;
    vec2 alphaXY = smoothstep(vec2(0.5 - offset), vec2(0.5 - offset - 0.001), abs(alphaUv));
    float alpha = min(1.0, alphaXY.x + alphaXY.y);

    vec2 aplhaUV2 = abs(uv - 0.5);
    float radius = borderRadius / max(uRes.x, uRes.y);
    aplhaUV2 = (aplhaUV2 - 0.5) * aspect + radius;
    float roundedAlpha = smoothstep(radius + 0.001, radius, length(aplhaUV2));

    return alpha = min(1.0, alpha + roundedAlpha);
}

void main()
{
    vec4 displacement = texture(uDisplacement, vClip.xy / vClip.w * 0.5 + 0.5);
    vec2 uv = vUv + vec2(displacement.g, -displacement.r) * 0.005 * uScreen / uRes;

    if(any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) discard;

    float alpha = getAlpha(uRes, uBorder, uv);

    fragColor = vec4(uColor, alpha);
}`,s=[[a,o]],c=class{constructor(e,t,n){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.item=this.main.querySelector(`.r-lines`),this.init()}init(){this.settings(),this.setMaterial(),this.setMesh(),this.setPosition()}settings(){this.setts={}}setPosition(){let e=this.item.getBoundingClientRect(),t=e.top<-500?-500:e.top;this.mesh.position.y=-t-e.height/2+this.sizes.height/2,this.mesh.scale.set(e.width,e.height,1),this.material.uniforms.uRes.value=new n(e.width,e.height)}setMaterial(){this.program=i(this.ctx,{vertex:a,fragment:o,transparent:!0,uniforms:{uColor:{value:new t(.06666666667,.06666666667,.06666666667)},uDisplacement:{value:this.gl.fluidTexture},uBorder:{value:20/1440*this.sizes.width},uRes:{value:new n(this.sizes.width,this.sizes.height)},uScreen:{value:new n(this.sizes.width,this.sizes.height)}}})}setMesh(){this.geometry=new e(this.ctx),this.mesh=r(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.mesh.position.z=0,this.mesh.position.x=0}resize(){this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.material.uniforms.uScreen.value.set(this.sizes.width,this.sizes.height)}update(){}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}};export{c as default,s as shaders};