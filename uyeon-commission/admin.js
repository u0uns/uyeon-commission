let content=null,password=sessionStorage.getItem("uyeonAdminPass")||"";
const $=id=>document.getElementById(id);
const fallback={heroTitle:"이유연 유니티",heroSubtitle:"유연 커미션",intro:"유연이의 보송 발랄한 유니티를 구매하세요!",about:"유연이의 보송 발랄한 유니티를 만나보세요.",profileUrl:"/assets/uyeon-profile.jpeg",services:[{name:"1인 모션",description:"한 명의 캐릭터를 위한 유니티 모션",price:7000},{name:"2인 모션",description:"두 명이 함께하는 유니티 모션",price:13000},{name:"포토 유니티",description:"원하는 포즈 또는 오마카세",price:3000}],options:[{name:"포토 인원 추가",price:2500},{name:"섬네일 추가",price:2000},{name:"빠른 마감",price:4000},{name:"퀄리티업 (모션)",price:4000},{name:"퀄리티업 (포토)",price:3000}],discounts:["3만 원 이상 구매 시 3,000원 할인","모션 3개 이상 구매 시 섬네일 모두 무료 추가","포토 5인 이상 단체 주문 시 1명 무료"],works:[]};
async function api(method,body){const r=await fetch("/.netlify/functions/site-data",{method,headers:{"Content-Type":"application/json","x-admin-password":password},body:body?JSON.stringify(body):undefined});let d={};try{d=await r.json()}catch(e){}if(!r.ok)throw new Error(d.error||"요청을 처리하지 못했어요.");return d;}
$("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  password = $("adminPassword").value;

  try {
    const d = await api("POST", { action: "login" });
    sessionStorage.setItem("uyeonAdminPass", password);
    content = d.content || fallback;
    showDashboard();
  } catch (err) {
    $("loginError").textContent = err.message || "로그인 실패";
  }
});
async function load(){if(!password)return;try{const d=await api("POST",{action:"login"});content=d.content||fallback;showDashboard();}catch(e){sessionStorage.removeItem("uyeonAdminPass");password="";}}
function showDashboard(){$("loginPanel").hidden=true;$("dashboard").hidden=false;fillForms();renderWorks();renderPrices();}
$("logout").addEventListener("click",()=>{sessionStorage.removeItem("uyeonAdminPass");password="";$("dashboard").hidden=true;$("loginPanel").hidden=false;});
document.querySelectorAll(".admin-tabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".admin-tabs button").forEach(x=>x.classList.toggle("active",x===b));["worksTab","servicesTab","siteTab"].forEach(id=>$(id).hidden=id!==b.dataset.tab);}));
function msg(t){$("saveMessage").textContent=t;setTimeout(()=>$("saveMessage").textContent="",3500);}
async function save(){await api("PUT",{content});msg("저장 완료! 홈페이지에 변경 사항이 반영됐어요.");}
function fillForms(){ $("editHeroTitle").value=content.heroTitle||"";$("editHeroSubtitle").value=content.heroSubtitle||"";$("editIntro").value=content.intro||"";$("editAbout").value=content.about||"";$("editDiscounts").value=(content.discounts||[]).join("\\n");$("editProfileUrl").value=content.profileUrl||"";}
function renderWorks(){$("adminWorks").innerHTML=(content.works||[]).map((w,i)=>`<div class="admin-row"><img src="${w.thumbnail||"/assets/uyeon-profile.jpeg"}" alt=""><div class="row-copy"><b>${safe(w.title)}</b><small>${w.price!==""&&w.price!=null?Number(w.price).toLocaleString("ko-KR")+"원":"가격 미표시"}</small></div><button data-edit="${i}">수정</button><button data-delete="${i}">삭제</button></div>`).join("")||"<p>등록된 작품이 없습니다.</p>";document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editWork(+b.dataset.edit));document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteWork(+b.dataset.delete));}
function safe(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function editWork(i){const w=content.works[i];$("workId").value=i;$("workTitle").value=w.title;$("workDescription").value=w.description||"";$("workUrl").value=w.url||"";$("workThumbUrl").value=w.thumbnail||"";$("workPrice").value=w.price??"";$("workVideoFile").value="";$("workThumbFile").value="";window.scrollTo({top:0,behavior:"smooth"});}
function fileData(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});}
$("workForm").addEventListener("submit",async e=>{e.preventDefault();try{const i=$("workId").value;let old=i!==""?content.works[+i]:{};let thumbnail=$("workThumbUrl").value||old.thumbnail||"";let videoData=old.videoData||"";const tf=$("workThumbFile").files[0],vf=$("workVideoFile").files[0];if(tf){if(tf.size>4*1024*1024)throw Error("썸네일은 4MB 이하 파일을 선택해 주세요.");thumbnail=await fileData(tf);}if(vf){if(vf.size>12*1024*1024)throw Error("동영상 파일은 12MB 이하로 선택해 주세요. 큰 영상은 YouTube/Vimeo 링크를 사용해 주세요.");videoData=await fileData(vf);}const item={id:old.id||Date.now().toString(),title:$("workTitle").value.trim(),description:$("workDescription").value.trim(),url:$("workUrl").value.trim(),thumbnail,videoData,price:$("workPrice").value};if(!item.title)throw Error("작품 제목을 입력해 주세요.");if(i==="")content.works.push(item);else content.works[+i]=item;await save();renderWorks();$("workForm").reset();$("workId").value="";}catch(err){msg(err.message);}});
$("resetWork").onclick=()=>{$("workForm").reset();$("workId").value="";};
async function deleteWork(i){if(!confirm("이 작품을 삭제할까요?"))return;content.works.splice(i,1);await save();renderWorks();}
function renderPrices(){const groups=[["상품",content.services],["추가 옵션",content.options]];$("adminServices").innerHTML=groups.map(([title,arr],g)=>`<h3>${title}</h3>`+arr.map((x,i)=>`<div class="price-edit-row"><span>${safe(x.name)}</span><input type="number" min="0" data-price-group="${g}" data-price-index="${i}" value="${x.price??""}" placeholder="가격 없음"></div>`).join("")).join("");}
$("savePrices").onclick=async()=>{document.querySelectorAll("[data-price-group]").forEach(el=>{const arr=el.dataset.priceGroup==="0"?content.services:content.options;arr[+el.dataset.priceIndex].price=el.value===""?"":Number(el.value);});try{await save();}catch(e){msg(e.message);}};
$("siteForm").addEventListener("submit",async e=>{e.preventDefault();content.heroTitle=$("editHeroTitle").value;content.heroSubtitle=$("editHeroSubtitle").value;content.intro=$("editIntro").value;content.about=$("editAbout").value;content.discounts=$("editDiscounts").value.split("\\n").map(x=>x.trim()).filter(Boolean);content.profileUrl=$("editProfileUrl").value.trim()||"/assets/uyeon-profile.jpeg";try{await save();}catch(err){msg(err.message);}});
load();
