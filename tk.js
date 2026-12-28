import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp,where,Timestamp,writeBatch,getDocs} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged,signInAnonymously,linkWithPopup} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const app=initializeApp({apiKey:"AIzaSyBGlEbPivEXWpzQQ2709AVGG25UK2YuYB4",authDomain:"new-takoyaki-web.firebaseapp.com",projectId:"new-takoyaki-web",storageBucket:"new-takoyaki-web.firebasestorage.app",messagingSenderId:"277662215797",appId:"1:277662215797:web:5362886cfbbc115759923c",measurementId:"G-3Y8XZ915P5"});
export const db=getFirestore(app),auth=getAuth(app);
export {collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp,where,Timestamp,writeBatch,getDocs,signInWithPopup,linkWithPopup,GoogleAuthProvider,signOut};
export function topScores(colRef,o,cb){o=o||{};const n=o.n||20,asc=!!o.asc;
  const q=o.weekly?query(colRef,where("createdAt",">=",Timestamp.fromMillis(Date.now()-7*864e5)),orderBy("createdAt","desc"),limit(300)):query(colRef,orderBy("score",asc?"asc":"desc"),limit(Math.max(60,n*3)));
  return onSnapshot(q,s=>{const L=s.docs.map(d=>({d,x:d.data()}));if(o.weekly)L.sort((a,b)=>asc?a.x.score-b.x.score:b.x.score-a.x.score);const seen=new Set(),L2=L.filter(({x})=>{const q=x.uid||"n:"+x.name;if(seen.has(q))return false;seen.add(q);return true});cb(L2.slice(0,n))},()=>cb(null))}
export const when=t=>{try{return t.toDate().toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
export const delBtn=ref=>{const b=document.createElement("button");b.className="del";b.type="button";b.textContent="🗑 削除";b.onclick=()=>{if(confirm("削除しますか？"))deleteDoc(ref).catch(e=>alert("削除できませんでした："+e.code))};return b};

const RAW={
UR:"kGJw6jQiuB4",
SSR:"ouoRGaJU5Vo BJhXiNqCxHw.",
SR:"dVB0SlPC6kY FJv2_JnfmRg 7cmFilrk3Z0. wzh6H6ZseFg. lHU2wR0uyn8.",
RR:"_0eOHa_ZZpw 7VMlNZaIalo kMaKzxq5gq0 LrooWuPm4zs QdMrWBp9TBI. L4tw6hEuGGA. -jDBdKkKJsM. 5KY9fGC9kXk. 3DX-U3A1WPI. 3J72BRljbH4. L2zxGR0buAw. LsX_SXdmFww. 7cdYXgb8oQQ. F8b6xBVHLYA. nm7t1jksftk.",
R:"WDB82p4SfoQ nk7dB3UAqTY g2OildPqAoA C4PNrp7fuD4. ITfB3QWOQdA. CRPVOx7zd3g. hiUP2f7xtAU. aOwRgpprMlw. S7WcfvwsUyg. sgFuN0gWm_U. hZzAMh2Q88k. Dd5yh5jrrUc. CBMziea7ggk. WFitcIIaKdg. KfrrD_Ox6oU. 26iUE9CxjCg. udqeqLOJY7U. 7PxZ7tBeeJI. CxmmnOAkbPA. d-w9nI4iapc. evdMxDwGoc8. WxEkXsqX0y0.",
N:"8_19ASlvzCQ HZg3q3qx888 OC2Rbrw1IvA QTVaZeEAc6k pZ-649n7h7g. XGV-qDMJoS4. ADlF_KwKbZE. l3u6VqdTLlQ. Y4lD49oqxLY. Vo5nYdKA_I4. nQUKfMlzrCM. dpVsXES2vc4. vzR1-vWvajc. nA_cTK5IKRo. w1FfADM3HFE. Kx47lIfv1Z0. koohWtWTkLQ. PR5rOOAKPvc. 307BGOpzVIA. 4SZE3jrcjzI. 8-dVzg2ymaY. kvuFpeMKYEs. jNBNdwBOEzM."
};
const st=document.createElement("style");
st.textContent=`.del{display:none;font:inherit;font-size:13px;color:#fff;background:#a8203f;border:2px solid #fff;padding:0 8px;margin-left:8px;cursor:pointer}body.is-admin .del{display:inline-block}
.tkb{position:fixed;left:8px;bottom:8px;z-index:90;width:30px;height:30px;border:0;border-radius:50%;background:#000;color:#fff;opacity:.18;cursor:pointer;font-size:16px}.tkb:hover{opacity:.8}
.tkp{position:fixed;inset:0;z-index:95;background:rgba(3,7,18,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:grid;place-items:center;padding:14px;font-family:system-ui,-apple-system,"Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif}.tkp[hidden]{display:none}.tkp *{box-sizing:border-box}
.ac{display:grid;grid-template-columns:232px 1fr;width:min(1040px,100%);height:min(760px,92vh);background:#0b1120;color:#e5e7eb;border:1px solid #1f2937;border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.as{background:linear-gradient(#0f172a,#0b1120);border-right:1px solid #1f2937;padding:18px 14px;display:flex;flex-direction:column;gap:4px;overflow:auto}
.as .brand{display:flex;gap:10px;align-items:center}.as .logo{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,#38bdf8,#6366f1);display:grid;place-items:center;color:#fff;font-weight:700;flex:none}
.as .t0{font-weight:700;font-size:15px;color:#fff;line-height:1.25}.as .t0 small{display:block;font-weight:400;font-size:11px;color:#94a3b8}
.as .m0{font-size:12px;color:#94a3b8;background:#111827;border:1px solid #1f2937;border-radius:999px;padding:6px 12px;margin:12px 0 14px;word-break:break-all}
.as button{display:flex;gap:10px;align-items:center;font:inherit;font-size:14px;text-align:left;color:#cbd5e1;background:none;border:0;border-radius:10px;padding:10px 12px;cursor:pointer}
.as button svg{width:18px;height:18px;flex:none;opacity:.9}.as button:hover{background:#111b30;color:#fff}
.as button.on{background:linear-gradient(135deg,rgba(56,189,248,.18),rgba(99,102,241,.24));color:#fff;box-shadow:inset 3px 0 0 #38bdf8}
.as .sp{flex:1}.as .x{color:#94a3b8;border:1px solid #1f2937;justify-content:center}.as .x:hover{border-color:#475569;color:#fff}
.ap{padding:26px 30px 30px;overflow:auto;background:radial-gradient(900px 300px at 100% -10%,rgba(99,102,241,.13),transparent)}
.ph{margin-bottom:18px}.ph h3{margin:0 0 6px;font-size:22px;color:#fff}.ph .d{margin:0;color:#94a3b8;font-size:13px;line-height:1.7}
.card{background:#0f172a;border:1px solid #1f2937;border-radius:14px;padding:18px 18px 20px;margin-bottom:16px}.card h4{margin:0 0 12px;font-size:12px;color:#94a3b8;font-weight:600;letter-spacing:.06em}
.card p.d{color:#94a3b8;font-size:12px;margin:8px 0 0}
.ap .g{display:grid;grid-template-columns:1fr 1fr;gap:14px}.ap .f{display:block;font-size:12px;color:#94a3b8;font-weight:600}.ap .f span{display:block;margin-bottom:6px}
.ap input,.ap select{width:100%;height:42px;font:inherit;font-size:14px;color:#f1f5f9;background:#0b1120;border:1px solid #273449;border-radius:10px;padding:0 12px;transition:border-color .15s,box-shadow .15s}
.ap input:focus,.ap select:focus{outline:0;border-color:#38bdf8;box-shadow:0 0 0 3px rgba(56,189,248,.18)}.ap input[type=file]{padding:8px 10px;height:auto}
.ap input[type=checkbox]{-webkit-appearance:none;appearance:none;width:42px!important;height:24px;border-radius:99px;background:#273449;position:relative;cursor:pointer;padding:0;border:0;flex:none;transition:background .15s;margin:0 8px 0 0;vertical-align:middle}
.ap input[type=checkbox]::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}.ap input[type=checkbox]:checked{background:#22c55e}.ap input[type=checkbox]:checked::after{transform:translateX(18px)}
.ap .b{height:42px;font:inherit;font-size:14px;font-weight:600;color:#fff;background:linear-gradient(135deg,#38bdf8,#6366f1);border:0;border-radius:10px;padding:0 22px;cursor:pointer;margin:16px 10px 0 0}.ap .b:hover{filter:brightness(1.1)}.ap .s{background:#1e293b;font-weight:500}
.ap .it{display:flex;gap:12px;align-items:center;padding:10px 12px;border:1px solid #1f2937;border-radius:12px;margin-bottom:8px;background:#0b1120;font-size:13px}.ap .it:hover{border-color:#334155}
.ap .it img{width:84px;height:47px;object-fit:cover;border-radius:6px;flex:none}.ap .it .tx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ap .it button{font:inherit;font-size:12px;color:#e2e8f0;background:#1e293b;border:1px solid #334155;border-radius:8px;padding:7px 12px;cursor:pointer;flex:none;height:auto;margin:0}.ap .it button:hover{background:#334155}
.ap .it .rm{background:transparent;color:#fca5a5;border-color:#7f1d1d}.ap .it .rm:hover{background:#7f1d1d;color:#fff}
.ap .bar{height:10px;background:#1e293b;border-radius:99px;overflow:hidden;margin:14px 0 4px}.ap .bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#38bdf8)}
.ap a{color:#38bdf8}.ap .em{color:#64748b;font-size:13px;text-align:center;padding:14px}
.tkt{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#0f172a;color:#fff;border:1px solid #38bdf8;border-radius:12px;padding:11px 20px;font-size:14px;z-index:99;opacity:0;pointer-events:none;transition:opacity .2s;box-shadow:0 10px 30px rgba(0,0,0,.5)}.tkt.on{opacity:1}
@media(max-width:760px){.ac{grid-template-columns:1fr;grid-template-rows:auto 1fr;height:94vh}.as{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid #1f2937;padding:10px;gap:6px}.as .brand,.as .m0,.as .sp{display:none}.as button{flex:none;padding:8px 12px;white-space:nowrap}.ap{padding:16px}.ap .g{grid-template-columns:1fr}.ap .it{flex-wrap:wrap}}`;
document.head.appendChild(st);

let user=null,adm=false;
async function check(u){user=u;adm=false;if(u){try{await getDoc(doc(db,"admin","check"));adm=true}catch(e){}}
  document.body.classList.toggle("is-admin",adm);dispatchEvent(new Event("tk-admin"));return adm}
let _res;export const ready=new Promise(r=>{_res=r});
onAuthStateChanged(auth,async u=>{
  if(!u){try{await signInAnonymously(auth)}catch(e){console.warn("anonymous sign-in failed",e.code);_res(null)}return}
  await check(u);_res(u);dispatchEvent(new Event("tk-user"))});
export const curUser=()=>user;

const btn=document.createElement("button");btn.className="tkb";btn.type="button";btn.textContent="⚙";btn.title="管理者";btn.setAttribute("aria-label","管理者");document.body.appendChild(btn);
const P=document.createElement("div");P.className="tkp";P.hidden=true;document.body.appendChild(P);
const T=document.createElement("div");T.className="tkt";document.body.appendChild(T);
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let tm=0;const toast=t=>{T.textContent=t;T.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>T.classList.remove("on"),2600)};
const run=async(fn,ok)=>{try{await fn();toast(ok||"保存しました")}catch(e){toast("失敗："+(e.code||e.message))}};
const field=(label,id,o={})=>{const w=h("label","f");w.appendChild(h("span",null,label));
  const i=h(o.sel?"select":"input");i.id=id;if(o.type)i.type=o.type;if(o.ph)i.placeholder=o.ph;
  if(o.sel)o.sel.forEach(v=>{const p=Array.isArray(v)?v:[v,v],op=h("option",null,p[1]);op.value=p[0];i.appendChild(op)});w.appendChild(i);return w};
const grid=(...f)=>{const g=h("div","g");f.forEach(x=>g.appendChild(x));return g};
const val=id=>P.querySelector("#"+id).value.trim();
const vid=u=>{const m=u.match(/(?:youtu\.be\/|shorts\/|v=)([A-Za-z0-9_-]{11})/);return m?m[1]:/^[A-Za-z0-9_-]{11}$/.test(u.trim())?u.trim():null};
const bigBtn=(t,fn,c)=>{const b=h("button","b "+(c||""),t);b.type="button";b.onclick=fn;return b};
const item=(img,text,...acts)=>{const r=h("div","it");if(img){const i=h("img");i.src=img;i.alt="";i.onerror=()=>i.remove();r.appendChild(i)}r.appendChild(h("span","tx",text));
  acts.forEach(a=>{const b=h("button",a[2]||"",a[0]);b.type="button";b.onclick=a[1];r.appendChild(b)});return r};
const thumb=id=>"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";
let unsubs=[];const sub=(q,cb)=>unsubs.push(onSnapshot(q,cb,()=>{}));

const TABS=[
 ["status","📊 ステータス・進捗",pane=>{
   pane.append(h("h3",null,"ステータス・進捗バー"),h("p","d","トップページの「プレイヤー情報」と進捗バーに反映されます。"));
   pane.appendChild(grid(field("チャンネル登録者（例：160+）","a-subs"),field("総再生回数（例：19万+）","a-views"),field("拠点（例：京都府）","a-place")));
   pane.appendChild(h("hr"));pane.appendChild(grid(field("進捗バー：現在の登録者数","a-pnow",{type:"number"}),field("進捗バー：目標","a-pgoal",{type:"number"})));
   const bar=h("div","bar");bar.appendChild(h("i"));pane.appendChild(bar);
   const upd=()=>{const n=+val("a-pnow"),g=+val("a-pgoal");bar.firstChild.style.width=(g?Math.min(100,n/g*100):0)+"%"};
   pane.appendChild(bigBtn("保存する",()=>run(async()=>{const d={};
     for(const [k,i] of [["subs","a-subs"],["views","a-views"],["place","a-place"]])if(val(i))d[k]=val(i);
     for(const [k,i] of [["pnow","a-pnow"],["pgoal","a-pgoal"]])if(val(i)!=="")d[k]=Number(val(i));
     await setDoc(doc(db,"site","stats"),d,{merge:true})})));
   getDoc(doc(db,"site","stats")).then(s=>{const d=s.data()||{};P.querySelector("#a-subs").value=d.subs||"";P.querySelector("#a-views").value=d.views||"";P.querySelector("#a-place").value=d.place||"";
     P.querySelector("#a-pnow").value=d.pnow??"";P.querySelector("#a-pgoal").value=d.pgoal??"";upd()}).catch(()=>{});
   P.querySelector("#a-pnow").oninput=P.querySelector("#a-pgoal").oninput=upd}],
 ["ach","🏆 実績",pane=>{
   pane.append(h("h3",null,"実績"),h("p","d","トップページの実績に表示されます。元からある実績も、ここに取り込むと編集・削除できます。"));
   pane.appendChild(grid(field("表示する場所","a-agrp",{sel:[["latest","最新の実績"],["old","旧チャンネルの実績"],["new","新チャンネルの実績"]]}),field("日付（例：12月20日）","a-adate"),field("内容","a-atext")));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{if(!val("a-atext"))throw new Error("内容を入力してください");
     await addDoc(collection(db,"ach"),{group:val("a-agrp"),date:val("a-adate"),text:val("a-atext"),ord:Date.now(),createdAt:serverTimestamp()});P.querySelector("#a-adate").value=P.querySelector("#a-atext").value="";},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの実績"));const box=h("div");pane.appendChild(box);
   const SEED={old:[["1月4日","活動開始＆ロブロックス実況開始"],["1月8日","登録者50人突破"],["1月9日","登録者100人突破＆初の1万再生（ショート動画）"],["1月22日","登録者200人突破"],["1月25日","登録者300人突破"]],new:[["2月4日","旧チャンネルから完全移行、新チャンネル活動開始"],["2月19日","登録者50人突破"],["7月18日","登録者100人突破"]]};
   const GN={old:"旧チャンネル",new:"新チャンネル",latest:"最新"};let seeded=false;
   sub(collection(db,"ach"),s=>{box.innerHTML="";seeded=s.docs.some(d=>d.data().seed);
     const L=s.docs.map(d=>({d,x:d.data()})).sort((a,b)=>["old","new","latest"].indexOf(a.x.group||"latest")-["old","new","latest"].indexOf(b.x.group||"latest")||(a.x.ord??1e15)-(b.x.ord??1e15));
     if(!L.length)box.appendChild(h("p","em","まだありません"));
     L.forEach(({d,x})=>box.appendChild(item(null,"["+GN[x.group||"latest"]+"]　"+(x.date?x.date+"　":"")+x.text,
       ["編集",()=>{const t=prompt("日付",x.date||"");if(t===null)return;const u=prompt("内容",x.text||"");if(u===null||!u.trim())return;run(()=>setDoc(d.ref,{date:t.trim(),text:u.trim()},{merge:true}),"変更しました")}],
       ["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"])))});
   const sd=bigBtn("元からある実績（旧・新チャンネル）を取り込む",()=>{if(seeded){toast("すでに取り込み済みです");return}
     run(async()=>{let n=0;for(const g of ["old","new"])for(const [a,b] of SEED[g])await addDoc(collection(db,"ach"),{group:g,date:a,text:b,ord:++n,seed:true,createdAt:serverTimestamp()})},"取り込みました")},"s");
   pane.insertBefore(sd,pane.querySelector("hr"));
   const nt=h("p","d","↑ 最初に1回だけ押すと、元からある8件の実績を編集できるようになります。");nt.style.marginTop="6px";pane.insertBefore(nt,pane.querySelector("hr"))}],
 ["latest","🎬 最新動画",pane=>{
   pane.append(h("h3",null,"最新動画"),h("p","d","トップページの「最新動画」に新しい順で最大6本表示されます。"));
   pane.appendChild(grid(field("動画のURL","a-lurl",{ph:"https://youtu.be/…"}),field("タイトル（任意）","a-ltitle"),field("再生回数（任意）","a-lviews",{type:"number"})));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{const u=val("a-lurl"),id=vid(u);if(!id)throw new Error("動画IDを読み取れません");
     const d={id,short:/shorts\//.test(u),title:val("a-ltitle"),createdAt:serverTimestamp()};if(val("a-lviews")!=="")d.views=Number(val("a-lviews"));
     await addDoc(collection(db,"latest"),d);P.querySelector("#a-lurl").value=P.querySelector("#a-ltitle").value=P.querySelector("#a-lviews").value="";},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの最新動画"));const box=h("div");pane.appendChild(box);
   sub(query(collection(db,"latest"),orderBy("createdAt","desc")),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(thumb(x.id),(x.title||(x.short?"ショート動画":"動画"))+(x.views!=null?"　"+Number(x.views).toLocaleString("ja-JP")+"回":""),
       ["タイトル",()=>{const t=prompt("新しいタイトル",x.title||"");if(t!==null)run(()=>setDoc(d.ref,{title:t.trim()},{merge:true}),"変更しました")}],
       ["再生回数",()=>{const v=prompt("再生回数",x.views??"");if(v!==null&&v!==""&&!isNaN(v))run(()=>setDoc(d.ref,{views:Number(v)},{merge:true}),"変更しました")}],
       ["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["videos","🎰 ガチャ動画",pane=>{
   pane.append(h("h3",null,"ガチャ動画の一覧"),h("p","d","レア度・タイトル・再生回数を直接変えて、行ごとに「保存」を押します。新しい動画は一番下から追加できます。"));
   pane.appendChild(grid(field("レア度で絞り込み","f-rar",{sel:[["","すべて"],"UR","SSR","SR","RR","R","N"]}),field("検索（ID・タイトル）","f-q")));
   const box=h("div");box.style.marginTop="12px";pane.appendChild(box);
   const base={};Object.keys(RAW).forEach(r=>RAW[r].split(" ").forEach(x=>{const s=x.slice(-1)===".",id=s?x.slice(0,-1):x;base[id]={id,short:s,rarity:r}}));
   let data=Object.assign({},base);const ORD=["UR","SSR","SR","RR","R","N"];
   function render(){box.innerHTML="";const fr=val("f-rar"),q=val("f-q").toLowerCase();
     Object.values(data).filter(v=>(!fr||v.rarity===fr)&&(!q||(v.id+(v.title||"")).toLowerCase().includes(q))).sort((a,b)=>ORD.indexOf(a.rarity)-ORD.indexOf(b.rarity)).forEach(v=>{
       const r=h("div","it");r.style.flexWrap="wrap";const im=h("img");im.src=thumb(v.id);im.alt="";
       const rs=h("select");ORD.forEach(o=>{const op=h("option",null,o);op.value=o;rs.appendChild(op)});rs.value=v.rarity||"N";rs.style.width="84px";
       const ti=h("input");ti.placeholder=v.short?"ショート動画":"動画のタイトル";ti.value=v.title||"";ti.style.cssText="flex:1;min-width:140px";
       const vi=h("input");vi.type="number";vi.placeholder="再生回数";vi.value=v.views??"";vi.style.width="120px";
       const sv=h("button",null,"保存");sv.type="button";sv.onclick=()=>run(()=>setDoc(doc(db,"videos",v.id),{rarity:rs.value,title:ti.value.trim(),views:vi.value===""?null:Number(vi.value),short:!!v.short},{merge:true}));
       r.append(im,rs,ti,vi,sv);
       if(!base[v.id]){const rm=h("button","rm","削除");rm.type="button";rm.onclick=()=>{if(confirm("この動画をガチャから外しますか？"))run(()=>deleteDoc(doc(db,"videos",v.id)),"削除しました")};r.appendChild(rm)}
       box.appendChild(r)})}
   P.querySelector("#f-rar").onchange=render;P.querySelector("#f-q").oninput=render;
   sub(collection(db,"videos"),s=>{data=Object.assign({},base);s.forEach(d=>{data[d.id]=Object.assign({id:d.id},data[d.id]||{},d.data())});render()});
   pane.append(h("hr"),h("h4",null,"動画を追加"));
   pane.appendChild(field("動画のURLまたはID","a-vurl"));
   pane.appendChild(grid(field("レア度","a-vrar",{sel:["N","R","RR","SR","SSR","UR"]}),field("再生回数（任意）","a-vviews",{type:"number"})));
   const sp=h("div");sp.style.height="12px";pane.appendChild(sp);pane.appendChild(field("タイトル（任意）","a-vtitle"));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{const u=val("a-vurl"),id=vid(u);if(!id)throw new Error("動画IDを読み取れません");
     const d={rarity:val("a-vrar"),short:/shorts\//.test(u)};if(val("a-vtitle"))d.title=val("a-vtitle");if(val("a-vviews")!=="")d.views=Number(val("a-vviews"));
     await setDoc(doc(db,"videos",id),d,{merge:true});P.querySelector("#a-vurl").value=P.querySelector("#a-vtitle").value=P.querySelector("#a-vviews").value=""},"追加しました")))}],
 ["charts","🥁 創作譜面",pane=>{
   pane.append(h("h3",null,"創作譜面を追加"),h("p","d","① zipを選ぶと .tja を読み取って、曲名・難易度・星の数・コンボ数を自動で入力します。② 同じzipをGitHubの charts フォルダに置きます。③「追加する」で公開され、誰でも遊べるようになります。"));
   const fi=h("input");fi.type="file";fi.accept=".zip";const lf=h("label","f");lf.append(h("span",null,"① zipファイルを選ぶ（解析用）"),fi);pane.appendChild(lf);
   const info=h("p","d");info.style.margin="8px 0";pane.appendChild(info);
   pane.appendChild(grid(field("曲名","a-ctitle"),field("作曲者など","a-ccomp"),field("② zipの場所（GitHub上）","a-czip",{ph:"charts/song1.zip"}),field("動画のURL（任意）","a-cvid")));
   const dlw=h("label","f"),dl=h("input");dl.type="checkbox";dl.style.cssText="width:auto;margin-right:8px";dlw.append(dl,"ダウンロード配布もする（チェックなし＝サイト内のゲームで遊ぶ専用）");dlw.style.cssText="margin-top:14px;font-size:14px;color:#e2e8f0";pane.appendChild(dlw);
   const cw=h("div");cw.style.marginTop="14px";pane.appendChild(cw);let meta=null,rows=[];const DN=["かんたん","ふつう","むずかしい","おに","裏おに"];
   fi.onchange=async()=>{const f=fi.files[0];if(!f)return;info.textContent="解析中…";cw.innerHTML="";rows=[];
     try{const T=await import("./tja.js"),r=await T.openZip(await f.arrayBuffer());meta=r.meta;
       P.querySelector("#a-ctitle").value=meta.title;P.querySelector("#a-ccomp").value=meta.subtitle;P.querySelector("#a-czip").value="charts/"+f.name;
       info.textContent="解析できました。音源："+(r.audioName||"見つかりません！")+"　BPM "+Math.round(meta.mainBpm||meta.bpm)+"　譜面 "+meta.courses.length+" 個";
       cw.appendChild(h("h4",null,"難易度・星の数（変更できます）"));
       meta.courses.forEach(c=>{const row=h("div","it"),on=h("input"),sel=h("select"),lv=h("input");on.type="checkbox";on.checked=true;on.style.width="auto";
         DN.forEach(n=>{const o=h("option",null,n);o.value=n;sel.appendChild(o)});sel.value=c.name;sel.style.width="130px";lv.type="number";lv.value=c.level;lv.style.width="70px";
         row.append(on,sel,h("span",null,"★"),lv,h("span","tx","　"+c.total+" コンボ"));cw.appendChild(row);rows.push({c,on,sel,lv})})
     }catch(e){meta=null;info.textContent="解析できませんでした："+e.message}};
   pane.appendChild(bigBtn("③ 追加する",()=>run(async()=>{const z=val("a-czip"),v=val("a-cvid");if(!meta)throw new Error("先にzipファイルを選んでください");
     if(!val("a-ctitle")||!/^(charts\/|https:\/\/)/.test(z))throw new Error("曲名と、charts/ か https:// で始まるzipの場所が必要です");
     if(v&&!/^https:\/\//.test(v))throw new Error("動画のURLはhttps://で始めてください");
     const cs=rows.filter(r=>r.on.checked).map(r=>({ci:r.c.ci,name:r.sel.value,level:Number(r.lv.value)||0,combo:r.c.total}));if(!cs.length)throw new Error("難易度を1つ以上選んでください");
     const top=cs.map(c=>c.name).sort((a,b)=>DN.indexOf(b)-DN.indexOf(a))[0];
     await addDoc(collection(db,"charts"),{title:val("a-ctitle"),composer:val("a-ccomp"),bpm:Math.round(meta.mainBpm||meta.bpm),difficulty:top,courses:cs,combo:Math.max(...cs.map(c=>c.combo)),zip:z,video:v,dl:dl.checked,createdAt:serverTimestamp()});
     for(const i of ["a-ctitle","a-ccomp","a-czip","a-cvid"])P.querySelector("#"+i).value="";cw.innerHTML="";fi.value="";meta=null;rows=[];info.textContent=""},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの譜面"));const box=h("div");pane.appendChild(box);
   sub(query(collection(db,"charts"),orderBy("createdAt","desc")),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(null,x.title+"　"+(x.courses?x.courses.map(c=>c.name+"★"+c.level).join(" / "):"["+(x.difficulty||"")+"]")+"　"+(x.zip||"")+"　"+((x.dl!==undefined?x.dl:!x.courses)?"[配布中]":"[遊ぶ専用]"),["配布："+((x.dl!==undefined?x.dl:!x.courses)?"ON→OFFにする":"OFF→ONにする"),()=>run(()=>setDoc(d.ref,{dl:!(x.dl!==undefined?x.dl:!x.courses)},{merge:true}),"変更しました")],["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["mod","🧹 つぶやき・ランキング",pane=>{
   pane.append(h("h3",null,"つぶやき・ランキングの管理"),h("p","d","管理者としてログインしている間、各ページの項目の横に「🗑 削除」ボタンが出ます。"));
   const l=h("div");l.innerHTML='<p>・つぶやきの投稿と削除：<a href="tweets.html">つぶやきページ</a>（「たこやきのつぶやき」の投稿欄もここに出ます）</p><p>・ランキングの削除：<a href="game.html#rank">ミニゲームページ</a>の世界ランキング</p>';pane.appendChild(l)}]
];
const IC={status:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',ach:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',latest:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',videos:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',charts:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',mod:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'};
const svg=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(IC[i]||"")+'</svg>';
let cur="status";
function show(id){unsubs.forEach(u=>u());unsubs=[];cur=id;
  P.querySelectorAll("#tknav button").forEach(b=>b.classList.toggle("on",b.dataset.t===id));
  const pane=P.querySelector("#tkpane");pane.innerHTML="";TABS.find(t=>t[0]===id)[2](pane);
  const kids=[...pane.children];pane.innerHTML="";const hd=h("div","ph"),c1=h("div","card");let c2=null,tgt=c1,n=0;
  kids.forEach(x=>{if(n<2&&(x.tagName==="H3"||(x.classList&&x.classList.contains("d")))){hd.appendChild(x);n++;return}
    if(x.tagName==="HR"){c2=h("div","card");tgt=c2;return}tgt.appendChild(x)});
  pane.append(hd,c1);if(c2)pane.appendChild(c2)}
function build(){P.innerHTML='<div class="ac"><aside class="as"><div class="brand"><div class="logo">T</div><div class="t0">管理コンソール<small>たこやき公式サイト</small></div></div><div class="m0" id="tkmail"></div><div id="tknav" style="display:contents"></div><div class="sp"></div><button class="x" id="tkout" type="button">ログアウト</button><button class="x" id="tkx" type="button">閉じる</button></aside><section class="ap" id="tkpane"></section></div>';
  const nav=P.querySelector("#tknav");TABS.forEach(t=>{const b=h("button");b.type="button";b.dataset.t=t[0];b.innerHTML=svg(t[0])+"<span></span>";b.querySelector("span").textContent=t[1].replace(/^\S+\s*/,"");b.onclick=()=>show(t[0]);nav.appendChild(b)});
  P.querySelector("#tkx").onclick=close;P.querySelector("#tkout").onclick=async()=>{await signOut(auth);close()};
  P.onclick=e=>{if(e.target===P)close()}}
function close(){P.hidden=true;unsubs.forEach(u=>u());unsubs=[]}
function open(){build();P.hidden=false;P.querySelector("#tkmail").textContent=user&&user.email||"";show(cur)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!P.hidden)close()});
btn.onclick=async()=>{if(!adm){
    const prov=new GoogleAuthProvider();
    try{const r=(user&&user.isAnonymous)?await linkWithPopup(user,prov):await signInWithPopup(auth,prov);await check(r.user)}
    catch(e){if(e.code==="auth/credential-already-in-use"||e.code==="auth/email-already-in-use"){try{const r=await signInWithPopup(auth,prov);await check(r.user)}catch(e2){alert("ログインできませんでした："+e2.code);return}}
      else if(e.code!=="auth/cancelled-popup-request"&&e.code!=="auth/popup-closed-by-user"){alert("ログインできませんでした："+e.code);return}else return}
    if(!adm){alert("このアカウントは管理者ではありません");return}}
  open()};

/* ================= player profile helpers ================= */
const FID="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const randId=()=>{let s="";for(const x of crypto.getRandomValues(new Uint8Array(9)))s+=FID[x%FID.length];return s};
let _prof=null;
export function myProfile(){return _prof||(_prof=(async()=>{const u=await ready;if(!u)return null;const ref=doc(db,"users",u.uid);let s=await getDoc(ref);
  if(!s.exists()){for(let i=0;i<6;i++){try{const b=writeBatch(db),fid=randId();b.set(doc(db,"friendIds",fid),{uid:u.uid});b.set(doc(db,"users",u.uid,"private","main"),{friendId:fid});
    b.set(ref,{name:"プレイヤー"+(1000+Math.floor(Math.random()*9000)),nameSet:false,nameChangedAt:serverTimestamp(),orient:"h",plate:"c:navy",createdAt:serverTimestamp()});await b.commit();break}catch(e){if(i===5)throw e}}
    s=await getDoc(ref)}
  return{uid:u.uid,...s.data()}})().catch(e=>{console.warn("profile",e);_prof=null;return null}))}
export function resetProfileCache(){_prof=null}
const _pc=new Map();
export async function getProfile(uid,fresh){if(!fresh&&_pc.has(uid))return _pc.get(uid);const s=await getDoc(doc(db,"users",uid));const v=s.exists()?{uid,...s.data()}:null;_pc.set(uid,v);return v}
const _aw=new Set();
export async function award(kind,id,label){try{const p=await myProfile();if(!p)return;const key=kind+"_"+id;if(_aw.has(key))return;_aw.add(key);
  const ref=doc(db,"users",p.uid,"inv",key);if(!(await getDoc(ref)).exists())await setDoc(ref,{kind,label,at:serverTimestamp()})}catch(e){console.warn("award",e.code)}}
export async function awardTap(n){for(const [t,id,l] of [[30,"tap30","連打ナイスプレイヤー"],[50,"tap50","連打ベテラン"],[70,"tap70","連打エース"],[90,"tap90","連打の伝説"]])if(n>=t)await award("title",id,l)}
export async function awardReact(ms){for(const [t,id,l] of [[320,"re320","反応ふつう"],[250,"re250","反応の達人"],[200,"re200","神速の指"]])if(ms<=t)await award("title",id,l)}
export const TITLE_CAT=[["tap30","連打ナイスプレイヤー","連打チャレンジで30回以上"],["tap50","連打ベテラン","連打チャレンジで50回以上"],["tap70","連打エース","連打チャレンジで70回以上"],["tap90","連打の伝説","連打チャレンジで90回以上"],
  ["re320","反応ふつう","反応速度チャレンジで320ms以下"],["re250","反応の達人","反応速度チャレンジで250ms以下"],["re200","神速の指","反応速度チャレンジで200ms以下"],["secret","隠しコマンド発見者","隠しコマンドを見つける"]];
export const PLATE_CAT=[["shiny_secret","隠しコマンドの輝き","隠しコマンドを見つける"],["shiny_dfc","ドンダフルコンボの輝き","太鼓でドンダフルコンボを出す"],["shiny_week1","週間1位の輝き","週間ランキングで1位になる"]];
export function weekId(ms){const d=new Date((ms||Date.now())+9*36e5),t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const y=t.getUTCFullYear();return y+"-W"+String(Math.ceil(((t-new Date(Date.UTC(y,0,1)))/864e5+1)/7)).padStart(2,"0")}
export async function submitScore(colRef,extra){const p=await myProfile();if(!p)throw{code:"no-profile"};await addDoc(colRef,{uid:p.uid,name:p.name,...extra,createdAt:serverTimestamp()})}
export async function recordBest(board,score,asc){try{const p=await myProfile();if(!p)return;const better=(a,b)=>asc?a<b:a>b,w=weekId();
  const ref=doc(db,"best",p.uid+"_"+board),s=await getDoc(ref);let d={uid:p.uid,board,score,at:serverTimestamp(),week:w,wscore:score};
  if(s.exists()){const o=s.data();d.score=better(score,o.score)?score:o.score;if(o.week===w&&!better(score,o.wscore))d.wscore=o.wscore}
  await setDoc(ref,d);
  const wr=doc(db,"bestw",p.uid+"_"+board+"_"+w),ws=await getDoc(wr);let w2=score;if(ws.exists()&&!better(score,ws.data().wscore))w2=ws.data().wscore;
  await setDoc(wr,{uid:p.uid,board,week:w,wscore:w2,at:serverTimestamp()})}catch(e){console.warn("best",e.code)}}

/* ================= gacha pulls, weekly boards, friend boards, weekly titles ================= */
const _pl=new Set();
export async function recordPull(id){try{const p=await myProfile();if(!p||_pl.has(id))return;_pl.add(id);const ref=doc(db,"users",p.uid,"pulled",id);if(!(await getDoc(ref)).exists())await setDoc(ref,{at:serverTimestamp()})}catch(e){console.warn("pull",e.code)}}
export async function syncPulled(ids){try{const p=await myProfile();if(!p||!ids||!ids.length)return;const have=new Set((await getDocs(collection(db,"users",p.uid,"pulled"))).docs.map(d=>d.id)),miss=ids.filter(i=>/^[A-Za-z0-9_-]{11}$/.test(i)&&!have.has(i));
  for(let i=0;i<miss.length;i+=400){const b=writeBatch(db);miss.slice(i,i+400).forEach(v=>b.set(doc(db,"users",p.uid,"pulled",v),{at:serverTimestamp()}));await b.commit()}}catch(e){console.warn("sync",e.code)}}
export async function myPulled(uid){try{const u=uid||(await myProfile()||{}).uid;if(!u)return new Set();return new Set((await getDocs(collection(db,"users",u,"pulled"))).docs.map(d=>d.id))}catch(e){return new Set()}}
export async function weeklyBoard(board,o){o=o||{};const n=o.n||20,w=weekId();
  const s=await getDocs(query(collection(db,"bestw"),where("board","==",board),where("week","==",w)));
  const L=s.docs.map(d=>({d,x:{uid:d.data().uid,score:d.data().wscore}}));L.sort((a,b)=>o.asc?a.x.score-b.x.score:b.x.score-a.x.score);const top=L.slice(0,n);
  await Promise.all(top.map(async r=>{const p=await getProfile(r.x.uid);r.x.name=p?p.name:"？"}));return top}
export async function friendBoard(board,o){o=o||{};const p=await myProfile();if(!p)return null;const w=weekId();
  const fs=await getDocs(collection(db,"users",p.uid,"friends")),ids=[p.uid,...fs.docs.map(d=>d.id)];
  const rows=(await Promise.all(ids.map(async uid=>{try{const s=await getDoc(doc(db,o.weekly?"bestw":"best",o.weekly?uid+"_"+board+"_"+w:uid+"_"+board));if(!s.exists())return null;const x=s.data();return{uid,score:o.weekly?x.wscore:x.score}}catch(e){return null}}))).filter(Boolean);
  rows.sort((a,b)=>o.asc?a.score-b.score:b.score-a.score);await Promise.all(rows.map(async r=>{const q=await getProfile(r.uid);r.name=q?q.name:"？"}));return rows.slice(0,20)}
export async function checkWeeklyTitles(){try{const p=await myProfile();if(!p)return;const cur=weekId();
  const mine=await getDocs(query(collection(db,"bestw"),where("uid","==",p.uid)));
  for(const d of mine.docs){const x=d.data();if(!(x.week<cur))continue;const key="wkc_"+d.id;if(localStorage.getItem(key))continue;
    const all=await getDocs(query(collection(db,"bestw"),where("board","==",x.board),where("week","==",x.week)));
    const asc=x.board==="react";let rank=1;all.forEach(o=>{const y=o.data();if(y.uid!==p.uid&&(asc?y.wscore<x.wscore:y.wscore>x.wscore))rank++});
    const tier=rank<=5?"r"+rank:rank<=10?"r10":rank<=100?"r100":null;
    if(tier){const tl=rank<=5?"週間"+rank+"位":rank<=10?"週間6〜10位":"週間11〜100位";let bn=x.board==="tap"?"連打チャレンジ":x.board==="react"?"反応速度チャレンジ":"";
      if(!bn&&x.board.startsWith("c_")){const [cid,ci]=x.board.slice(2).split("__");try{const c=(await getDoc(doc(db,"charts",cid))).data();bn=c?"「"+c.title+"」"+((c.courses||[]).find(z=>String(z.ci)===ci)||{name:""}).name:"太鼓"}catch(e){bn="太鼓"}}
      await award("title","wk_"+x.board+"_"+tier,tl+"｜"+bn);if(rank===1)await award("plate","shiny_week1","週間1位の輝き")}
    localStorage.setItem(key,"1")}}catch(e){console.warn("weekly",e.code)}}
