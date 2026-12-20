(function(){
  var st=document.createElement("style");
  st.textContent="body{background:radial-gradient(ellipse at 12% 8%,rgba(255,79,163,.14),transparent 46%),radial-gradient(ellipse at 90% 14%,rgba(182,107,255,.12),transparent 44%),radial-gradient(ellipse at 68% 96%,rgba(56,232,255,.11),transparent 46%),linear-gradient(#080a28,#161a58 58%,#2b1555) fixed!important}#tkbg{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}";
  document.head.appendChild(st);
  var cv=document.createElement("canvas");cv.id="tkbg";cv.setAttribute("aria-hidden","true");document.body.insertBefore(cv,document.body.firstChild);
  var cx=cv.getContext("2d"),W=0,H=0,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SP={
    heart:[".##.##.","#######","#######",".#####.","..###..","...#..."],
    gem:["...#...","..###..",".#####.","#######",".#####.","..###..","...#..."],
    star:["...#...","...#...","#######",".#####.","..###..",".##.##.","##...##"],
    coin:[".####.","######","##..##","##..##","######",".####."],
    inv:["..#.....#..","...#...#...","..#######..",".##.###.##.","###########","#.#######.#","#.#.....#.#","...##.##..."],
    pad:["..###..###..",".##########.","#####..#####","###.#..#.###","#####..#####",".##########."]
  },K=Object.keys(SP),C=["#ff4fa3","#38e8ff","#ffe14d","#5dff8f","#b66bff","#ff9f43"];
  var stars=[],items=[],shoot=[],nextShoot=0;
  function fit(){W=cv.width=innerWidth;H=cv.height=innerHeight;
    stars=[];for(var i=0;i<Math.round(W*H/5200);i++)stars.push({x:Math.random()*W|0,y:Math.random()*H|0,p:Math.random()*6.28,s:Math.random()<.18?3:2,z:.02+Math.random()*.08,c:Math.random()<.2?"#38e8ff":Math.random()<.15?"#ffe14d":"#fff"});
    items=[];for(var j=0;j<Math.max(14,Math.round(W/60));j++)items.push({k:K[j%K.length],x:Math.random()*W,y:Math.random()*H,v:.2+Math.random()*.45,d:(Math.random()-.5)*.4,s:4+(Math.random()*3|0),c:C[j%C.length],p:Math.random()*6.28})}
  function sprite(it,a){var m=SP[it.k],x0=it.x|0,y0=it.y|0;
    cx.globalAlpha=a*.35;cx.fillStyle="#000";for(var r=0;r<m.length;r++)for(var c=0;c<m[r].length;c++)if(m[r][c]==="#")cx.fillRect(x0+c*it.s+3,y0+r*it.s+3,it.s,it.s);
    cx.globalAlpha=a;cx.fillStyle=it.c;for(r=0;r<m.length;r++)for(c=0;c<m[r].length;c++)if(m[r][c]==="#")cx.fillRect(x0+c*it.s,y0+r*it.s,it.s,it.s)}
  function floor(t){
    var hy=H*.8,g=cx.createLinearGradient(0,hy-H*.18,0,hy);g.addColorStop(0,"rgba(255,79,163,0)");g.addColorStop(1,"rgba(255,79,163,.08)");cx.fillStyle=g;cx.fillRect(0,hy-H*.18,W,H*.18);
    var sr=Math.min(W,H)*.15,sg=cx.createLinearGradient(0,hy-sr*2,0,hy);sg.addColorStop(0,"#ffe14d");sg.addColorStop(1,"#ff4fa3");
    cx.save();cx.globalAlpha=.2;cx.fillStyle=sg;cx.beginPath();cx.arc(W/2,hy,sr,Math.PI,0);cx.fill();
    cx.globalCompositeOperation="destination-out";for(var k=1;k<6;k++){cx.fillRect(W/2-sr,hy-k*sr/6.2,sr*2,k*1.4)}cx.restore();
    cx.fillStyle="rgba(8,10,40,.85)";cx.fillRect(0,hy,W,H-hy);
    cx.strokeStyle="rgba(56,232,255,.16)";cx.lineWidth=1.5;cx.globalAlpha=1;
    for(var i=-16;i<=16;i++){cx.beginPath();cx.moveTo(W/2+i*8,hy);cx.lineTo(W/2+i*W/8,H);cx.stroke()}
    var off=reduce?0:(t/2600)%1;cx.strokeStyle="rgba(255,79,163,.16)";
    for(var j=0;j<9;j++){var u=(j+off)/9,y=hy+(H-hy)*u*u;cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}
  }
  function draw(t){
    cx.clearRect(0,0,W,H);cx.globalAlpha=1;floor(t);
    var sy=scrollY;
    stars.forEach(function(s){var y=((s.y-sy*s.z)%H+H)%H;cx.globalAlpha=.12+.4*(.5+.5*Math.sin(t/800+s.p));cx.fillStyle=s.c;cx.fillRect(s.x,y,s.s,s.s)});
    items.forEach(function(it){
      if(!reduce){it.y-=it.v;it.x+=it.d+Math.sin(t/1800+it.p)*.25;if(it.y<-80){it.y=H+30;it.x=Math.random()*W}}
      sprite(it,.2)});
    if(!reduce){
      if(t>nextShoot){nextShoot=t+2500+Math.random()*4000;shoot.push({x:Math.random()*W*.9,y:Math.random()*H*.4,vx:9+Math.random()*5,vy:4+Math.random()*3,l:0})}
      shoot=shoot.filter(function(s){s.x+=s.vx;s.y+=s.vy;s.l++;cx.globalAlpha=Math.max(0,.5-s.l/80);cx.strokeStyle="#fff";cx.lineWidth=2.5;cx.beginPath();cx.moveTo(s.x,s.y);cx.lineTo(s.x-s.vx*5,s.y-s.vy*5);cx.stroke();return s.l<40});
    }
    cx.globalAlpha=1;
    if(!reduce)requestAnimationFrame(draw);
  }
  fit();addEventListener("resize",function(){fit();if(reduce)draw(0)});
  requestAnimationFrame(draw);
})();
