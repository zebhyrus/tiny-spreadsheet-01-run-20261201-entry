import f from'fs';
const P=process.env.MAKEFUN_INPUT_DIR||'/input';
const U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const G=Symbol();
const DV={e:'#DIV/0!'},VA={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const E=v=>v&&v.e;
const N=v=>typeof v=='number';
const S=v=>typeof v=='string';
const B=v=>typeof v=='boolean';
const J=(c,r)=>r*32+c,T=Date.UTC(1899,11,30);
let H={},V={};
const ns=s=>{s=s.trim();const p=s.at(-1)=='%';p&&(s=s.slice(0,-1));return/^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i.test(s)?p?+s/100:+s:VA;};
const tn=v=>N(v)?v:B(v)?+v:v==null?0:S(v)?ns(v):E(v)?v:VA;
const tt=v=>S(v)?v:v==null?'':B(v)?v?'TRUE':'FALSE':N(v)?''+ +v.toPrecision(15):E(v)?v:VA;
const tb=v=>B(v)?v:N(v)?v!==0:v==null?false:S(v)?(v=v.toLowerCase())=='true'?true:v=='false'?false:VA:E(v)?v:VA;
const cp=(a,b)=>{if(a==null)a=N(b)?0:S(b)?'':false;if(b==null)b=N(a)?0:S(a)?'':false;const x=N(a)?0:S(a)?1:2,y=N(b)?0:S(b)?1:2;if(x!=y)return x<y?-1:1;x===1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0;};
const lk=(v,s,t)=>{let i=-1,b=i;for(const c of s){i++;if(c==null||E(c)||typeof c!=typeof v)continue;const d=cp(c,v);if(!t){if(!d)return i;}else{if(t>0?d>0:d<0)break;b=i;}}return b;};
const tk=f=>{const t=[];for(const m of f.matchAll(/"([^"]|"")*"|[A-Za-z$]+\d*|\d+\.?\d*|<>|<=|>=|\S/g)){const s=m[0];if(s[0]==='"')t.push(['s',s.slice(1,-1).replaceAll('""','"')]);else if(/\d/.test(s[0]))t.push(['n',+s]);else if(/[A-Za-z$]/.test(s[0])){const u=s.toUpperCase(),r=/^\$?([A-Z])\$?(\d+)$/.exec(u);t.push(r?['r',r[1].charCodeAt(0)-64,+r[2]]:['w',u]);}else t.push(['o',s]);}return t;};
const L=['<><=>=>=','&','+-','*/','^'];
function ps(f){const T=tk(f);let p=0;
const is=o=>T[p]?.[0]==='o'&&T[p][1]===o;
const ex=d=>{if(d>4){let l=un();while(is('%')){p++;l=['%',l];}return l;}let l=ex(d+1);while(T[p]?.[0]==='o'&&L[d].includes(T[p][1])){const o=T[p++][1];l=[o,l,ex(d+1)];}return l;};
const un=()=>is('-')?(p++,['neg',un()]):is('+')?(p++,['pos',un()]):pr();
const pr=()=>{const t=T[p++];if(!t)return['x'];if(t[0]==='r'){if(is(':')){p++;const u=T[p++];return['g',Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])];}return['g',t[1],t[2],t[1],t[2]];}if(t[0]==='w'){if(is('(')){p++;const a=[];while(!is(')')){a.push(ex(0));if(is(','))p++;}p++;return['c',t[1],a];}return t[1]==='TRUE'?['b',true]:t[1]==='FALSE'?['b',false]:['x'];}if(t[0]==='o'){const v=ex(0);p++;return v;}return t;};
return ex(0);}
const ei=a=>{const v=tn(ev(a));return E(v)?v:Math.trunc(v);};
const gv=k=>{const c=H[k];if(c==null)return null;if(!Array.isArray(c))return c;let r=V[k];if(r==null){r=ev(c);if(r==G)r=VA;V[k]=r;}return r;};
const co=a=>{if(a[0]!='g')return null;const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(gv(J(c,r)));return o;};
function ar(op,a){const l=tn(ev(a[1]));if(E(l))return l;const r=tn(ev(a[2]));if(E(r))return r;if(op=='/'&&r==0)return DV;if(op=='^'&&l==0&&r<=0)return r?DV:NU;const x=op=='/'?l/r:op=='^'?l**r:op=='+'?l+r:op=='-'?l-r:l*r;return isFinite(x)?x:NU;}
const it=(a,f)=>{for(const x of a){const c=co(x);for(const v of c||[ev(x)]){const r=f(v,c);if(r)return r;}}};
function ag(k,a){if(!a.length)return VA;let s=0,n=s,mn=1/0,mx=-1/0;const e=it(a,(v,g)=>{if(E(v))return v;const x=g?v:tn(v);if(E(x))return x;if(N(x)){s+=x;n++;if(x<mn)mn=x;if(x>mx)mx=x;}});if(e)return e;if(!isFinite(s))return NU;return k==0?s:k==1?n?s/n:DV:k==2?n?mn:0:n?mx:0;}
function cn(a){if(!a.length)return VA;let n=0;it(a,(v,g)=>{if(E(v))return;if(N(v))n++;else if(!g&&(B(v)||S(v)&&!E(tn(v))))n++;});return n;}
function cc(a){if(!a.length)return VA;let o='';const e=it(a,v=>{if(E(v))return v;const s=tt(v);if(E(s))return s;o+=s;});return e||o;}
function lr(d,a){if(a.length>2||!a.length)return VA;const t=ev(a[0]);if(E(t))return t;const s=tt(t);if(E(s))return s;const n=a[1]?ei(a[1]):1;if(E(n))return n;if(n<0)return VA;return d<0?s.slice(0,n):n?s.slice(-n):'';}
function dt(a){if(a.length-3)return VA;const q=a.map(ei);for(const m of q)if(E(m))return m;if(q[0]<1900||q[0]>9999)return NU;const s=Math.round((Date.UTC(q[0],q[1]-1,q[2])-T)/864e5);return s<61||s>2958465?NU:s;}
function yd(k,a){if(a.length-1)return VA;const n=tn(ev(a[0]));if(E(n))return n;const s=Math.floor(n);if(s<61||s>2958465)return NU;const d=new Date(T+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
function vl(a){if(!a[2]||a[4])return VA;const v=ev(a[0]);if(E(v))return v;if(v==G)return VA;if(v==null)return NA;const t=a[1];if(t[0]!='g')return VA;const col=ei(a[2]);if(E(col))return col;const ap=a[3]?tb(ev(a[3])):true;if(E(ap))return ap;const w=t[3]-t[1]+1;if(col<1)return VA;if(col>w)return RF;const i=lk(v,co(['g',t[1],t[2],t[1],t[4]]),ap?1:0);return i<0?NA:gv(J(t[1]+col-1,t[2]+i));}
function ix(a){if(!a[1]||a[3])return VA;const t=a[0];if(t[0]!='g')return VA;const h=t[4]-t[2]+1,w=t[3]-t[1]+1,m=ei(a[1]);if(E(m))return m;let r=m,c=1;if(a[2]){const n=ei(a[2]);if(E(n))return n;c=n;}else if(h==1&&w>1){r=1;c=m;}if(r<1)return VA;if(r>h)return RF;if(c<1)return VA;if(c>w)return RF;return gv(J(t[1]+c-1,t[2]+r-1));}
function mt(a){if(!a[1]||a[3])return VA;const v=ev(a[0]);if(E(v))return v;if(v==G)return VA;if(v==null)return NA;const t=a[1];if(t[0]!='g')return VA;let ty=1;if(a[2]){const m=ei(a[2]);if(E(m))return m;ty=Math.sign(m);}const h=t[4]-t[2]+1,w=t[3]-t[1]+1;if(h>1&&w>1)return NA;const i=lk(v,co(t),ty);return i<0?NA:i+1;}
const FN={SUM:a=>ag(0,a),AVERAGE:a=>ag(1,a),MIN:a=>ag(2,a),MAX:a=>ag(3,a),COUNT:cn,CONCAT:cc,LEFT:a=>lr(-1,a),RIGHT:a=>lr(1,a),
LEN:a=>{if(a.length-1)return VA;const v=tt(ev(a[0]));return E(v)?v:v.length;},DATE:dt,YEAR:a=>yd(0,a),MONTH:a=>yd(1,a),DAY:a=>yd(2,a),
VLOOKUP:vl,INDEX:ix,MATCH:mt,IF:a=>{if(!a[1]||a[3])return VA;const c=ev(a[0]);if(E(c))return c;const b=tb(c);return E(b)?b:b?ev(a[1]):a[2]?ev(a[2]):false;}};
const b2=(a,f)=>{const l=ev(a[1]);if(E(l))return l;const r=ev(a[2]);if(E(r))return r;return f(l,r);};
function ev(a){const t=a[0];switch(t){
case'n':case's':case'b':return a[1];case'x':return NM;case'g':return a[1]==a[3]&&a[2]==a[4]?gv(J(a[1],a[2])):G;
case'neg':case'%':{const n=tn(ev(a[1]));return E(n)?n:t=='neg'?-n:n/100;}case'pos':{const x=ev(a[1]);return E(x)?x:x==G?VA:x;}
case'+':case'-':case'*':case'/':case'^':return ar(t,a);case'&':return b2(a,(l,r)=>{const x=tt(l);if(E(x))return x;const y=tt(r);return E(y)?y:x+y;});
case'=':case'<>':case'<':case'>':case'<=':case'>=':return b2(a,(l,r)=>{if(l==G||r==G)return VA;const d=cp(l,r);return t=='='?d==0:t=='<>'?d!=0:t=='<'?d<0:t=='>'?d>0:t=='<='?d<=0:d>=0;});
case'c':{const v=(FN[a[1]]||(()=>NM))(a[2]);return v==G?VA:v;}default:return NM;}}
const wk=(a,o)=>{if(!Array.isArray(a))return;const t=a[0];if(t=='g'){for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++){const k=J(c,r);Array.isArray(H[k])&&o.add(k);}return;}if(t=='c')for(const x of a[2])wk(x,o);else for(let i=1;i<a.length;i++)wk(a[i],o);};
const fm=v=>v==null?'0':N(v)?v:S(v)?JSON.stringify(v):B(v)?v?'TRUE':'FALSE':v.e;
for(const id of f.readdirSync(P)){const F=[];H={};V={};
for(const line of f.readFileSync(P+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;
const[ref,ct]=line.split('\t');const c=ref.charCodeAt(0)-64,r=+ref.slice(1),k=J(c,r);
if(ct[0]=='='){const a=ps(ct.slice(1));H[k]=a;F.push([k,ref]);}else H[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;}
const nx=k=>{const s=new Set();wk(H[k],s);return s;};
for(const[k]of F){const sn=new Set(),st=[...nx(k)];while(st.length){const x=st.pop();if(x==k){V[k]=CI;break;}sn.has(x)||(sn.add(x),st.push(...nx(x)));}}
f.mkdirSync(U+'/'+id,{recursive:true});f.writeFileSync(U+'/'+id+'/values.txt',F.length?F.map(([k,ref])=>ref+'\t'+fm(gv(k))).join('\n')+'\n':'');}
