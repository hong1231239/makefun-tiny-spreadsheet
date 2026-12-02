import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=c=>({e:c}),K=v=>v&&v.e,F=Math.floor;
const D=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const P=D(1899,12,30),R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){let t=[],m;R.lastIndex=0;while(R.lastIndex<s.length){if(!s.slice(R.lastIndex).trim())break;m=R.exec(s);if(!m)throw 0;t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return t}
function p(s){let t=T(s),i=0;const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v,b=(n,a)=>()=>{let x=n();while(t[i]&&t[i][0]==4&&a.includes(t[i][1])){let q=t[i++][1];x=['b',q,x,n()]}return x},g=()=>{let x=t[i++];if(!x)throw 0;if(x[0]<2)return['l',x[1]];if(x[0]==2){let a=x[1].split(':'),c=a[0].charCodeAt()-64,r=+a[0].slice(1);if(a.length==1)return['r',c,r];let d=a[1].charCodeAt()-64,e=+a[1].slice(1);return['g',c<d?c:d,r<e?r:e,c>d?c:d,r>e?r:e]}if(x[0]==3){if(o('(')){i++;let A=[];if(!o(')')){A.push(m());while(o(',')){i++;A.push(m())}}i++;return['f',x[1],A]}return x[1]=='TRUE'?['l',true]:x[1]=='FALSE'?['l',false]:['n',x[1]]}if(x[1]=='('){let e=m();i++;return e}throw 0},u=()=>(o('-')||o('+'))?['u',t[i++][1],u()]:g(),y=()=>{let a=u();while(o('%')){i++;a=['u','%',a]}return a},w=b(y,['^']),v=b(w,['*','/']),h=b(v,['+','-']),j=b(h,['&']),m=b(j,['=','<>','<','>','<=','>=']);let r=m();if(i<t.length)throw 0;return r}
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?v?1:0:(q=>q?q[2]?+q[1]/100:+q[1]:E('#VALUE!'))(N.exec(v));
const s=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:(q=>q=='TRUE'?true:q=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}let c=k(a),d=k(b);if(c!=d)return c<d?-1:1;if(c==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const f=x=>isFinite(x)?x:E('#NUM!');
function W(t){let M=new Map(),o=[];for(let l of t.split('\n')){if(!l)continue;let a=l.indexOf('\t'),q=l.slice(0,a),d=l.slice(a+1),c=q.charCodeAt()-64,r=+q.slice(1),x={c,r};if(d[0]=='='){try{x.a=p(d.slice(1))}catch{x.a=null}x.f=1;o.push(q)}else x.v=d[0]=="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(d)?+d:d;M.set(r*32+c,x)}
let S=[...M.values()].filter(x=>x.f),G=new Map();
const A=(n,o)=>{if(!n)return;if(n[0]=='r'){let g=M.get(n[2]*32+n[1]);if(g&&g.f)o.add(g)}else if(n[0]=='g'){for(let g of S)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else if(n[0]=='b'){A(n[2],o);A(n[3],o)}else if(n[0]=='u')A(n[2],o);else if(n[0]=='f')for(let a of n[2])A(a,o)};
for(let x of S){let o=new Set();A(x.a,o);G.set(x,[...o])}
let Y=new Set();for(let x of S){let q=[x],v=new Set;while(q.length){let y=q.pop();for(let w of G.get(y)){if(w===x)Y.add(x);if(!v.has(w)){v.add(w);q.push(w)}}}}
const V=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Y.has(x))return E('#CIRC!');if(x.v===undefined)x.v=x.a===null?E('#VALUE!'):((v)=>v===null?0:v)(e(x.a));return x.v};
const H=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const U=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const $=a=>{let o=[];for(let x of a){let q=H(x);if(q){for(let v of U(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}}else{let v=n(e(x));if(K(v))return v;o.push(v)}}return o};
const w=v=>K(v)?v:Math.trunc(v),c=(a,l,h)=>a.length>=l&&a.length<=h;
const j=(v,l,t)=>{let q=-1,w=k(v);for(let y=0;y<l.length;y++){let x=l[y];if(x===null||K(x)||k(x)!=w)continue;let o=z(x,v);if(t==0){if(o==0)return y}else if(t>0?o<=0:o>=0)q=y;else break}return q};
const d=(a,l)=>{if(!c(a,1,2))return E('#VALUE!');let t=s(e(a[0]));if(K(t))return t;let x=a.length>1?w(n(e(a[1]))):1;if(K(x))return x;if(x<0)return E('#VALUE!');return l?t.slice(0,x):x==0?'':t.slice(-x)};
const Z=(a,q)=>{if(!c(a,1,1))return E('#VALUE!');let x=n(e(a[0]));if(K(x))return x;x=F(x);if(x<61||x>2958465)return E('#NUM!');let d=new Date((x+P)*864e5).toISOString().slice(0,10).split('-');return[+d[0],+d[1],+d[2]][q]};
const X=(a,h)=>{let x=$(a);if(K(x))return x;let q=x.length?x[0]:0;for(let y of x)if(h?y>q:y<q)q=y;return q};
const Y2=(a,d)=>{let x=$(a);if(K(x))return x;let q=0;for(let y of x)q+=y;return d?x.length?f(q/x.length):E('#DIV/0!'):f(q)};
const G2={
SUM:a=>Y2(a,0),
AVERAGE:a=>Y2(a,1),
MIN:a=>X(a,0),
MAX:a=>X(a,1),
COUNT:a=>{let q=0;for(let x of a){let y=H(x);if(y){for(let v of U(y))if(typeof v=='number')q++}else{let v=e(x);if(typeof v=='number')q++;else if(typeof v=='boolean'||(typeof v=='string'&&!K(n(v))))q++}}return q},
IF:a=>{if(!c(a,2,3))return E('#VALUE!');let x=B(e(a[0]));if(K(x))return x;return x?e(a[1]):a.length>2?e(a[2]):false},
VLOOKUP:a=>{if(!c(a,3,4))return E('#VALUE!');let v=e(a[0]);if(K(v))return v;if(v===null)return E('#N/A');let q=H(a[1]);if(!q)return E('#VALUE!');let x=w(n(e(a[2])));if(K(x))return x;let y=a.length>3?B(e(a[3])):true;if(K(y))return y;if(x<1)return E('#VALUE!');if(x>q[2]-q[0]+1)return E('#REF!');let t=j(v,U([q[0],q[1],q[0],q[3]]),y?1:0);return t<0?E('#N/A'):V(q[0]+x-1,q[1]+t)},
INDEX:a=>{if(!c(a,2,3))return E('#VALUE!');let q=H(a[0]);if(!q)return E('#VALUE!');let r=w(n(e(a[1])));if(K(r))return r;let y=1;if(a.length>2){y=w(n(e(a[2])));if(K(y))return y}else if(q[1]==q[3]&&q[2]>q[0]){y=r;r=1}if(r<1||y<1)return E('#VALUE!');if(r>q[3]-q[1]+1||y>q[2]-q[0]+1)return E('#REF!');return V(q[0]+y-1,q[1]+r-1)},
MATCH:a=>{if(!c(a,2,3))return E('#VALUE!');let v=e(a[0]);if(K(v))return v;if(v===null)return E('#N/A');let q=H(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length>2){t=w(n(e(a[2])));if(K(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');let x=j(v,U(q),t);return x<0?E('#N/A'):x+1},
CONCAT:a=>{let q='';for(let x of a){let y=H(x);for(let v of y?U(y):[e(x)]){let t=s(v);if(K(t))return t;q+=t}}return q},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{if(!c(a,1,1))return E('#VALUE!');let t=s(e(a[0]));return K(t)?t:t.length},
DATE:a=>{if(!c(a,3,3))return E('#VALUE!');let y=[];for(let x of a){let q=w(n(e(x)));if(K(q))return q;y.push(q)}if(y[0]<1900||y[0]>9999)return E('#NUM!');let mo=y[0]*12+y[1]-1,yy=F(mo/12),o=D(yy,mo-yy*12+1,1)+y[2]-1-P;return o<61||o>2958465?E('#NUM!'):o},
YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)};
function g(o,a,b){if(o=='&'){let x=s(a);if(K(x))return x;let y=s(b);return K(y)?y:x+y}if(o=='<'||o=='>'||o=='<>'||o.includes('=')){if(K(a))return a;if(K(b))return b;let x=z(a,b);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}let x=n(a);if(K(x))return x;let y=n(b);if(K(y))return y;if(o=='+')return f(x+y);if(o=='-')return f(x-y);if(o=='*')return f(x*y);if(o=='/')return y==0?E('#DIV/0!'):f(x/y);if(x==0)return y==0?E('#NUM!'):y<0?E('#DIV/0!'):0;let q=x**y;return q!=q?E('#NUM!'):f(q)}
function e(a){switch(a[0]){case'l':return a[1];case'r':return V(a[1],a[2]);case'g':case'n':return E(a[0]=='g'?'#VALUE!':'#NAME?');case'u':{let v=e(a[2]);if(a[1]=='+')return v;let x=n(v);if(K(x))return x;return a[1]=='%'?x/100:-x}case'f':{let x=G2[a[1]];return x?x(a[2]):E('#NAME?')}case'b':return g(a[1],e(a[2]),e(a[3]))}}
return o.map(q=>{let v=V(q.charCodeAt()-64,+q.slice(1));return q+'\t'+(K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0))+'\n'}).join('')}
for(let id of readdirSync(I).sort()){let o=O+'/'+id;mkdirSync(o,{recursive:true});try{writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch{}}
