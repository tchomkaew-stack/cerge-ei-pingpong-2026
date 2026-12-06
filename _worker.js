const OLD="https://cerge-ei-pingpong-2026.pages.dev";
const SPORTS=["badminton","chess"],ROLES=["Student","Faculty","Staff","Alumni","Other CERGE-EI community member"],LEVELS=["Beginner","Casual","Intermediate","Advanced","Prefer not to say"],PERIODS=[...Array.from({length:5},(_,i)=>[1,2,3].map(j=>(i+2)+"-"+j)).flat(),"unsure"],DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun","Unsure"],TIMES=["09:00–12:00","12:00–14:00","14:00–17:00","17:00–19:00","After 19:00","Unsure"],FORMATS={badminton:["No preference","Singles","Doubles","Both"],chess:["No preference","Blitz","Rapid","Classical","Not familiar with time controls"]},DEADLINE=Date.parse("2027-01-15T23:59:59+01:00");
const reply=(data,status=200)=>Response.json(data,{status,headers:{"cache-control":"no-store","x-content-type-options":"nosniff"}});
const norm=s=>typeof s==="string"?s.normalize("NFKC").trim().replace(/\s+/g," "):"";
const nameKey=s=>norm(s).toLocaleLowerCase("en");
const emailKey=s=>norm(s).toLowerCase();
const validEmail=s=>s.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const allowed=(arr,vals)=>Array.isArray(arr)&&arr.length>0&&arr.length<=vals.length&&arr.every(x=>vals.includes(x));
const unique=a=>[...new Set(a)];
function unpack(r){const p=JSON.parse(r.preferences);return {...r,periods:JSON.parse(r.periods),days:JSON.parse(r.days),times:JSON.parse(r.times),format:p.format,equipment:p.equipment,extra:p.extra,preferences:undefined}}
async function json(request){const t=await request.text();if(t.length>9000)throw Error("Submission too large.");return JSON.parse(t)}
async function eq(a,b){const encoder=new TextEncoder();const h=async x=>new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(x)));const x=await h(a),y=await h(b);let diff=0;for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0}
export default {async fetch(request,env){const u=new URL(request.url);
try{
if(u.pathname==="/api/registrations"){
 if(!env.REGISTRATIONS)return reply({ok:false,error:"Registration is temporarily unavailable."},503);
 if(request.method==="GET"){const sport=u.searchParams.get("sport");if(!SPORTS.includes(sport))return reply({ok:false,error:"Unknown sport."},400);const {results}=await env.REGISTRATIONS.prepare("SELECT name,periods FROM registrations WHERE sport=? AND active=1 ORDER BY name COLLATE NOCASE").bind(sport).all();const counts={};if(results.length>=5)results.forEach(r=>JSON.parse(r.periods).forEach(p=>counts[p]=(counts[p]||0)+1));return reply({ok:true,count:results.length,names:results.map(r=>r.name),availability:results.length>=5?counts:null,closed:Date.now()>DEADLINE})}
 if(request.method!=="POST")return reply({ok:false,error:"Method not allowed."},405);
 if(request.headers.get("origin")!==u.origin)return reply({ok:false,error:"Invalid origin."},403);
 if(Date.now()>DEADLINE)return reply({ok:false,error:"Registration is closed."},403);
 const d=await json(request),sport=d.sport,mode=d.mode,name=norm(d.name),email=emailKey(d.email),key=nameKey(name);
 if(!SPORTS.includes(sport)||!["register","update","withdraw"].includes(mode)||name.length<2||name.length>100||!validEmail(email))return reply({ok:false,error:"Enter a valid name and contact email."},400);
 const now=new Date().toISOString();
 if(mode==="withdraw"){const r=await env.REGISTRATIONS.prepare("UPDATE registrations SET active=0,updated=? WHERE sport=? AND name_key=? AND email=? AND active=1").bind(now,sport,key,email).run();if(!r.meta.changes)return reply({ok:false,error:"No matching active registration. Check the name and contact email."},404);return reply({ok:true,message:"Your registration has been withdrawn."})}
 const nextEmail=d.newEmail?emailKey(d.newEmail):email;
 if(!validEmail(nextEmail)||!ROLES.includes(d.role)||!LEVELS.includes(d.level)||!allowed(d.periods,PERIODS)||!allowed(d.days,DAYS)||!allowed(d.times,TIMES)||!FORMATS[sport].includes(d.format)||!["Yes","No","Not sure"].includes(d.equipment)||typeof d.extra!=="string"||d.extra.length>100||typeof d.note!=="string"||d.note.length>600||d.commit!==true)return reply({ok:false,error:"Please complete all required fields and confirm your commitment."},400);
 const values=[name,nextEmail,d.role,d.level,JSON.stringify(unique(d.periods)),JSON.stringify(unique(d.days)),JSON.stringify(unique(d.times)),JSON.stringify({format:d.format,equipment:d.equipment,extra:d.extra.trim()}),d.note.trim(),now];
 if(mode==="register"){const r=await env.REGISTRATIONS.prepare("INSERT INTO registrations (name,email,role,level,periods,days,times,preferences,note,updated,sport,name_key,active) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1) ON CONFLICT(sport,name_key) DO NOTHING").bind(...values,sport,key).run();if(!r.meta.changes)return reply({ok:false,error:"This name is already registered. Use Update (or contact the organizer if you share a name)."},409);return reply({ok:true,message:"Registration confirmed! You can update or withdraw before 15 January."})}
 const r=await env.REGISTRATIONS.prepare("UPDATE registrations SET name=?,email=?,role=?,level=?,periods=?,days=?,times=?,preferences=?,note=?,updated=?,active=1 WHERE sport=? AND name_key=? AND email=?").bind(...values,sport,key,email).run();if(!r.meta.changes)return reply({ok:false,error:"No matching registration. Check your original name and contact email."},404);return reply({ok:true,message:"Your registration has been updated and confirmed."})
}
if(u.pathname==="/api/organizer"){
 if(request.method!=="POST"||request.headers.get("origin")!==u.origin)return reply({ok:false,error:"Access denied."},403);
 if(!env.ORGANIZER_PASSWORD)return reply({ok:false,error:"Organizer access has not been configured."},503);
 const d=await json(request);if(typeof d.password!=="string"||d.password.length>256||!await eq(d.password,env.ORGANIZER_PASSWORD))return reply({ok:false,error:"Incorrect organizer password."},401);
 if(d.sport==="pingpong"&&d.mode==="list"){if(!env.PINGPONG_AVAILABILITY)return reply({ok:false,error:"Ping pong availability unavailable."},503);const list=await env.PINGPONG_AVAILABILITY.list({prefix:"player:"});const rows=(await Promise.all(list.keys.map(k=>env.PINGPONG_AVAILABILITY.get(k.name,"json")))).filter(Boolean);return reply({ok:true,rows})}
 if(!SPORTS.includes(d.sport))return reply({ok:false,error:"Unknown sport."},400);
 if(d.mode==="status"){if(typeof d.nameKey!=="string"||typeof d.active!=="boolean")return reply({ok:false,error:"Invalid status."},400);const r=await env.REGISTRATIONS.prepare("UPDATE registrations SET active=?,updated=? WHERE sport=? AND name_key=?").bind(d.active?1:0,new Date().toISOString(),d.sport,d.nameKey).run();return reply({ok:!!r.meta.changes,error:r.meta.changes?undefined:"Registration not found."},r.meta.changes?200:404)}
 if(d.mode!=="list")return reply({ok:false,error:"Invalid action."},400);
 const {results}=await env.REGISTRATIONS.prepare("SELECT * FROM registrations WHERE sport=? ORDER BY name COLLATE NOCASE").bind(d.sport).all();return reply({ok:true,rows:results.map(unpack)})
}
if(["/api/health","/api/sheet","/api/score-status","/api/submit-score","/api/reschedule","/api/all-time-history","/api/availability"].includes(u.pathname)){
 if(request.method!=="GET"&&request.headers.get("origin")!==u.origin)return reply({ok:false,error:"Invalid origin."},403);
 const headers=new Headers(request.headers);headers.delete("cookie");headers.delete("authorization");headers.delete("host");if(request.method!=="GET")headers.set("origin",OLD);
 return fetch(OLD+u.pathname+u.search,{method:request.method,headers,body:["GET","HEAD"].includes(request.method)?undefined:await request.arrayBuffer(),redirect:"error"});
}
if(u.pathname==="/pingpong")return Response.redirect(u.origin+"/pingpong/",308);
return env.ASSETS.fetch(request);
}catch(e){return reply({ok:false,error:"The service could not complete your request. Please try again or contact the organizer."},500)}
}};