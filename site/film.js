// The film: one WebGL2 canvas behind the page. Each scene is a lit surface with
// runes cut into it. Scenes swap while the light is out, like a cut to black.
(() => {
const canvas = document.getElementById('film');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl = canvas.getContext('webgl2', {antialias: false, alpha: true, powerPreference: 'high-performance'});
const film = window.film = {carve() {}, t: 0};
if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) {
  document.documentElement.classList.add('nogl');
  return;
}

const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

// Tileable noise, baked once: R rolling relief, G grain, B speckle, A fibre.
const BAKE = `#version 300 es
precision highp float;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p,vec2 w){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 #define H(a,b) h(mod(i+vec2(a,b),w)+w*1.7)
 return mix(mix(H(0,0),H(1,0),f.x),mix(H(0,1),H(1,1),f.x),f.y);}
float fbm(vec2 u,float w,int c){float s=0.,a=.5;for(int i=0;i<c;i++){s+=a*n(u*w,vec2(w));w*=2.;a*=.52;}return s;}
float cell(vec2 u,float w,out float id){vec2 p=u*w,i=floor(p),f=fract(p);float d=9.;id=0.;
 for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(i+g,w);
 vec2 r=g+vec2(h(c+3.1),h(c+9.7))-f;float e=dot(r,r);if(e<d){d=e;id=h(c+17.3);}}return sqrt(d);}
void main(){vec2 u=gl_FragCoord.xy/1024.;float a,b;
 float c1=cell(u,90.,a),c2=cell(u,200.,b);
 float f=n(vec2(u.x*6.,u.y*110.),vec2(6.,110.))*.5+n(vec2(u.x*14.,u.y*260.),vec2(14.,260.))*.5;
 o=vec4(fbm(u,5.,6),fbm(u,64.,4),mix(a,b,.45),f);}`;

// Shared by the passes below
const LIB = `#version 300 es
precision highp float;
uniform sampler2D uN,uT;uniform vec2 uTc,uTs;uniform float uAsp,uHalf;uniform int uM;
vec4 N(vec2 p){return texture(uN,p);}
float rune(vec2 p){vec2 u=(p-uTc)/uTs+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return textureLod(uT,vec2(u.x,1.-u.y),0.).r;}
float body(vec2 p){ // comb outline: arched back above, teeth below
 float X=p.x/(uAsp*.5),a=.47-(uAsp<.8?.13:.3)*X*X-p.y;float w=.05,t=.37*w-abs(fract(p.x/w)-.5)*w;
 float s=smoothstep(-.09,-.13,p.y);return min(a,mix(.05,t,s));}`;

// A blade along the runes: x is the distance inside its outline, y the height across it, in rune heights.
const BLADE = `
float stick(vec2 p){float v=abs(p.y-uTc.y+.004*sin(p.x*3.1))/uTs.y;return (.93+.05*sin(p.x*1.7+1.))*uTs.y-v*uTs.y;}
vec2 blade(vec2 p){float v=(p.y-uTc.y)/uTs.y,x=p.x/uAsp;
 float top=.74-3.4*max(0.,x-.36),low=-.92+2.2*max(0.,x-.30)*max(0.,x-.30);
 return vec2(min(top-v,v-low)*uTs.y,v);}`;

// Stone and bone never move, so their relief and colour are painted once per scene and
// then only lit. o: height, its two slopes, depth in the runes. k: colour, gloss.
const PAINT = LIB + BLADE + `
layout(location=0) out vec4 o;layout(location=1) out vec4 k;uniform vec2 uR;
float S(vec2 p){vec4 a=N(p*.7);
 if(uM==0)return a.r*.066+a.g*.0085+N(p*1.9+.21).g*.0035;
 if(uM==1){vec4 f=N(p.yx*vec2(.22,.5));return a.r*.014+f.a*.0007+a.g*.0012-smoothstep(.79,.86,a.g)*.003+min(0.,smoothstep(0.,.009,body(p))-1.)*.007;}
 if(uM==6){vec4 f=N(p.yx*vec2(.22,.5));float v=abs(p.y-uTc.y)/uTs.y;return a.r*.012+f.a*.0007+a.g*.0011-smoothstep(.8,.87,a.g)*.0025-.004*(1.-smoothstep(.0,.035,abs(v-.86)));}
 if(uM==8){vec4 f=N(p*vec2(.13,2.3)+.2);return a.r*.008+f.a*.0034+f.g*.0016-.02*(1.-smoothstep(0.,.03,stick(p)));}
 if(uM==4)return a.r*.016+a.g*.0011+N(p*1.9+.21).g*.0006;
 if(uM==5){vec2 q=blade(p);vec4 f=N(p*vec2(.16,3.1)),b=N(p*2.3+.37);
  return a.r*.0035+f.g*.0011-smoothstep(.70,.86,b.g)*.0012-.005*(1.-smoothstep(.0,.03,abs(abs(q.y)-.53)))-.012*(1.-smoothstep(0.,.014,q.x));}
 vec4 f=N(mat2(.94,.34,-.34,.94)*p*vec2(.45,1.05)+.3);return f.r*.062+f.g*.007+a.r*.02+N(p*1.9+.21).g*.0035;}
void main(){vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y;float e=1.1/uR.y,h=S(p);vec4 a=N(p*.7),b=N(p*2.3+.37);
 float d=rune(uM==0?p+(a.ga-.5)*.0035:uM==2?p+(a.gr-.5)*.0045:p);
 o=vec4(h,(S(p+vec2(e,0))-h)/e,(S(p+vec2(0,e))-h)/e,d);
 vec3 al;float sp;
 if(uM==0){al=mix(vec3(.20,.20,.21),vec3(.42,.42,.43),smoothstep(.2,.8,a.b*.6+b.g*.4));al=mix(al,vec3(.46,.36,.33),smoothstep(.66,.95,b.b)*.45);al*=1.-.6*smoothstep(.3,.18,b.b);
  al*=.62+.75*a.r;float li=smoothstep(.56,.66,N(p*.31+.6).r+.12*(b.g-.5));al=mix(al,vec3(.40,.41,.36)*(.5+b.g),li*.4*(1.-smoothstep(.02,.16,d)));sp=.1+1.5*step(.965,b.b);}
 else if(uM==8){vec4 f=N(p*vec2(.13,2.3)+.2);al=mix(vec3(.17,.10,.05),vec3(.44,.29,.15),smoothstep(.2,.8,f.a*.7+a.r*.4));al*=.75+.5*f.g;al=mix(al,vec3(.09,.055,.03),smoothstep(.62,.8,N(p*vec2(.3,.9)).r)*.5);sp=.22;}
 else if(uM==1||uM==6){float f=N(p.yx*vec2(.22,.5)).a;al=mix(vec3(.50,.39,.27),vec3(.78,.69,.55),smoothstep(.25,.75,f*.5+a.r*.6));al*=mix(1.,.55,smoothstep(.70,.86,a.g));sp=.35;}
 else if(uM==4){al=mix(vec3(.045,.014,.055),vec3(.105,.034,.115),smoothstep(.25,.75,a.r*.7+a.g*.35));al*=.8+.4*b.g;al=mix(al,vec3(.13,.06,.10),smoothstep(.6,.85,N(p*.31+.6).r)*.5);sp=.12;}
 else if(uM==5){vec2 q=blade(p);vec4 f=N(p*vec2(.16,3.1));al=mix(vec3(.055,.066,.085),vec3(.15,.175,.215),smoothstep(.25,.75,a.r*.6+f.g*.45));
  al=mix(al,vec3(.12,.062,.035),smoothstep(.62,.85,N(p*.6+.4).r*.75+b.g*.3)*.55);al*=1.-.5*smoothstep(.70,.86,b.g);
  float c=1.-smoothstep(.018,.026,abs(abs(q.y)-.53));al=mix(al,vec3(.62,.26,.13)*(.7+.5*b.g),c);al=mix(al,vec3(.5,.52,.55),1.-smoothstep(.0,.012,q.x));sp=.8+.4*c;}
 else{al=mix(vec3(.15,.17,.19),vec3(.32,.345,.37),smoothstep(.2,.8,a.b*.5+a.r*.6));al=mix(al,vec3(.36,.27,.2),smoothstep(.58,.78,N(p*.24+.1).r)*.35);sp=.2+1.6*step(.95,b.b);}
 k=vec4(sqrt(al),sp*.5);}`;

// Light and tone, shared by both kinds of surface
const LIT = LIB + BLADE + `
out vec4 o;uniform vec2 uR,uCam;uniform vec3 uL;uniform float uZoom,uLit,uCut,uPaint,uChalk,uMelt,uTime,uDawn,uGlow,uLod;
float cut(float x){return smoothstep(0.,.04,uCut*1.05-x);}
vec3 done(vec3 c){c*=uLit;vec2 v=gl_FragCoord.xy/uR-.5;c*=1.-dot(v,v)*.75;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.98,78.23)))*43758.5)-.5)*.028;
 return max(c,vec3(.043,.039,.035));}
float noise(){return fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));}`;

const STONE = LIT + `
uniform sampler2D uS,uK;
vec2 at(vec2 p){return p/vec2(uAsp,1.)+.5;}
float px(float x){return (x-uTc.x)/uTs.x+.5;}
// Light that spills from the runes onto the surface: the rune texture, blurred by its small mips.
float halo(vec2 p){vec2 u=(p-uTc)/uTs+.5;if(u.x<-.02||u.x>1.02||u.y<-.1||u.y>1.1)return 0.;
 vec2 e=smoothstep(vec2(-.02,-.1),vec2(.03,.16),u)*smoothstep(vec2(-.02,-.1),vec2(.03,.16),1.-u);
 vec2 v=vec2(u.x,1.-u.y);float s=textureLod(uT,v,uLod+3.).r*.3+textureLod(uT,v,uLod+4.).r*.4+textureLod(uT,v,uLod+5.).r*.6;
 return s*e.x*e.y*smoothstep(-.02,.06,uCut*1.05-u.x);}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y/uZoom+uCam;float e=1.1/uR.y/uZoom;
 float deep=uHalf*(uM==1||uM==6?.59:uM==8?.5:uM==4?.03:uM==5?.06:.95)*(1.-uChalk),x=px(p.x);
 vec4 s=texture(uS,at(p)),k=texture(uK,at(p));float d=s.a*cut(x),h=s.r-min(d,1.)*deep;
 float dx=min(texture(uS,at(p+vec2(e,0))).a*cut(px(p.x+e)),1.),dy=min(texture(uS,at(p+vec2(0,e))).a*cut(x),1.);
 vec3 n=normalize(vec3((vec2(dx,dy)-min(d,1.))/e*deep-s.gb,.95));
 vec4 a=N(p*.7),b=N(p*2.3+.37);float inside=smoothstep(.02,.16,d);
 // shadow and occlusion along the ray to the torch
 vec3 L=vec3(uL.xy-p,uL.z);float r2=dot(L.xy,L.xy);vec3 l=normalize(L);
 float sh=1.;vec2 st=normalize(L.xy+1e-5);float sl=l.z/max(length(l.xy),.05),ign=noise();
 for(int i=0;i<10;i++){float t=(float(i)+ign)*.0047+.0012;vec2 q=p+st*t,r=texture(uS,at(q)).ra;
  sh=min(sh,.5+(h+t*sl-r.x+min(r.y*cut(px(q.x)),1.)*deep)*190./(1.+t*90.));}
 sh=smoothstep(0.,1.,sh);
 float att=1./(1.+r2*4.6),dif=max(dot(n,l),0.)*sh;
 vec3 al=k.rgb*k.rgb;float sp=k.a*2.,gl=uM==0?18.:uM==1||uM==6?26.:uM==5?12.:30.;
 if(uM==1||uM==6)al*=1.-.86*inside;if(uM==8)al*=1.-.8*inside;if(uM==2)al*=1.-.75*inside*(1.-uChalk);
 // Silver ink, worn thin in places
 if(uM==4){float ink=smoothstep(.02,.1,d)*(.62+.38*smoothstep(.3,.5,b.g*.5+a.r*.5));al=mix(al,vec3(.74,.75,.76)*(.7+.5*a.g),ink);sp=mix(sp,1.5,ink);gl=mix(gl,14.,ink);}
 // Brass wire hammered into the iron
 if(uM==5){float w=smoothstep(.03,.12,d)*(1.-.6*smoothstep(.76,.84,b.g*.6+a.g*.4));al=mix(al,vec3(.98,.56,.14)*(.72+.28*sin((p.x+p.y)*620.))*(.75+.5*a.g),w);sp=mix(sp,1.7,w);}
 float occ=1.-.5*min(d,1.)*(1.-uChalk)*(uM>3?0.:1.);
 float red=inside*smoothstep(0.,.05,uPaint*1.05-x);al=mix(al,vec3(.56,.05,.03)*(.75+.5*b.g),red*.95);
 float ch=smoothstep(.05,.3,d)*smoothstep(.26,.46,b.g*.65+a.g*.45+a.r*.1)*uChalk;al=mix(al,vec3(.92,.91,.86),ch*.95);
 vec3 torch=vec3(1.,.55,.26)*(uM==1||uM==6?2.2:uM==8?2.6:3.1)*(1.-.62*uDawn);if(uM==5)torch=vec3(1.,.8,.62)*2.7;
 vec3 hv=normalize(l+vec3(0,0,1));float spec=pow(max(dot(n,hv),0.),gl)*sp*sh;
 vec3 moon=vec3(.42,.55,.8)*.085*max(dot(n,normalize(vec3(-.5,.75,.42))),0.)*(uM==5?3.:1.);
 vec3 sun=vec3(1.,.62,.44)*2.1*pow(max(dot(n,normalize(vec3(.86,.34,.36))),0.),1.2)*uDawn+vec3(.40,.47,.68)*.34*uDawn;
 vec3 c=al*(dif*torch*att*occ+moon*occ+sun*occ)+spec*torch*att*.35*(uM==5?al*3.2:vec3(1));
 if(uM==4)c+=vec3(.10,.10,.105)*inside;
 if(uM==5)c+=vec3(.13,.08,.028)*inside;
 // Keep paint and chalk readable where the torch does not reach
 c+=vec3(.16,.012,.006)*red+vec3(.17,.155,.13)*ch;
 // Embers in the cut: hottest at the bottom of the groove and right behind the chisel
 if(uGlow>0.){float hot=uCut<1.?exp(-max(0.,uCut*1.05-x)*7.):0.,co=N(p*1.4+vec2(0,uTime*.012)).r,
  k=smoothstep(.12,.95,d),on=inside*min(1.,uGlow*1.3),coal=smoothstep(.32,.62,co*.6+a.g*.4),g=.6+.55*coal+hot*1.1;
  c*=1.-(uAsp<.8?.72:.5)*uGlow*(1.-inside);
  vec3 fire=mix(vec3(.34,.022,.004),vec3(1.25,.21,.022),k)*(.6+.7*b.g)+vec3(.95,.50,.12)*k*k*k*(.35+.65*coal);
  c=mix(c,fire*g*(.75+.35*n.z),on);
  c+=(al+.05)*vec3(1.,.27,.05)*halo(p)*uGlow*(.8+.4*coal+hot)*5.5*(1.-inside)*max(0.,.25+.75*n.z);}
 if(uM==1)c=mix(vec3(.008,.0065,.006)+vec3(.03,.017,.009)*att,c,smoothstep(-.001,.0015,body(p)));
 if(uM==5)c=mix(vec3(.007,.0075,.009)+vec3(.02,.014,.01)*att,c,smoothstep(-.0015,.0015,blade(p).x));
 if(uM==8)c=mix(vec3(.008,.0065,.006)+vec3(.03,.017,.009)*att,c,smoothstep(-.0015,.0015,stick(p)));
 o=vec4(done(c),1);}`;

// The horn slides past and melts, so its relief is worked out per frame
const GOLD = LIT + `
// uSh: 0 the horn, 1 a neck ring seen as an arc, 2 a coin, 3 a buckle plate. uRad: its radius or half width.
uniform int uSh;uniform float uRad;
vec2 horn(vec2 p){
 if(uSh==1){vec2 d=p-vec2(0.,.185-uRad);return vec2(atan(d.x,d.y)*uRad,length(d)-uRad);}
 if(uSh==2)return p-vec2(0.,.43-uRad);
 if(uSh>1)return p-vec2(0.,.185);
 float c=.185-.004*p.x*p.x,r=1.-.025*p.x;return vec2(p.x,(p.y-c)/r);}
vec2 flow(vec2 p,vec4 w){vec2 q=horn(p);float m=uMelt*uMelt;return q+vec2(m*(w.g-.5)*.12,m*(.18+.75*w.r));}
vec4 wave(vec2 p){return uMelt>0.?N(vec2(p.x*.33,p.y*.12+uTime*.01)):vec4(.5);}
// On the coin the runes follow the rim, as a coin's legend does
vec2 tq(vec2 q){float t=uRad-.165;return uSh==2?vec2(atan(q.x,q.y)*t,length(q)-t):q;}
float rim(vec2 q){
 if(uSh==2)return uRad*(1.+.018*sin(atan(q.y,q.x)*3.+1.))-length(q);
 if(uSh==3){vec2 b=abs(q)-vec2(uRad,.2)+.035;return .035-length(max(b,0.))-min(max(b.x,b.y),0.);}
 return (uSh==1?.17:.312)-abs(q.y);}
float F(vec2 q){float h=0.;
 if(uSh==0){float y=abs(q.y);h=.006*(1.-smoothstep(.008,.013,abs(y-.205)))+.004*(1.-smoothstep(.004,.008,abs(y-.232)));
  float b=length(vec2((fract(q.x/.034)-.5)*.034,y-.258));if(uM==3)h+=sqrt(max(0.,.012*.012-b*b))*.8;}
 else if(uSh==2){float r=length(q),rb=uRad-.05,nb=floor(6.2832*rb/.03),b=length(vec2((fract(atan(q.y,q.x)/6.2832*nb)-.5)*6.2832/nb*r,r-rb));
  h=.006*(1.-smoothstep(.005,.010,abs(r-uRad+.024)))+sqrt(max(0.,.009*.009-b*b))*.8;}
 else if(uSh==3){float b=length(vec2(abs(q.x)-uRad+.045,abs(q.y)-.13));
  h=.005*(1.-smoothstep(.005,.010,abs(rim(q)-.022)))+sqrt(max(0.,.013*.013-b*b))*.8;}
 return h-min(rune(tq(q))*cut((tq(q).x-uTc.x)/uTs.x+.5),1.)*uHalf*.665*(1.-.9*uMelt*uMelt);}
float H(vec2 p){vec2 a=N(p*.7).rg;return a.r*.007+a.g*.0008+F(flow(p,wave(p)));}
vec3 env(vec3 r){float s=exp(-pow((r.y-.42)*4.2,2.))*1.0+exp(-pow((r.y+.62)*6.,2.))*.42+exp(-pow((r.x-.5)*5.,2.))*.12;return vec3(.02,.014,.01)+vec3(1.,.82,.6)*s*.62;}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y/uZoom+uCam;float e=1.1/uR.y/uZoom;vec4 v=wave(p),a=N(p*.7);vec2 q=flow(p,v);
 vec3 L=vec3(uL.xy-p,uL.z);float r2=dot(L.xy,L.xy),att=1./(1.+r2*4.6),ed=smoothstep(0.,.012,rim(q));vec3 c=vec3(0);
 if(ed>0.){float f=F(q),h=a.r*.007+a.g*.0008+f;vec3 n=normalize(vec3(h-H(p+vec2(e,0)),h-H(p+vec2(0,e)),e*1.3)),l=normalize(L);
  float inside=smoothstep(.02,.16,rune(tq(q))*cut((tq(q).x-uTc.x)/uTs.x+.5));
  float sh=1.;vec2 st=normalize(L.xy+1e-5);float sl=l.z/max(length(l.xy),.05),ign=noise();
  for(int i=0;i<10;i++){float t=(float(i)+ign)*.0047+.0012;sh=min(sh,.5+(f+t*sl-F(flow(p+st*t,v)))*190./(1.+t*90.));}
  sh=smoothstep(0.,1.,sh);vec3 torch=vec3(1.,.55,.26)*3.1;
  // How the surface bends away: a round bar for the horn and the ring, a low dome for the coin, a bevel for the plate
  vec2 dir=vec2(0.,1.);float yy=clamp(q.y/(uSh==1?.17:.31),-1.,1.),k=yy*1.35,zf=sqrt(max(1.-yy*yy,.02));
  if(uSh==1)dir=normalize(p-vec2(0.,.185-uRad));
  if(uSh==2){float r=length(q);dir=q/max(r,1e-4);yy=r/uRad;k=yy*yy*.42;zf=1.;}
  if(uSh==3){vec2 b=max(abs(q)-vec2(uRad,.2)+.035,0.)*sign(q);dir=normalize(b+1e-5);k=1.-smoothstep(0.,.03,rim(q));zf=1.;}
  vec3 g=normalize(vec3(n.xy+dir*k,n.z*zf+.05));
  vec3 R=reflect(vec3(0,0,-1),g);vec3 gold=uM==7?vec3(.74,.78,.83):vec3(1.,.64,.22);float s=pow(max(dot(R,l),0.),20.)*2.4+pow(max(dot(R,l),0.),4.)*.5;
  c=gold*(env(R)*(.32+att*1.3)+s*torch*.32*att*mix(.4,1.,sh))+gold*max(dot(g,l),0.)*torch*.05*att;
  c*=1.-(uM==7?.88:.72)*inside;c=mix(c,c*(uM==7?vec3(.5,.52,.6):vec3(.75,.42,.2)),smoothstep(.55,.8,a.r)*.35);
  if(uSh==2)c*=.25+.75*smoothstep(.62,.1,uRad-length(q));
  if(uMelt>0.){vec4 w=N(vec2(p.x*.6,p.y*.3+uTime*.02));c+=vec3(1.,.30,.05)*uMelt*(.35+1.7*smoothstep(.35,.7,w.r))*1.1;}}
 o=vec4(done(mix(vec3(.010,.007,.005)*(1.+att*2.),c,ed)),1);}`;

// Embers from the torch, and chips flying from the chisel.
const PV = `#version 300 es
uniform float uTime,uAsp,uLit,uPx,uAge;uniform vec2 uFront,uLp;out float a;out vec3 k;
float h(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){float i=float(gl_VertexID),s;vec2 p;
 if(i<70.){float v=.03+.07*h(i),t=fract(h(i+.5)+uTime*v);p=vec2((h(i+.2)-.5)*uAsp*1.1+sin(uTime*.5+i)*.03*t,t*1.15-.55);
  a=sin(t*3.14)*(.35+.65*h(floor(uTime*9.)+i))*exp(-dot(p-uLp,p-uLp)*2.2);s=1.+2.4*h(i+.7);k=vec3(1.,.5,.18);}
 else{float t=fract(uTime*1.7+h(i));vec2 v=vec2(h(i+floor(uTime*1.7+h(i)))-.62,h(i*1.3)*.9)*.26;p=uFront+v*t+vec2(0,(h(i+2.)-.5)*.16)-vec2(0,.34*t*t);
  a=uAge*(1.-t);s=1.+2.*h(i+.1);k=vec3(1.,.74,.45);}
 a*=uLit;gl_PointSize=s*uPx;gl_Position=vec4(p.x*2./uAsp,p.y*2.,0,1);}`;
const PF = `#version 300 es
precision mediump float;in float a;in vec3 k;out vec4 o;void main(){float d=length(gl_PointCoord-.5);o=vec4(k*a*smoothstep(.5,.1,d),1);}`;

function program(vs, fs) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
  return {p, u};
}

let paint, stone, gold, dust;
try {
  gl.bindVertexArray(gl.createVertexArray());
  const bake = program(VS, BAKE);
  paint = program(VS, PAINT); stone = program(VS, STONE); gold = program(VS, GOLD); dust = program(PV, PF);
  const noise = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, noise);
  gl.texStorage2D(gl.TEXTURE_2D, 11, gl.RGBA16F, 1024, 1024);
  const fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, noise, 0);
  gl.viewport(0, 0, 1024, 1024); gl.useProgram(bake.p); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  film.noise = noise;
} catch (err) {
  console.error(err); document.documentElement.classList.add('nogl'); return;
}

// Rune text to a texture that holds the distance from each point to the edge
// of its stroke, so a groove gets a true V profile like a chisel cut.
function edt(f, w, h) {
  const inf = 1e9, n = Math.max(w, h), g = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1);
  const pass = (at, step, len) => {
    for (let q = 0; q < len; q++) g[q] = f[at + q * step];
    let k = 0; v[0] = 0; z[0] = -inf; z[1] = inf;
    for (let q = 1; q < len; q++) {
      let s;
      do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = inf;
    }
    k = 0;
    for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[at + q * step] = (q - r) * (q - r) + g[r]; }
  };
  for (let x = 0; x < w; x++) pass(x, w, h);
  for (let y = 0; y < h; y++) pass(y * w, 1, w);
}
const texts = new Map();
function runeTexture(text) {
  if (texts.has(text)) return texts.get(text);
  // Drawn from outlines, not as canvas text: some WebKit builds give runes no width there
  const {em, glyphs} = window.runeOutlines, gap = em * .07, list = [...text].map(ch => glyphs[ch]).filter(Boolean);
  const wide = list.reduce((sum, g) => sum + g[0] + gap, 0) / em;
  // No larger than the screen can show: this runs on the main thread
  const most = innerWidth < 800 ? (wide > 10 ? 5600 : Math.max(900, innerWidth * 2.6)) : 8000;
  const size = Math.min(620, Math.floor(most / (wide + .3)));
  const c = document.createElement('canvas'), x = c.getContext('2d', {willReadFrequently: true});
  const pad = Math.ceil(size * .12), cap = size * .714;
  // Some Gothic letters reach below the line
  const below = /[\u{10330}-\u{1034a}]/u.test(text) ? size * .24 : 0;
  const w = c.width = (Math.ceil(wide * size + pad * 2) + 1) & ~1, h = c.height = (Math.ceil(cap + below + pad * 2) + 1) & ~1;
  x.fillStyle = '#fff'; x.translate(pad, pad + cap); x.scale(size / em, -size / em);
  for (const g of list) { x.fill(new Path2D(g[1])); x.translate(g[0] + gap, 0); }
  const px = x.getImageData(0, 0, w, h).data, f = new Float32Array(w * h);
  for (let i = 0; i < f.length; i++) f[i] = px[i * 4 + 3] > 127 ? 1e8 : 0;
  edt(f, w, h);
  // Large runes are kept at half size, small ones at full size so their corners stay crisp
  const by = size > 400 ? 2 : 1, W = w / by, Hh = h / by, half = size * .045;
  let out = new Float32Array(W * Hh);
  for (let y = 0; y < Hh; y++) for (let q = 0; q < W; q++) {
    const i = y * by * w + q * by;
    out[y * W + q] = Math.min(1, (by === 1 ? Math.sqrt(f[i]) : (Math.sqrt(f[i]) + Math.sqrt(f[i + 1]) + Math.sqrt(f[i + w]) + Math.sqrt(f[i + w + 1])) / 4) / half);
  }
  // Soften the steps that a pixel grid leaves in the slopes
  for (const st of [1, W, 1, W]) { const o = new Float32Array(out.length); for (let i = st; i < out.length - st; i++) o[i] = (out[i - st] + 2 * out[i] + out[i + st]) / 4; out = o; }
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, W, Hh, 0, gl.RED, gl.FLOAT, out);
  gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const r = {t, asp: w / h, half: half / h, lod: Math.log2(size / 310 / by)};
  texts.set(text, r);
  return r;
}

// few: a shorter line for a narrow screen, where the whole one would be too small to read.
// m: 0 granite, 1 bone comb, 2 schist, 3 gold, 4 parchment, 5 iron with brass runes, 6 whalebone, 7 silver, 8 a stick of wood. h: rune height, w: share of the width it may fill. glow: embers in the cut.
const scenes = {
  hero:  {m: 0, text: 'ᚹᚢᚱᛞᚨ', h: .46, w: .86, y: .17, cut: 0, glow: .6},
  comb:  {m: 1, text: 'ᚺᚨᚱᛃᚨ', h: .21, w: .66, y: .13, cut: 0},
  paint: {m: 2, text: 'ᚱᚢᚾᛟ ᚠᚨᛁᚺᛁᛞᛟ', h: .30, w: .88, y: .19, cut: 1, paint: 1},
  horn:  {m: 3, text: 'ᛖᚲ ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ ᚺᛟᛚᛏᛁᛃᚨᛉ ᚺᛟᚱᚾᚨ ᛏᚨᚹᛁᛞᛟ', h: .30, y: 0, cut: 1, pan: 1},
  ring:  {m: 3, shape: 1, text: 'ᚷᚢᛏᚨᚾᛁ ᚹᛁ ᚺᚨᛁᛚᚨᚷ', h: .2, w: .86, y: 0, cut: 1},
  buckle: {m: 7, shape: 3, text: 'ᚨᛁᚷᛁᛚ ᚨᚾᛞᛁ ᚨᛇᛚᚱᚢᚾ', h: .2, w: .7, y: 0, cut: 1},
  casket: {m: 6, text: 'ᚻᚱᚩᚾᚫᛋ ᛒᚪᚾ', h: .26, w: .84, y: .17, cut: 0},
  oostum: {m: 1, text: 'ᛞᛖᛞᚪ ᚻᚪᛒᚢᚳᚢ', h: .19, w: .7, y: .13, cut: 0},
  jelling: {m: 0, text: 'ᚼᛅᚱᛅᛚᛏᚱ ᚴᚢᚾᚢᚴᛦ', h: .32, w: .88, y: .2, cut: 1, paint: 1},
  stick: {m: 8, text: 'ᚵᛦᛆ ᛌᛅᚼᛁᚱ ᛆᛏ ᚦᚢ ᚴᛆᚴ ᚼᛅᛁᛘ', h: .2, w: .9, y: .19, cut: 0, few: 'ᚴᛆᚴ ᚼᛅᛁᛘ'},
  hand:  {m: 2, text: 'ᚺᚨᛞᚢᛉ', h: .30, w: .8, y: .29, cut: 1, chalk: 1},
  carve: {m: 0, text: 'ᚹᚢᛚᚠᚨᛉ', h: .36, w: .86, y: .2, cut: 0, dawn: .5, glow: 1},
  // The other pages
  smith:   {m: 0, text: 'ᛊᛗᛁᚦᚨᛉ', h: .4, w: .84, y: .2, cut: 0, glow: .6},
  lexicon: {m: 2, text: 'ᚺᚨᚱᛃᚨᛉ', h: .3, w: .8, y: .24, cut: 1, paint: 1},
  forms:   {m: 2, text: 'ᚺᚨᚱᛃᚨᛗᚨᛉ', h: .3, w: .86, y: .24, cut: 1, chalk: 1},
  letters: {m: 1, text: 'ᚺᚨᚱᛃᚨ', h: .21, w: .66, y: .15, cut: 0},
  stave:   {m: 0, text: 'ᚺ', h: .5, w: .5, y: .17, cut: 0, glow: 1},
  book:    {m: 1, text: 'ᛒᛟᚲᛊ', h: .25, w: .6, y: .15, cut: 0},
  gold:    {m: 3, text: 'ᚺᚢᚱᚾᚨ', h: .3, w: .6, x: -.24, y: 0, up: .14, cut: 1},
  shell:   {m: 0, text: 'ᚹᚢᛚᚠᚨᛉ', h: .3, w: .84, y: .25, cut: 0, glow: 1},
  // The languages
  stone:   {m: 2, text: 'ᛊᛏᚨᛁᚾᚨᛉ', h: .3, w: .84, y: .22, cut: 1, chalk: 1},
  ulf:     {m: 0, text: 'ᚢᛚᚠᛦ', h: .44, w: .8, y: .19, cut: 0, glow: .6},
  king:    {m: 2, text: 'ᚼᛅᚱᛅᛚᛏᚱ', h: .32, w: .86, y: .2, cut: 1, paint: 1},
  window:  {m: 2, text: 'ᚢᛁᚾᛏᛅᚢᚴᛅ', h: .3, w: .86, y: .24, cut: 1, chalk: 1},
  knife:   {m: 5, text: 'ᛒᛠᚷᚾᚩᚦ', h: .3, w: .8, y: .17, cut: 0},
  cross:   {m: 0, text: 'ᛣᚱᛁᛋᛏ ᚹᚫᛋ', h: .32, w: .88, y: .2, cut: 1, paint: 1},
  day:     {m: 2, text: 'ᛞᚫᚷ', h: .36, w: .7, y: .22, cut: 1, chalk: 1},
  early:   {m: 1, text: 'ᚺᚨᚱᛃᚨ', h: .25, w: .72, y: .17, cut: 0},
  horna:   {m: 3, text: 'ᚺᛟᚱᚾᚨ', h: .28, w: .74, y: 0, cut: 1},
  hada:    {m: 3, shape: 2, text: 'ᚻᚪᛞᚪ', h: .13, w: .7, y: 0, cut: 0},
  dei:     {m: 2, text: 'ᛞᛖᛁ', h: .36, w: .7, y: .22, cut: 1, chalk: 1},
  silver:  {m: 4, text: '𐌰𐍄𐍄𐌰 𐌿𐌽𐍃𐌰𐍂', h: .34, w: .88, y: .17, cut: 0},
  abc:     {m: 4, text: '𐌰𐌱𐌲𐌳𐌴', h: .4, w: .84, y: .18, cut: 0},
  // The apps
  konung:  {m: 0, text: 'ᚴᚢᚾᚢᚴᛦ', h: .28, w: .38, y: .22, cut: 1, paint: 1},
  norse:   {m: 0, text: 'ᚴᚢᚾᚢᚴᚱ', h: .34, w: .84, y: .24, cut: 0, glow: 1},
  row:     {m: 8, text: 'ᚠᚢᚦᚨᚱᚲ', h: .2, w: .6, x: -.24, y: 0, up: .14, cut: 0},
  pick:    {m: 0, text: 'ᚠ', h: .5, w: .5, y: .2, cut: 0, glow: 1},
  end:   {m: 0, text: 'ᚹᚢᚱᛞᚨ', h: .46, w: .86, y: .2, cut: 1, paint: 2},
};
const els = [...document.querySelectorAll('.scene')];
const line = [...document.querySelectorAll('#line span')];
// Where each word of the horn line starts and ends, as shares of the line, by rune count.
const spans = (() => { const w = scenes.horn.text.split(' '), n = scenes.horn.text.length; let i = 0; return w.map(s => { const r = [i / n, (i + s.length) / n]; i += s.length + 1; return r; }); })();

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const mouse = {x: 0, y: 0, at: -99};
addEventListener('pointermove', e => {
  mouse.x = (e.clientX / innerWidth - .5) * innerWidth / canvas.clientHeight;
  mouse.y = .5 - e.clientY / canvas.clientHeight; mouse.at = film.t;
}, {passive: true});

const sharp = Math.min(devicePixelRatio || 1, 1.5);
let scale = matchMedia('(pointer: coarse)').matches ? Math.min(sharp, 1.25) : sharp, light = {x: -.9, y: .3}, last = 0;
function size() {
  const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
}
film.carve = (text, name = 'carve', look) => { const s = scenes[name]; Object.assign(s, look); s.text = text; s.cut = still ? 1 : 0; };

// The painted surface of the current scene
let sheet = null;
function surface(m, tex, asp, y, w, h) {
  const W = Math.round(canvas.clientWidth * sharp), T = Math.round(canvas.clientHeight * sharp), key = [m, W, T, y, w, h].join();
  if (sheet && sheet.key === key && sheet.tex === tex) return sheet;
  if (!sheet || sheet.W !== W || sheet.T !== T) {
    if (sheet) { gl.deleteTexture(sheet.s); gl.deleteTexture(sheet.k); gl.deleteFramebuffer(sheet.fb); }
    const make = (format, at) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, format, W, T);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, at, gl.TEXTURE_2D, t, 0); return t;
    };
    sheet = {W, T, fb: gl.createFramebuffer()}; gl.bindFramebuffer(gl.FRAMEBUFFER, sheet.fb);
    sheet.s = make(gl.RGBA16F, gl.COLOR_ATTACHMENT0); sheet.k = make(gl.RGBA8, gl.COLOR_ATTACHMENT1);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
  }
  sheet.key = key; sheet.tex = tex;
  // Not both a source and a target
  for (const n of [gl.TEXTURE2, gl.TEXTURE3]) { gl.activeTexture(n); gl.bindTexture(gl.TEXTURE_2D, null); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, sheet.fb); gl.viewport(0, 0, W, T); gl.disable(gl.BLEND); gl.useProgram(paint.p); const u = paint.u;
  common(u, m, tex, asp, y, w, h); gl.uniform2f(u.uR, W, T);
  gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return sheet;
}
function common(u, m, tex, asp, y, w, h) {
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, film.noise); gl.uniform1i(u.uN, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(u.uT, 1);
  gl.uniform2f(u.uTc, 0, y); gl.uniform2f(u.uTs, w, h); gl.uniform1f(u.uAsp, asp); gl.uniform1f(u.uHalf, tex.half * h); gl.uniform1i(u.uM, m);
}

film.draw = dt => {
  film.t += dt;
  const vh = innerHeight, t = film.t;
  let el = null, best = 0;
  for (const s of els) { const r = s.getBoundingClientRect(), v = Math.min(vh, r.bottom) - Math.max(0, r.top); if (v > best) { best = v; el = s; } }
  if (!el) return false;
  size();
  const r = el.getBoundingClientRect(), name = el.dataset.scene, s = scenes[name];
  const enter = el === els[0] ? 1 : 1 - r.top / vh, exit = name === 'end' ? 0 : (vh - r.bottom) / vh;
  const go = clamp(-r.top / (r.height - vh));
  let lit = (name === 'end' ? 1 : ease(.5, .95, enter)) * (name === 'carve' || name === 'shell' ? 1 : 1 - ease(-.2, .26, exit));
  const asp = canvas.width / canvas.height, tex = runeTexture(asp < .8 && s.few || s.text);
  // Fit the runes to the screen
  let h = s.h * 1.336, w = h * tex.asp;
  if (s.w && w > asp * s.w) { w = asp * s.w; h = w / tex.asp; }
  const gilt = s.m === 3 || s.m === 7, tall = asp < .8, y = tall && !gilt ? s.y + .07 : s.y;
  let cam = s.up ? (tall ? [.1, -.18] : [-s.x * asp / 1.6, -s.up]) : [0, 0], zoom = 1, melt = 0;
  if (s.pan) {
    zoom = tall ? .72 : 1;
    const run = ease(0, .74, go), edge = Math.max(0, w / 2 - asp / zoom * .36);
    cam = [-edge + run * edge * 2, tall ? -.139 : 0];
    melt = ease(.78, 1, go);
    const at = (cam[0] + edge) / (edge * 2 || 1);
    line.forEach((n, i) => n.classList.toggle('on', at >= spans[i][0] - .04));
  } else if (!still) { zoom = 1.03 + .05 * go; }
  if (lit > .25 && s.cut < 1) s.cut = still ? 1 : Math.min(1, s.cut + dt / Math.min(.42 * [...s.text].length, 3.4));
  // Where a point of the line of runes lies on the screen: on the coin the line follows the rim
  const rad = s.shape === 2 ? (tall ? .62 : 1.05) : 0;
  const spot = x => rad ? [Math.sin(x / (rad - .165)) * (rad - .165), .43 - rad + Math.cos(x / (rad - .165)) * (rad - .165)] : [x, y];
  const red = s.paint === 2 ? 1 : s.paint ? ease(-.15, .6, go) : 0;
  // The torch follows the pointer, or wanders over the runes on its own
  let gx, gy;
  if (t - mouse.at < 5 && !still) { gx = mouse.x; gy = mouse.y; }
  else if (still) { gx = -asp * .2; gy = y + .2; }
  else if (s.cut < 1) { const at = spot(-w / 2 + w * s.cut); gx = at[0] + .1; gy = at[1] + .17; }
  else { gx = Math.sin(t * .43) * asp * .34; gy = y + (tall ? .22 : s.m === 1 ? .16 : .08) + Math.sin(t * .71) * (tall ? .12 : .18); }
  const k = still ? 1 : 1 - Math.exp(-dt * 3.2);
  light.x += (gx - light.x) * k; light.y += (gy - light.y) * k;
  const flick = still ? 1 : 1 + .05 * Math.sin(t * 11) + .04 * Math.sin(t * 17.3 + 1) + .03 * Math.sin(t * 29);

  const flat = !gilt && surface(s.m, tex, asp, y, w, h), main = flat ? stone : gold, u = main.u;
  gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.useProgram(main.p);
  common(u, s.m, tex, asp, y, w, h); gl.uniform2f(u.uR, canvas.width, canvas.height);
  if (flat) {
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, flat.s); gl.uniform1i(u.uS, 2);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, flat.k); gl.uniform1i(u.uK, 3); gl.uniform1f(u.uLod, tex.lod);
  }
  if (!flat) { const sh = s.shape || 0; gl.uniform1i(u.uSh, sh); gl.uniform1f(u.uRad, sh === 1 ? (tall ? .5 : 1.05) : sh === 2 ? rad : Math.min(.75, asp * .47)); }
  gl.uniform2f(u.uCam, cam[0], cam[1]);
  gl.uniform3f(u.uL, light.x / zoom + cam[0], light.y / zoom + cam[1], (tall ? .16 : .24) + (flick - 1) * .12);
  gl.uniform1f(u.uZoom, zoom);
  gl.uniform1f(u.uLit, lit * flick); gl.uniform1f(u.uCut, s.cut); gl.uniform1f(u.uPaint, red); gl.uniform1f(u.uChalk, s.chalk || 0);
  gl.uniform1f(u.uMelt, melt); gl.uniform1f(u.uTime, still ? 0 : t % 600); gl.uniform1f(u.uDawn, s.dawn ? s.dawn * ease(.0, .75, go) : 0); gl.uniform1f(u.uGlow, s.glow || 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!still) {
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(dust.p); const d = dust.u;
    const carving = s.cut > 0 && s.cut < 1;
    gl.uniform1f(d.uTime, t % 600); gl.uniform1f(d.uAsp, asp); gl.uniform1f(d.uLit, lit); gl.uniform1f(d.uPx, scale * 1.5);
    gl.uniform1f(d.uAge, carving ? 1 : 0); const front = spot(-w / 2 + w * s.cut); gl.uniform2f(d.uFront, front[0] * zoom, front[1] * zoom); gl.uniform2f(d.uLp, light.x, light.y);
    gl.drawArrays(gl.POINTS, 0, carving ? 130 : 70);
  }
  return true;
};

// One picture at a time: while the graphics chip is still busy with the last one, start no
// new one. Otherwise unfinished pictures pile up on a slow phone and scrolling sticks.
let busy = null, sent = 0, gap = 0, count = -3, costs = [];
const pixel = new Uint8Array(4);
// Now and then, time three pictures from start to finish and keep the quickest. Frame rate
// alone would mislead: browsers also slow pages down to save power.
function measure(from) {
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  costs.push(performance.now() - from);
  if (costs.length < 3) return;
  const cost = Math.min(...costs); costs = [];
  if (cost < 12) { count = 1; return; }
  // First a coarser picture, then fewer of them
  if (scale > .5) { scale = Math.max(.5, scale * Math.max(.5, Math.sqrt(9 / cost))); count = -2; }
  else { gap = cost > 25 ? 66 : 33; count = 1; }
}
function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden || film.hold) { last = now; return; }
  if (busy) {
    if (gl.clientWaitSync(busy, 0, 0) === gl.TIMEOUT_EXPIRED && now - sent < 1000) return;
    gl.deleteSync(busy); busy = null;
  }
  if (now - last < gap) return;
  const dt = Math.min(.1, (now - last) / 1000), from = performance.now(); last = now;
  if (!film.draw(dt)) return;
  if (costs.length || count === 0 || count > 240) measure(from);
  else { count++; busy = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); sent = now; gl.flush(); }
}
film.ready = Promise.resolve().then(() => {
  film.draw(0);
  // Prepare the later scenes while nothing else happens
  const rest = els.map(e => scenes[e.dataset.scene].text), idle = window.requestIdleCallback || (f => setTimeout(f, 60));
  const next = () => { const x = rest.shift(); if (x) { runeTexture(x); idle(next); } };
  idle(next);
  requestAnimationFrame(n => { last = n; loop(n); });
});
canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.add('nogl'));
})();
