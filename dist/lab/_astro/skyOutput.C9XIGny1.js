import{t as e}from"./Plane.CSARY0Md.js";import{t}from"./Vec2.BaQWhCpd.js";import{n,r}from"./GLUtils.BYX1BpfY.js";var i=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;

void main()
{
    vUv = uv;
    vec4 modelPoisition = modelMatrix * vec4(position, 1.0);

    
    gl_Position = projectionMatrix * viewMatrix * modelPoisition;
}`,a=`#version 300 es
precision highp float;
precision highp sampler2D;

out vec4 fragColor;
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uHorizontal;
uniform vec2 uVertical;
uniform vec2 uRes;
uniform float uAlpha;

in vec2 vUv;

void main()
{
    vec4 displacement = texture(uDisplacement, vUv);
    vec2 uv = vUv + vec2(displacement.g, -displacement.r) * 0.005;

    vec3 colorStart = vec3(0.24, 0.6, 0.82);  
    vec3 colorMid = vec3(0.56, 0.77, 0.89);   
    vec3 colorEnd = vec3(0.89, 0.95, 0.98);   

    vec3 gradientColor = mix(colorStart, colorMid, uv.y);

    
    float vertical =
        step(uv.y, 1.0 - clamp(uVertical.x / uRes.y, 0.0, 1.0)) *
        step(1.0 - clamp(uVertical.y / uRes.y, 0.0, 1.0), uv.y);

    float horizontal =
        step(uHorizontal.x / uRes.x, uv.x) *
        step(uv.x, uHorizontal.y / uRes.x);

    float alpha = vertical * horizontal;

    vec4 color = vec4(gradientColor, 1.0);
    vec4 skyTexture = texture(uTexture, uv);
    skyTexture.rgb = mix(colorEnd, skyTexture.rgb, .3);

    color = mix(color, skyTexture, pow(skyTexture.a, 4.0));
    color.a = alpha + uAlpha;

    fragColor = color;
    
}`,o=[[i,a]],s=class{constructor(e,t,n){this.app=e,this.gl=n,this.ctx=this.gl.ctx,this.main=t,this.scene=this.gl.scene,this.sizes=this.app.sizes,this.frame=this.main.querySelector(`.r-mid_frame`),this.init()}init(){this.settings(),this.setMaterial(),this.setMesh()}settings(){this.setts={}}setPosition(){let e=this.frame.getBoundingClientRect(),n={start:e.left,end:e.left+e.width},r={start:e.top,end:e.top+e.height};this.material.uniforms.uHorizontal.value=new t(n.start,n.end),this.material.uniforms.uVertical.value=new t(r.start,r.end)}setMaterial(){this.program=r(this.ctx,{vertex:i,fragment:a,transparent:!0,uniforms:{uTexture:{value:0},uDisplacement:{value:this.gl.fluidTexture},uVertical:{value:new t(0,0)},uHorizontal:{value:new t(0,0)},uRes:{value:new t(this.sizes.width,this.sizes.height)},uAlpha:{value:0}}})}setMesh(){this.geometry=new e(this.ctx),this.mesh=n(this.ctx,{geometry:this.geometry,program:this.program,parent:this.scene}),this.material=this.mesh.material,this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.mesh.position.z=-2}resize(){this.mesh.scale.set(this.sizes.width,this.sizes.height,1),this.material.uniforms.uRes.value=new t(this.sizes.width,this.sizes.height)}visibleRect(e,t){let{width:n,height:r}=this.sizes,{uAlpha:i,uHorizontal:a,uVertical:o}=this.material.uniforms,s=0,c=n,l=0,u=r;if(i.value<=0&&(s=a.value.x,c=a.value.y,l=o.value.x,u=o.value.y),e.visible&&e.scale.x>=n+(t?64:0)){let t=e.material.uniforms.uBorder.value+32,n=r/2-e.position.y-e.scale.y/2+t,i=n+e.scale.y-2*t;n<=l&&(l=Math.max(l,i)),i>=u&&(u=Math.min(u,n))}return s=Math.max(0,s-32),c=Math.min(n,c+32),l=Math.max(0,l-32),u=Math.min(r,u+32),c<=s||u<=l?null:{x:s,y:l,width:c-s,height:u-l}}destroy(){this.mesh.setParent(null),this.geometry.remove(),this.program.remove()}};export{s as default,o as shaders};