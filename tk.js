import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const app=initializeApp({apiKey:"AIzaSyBGlEbPivEXWpzQQ2709AVGG25UK2YuYB4",authDomain:"new-takoyaki-web.firebaseapp.com",projectId:"new-takoyaki-web",storageBucket:"new-takoyaki-web.firebasestorage.app",messagingSenderId:"277662215797",appId:"1:277662215797:web:5362886cfbbc115759923c",measurementId:"G-3Y8XZ915P5"});
export const db=getFirestore(app),auth=getAuth(app);
export {collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp};
export const when=t=>{try{return t.toDate().toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
export const delBtn=ref=>{const b=document.createElement("button");b.className="del";b.type="button";b.textContent="🗑 削除";b.onclick=()=>{if(confirm("削除しますか？"))deleteDoc(ref).catch(e=>alert("削除できませんでした："+e.code))};return b};

const st=document.createElement("style");
st.textContent=`.del{display:none;font:inherit;font-size:13px;color:#fff;background:#a8203f;border:2px solid #fff;padding:0 8px;margin-left:8px;cursor:pointer}body.is-admin .del{display:inline-block}
.tkb{position:fixed;left:8px;bottom:8px;z-index:90;width:30px;height:30px;border:0;border-radius:50%;background:#000;color:#fff;opacity:.18;cursor:pointer;font-size:16px}.tkb:hover{opacity:.8}
.tkp{position:fixed;inset:0;z-index:95;background:rgba(2,6,23,.82);display:grid;place-items:center;padding:12px;font-family:system-ui,"Hiragino Sans","Yu Gothic",sans-serif}.tkp[hidden]{display:none}
.tkp *{box-sizing:border-box}
.ac{display:grid;grid-template-columns:210px 1fr;width:min(960px,100%);height:min(720px,92vh);background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px #000}
.as{background:#0b1220;border-right:1px solid #1e293b;padding:16px 12px;display:flex;flex-direction:column;gap:6px;overflow:auto}
.as .t0{font-weight:700;font-size:16px;color:#fff}.as .m0{font-size:12px;color:#94a3b8;word-break:break-all;margin-bottom:10px}
.as button{font:inherit;font-size:14px;text-align:left;color:#cbd5e1;background:none;border:0;border-radius:8px;padding:9px 12px;cursor:pointer}
.as button:hover{background:#1e293b}.as button.on{background:#2563eb;color:#fff}.as .sp{flex:1}.as .x{color:#94a3b8;border:1px solid #334155}
.ap{padding:22px 26px;overflow:auto}.ap h3{margin:0 0 4px;font-size:20px;color:#fff}.ap .d{margin:0 0 18px;color:#94a3b8;font-size:13px}
.ap .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ap .f{display:block;font-size:12px;color:#94a3b8}.ap .f span{display:block;margin-bottom:4px}
.ap input,.ap select,.ap textarea{width:100%;font:inherit;font-size:14px;color:#f1f5f9;background:#020617;border:1px solid #334155;border-radius:8px;padding:9px 11px}
.ap input:focus,.ap select:focus{outline:2px solid #3b82f6;border-color:#3b82f6}
.ap .b{font:inherit;font-size:14px;color:#fff;background:#2563eb;border:0;border-radius:8px;padding:10px 18px;cursor:pointer;margin-top:14px}.ap .b:hover{background:#1d4ed8}
.ap .s{background:#1e293b}.ap .s:hover{background:#334155}.ap .r{background:#b91c1c}.ap .r:hover{background:#991b1b}
.ap hr{border:0;border-top:1px solid #1e293b;margin:22px 0 14px}.ap h4{margin:0 0 8px;font-size:14px;color:#cbd5e1}
.ap .it{display:flex;gap:10px;align-items:center;padding:8px 10px;border:1px solid #1e293b;border-radius:8px;margin-bottom:6px;background:#111c33;font-size:13px}
.ap .it img{width:64px;height:36px;object-fit:cover;border-radius:4px}.ap .it .tx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ap .it button{font:inherit;font-size:12px;color:#e2e8f0;background:#334155;border:0;border-radius:6px;padding:5px 10px;cursor:pointer}.ap .it .rm{background:#b91c1c}
.ap .bar{height:10px;background:#1e293b;border-radius:99px;overflow:hidden;margin:10px 0}.ap .bar i{display:block;height:100%;background:#22c55e}
.ap a{color:#60a5fa}.ap .em{color:#64748b;font-size:13px}
.tkt{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#0f172a;color:#fff;border:1px solid #3b82f6;border-radius:10px;padding:10px 18px;font-size:14px;z-index:99;opacity:0;pointer-events:none;transition:opacity .2s}.tkt.on{opacity:1}
@media(max-width:700px){.ac{grid-template-columns:1fr;grid-template-rows:auto 1fr;height:94vh}.as{flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid #1e293b;padding:10px}.as .t0,.as .m0,.as .sp{display:none}.as button{padding:7px 10px;font-size:13px}.ap{padding:16px}.ap .g{grid-template-columns:1fr}}`;
document.head.appendChild(st);

let user=null,adm=false;
async function check(u){user=u;adm=false;if(u){try{await getDoc(doc(db,"admin","check"));adm=true}catch(e){}}
  document.body.classList.toggle("is-admin",adm);dispatchEvent(new Event("tk-admin"));return adm}
onAuthStateChanged(auth,check);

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
   pane.append(h("h3",null,"実績"),h("p","d","トップページの「最新の実績」に追加されます。"));
   pane.appendChild(grid(field("日付（例：12月20日）","a-adate"),field("内容","a-atext")));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{if(!val("a-atext"))throw new Error("内容を入力してください");
     await addDoc(collection(db,"ach"),{date:val("a-adate"),text:val("a-atext"),createdAt:serverTimestamp()});P.querySelector("#a-adate").value=P.querySelector("#a-atext").value="";},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの実績"));const box=h("div");pane.appendChild(box);
   sub(query(collection(db,"ach"),orderBy("createdAt","desc")),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(null,(x.date?x.date+"　":"")+x.text,["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["latest","🎬 最新動画",pane=>{
   pane.append(h("h3",null,"最新動画"),h("p","d","トップページの「最新動画」に新しい順で最大6本表示されます。追加・タイトル変更・削除ができます。"));
   pane.appendChild(grid(field("動画のURL","a-lurl",{ph:"https://youtu.be/…"}),field("タイトル（任意）","a-ltitle")));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{const u=val("a-lurl"),id=vid(u);if(!id)throw new Error("動画IDを読み取れません");
     await addDoc(collection(db,"latest"),{id,short:/shorts\//.test(u),title:val("a-ltitle"),createdAt:serverTimestamp()});P.querySelector("#a-lurl").value=P.querySelector("#a-ltitle").value="";},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの最新動画"));const box=h("div");pane.appendChild(box);
   sub(query(collection(db,"latest"),orderBy("createdAt","desc")),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(thumb(x.id),x.title||(x.short?"ショート動画":"動画"),
       ["タイトル変更",()=>{const t=prompt("新しいタイトル",x.title||"");if(t!==null)run(()=>setDoc(d.ref,{title:t.trim()},{merge:true}),"変更しました")}],
       ["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["videos","🎰 ガチャ動画",pane=>{
   pane.append(h("h3",null,"ガチャ動画"),h("p","d","動画を追加したり、タイトル・再生回数・レア度を更新します。すでにある動画も、同じURLで入力すると上書きできます。"));
   pane.appendChild(field("動画のURLまたはID","a-vurl"));const pv=h("div","em");pv.style.margin="6px 0 12px";pane.appendChild(pv);
   pane.appendChild(grid(field("レア度","a-vrar",{sel:[["","変更しない"],"N","R","RR","SR","SSR","UR"]}),field("再生回数（空欄ならそのまま）","a-vviews",{type:"number"})));
   pane.appendChild(h("div")).style.height="12px";pane.appendChild(field("タイトル（空欄ならそのまま）","a-vtitle"));
   P.querySelector("#a-vurl").oninput=()=>{const id=vid(val("a-vurl"));pv.textContent=id?"動画ID："+id+(/shorts\//.test(val("a-vurl"))?"（ショート）":""):"URLかIDを入力してください"};
   pane.appendChild(bigBtn("保存する",()=>run(async()=>{const u=val("a-vurl"),id=vid(u);if(!id)throw new Error("動画IDを読み取れません");const d={};
     if(val("a-vrar"))d.rarity=val("a-vrar");if(/shorts\//.test(u))d.short=true;else if(/youtu\.be\/|v=/.test(u))d.short=false;
     if(val("a-vtitle"))d.title=val("a-vtitle");if(val("a-vviews")!=="")d.views=Number(val("a-vviews"));
     await setDoc(doc(db,"videos",id),d,{merge:true})})));
   pane.append(h("hr"),h("h4",null,"管理画面で登録・更新した動画"));const box=h("div");pane.appendChild(box);
   sub(collection(db,"videos"),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(thumb(d.id),[x.rarity||"-",x.title||(x.short?"ショート動画":"動画"),x.views!=null?x.views.toLocaleString("ja-JP")+"回":""].join("　"),
       ["再生回数",()=>{const v=prompt("再生回数",x.views??"");if(v!==null&&v!==""&&!isNaN(v))run(()=>setDoc(d.ref,{views:Number(v)},{merge:true}),"変更しました")}],
       ["削除",()=>{if(confirm("この上書き設定を削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["charts","🥁 創作譜面",pane=>{
   pane.append(h("h3",null,"創作譜面"),h("p","d","譜面配布ページに追加されます。zipはGitHubの charts フォルダに置いてください。"));
   pane.appendChild(grid(field("曲名","a-ctitle"),field("作曲者","a-ccomp"),field("難易度","a-cdiff",{sel:["かんたん","ふつう","むずかしい","おに","裏おに"]}),field("コンボ数","a-ccombo",{type:"number"}),field("zipの場所（例：charts/song1.zip）","a-czip"),field("動画のURL（任意）","a-cvid")));
   pane.appendChild(bigBtn("追加する",()=>run(async()=>{const z=val("a-czip"),v=val("a-cvid");
     if(!val("a-ctitle")||!/^(charts\/|https:\/\/)/.test(z))throw new Error("曲名と、charts/ か https:// で始まるzipの場所が必要です");
     if(v&&!/^https:\/\//.test(v))throw new Error("動画のURLはhttps://で始めてください");
     await addDoc(collection(db,"charts"),{title:val("a-ctitle"),composer:val("a-ccomp"),difficulty:val("a-cdiff"),combo:Number(val("a-ccombo"))||0,zip:z,video:v,createdAt:serverTimestamp()});
     for(const i of ["a-ctitle","a-ccomp","a-ccombo","a-czip","a-cvid"])P.querySelector("#"+i).value=""},"追加しました")));
   pane.append(h("hr"),h("h4",null,"登録済みの譜面"));const box=h("div");pane.appendChild(box);
   sub(query(collection(db,"charts"),orderBy("createdAt","desc")),s=>{box.innerHTML="";if(s.empty)box.appendChild(h("p","em","まだありません"));
     s.forEach(d=>{const x=d.data();box.appendChild(item(null,x.title+"　["+(x.difficulty||"")+"]　"+(x.zip||""),["削除",()=>{if(confirm("削除しますか？"))run(()=>deleteDoc(d.ref),"削除しました")},"rm"]))})})}],
 ["mod","🧹 つぶやき・ランキング",pane=>{
   pane.append(h("h3",null,"つぶやき・ランキングの管理"),h("p","d","管理者としてログインしている間、各ページの項目の横に「🗑 削除」ボタンが出ます。"));
   const l=h("div");l.innerHTML='<p>・つぶやきの投稿と削除：<a href="tweets.html">つぶやきページ</a>（「たこやきのつぶやき」の投稿欄もここに出ます）</p><p>・ランキングの削除：<a href="game.html#rank">ミニゲームページ</a>の世界ランキング</p>';pane.appendChild(l)}]
];
let cur="status";
function show(id){unsubs.forEach(u=>u());unsubs=[];cur=id;
  P.querySelectorAll("#tknav button").forEach(b=>b.classList.toggle("on",b.dataset.t===id));
  const pane=P.querySelector("#tkpane");pane.innerHTML="";TABS.find(t=>t[0]===id)[2](pane)}
function build(){P.innerHTML='<div class="ac"><aside class="as"><div class="t0">⚙ 管理コンソール</div><div class="m0" id="tkmail"></div><div id="tknav" style="display:contents"></div><div class="sp"></div><button class="x" id="tkout" type="button">ログアウト</button><button class="x" id="tkx" type="button">閉じる</button></aside><section class="ap" id="tkpane"></section></div>';
  const nav=P.querySelector("#tknav");TABS.forEach(t=>{const b=h("button",null,t[1]);b.type="button";b.dataset.t=t[0];b.onclick=()=>show(t[0]);nav.appendChild(b)});
  P.querySelector("#tkx").onclick=close;P.querySelector("#tkout").onclick=async()=>{await signOut(auth);close()};
  P.onclick=e=>{if(e.target===P)close()}}
function close(){P.hidden=true;unsubs.forEach(u=>u());unsubs=[]}
function open(){build();P.hidden=false;P.querySelector("#tkmail").textContent=user&&user.email||"";show(cur)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!P.hidden)close()});
btn.onclick=async()=>{if(!adm){if(!user){try{const r=await signInWithPopup(auth,new GoogleAuthProvider());await check(r.user)}catch(e){alert("ログインできませんでした："+e.code);return}}
  if(!adm){alert("このアカウントは管理者ではありません");await signOut(auth);return}}open()};
