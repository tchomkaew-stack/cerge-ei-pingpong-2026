const SHEET_ID = "1tbDsjuuQhpLPLtzR5w14DlT-D1HK4slx4iFtcWjfhyI";
const HISTORY_SHEET_ID = "1hDaOmQ4qGgQzFaiSmHOM7B1YWUxh-t2zqoPojLTxhPI";
const ALLOWED = new Set(["Groups", "Schedule", "Results recording", "Standing", "Announcements", "Knockout"]);

const pingPongBackend = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if(url.pathname==="/api/availability"){
      const roster=["Andrej Kameništiak","Arman Kazemi","Artur Tymoshenko","Camilo Gomez","Caner Kilic","Ctirad Slavik","David Mora","Davit Asatryan","Duy Minh Do","Ella Sargsyan","Farhang Shirkhani","Filip Bobek","Filip Galla","Filip Matejka","Filip Pertold","Filipa Osorio","František Ježek","Gayane Baghumyan","Jakub Šichta","Jan Leher","Jonas Tomkin","José Gómez","Julie Chytilová","Marek Kapička","Martina Jakubův","Matous Vodenka","Maxi Guennewig","Michael Schulz","Michal Bauer","Morteza Nasiri","Nazar Rudyi","Saba Khizanishvili","Shafin Shabir","Shehzada G. Abbas","Stephanie Ettmeier","Stephanie Halamek","Tomas Haufer","Tomáš Konečný","Tomáš Pavela","Václav Jeřábek","Winnie Njoroge","Yaroslav Korobka"],weeks=["2027-01-04","2027-01-11","2027-01-18","2027-01-25","2027-02-01","2027-02-08","unsure"],deadline=Date.parse("2026-12-30T23:59:59+01:00");
      const reply=(data,status=200)=>Response.json(data,{status,headers:{"cache-control":"no-store"}});
      if(!env.AVAILABILITY)return reply({ok:false,error:"Survey temporarily unavailable."},503);
      try{
        if(request.method==="GET"){
          const listed=await env.AVAILABILITY.list({prefix:"player:"});
          const records=(await Promise.all(listed.keys.map(k=>env.AVAILABILITY.get(k.name,"json")))).filter(x=>x&&roster.includes(x.player)&&weeks.includes(x.week));
          return reply({ok:true,closed:Date.now()>deadline,total:roster.length,responses:records.length,cumulative:records.length>=5?weeks.slice(0,6).map(week=>({week,count:records.filter(x=>x.week!=="unsure"&&x.week<=week).length})):[]});
        }
        if(request.method!=="POST")return reply({ok:false,error:"Method not allowed."},405);
        if(Date.now()>deadline)return reply({ok:false,error:"Survey closed."},403);
        if(request.headers.get("origin")!==url.origin)return reply({ok:false,error:"Invalid origin."},403);
        const raw=await request.text();if(raw.length>2500)return reply({ok:false,error:"Submission too large."},413);
        const d=JSON.parse(raw);
        if(!d||!roster.includes(d.player)||!weeks.includes(d.week)||typeof d.note!=="string"||d.note.length>400)return reply({ok:false,error:"Please choose your name and availability."},400);
        await env.AVAILABILITY.put("player:"+d.player,JSON.stringify({player:d.player,week:d.week,note:d.note.trim(),updatedAt:new Date().toISOString()}));return reply({ok:true});
      }catch{return reply({ok:false,error:"Could not process availability. Please try again."},400)}
    }
    if (url.pathname === "/api/health") {
      return new Response("ok", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    // Direct scoring is enabled only after the organizer provisions an
    // authorized Apps Script URL and shared secret in Pages.
    if (["/api/submit-score","/api/reschedule"].includes(url.pathname) && request.method === "POST") {
      return Response.json({ok:false,error:"Group stage closed on 18 December."},{status:409});
    }
    if (url.pathname === "/api/score-status" && request.method === "GET") {
      const configured = Boolean(env.SCORE_WRITE_URL && env.SCORE_WRITE_SECRET);
      return Response.json({ enabled: false }, { headers: { "cache-control": "no-store" } });
    }

    // Same trusted server-to-server bridge as score recording. No player PIN.
    if (url.pathname === "/api/reschedule" && request.method === "POST") {
      if (!env.SCORE_WRITE_URL || !env.SCORE_WRITE_SECRET)
        return Response.json({ok:false,error:"Schedule editing has not been connected yet."},{status:503});
      const origin=request.headers.get("origin");
      if(origin && origin!==url.origin)
        return Response.json({ok:false,error:"Invalid origin"},{status:403});
      if((Number(request.headers.get("content-length"))||0)>2000)
        return Response.json({ok:false,error:"Submission too large"},{status:413});
      try{
        const input=await request.json();
        if(!input || typeof input!=="object" || Array.isArray(input) ||
           !/^[A-G]$/.test(input.group) || typeof input.p1!=="string" ||
           typeof input.p2!=="string" || !input.p1.trim() || !input.p2.trim() ||
           input.p1.length>100 || input.p2.length>100 ||
           typeof input.date!=="string" || typeof input.time!=="string" ||
           !/^20\d{2}-\d{2}-\d{2}$/.test(input.date) ||
           !/^([01]\d|2[0-3]):[0-5]\d$/.test(input.time))
          return Response.json({ok:false,error:"Choose a match, date, and time."},{status:400});
        const target=String(env.SCORE_WRITE_URL);
        if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(target))
          throw Error("Invalid write endpoint");
        const upstream=await fetch(target,{
          method:"POST",headers:{"content-type":"text/plain;charset=UTF-8"},
          body:JSON.stringify({secret:String(env.SCORE_WRITE_SECRET),action:"reschedule",
            group:input.group,p1:input.p1,p2:input.p2,date:input.date,time:input.time}),
          redirect:"follow"
        });
        const raw=await upstream.text();
        let data;
        try{data=JSON.parse(raw)}catch{throw Error("Google Sheets returned an unexpected response. The Apps Script may need redeployment.");}
        if(!upstream.ok||!data.ok)
          return Response.json({ok:false,error:data.error||"Could not save the new time."},{status:upstream.ok?400:502});
        return Response.json({ok:true,date:data.date,time:data.time,auditLogged:data.auditLogged,
          auditWarning:data.auditWarning||""},{headers:{"cache-control":"no-store"}});
      }catch(err){
        return Response.json({ok:false,error:String(err.message||err)},{status:400});
      }
    }

    if (url.pathname === "/api/submit-score" && request.method === "POST") {
      const configured = Boolean(env.SCORE_WRITE_URL && env.SCORE_WRITE_SECRET);
      if (!configured) return Response.json({ ok: false, error: "Direct score entry has not been connected yet. Please use Google Sheets." }, { status: 503 });
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return Response.json({ ok: false, error: "Invalid origin" }, { status: 403 });
      if ((Number(request.headers.get("content-length")) || 0) > 5000) return Response.json({ ok: false, error: "Submission too large" }, { status: 413 });
      try {
        const input = await request.json();
        if (!input || typeof input !== "object" || Array.isArray(input) ||
            !/^[A-G]$/.test(input.group) || typeof input.p1 !== "string" ||
            typeof input.p2 !== "string" || input.p1.length > 100 || input.p2.length > 100) {
          return Response.json({ ok: false, error: "Invalid match." }, { status: 400 });
        }
        if (input.forfeit !== true && input.forfeit !== false) return Response.json({ok:false,error:"Invalid result type."},{status:400});
        const forfeit = input.forfeit === true;
        if (forfeit) {
          if (typeof input.winner !== "string" ||
              ![input.p1, input.p2].includes(input.winner) ||
              (input.scores && input.scores.length)) {
            return Response.json({ ok: false, error: "Choose a valid forfeit winner; do not enter game scores." }, { status: 400 });
          }
        } else if (!Array.isArray(input.scores) || input.scores.length < 3 || input.scores.length > 5 ||
            input.scores.some(s => !Array.isArray(s) || s.length !== 2 ||
              s.some(n => !Number.isInteger(n) || n < 0 || n > 99))) {
          return Response.json({ ok: false, error: "Invalid game scores." }, { status: 400 });
        }
        if (!forfeit) {
          let a=0,b=0;
          for (const pair of input.scores) {
            if (a===3 || b===3) return Response.json({ok:false,error:"Do not enter games after the match is won."},{status:400});
            const [x,y]=pair;
            if (Math.max(x,y)<11 || Math.abs(x-y)<2 ||
                (Math.max(x,y)>11 && Math.abs(x-y)!==2))
              return Response.json({ok:false,error:"Each game must be won by two points, starting at 11."},{status:400});
            if(x>y)a++;else b++;
          }
          if(Math.max(a,b)!==3) return Response.json({ok:false,error:"The winner must win three games."},{status:400});
        }
        const target = String(env.SCORE_WRITE_URL);
        if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(target)) throw Error("Invalid write endpoint");
        const upstream = await fetch(target, {
          method: "POST",
          headers: { "content-type": "text/plain;charset=UTF-8" },
          body: JSON.stringify({
            secret: String(env.SCORE_WRITE_SECRET),
            group: input.group, p1: input.p1, p2: input.p2, forfeit,
            winner: forfeit ? input.winner : undefined,
            scores: forfeit ? [] : input.scores
          }),
          redirect: "follow"
        });
        const text = await upstream.text();
        let result;
        try { result = JSON.parse(text); } catch { throw Error("Google Sheets write endpoint returned an unexpected response"); }
        if (!upstream.ok || !result.ok) {
          return Response.json({ ok: false, error: result.error || "Google Sheets could not save the match." }, { status: upstream.ok ? 400 : 502 });
        }
        return Response.json({ ok: true, winner: result.winner, setScore: result.setScore, forfeit: Boolean(result.forfeit), auditLogged: result.auditLogged, auditWarning: result.auditWarning || "" }, { headers: { "cache-control": "no-store" } });
      } catch (e) {
        return Response.json({ ok: false, error: String(e.message || e) }, { status: 400 });
      }
    }

    if (url.pathname === "/api/all-time-history") {
      const googleUrl =
        "https://docs.google.com/spreadsheets/d/" + HISTORY_SHEET_ID +
        "/gviz/tq?tqx=out:csv&_=" + Date.now();
      try {
        const upstream = await fetch(googleUrl, { cache: "no-store", headers: { "User-Agent": "Mozilla/5.0", "Cache-Control": "no-cache" } });
        const body = await upstream.text();
        const ct = upstream.headers.get("content-type") || "";
        if (!upstream.ok) return new Response("Historical Google Sheet returned HTTP " + upstream.status, { status: 502 });
        if (body.trim().startsWith("<") || ct.includes("text/html"))
          return new Response("Historical Google Sheet is not anonymously readable.", { status: 502 });
        return new Response(body, {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "cache-control": "no-store, max-age=0",
            "x-tournament-source": "2025-history"
          }
        });
      } catch {
        return new Response("Could not reach the historical Google Sheet", { status: 502 });
      }
    }

    if (url.pathname === "/api/sheet") {
      const sheet = url.searchParams.get("sheet") || "";
      if (!ALLOWED.has(sheet)) return new Response("Invalid sheet", { status: 400 });

      const googleUrl =
        "https://docs.google.com/spreadsheets/d/" + SHEET_ID +
        "/gviz/tq?tqx=out:csv&sheet=" + encodeURIComponent(sheet) +
        "&_=" + Date.now();

      try {
        const upstream = await fetch(googleUrl, { cache: "no-store", headers: { "User-Agent": "Mozilla/5.0", "Cache-Control": "no-cache" } });
        const body = await upstream.text();
        const ct = upstream.headers.get("content-type") || "";

        if (!upstream.ok) {
          return new Response("Google Sheets returned HTTP " + upstream.status, { status: 502 });
        }

        if (body.trim().startsWith("<") || ct.includes("text/html")) {
          return new Response("Google Sheet is not anonymously readable.", { status: 502 });
        }

        return new Response(body, {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "cache-control": "no-store, max-age=0",
            "x-tournament-source": "live-google-sheet"
          }
        });
      } catch {
        return new Response("Could not reach Google Sheets", { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};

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
// Use the original backend directly, sharing the existing Sheet and KV storage.
if(["/api/health","/api/sheet","/api/score-status","/api/submit-score","/api/reschedule","/api/all-time-history","/api/availability"].includes(u.pathname)){
 return await pingPongBackend.fetch(request,env);
}
if(u.pathname==="/pingpong")return Response.redirect(u.origin+"/pingpong/"+u.search,308);
if(u.pathname==="/pingpong/"&&env.PINGPONG_INTEGRATED!=="yes"&&u.searchParams.get("preview")!=="1")return Response.redirect(OLD+"/",302);

return env.ASSETS.fetch(request);
}catch(e){return reply({ok:false,error:"The service could not complete your request. Please try again or contact the organizer."},500)}
}};