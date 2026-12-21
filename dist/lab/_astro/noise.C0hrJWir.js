var e=`#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform sampler2D uTexture2;
uniform sampler2D uNoise;
uniform vec2 uRes;
uniform vec2 uAspect;
uniform vec2 uAspect2;
uniform float uProgress;
uniform float uTime;

in vec2 vUv;

out vec4 fragColor;

const float PI = 3.14159265359;

const float PROGRESS_POWER = 3.5;
const float WAVE_WIDTH = 1.8;
const vec2 WAVE_START = vec2(1.0, 1.0);
const vec2 WAVE_DISTORTION_START = vec2(0.0, 0.3);
const vec2 WAVE_DISTORTION_END = vec2(0.0, -0.94);
const float TRANSITION_DISTORTION = 0.25;
const float TV_NOISE = 0.2;
const float CURL_STRENGTH = 5.4;
const float FINE_FREQ = 1.6;
const float FINE_STR = 0.41;
const float COARSE_FREQ = 4.7;
const float COARSE_STR = 0.19;
const float ADVECT_MIX = 0.4;
const float COLOR_SEPARATION = 0.015;

vec2 coverUv(vec2 uv, vec2 container, vec2 image)
{
    float containerAspect = container.x / container.y;
    float imageAspect = image.x / image.y;
    float wider = step(containerAspect, imageAspect);
    vec2 scale = mix(vec2(1.0, imageAspect / containerAspect), vec2(containerAspect / imageAspect, 1.0), wider);
    return (uv - 0.5) * scale + 0.5;
}

float inBounds(vec2 uv)
{
    vec2 s = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return s.x * s.y;
}

float tri(float p)
{
    return mix(p, 1.0 - p, step(0.5, p)) * 2.0;
}

float tvNoise(vec2 p, float ta, float tb)
{
    return fract(sin(p.x * ta + p.y * tb) * 5678.0);
}

float field(vec2 p, float t)
{
    float f1 = texture(uNoise, p * 0.1 + vec2(0.07, -0.05) * t).r;
    float f2 = texture(uNoise, p * 0.18 + vec2(-0.03, 0.08) * t).g;
    return 0.65 * f1 + 0.35 * f2;
}

vec2 curl2(vec2 p, float t)
{
    float e = 0.015;
    float center = field(p, t);
    float dx = field(p + vec2(e, 0.0), t) - center;
    float dy = field(p + vec2(0.0, e), t) - center;
    return vec2(dy, -dx) / e;
}

vec2 advect(vec2 p, float t, float freq, float strength)
{
    vec2 v = curl2(p * freq, t);
    return p + v * (strength / freq);
}

vec3 separated(sampler2D tex, vec2 uv, vec2 sep)
{
    return vec3(
        texture(tex, clamp(uv - sep, 0.0, 1.0)).r,
        texture(tex, clamp(uv, 0.0, 1.0)).g,
        texture(tex, clamp(uv + sep, 0.0, 1.0)).b
    );
}

void main()
{
    vec2 uv = vUv;
    vec2 uv1 = coverUv(uv, uRes, uAspect);

    if(uProgress < 0.001)
    {
        fragColor = vec4(texture(uTexture, clamp(uv1, 0.0, 1.0)).rgb * inBounds(uv1), 1.0);
        return;
    }

    float t = uTime + 123.0;
    float ta = t * 0.654321;
    float tb = t * (ta * 0.123456);
    float noise = 1.0 - tvNoise(uv, ta, tb);

    float fractProgress = clamp(uProgress, 0.0, 1.0);
    float rawProgress = fractProgress * PROGRESS_POWER - uv.y * WAVE_START.x + uv.x - WAVE_START.y;
    float progress = smoothstep(0.0, WAVE_WIDTH, rawProgress);
    float envelope = sin(fractProgress * PI);

    vec2 uv2 = coverUv(uv, uRes, uAspect2);

    vec2 w = sin(sin(uTime) * WAVE_DISTORTION_START + uv.yx * WAVE_DISTORTION_END) * vec2(0.0, 0.5);
    vec2 waveXY = w * (tri(fractProgress) * TRANSITION_DISTORTION + tri(progress) * TRANSITION_DISTORTION);

    vec2 p0 = uv * 1.2;
    vec2 p = advect(p0, uTime * 2.1, FINE_FREQ, FINE_STR);
    vec2 p2 = advect(p, uTime * 1.1 + 3.7, COARSE_FREQ, COARSE_STR);
    p2 = mix(p, p2, ADVECT_MIX);
    float curlEnvelope = envelope * envelope * envelope;
    vec2 curlWarp = (p2 - p0) * curlEnvelope * CURL_STRENGTH;

    vec2 base1 = uv1 + waveXY + curlWarp;
    vec2 base2 = uv2 + waveXY + curlWarp;
    vec2 sep = normalize(curlWarp + 0.001) * COLOR_SEPARATION * curlEnvelope;

    vec3 t1 = separated(uTexture, base1, sep) * inBounds(uv1) - noise * TV_NOISE * envelope;
    vec3 t2 = separated(uTexture2, base2, sep) * inBounds(uv2) - noise * TV_NOISE * envelope;

    fragColor = vec4(mix(t1, t2, progress), 1.0);
}`,t=`/lab/_astro/noise.rhdFmL1a.webp`;export{e as n,t};