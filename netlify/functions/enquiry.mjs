export const handler = async (event) => {
 const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
 if(event.httpMethod!=='POST')return reply(405,{ok:false});
 try{
 if((event.body||'').length>18000)return reply(413,{ok:false});
 const data=JSON.parse(event.body||'{}');
 if(data.website)return reply(400,{ok:false});
 const limits={name:120,email:254,company:150,service:100,budget:100,timeline:100,details:3000};
 const clean={};for(const [key,max] of Object.entries(limits)){clean[key]=typeof data[key]==='string'?data[key].trim().slice(0,max):'';}
 if(!clean.name||!/^\S+@\S+\.\S+$/.test(clean.email)||!clean.details||!['Creative production','Content strategy & SEO','Both','Other'].includes(clean.service))return reply(400,{ok:false});
 const url=process.env.SHEETS_WEBHOOK_URL,secret=process.env.SHEETS_WEBHOOK_SECRET;
 if(!url||!secret)return reply(503,{ok:false});
 const result=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...clean,secret}),signal:AbortSignal.timeout(15000)});
 const payload=await result.json();if(!result.ok||payload.ok!==true)return reply(502,{ok:false});
 return reply(200,{ok:true});
 }catch{return reply(502,{ok:false});}
};
// Contact integration configuration refreshed for deploy-preview verification.
