let cached=null;
let pending=null;
async function load(){
 const key=process.env.YOUTUBE_API_KEY;
 if(!key)throw Error('Missing configuration');
 const url=new URL('https://www.googleapis.com/youtube/v3/channels');
 url.search=new URLSearchParams({part:'statistics',forHandle:'@joelsgospelinspirations',key}).toString();
 const res=await fetch(url,{signal:AbortSignal.timeout(8000)});
 if(!res.ok)throw Error('Upstream unavailable');
 const data=await res.json();
 const stats=data.items?.[0]?.statistics;
 const count=Number(stats?.subscriberCount);
 if(!stats||stats.hiddenSubscriberCount||!Number.isSafeInteger(count)||count<=0)throw Error('Count unavailable');
 return cached={count,updatedAt:new Date().toISOString(),expires:Date.now()+300000};
}
export const handler=async(event)=>{
 const reply=(statusCode,body,cache)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':cache},body:JSON.stringify(body)});
 if(event.httpMethod!=='GET')return reply(405,{ok:false},'no-store');
 try{
 if(!cached||cached.expires<=Date.now()){
 if(!pending)pending=load().finally(()=>{pending=null});
 await pending;
 }
 return reply(200,{ok:true,count:cached.count,updatedAt:cached.updatedAt},'public, max-age=60, s-maxage=300, stale-while-revalidate=60');
 }catch{
 if(cached)return reply(200,{ok:true,count:cached.count,updatedAt:cached.updatedAt,stale:true},'public, max-age=30');
 return reply(503,{ok:false},'no-store');
 }
};
