// TJA parser + zip reader (shared by the game page and the admin console)
export const COURSE_NAMES={easy:"かんたん",normal:"ふつう",hard:"むずかしい",oni:"おに",edit:"裏おに"};
const CMAP={"0":"easy","1":"normal","2":"hard","3":"oni","4":"edit","ura":"edit"};
export const courseKey=v=>{v=String(v||"").trim().toLowerCase();if(CMAP[v])return CMAP[v];return COURSE_NAMES[v]?v:null};
export function decodeText(u8){try{return new TextDecoder("utf-8",{fatal:true}).decode(u8).replace(/^\uFEFF/,"")}catch(e){return new TextDecoder("shift_jis").decode(u8)}}

export function parseTJA(src){
  const raw=src.replace(/^\uFEFF/,"").split(/\r?\n/),G={},blocks=[];
  let props={},gp=null,inChart=false,chart=[],side=1;
  for(let ln of raw){
    ln=ln.trim();
    if(inChart){
      if(/^#END/i.test(ln)){if(side===1)blocks.push({props,lines:chart});inChart=false;chart=[];props=gp?{...gp}:{};continue}
      ln=ln.replace(/\/\/.*$/,"").trim();if(ln)chart.push(ln);continue}
    if(!ln||ln.startsWith("//"))continue;
    if(/^#START/i.test(ln)){inChart=true;side=/P2/i.test(ln)?2:1;chart=[];continue}
    const m=ln.match(/^([A-Za-z]+):(.*)$/);if(!m)continue;
    const k=m[1].toUpperCase(),v=m[2].trim();
    if(["COURSE","LEVEL","BALLOON","SCOREINIT","SCOREDIFF","SCOREMODE","STYLE"].includes(k)){if(k==="COURSE"&&!gp)gp={...props};props[k]=v}
    else G[k]=v;
  }
  const bpm0=parseFloat(G.BPM)||120;
  const out={title:G.TITLEJA||G.TITLE||"(無題)",subtitle:(G.SUBTITLEJA||G.SUBTITLE||"").replace(/^--/,""),bpm:bpm0,wave:G.WAVE||"",
    offset:parseFloat(G.OFFSET)||0,demostart:parseFloat(G.DEMOSTART)||0,songvol:G.SONGVOL!=null?parseFloat(G.SONGVOL):100,courses:[]};
  blocks.forEach((b,ci)=>{const c=build(b,ci,bpm0);if(c)out.courses.push(c)});
  out.mainBpm=out.courses.length?out.courses.slice().sort((a,b)=>b.total-a.total)[0].mainBpm:bpm0;
  return out;
}

function build(c,ci,bpm0){
  const P=c.props,key=courseKey(P.COURSE===undefined?"3":P.COURSE);if(!key)return null;
  let bpm=bpm0,scroll=1,mn=4,md=4,t=0,barOn=true,gs=null,pendM=null,branch=null,inB=false,tok=[],open=null,bi=0;
  const notes=[],bars=[],gogo=[],dur={};
  const bal=(P.BALLOON||"").split(",").map(n=>parseInt(n)).filter(n=>n>0);
  const vel=()=>Math.max(.01,bpm*scroll/60),adv=d=>{t+=d;dur[bpm]=(dur[bpm]||0)+d};
  function exec(cmd,arg){
    switch(cmd){
      case"BPMCHANGE":bpm=parseFloat(arg)||bpm;break;
      case"SCROLL":scroll=parseFloat(arg);if(isNaN(scroll))scroll=1;break;
      case"GOGOSTART":gs=t;break;
      case"GOGOEND":if(gs!=null){gogo.push([gs,t]);gs=null}break;
      case"DELAY":{t+=parseFloat(arg)||0;break}
      case"BARLINEOFF":barOn=false;break;
      case"BARLINEON":barOn=true;break;
    }
  }
  function place(ch){
    const v=vel();
    if(ch==="1"||ch==="A")notes.push({t,v,k:"don"});
    else if(ch==="2"||ch==="B")notes.push({t,v,k:"ka"});
    else if(ch==="3")notes.push({t,v,k:"don",big:true});
    else if(ch==="4")notes.push({t,v,k:"ka",big:true});
    else if(ch==="5"||ch==="6"){open={t,v,k:"roll",big:ch==="6"};notes.push(open)}
    else if(ch==="7"||ch==="9"){if(ch==="9"&&open&&open.kus){open.end=t;open=null;return}open={t,v,k:"balloon",need:bal[bi++]||5,kus:ch==="9"};notes.push(open)}
    else if(ch==="8"&&open){open.end=t;open=null}
  }
  function meas(){
    while(tok.length&&tok[0].cmd){const x=tok.shift();exec(x.cmd,x.arg)}
    const chars=tok.filter(x=>x.c!=null).length,beats=4*mn/md;
    if(barOn)bars.push({t,v:vel()});
    if(!chars){tok.forEach(x=>x.cmd&&exec(x.cmd,x.arg));adv(beats*60/bpm)}
    else{const per=beats/chars;for(const x of tok){if(x.cmd){exec(x.cmd,x.arg);continue}place(x.c);adv(per*60/bpm)}}
    tok=[];if(pendM){mn=pendM[0];md=pendM[1];pendM=null}
  }
  for(const ln of c.lines){
    if(ln[0]==="#"){
      const m=ln.match(/^#(\w+)\s*(.*)$/);if(!m)continue;const cmd=m[1].toUpperCase(),arg=m[2];
      if(cmd==="BRANCHSTART"){inB=true;branch=null;continue}
      if(cmd==="BRANCHEND"){inB=false;branch=null;continue}
      if(inB&&(cmd==="N"||cmd==="E"||cmd==="M")){branch=cmd;continue}
      if(inB&&branch&&branch!=="N")continue;
      if(cmd==="MEASURE"){const q=arg.match(/(\d+)\s*\/\s*(\d+)/);if(q){const v=[+q[1],+q[2]];if(tok.every(x=>x.cmd)){mn=v[0];md=v[1]}else pendM=v}continue}
      tok.push({cmd,arg});continue;
    }
    if(inB&&branch&&branch!=="N")continue;
    for(const ch of ln){if(ch===",")meas();else if(/\S/.test(ch))tok.push({c:ch})}
  }
  if(tok.some(x=>x.c!=null))meas();
  if(open){open.end=t}
  if(gs!=null)gogo.push([gs,t]);
  const total=notes.filter(n=>n.k==="don"||n.k==="ka").length;
  return{ci,key,name:COURSE_NAMES[key],level:parseInt(P.LEVEL)||0,balloon:bal,scoreInit:parseInt((P.SCOREINIT||"").split(",")[0])||0,
    scoreDiff:parseInt(P.SCOREDIFF)||0,notes,bars,gogo,total,length:t,mainBpm:(Object.keys(dur).sort((a,b)=>dur[b]-dur[a])[0]*1)||bpm0};
}

let jz=null;
export function loadJSZip(){
  if(window.JSZip)return Promise.resolve(window.JSZip);
  return jz||(jz=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";
    s.onload=()=>res(window.JSZip);s.onerror=()=>rej(new Error("zip読み込みライブラリを取得できませんでした"));document.head.appendChild(s)}));
}
export async function openZip(buf){
  const JSZip=await loadJSZip(),z=await JSZip.loadAsync(buf);
  const files=Object.values(z.files).filter(f=>!f.dir&&!/__MACOSX/.test(f.name));
  const tf=files.find(f=>/\.tja$/i.test(f.name));if(!tf)throw new Error("zipの中に .tja が見つかりません");
  const meta=parseTJA(decodeText(await tf.async("uint8array")));
  if(!meta.courses.length)throw new Error(".tja から譜面を読み取れませんでした");
  const base=n=>n.split("/").pop().toLowerCase();
  const af=files.find(f=>base(f.name)===meta.wave.toLowerCase())||files.find(f=>/\.(ogg|mp3|wav|m4a)$/i.test(f.name));
  return{meta,audio:af?await af.async("arraybuffer"):null,audioName:af?af.name:"",tjaName:tf.name};
}
