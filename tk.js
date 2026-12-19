import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const app=initializeApp({apiKey:"AIzaSyBGlEbPivEXWpzQQ2709AVGG25UK2YuYB4",authDomain:"new-takoyaki-web.firebaseapp.com",projectId:"new-takoyaki-web",storageBucket:"new-takoyaki-web.firebasestorage.app",messagingSenderId:"277662215797",appId:"1:277662215797:web:5362886cfbbc115759923c",measurementId:"G-3Y8XZ915P5"});
export const db=getFirestore(app),auth=getAuth(app);
export {collection,doc,getDoc,setDoc,addDoc,deleteDoc,onSnapshot,query,orderBy,limit,serverTimestamp};
export const when=t=>{try{return t.toDate().toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
export const delBtn=ref=>{const b=document.createElement("button");b.className="del";b.type="button";b.textContent="🗑 削除";b.onclick=()=>{if(confirm("削除しますか？"))deleteDoc(ref).catch(e=>alert("削除できませんでした："+e.code))};return b};

const st=document.createElement("style");
st.textContent=`.tkb{position:fixed;left:8px;bottom:8px;z-index:90;width:30px;height:30px;border:0;border-radius:50%;background:#000;color:#fff;opacity:.18;cursor:pointer;font-size:16px}.tkb:hover{opacity:.8}
.tkp{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.75);display:grid;place-items:center;padding:14px}.tkp[hidden]{display:none}
.tkbox{background:#161a4a;color:#f2f4ff;border:4px solid #fff;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:18px;font-family:"DotGothic16",sans-serif;font-size:16px;line-height:1.7}
.tkbox details{border:2px solid #4a54d6;margin:10px 0;padding:8px 12px}.tkbox summary{cursor:pointer}
.tkbox label{display:block;margin:8px 0 2px;color:#cfd3ff;font-size:14px}
.tkbox input,.tkbox select{font:inherit;width:100%;color:#f2f4ff;background:#080a26;border:3px solid #4a54d6;padding:6px 10px}
.tkbox button{font:inherit;cursor:pointer;margin:10px 8px 0 0;padding:6px 14px;border:3px solid #fff;background:#0d1030;color:#fff}.tkbox button:hover{background:#38e8ff;color:#000}
.tkh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between}.tkm{color:#ffe14d;min-height:1.7em}
.del{display:none;font:inherit;font-size:13px;color:#fff;background:#a8203f;border:2px solid #fff;padding:0 8px;margin-left:8px;cursor:pointer}body.is-admin .del{display:inline-block}`;
document.head.appendChild(st);

let user=null,adm=false;
async function check(u){user=u;adm=false;if(u){try{await getDoc(doc(db,"admin","check"));adm=true}catch(e){}}
  document.body.classList.toggle("is-admin",adm);dispatchEvent(new Event("tk-admin"));return adm}
onAuthStateChanged(auth,check);

const btn=document.createElement("button");btn.className="tkb";btn.type="button";btn.textContent="⚙";btn.title="管理者";btn.setAttribute("aria-label","管理者");document.body.appendChild(btn);
const P=document.createElement("div");P.className="tkp";P.hidden=true;
P.innerHTML=`<div class="tkbox"><div class="tkh"><b>管理者パネル</b><span><button id="tkout" type="button">ログアウト</button><button id="tkx" type="button">閉じる</button></span></div>
<details open><summary>ステータス・進捗バー</summary>
<label>チャンネル登録者（例：160+）</label><input id="a-subs"><label>総再生回数（例：19万+）</label><input id="a-views"><label>拠点（例：京都府）</label><input id="a-place">
<label>進捗バー：現在の登録者数</label><input id="a-pnow" type="number"><label>進捗バー：目標</label><input id="a-pgoal" type="number"><button data-a="stats" type="button">保存</button></details>
<details><summary>実績を追加</summary><label>日付（例：12月20日）</label><input id="a-adate"><label>内容</label><input id="a-atext"><button data-a="ach" type="button">追加</button></details>
<details><summary>ガチャ動画の追加・更新</summary><label>動画のURLまたはID</label><input id="a-vurl"><label>レア度（新しい動画は必須、既存動画は「変更しない」）</label>
<select id="a-vrar"><option value="">変更しない</option><option>N</option><option>R</option><option>RR</option><option>SR</option><option>SSR</option><option>UR</option></select>
<label>タイトル（空欄なら変更しない）</label><input id="a-vtitle"><label>再生回数（空欄なら変更しない）</label><input id="a-vviews" type="number"><button data-a="video" type="button">保存</button></details>
<details><summary>創作譜面を追加</summary><label>曲名</label><input id="a-ctitle"><label>作曲者</label><input id="a-ccomp"><label>難易度</label>
<select id="a-cdiff"><option>かんたん</option><option>ふつう</option><option>むずかしい</option><option>おに</option><option>裏おに</option></select>
<label>コンボ数</label><input id="a-ccombo" type="number"><label>zipファイルの場所（例：charts/song1.zip）</label><input id="a-czip"><label>動画のURL（https://〜）</label><input id="a-cvid">
<button data-a="chart" type="button">追加</button></details>
<p class="tkm" id="tkm"></p></div>`;
document.body.appendChild(P);
const $=i=>document.getElementById(i),msg=t=>{$("tkm").textContent=t};
const vid=u=>{const m=u.match(/(?:youtu\.be\/|shorts\/|v=)([A-Za-z0-9_-]{11})/);return m?m[1]:/^[A-Za-z0-9_-]{11}$/.test(u.trim())?u.trim():null};
async function open(){P.hidden=false;msg("");try{const s=await getDoc(doc(db,"site","stats")),d=s.data()||{};
  $("a-subs").value=d.subs||"";$("a-views").value=d.views||"";$("a-place").value=d.place||"";$("a-pnow").value=d.pnow??"";$("a-pgoal").value=d.pgoal??""}catch(e){}}
btn.onclick=async()=>{if(!adm){if(!user){try{const r=await signInWithPopup(auth,new GoogleAuthProvider());await check(r.user)}catch(e){alert("ログインできませんでした："+e.code);return}}
  if(!adm){alert("このアカウントは管理者ではありません");await signOut(auth);return}}open()};
$("tkx").onclick=()=>{P.hidden=true};$("tkout").onclick=async()=>{await signOut(auth);P.hidden=true};
const act={
  async stats(){const d={};for(const [k,i] of [["subs","a-subs"],["views","a-views"],["place","a-place"]])if($(i).value.trim())d[k]=$(i).value.trim();
    for(const [k,i] of [["pnow","a-pnow"],["pgoal","a-pgoal"]])if($(i).value!=="")d[k]=Number($(i).value);
    await setDoc(doc(db,"site","stats"),d,{merge:true})},
  async ach(){if(!$("a-atext").value.trim())throw new Error("内容を入力してください");
    await addDoc(collection(db,"ach"),{date:$("a-adate").value.trim(),text:$("a-atext").value.trim(),createdAt:serverTimestamp()});$("a-adate").value=$("a-atext").value=""},
  async video(){const u=$("a-vurl").value,id=vid(u);if(!id)throw new Error("動画IDを読み取れません");const d={};
    if($("a-vrar").value)d.rarity=$("a-vrar").value;if(/shorts\//.test(u))d.short=true;else if(/youtu\.be\/|v=/.test(u))d.short=false;
    if($("a-vtitle").value.trim())d.title=$("a-vtitle").value.trim();if($("a-vviews").value!=="")d.views=Number($("a-vviews").value);
    await setDoc(doc(db,"videos",id),d,{merge:true})},
  async chart(){const z=$("a-czip").value.trim(),v=$("a-cvid").value.trim();
    if(!$("a-ctitle").value.trim()||!/^(charts\/|https:\/\/)/.test(z))throw new Error("曲名と、charts/ か https:// で始まるzipの場所が必要です");
    if(v&&!/^https:\/\//.test(v))throw new Error("動画のURLはhttps://で始めてください");
    await addDoc(collection(db,"charts"),{title:$("a-ctitle").value.trim(),composer:$("a-ccomp").value.trim(),difficulty:$("a-cdiff").value,combo:Number($("a-ccombo").value)||0,zip:z,video:v,createdAt:serverTimestamp()});
    for(const i of ["a-ctitle","a-ccomp","a-ccombo","a-czip","a-cvid"])$(i).value=""}
};
P.querySelectorAll("[data-a]").forEach(b=>b.onclick=async()=>{try{await act[b.dataset.a]();msg("保存しました")}catch(e){msg("できませんでした："+(e.code||e.message))}});
