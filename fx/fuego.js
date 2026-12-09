/* Fondo de fuego: humo de llamas rojas en movimiento (WebGL, liviano) */
(function(){
var c=document.getElementById('fuego');if(!c)return;
var gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){c.remove();return}
var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var fs='precision mediump float;uniform vec2 r;uniform float t;'+
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}'+
'float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}'+
'void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=vec2(uv.x*r.x/r.y,uv.y)*2.4;'+
'vec2 q=vec2(fb(p+vec2(0.,-t*.32)),fb(p+vec2(5.2,1.3-t*.28)));'+
'vec2 w=vec2(fb(p+3.*q+vec2(1.7,9.2-t*.42)),fb(p+3.*q+vec2(8.3,2.8-t*.38)));'+
'float f=fb(p+3.2*w+vec2(0.,-t*.55));float hg=1.-uv.y;'+
'float m=smoothstep(.1,1.,hg*1.35+f*1.05-.72);'+
'float rd=1.-abs(2.*f-1.);rd=pow(rd,7.)*smoothstep(.05,.75,hg);'+
'float k=clamp(m*1.15+rd*.75,0.,1.);'+
'vec3 col=mix(vec3(.043,.043,.047),vec3(.32,.01,.01),smoothstep(0.,.35,k));'+
'col=mix(col,vec3(.80,.05,.03),smoothstep(.35,.78,k));col=mix(col,vec3(1.,.16,.07),smoothstep(.8,1.,k));'+
'gl_FragColor=vec4(col,1.);}';
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.remove();return}
gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
var ur=gl.getUniformLocation(pr,'r'),ut=gl.getUniformLocation(pr,'t');
var S=window.innerWidth<760?.2:.24;
function fit(){var w=Math.max(2,Math.round(c.clientWidth*S)),h=Math.max(2,Math.round(c.clientHeight*S));if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h)}gl.uniform2f(ur,c.width,c.height)}
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now(),last=0,raf=0;
var slow=0,fr=0,pt=0;try{var dbg=gl.getExtension('WEBGL_debug_renderer_info');if(dbg&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)))still=true}catch(e){}
function draw(now){raf=requestAnimationFrame(draw);if(now-last<(innerWidth<760?42:33))return;if(pt){var d=now-pt;fr++;if(d>70)slow++;if(fr>40&&slow>fr*.4){cancelAnimationFrame(raf);return}}pt=now;last=now;fit();gl.uniform1f(ut,(now-t0)/1000+20.);gl.drawArrays(gl.TRIANGLES,0,3)}
if(still){fit();gl.uniform1f(ut,20.);gl.drawArrays(gl.TRIANGLES,0,3)}else{raf=requestAnimationFrame(draw);
document.addEventListener('visibilitychange',function(){if(document.hidden){cancelAnimationFrame(raf)}else{raf=requestAnimationFrame(draw)}})}
addEventListener('resize',function(){if(still){fit();gl.drawArrays(gl.TRIANGLES,0,3)}});
})();
