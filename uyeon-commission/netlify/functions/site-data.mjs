import { getStore } from "@netlify/blobs";

const store = getStore("uyeon-commission-content");
const defaults = {
  heroTitle:"이유연 유니티", heroSubtitle:"유연 커미션",
  intro:"유연이의 보송 발랄한 유니티를 구매하세요!",
  about:"유연이의 보송 발랄한 유니티를 만나보세요.",
  profileUrl:"/assets/uyeon-profile.jpeg",
  services:[{name:"1인 모션",description:"한 명의 캐릭터를 위한 유니티 모션",price:7000},{name:"2인 모션",description:"두 명이 함께하는 유니티 모션",price:13000},{name:"포토 유니티",description:"원하는 포즈 또는 오마카세",price:3000}],
  options:[{name:"포토 인원 추가",price:2500},{name:"섬네일 추가",price:2000},{name:"빠른 마감",price:4000},{name:"퀄리티업 (모션)",price:4000},{name:"퀄리티업 (포토)",price:3000}],
  discounts:["3만 원 이상 구매 시 3,000원 할인","모션 3개 이상 구매 시 섬네일 모두 무료 추가","포토 5인 이상 단체 주문 시 1명 무료"], works:[]
};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
export default async (req) => {
  try {
    if(req.method==="GET"){const saved=await store.get("content",{type:"json"});return json(saved||defaults);}
    if(req.method!=="POST"&&req.method!=="PUT")return json({error:"Method not allowed"},405);
    const body=await req.json();
    const expected=process.env.ADMIN_PASSWORD;
    if(!expected)return json({error:"Netlify 환경 변수 ADMIN_PASSWORD를 먼저 설정해 주세요."},503);
    if(req.headers.get("x-admin-password")!==expected)return json({error:"Unauthorized"},401);
    if(req.method==="POST"&&body.action==="login"){const saved=await store.get("content",{type:"json"});return json({ok:true,content:saved||defaults});}
    if(req.method==="PUT"&&body.content&&typeof body.content==="object"){
      const raw=JSON.stringify(body.content);
      if(raw.length>18*1024*1024)return json({error:"저장 데이터가 너무 큽니다. 동영상은 외부 링크를 사용해 주세요."},413);
      await store.setJSON("content",body.content);
      return json({ok:true});
    }
    return json({error:"잘못된 요청입니다."},400);
  } catch(e) { return json({error:"서버 오류가 발생했습니다."},500); }
};