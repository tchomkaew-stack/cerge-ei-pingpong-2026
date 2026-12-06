const SHEET_ID="1tbDsjuuQhpLPLtzR5w14DlT-D1HK4slx4iFtcWjfhyI";
const state={groups:[],schedule:[],results:[],standings:[],announcements:[],knockout:[],historicalResults:[]};
const FALLBACK_ANNOUNCEMENTS=[{
  id:"group-stage-best-of-five-2026-11-02",
  title:"Rule clarification — group stage is best of 5",
  message:"Group-stage matches are best of five games (first to 3 games), with each game played to 11 points. The Rules page has been corrected.",
  link:"rules",
  start:"2026-11-02T17:20:00+01:00",
  expiry:"2026-11-09T23:59:00+01:00"
},{
  id:"academic-priority-nov-2026",
  title:"Academic weeks ahead",
  message:"Midterm Weeks (2–13 Nov) and DPW/State Doctoral Exams Week (23–27 Nov) are coming up. Please reschedule matches as needed to avoid academic distractions.",
  link:"schedule",
  start:"2026-10-31T00:00:00+01:00",
  expiry:"2026-11-27T23:59:00+01:00"
}];
const SEEN_NOTICES_KEY="cerge_pingpong_seen_announcements_v2";
const LEGACY_SEEN_NOTICES_KEY="cerge_pingpong_seen_announcements_v1";
const FALLBACK_SCHEDULE=`1|2026-11-03|14:30|C|Marek Kapička|Michael Schulz
1|2026-11-03|15:15|B|Ctirad Slavik|Filip Galla
1|2026-11-03|16:00|A|Stephanie Ettmeier|Nazar Rudyi
1|2026-11-03|12:00|E|Gayane Baghumyan|Shafin Shabir
1|2026-11-03|16:45|F|Tomáš Pavela|Winnie Njoroge
1|2026-11-03|17:30|G|Arman Kazemi|Duy Minh Do
1|2026-11-03|18:15|A|Stephanie Halamek|Morteza Nasiri
1|2026-11-04|09:00|B|Jonas Tomkin|Filipa Osorio
1|2026-11-04|10:00|F|Filip Matejka|Saba Khizanishvili
1|2026-11-04|11:00|G|Maxi Guennewig|José Gómez
1|2026-11-04|12:00|B|Davit Asatryan|Camilo Gomez
1|2026-11-04|13:00|D|Michal Bauer|Farhang Shirkhani
1|2026-11-04|16:00|C|František Ježek|Andrej Kameništiak
1|2026-11-04|17:00|E|Filip Pertold|Matous Vodenka
1|2026-11-05|09:00|D|Artur Tymoshenko|Filip Bobek
1|2026-11-05|10:00|A|Shehzada G. Abbas|Jakub Šichta
1|2026-11-05|11:00|E|Yaroslav Korobka|Tomas Haufer
1|2026-11-05|12:00|D|David Mora|Martina Jakubův
1|2026-11-05|13:00|G|Julie Chytilová|Václav Jeřábek
1|2026-11-05|16:00|C|Michael Schulz|Ella Sargsyan
1|2026-11-05|17:00|F|Tomáš Konečný|Jan Leher
2|2026-11-09|09:00|F|Tomáš Pavela|Tomáš Konečný
2|2026-11-09|10:00|G|José Gómez|Václav Jeřábek
2|2026-11-09|11:00|B|Ctirad Slavik|Camilo Gomez
2|2026-11-09|12:00|A|Shehzada G. Abbas|Stephanie Halamek
2|2026-11-09|13:00|C|Michael Schulz|František Ježek
2|2026-11-09|16:00|G|Maxi Guennewig|Duy Minh Do
2|2026-11-09|17:00|E|Filip Pertold|Tomas Haufer
2|2026-11-10|09:00|D|Farhang Shirkhani|Filip Bobek
2|2026-11-10|10:00|C|Marek Kapička|Ella Sargsyan
2|2026-11-10|11:00|F|Filip Matejka|Winnie Njoroge
2|2026-11-10|12:00|C|Caner Kilic|Andrej Kameništiak
2|2026-11-10|13:00|G|Arman Kazemi|Julie Chytilová
2|2026-11-10|16:00|A|Nazar Rudyi|Morteza Nasiri
2|2026-11-10|17:00|B|Davit Asatryan|Jonas Tomkin
2|2026-11-11|09:00|F|Saba Khizanishvili|Jan Leher
2|2026-11-11|10:00|E|Matous Vodenka|Shafin Shabir
2|2026-11-11|11:00|E|Yaroslav Korobka|Gayane Baghumyan
2|2026-11-11|12:00|D|David Mora|Artur Tymoshenko
2|2026-11-11|13:00|B|Filip Galla|Filipa Osorio
2|2026-11-11|16:00|D|Michal Bauer|Martina Jakubův
2|2026-11-11|17:00|A|Stephanie Ettmeier|Jakub Šichta
3|2026-11-16|09:00|D|Michal Bauer|Filip Bobek
3|2026-11-16|10:00|C|Caner Kilic|Michael Schulz
3|2026-11-16|11:00|E|Tomas Haufer|Gayane Baghumyan
3|2026-11-16|12:00|C|Marek Kapička|Andrej Kameništiak
3|2026-11-16|13:00|F|Winnie Njoroge|Tomáš Konečný
3|2026-11-16|16:00|G|José Gómez|Arman Kazemi
3|2026-11-16|17:00|D|Martina Jakubův|Artur Tymoshenko
3|2026-11-18|09:00|E|Filip Pertold|Shafin Shabir
3|2026-11-18|10:00|B|Ctirad Slavik|Filipa Osorio
3|2026-11-18|11:00|C|Ella Sargsyan|František Ježek
3|2026-11-18|12:00|G|Maxi Guennewig|Václav Jeřábek
3|2026-11-18|13:00|D|Farhang Shirkhani|David Mora
3|2026-11-18|16:00|A|Nazar Rudyi|Shehzada G. Abbas
3|2026-11-18|17:00|A|Jakub Šichta|Stephanie Halamek
3|2026-11-19|09:00|F|Filip Matejka|Jan Leher
3|2026-11-19|10:00|E|Matous Vodenka|Yaroslav Korobka
3|2026-11-19|11:00|A|Stephanie Ettmeier|Morteza Nasiri
3|2026-11-19|12:00|B|Filip Galla|Davit Asatryan
3|2026-11-19|13:00|B|Camilo Gomez|Jonas Tomkin
3|2026-11-19|16:00|G|Duy Minh Do|Julie Chytilová
3|2026-11-19|17:00|F|Saba Khizanishvili|Tomáš Pavela
4|2026-11-23|09:00|D|Michal Bauer|Artur Tymoshenko
4|2026-11-23|10:00|D|Martina Jakubův|Farhang Shirkhani
4|2026-11-23|11:00|A|Stephanie Ettmeier|Stephanie Halamek
4|2026-11-23|12:00|G|Duy Minh Do|José Gómez
4|2026-11-23|13:00|F|Winnie Njoroge|Saba Khizanishvili
4|2026-11-23|16:00|E|Tomas Haufer|Matous Vodenka
4|2026-11-23|17:00|C|Andrej Kameništiak|Michael Schulz
4|2026-11-24|09:00|C|Ella Sargsyan|Caner Kilic
4|2026-11-24|10:00|G|Maxi Guennewig|Julie Chytilová
4|2026-11-24|11:00|B|Camilo Gomez|Filip Galla
4|2026-11-24|12:00|D|Filip Bobek|David Mora
4|2026-11-24|13:00|C|Marek Kapička|František Ježek
4|2026-11-24|16:00|E|Shafin Shabir|Yaroslav Korobka
4|2026-11-24|17:00|F|Jan Leher|Tomáš Pavela
4|2026-11-25|09:00|B|Ctirad Slavik|Jonas Tomkin
4|2026-11-25|10:00|B|Filipa Osorio|Davit Asatryan
4|2026-11-25|11:00|A|Morteza Nasiri|Shehzada G. Abbas
4|2026-11-25|12:00|G|Václav Jeřábek|Arman Kazemi
4|2026-11-25|13:00|E|Filip Pertold|Gayane Baghumyan
4|2026-11-25|16:00|F|Filip Matejka|Tomáš Konečný
4|2026-11-25|17:00|A|Jakub Šichta|Nazar Rudyi
5|2026-11-30|09:00|C|Marek Kapička|Caner Kilic
5|2026-11-30|10:00|E|Shafin Shabir|Tomas Haufer
5|2026-11-30|11:00|C|František Ježek|Caner Kilic
5|2026-11-30|12:00|E|Filip Pertold|Yaroslav Korobka
5|2026-11-30|13:00|D|Artur Tymoshenko|Farhang Shirkhani
5|2026-11-30|16:00|D|Michal Bauer|David Mora
5|2026-11-30|17:00|D|Filip Bobek|Martina Jakubův
5|2026-12-01|09:00|A|Stephanie Halamek|Nazar Rudyi
5|2026-12-01|10:00|A|Morteza Nasiri|Jakub Šichta
5|2026-12-01|11:00|B|Filipa Osorio|Camilo Gomez
5|2026-12-01|12:00|B|Jonas Tomkin|Filip Galla
5|2026-12-01|13:00|A|Stephanie Ettmeier|Shehzada G. Abbas
5|2026-12-01|16:00|E|Gayane Baghumyan|Matous Vodenka
5|2026-12-01|17:00|F|Filip Matejka|Tomáš Pavela
5|2026-12-02|09:00|G|Václav Jeřábek|Duy Minh Do
5|2026-12-02|10:00|F|Jan Leher|Winnie Njoroge
5|2026-12-02|11:00|F|Tomáš Konečný|Saba Khizanishvili
5|2026-12-02|12:00|G|Julie Chytilová|José Gómez
5|2026-12-02|13:00|G|Maxi Guennewig|Arman Kazemi
5|2026-12-02|16:00|C|Andrej Kameništiak|Ella Sargsyan
5|2026-12-02|17:00|B|Ctirad Slavik|Davit Asatryan`.trim().split("\n").map(line=>{
  const [week,date,time,group,p1,p2]=line.split("|");
  return {week:Number(week),date,time,group,p1,p2};
});

// Keep the tournament usable while Google Sheets is temporarily unreachable.
// The fallback is overwritten by live data as soon as the API responds.
const FALLBACK_GROUPS=[...new Map(FALLBACK_SCHEDULE.flatMap(m=>[
  [m.group+"|"+m.p1,{group:m.group,player:m.p1,role:""}],
  [m.group+"|"+m.p2,{group:m.group,player:m.p2,role:""}]
])).values()];
state.groups=FALLBACK_GROUPS;
state.schedule=[...FALLBACK_SCHEDULE];

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").trim();
const num=v=>{const n=parseFloat(String(v??"").replace("%",""));return Number.isFinite(n)?n:0};
const pct=v=>v===""||v==null?"—":(Number(v)*100).toFixed(0)+"%";
const rateFromSheet=v=>{
  const s=norm(v);
  if(!s)return 0;
  const n=num(s);
  return s.includes("%")?n/100:n>1?n/100:n;
};

function parseCSV(text){
  const rows=[];let row=[],cell="",q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i],n=text[i+1];
    if(c=='"'&&q&&n=='"'){cell+='"';i++}
    else if(c=='"'){q=!q}
    else if(c==","&&!q){row.push(cell);cell=""}
    else if((c==="\n"||c==="\r")&&!q){
      if(c==="\r"&&n==="\n")i++;
      row.push(cell);cell="";
      if(row.some(x=>x!==""))rows.push(row);
      row=[];
    }else cell+=c;
  }
  if(cell||row.length){row.push(cell);if(row.some(x=>x!==""))rows.push(row)}
  return rows;
}
async function fetchSheet(name){
  const url="/api/sheet?sheet="+encodeURIComponent(name);
  const r=await fetch(url,{cache:"no-store"});
  const text=await r.text();
  if(!r.ok){
    throw new Error(name+": HTTP "+r.status+(text?(" — "+text.slice(0,160)):""));
  }
  if(text.trim().startsWith("<")){
    throw new Error(name+": API returned HTML instead of CSV");
  }
  const rows=parseCSV(text);
  if(!rows.length) throw new Error(name+": empty response");
  return rows;
}
async function fetchHistoricalResults(){
  const r=await fetch("/api/all-time-history",{cache:"no-store"});
  const text=await r.text();
  if(!r.ok)throw new Error("Historical results: HTTP "+r.status+(text?(" — "+text.slice(0,160)):""));
  if(text.trim().startsWith("<"))throw new Error("Historical results: API returned HTML instead of CSV");
  const rows=parseCSV(text);
  if(!rows.length)throw new Error("Historical results: empty response");
  return rows;
}
function headerIndex(rows,test){return rows.findIndex(test)}
function parseGroups(rows){
  const h=headerIndex(rows,r=>norm(r[0]).toLowerCase()=="group"&&norm(r[1]).toLowerCase()=="player");
  if(h<0)return[];
  return rows.slice(h+1).filter(r=>/^[A-G]$/.test(norm(r[0]))&&norm(r[1]))
    .map(r=>({group:norm(r[0]),player:norm(r[1]),role:norm(r[2])}));
}
function parseSchedule(rows){
  const playerGroup=new Map(state.groups.map(x=>[x.player,x.group]));
  const players=[...playerGroup.keys()].sort((a,b)=>b.length-a.length);

  const normalizeWeek=s=>{
    const m=norm(s).match(/^(?:week\s*)?([1-5])$/i);
    return m?Number(m[1]):0;
  };
  const normalizeTime=s=>{
    const v=norm(s);
    const m=v.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?$/i);
    if(!m)return "";
    let h=Number(m[1]),min=m[2],ap=(m[3]||"").toLowerCase();
    if(ap==="pm"&&h<12)h+=12;
    if(ap==="am"&&h===12)h=0;
    return String(h).padStart(2,"0")+":"+min;
  };
  const normalizeDate=s=>{
    const v=norm(s);
    let m=v.match(/^(2026)[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
    if(m)return `${m[1]}-${String(Number(m[2])).padStart(2,"0")}-${String(Number(m[3])).padStart(2,"0")}`;
    m=v.match(/^(\d{1,2})[.](\d{1,2})[.](2026)$/);
    if(m)return `2026-${String(Number(m[2])).padStart(2,"0")}-${String(Number(m[1])).padStart(2,"0")}`;
    m=v.match(/^(\d{1,2})\/(\d{1,2})\/(2026)$/);
    if(m){
      const a=Number(m[1]),b=Number(m[2]);
      // Tournament is in Nov-Dec; infer which component is the month.
      if(a===11||a===12)return `2026-${String(a).padStart(2,"0")}-${String(b).padStart(2,"0")}`;
      if(b===11||b===12)return `2026-${String(b).padStart(2,"0")}-${String(a).padStart(2,"0")}`;
    }
    const d=new Date(v);
    if(!Number.isNaN(d.getTime())&&d.getFullYear()===2026){
      return `2026-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    }
    return "";
  };
  const weekFromDate=iso=>{
    if(!iso)return 0;
    const md=iso.slice(5);
    if(["11-03","11-04","11-05"].includes(md))return 1;
    if(["11-09","11-10","11-11"].includes(md))return 2;
    if(["11-16","11-18","11-19"].includes(md))return 3;
    if(["11-23","11-24","11-25"].includes(md))return 4;
    if(["11-30","12-01","12-02"].includes(md))return 5;
    return 0;
  };

  const out=[];
  for(const r of rows){
    const cells=r.map(norm).filter(Boolean);
    if(!cells.length)continue;

    const found=[];
    for(const c of cells){
      if(playerGroup.has(c)&&!found.includes(c))found.push(c);
    }
    if(found.length<2)continue;

    // A valid match must contain two players from the same live group.
    let p1="",p2="",group="";
    outer: for(let i=0;i<found.length;i++){
      for(let j=i+1;j<found.length;j++){
        const g1=playerGroup.get(found[i]),g2=playerGroup.get(found[j]);
        if(g1&&g1===g2){p1=found[i];p2=found[j];group=g1;break outer}
      }
    }
    if(!p1||!p2)continue;

    let date="",time="",week=0;
    for(const c of cells){
      if(!date)date=normalizeDate(c);
      if(!time)time=normalizeTime(c);
      if(!week)week=normalizeWeek(c);
    }
    if(!week)week=weekFromDate(date);

    out.push({week,date,time,group,p1,p2});
  }

  // Deduplicate in case the visualization response repeats a row.
  const seen=new Set();
  return out.filter(m=>{
    const key=[m.week,m.date,m.time,m.group,m.p1,m.p2].join("|");
    if(seen.has(key))return false;
    seen.add(key);return true;
  });
}
function sheetKey(value){
  return norm(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
}
function parseResults(rows){
  const h=rows.findIndex(r=>{
    const cols=r.map(sheetKey);
    return cols.includes("winner")&&cols.some(v=>v==="player 1"||v==="player1")
      &&cols.some(v=>v==="player 2"||v==="player2");
  });
  if(h<0)return[];
  const headers=rows[h].map(sheetKey);
  const index=(...xs)=>headers.findIndex(v=>xs.includes(v));
  const p1=index("player 1","player1"),p2=index("player 2","player2"),
    winner=index("winner"),group=index("group"),date=index("date"),
    forfeit=index("forfeit (y/n)","forfeit","forfeit y/n"),
    setScore=index("set score (e.g. 3-1)","set score (e.g. 2-1)","set score","set score (e.g. 3–1)"),
    updated=index("last updated","updated at","recorded at");
  const scoreCols=[1,2,3,4,5].map(n=>headers.findIndex(x=>x==="score set "+n||x==="set "+n));
  return rows.slice(h+1).filter(r=>norm(r[p1])&&norm(r[p2])).map((r,rowIndex)=>{
    const scores=scoreCols.map(i=>i>=0?norm(r[i]):"").filter(Boolean);
    let w=norm(r[winner]);
    // Sheets may contain scores before the winner formula has recalculated.
    if(!w){
      let aw=0,bw=0;
      scores.forEach(s=>{const m=scorePair(s);if(m){if(m[0]>m[1])aw++;else if(m[1]>m[0])bw++;}});
      if(aw>=3)w=norm(r[p1]);
      else if(bw>=3)w=norm(r[p2]);
    }
    return {
      date:date>=0?norm(r[date]):"",updatedAt:updated>=0?norm(r[updated]):"",rowIndex,group:group>=0?norm(r[group]):"",
      p1:norm(r[p1]),p2:norm(r[p2]),scores,
      winner:w,setScore:setScore>=0?norm(r[setScore]):"",
      forfeit:forfeit>=0?norm(r[forfeit]).toUpperCase():""
    };
  }).filter(r=>r.winner && [sheetKey(r.p1),sheetKey(r.p2)].includes(sheetKey(r.winner)));
}
const ALL_TIME_K=24;
const ALL_TIME_START=1500;
const ALL_TIME_MIN_MATCHES=3;
const ALL_TIME_KNOCKOUT_2025=[
  {p1:"Jan Vykouk",p2:"Shehzada G. Abbas",winner:"Shehzada G. Abbas"},
  {p1:"Daniel Vykoukal",p2:"Dominik Stipic",winner:"Dominik Stipic"},
  {p1:"Arman Kazemi",p2:"Filip Matějka",winner:"Filip Matějka"},
  {p1:"Ctirad Slavík",p2:"Shehzada G. Abbas",winner:"Ctirad Slavík"},
  {p1:"Yaroslav Korobka",p2:"Dominik Stipic",winner:"Yaroslav Korobka"},
  {p1:"Michael Schulz",p2:"Michal Bauer",winner:"Michael Schulz"},
  {p1:"Yaroslav Korobka",p2:"Michael Schulz",winner:"Michael Schulz"},
  {p1:"Ctirad Slavík",p2:"Filip Matějka",winner:"Ctirad Slavík"},
  {p1:"Ctirad Slavík",p2:"Michael Schulz",winner:"Ctirad Slavík"}
];
function allTimeCanonicalName(name){
  const key=sheetKey(name);
  const aliases=new Map([
    ["marek kapicka","Marek Kapička"],
    ["ctirad slavik","Ctirad Slavík"],
    ["filip matejka","Filip Matějka"],
    ["vasek jerabek","Václav Jeřábek"],
    ["vaclav jerabek","Václav Jeřábek"],
    ["shehzada ghulam abbas","Shehzada G. Abbas"],
    ["jose gomez castro","José Gómez"],
    ["jose gomez","José Gómez"],
    ["tomas haufer","Tomas Haufer"]
  ]);
  return aliases.get(key)||norm(name);
}
function allTimeMatches(){
  const historical=state.historicalResults
    .filter(r=>String(r.forfeit||"").trim().toUpperCase()!=="Y")
    .map(r=>({p1:r.p1,p2:r.p2,winner:r.winner}));
  const current=state.results
    .filter(r=>String(r.forfeit||"").trim().toUpperCase()!=="Y")
    .map(r=>({p1:r.p1,p2:r.p2,winner:r.winner}));
  return [...historical,...ALL_TIME_KNOCKOUT_2025,...current]
    .map(m=>({
      p1:allTimeCanonicalName(m.p1),
      p2:allTimeCanonicalName(m.p2),
      winner:allTimeCanonicalName(m.winner)
    }))
    .filter(m=>m.p1&&m.p2&&[sheetKey(m.p1),sheetKey(m.p2)].includes(sheetKey(m.winner)));
}
function calculateAllTimeElo(){
  const ratings=new Map(),stats=new Map();
  const getRating=p=>ratings.has(p)?ratings.get(p):ALL_TIME_START;
  const getStats=p=>{
    if(!stats.has(p))stats.set(p,{player:p,matches:0,wins:0,losses:0});
    return stats.get(p);
  };
  for(const m of allTimeMatches()){
    const a=m.p1,b=m.p2,sa=sheetKey(m.winner)===sheetKey(a)?1:0;
    const ra=getRating(a),rb=getRating(b);
    const ea=1/(1+Math.pow(10,(rb-ra)/400));
    ratings.set(a,ra+ALL_TIME_K*(sa-ea));
    ratings.set(b,rb+ALL_TIME_K*((1-sa)-(1-ea)));
    const as=getStats(a),bs=getStats(b);
    as.matches++;bs.matches++;
    if(sa){as.wins++;bs.losses++;}else{bs.wins++;as.losses++;}
  }
  return [...ratings.entries()].map(([player,rating])=>({
    ...getStats(player),
    rating:Math.round(rating)
  })).filter(x=>x.matches>=ALL_TIME_MIN_MATCHES)
    .sort((a,b)=>b.rating-a.rating||b.wins-a.wins||a.player.localeCompare(b.player));
}
function renderAllTime(){
  const wrap=$("allTimeTable"),status=$("allTimeStatus");
  if(!wrap||!status)return;
  if(!state.historicalResults.length){
    status.textContent="Historical results are temporarily unavailable.";
    wrap.innerHTML="";
    return;
  }
  const rows=calculateAllTimeElo().slice(0,10);
  status.textContent="Top 10 · minimum 3 played matches · forfeits excluded · Elo updates from recorded results.";
  wrap.innerHTML=rows.length?'<div class="table-wrap"><table class="alltime-table"><thead><tr>'+
    '<th>Rank</th><th>Player</th><th>Rating</th><th>W–L</th><th>Matches</th>'+
    '</tr></thead><tbody>'+rows.map((x,i)=>'<tr>'+
      '<td><strong>'+(i+1)+'</strong></td>'+
      '<td>'+esc(x.player)+'</td>'+
      '<td><strong>'+x.rating+'</strong></td>'+
      '<td>'+x.wins+'–'+x.losses+'</td>'+
      '<td>'+x.matches+'</td>'+
    '</tr>').join("")+'</tbody></table></div>':"No eligible players yet.";
}

function parseStandings(rows){
  const h=rows.findIndex(r=>{
    const cols=r.map(sheetKey);
    return cols.includes("group")&&cols.includes("player")&&cols.includes("wins");
  });
  if(h<0)return[];
  const cols=rows[h].map(sheetKey);
  const i=(...names)=>cols.findIndex(x=>names.includes(x));
  const g=i("group"),p=i("player"),w=i("wins"),l=i("losses"),m=i("matches played","matches"),
    win=i("win rate","win%"),set=i("set ratio","set%"),pd=i("point diff","point differential");
  return rows.slice(h+1).filter(r=>/^[A-G]$/i.test(norm(r[g]))&&norm(r[p]))
    .map(r=>({
      group:norm(r[g]).toUpperCase(),player:norm(r[p]),wins:num(r[w]),losses:num(r[l]),
      matches:m>=0?num(r[m]):0,
      winRate:win>=0?rateFromSheet(r[win]):0,setRatio:set>=0?rateFromSheet(r[set]):0,
      pointDiff:pd>=0?num(r[pd]):0
    }));
}
function parseAnnouncements(rows){
  if(!rows?.length)return[];
  const header=rows[0].map(x=>norm(x).toLowerCase());
  const col=(...names)=>header.findIndex(h=>names.includes(h));
  const iId=col("id");
  const iTitle=col("title");
  const iMessage=col("message","text");
  const iLink=col("link","target");
  const iStart=col("start","start date","start datetime");
  const iExpiry=col("expiry","expires","end","end date","end datetime");
  if(iTitle<0||iMessage<0)return[];
  return rows.slice(1).map((r,idx)=>({
    id:norm(iId>=0?r[iId]:"")||("notice-"+idx+"-"+norm(r[iTitle]).toLowerCase().replace(/[^a-z0-9]+/g,"-")),
    title:norm(r[iTitle]),
    message:norm(r[iMessage]),
    link:norm(iLink>=0?r[iLink]:""),
    start:norm(iStart>=0?r[iStart]:""),
    expiry:norm(iExpiry>=0?r[iExpiry]:"")
  })).filter(x=>x.title&&x.message);
}
function noticeTime(v){
  if(!v)return null;
  const d=new Date(v);
  return Number.isNaN(d.getTime())?null:d;
}
function activeAnnouncements(){
  const now=new Date();
  return state.announcements.filter(a=>{
    const s=noticeTime(a.start),e=noticeTime(a.expiry);
    return (!s||now>=s)&&(!e||now<=e);
  });
}
// A content revision should be new even when the organizer reuses its sheet ID.
function noticeVersion(a){
  const content=[a.id,a.title,a.message,a.link,a.start,a.expiry].join("\u001f");
  let hash=2166136261;
  for(let i=0;i<content.length;i++){
    hash^=content.charCodeAt(i);
    hash=Math.imul(hash,16777619);
  }
  return a.id+":"+((hash>>>0).toString(36));
}
function getSeenNotices(){
  try{
    const saved=localStorage.getItem(SEEN_NOTICES_KEY);
    if(saved!==null){
      const parsed=JSON.parse(saved);
      return new Set(Array.isArray(parsed)?parsed:[]);
    }
    // Migrate existing read notices once, without marking edited notices read forever.
    const legacy=JSON.parse(localStorage.getItem(LEGACY_SEEN_NOTICES_KEY)||"[]");
    const oldIds=new Set(Array.isArray(legacy)?legacy:[]);
    const migrated=new Set(activeAnnouncements().filter(a=>oldIds.has(a.id)).map(noticeVersion));
    saveSeenNotices(migrated);
    return migrated;
  }catch{return new Set()}
}
function saveSeenNotices(set){
  try{localStorage.setItem(SEEN_NOTICES_KEY,JSON.stringify([...set]))}catch{}
}
function noticeExpiryLabel(v){
  const d=noticeTime(v);
  if(!d)return "";
  return "Until "+new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(d);
}
let openedNotificationHighlights=new Set();
function renderNotifications(){
  const btn=$("notificationBtn"),list=$("notificationList"),count=$("notificationCount");
  if(!btn||!list)return;
  const active=activeAnnouncements();
  const seen=getSeenNotices();
  const unseen=active.filter(a=>!seen.has(noticeVersion(a)));
  const panel=$("notificationPanel");
  const highlights=panel&&!panel.hidden?openedNotificationHighlights:new Set(unseen.map(noticeVersion));
  btn.classList.toggle("has-unseen",unseen.length>0);
  btn.setAttribute("aria-label",unseen.length
    ?unseen.length+" unread tournament "+(unseen.length===1?"notification":"notifications")
    :"Tournament notifications");
  count.textContent=unseen.length
    ?unseen.length+" new tournament "+(unseen.length===1?"notification":"notifications")
    :active.length?active.length+" tournament "+(active.length===1?"update":"updates")+", all read"
      :"No active tournament notifications";
  list.innerHTML=active.length?active.map(a=>{
    const isNew=highlights.has(noticeVersion(a))||(!seen.has(noticeVersion(a))&&panel&&!panel.hidden);
    const internal=["home","schedule","results","standings","groups","rules","knockout"].includes(a.link.toLowerCase());
    // Only allow ordinary web URLs from the announcements sheet.
    const external=/^https?:\/\//i.test(a.link);
    const action=a.link?(internal
      ?'<button class="notification-link" type="button" data-notice-view="'+esc(a.link.toLowerCase())+'">View '+esc(a.link.charAt(0).toUpperCase()+a.link.slice(1).toLowerCase())+' →</button>'
      :external?'<a class="notification-link" href="'+esc(a.link)+'" target="_blank" rel="noopener noreferrer">Open update →</a>':""):"";
    return '<article class="notification-item'+(isNew?' notification-item-new':'')+'">'+
      '<div class="notification-item-heading"><div class="notification-item-title">'+esc(a.title)+'</div>'+
      (isNew?'<span class="notification-new-label">New</span>':"")+'</div>'+
      '<p>'+esc(a.message)+'</p>'+
      (a.expiry?'<span class="notification-time">'+esc(noticeExpiryLabel(a.expiry))+'</span>':"")+
      action+'</article>';
  }).join(""):'<p class="notification-empty">No active updates right now.</p>';
}
function openView(view){
  const target=$(view);
  if(!target)return;
  document.querySelectorAll(".tab,.view,[data-view='record-score'],[data-view='change-schedule']").forEach(x=>x.classList.remove("active"));
  const tab=document.querySelector('.tab[data-view="'+view+'"]');
  if(tab)tab.classList.add("active");
  if(view==="record-score"||view==="change-schedule"){
    document.querySelectorAll('[data-view="'+view+'"]').forEach(x=>x.classList.add("active"));
  }
  target.classList.add("active");
  document.querySelectorAll(".tab").forEach(button=>{
    if(button.dataset.view===view)button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  });
  closeNotifications();
  window.scrollTo({top:document.querySelector(".tabs")?.offsetTop||0,behavior:"smooth"});
}
function openNotifications(){
  const panel=$("notificationPanel"),btn=$("notificationBtn");
  if(!panel||!btn)return;
  const seen=getSeenNotices();
  const active=activeAnnouncements();
  openedNotificationHighlights=new Set(active.filter(a=>!seen.has(noticeVersion(a))).map(noticeVersion));
  panel.hidden=false;
  btn.setAttribute("aria-expanded","true");
  active.forEach(a=>seen.add(noticeVersion(a)));
  saveSeenNotices(seen);
  renderNotifications();
}
function closeNotifications(){
  const panel=$("notificationPanel"),btn=$("notificationBtn");
  if(panel)panel.hidden=true;
  if(btn)btn.setAttribute("aria-expanded","false");
  openedNotificationHighlights.clear();
}
function scorePair(s){
  const m=norm(s).match(/^(\d+)\s*[-–:]\s*(\d+)$/);
  return m?[Number(m[1]),Number(m[2])]:null;
}
function deriveStandings(){
  const byPlayer=new Map(state.groups.map(p=>[sheetKey(p.player),{
    group:p.group,player:p.player,wins:0,losses:0,matches:0,
    setsWon:0,setsLost:0,pointsFor:0,pointsAgainst:0,
    winRate:0,setRatio:0,pointDiff:-999
  }]));
  for(const r of state.results){
    const a=byPlayer.get(sheetKey(r.p1)),b=byPlayer.get(sheetKey(r.p2));
    if(!a||!b||a===b)continue;
    const winner=sheetKey(r.winner);
    if(winner!==sheetKey(r.p1)&&winner!==sheetKey(r.p2))continue;
    a.matches++;b.matches++;
    if(winner===sheetKey(r.p1)){a.wins++;b.losses++}
    else{b.wins++;a.losses++}
    if(r.forfeit!=="Y"){
      for(const s of r.scores){
        const pair=scorePair(s);
        if(!pair)continue;
        const [x,y]=pair;
        a.pointsFor+=x;a.pointsAgainst+=y;
        b.pointsFor+=y;b.pointsAgainst+=x;
        if(x>y){a.setsWon++;b.setsLost++}
        else if(y>x){b.setsWon++;a.setsLost++}
      }
    }
  }
  for(const x of byPlayer.values()){
    x.winRate=x.matches?x.wins/x.matches:0;
    const sets=x.setsWon+x.setsLost;
    x.setRatio=sets?x.setsWon/sets:0;
    x.pointDiff=x.pointsFor+x.pointsAgainst?x.pointsFor-x.pointsAgainst:-999;
  }
  return [...byPlayer.values()];
}
function compareRank(a,b){
  return b.wins-a.wins||b.winRate-a.winRate||b.setRatio-a.setRatio||b.pointDiff-a.pointDiff;
}
function unresolvedTie(a,b){return Boolean(a&&b&&compareRank(a,b)===0)}
function qualificationStatus(player,eligible,wc){
  const rank=eligible.findIndex(x=>sheetKey(x.player)===sheetKey(player.player));
  if(rank<0)return "";
  if(rank===0)return unresolvedTie(eligible[0],eligible[2])?"Tie — decision pending":"Automatic position";
  if(rank===1)return unresolvedTie(eligible[1],eligible[2])?"Tie — decision pending":"Automatic position";
  if(rank===2&&unresolvedTie(eligible[1],eligible[2]))return "Tie — decision pending";
  const wi=wc.findIndex(x=>sheetKey(x.player)===sheetKey(player.player));
  if(wi>=0&&wi<2)return unresolvedTie(wc[1],wc[2])?"Tie — decision pending":"Wildcard position";
  if(wi===2&&unresolvedTie(wc[1],wc[2]))return "Tie — decision pending";
  return "";
}
function eligibleByGroup(){
  const out={};for(const g of "ABCDEFG")out[g]=state.standings.filter(x=>x.group===g&&x.matches>=3).sort(compareRank);
  return out;
}
function wildcards(){
  const e=eligibleByGroup(),a=[];for(const g of "ABCDEFG")if(e[g]?.[2])a.push(e[g][2]);return a.sort(compareRank);
}
function fmtDate(s){
  if(/^\d{4}-\d{2}-\d{2}$/.test(s)){
    const [y,m,d]=s.split("-").map(Number);
    return new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"2-digit",month:"short"}).format(new Date(Date.UTC(y,m-1,d)));
  }
  return s;
}
function pairKey(g,a,b){return sheetKey(g)+":"+[sheetKey(a),sheetKey(b)].sort().join("|")}
// These are verified 2025 encounters. Show them only on unplayed 2026 fixtures.
const FEATURED_2025_REMATCHES=[
  {group:"E",players:["Shafin Shabir","Tomas Haufer"],story:"2025: Shafin came back from 1–2 down to win 3–2.",note:"Time to be confirmed — Shafin requested a start after 15:00."},
  {group:"E",players:["Filip Pertold","Gayane Baghumyan"],story:"2025: Filip won a five-game thriller, 3–2 (11–6 in the decider)."},
  {group:"G",players:["Václav Jeřábek","Arman Kazemi"],story:"2025: Arman lost the opening game, then fought back to win 3–1."}
];
function rematch2025(m){
  // A fixture can be played early or rescheduled. A recorded result always wins
  // over the scheduled date; past dates without a result are not promoted.
  if(state.results.some(r=>sheetKey(r.group)===sheetKey(m.group)
    && [sheetKey(r.p1),sheetKey(r.p2)].sort().join("|")===[sheetKey(m.p1),sheetKey(m.p2)].sort().join("|")))return null;
  if(matchTime(m)<Date.now())return null;
  const pair=[sheetKey(m.p1),sheetKey(m.p2)].sort().join("|");
  return FEATURED_2025_REMATCHES.find(x=>sheetKey(x.group)===sheetKey(m.group)
    && x.players.map(sheetKey).sort().join("|")===pair)||null;
}
function rematchMarkup(m,compact=false){
  const feature=rematch2025(m);
  if(!feature)return "";
  return '<div class="rematch-history'+(compact?' rematch-history-compact':'')+'">'+
    '<span class="rematch-tag">2025 rematch</span>'+
    '<span class="rematch-story">'+esc(feature.story)+'</span>'+
    (feature.note?'<span class="rematch-time-note">'+esc(feature.note)+'</span>':"")+
    '</div>';
}
function matchCard(m){
  return `<div class="match-card"><div class="match-meta">${esc(fmtDate(m.date))} • ${esc(m.time)} • Group ${m.group} • Week ${m.week}</div><div class="match-main"><span>${esc(m.p1)}</span><b>vs</b><span>${esc(m.p2)}</span></div>${rematchMarkup(m)}</div>`;
}


function resultForMatch(m){return state.results.find(r=>pairKey(r.group,r.p1,r.p2)===pairKey(m.group,m.p1,m.p2))}
function matchTime(m){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(m.date||"")||!/^\d{2}:\d{2}$/.test(m.time||""))return Infinity;
  const [year,month,day]=m.date.split("-").map(Number);
  const [hour,minute]=m.time.split(":").map(Number);
  const utc=Date.UTC(year,month-1,day,hour,minute);
  const zone=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",timeZoneName:"shortOffset"})
    .formatToParts(new Date(utc)).find(x=>x.type==="timeZoneName")?.value||"GMT+1";
  const match=zone.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  const offset=match?(match[1]==="+"?1:-1)*(Number(match[2])*60+Number(match[3]||0)):60;
  return utc-offset*60000;
}
function playerMatchCard(m,player){
  const result=resultForMatch(m);
  const opponent=sheetKey(m.p1)===sheetKey(player)?m.p2:m.p1;
  const when=(m.date?fmtDate(m.date):"Date to confirm")+(m.time?" · "+m.time:" · Time to confirm");
  const isPast=!result&&matchTime(m)<Date.now();
  let outcome="";
  if(result){
    const won=sheetKey(result.winner)===sheetKey(player);
    let score="";
    if(result.forfeit!=="Y"){
      const pair=scorePair(result.setScore);
      if(pair)score=" · "+Math.max(...pair)+"–"+Math.min(...pair);
      else if(result.scores.length){
        let p1=0,p2=0;
        result.scores.forEach(s=>{const pair=scorePair(s);if(pair){if(pair[0]>pair[1])p1++;else if(pair[1]>pair[0])p2++}});
        if(p1||p2)score=" · "+Math.max(p1,p2)+"–"+Math.min(p1,p2);
      }
    }
    outcome='<span class="player-match-outcome '+(won?"won":"lost")+'">'+
      (won?"Won":"Lost")+(result.forfeit==="Y"?" by forfeit":score)+'</span>';
  }
  const status=result?"Completed":isPast?"Time passed · result pending":"Scheduled";
  return '<article class="player-fixture"><div class="player-fixture-main">'+
    '<div class="player-fixture-opponent">vs '+esc(opponent)+'</div>'+
    '<div class="player-fixture-date">'+esc(when)+' · Group '+esc(m.group)+'</div>'+
    '</div><div class="player-fixture-side">'+
    (result?outcome:'<span class="match-status '+(isPast?"pending":"scheduled")+'">'+esc(status)+'</span>')+
    '<button class="mini-action" type="button" data-record-match="'+esc(scoreMatchKey(m))+'">'+
    (result?"Correct result":"Record result")+'</button>'+
    (result?"":'<button class="mini-action" type="button" data-reschedule-match="'+esc(pairKey(m.group,m.p1,m.p2))+'">Reschedule</button>')+
    '</div></article>';
}

function renderProgress(){
  const all=[...new Set(state.schedule.map(m=>pairKey(m.group,m.p1,m.p2)))];
  const done=new Set(state.results.map(r=>pairKey(r.group,r.p1,r.p2)));
  const count=all.filter(k=>done.has(k)).length,pctDone=all.length?Math.round(count/all.length*100):0;
  $("progressSummary").textContent=count+" of "+all.length+" matches recorded";
  $("progressPercent").textContent=pctDone+"%";
  $("progressFill").style.width=pctDone+"%";
  $("progressTrack").setAttribute("aria-valuemax",String(all.length||105));
  $("progressTrack").setAttribute("aria-valuenow",String(count));
  $("groupProgress").innerHTML="ABCDEFG".split("").map(g=>{
    const keys=[...new Set(state.schedule.filter(m=>m.group===g).map(m=>pairKey(m.group,m.p1,m.p2)))];
    const n=keys.filter(k=>done.has(k)).length;
    return '<div class="group-progress-item"><div><strong>Group '+g+'</strong><span>'+n+'/'+keys.length+'</span></div>'+
      '<div class="group-progress-track"><div style="width:'+(keys.length?Math.round(n/keys.length*100):0)+'%"></div></div></div>';
  }).join("");
}
function renderPlayerDashboard(players){
  const el=$("playerDashboard");
  if(players.length!==1){el.innerHTML="";return}
  const player=players[0],key=sheetKey(player),matches=state.schedule.filter(m=>[sheetKey(m.p1),sheetKey(m.p2)].includes(key));
  const played=matches.filter(m=>Boolean(resultForMatch(m))).length,remaining=Math.max(0,matches.length-played);
  const standing=state.standings.find(x=>sheetKey(x.player)===key),group=standing?.group||matches[0]?.group||"";
  const ranked=state.standings.filter(x=>x.group===group).sort(compareRank);
  const position=ranked.findIndex(x=>sheetKey(x.player)===key);
  const fresh=dataFreshness.schedule&&dataFreshness.results&&dataFreshness.standings;
  const e=eligibleByGroup(),wc=wildcards(),status=qualificationStatus({player},e[group]||[],wc);
  const official=state.knockout.filter(m=>m.round==="R16");
  const officialComplete=official.length===8&&new Set(official.flatMap(m=>[sheetKey(m.p1),sheetKey(m.p2)])).size===16;
  const officialPair=officialComplete?official.find(m=>[sheetKey(m.p1),sheetKey(m.p2)].includes(key)):null;
  const provisional=provisionalR16Pairs().find(m=>[sheetKey(m.p1.player),sheetKey(m.p2.player)].includes(key));
  const clinched=standing&&played>=3&&ranked.filter(x=>sheetKey(x.player)!==key&&x.wins+Math.max(0,5-x.matches)>=standing.wins).length<=1;
  let qualification="",detail="",tone="neutral";
  if(!fresh){qualification="Checking your qualification status";detail="Live standings are being checked. Refresh if the information remains unavailable."}
  else if(officialComplete){qualification=officialPair?"Your Round of 16 place is confirmed":"Your group-stage journey is complete";detail=officialPair?"Opponent: "+(sheetKey(officialPair.p1)===key?officialPair.p2:officialPair.p1):"Thank you for being part of the league!";tone=officialPair?"positive":"neutral"}
  else if(clinched){qualification="Top-two place secured";detail="Your qualification is secure based on recorded results, but the official bracket and seeding are not yet confirmed.";tone="positive"}
  else if(played<3){qualification="Knockout eligibility not yet met";detail=played+" of 3 required recorded matches. Final qualification is still pending."}
  else if(status==="Tie — decision pending"){qualification=status;detail="The organizer will resolve any exact tie before publishing the bracket."}
  else if(status==="Automatic position"||status==="Wildcard position"){qualification=status==="Automatic position"?"Currently in an automatic qualifying position":"Currently in a wildcard qualifying position";detail="Provisional — final standings will be confirmed after the group-stage deadline."}
  else{qualification="Currently outside the qualifying positions";detail="The official qualification list is not yet final. Thank you for taking part!"}
  if(fresh&&!officialComplete&&provisional&&status!=="Tie — decision pending"){detail+=" Current provisional opponent: "+(sheetKey(provisional.p1.player)===key?provisional.p2.player:provisional.p1.player)+"."}
  const groupPosition=position<0?"—":String(position+1)+(position===0?"st":position===1?"nd":position===2?"rd":"th");
  const matchMessage=!fresh?"Check your match list below.":remaining?remaining+" match"+(remaining===1?"":"es")+" awaiting a recorded result.":"All your group-stage matches have recorded results — thank you!";
  el.innerHTML='<div class="player-summary personal-status"><div class="player-summary-head"><div><span class="section-label">YOUR TOURNAMENT</span><h3>'+esc(player)+'</h3><p>Group '+esc(group)+'</p></div><span class="player-match-counter">'+played+'/'+matches.length+' recorded</span></div>'+
  '<div class="personal-stats"><div><span>Record</span><strong>'+(standing?standing.wins+"–"+standing.losses:"—")+'</strong></div><div><span>Group position</span><strong>'+groupPosition+'</strong></div><div><span>Awaiting result</span><strong>'+remaining+'</strong></div></div>'+
  '<div class="personal-qualification '+tone+'"><strong>'+esc(qualification)+'</strong><p>'+esc(detail)+'</p><button class="text-action" type="button" data-personal-view="knockout">View knockout bracket →</button></div>'+
  '<div class="personal-next"><h4>Your next steps</h4><div class="personal-task"><div><strong>'+esc(matchMessage)+'</strong><p>'+(remaining?'Finish your outstanding matches and record scores by 18 December, 23:59 Prague time.':'Check your recorded scores for any mistakes.')+'</p></div><button type="button" class="mini-action" data-personal-scroll="myMatches">View matches</button></div>'+
  '<div class="personal-task"><div><strong>Share your availability for 2027</strong><p>Optional for all participants · by 30 December, 23:59 Prague time.</p></div><button type="button" class="mini-action" data-personal-availability="'+esc(player)+'">Share availability</button></div></div></div>';
}


function validateScheduleData(schedule,groups){
  const errors=[],players=new Map(groups.map(x=>[sheetKey(x.player),x.group])),unique=new Set();
  if(groups.length!==42||new Set(groups.map(x=>sheetKey(x.player))).size!==42)errors.push("Expected 42 unique players.");
  for(const g of "ABCDEFG")if(groups.filter(x=>x.group===g).length!==6)errors.push("Group "+g+" should contain 6 players.");
  if(schedule.length!==105)errors.push("Expected 105 fixtures, found "+schedule.length+".");
  for(const m of schedule){
    const key=pairKey(m.group,m.p1,m.p2);
    if(unique.has(key))errors.push("Duplicate fixture: "+m.p1+" / "+m.p2);
    unique.add(key);
    if(sheetKey(m.p1)===sheetKey(m.p2)||players.get(sheetKey(m.p1))!==m.group||players.get(sheetKey(m.p2))!==m.group)
      errors.push("Invalid group pairing: "+m.p1+" / "+m.p2);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(m.date||"")||!/^\d{2}:\d{2}$/.test(m.time||""))
      errors.push("Invalid fixture date/time: "+m.p1+" / "+m.p2);
  }
  return errors;
}
function validateResultData(results,schedule){
  // Results recording is an independent source of completed matches. Dates and
  // times may legitimately differ from Schedule after players reschedule.
  // Only compare the group and unordered player pair; never compare timestamps.
  const keys=new Set(schedule.map(m=>pairKey(m.group,m.p1,m.p2))),seen=new Set(),errors=[];
  for(const r of results){
    const key=pairKey(r.group,r.p1,r.p2);
    if(!keys.has(key))errors.push("Result has no fixture: "+r.p1+" / "+r.p2);
    if(seen.has(key))errors.push("Duplicate result: "+r.p1+" / "+r.p2);
    seen.add(key);
    if(![sheetKey(r.p1),sheetKey(r.p2)].includes(sheetKey(r.winner)))errors.push("Invalid winner: "+r.p1+" / "+r.p2);
    if(r.forfeit!=="Y"&&r.scores.length){
      let p1=0,p2=0;
      for(const score of r.scores){
        const pair=scorePair(score);
        if(!pair||Math.max(...pair)<11||Math.abs(pair[0]-pair[1])<2||(Math.max(...pair)>11&&Math.abs(pair[0]-pair[1])!==2))
          errors.push("Group "+r.group+": "+r.p1+" vs "+r.p2+" — invalid game score "+score+" (a game must be won by 2 points).");
        if(pair){if(pair[0]>pair[1])p1++;else p2++;}
      }
      if(Math.max(p1,p2)!==3||sheetKey(p1===3?r.p1:r.p2)!==sheetKey(r.winner))
        errors.push("Game wins mismatch: "+r.p1+" / "+r.p2);
    }
  }
  return errors;
}

function parseKnockout(rows){
  const h=rows.findIndex(r=>r.map(sheetKey).includes("round")&&r.map(sheetKey).includes("player 1")&&r.map(sheetKey).includes("player 2"));
  if(h<0)return[];
  const cols=rows[h].map(sheetKey),idx=(...xs)=>cols.findIndex(x=>xs.includes(x));
  const ir=idx("round"),im=idx("match","match number","match #"),ip1=idx("player 1"),ip2=idx("player 2"),iw=idx("winner"),id=idx("date"),it=idx("time");
  const rounds={"r16":"R16","round of 16":"R16","last 16":"R16","quarterfinal":"QF","quarterfinals":"QF","qf":"QF","semifinal":"SF","semifinals":"SF","semi-final":"SF","sf":"SF","final":"F","f":"F"};
  return rows.slice(h+1).map((r,i)=>({
    round:rounds[sheetKey(r[ir])]||"",match:im>=0?Number(norm(r[im])):i+1,
    p1:norm(r[ip1]),p2:norm(r[ip2]),winner:iw>=0?norm(r[iw]):"",
    date:id>=0?norm(r[id]):"",time:it>=0?norm(r[it]):""
  })).filter(x=>x.round&&x.p1&&x.p2);
}
function provisionalKnockoutSeeds(){
  const byGroup=eligibleByGroup();
  const automatic=[];
  const thirdPlace=[];
  for(const group of "ABCDEFG"){
    const ranked=byGroup[group]||[];
    if(ranked[0])automatic.push(ranked[0]);
    if(ranked[1])automatic.push(ranked[1]);
    if(ranked[2])thirdPlace.push(ranked[2]);
  }
  const wildcardTwo=thirdPlace.sort(compareRank).slice(0,2);
  return [...automatic,...wildcardTwo]
    .sort(compareRank)
    .slice(0,16)
    .map((x,i)=>({...x,seed:i+1}));
}
function provisionalR16Pairs(){
  const seeds=provisionalKnockoutSeeds();
  if(seeds.length<16)return [];
  return Array.from({length:8},(_,i)=>({
    p1:seeds[i],
    p2:seeds[15-i]
  }));
}

function renderKnockout(){
  const published=state.knockout.length>0;
  $("knockoutTab").hidden=false;
  $("knockout").hidden=false;
  const provisionalPairs=!published?provisionalR16Pairs():[];
  const rounds=[
    ["R16","Round of 16","8 matches",8],
    ["QF","Quarterfinals","4 matches",4],
    ["SF","Semifinals","2 matches",2],
    ["F","Final","1 match",1]
  ];
  $("knockoutBracket").innerHTML=rounds.map(([key,label,countLabel,count])=>{
    const matches=state.knockout.filter(x=>x.round===key).sort((a,b)=>a.match-b.match);
    return '<div class="knockout-round"><div class="knockout-round-head"><h3>'+label+'</h3><span>'+countLabel+'</span></div>'+
      Array.from({length:count},(_,i)=>{
        const m=matches[i];
        const provisional=key==="R16"&&!m?provisionalPairs[i]:null;
        const p1=m?.p1||provisional?.p1?.player||"Qualifier TBD";
        const p2=m?.p2||provisional?.p2?.player||"Qualifier TBD";
        const p1Seed=provisional?.p1?.seed;
        const p2Seed=provisional?.p2?.seed;
        return '<button type="button" class="bracket-match '+(m?"bracket-match-published":provisional?"bracket-match-provisional":"bracket-match-preview")+'" '+(m?'data-bracket-round="'+key+'" data-bracket-index="'+i+'"':"disabled")+'>'+
          '<span class="bracket-match-num">'+(key==="F"?"Championship match":"Match "+(i+1))+(provisional?" · provisional":"")+'</span>'+
          '<span class="'+(m&&sheetKey(m.winner)===sheetKey(m.p1)?"bracket-winner":"")+'">'+
            (p1Seed?'<small class="bracket-seed">#'+p1Seed+'</small> ':"")+esc(p1)+'</span>'+
          '<span class="'+(m&&sheetKey(m.winner)===sheetKey(m.p2)?"bracket-winner":"")+'">'+
            (p2Seed?'<small class="bracket-seed">#'+p2Seed+'</small> ':"")+esc(p2)+'</span>'+
          '</button>';
      }).join("")+'</div>';
  }).join("");
  $("knockoutDetail").textContent=published
    ?"Select a published match to see details."
    :provisionalPairs.length===8
      ?"Provisional only: current qualifiers are seeded 1–16 by wins, win rate, set ratio, then point differential. The strongest current seed faces the weakest. Names and pairings will change automatically as group-stage results change."
      :"Provisional bracket: more eligible results are needed before all 16 current seeds can be shown.";
}

let refreshInFlight=null;
let lastRefreshAt=0;
const dataFreshness={schedule:false,results:false,standings:false};
async function refreshData(){
  if(refreshInFlight)return refreshInFlight;
  refreshInFlight=(async()=>{
    const status=$("liveStatus"),errBox=$("liveError"),checked=$("lastUpdated"),refreshBtn=$("refreshBtn");
    if(refreshBtn)refreshBtn.disabled=true;
    status.textContent="Checking for updates…";
    status.className="status-pill";
    if(errBox){errBox.style.display="none";errBox.textContent=""}

    const core=["Groups","Schedule","Results recording","Standing"];
    const names=[...core,"Knockout","Announcements"];
    const [responses,historyResponse]=await Promise.all([
      Promise.allSettled(names.map(name=>fetchSheet(name))),
      fetchHistoricalResults().then(rows=>({ok:true,rows})).catch(error=>({ok:false,error}))
    ]);
    const loaded={};
    const errors=[];
    responses.forEach((response,i)=>{
      if(response.status==="fulfilled")loaded[names[i]]=response.value;
      else if(core.includes(names[i]))errors.push(names[i]+": "+String(response.reason?.message||response.reason));
    });

    if(historyResponse.ok){
      state.historicalResults=parseResults(historyResponse.rows);
    }

    if(loaded.Groups){
      const parsed=parseGroups(loaded.Groups);
      if(parsed.length===42&&new Set(parsed.map(x=>sheetKey(x.player))).size===42)state.groups=parsed;
      else errors.push("Groups: expected 42 unique players; keeping previous data.");
    }

    let scheduleFresh=false,scheduleLoaded=false;
    if(loaded.Schedule){
      const parsed=parseSchedule(loaded.Schedule);
      const issues=validateScheduleData(parsed,state.groups);
      // Show the latest sheet even if a fixture needs correction; never hide a
      // legitimate reschedule behind an old built-in schedule.
      if(parsed.length>=80&&state.groups.length===42){
        state.schedule=parsed;
        scheduleLoaded=true;
        scheduleFresh=issues.length===0;
        if(issues.length)errors.push("Schedule needs review: "+issues.slice(0,3).join(" ")+" Displaying the latest sheet.");
      }else errors.push("Schedule could not be parsed reliably; keeping previous data.");
    }
    let scheduleCached=!scheduleLoaded;
    if(scheduleCached&&!state.schedule.length)state.schedule=FALLBACK_SCHEDULE;
    let resultsFresh=false;
    if(loaded["Results recording"]){
      const parsed=parseResults(loaded["Results recording"]);
      const issues=validateResultData(parsed,state.schedule);
      // This feed is independent of the Schedule feed: changed match times
      // never invalidate results or standings. Keep the fetched results visible
      // even if the schedule is cached or a separate integrity check warns.
      state.results=parsed;
      resultsFresh=true;
      if(issues.length)errors.push("Results recording: "+issues.slice(0,2).join(" | ")+(issues.length>2?" | "+(issues.length-2)+" more issue(s).":"")+" Live results are still displayed.");
    }
    if(loaded.Knockout)state.knockout=parseKnockout(loaded.Knockout);
    const sheetStandings=loaded.Standing?parseStandings(loaded.Standing):[];
    // One canonical calculation from recorded games, avoiding conflicting sheet ratios.
    if(resultsFresh&&state.groups.length)state.standings=deriveStandings();
    else if(sheetStandings.length===42&&!state.standings.length)state.standings=sheetStandings;
    dataFreshness.schedule=scheduleFresh;
    dataFreshness.results=resultsFresh;
    dataFreshness.standings=resultsFresh&&state.groups.length===42;
    if(loaded.Announcements){
      const merged=[...FALLBACK_ANNOUNCEMENTS];
      for(const notice of parseAnnouncements(loaded.Announcements)){
        const index=merged.findIndex(x=>x.id===notice.id);
        if(index>=0)merged[index]=notice;else merged.push(notice);
      }
      state.announcements=merged;
    }else if(!state.announcements.length){
      state.announcements=[...FALLBACK_ANNOUNCEMENTS];
    }

    const coreOk=state.groups.length>0&&state.schedule.length>0;
    // The status summarizes feed freshness; it is not a gate for displaying
    // either sheet. A rescheduled fixture's date/time mismatch is irrelevant.
    const liveCore=Boolean(loaded.Groups&&loaded.Schedule&&loaded["Results recording"])&&scheduleLoaded&&resultsFresh;
    status.dataset.results=String(state.results.length);
    status.dataset.standings=String(state.standings.length);
    if(coreOk&&liveCore&&errors.length===0){
      status.textContent="Up to date";
      status.className="status-pill live";
    }else if(coreOk){
      status.textContent="Updates delayed";
      status.className="status-pill fallback";
    }else{
      status.textContent="Updates unavailable";
      status.className="status-pill fallback";
    }
    const warning=[
      ...(scheduleCached?["Match times may have changed. Please check with your opponent before playing."]:[]),
      ...(errors.length?["Some information may be out of date. Please try refreshing."]:[])
    ];
    if(errors.length)console.warn("Tournament data diagnostics:",errors);
    if(errBox&&warning.length){
      errBox.style.display="block";
      errBox.textContent=[...new Set(warning)].join(" ");
    }
    const now=new Date();
    lastRefreshAt=Date.now();
    if(checked){
      const time=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Prague"}).format(now);
      checked.textContent="Checked "+time+" Prague time"+(liveCore?"":" · some data may be older");
    }
    status.title=liveCore?"Latest tournament updates available.":"Some updates may be delayed.";
    renderAll();
    if(refreshBtn)refreshBtn.disabled=false;
  })();
  try{return await refreshInFlight}
  finally{refreshInFlight=null}
}

function renderFeaturedRematches(){
  const panel=$("featuredRematchesPanel");
  const list=$("featuredRematchesList");
  if(!panel||!list)return;
  const fixtures=FEATURED_2025_REMATCHES.map(feature=>{
    const pair=feature.players.map(sheetKey).sort().join("|");
    const match=state.schedule.find(m=>sheetKey(m.group)===sheetKey(feature.group)
      && [sheetKey(m.p1),sheetKey(m.p2)].sort().join("|")===pair);
    return match&&rematch2025(match)?{match,feature}:null;
  }).filter(Boolean).sort((a,b)=>matchTime(a.match)-matchTime(b.match));
  panel.hidden=fixtures.length===0;
  if(!fixtures.length){list.innerHTML="";return}
  $("featuredRematchesSubtitle").textContent=fixtures.length+" historical "+(fixtures.length===1?"rematch":"rematches")+" still ahead — highlights disappear once results are recorded.";
  list.innerHTML=fixtures.map(({match:m,feature:f})=>
    '<article class="rematch-feature-card">'+
      '<div class="rematch-feature-top"><span class="rematch-tag">2025 rematch</span><span class="rematch-feature-date">'+esc(fmtDate(m.date))+' · Group '+esc(m.group)+'</span></div>'+
      '<div class="rematch-feature-players"><strong>'+esc(m.p1)+'</strong><span>vs</span><strong>'+esc(m.p2)+'</strong></div>'+
      '<p class="rematch-feature-story">'+esc(f.story)+'</p>'+
      (f.note?'<p class="rematch-feature-note">'+esc(f.note)+'</p>':'<p class="rematch-feature-time">Scheduled '+esc(m.time||"time TBC")+' · subject to rearrangement</p>')+
    '</article>').join("");
}

// The homepage celebrates played matches; forfeits remain recorded everywhere else.
function homepageVisibleResults(results){
  return sortedResults(results.filter(r=>String(r.forfeit||"").trim().toUpperCase()!=="Y")).slice(0,6);
}
function renderHome(){renderProgress();renderLeagueStories();renderMyMatches();}
function renderMyMatches(){
  const q=sheetKey($("homePlayerSearch").value),el=$("myMatches");
  if(q.length<2){el.innerHTML="";$("playerDashboard").innerHTML="";return}
  const found=[...new Set(state.groups.map(p=>p.player))].filter(p=>sheetKey(p).includes(q));
  const exact=found.find(p=>sheetKey(p)===q);
  const players=exact?[exact]:found;
  if(players.length>1){
    $("playerDashboard").innerHTML='<p class="small-note">Select your name to see only your fixtures.</p>';
    el.innerHTML='<div class="player-choice-list">'+players.map(p=>
      '<button type="button" class="player-choice" data-player-name="'+esc(p)+'">'+esc(p)+'</button>'
    ).join("")+'</div>';
    return;
  }
  if(!players.length){
    $("playerDashboard").innerHTML="";
    el.innerHTML='<p class="muted-empty">No matching player found. Try another spelling.</p>';
    return;
  }
  const player=players[0];
  const matches=state.schedule.filter(m=>sheetKey(m.p1)===sheetKey(player)||sheetKey(m.p2)===sheetKey(player));
  const completed=matches.filter(m=>Boolean(resultForMatch(m))).sort((x,y)=>matchTime(y)-matchTime(x));
  const pending=matches.filter(m=>!resultForMatch(m)&&matchTime(m)<Date.now()).sort((x,y)=>matchTime(y)-matchTime(x));
  const upcoming=matches.filter(m=>!resultForMatch(m)&&matchTime(m)>=Date.now()).sort((x,y)=>matchTime(x)-matchTime(y));
  renderPlayerDashboard(players);
  const group=(label,items,kind)=>items.length?
    '<section class="player-fixture-group"><h4>'+label+' <span>'+items.length+'</span></h4>'+
    (kind==="pending"?'<p class="player-fixture-hint">Scheduled time passed. The match may have been rearranged or its result not yet recorded.</p>':"")+
    '<div class="player-fixture-list">'+items.map(m=>playerMatchCard(m,player)).join("")+'</div></section>':"";
  el.innerHTML=matches.length
    ?group("Remaining matches · arranged time",upcoming,"upcoming")+group("Awaiting result",pending,"pending")+group("Recorded results",completed,"completed")
    :'<p class="muted-empty">No group-stage fixtures found for this player.</p>';
}

function resultScoreSummary(r){
  if(r.forfeit==="Y")return "Forfeit";
  const fromSheet=scorePair(r.setScore);
  if(fromSheet)return Math.max(...fromSheet)+"–"+Math.min(...fromSheet);
  let p1=0,p2=0;
  for(const s of r.scores||[]){
    const pair=scorePair(s);
    if(pair){if(pair[0]>pair[1])p1++;else if(pair[1]>pair[0])p2++}
  }
  return p1||p2?Math.max(p1,p2)+"–"+Math.min(p1,p2):"Result recorded";
}
function isFiveGameMatch(r){
  if(r.forfeit==="Y")return false;
  const pair=scorePair(r.setScore);
  return pair?Math.min(...pair)===2&&Math.max(...pair)===3:(r.scores||[]).length===5;
}
function resultTimestamp(r){
  const stamp=norm(r.updatedAt);
  if(stamp){
    const normalized=stamp.replace(" ","T");
    const parsed=Date.parse(normalized);
    if(Number.isFinite(parsed))return parsed;
  }
  const date=norm(r.date);
  if(date){
    const parsed=Date.parse(date);
    if(Number.isFinite(parsed))return parsed;
  }
  return 0;
}
function sortedResults(results){
  return [...results].sort((a,b)=>resultTimestamp(b)-resultTimestamp(a)||(b.rowIndex??0)-(a.rowIndex??0));
}
function isComeback(r){
  if(r.forfeit==="Y"||!Array.isArray(r.scores)||r.scores.length!==5)return false;
  const first=r.scores.slice(0,2).map(scorePair),last=r.scores.slice(2).map(scorePair);
  if(first.some(x=>!x)||last.some(x=>!x))return false;
  const downFirst=first.every(x=>x[0]<x[1]);
  const downSecond=first.every(x=>x[1]<x[0]);
  return (downFirst&&last.every(x=>x[0]>x[1]))||(downSecond&&last.every(x=>x[1]>x[0]));
}
function standingsStories(){
  const playedResults=state.results.filter(r=>String(r.forfeit||"").trim().toUpperCase()!=="Y");
  const groups="ABCDEFG".split("").map(group=>{
    const fixtures=state.schedule.filter(m=>m.group===group);
    const players=[...new Set(fixtures.flatMap(m=>[m.p1,m.p2]).filter(Boolean))];

    const officialRows=players.map(player=>{
      const results=state.results.filter(r=>r.group===group&&
        (sheetKey(r.p1)===sheetKey(player)||sheetKey(r.p2)===sheetKey(player)));
      const wins=results.filter(r=>sheetKey(r.winner)===sheetKey(player)).length;
      return {player,wins,losses:results.length-wins,played:results.length,remaining:Math.max(0,5-results.length),maxWins:wins+Math.max(0,5-results.length)};
    }).sort((a,b)=>b.wins-a.wins||a.losses-b.losses||a.played-b.played||a.player.localeCompare(b.player));

    const playedRows=players.map(player=>{
      const results=playedResults.filter(r=>r.group===group&&
        (sheetKey(r.p1)===sheetKey(player)||sheetKey(r.p2)===sheetKey(player)));
      const wins=results.filter(r=>sheetKey(r.winner)===sheetKey(player)).length;
      return {player,wins,played:results.length};
    }).sort((a,b)=>b.wins-a.wins||b.played-a.played||a.player.localeCompare(b.player));

    const clinched=officialRows.filter(x=>{
      if(x.played<3)return false;
      const others=officialRows.filter(y=>y.player!==x.player);
      return others.filter(y=>y.maxWins>=x.wins).length<=1;
    });

    return {group,officialRows,playedRows,clinched};
  });

  const stories=[];

  for(const g of groups){
    if(!g.clinched.length)continue;
    const names=g.clinched.map(x=>x.player);
    stories.push({
      priority:120,
      group:g.group,
      title:names.length===1?"Ticket punched in Group "+g.group:"Two tickets punched in Group "+g.group,
      body:names.join(" & ")+" "+(names.length===1?"has":"have")+" secured a top-two place — the final order is still there to be fought for."
    });
  }

  // Official standings can make a good story even when some recorded wins are
  // walkovers. We mention only the records, never the walkover itself, and
  // always make clear that the rest of the group is still in the race.
  for(const g of groups){
    if(stories.some(s=>s.group===g.group&&s.priority>=120))continue;
    const unbeaten=g.officialRows.filter(x=>x.played>=2&&x.losses===0&&x.wins>=2);
    if(unbeaten.length>=2){
      const leaders=unbeaten.slice(0,3);
      const leadWins=Math.max(...leaders.map(x=>x.wins));
      const title=leaders.length>=3
        ?"Group "+g.group+" is heating up"
        :"Momentum at the top of Group "+g.group;
      const body=leaders.length>=3
        ? leaders.map(x=>x.player+" "+x.wins+"–0").join(" · ")+
          " — three unbeaten runs, two automatic places, and nothing locked yet. This race has plenty of twists left."
        : leaders.map(x=>x.player+" "+x.wins+"–0").join(" · ")+
          " — they have the momentum, but no ticket is punched yet. The door is still open for the rest of Group "+g.group+".";
      const equalPerfectPair=leaders.length===2&&leaders.every(x=>x.losses===0&&x.wins===leadWins)&&leadWins>=3;
      stories.push({
        priority:equalPerfectPair?108:95+leadWins+(leaders.length>=3?2:0),
        group:g.group,
        title:equalPerfectPair?"Two perfect records, one Group "+g.group+" race":title,
        body:equalPerfectPair
          ? leaders.map(x=>x.player+" "+x.wins+"–0").join(" · ")+
            " — two flawless records side by side, and neither has broken clear. Group "+g.group+" is setting up beautifully."
          : body
      });
    }
  }

  for(const g of groups){
    if(stories.some(s=>s.group===g.group))continue;
    const perfect=g.playedRows.filter(x=>x.played>=2&&x.wins===x.played);
    if(perfect.length>=3){
      const leaders=perfect.slice(0,3);
      stories.push({
        priority:80+Math.max(...leaders.map(x=>x.wins)),
        group:g.group,
        title:"Three perfect starts in Group "+g.group,
        body:leaders.map(x=>x.player+" "+x.wins+"–0").join(" · ")+" — three clean starts, but there is still plenty of room for the group to turn."
      });
    }else if(perfect.length===2){
      stories.push({
        priority:70+Math.max(...perfect.map(x=>x.wins)),
        group:g.group,
        title:"Two perfect starts, one open race in Group "+g.group,
        body:perfect.map(x=>x.player+" "+x.wins+"–0").join(" · ")+" — a sparkling start for both, but there is still plenty of time for the group to reshuffle."
      });
    }
  }

  for(const g of groups){
    if(stories.some(s=>s.group===g.group))continue;
    const leader=g.playedRows.find(x=>x.played>=3&&x.wins===x.played);
    if(!leader)continue;
    stories.push({
      priority:65+leader.wins,
      group:g.group,
      title:leader.player+" is setting the pace in Group "+g.group,
      body:leader.wins+" matches, "+leader.wins+" wins — a perfect start, but there is still plenty of group-stage story left to write."
    });
  }

  for(const g of groups){
    if(stories.some(s=>s.group===g.group))continue;
    const active=g.officialRows.filter(x=>x.played>0);
    if(active.length<4)continue;
    const maxWins=Math.max(...active.map(x=>x.wins));
    const close=active.filter(x=>maxWins-x.wins<=1);
    if(close.length>=4){
      stories.push({
        priority:50,
        group:g.group,
        title:"Group "+g.group+" is anyone's game",
        body:close.length+" players sit within one win of the lead — one good match can still change the whole picture."
      });
    }
  }

  return stories.sort((a,b)=>b.priority-a.priority||a.group.localeCompare(b.group));
}

function qualificationSnapshot(rows){
  const byGroup={};
  for(const g of "ABCDEFG"){
    byGroup[g]=rows.filter(x=>x.group===g&&x.matches>=3).sort(compareRank);
  }
  const automatic=[];
  const thirds=[];
  for(const g of "ABCDEFG"){
    if(byGroup[g][0])automatic.push(sheetKey(byGroup[g][0].player));
    if(byGroup[g][1])automatic.push(sheetKey(byGroup[g][1].player));
    if(byGroup[g][2])thirds.push(byGroup[g][2]);
  }
  const wildcard=thirds.sort(compareRank).slice(0,2).map(x=>sheetKey(x.player));
  return {
    automatic:new Set(automatic),
    wildcard:new Set(wildcard),
    qualified:new Set([...automatic,...wildcard])
  };
}
function hypotheticalStandings(match,winnerName){
  return state.standings.map(x=>{
    const copy={...x};
    const isP1=sheetKey(x.player)===sheetKey(match.p1);
    const isP2=sheetKey(x.player)===sheetKey(match.p2);
    if(!isP1&&!isP2)return copy;
    copy.matches=(copy.matches||0)+1;
    if(sheetKey(x.player)===sheetKey(winnerName))copy.wins=(copy.wins||0)+1;
    else copy.losses=(copy.losses||0)+1;
    copy.winRate=copy.matches?copy.wins/copy.matches:0;
    // Set ratio and point differential stay at their current values because the
    // future scoreline is unknown. This keeps the scenario conservative.
    return copy;
  });
}
function qualificationImpact(match){
  const s1=qualificationSnapshot(hypotheticalStandings(match,match.p1));
  const s2=qualificationSnapshot(hypotheticalStandings(match,match.p2));
  const changed=[...new Set([...s1.qualified,...s2.qualified])]
    .filter(k=>s1.qualified.has(k)!==s2.qualified.has(k)).length;
  const automaticChanged=[...new Set([...s1.automatic,...s2.automatic])]
    .filter(k=>s1.automatic.has(k)!==s2.automatic.has(k)).length;
  const wildcardChanged=[...new Set([...s1.wildcard,...s2.wildcard])]
    .filter(k=>s1.wildcard.has(k)!==s2.wildcard.has(k)).length;
  return {changed,automaticChanged,wildcardChanged,score:changed*20+automaticChanged*12+wildcardChanged*8};
}

function upcomingLeagueStories(){
  const resultKeys=new Set(state.results.map(r=>pairKey(r.group,r.p1,r.p2)));
  const future=state.schedule
    .filter(m=>!resultKeys.has(pairKey(m.group,m.p1,m.p2)))
    .filter(m=>matchTime(m)>=Date.now())
    .sort((a,b)=>matchTime(a)-matchTime(b));

  const rowsByGroup={};
  for(const g of "ABCDEFG"){
    rowsByGroup[g]=state.standings.filter(x=>x.group===g).sort(compareRank);
  }

  const rowFor=(group,player)=>(rowsByGroup[group]||[]).find(x=>sheetKey(x.player)===sheetKey(player));

  const strengthCandidates=future.map(m=>{
    const a=rowFor(m.group,m.p1),b=rowFor(m.group,m.p2);
    if(!a||!b)return null;
    const unbeatenA=a.matches>=3&&a.losses===0;
    const unbeatenB=b.matches>=3&&b.losses===0;
    const perfectPair=unbeatenA&&unbeatenB;
    const strongPair=a.matches>=3&&b.matches>=3&&a.winRate>=.67&&b.winRate>=.67;
    if(!perfectPair&&!strongPair)return null;
    const score=(perfectPair?100:70)+(a.wins+b.wins)*3+(a.setRatio+b.setRatio)*10;
    return {m,a,b,score,perfectPair,key:pairKey(m.group,m.p1,m.p2)};
  }).filter(Boolean).sort((x,y)=>y.score-x.score||matchTime(x.m)-matchTime(y.m));

  const strengths=strengthCandidates.slice(0,3).map(({m,a,b,perfectPair,key},index)=>{
    const perfectTitles=[
      "Perfect records collide in Group "+m.group,
      "Something has to give in Group "+m.group,
      "Unbeaten head-to-head in Group "+m.group
    ];
    const perfectEndings=[
      " — two unbeaten records, one table, and something has to give.",
      " — both have been flawless so far; this is the match that finally separates them.",
      " — neither has dropped a match yet, but that cannot still be true when this one is over."
    ];
    return {
      kind:"strength",
      key,
      group:m.group,
      title:perfectPair?perfectTitles[index%perfectTitles.length]:"Heavyweight meeting in Group "+m.group,
      body:m.p1+" ("+a.wins+"–"+a.losses+") meets "+m.p2+" ("+b.wins+"–"+b.losses+") on "+fmtDate(m.date)+
        (perfectPair
          ?perfectEndings[index%perfectEndings.length]
          :" — two of the group’s strongest current records go head-to-head.")
    };
  });

  const strengthKeys=new Set(strengths.map(x=>x.key));
  const qualCandidates=future.map(m=>{
    const rows=rowsByGroup[m.group]||[];
    const a=rowFor(m.group,m.p1),b=rowFor(m.group,m.p2);
    if(!a||!b)return null;
    const ra=rows.findIndex(x=>sheetKey(x.player)===sheetKey(m.p1))+1;
    const rb=rows.findIndex(x=>sheetKey(x.player)===sheetKey(m.p2))+1;
    if(!ra||!rb)return null;

    const impact=qualificationImpact(m);
    if(impact.score<=0)return null;

    // Prefer fixtures whose winner can actually alter automatic qualification
    // or wildcard membership in the current scenario.
    const relevance=(ra<=4?5:0)+(rb<=4?5:0);
    return {
      m,a,b,ra,rb,key:pairKey(m.group,m.p1,m.p2),
      impact,
      score:impact.score+relevance
    };
  }).filter(Boolean)
    .filter(x=>!strengthKeys.has(x.key))
    .sort((x,y)=>y.score-x.score||matchTime(x.m)-matchTime(y.m));

  const qualifications=qualCandidates.slice(0,3).map(({m,key,impact})=>({
    kind:"qualification",
    key,
    group:m.group,
    title:"Qualification watch in Group "+m.group,
    body:m.p1+" and "+m.p2+" meet on "+fmtDate(m.date)+
      (impact.automaticChanged
        ?" — depending on the winner, the current automatic-qualification picture changes."
        :impact.wildcardChanged
          ?" — depending on the winner, the current wildcard picture changes."
          :" — this result changes who sits inside the current knockout field.")
  }));

  return {strengths,qualifications};
}

function renderLeagueStories(){
  const panel=$("aroundLeaguePanel"),list=$("aroundLeague");
  if(!panel||!list)return;

  const standingStories=standingsStories();
  const upcoming=upcomingLeagueStories();
  const chosen=[];
  const usedKeys=new Set();

  const addStory=story=>{
    if(!story||chosen.length>=6)return;
    if(story.key&&usedKeys.has(story.key))return;
    chosen.push(story);
    if(story.key)usedKeys.add(story.key);
  };

  // 1) What is about to matter.
  upcoming.strengths.slice(0,2).forEach(addStory);
  upcoming.qualifications.slice(0,2).forEach(addStory);

  // 2) Cross-group achievement: perfect 5–0 group stages deserve one shared
  // headline instead of several repetitive qualification cards.
  const perfectFinishers=state.standings
    .filter(x=>x.matches===5&&x.wins===5&&x.losses===0)
    .sort((a,b)=>a.group.localeCompare(b.group));
  if(perfectFinishers.length){
    addStory({
      kind:"achievement",
      key:"perfect-finishers:"+perfectFinishers.map(x=>sheetKey(x.player)).join("|"),
      group:"",
      title:perfectFinishers.length===1
        ?perfectFinishers[0].player+" completes a perfect group stage"
        :perfectFinishers.length+" perfect group stages",
      body:perfectFinishers.map(x=>x.player+" (Group "+x.group+")").join(" · ")+
        " — 5 matches, 5 wins, and a flawless group-stage record."
    });
  }

  // 3) Find the tightest current three-way race near the top.
  const tightRaces="ABCDEFG".split("").map(group=>{
    const rows=state.standings.filter(x=>x.group===group&&x.matches>=3).sort(compareRank);
    if(rows.length<3)return null;
    const top=rows.slice(0,3);
    const spread=top[0].wins-top[2].wins;
    if(spread>1)return null;
    return {group,top,spread};
  }).filter(Boolean).sort((a,b)=>a.spread-b.spread||b.top[2].wins-a.top[2].wins);

  if(tightRaces[0]){
    const r=tightRaces[0];
    addStory({
      kind:"race",
      key:"tight-race:"+r.group,
      group:r.group,
      title:"Three-way squeeze in Group "+r.group,
      body:r.top.map(x=>x.player+" "+x.wins+"–"+x.losses).join(" · ")+
        " — only one win separates the top three, so the final order is still very much alive."
    });
  }

  // 4) Keep one qualification milestone if space remains.
  const milestone=standingStories.find(s=>s.priority>=120&&!chosen.some(x=>x.group&&x.group===s.group));
  addStory(milestone);

  // 5) One memorable completed match, weighted by standings relevance and recency.
  if(chosen.length<6){
    const now=Date.now();
    const fiveGameCandidates=sortedResults(state.results)
      .filter(r=>r.forfeit!=="Y"&&isFiveGameMatch(r))
      .filter(r=>{
        const pairs=(r.scores||[]).map(scorePair).filter(Boolean);
        return pairs.length===5&&pairs.every(([a,b])=>a>0&&b>0);
      })
      .map(r=>{
        const a=state.standings.find(x=>sheetKey(x.player)===sheetKey(r.p1));
        const b=state.standings.find(x=>sheetKey(x.player)===sheetKey(r.p2));
        const importance=(a?.wins||0)+(b?.wins||0)+((a?.winRate||0)+(b?.winRate||0))*4;
        const t=new Date(r.date||"").getTime();
        const ageDays=Number.isFinite(t)?Math.max(0,(now-t)/86400000):99;
        const recency=Math.max(0,8-ageDays);
        return {r,score:importance+recency};
      })
      .sort((x,y)=>y.score-x.score);
    const playedFiveGame=fiveGameCandidates[0]?.r;

    if(playedFiveGame){
      const pairs=playedFiveGame.scores.map(scorePair).filter(Boolean);
      const fifth=pairs[4];
      addStory({
        kind:"result",
        key:"result:"+pairKey(playedFiveGame.group,playedFiveGame.p1,playedFiveGame.p2),
        group:playedFiveGame.group,
        title:"Five games, right to the finish in Group "+playedFiveGame.group,
        body:playedFiveGame.p1+" and "+playedFiveGame.p2+
          " went all the way to a deciding fifth"+
          (fifth?" ("+fifth[0]+"–"+fifth[1]+")":"")+
          " — one of the group stage’s most hard-fought finishes."
      });
    }
  }

  // Fill any remaining space with the strongest non-duplicate standings story.
  for(const s of standingStories){
    if(chosen.length>=6)break;
    if(chosen.some(x=>x.group===s.group&&x.title===s.title))continue;
    addStory(s);
  }

  panel.hidden=!chosen.length;
  list.innerHTML=chosen.slice(0,6).map(x=>
    '<article class="league-story"><strong>'+esc(x.title)+'</strong><p>'+esc(x.body)+'</p></article>'
  ).join("");
}

function renderResults(){
  const list=$("resultsList"),count=$("resultsCount");
  const notice=$("resultsSourceNotice");
  if(notice){
    notice.hidden=dataFreshness.results;
    notice.textContent=dataFreshness.results?"":"Some results may be out of date. Please try refreshing.";
  }
  if(!list)return;
  const q=sheetKey($("resultsSearch")?.value||"");
  const group=$("resultsGroupFilter")?.value||"";
  const results=sortedResults(state.results.filter(r=>(!group||r.group===group)&&
    (!q||sheetKey(r.p1).includes(q)||sheetKey(r.p2).includes(q)||sheetKey(r.winner).includes(q))));
  if(count)count.textContent=results.length+" of "+state.results.length+" recorded results";
  list.innerHTML=results.length?results.map(r=>{
    const score=resultScoreSummary(r);
    const games=r.scores?.length&&r.forfeit!=="Y"
      ?'<div class="result-games"><span>Game scores (Player 1–Player 2)</span><strong>'+
        r.scores.map(esc).join(' · ')+'</strong></div>':"";
    return '<article class="result-browser-card">'+
      '<div class="result-browser-top"><span>Group '+esc(r.group)+(r.date?' · '+esc(fmtDate(r.date)):'')+'</span>'+
      (isFiveGameMatch(r)?'<span class="close-match-tag">Five-game thriller</span>':"")+'</div>'+
      '<div class="result-browser-players"><span>'+esc(r.p1)+'</span><b>vs</b><span>'+esc(r.p2)+'</span></div>'+
      '<div class="result-browser-winner"><strong>'+esc(r.winner)+'</strong> won'+(score==="Forfeit"?' by forfeit':score==="Result recorded"?"":' '+esc(score))+'</div>'+
      games+'</article>';
  }).join(""):'<p class="muted-empty">No recorded results match your search.</p>';
}

function renderSchedule(){
  const notice=$("scheduleSourceNotice");
  if(notice){
    notice.hidden=dataFreshness.schedule;
    notice.textContent=dataFreshness.schedule?"":"Match times may have changed. Please confirm with your opponent before playing.";
  }
  const q=sheetKey($("scheduleSearch").value),g=$("groupFilter").value,w=$("weekFilter").value;
  const matches=state.schedule.filter(m=>(!g||m.group===g)&&(!w||String(m.week)===w)&&
    (!q||sheetKey(m.p1).includes(q)||sheetKey(m.p2).includes(q)));
  const cards=matches.map(m=>{
    const r=resultForMatch(m),past=matchTime(m)<Date.now();
    const status=r?(r.forfeit==="Y"?"Completed · forfeit":"Completed · "+resultScoreSummary(r)):
      past?"Time passed · awaiting update":"Scheduled";
    return '<article class="mobile-schedule-card">'+
      '<div class="mobile-schedule-top"><strong>Group '+esc(m.group)+'</strong><span>Week '+esc(m.week)+'</span></div>'+
      '<div class="mobile-schedule-players">'+esc(m.p1)+' <span>vs</span> '+esc(m.p2)+'</div>'+
      '<div class="mobile-schedule-bottom"><span>'+esc(fmtDate(m.date))+' · '+esc(m.time)+' Prague</span>'+
      '<span class="schedule-table-status '+(r?"completed":past?"pending":"scheduled")+'">'+esc(status)+'</span></div>'+
      (r?"":'<button class="mini-action schedule-reschedule" type="button" data-reschedule-match="'+esc(pairKey(m.group,m.p1,m.p2))+'">Reschedule</button>')+
      '</article>';
  }).join("");
  $("scheduleTableWrap").innerHTML='<div class="mobile-schedule-list">'+cards+'</div><div class="table-wrap desktop-schedule-table"><table><thead><tr>'+
    '<th>Week</th><th>Date</th><th>Time</th><th>Group</th><th>Player 1</th><th>Player 2</th><th>Status</th>'+
    '</tr></thead><tbody>'+matches.map(m=>{
      const r=resultForMatch(m);
      const past=matchTime(m)<Date.now();
      const label=r?'Completed'+(r.forfeit==="Y"?' · forfeit':' · '+resultScoreSummary(r)):
        past?'Time passed · update pending':'Scheduled';
      return '<tr><td>'+esc(m.week)+'</td><td>'+esc(fmtDate(m.date))+'</td><td>'+esc(m.time)+'</td>'+
        '<td>'+esc(m.group)+'</td><td>'+esc(m.p1)+'</td><td>'+esc(m.p2)+rematchMarkup(m,true)+'</td>'+
        '<td><span class="schedule-table-status '+(r?'completed':past?'pending':'scheduled')+'">'+esc(label)+'</span>'+
        (r?"":'<button class="mini-action schedule-reschedule" type="button" data-reschedule-match="'+esc(pairKey(m.group,m.p1,m.p2))+'">Reschedule</button>')+
        '</td></tr>';
    }).join("")+'</tbody></table></div>'+
    (!matches.length?'<p class="muted-empty">No matches found for these filters.</p>':"");
}

function renderGroups(){
  $("groupsGrid").innerHTML="ABCDEFG".split("").map(g=>`<div class="group-card"><h3>Group ${g}</h3>${state.groups.filter(x=>x.group===g).map(p=>`<div class="player-row"><span>${esc(p.player)}</span><span class="role">${esc(p.role)}</span></div>`).join("")}</div>`).join("");
}
function renderStandings(){
  const notice=$("standingsSourceNotice");
  if(notice){
    notice.hidden=dataFreshness.standings;
    notice.textContent=dataFreshness.standings?"":"Standings may be out of date. Please try refreshing.";
  }
  const el=$("standingsGrid");
  if(!state.standings.length){
    el.innerHTML='<p class="muted-empty">Waiting for live standings data.</p>';$("wildcardTable").innerHTML="";$("qualifiers").innerHTML="";return;
  }
  const e=eligibleByGroup();
  const all=new Set(state.schedule.map(m=>pairKey(m.group,m.p1,m.p2)));
  const recorded=new Set(state.results.map(r=>pairKey(r.group,r.p1,r.p2)));
  const finished=all.size===105&&[...all].every(k=>recorded.has(k));
  const wc=wildcards();
  const pendingTies="ABCDEFG".split("").some(g=>unresolvedTie(e[g]?.[1],e[g]?.[2]))||unresolvedTie(wc[1],wc[2]);
  $("qualifiersTitle").textContent=finished&&!pendingTies?"Round of 16 field":"Projected Round of 16 field";
  $("qualifiersNote").textContent=pendingTies?"A qualifying-place tie remains unresolved. The Sports Representative will decide it.":
    finished?"Based on all recorded group-stage results.":"Current positions only — qualification is not yet final.";
  el.innerHTML="ABCDEFG".split("").map(g=>{
    const a=state.standings.filter(x=>x.group===g).sort(compareRank);
    const eligible=e[g]||[];
    const q=new Set(eligible.slice(0,2).filter(x=>qualificationStatus(x,eligible,wc)==="Automatic position").map(x=>x.player));
    return `<div class="group-standing"><div class="group-title">Group ${g}</div><div class="table-wrap"><table><thead><tr><th>#</th><th>Player</th><th title="Wins">W</th><th title="Losses">L</th><th title="Matches played">P</th><th title="Win rate">Win%</th><th title="Share of games won">Set%</th><th>KO eligibility</th></tr></thead><tbody>${a.map((x,i)=>`<tr class="${q.has(x.player)?"rank-auto":""}"><td>${i>0&&unresolvedTie(a[i-1],x)?"=":i+1}</td><td>${esc(x.player)} ${qualificationStatus(x,eligible,wc)==="Tie — decision pending"?'<span class="badge">Tie · decision pending</span>':q.has(x.player)?(finished&&!pendingTies?'<span class="badge qual">Qualified</span>':'<span class="badge qual">In position</span>'):""}</td><td>${x.wins}</td><td>${x.losses}</td><td>${x.matches}</td><td>${pct(x.winRate)}</td><td>${pct(x.setRatio)}</td><td><span class="eligibility-tag ${x.matches>=3?"eligible":"not-yet"}">${x.matches>=3?"Eligible":Math.min(x.matches,3)+"/3 played"}</span></td></tr>`).join("")}</tbody></table></div></div>`;
  }).join("");
  const context=$("wildcardContext");
  if(context){
    if(unresolvedTie(wc[1],wc[2])){
      context.textContent="The final wildcard position is tied on every ranking criterion. A tiebreak decision is pending.";
    }else if(wc.length>=3&&wc[1].wins===wc[2].wins){
      context.textContent="Close race: the second and third wildcard candidates are tied on wins. The published tiebreakers determine their order.";
    }else if(wc.length>=3&&wc[1].wins-wc[2].wins===1){
      context.textContent="Close race: one win separates the second and third wildcard candidates. Positions can still change.";
    }else{
      context.textContent="Only players with at least 3 recorded matches appear here. Positions remain provisional until the group stage ends.";
    }
  }
  $("wildcardTable").innerHTML=`<div class="table-wrap"><table><thead><tr><th>#</th><th>Group</th><th>Player</th><th>W</th><th>P</th><th>Win%</th><th>Set%</th><th>PD</th></tr></thead><tbody>${wc.map((x,i)=>`<tr class="${i<2&&!unresolvedTie(wc[1],wc[2])?"rank-wild":""}"><td>${i>0&&unresolvedTie(wc[i-1],x)?"=":i+1}</td><td>${x.group}</td><td>${esc(x.player)}</td><td>${x.wins}</td><td>${x.matches}</td><td>${pct(x.winRate)}</td><td>${pct(x.setRatio)}</td><td>${x.pointDiff}</td></tr>`).join("")}</tbody></table></div>`;
  const q=[];for(const g of "ABCDEFG"){
    if(e[g]?.[0]&&!unresolvedTie(e[g][0],e[g][2]))q.push([g+"1",e[g][0].player]);
    if(e[g]?.[1]&&!unresolvedTie(e[g][1],e[g][2]))q.push([g+"2",e[g][1].player]);
    if(unresolvedTie(e[g]?.[1],e[g]?.[2]))q.push([g+"2","Tie — decision pending"]);
  }
  if(wc[0])q.push(["WC1",wc[0].player]);
  if(wc[1])q.push(["WC2",unresolvedTie(wc[1],wc[2])?"Tie — decision pending":wc[1].player]);
  $("qualifiers").innerHTML=`<div class="qual-list">${q.map(([s,p])=>`<div class="qual-item"><strong>${s}</strong> • ${esc(p)}</div>`).join("")}</div>`;
}

let scoreWriteEnabled=false, scoreSubmitting=false;
function scoreMatchKey(m){return [m.group,m.p1,m.p2].join("|")}
function matchHasResult(m){return Boolean(resultForMatch(m))}
function renderScoreForm(){
  const selector=$("scoreMatchSelect");
  if(!selector)return;
  const oldMatch=selectedScoreMatch();
  const oldKey=oldMatch?scoreMatchKey(oldMatch):"";
  const search=sheetKey($("scoreMatchSearch")?.value||"");
  const matches=state.schedule.filter(m=>m.p1&&m.p2).slice()
    .sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.time||"").localeCompare(b.time||""));
  const unique=new Map();
  for(const m of matches)unique.set(scoreMatchKey(m),m);
  scoreFormMatches=[...unique.values()];
  const visible=scoreFormMatches.map((m,i)=>({m,i})).filter(({m})=>
    !search||sheetKey(m.p1).includes(search)||sheetKey(m.p2).includes(search)||
    sheetKey("group "+m.group).includes(search));
  const promptText=!visible.length
    ?"No matches found — try another name"
    :search
      ?visible.length+" "+(visible.length===1?"match":"matches")+" found — choose one"
      :"Choose your match…";
  selector.innerHTML='<option value="">'+promptText+'</option>'+
    visible.map(({m,i})=>{
      const recorded=matchHasResult(m);
      return '<option value="'+i+'">'+esc('Group '+m.group+' · '+m.p1+' vs '+m.p2+
        (recorded?' (recorded — can replace)':''))+'</option>';
    }).join("");
  const current=visible.find(({m})=>scoreMatchKey(m)===oldKey);
  if(current)selector.value=String(current.i);
  const newMatch=selectedScoreMatch();
  const changed=scoreMatchKey(newMatch||{group:"",p1:"",p2:""})!==oldKey;
  if(changed){
    document.querySelectorAll("#scoreGames input").forEach(x=>x.value="");
    if($("scoreEntryFeedback"))$("scoreEntryFeedback").textContent="";
  }
  showScoreMatch(!changed);
}
let scoreFormMatches=[];
function selectedScoreMatch(){
  const v=$("scoreMatchSelect")?.value;
  return v!=="" && v!=null ? scoreFormMatches[Number(v)] : null;
}
function scoreEntryIsForfeit(){return $("scoreResultType")?.value==="forfeit"}
function showScoreMatch(preserveFields=false){
  const m=selectedScoreMatch();
  const names=$("scoreSelectedMatch"),games=$("scoreGames");
  if(!names||!games)return;
  names.textContent=m?m.p1+" (Player 1) vs "+m.p2+" (Player 2)":"Choose a match to see the players' names.";
  const recorded=m&&resultForMatch(m);
  const existing=$("scoreExistingResult");
  if(existing){
    existing.hidden=!recorded;
    existing.textContent=recorded
      ?"Already recorded: "+recorded.winner+" won"+(recorded.forfeit==="Y"?" by forfeit":recorded.setScore?" "+recorded.setScore:"")+". Submitting again will replace this result."
      :"";
  }
  const forfeitWinner=$("scoreForfeitWinner");
  if(forfeitWinner){
    const oldWinner=preserveFields?forfeitWinner.value:"";
    forfeitWinner.innerHTML='<option value="">Choose the winner…</option>'+
      (m?'<option value="p1">'+esc(m.p1)+'</option><option value="p2">'+esc(m.p2)+'</option>':"");
    forfeitWinner.value=oldWinner;
  }
  if(!games.children.length){
    games.innerHTML=[0,1,2,3,4].map(i=>'<div class="score-game-row"><span>Game '+(i+1)+'</span><input aria-label="Game '+(i+1)+' Player 1 points" type="number" min="0" max="99" inputmode="numeric" data-side="0" data-game="'+i+'" placeholder="P1"><b>–</b><input aria-label="Game '+(i+1)+' Player 2 points" type="number" min="0" max="99" inputmode="numeric" data-side="1" data-game="'+i+'" placeholder="P2"></div>').join("");
  }
  if(!preserveFields){
    const type=$("scoreResultType");
    if(type)type.value=recorded?.forfeit==="Y"?"forfeit":"normal";
    const inputs=[...games.querySelectorAll("input")];
    inputs.forEach(input=>input.value="");
    if(recorded?.forfeit==="Y"){
      if(forfeitWinner)forfeitWinner.value=sheetKey(recorded.winner)===sheetKey(m.p1)?"p1":"p2";
    }else if(recorded?.scores?.length){
      recorded.scores.forEach((score,i)=>{
        const pair=scorePair(score);
        if(pair&&inputs[i*2]&&inputs[i*2+1]){
          inputs[i*2].value=String(pair[0]);
          inputs[i*2+1].value=String(pair[1]);
        }
      });
    }
  }
  updateScoreEntryType();
}
function updateScoreEntryType(){
  const forfeit=scoreEntryIsForfeit();
  if($("scoreNormalFields"))$("scoreNormalFields").hidden=forfeit;
  if($("scoreForfeitFields"))$("scoreForfeitFields").hidden=!forfeit;
  validateScoreForm();
}
function readScoreForm(){
  const cells=[...document.querySelectorAll("#scoreGames input")];
  const games=[];
  let sawGap=false;
  for(let i=0;i<5;i++){
    const left=cells[2*i]?.value.trim()??"",right=cells[2*i+1]?.value.trim()??"";
    if(!left&&!right){sawGap=true;continue}
    if(sawGap)throw Error("Fill the games in order, without skipping a row.");
    if(!left||!right)throw Error("Enter both players' points for game "+(i+1)+".");
    const x=Number(left),y=Number(right);
    if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>99||y>99 ||
      Math.max(x,y)<11 || Math.abs(x-y)<2 ||
      (Math.max(x,y)>11 && Math.abs(x-y)!==2))
      throw Error("Check game "+(i+1)+": win with at least 11 points, by 2.");
    games.push([x,y]);
  }
  if(games.length<3)throw Error("Enter at least three completed games.");
  let a=0,b=0;
  for(let i=0;i<games.length;i++){
    if(a===3||b===3)throw Error("Stop entering games once someone has won three.");
    if(games[i][0]>games[i][1])a++;else b++;
  }
  if(Math.max(a,b)!==3)throw Error("The winning player must win three games.");
  return {games,wins:[a,b]};
}
function validateScoreForm(){
  const btn=$("scoreSubmitBtn"),feedback=$("scoreEntryFeedback"),winner=$("scoreLiveWinner");
  if(!btn||!winner)return;
  btn.disabled=true;
  const match=selectedScoreMatch();
  if(!match){winner.textContent="Choose your match first.";return}
  try{
    let who,summary;
    if(scoreEntryIsForfeit()){
      const side=$("scoreForfeitWinner")?.value;
      if(side!=="p1"&&side!=="p2")throw Error("Choose who wins by forfeit.");
      who=side==="p1"?match.p1:match.p2;
      summary=who+" wins by forfeit. No games or points awarded.";
    }else{
      const result=readScoreForm();
      who=result.wins[0]===3?match.p1:match.p2;
      summary=who+" wins "+Math.max(...result.wins)+"–"+Math.min(...result.wins)+" games.";
    }
    winner.textContent=summary;
    btn.disabled=!scoreWriteEnabled||scoreSubmitting;

  }catch(e){
    winner.textContent=e.message;

  }
}
async function checkScoreWriteAvailability(){
  try{
    const r=await fetch("/api/score-status",{cache:"no-store"});
    if(!r.ok)throw Error("Unavailable");
    scoreWriteEnabled=Boolean((await r.json()).enabled);
  }catch{scoreWriteEnabled=false}
  const notice=$("scoreEntryAvailability");
  if(notice){
    if(scoreWriteEnabled){
      notice.textContent="Enter your match result below.";
    }else{
      notice.innerHTML='Direct website score entry is temporarily unavailable. <a class="inline-write-fallback" href="https://docs.google.com/spreadsheets/d/1tbDsjuuQhpLPLtzR5w14DlT-D1HK4slx4iFtcWjfhyI/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Open the Google Sheet to record your score →</a>';
    }
  }
  const scheduleNotice=$("rescheduleAvailability");
  if(scheduleNotice){
    if(scoreWriteEnabled){
      scheduleNotice.textContent="Choose a match and enter the time agreed with your opponent.";
    }else{
      scheduleNotice.innerHTML='Direct website rescheduling is temporarily unavailable. <a class="inline-write-fallback" href="https://docs.google.com/spreadsheets/d/1tbDsjuuQhpLPLtzR5w14DlT-D1HK4slx4iFtcWjfhyI/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Open the Google Sheet to change your match time →</a>';
    }
  }
  document.querySelectorAll("[data-view='record-score'],[data-view='change-schedule']").forEach(el=>{
    el.classList.toggle("write-backend-unavailable",!scoreWriteEnabled);
  });
  validateScoreForm();
  validateRescheduleForm();
}
function playerSubmissionError(message,kind){
  const value=String(message||"");
  if(/invalid (game|score)|won by two points|three games|game score|completed match/i.test(value))
    return "Please check the game scores and try again.";
  if(/invalid date|invalid time|YYYY-MM-DD|24-hour|tournament season/i.test(value))
    return "Please check the new date and time.";
  if(/match not found|duplicate match rows|duplicate schedule|result sheet columns/i.test(value))
    return "We couldn't find that match. Please refresh the page or contact the Sports Representative.";
  if(/submission not authorized|script|deployment|secret|endpoint|configured|not connected|invalid origin/i.test(value))
    return "This feature is temporarily unavailable. Please try again later.";
  return kind==="score"?"Could not save the result. Please try again or contact the Sports Representative.":
    "Could not save the new time. Please try again or contact the Sports Representative.";
}
async function submitScoreForm(e){
  e.preventDefault();
  if(scoreSubmitting||!scoreWriteEnabled)return;
  const match=selectedScoreMatch();
  if(!match)return;
  const forfeit=scoreEntryIsForfeit();
  let payload={group:match.group,p1:match.p1,p2:match.p2,forfeit};
  let summary;
  try{
    if(forfeit){
      const side=$("scoreForfeitWinner")?.value;
      if(side!=="p1"&&side!=="p2")throw Error("Choose who wins by forfeit.");
      payload.winner=side==="p1"?match.p1:match.p2;
      summary=payload.winner+" wins by forfeit";
    }else{
      const checked=readScoreForm();
      payload.scores=checked.games;
      summary=(checked.wins[0]===3?match.p1:match.p2)+" wins "+Math.max(...checked.wins)+"–"+Math.min(...checked.wins);
    }
  }catch(err){$("scoreEntryFeedback").textContent=err.message;return}
  const existing=matchHasResult(match);
  if(!window.confirm((existing?"Replace the existing result?\n\n":"Submit this result?\n\n")+
    match.p1+" vs "+match.p2+"\n"+summary+
    (existing?"\n\nThe previous result will be overwritten.":"")))return;
  scoreSubmitting=true;validateScoreForm();
  $("scoreEntryFeedback").textContent="Saving your result…";
  try{
    const r=await fetch("/api/submit-score",{
      method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify(payload)
    });
    const data=await r.json();
    if(!r.ok||!data.ok)throw Error(data.error||"Could not save the result.");
    document.querySelectorAll("#scoreGames input").forEach(x=>x.value="");
    await refreshData();
    openView("record-score");
    $("scoreEntryFeedback").textContent="Saved! "+data.winner+
      (data.forfeit?" won by forfeit.":" won "+data.setScore+".")+
      " Your result has been recorded.";
  }catch(err){console.warn("Score submission failed:",err);$("scoreEntryFeedback").textContent=playerSubmissionError(err.message,"score")}
  finally{scoreSubmitting=false;validateScoreForm()}
}

function removeExpiredPromotions(){
  // Older cached HTML may still contain the removed homepage promotion.
  document.querySelectorAll(".history-panel").forEach(el=>el.remove());
}
let rescheduleMatches=[],rescheduleSubmitting=false;
function selectedRescheduleMatch(){
  const v=$("rescheduleMatch")?.value;
  return v!==""&&v!=null?rescheduleMatches[Number(v)]:null;
}
function renderRescheduleForm(){
  const select=$("rescheduleMatch");
  if(!select)return;
  const previous=selectedRescheduleMatch();
  const previousKey=previous?pairKey(previous.group,previous.p1,previous.p2):"";
  const query=sheetKey($("rescheduleSearch")?.value||"");
  const unique=new Map();
  state.schedule.filter(m=>m.p1&&m.p2&&!resultForMatch(m))
    .sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.time||"").localeCompare(b.time||""))
    .forEach(m=>unique.set(pairKey(m.group,m.p1,m.p2),m));
  rescheduleMatches=[...unique.values()];
  const visible=rescheduleMatches.map((m,i)=>({m,i})).filter(({m})=>
    !query||sheetKey(m.p1).includes(query)||sheetKey(m.p2).includes(query)||
    sheetKey("group "+m.group).includes(query));
  select.innerHTML='<option value="">'+(visible.length?"Choose a match…":"No unplayed matches found")+'</option>'+
    visible.map(({m,i})=>'<option value="'+i+'">'+esc("Group "+m.group+" · "+m.p1+" vs "+m.p2)+'</option>').join("");
  const keep=visible.find(({m})=>pairKey(m.group,m.p1,m.p2)===previousKey);
  if(keep)select.value=String(keep.i);
  showRescheduleMatch();
}
function showRescheduleMatch(){
  const m=selectedRescheduleMatch();
  const label=$("rescheduleCurrent");
  if(label)label.textContent=m?m.p1+" vs "+m.p2+" · Currently "+fmtDate(m.date)+" at "+m.time+" Prague time":
    "Select an unplayed match to see its current date and time.";
  if($("rescheduleDate"))$("rescheduleDate").value=m?.date||"";
  if($("rescheduleTime"))$("rescheduleTime").value=m?.time||"";
  validateRescheduleForm();
}
function validateRescheduleForm(){
  const m=selectedRescheduleMatch(),date=$("rescheduleDate")?.value||"",
    time=$("rescheduleTime")?.value||"";
  const changed=Boolean(m&&(date!==m.date||time!==m.time));
  const valid=changed&&/^20\d{2}-\d{2}-\d{2}$/.test(date)&&
    date>="2026-11-01"&&date<="2027-06-30"&&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
  if($("rescheduleSubmit"))$("rescheduleSubmit").disabled=!scoreWriteEnabled||rescheduleSubmitting||!valid;
}
function openRescheduleMatch(key){
  if($("rescheduleSearch"))$("rescheduleSearch").value="";
  renderRescheduleForm();
  const index=rescheduleMatches.findIndex(m=>pairKey(m.group,m.p1,m.p2)===key);
  if(index<0)return;
  $("rescheduleMatch").value=String(index);
  showRescheduleMatch();
  if($("rescheduleFeedback"))$("rescheduleFeedback").textContent="";
  openView("change-schedule");
}
async function submitRescheduleForm(event){
  event.preventDefault();
  if(rescheduleSubmitting||!scoreWriteEnabled)return;
  const m=selectedRescheduleMatch();
  if(!m||resultForMatch(m))return;
  const date=$("rescheduleDate").value,time=$("rescheduleTime").value;
  if(date===m.date&&time===m.time){
    $("rescheduleFeedback").textContent="Choose a different date or time.";
    return;
  }
  if(!/^20\d{2}-\d{2}-\d{2}$/.test(date)||date<"2026-11-01"||date>"2027-06-30"||
     !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)){
    $("rescheduleFeedback").textContent="Enter a valid date and time.";
    return;
  }
  if(!window.confirm("Have both players agreed to this new time?\n\n"+
    m.p1+" vs "+m.p2+"\nCurrent: "+m.date+" "+m.time+
    "\nNew: "+date+" "+time+" (Prague time)\n\nSave this new time?"))return;
  rescheduleSubmitting=true;
  validateRescheduleForm();
  $("rescheduleFeedback").textContent="Saving the new match time…";
  try{
    const response=await fetch("/api/reschedule",{
      method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({group:m.group,p1:m.p1,p2:m.p2,date,time})
    });
    const result=await response.json();
    if(!response.ok||!result.ok)throw Error(result.error||"Could not save the new time.");
    await refreshData();
    openView("change-schedule");
    $("rescheduleFeedback").textContent="Saved! "+m.p1+" vs "+m.p2+
      " is now scheduled for "+date+" at "+time+" Prague time.";
  }catch(err){
    console.warn("Reschedule submission failed:",err);
    $("rescheduleFeedback").textContent=playerSubmissionError(err.message,"reschedule");
  }finally{rescheduleSubmitting=false;validateRescheduleForm()}
}
function renderAll(){removeExpiredPromotions();renderHome();renderSchedule();renderResults();renderGroups();renderStandings();renderAllTime();renderKnockout();renderNotifications();renderScoreForm();renderRescheduleForm()}
removeExpiredPromotions();

document.querySelectorAll(".tab,[data-view='record-score'],[data-view='change-schedule'],[data-view='results']").forEach(b=>b.addEventListener("click",()=>openView(b.dataset.view)));
$("notificationBtn")?.addEventListener("click",()=>{
  const panel=$("notificationPanel");
  if(panel?.hidden)openNotifications();else closeNotifications();
});
$("notificationClose")?.addEventListener("click",closeNotifications);
$("notificationList")?.addEventListener("click",e=>{
  const target=e.target.closest("[data-notice-view]");
  if(!target)return;
  openView(target.dataset.noticeView);
  closeNotifications();
});
document.addEventListener("click",e=>{
  const panel=$("notificationPanel"),btn=$("notificationBtn");
  if(!panel||panel.hidden||panel.contains(e.target)||btn?.contains(e.target))return;
  closeNotifications();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNotifications()});
$("homePlayerSearch").addEventListener("input",renderMyMatches);
$("knockoutBracket").addEventListener("click",e=>{
  const btn=e.target.closest("[data-bracket-round]");
  if(!btn)return;
  const match=state.knockout.filter(x=>x.round===btn.dataset.bracketRound).sort((a,b)=>a.match-b.match)[Number(btn.dataset.bracketIndex)];
  if(!match)return;
  $("knockoutDetail").textContent=match.p1+" vs "+match.p2+(match.winner?" · Winner: "+match.winner:" · Awaiting result")+(match.date?" · "+match.date:"")+(match.time?" "+match.time:"");
});
$("myMatches").addEventListener("click",e=>{
  const playerButton=e.target.closest("[data-player-name]");
  if(playerButton){
    $("homePlayerSearch").value=playerButton.dataset.playerName;
    renderMyMatches();
    return;
  }
  const reschedule=e.target.closest("[data-reschedule-match]");
  if(reschedule){openRescheduleMatch(reschedule.dataset.rescheduleMatch);return}
  const btn=e.target.closest("[data-record-match]");
  if(!btn)return;
  if($("scoreMatchSearch"))$("scoreMatchSearch").value="";
  renderScoreForm();
  const index=scoreFormMatches.findIndex(m=>scoreMatchKey(m)===btn.dataset.recordMatch);
  if(index<0)return;
  $("scoreMatchSelect").value=String(index);
  document.querySelectorAll("#scoreGames input").forEach(x=>x.value="");
  if($("scoreEntryFeedback"))$("scoreEntryFeedback").textContent="";
  showScoreMatch(false);
  openView("record-score");
});
$("scheduleTableWrap")?.addEventListener("click",event=>{
  const button=event.target.closest("[data-reschedule-match]");
  if(button)openRescheduleMatch(button.dataset.rescheduleMatch);
});
$("scheduleSearch").addEventListener("input",renderSchedule);
$("resultsSearch")?.addEventListener("input",renderResults);
$("resultsGroupFilter")?.addEventListener("change",renderResults);
$("groupFilter").addEventListener("change",renderSchedule);
$("weekFilter").addEventListener("change",renderSchedule);
$("refreshBtn").addEventListener("click",refreshData);
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&!scoreSubmitting&&Date.now()-lastRefreshAt>60000)refreshData();
});
window.addEventListener("focus",()=>{
  if(!document.hidden&&!scoreSubmitting&&Date.now()-lastRefreshAt>60000)refreshData();
});
$("scoreMatchSearch")?.addEventListener("input",renderScoreForm);
$("scoreMatchSelect")?.addEventListener("change",()=>{
  document.querySelectorAll("#scoreGames input").forEach(x=>x.value="");
  if($("scoreEntryFeedback"))$("scoreEntryFeedback").textContent="";
  showScoreMatch(false);
});
$("scoreGames")?.addEventListener("input",()=>{$("scoreEntryFeedback").textContent="";validateScoreForm()});
$("scoreResultType")?.addEventListener("change",()=>{$("scoreEntryFeedback").textContent="";updateScoreEntryType()});
$("scoreForfeitWinner")?.addEventListener("change",()=>{$("scoreEntryFeedback").textContent="";validateScoreForm()});
$("rescheduleSearch")?.addEventListener("input",renderRescheduleForm);
$("rescheduleMatch")?.addEventListener("change",showRescheduleMatch);
$("rescheduleDate")?.addEventListener("input",validateRescheduleForm);
$("rescheduleTime")?.addEventListener("input",validateRescheduleForm);
$("rescheduleForm")?.addEventListener("submit",submitRescheduleForm);
$("scoreEntryForm")?.addEventListener("submit",submitScoreForm);
checkScoreWriteAvailability();
renderAll(); // Display the fallback immediately, even on slow or offline connections.
refreshData();
;(function(){
const form=document.getElementById("availabilityForm");if(!form)return;
const button=document.getElementById("availabilitySubmit"),feedback=document.getElementById("availabilityFeedback"),progress=document.getElementById("availabilityProgress"),summary=document.getElementById("availabilitySummary"),labels=["4 Jan","11 Jan","18 Jan","25 Jan","1 Feb","8 Feb+"];
let enabled=false;
async function loadAvailability(){try{const r=await fetch("/api/availability",{cache:"no-store"}),d=await r.json();if(!r.ok||!d.ok)throw Error();enabled=!d.closed;button.disabled=!enabled;progress.textContent=d.responses+" of "+d.total+" participants have shared their availability."+(d.closed?" Survey closed.":"");summary.replaceChildren();if(d.cumulative.length){const heading=document.createElement("p");heading.className="small-note";heading.textContent="All respondents · cumulative availability (not confirmed qualifiers)";summary.append(heading);d.cumulative.forEach((v,i)=>{const row=document.createElement("div");row.className="availability-row";const label=document.createElement("span");label.textContent=labels[i];const track=document.createElement("span");track.className="availability-track";const fill=document.createElement("i");fill.style.width=(100*v.count/d.total)+"%";track.append(fill);const count=document.createElement("span");count.textContent=v.count+"/"+d.total;row.append(label,track,count);summary.append(row);});}}catch{enabled=false;button.disabled=true;progress.textContent="Availability survey temporarily unavailable. Please try refreshing.";}}
form.addEventListener("submit",async e=>{e.preventDefault();if(!enabled)return;button.disabled=true;feedback.textContent="Saving…";try{const r=await fetch("/api/availability",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({player:document.getElementById("availabilityName").value,week:document.getElementById("availabilityWeek").value,note:document.getElementById("availabilityNote").value})}),d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||"Could not save.");feedback.textContent="Thank you! Your availability has been saved. You can submit again if your plans change.";await loadAvailability();}catch(e){feedback.textContent=e.message;button.disabled=!enabled;}});
loadAvailability();})();

;document.querySelector('.winter-link')?.addEventListener('click',()=>{const d=document.getElementById('availabilityDetails');if(d)d.open=true;});

;document.getElementById("playerDashboard")?.addEventListener("click",e=>{const btn=e.target.closest("button");if(!btn)return;if(btn.dataset.personalView){openView(btn.dataset.personalView);return}if(btn.dataset.personalScroll){document.getElementById(btn.dataset.personalScroll)?.scrollIntoView({behavior:"smooth",block:"start"});return}if(btn.dataset.personalAvailability){const select=document.getElementById("availabilityName"),details=document.getElementById("availabilityDetails");if(select){const option=[...select.options].find(x=>sheetKey(x.value)===sheetKey(btn.dataset.personalAvailability));if(option)select.value=option.value}if(details)details.open=true;document.getElementById("availabilityPanel")?.scrollIntoView({behavior:"smooth",block:"start"});}});

;(function(){const notice=document.getElementById("integrationPreviewNotice");if(notice&&new URLSearchParams(location.search).get("preview")==="1")notice.hidden=false;})();
