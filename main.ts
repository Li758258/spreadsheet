import fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const X=/^\s*([+-]?\d+(?:\.\d*)?)\s*(%?)\s*$/,G=Date.UTC(1899,11,30);
const E=c=>({e:c}),z=v=>v?.e;
const j=x=>isFinite(x)?x:E('#NUM!'),a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
let t=[...s.matchAll(K)],i=0;
const o=v=>t[i]?.[5]==v;
const b=(n,w)=>()=>{let x=n();while(t[i]&&w.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x;};
const q=()=>{const T=t[i++];if(T[1])return['l',+T[1]];if(T[2])return['l',T[2].slice(1,-1)];if(T[3]){const[p,r]=T[3].replaceAll('$','').split(':'),A=a(p),B=r?a(r):A;return r?['g',A[0],A[1],B[0],B[1]]:['r',A[0],A[1],A[0],A[1]];}if(T[4]){if(o('(')){let A=[];for(i++;t[i]&&!o(')');o(',')&&i++)A.push(c());i++;return['f',T[4],A];}return T[4]=='TRUE'?['l',true]:['l',false];}const x=c();i++;return x;};
const u=()=>o('-')?['n',t[i++][5],u()]:q();
const p=()=>{let x=u();for(;o('%');i++)x=['p',x];return x;};
const c=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c();
}
function N(v){if(typeof v=='number')return v;if(v==null)return 0;if(z(v))return v;if(typeof v=='boolean')return v?1:0;const m=X.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!');}
const T=v=>typeof v=='string'?v:v==null?'':z(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
function B(v){if(typeof v=='boolean')return v;if(z(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;return{TRUE:true,FALSE:false}[v]??E('#VALUE!');}
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(x,y)=>{if(x==null&&y==null)return 0;if(x==null)x=[0,'',false][k(y)];else if(y==null)y=[0,'',false][k(x)];const r=k(x),s=k(y);if(r!=s)return r<s?-1:1;if(r==1)return(x=x.toLowerCase())<(y=y.toLowerCase())?-1:x>y?1:0;return x<y?-1:x>y?1:0;};
function W(t){
const M=new Map(),n=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,d]=a(r),x={c,r:d,ref:r};if(s[0]=='='){x.A=P(s.slice(1));n.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s&&s!=''?+s:s;M.set(d*32+c,x);}
const H=[...M.values()].filter(x=>x.A);
const w=(nd,d)=>{const kk=nd[0];if(kk=='r'){const g=M.get(nd[2]*32+nd[1]);if(g&&g.A)d.add(g);}else if(kk=='g'){for(const g of H)if(g.c>=nd[1]&&g.c<=nd[3]&&g.r>=nd[2]&&g.r<=nd[4])d.add(g);}else if(kk=='b'){w(nd[2],d);w(nd[3],d);}else if(kk=='n')w(nd[2],d);else if(kk=='p')w(nd[1],d);else if(kk=='f')for(const z2 of nd[2])w(z2,d);};
for(const x of H){x.D=new Set();w(x.A,x.D);}
const Y=new Set();
for(const x of H){const s=new Set(),q=[...x.D];while(q.length){const v=q.pop();if(v==x){Y.add(x);break;}if(!s.has(v)){s.add(v);q.push(...v.D);}}}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.A)return x.v;if(Y.has(x))return E('#CIRC!');if(x.v===undefined){x.v=J(x.A);if(x.v===null)x.v=0;}return x.v;};
const R=nd=>nd.length==5?nd.slice(1):null;
const L=q2=>{const o=[];for(let r=q2[1];r<=q2[3];r++)for(let c=q2[0];c<=q2[2];c++)o.push(g(c,r));return o;};
const ag=(A2,f)=>{const o=[];for(const nd of A2){const q2=R(nd);if(q2){for(const v of L(q2)){if(z(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(J(nd));if(z(v))return v;o.push(v);}}return f(o);};
const A3=(v,l,tt)=>{let f2=-1;for(let kk=0;kk<l.length;kk++){const x=l[kk];if(x==null||v==null||z(x)||z(v)||k(x)!=k(v))continue;const o=Q(x,v);if(tt==0){if(o==0)return kk;}else if(o<=0)f2=kk;}return f2;};
const t2=v=>z(v)?v:v|0;
const s2=(A2,l)=>{const t=T(J(A2[0]));if(z(t))return t;const nn=A2.length==2?t2(N(J(A2[1]))):1;if(z(nn))return nn;return l?t.slice(0,nn):nn==0?'':t.slice(-nn);};
const p2=(A2,kk)=>{let nn=N(J(A2[0]));if(z(nn))return nn;nn=nn|0;const d=new Date(G+nn*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][kk];};
const F={
SUM:A2=>ag(A2,x=>j(x.reduce((s,y)=>s+y,0))),
AVERAGE:A2=>ag(A2,x=>x.length?j(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')),
MIN:A2=>ag(A2,x=>x.length?Math.min(...x):0),
MAX:A2=>ag(A2,x=>x.length?Math.max(...x):0),
COUNT:A2=>{let nn=0;for(const x of A2){const q2=R(x);if(q2){for(const v of L(q2))if(typeof v=='number')nn++;continue;}const v=J(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&X.test(v)))nn++;}return nn;},
IF:A2=>{const c=B(J(A2[0]));return z(c)?c:c?J(A2[1]):J(A2[2]);},
VLOOKUP:A2=>{const v=J(A2[0]);if(z(v))return v;if(v==null)return E('#N/A');const q2=R(A2[1]);if(!q2)return E('#VALUE!');const col=t2(N(J(A2[2])));if(z(col))return col;const ap=A2.length==4?B(J(A2[3])):true;if(z(ap))return ap;if(col>q2[2]-q2[0]+1)return E('#REF!');const kk=A3(v,L([q2[0],q2[1],q2[0],q2[3]]),ap?1:0);return kk<0?E('#N/A'):g(q2[0]+col-1,q2[1]+kk);},
INDEX:A2=>{const q2=R(A2[0]);if(!q2)return E('#VALUE!');let row=t2(N(J(A2[1])));if(z(row))return row;let col=1;if(A2.length==3){col=t2(N(J(A2[2])));if(z(col))return col;}if(row<1)return E('#VALUE!');if(row>q2[3]-q2[1]+1||col>q2[2]-q2[0]+1)return E('#REF!');return g(q2[0]+col-1,q2[1]+row-1);},
MATCH:A2=>{const v=J(A2[0]);if(z(v))return v;if(v==null)return E('#N/A');const q2=R(A2[1]);if(!q2)return E('#VALUE!');let tt=1;if(A2.length==3){tt=t2(N(J(A2[2])));if(z(tt))return tt;tt=Math.sign(tt);}const kk=A3(v,L(q2),tt);return kk<0?E('#N/A'):kk+1;},
CONCAT:A2=>{let s='';for(const x of A2){const q2=R(x);for(const v of q2?L(q2):[J(x)]){const t=T(v);if(z(t))return t;s+=t;}}return s;},
LEFT:A2=>s2(A2,1),
RIGHT:A2=>s2(A2,0),
LEN:A2=>{const t=T(J(A2[0]));return z(t)?t:t.length;},
DATE:A2=>{const p=[];for(const x of A2){const v=t2(N(J(x)));if(z(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900)return E('#NUM!');const mo=y*12+m-1,yy=mo/12|0,s=(Date.UTC(yy,mo-yy*12,1)-G)/864e5+d-1;return s;},
YEAR:A2=>p2(A2,0),
MONTH:A2=>p2(A2,1),
DAY:A2=>p2(A2,2),
};
function J(nd){if(!nd)return E('#VALUE!');
const kk=nd[0];
if(kk=='l')return nd[1];
if(kk=='r')return g(nd[1],nd[2]);
if(kk=='g')return E('#VALUE!');
if(kk=='n'){const x=N(J(nd[2]));return z(x)?x:x==0?0:-x;}
if(kk=='p'){const x=N(J(nd[1]));return z(x)?x:x/100;}
if(kk=='f'){const f2=F[nd[1]];return f2==undefined?E('#NAME?'):f2(nd[2]);}
const x=J(nd[2]),y=J(nd[3]),op=nd[1];
if(op=='&'){const s=T(x);if(z(s))return s;const t=T(y);return z(t)?t:s+t;}
if(['=','<>','<','>','<=','>='].includes(op)){if(z(x))return x;if(z(y))return y;const o=Q(x,y);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const v=N(x);if(z(v))return v;const w=N(y);if(z(w))return w;if(op=='+')return j(v+w);if(op=='-')return j(v-w);if(op=='*')return j(v*w);if(op=='/')return w==0?E('#DIV/0!'):j(v/w);if(v==0&&w==0)return E('#NUM!');if(v==0&&w<0)return E('#DIV/0!');const p=Math.pow(v,w);return isNaN(p)?E('#NUM!'):j(p);
}
const y2=v=>z(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return n.map(x=>x.ref+'\t'+y2(g(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
