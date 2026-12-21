var e=`#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uDistortion;
uniform float uVelocity;
uniform vec2 uItemRes;
uniform vec2 uScreen;
uniform float uPush;
uniform float uHover;
out vec2 vUv;
out vec4 vClip;

float PI = 3.1415926535897932384626433832795;

void main()
{
    
    vec2 margin = max(vec2(32.0), uScreen * uPush * 1.5) + uHover * uScreen.x * 0.12;
    vec2 local = (uv - 0.5) * (1.0 + 2.0 * margin / uItemRes) + 0.5;

    float velocity = uVelocity / 85.0;
    float strength = uItemRes.x / uScreen.x;
    float distortion = ((sin(local.x * PI) * 300. * strength) * velocity) * uDistortion;
    
    vec3 newPosition = vec3(local - 0.5, position.z) + vec3(0.0, distortion / uItemRes.y, 0.0);

    vUv = local;

    vClip = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    gl_Position = vClip;
}`;export{e as t};