const defaults={
  heroTitle:"이유연 유니티",heroSubtitle:"유연 커미션",intro:"유연이의 보송 발랄한 유니티를 구매하세요!",about:"유연이의 보송 발랄한 유니티를 만나보세요.",profileUrl:"/assets/uyeon-profile.jpeg",
  services:[{name:"1인 모션",description:"한 명의 캐릭터를 위한 유니티 모션",price:7000},{name:"2인 모션",description:"두 명이 함께하는 유니티 모션",price:13000},{name:"포토 유니티",description:"원하는 포즈 또는 오마카세 모두 가능",price:3000}],
  options:[{name:"포토 인원 추가",price:2500},{name:"섬네일 추가",price:2000},{name:"빠른 마감",price:4000},{name:"퀄리티업 (모션)",price:4000},{name:"퀄리티업 (포토)",price:3000}],
  discounts:["3만 원 이상 구매 시 3,000원 할인","모션 3개 이상 구매 시 섬네일 모두 무료 추가","포토 5인 이상 단체 주문 시 1명 무료"],
  works:[]
};
let data={...defaults};
const won=n=>Number(n).toLocaleString("ko-KR")+"원";
async function loadData(){try{const r=await fetch("/.netlify/functions/site-data");if(r.ok){const d=await r.json();data={...defaults,...d};}}catch(e){console.info("기본 콘텐츠를 표시합니다.");}}
function render(){
 document.title=(data.heroTitle||defaults.heroTitle)+" | COMMISSION";
 document.getElementById("heroTitle").textContent=data.heroTitle;document.getElementById("heroSubtitle").textContent=data.heroSubtitle;document.getElementById("introText").textContent=data.intro;document.getElementById("aboutText").textContent=data.about;
 const image=data.profileUrl||defaults.profileUrl;document.getElementById("heroImage").src=image;document.getElementById("profileImage").src=image;
 document.getElementById("servicesGrid").innerHTML=(data.services||[]).map(s=>`<article class="service-card"><h3>${esc(s.name)}</h3><p>${esc(s.description||"")}</p><div class="service-price">${s.price===""||s.price==null?"가격 문의":won(s.price)}</div></article>`).join("");
 document.getElementById("optionsList").innerHTML=(data.options||[]).map(o=>`<div class="option-item"><span>${esc(o.name)}</span><b>${o.price===""||o.price==null?"별도 문의":won(o.price)}</b></div>`).join("");
 document.getElementById("discountList").innerHTML=(data.discounts||[]).map(x=>`<li>${esc(x)}</li>`).join("");
 const works=data.works||[];document.getElementById("emptyWorks").hidden=works.length>0;
 document.getElementById("worksGrid").innerHTML=works.map((w,i)=>`<article class="work-card" data-index="${i}"><div class="work-thumb">${w.thumbnail?`<img src="${w.thumbnail}" alt="">`:'<span class="play-icon">▶</span>'}</div><div class="work-info"><h3>${esc(w.title)}</h3><p>${esc(w.description||"")}</p>${w.price!==""&&w.price!=null?`<div class="work-price">${won(w.price)}</div>`:""}</div></article>`).join("");
 document.querySelectorAll(".work-card").forEach(el=>el.addEventListener("click",()=>openWork(works[Number(el.dataset.index)])));
}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function embedUrl(url){if(!url)return "";try{const u=new URL(url);if(u.hostname.includes("youtu.be"))return "https://www.youtube.com/embed/"+u.pathname.slice(1);if(u.hostname.includes("youtube.com")){const id=u.searchParams.get("v")||u.pathname.split("/").filter(Boolean).pop();return "https://www.youtube.com/embed/"+id;}if(u.hostname.includes("vimeo.com"))return "https://player.vimeo.com/video/"+u.pathname.split("/").filter(Boolean).pop();}catch(e){}return url;}
function openWork(w){const modal=document.getElementById("workModal"),box=document.getElementById("modalContent");let media="";if(w.videoData)media=`<video class="modal-media" controls src="${w.videoData}"></video>`;else if(w.url){const src=embedUrl(w.url);media=src.includes("/embed/")||src.includes("player.vimeo.com")?`<iframe class="modal-media" style="height:390px;border:0" src="${src}" allowfullscreen></iframe>`:`<a class="btn primary" href="${esc(w.url)}" target="_blank" rel="noreferrer">영상 열기 ↗</a>`;}else if(w.thumbnail)media=`<img class="modal-media" src="${w.thumbnail}" alt="">`;box.innerHTML=`<span class="eyebrow">PORTFOLIO</span><h2>${esc(w.title)}</h2>${media}<p>${esc(w.description||"")}</p>${w.price!==""&&w.price!=null?`<div class="modal-price">${won(w.price)}</div>`:""}`;modal.showModal();}
document.querySelector(".modal-close").addEventListener("click",()=>document.getElementById("workModal").close());
document.getElementById("copyForm").addEventListener("click",async()=>{const t="제페토 아이디 :\\n구매할 상품 :\\n추가 구매할 옵션 :\\n결제방법 :\\n추가 원하는 항목 :";try{await navigator.clipboard.writeText(t);document.getElementById("copyStatus").textContent="신청 양식이 복사되었어요! 카카오톡에 붙여넣어 주세요 ☁";}catch(e){document.getElementById("copyStatus").textContent="복사 권한을 사용할 수 없어요. 양식을 직접 선택해 복사해 주세요."; }});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
(function snow(){const c=document.getElementById("snow"),ctx=c.getContext("2d");let flakes=[];function resize(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);flakes=Array.from({length:Math.min(65,Math.floor(innerWidth/15))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+0.6,s:Math.random()*.65+.25,w:Math.random()*1.2-.6}));}function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);ctx.fillStyle="rgba(180,185,198,.65)";flakes.forEach(f=>{ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=f.w;if(f.y>innerHeight+5){f.y=-5;f.x=Math.random()*innerWidth;}if(f.x>innerWidth+5)f.x=-5;if(f.x<-5)f.x=innerWidth+5;});requestAnimationFrame(draw);}addEventListener("resize",resize);resize();draw();})();
loadData().then(render);