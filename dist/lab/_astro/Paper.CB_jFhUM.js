import{t as e}from"./Renderer.X5dkpSHb.js";import{t}from"./Camera.DZvZAjW2.js";import{a as n,d as r,f as i,n as a,r as o,t as s}from"./Texture.XDTYAOG1.js";import{t as c}from"./Plane.CSARY0Md.js";import{t as l}from"./Vec2.BaQWhCpd.js";import{t as u}from"./Color.xVu7ktDx.js";import{t as d}from"./gsap.DLtO1XXh.js";var f=`#version 300 es

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uSize;
uniform vec2 uCorner;
uniform float uFront;
uniform float uRadius;
uniform float uFlap;
uniform float uTension;
uniform float uWave;
uniform float uWaveTime;
uniform float uArc;

out vec2 vUv;
out vec3 vNormal;
out vec3 vPos;

void main()
{
    vUv = uv;

    vec2 p = position.xy * uSize;
    vec2 d = -normalize(uCorner * uSize);
    float half_ = (abs(d.x) * uSize.x + abs(d.y) * uSize.y) * 0.5;
    float f = -half_ + uFront * 2.0 * half_;
    float s = f - dot(p, d);
    float lift = uTension * uRadius * 0.45;
    vec3 o = vec3(p, 0.0);
    vec2 n = vec2(0.0, 1.0);

    if (s <= 0.0)
    {
        if (uTension > 0.0)
        {
            float w = uRadius * 1.6;
            o.z = lift * exp(s / w);
            n = normalize(vec2(o.z / w, 1.0));
        }
    }
    else
    {
        float r = uRadius * (1.0 - 0.35 * uTension);
        float h = r - lift;
        float theta = s / r;
        float a = min(theta, uFlap);
        float run = max(theta - uFlap, 0.0) * r;
        float q = h * sin(a) + run * cos(a);
        o.xy += d * (s - q);
        o.z = r - h * cos(a) + run * sin(a);
        n = vec2(sin(a), cos(a));
    }

    vec3 normal = vec3(d * n.x, n.y);

    if (uWave > 0.0 || uArc > 0.0)
    {
        vec2 wd = vec2(0.819, 0.574);
        float k = 6.2832 / (uSize.x * 0.8);
        float phase = dot(p, wd) * k + uWaveTime;
        float wave = uWave * (sin(phase) + 0.35 * sin(phase * 2.7 + 1.3));
        float dwave = uWave * k * (cos(phase) + 0.945 * cos(phase * 2.7 + 1.3));
        float hx = uSize.x * 0.5;
        float arc = uArc * (1.0 - (p.x * p.x) / (hx * hx));
        float darc = uArc * (-2.0 * p.x) / (hx * hx);
        vec2 grad = wd * dwave + vec2(darc, 0.0);
        float side = normal.z < 0.0 ? -1.0 : 1.0;
        o.z += wave + arc;
        normal = normalize(vec3(-grad, 1.0)) * side;
    }

    vNormal = normalize(mat3(modelMatrix) * normal);

    vec4 world = modelMatrix * vec4(o, 1.0);
    vPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
}`,p=`#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vNormal;
in vec3 vPos;

uniform sampler2D uMap;
uniform vec2 uSize;
uniform vec2 uCorner;
uniform float uCornerRadius;
uniform vec3 uBack;
uniform vec3 uLight;
uniform float uAmbient;
uniform float uWrap;
uniform float uSheen;
uniform float uGrain;
uniform float uAlpha;
uniform float uShadowFront;
uniform float uShadow;
uniform float uShadowWidth;

out vec4 fragColor;

float roundedBox(vec2 p, vec2 b, float r)
{
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main()
{
    vec2 px = (vUv - 0.5) * uSize;
    float sd = roundedBox(px, uSize * 0.5, uCornerRadius);
    float alpha = (1.0 - smoothstep(-0.75, 0.75, sd)) * uAlpha;
    if (alpha <= 0.002) discard;

    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 base = gl_FrontFacing ? texture(uMap, vUv).rgb : uBack;

    vec3 L = normalize(uLight);
    float diff = clamp((dot(n, L) + uWrap) / (1.0 + uWrap), 0.0, 1.0);
    float shade = mix(uAmbient, 1.0, diff);
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, H), 0.0), 16.0) * uSheen;
    vec3 col = base * shade + spec;

    if (uShadowFront >= 0.0)
    {
        vec2 d = -normalize(uCorner * uSize);
        float half_ = (abs(d.x) * uSize.x + abs(d.y) * uSize.y) * 0.5;
        float f = -half_ + uShadowFront * 2.0 * half_;
        float behind = f - dot(px, d);
        float sh = uShadow * exp(-max(behind, 0.0) / uShadowWidth) * step(0.0, behind);
        col *= 1.0 - sh;
    }

    col += (hash(floor(px)) - 0.5) * uGrain;

    fragColor = vec4(col * alpha, alpha);
}`,m=Math.PI/180,h=[-1,1],g={w:535,h:530},_={segments:128,peekAt:.52,flapFrom:180,radiusFrom:64,radius:110,radiusGrow:110,radiusLand:40,flap:180,duration:1.25,gustFrom:.6,gustDuration:1.5,windX:1,windLift:.45,windLiftZ:140,windDepth:700,windSpin:28,windTilt:26,wave:7,waveSpeed:9,arc:8,cornerRadius:20,light:[-.35,.55,1],ambient:.7,wrap:.48,sheen:.05,backDarken:.04,shadow:.32,shadowWidth:215},v={front:0,gust:0,shade:1};function y(e,t,n,r,i,a){e.width=t,e.height=n;let o=e.getContext(`2d`);o.fillStyle=i.color,o.fillRect(0,0,t,n),o.fillStyle=`#000`,o.textBaseline=`alphabetic`;let s=(e,t)=>{o.font=`${t} ${e*r}px ${a}`,o.letterSpacing=`${-.02*e*r}px`},c=e=>{let t=o.measureText(`Hg`);return[t.fontBoundingBoxAscent??e*r*.95,t.fontBoundingBoxDescent??e*r*.25]},l=(e,t)=>{let[n,i]=c(e);return(t*e*r-n-i)/2+n},u=(e,t)=>{let[n,i]=c(e);return(n-i-t*e*r)/2},d=40*r;if(s(28,600),o.textAlign=`left`,o.fillText(i.title,d,d+l(28,1.3)),i.note){let e=n-44*r;o.textAlign=`right`,o.globalAlpha=.3,o.fillText(i.note,d+362*r,e+u(28,.9)),o.globalAlpha=1;let t=n-32*r-49.2*r+10*r;s(164,500),o.textAlign=`left`,o.fillText(i.amount,d,t+u(164,.9)),s(28,600),o.textAlign=`right`,o.fillText(i.period,d+363*r,t-12*r+u(28,.9));return}let f=n-d;s(164,500);let p=o.measureText(i.amount).width;o.fillText(i.amount,d,f+u(164,.9)),s(28,600),o.fillText(i.period,d+p+4*r,f-12*r+u(28,.9))}var b=class{constructor(e,t){this.instance=e,this.app=t,this.sizes=this.app.sizes,this.destroyed=!1,this.canvas=this.instance.querySelector(`canvas`),this.target=this.instance.querySelector(`[data-sheet]`),this.toggle=this.instance.querySelector(`.lp-pricing_toggle`),this.switch=this.instance.querySelector(`[data-switch]`),this.options=[...this.instance.querySelectorAll(`[data-plan]`)],this.plans=Object.values(JSON.parse(this.instance.dataset.plans)),this.family=getComputedStyle(this.target).fontFamily,this.plan=0,this.top=0,this.state={...v,flap:_.flapFrom*m,radius:_.radiusFrom},this.head={t:0},this.ghosts=new Set,this.rendered={w:0,h:0},this.stage={w:0,h:0},this.quat=new n,this.pivot=new i,this.signature=``,this.renderedAt=0,this.visible=!1,this.setGL(),this.setSheets(),this.tl=this.buildTimeline(),this.resize(),this.instance.classList.add(`is-gl`),Promise.all([document.fonts?.load(`600 48px ${this.family}`),document.fonts?.ready]).then(()=>this.renderCards(!0)),this.onSwitch=()=>this.set(+!this.plan),this.onOption=e=>this.set(+(e.currentTarget.dataset.plan===`yearly`)),this.onEnter=()=>this.peek(!0),this.onLeave=()=>this.peek(!1),this.switch.addEventListener(`click`,this.onSwitch),this.options.forEach(e=>e.addEventListener(`click`,this.onOption)),window.matchMedia(`(hover: hover) and (pointer: fine)`).matches&&(this.toggle.addEventListener(`mouseenter`,this.onEnter),this.toggle.addEventListener(`mouseleave`,this.onLeave)),this.layout=new ResizeObserver(()=>this.resize()),this.layout.observe(this.instance),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.signature=``},{rootMargin:`30% 0px`}),this.observer.observe(this.instance),this.app.on(`tick.loopsiiPaper`,()=>this.update()),this.app.on(`destroy.loopsiiPaper`,()=>this.destroy())}setGL(){this.renderer=new e({canvas:this.canvas,dpr:Math.min(this.sizes.pixelRatio,2),alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),this.gl=this.renderer.gl,this.gl.clearColor(0,0,0,0),this.scene=new o,this.camera=new t(this.gl,{fov:45,aspect:1,near:1,far:3e3}),this.camera.position.z=1200,this.program=new r(this.gl,{vertex:f,fragment:p,transparent:!0,depthTest:!1,depthWrite:!1,cullFace:!1,uniforms:{uMap:{value:null},uSize:{value:new l(g.w,g.h)},uCorner:{value:new l(...h)},uFront:{value:0},uRadius:{value:_.radiusFrom},uFlap:{value:_.flapFrom*m},uTension:{value:0},uWave:{value:0},uWaveTime:{value:0},uArc:{value:0},uCornerRadius:{value:_.cornerRadius},uBack:{value:new u(`#000000`)},uLight:{value:new i(..._.light)},uAmbient:{value:_.ambient},uWrap:{value:_.wrap},uSheen:{value:_.sheen},uGrain:{value:0},uAlpha:{value:1},uShadowFront:{value:-1},uShadow:{value:_.shadow},uShadowWidth:{value:_.shadowWidth}}}),this.geometry=new c(this.gl,{width:1,height:1,widthSegments:_.segments,heightSegments:_.segments})}sortIndices(){let e=this.geometry.attributes.index.data,t=this.geometry.attributes.position.data,n=-h[0]*(this.rect?.width||g.w),r=-h[1]*(this.rect?.height||g.h),i=[];for(let a=0;a<e.length;a+=3){let[o,s,c]=[e[a],e[a+1],e[a+2]],l=t[o*3]+t[s*3]+t[c*3],u=t[o*3+1]+t[s*3+1]+t[c*3+1];i.push([l*n+u*r,o,s,c])}i.sort((e,t)=>t[0]-e[0]),i.forEach((t,n)=>{e[n*3]=t[1],e[n*3+1]=t[2],e[n*3+2]=t[3]}),this.geometry.updateAttribute(this.geometry.attributes.index)}setSheets(){this.sheets=this.plans.map((e,t)=>{let n=document.createElement(`canvas`),r=new s(this.gl,{image:n,anisotropy:8}),i=new a(this.gl,{geometry:this.geometry,program:this.program,frustumCulled:!1,renderOrder:t===this.top?6:5});i.setParent(this.scene);let o={plan:e,canvas:n,texture:r,mesh:i,back:new u(e.color)};return i.onBeforeRender(()=>this.bind(o)),o})}bind(e){let t=this.state;this.sheets[this.top]===e?this.apply(e,t,t.front,t.gust,-1,0):this.apply(e,t,0,0,t.front>0?t.front:-1,_.shadow*t.shade)}apply(e,t,n,r,i,a){let o=this.program.uniforms,s=this.scale,c=Math.min(1,r*3)*(1-.3*r);o.uMap.value=e.texture,o.uBack.value=e.back,o.uFront.value=n,o.uFlap.value=t.flap,o.uRadius.value=t.radius*s,o.uWave.value=_.wave*s*c,o.uWaveTime.value=(this.app.time?.elapsed??performance.now())/1e3*_.waveSpeed,o.uArc.value=_.arc*s*c,o.uCornerRadius.value=_.cornerRadius*s,o.uShadowWidth.value=_.shadowWidth*s,o.uShadow.value=a,o.uShadowFront.value=i}get scale(){return(this.rect?.width||g.w)/g.w}renderCards(e){if(!this.rect)return;let t=this.renderer.dpr,n=Math.max(1,Math.round(this.rect.width*t)),r=Math.max(1,Math.round(this.rect.height*t));if(!e&&n===this.rendered.w&&r===this.rendered.h)return;this.rendered={w:n,h:r};let i=1-_.backDarken;for(let e of this.sheets){y(e.canvas,n,r,this.scale*t,e.plan,this.family),e.texture.needsUpdate=!0;let[a,o,s]=new u(e.plan.color);e.back.set(a*i,o*i,s*i)}this.signature=``}resize(){if(this.destroyed)return;this.rect=this.target.getBoundingClientRect(),this.origin=this.instance.getBoundingClientRect();let e=Math.round(this.origin.width),t=Math.round(this.origin.height);(e!==this.stage.w||t!==this.stage.h)&&(this.stage={w:e,h:t},this.renderer.setSize(e,t),this.camera.fov=Math.atan(t/2/1200)*2*(180/Math.PI),this.camera.perspective({aspect:e/t})),this.renderCards(),this.sortIndices(),this.signature=``}pose(e,t,n,r,i){if(t.gust<=0){e.position.set(n,r,0),e.rotation.set(0,0,0);return}let[a,o]=h,s=t.gust,c=s*s,l=1-(1-s)*(1-s);e.rotation.set(_.windTilt*.5*m*Math.sin(s*Math.PI*2.2+.8),_.windTilt*m*Math.sin(s*Math.PI*1.5),_.windSpin*m*l),this.quat.fromEuler(e.rotation),this.pivot.set(-a*i.width,-o*i.height,0).applyQuaternion(this.quat),e.position.set(n-a*i.width-this.pivot.x+c*_.windX*(this.stage.w+i.width),r-o*i.height-this.pivot.y+l*_.windLift*i.height,-this.pivot.z+_.windLiftZ*this.scale*Math.sin(Math.PI*s)-_.windDepth*s*s)}place(){let e=this.target.getBoundingClientRect();this.rect=e,this.origin=this.instance.getBoundingClientRect();let t=e.left-this.origin.left+e.width/2-this.stage.w/2,n=this.stage.h/2-(e.top-this.origin.top+e.height/2);this.sheets.forEach((r,i)=>this.pose(r.mesh,i===this.top?this.state:v,t,n,e));for(let r of this.ghosts)this.pose(r.mesh,r.state,t,n,e);this.program.uniforms.uSize.value.set(e.width,e.height)}detach(){let e=this.sheets[this.top],t=this.state,n=new a(this.gl,{geometry:this.geometry,program:this.program,frustumCulled:!1,renderOrder:7});n.setParent(this.scene);let r={mesh:n,texture:e.texture,back:e.back,state:{front:t.front,flap:t.flap,radius:t.radius,gust:t.gust,shade:0}};n.onBeforeRender(()=>this.apply(r,r.state,r.state.front,r.state.gust,-1,0)),this.ghosts.add(r);let i=Math.max(.05,_.gustDuration*(1-t.gust));d.to(r.state,{gust:1,duration:i,ease:`none`}),d.to(r.state,{front:1,radius:_.radiusLand,duration:Math.min(i,.5),ease:`power1.out`}),d.delayedCall(i,()=>this.release(r))}release(e){d.killTweensOf(e.state),this.scene.removeChild(e.mesh),this.ghosts.delete(e),this.signature=``}buildTimeline(){let e=this.state;return Object.assign(e,v,{flap:_.flapFrom*m,radius:_.radiusFrom}),d.timeline({paused:!0}).fromTo(e,{front:0},{front:1,duration:_.duration,ease:`power2.inOut`},0).fromTo(e,{flap:_.flapFrom*m,radius:_.radiusFrom},{flap:_.flap*m,radius:_.radius+_.radiusGrow,duration:_.duration*.4,ease:`power2.out`},0).to(e,{radius:_.radiusLand,duration:_.duration*.3,ease:`power2.inOut`},_.duration*.4).fromTo(e,{shade:1},{shade:0,duration:_.duration*.15,ease:`power1.inOut`},_.duration*.45).fromTo(e,{gust:0},{gust:1,duration:_.gustDuration,ease:`none`},_.duration*_.gustFrom)}drive(e,t,n,r){d.killTweensOf(this.head),d.to(this.head,{t:e,duration:t,ease:n,onUpdate:()=>{this.tl.time(this.head.t),this.signature=``},onComplete:r})}peek(e){this.playing||this.drive(e?_.peekAt*_.duration:0,e?.7:.55,e?`power3.out`:`power2.inOut`)}flip(e){if(this.playing){if(this.heading===e)return;if(this.state.gust>0){this.detach(),this.settle(this.heading),this.flip(e);return}this.heading=this.top,this.drive(0,this.head.t,`none`,()=>this.settle(this.top));return}if(e===this.top)return;let t=this.tl.duration();this.playing=!0,this.heading=e,this.drive(t,t-this.head.t,`none`,()=>this.settle(e))}settle(e){this.top=e,this.heading=null,this.playing=!1,d.killTweensOf(this.head),this.tl.kill(),this.tl=this.buildTimeline(),this.head.t=0,this.sheets.forEach((t,n)=>t.mesh.renderOrder=n===e?6:5),this.signature=``}set(e){if(e===this.plan)return;this.plan=e;let t=e===1;this.instance.classList.toggle(`is-yearly`,t),this.switch.setAttribute(`aria-checked`,String(t)),this.options.forEach(e=>e.classList.toggle(`is-active`,e.dataset.plan===`yearly`===t)),this.flip(e)}update(){if(this.destroyed||!this.visible)return;this.place();let e=this.state,t=this.sheets[this.top].mesh,n=d.isTweening(this.head)||this.ghosts.size>0,r=[this.top,e.front,e.flap,e.radius,e.gust,e.shade,t.position.x,t.position.y].join(),i=performance.now();!n&&r===this.signature&&i-this.renderedAt<1e3||(this.signature=r,this.renderedAt=i,this.renderer.render({scene:this.scene,camera:this.camera}))}destroy(){this.destroyed=!0,this.layout.disconnect(),this.observer.disconnect(),this.switch.removeEventListener(`click`,this.onSwitch),this.options.forEach(e=>e.removeEventListener(`click`,this.onOption)),this.toggle.removeEventListener(`mouseenter`,this.onEnter),this.toggle.removeEventListener(`mouseleave`,this.onLeave),d.killTweensOf(this.head),this.ghosts.forEach(e=>this.release(e)),this.tl.kill(),this.app.off(`tick.loopsiiPaper`),this.app.off(`destroy.loopsiiPaper`),this.sheets.forEach(e=>this.gl.deleteTexture(e.texture.texture)),this.geometry.remove(),this.program.remove(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{b as default};