const REPO = "Chanwang98/travel";
const FILE_PATH = "data/plans.json";
const LEGACY_FILE_PATH = "data/plan.json";
const API = `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}`;
const LEGACY_API = `https://api.github.com/repos/${REPO}/contents/${LEGACY_FILE_PATH}`;
const PUBLIC_DATA_URL = `https://raw.githubusercontent.com/${REPO}/main/${FILE_PATH}`;
const PUBLIC_LEGACY_URL = `https://raw.githubusercontent.com/${REPO}/main/${LEGACY_FILE_PATH}`;
const typeGroups = {
  "交通出行":["飞机","高铁","火车","地铁","公交","打车","自驾","骑行","步行","轮渡"],
  "餐饮休闲":["早餐","午餐","晚餐","下午茶","夜宵","咖啡","酒吧"],
  "住宿休息":["入住","退房","睡觉","休息","温泉 / SPA"],
  "游玩活动":["景点","博物馆","城市漫步","拍照","购物","演出","自由活动"],
  "其他事项":["集合","行李寄存","取票 / 安检","候机 / 候车","其他"]
};
const titleSuggestions = ["出发","交通出行","乘车 / 换乘","抵达目的地","前往酒店","办理入住","行李寄存","取票 / 安检","候机 / 候车","酒店休息","酒店早餐","早餐","午餐","下午茶","晚餐","夜宵","前往景点","景点游览","博物馆参观","城市漫步","拍照打卡","看日出","看日落","购物","咖啡休息","温泉 / SPA","自由活动","集合","演出 / 活动","酒吧 / 夜生活","返回酒店","办理退房","前往车站 / 机场","返程"];
const iconPaths = {
  飞机:'<path d="M3 11.5 21 4l-5.5 7 4.5 2-2 2-5-1.5-3.5 4.5-2 .5 1.5-6L3 11.5Z"/>',
  高铁:'<path d="M7 3h10c2 0 3 1.6 3 4v7c0 2-1.5 3-3.5 3h-9C5.5 17 4 16 4 14V7c0-2.4 1-4 3-4Z"/><path d="M7 7h10M7 13h.01M17 13h.01M8 17l-2 3M16 17l2 3M8 20h8"/>',
  火车:'<path d="M6 3h12v13H6zM6 8h12M9 12h.01M15 12h.01M8 16l-2 4M16 16l2 4M7 20h10"/>',
  地铁:'<circle cx="12" cy="12" r="9"/><path d="M8 16V8l4 5 4-5v8"/>',
  公交:'<path d="M5 4h14v13H5zM5 9h14M8 13h.01M16 13h.01M7 17v3M17 17v3"/>',
  打车:'<path d="m5 10 2-5h10l2 5M4 10h16v7H4zM7 14h.01M17 14h.01M7 17v2M17 17v2M9 5l1-2h4l1 2"/>',
  自驾:'<path d="m4 12 2-6h12l2 6v6H4zM7 15h.01M17 15h.01M6 18v2M18 18v2M6 10h12"/>',
  骑行:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><circle cx="13" cy="5" r="2"/><path d="m9 17 3-6 3 3h3M9 17l-2-6h5l3 6"/>',
  步行:'<circle cx="13" cy="4" r="2"/><path d="m10 21 1-6-3-3 2-5 4 3 3 1M11 15l5 6M8 12l-3 3"/>',
  轮渡:'<path d="m3 17 3 2 3-2 3 2 3-2 3 2 3-2M5 14l2-7h10l2 7M8 7V4h8v3M7 11h10"/>',
  早餐:'<path d="M5 11h14v2a7 7 0 0 1-14 0v-2ZM4 20h16M8 8V5M12 8V4M16 8V5"/>',
  午餐:'<circle cx="12" cy="12" r="7"/><path d="M3 5v6M5 5v6M4 11v8M20 5v14M20 5c-3 2-3 6 0 7"/>',
  晚餐:'<path d="M4 13h16M6 13a6 6 0 0 1 12 0M12 7V4M4 19h16"/>',
  下午茶:'<path d="M5 8h12v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8ZM17 10h2a2 2 0 0 1 0 4h-2M7 4c0 1 1 1 1 2M12 4c0 1 1 1 1 2"/>',
  夜宵:'<path d="M5 12h14v1a7 7 0 0 1-14 0v-1ZM4 20h16M17 4a5 5 0 0 0 3 7 5 5 0 0 1-3-7Z"/>',
  咖啡:'<path d="M5 8h12v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8ZM17 10h2a2 2 0 0 1 0 4h-2M4 21h15"/>',
  酒吧:'<path d="M5 4h14l-6 8v7M9 20h8M7 7h10"/>',
  入住:'<path d="M4 19V9h16v10M4 14h16M7 9V6h5a3 3 0 0 1 3 3M7 17h.01"/>',
  退房:'<path d="M4 19V9h12v10M4 14h12M7 9V6h4a3 3 0 0 1 3 3M18 8l3 3-3 3M16 11h5"/>',
  睡觉:'<path d="M4 18V8M4 14h16v4M7 14V9h5a4 4 0 0 1 4 4v1M18 5h3l-3 3h3"/>',
  休息:'<path d="M5 18h14M7 18l1-8h8l1 8M9 10V6h6v4"/>',
  '温泉 / SPA':'<path d="M4 15c2-2 4 2 6 0s4 2 6 0 4 2 4 2M7 11c-2-2 2-3 0-5M12 11c-2-2 2-3 0-5M17 11c-2-2 2-3 0-5"/>',
  景点:'<path d="M5 20h14M7 20V9l5-5 5 5v11M10 20v-5h4v5M9 10h.01M15 10h.01"/>',
  博物馆:'<path d="m3 9 9-5 9 5M5 10h14M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16"/>',
  城市漫步:'<circle cx="13" cy="4" r="2"/><path d="m10 21 1-6-3-3 2-5 4 3 3 1M11 15l5 6M8 12l-3 3"/>',
  拍照:'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3"/>',
  购物:'<path d="M5 8h14l-1 12H6L5 8ZM9 9V6a3 3 0 0 1 6 0v3"/>',
  演出:'<path d="M8 18V6l11-2v12M8 10l11-2"/><circle cx="5" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
  自由活动:'<path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/>',
  集合:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 2-6 6-6s6 2 6 6M15 15c3 0 5 2 5 5"/>',
  行李寄存:'<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V5h6v2M9 11v5M15 11v5"/>',
  '取票 / 安检':'<path d="M5 5h14v5a2 2 0 0 0 0 4v5H5v-5a2 2 0 0 0 0-4V5ZM12 8v8"/>',
  '候机 / 候车':'<path d="M6 18h12M8 18v-6h8v6M9 12V8h6v4M12 8V4M9 4h6"/>',
  其他:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="16" cy="12" r="1"/>'
};
function transportIcon(name){ return `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]||'<circle cx="12" cy="12" r="7"/><path d="M12 8v8M8 12h8"/>'}</svg>` }
function typeCategory(name){
  const category=Object.entries(typeGroups).find(([,values])=>values.includes(name))?.[0];
  return {"交通出行":"transport","餐饮休闲":"dining","住宿休息":"stay","游玩活动":"activity","其他事项":"other"}[category]||"other";
}
let planStore = {version:1,plans:[]};
let plan = {id:"",title:"我的旅行",destination:"",dateRange:"",companions:"",items:[]};
let fileSha = null;
let dragging = null;
let dirty = false;
let saving = false;

const $ = (id) => document.getElementById(id);
const fields = ["planTitle","dateRange","companions"];
let weatherState={loading:false,locations:[],range:null};
let locationSearchTimer=null;

function token(){ return localStorage.getItem("travelGithubToken") || "" }
function canEdit(){ return Boolean(token() && fileSha) }
function headers(auth=false){ const value={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}; if(auth&&token()) value.Authorization=`Bearer ${token()}`; return value }
function decodeBase64(content){ const bytes=Uint8Array.from(atob(content.replace(/\n/g,"")),c=>c.charCodeAt(0)); return new TextDecoder().decode(bytes) }
function encodeBase64(value){ const bytes=new TextEncoder().encode(value); let binary=""; bytes.forEach(byte=>binary+=String.fromCharCode(byte)); return btoa(binary) }
function escapeHtml(value=""){ return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c])) }
function setStatus(text,type=""){ $("syncStatus").className=`sync ${type}`; $("syncStatus").innerHTML=`<i></i>${escapeHtml(text)}` }
function toast(text){ const node=$("toast"); node.textContent=text; node.classList.add("show"); setTimeout(()=>node.classList.remove("show"),2400) }
function markChanged(){ dirty=true; setStatus(token()?"有修改 · 30秒内自动同步":"有修改 · 请设置同步") }
function applyAccessMode(){
  const editable=canEdit();
  ["planTitle","companions"].forEach(id=>$(id).readOnly=!editable);
  ["addBtn","addRowBtn","saveBtn","newPlanBtn"].forEach(id=>$(id).disabled=!editable);
  document.body.classList.toggle("readonly-mode",!editable);
}
function newPlanId(){ return `trip-${Date.now()}-${Math.random().toString(36).slice(2,7)}` }
function normalizePlan(value,index=0){ return {id:value.id||`trip-migrated-${index+1}`,createdAt:value.createdAt||new Date().toISOString(),updatedAt:value.updatedAt||new Date().toISOString(),timezone:value.timezone||"Asia/Shanghai",title:value.title||"未命名旅行",destination:value.destination||"",locations:Array.isArray(value.locations)?value.locations.filter(x=>x&&Number.isFinite(Number(x.latitude))&&Number.isFinite(Number(x.longitude))).map(x=>({id:x.id||`${x.latitude},${x.longitude}`,name:x.name||"未命名地点",admin1:x.admin1||"",country:x.country||"",latitude:Number(x.latitude),longitude:Number(x.longitude),timezone:x.timezone||"auto"})):[],dateRange:value.dateRange||"",companions:value.companions||"",items:(value.items||[]).map(normalizedItem)} }

function parseItemDate(dateText, now=new Date()){
  const normalized=String(dateText||"").trim();
  let match=normalized.match(/(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})/);
  if(match)return {year:Number(match[1]),month:Number(match[2]),day:Number(match[3])};
  match=normalized.match(/(\d{1,2})\s*月\s*(\d{1,2})\s*日?/);
  if(!match)return null;
  let year=now.getFullYear(); const month=Number(match[1]),day=Number(match[2]);
  const candidate=new Date(year,month-1,day); const distance=candidate.getTime()-now.getTime();
  if(distance>1000*60*60*24*180)year-=1;
  if(distance<-(1000*60*60*24*180))year+=1;
  return {year,month,day};
}
function toDateInputValue(dateText){
  const parsed=parseItemDate(dateText); if(!parsed)return "";
  return `${parsed.year}-${String(parsed.month).padStart(2,"0")}-${String(parsed.day).padStart(2,"0")}`;
}
function formatDateWithWeekday(value){
  if(!value)return ""; const [year,month,day]=value.split("-").map(Number); const date=new Date(year,month-1,day);
  const weekday=new Intl.DateTimeFormat("zh-CN",{weekday:"short"}).format(date);
  return `${year}年${month}月${day}日 · ${weekday}`;
}
function derivePlanDateRange(value){
  const dates=value.items.map(item=>parseItemDate(item.date)).filter(Boolean).map(parts=>new Date(parts.year,parts.month-1,parts.day)).sort((a,b)=>a-b);
  if(!dates.length)return value.dateRange||"";
  const first=dates[0],last=dates.at(-1),format=date=>`${date.getFullYear()}.${date.getMonth()+1}.${date.getDate()}`;
  if(first.getTime()===last.getTime())return format(first);
  if(first.getFullYear()===last.getFullYear())return `${format(first)}–${last.getMonth()+1}.${last.getDate()}`;
  return `${format(first)}–${format(last)}`;
}
function updateWeekday(){
  const value=$("itemDate").value; $("weekdayOutput").textContent=value?formatDateWithWeekday(value).split(" · ")[1]:"请选择日期";
}
function timeToMinutes(value){ const [hours,minutes]=String(value||"00:00").split(":").map(Number); return (hours||0)*60+(minutes||0) }
function minutesToTime(value){ const normalized=((Number(value)||0)%1440+1440)%1440; return `${String(Math.floor(normalized/60)).padStart(2,"0")}:${String(normalized%60).padStart(2,"0")}` }
function durationBetween(start,end){ let value=timeToMinutes(end)-timeToMinutes(start); if(value<=0)value+=1440; return value }
function formatDuration(value){ const minutes=Math.max(0,Math.round(Number(value)||0)); if(minutes<60)return `${minutes}分钟`; const hours=Math.floor(minutes/60),rest=minutes%60; return `${hours}小时${rest?`${rest}分钟`:""}` }
function normalizedItem(item){
  const duration=Math.max(1,Number(item.durationMinutes)||durationBetween(item.startTime,item.endTime));
  return {...item,linkedPrevious:Boolean(item.linkedPrevious),timeMode:item.timeMode==="fixedEnd"?"fixedEnd":"duration",durationMinutes:duration};
}
function recalculateSchedule(fromIndex=0){
  plan.items=plan.items.map(normalizedItem);
  for(let index=Math.max(0,fromIndex);index<plan.items.length;index+=1){
    const item=plan.items[index],previous=plan.items[index-1];
    if(item.linkedPrevious&&previous)item.startTime=previous.endTime;
    if(item.timeMode==="fixedEnd")item.durationMinutes=durationBetween(item.startTime,item.endTime);
    else item.endTime=minutesToTime(timeToMinutes(item.startTime)+item.durationMinutes);
  }
}
function getItemStatus(item,now=new Date()){
  const date=parseItemDate(item.date,now); if(!date)return {key:"unknown",label:"日期待完善"};
  const toDate=(time,fallback)=>{const parts=String(time||fallback).split(":").map(Number);return new Date(date.year,date.month-1,date.day,parts[0]||0,parts[1]||0,0)};
  const start=toDate(item.startTime,"00:00"),end=toDate(item.endTime,"23:59");
  if(now<start)return {key:"upcoming",label:"待开始"};
  if(now>end)return {key:"ended",label:"已结束"};
  return {key:"active",label:"进行中"};
}

async function loadPlan(){
  fileSha=null; applyAccessMode();
  try{
    let loaded, authenticated=false;
    if(token()){
      try{
        const response=await fetch(API+"?ref=main&t="+Date.now(),{headers:headers(true),cache:"no-store"});
        if(!response.ok)throw new Error("令牌读取失败 "+response.status);
        const result=await response.json();
        loaded=JSON.parse(decodeBase64(result.content));
        fileSha=result.sha; authenticated=true;
      }catch(error){console.warn("Authenticated read failed; using public read-only data",error);}
    }
    if(!authenticated){
      const response=await fetch(PUBLIC_DATA_URL+"?t="+Date.now(),{cache:"no-store"});
      if(!response.ok)throw new Error("GitHub 读取失败 "+response.status);
      loaded=await response.json();
    }
    if(!Array.isArray(loaded.plans)||!loaded.plans.length||!loaded.plans.every(value=>value&&Array.isArray(value.items)))throw new Error("旅行数据格式异常，已禁止写入");
    const nextStore={version:1,plans:loaded.plans.map(normalizePlan)};
    const preferred=localStorage.getItem("travelActivePlanId");
    planStore=nextStore; dirty=false;
    plan=planStore.plans.find(value=>value.id===preferred)||planStore.plans.find(value=>value.items.length)||planStore.plans[0];
    localStorage.setItem("travelActivePlanId",plan.id);
    render(); applyAccessMode();
    setStatus(authenticated?"已与 GitHub 同步":token()?"只读模式 · 请更新令牌":"只读模式 · 点此连接编辑",authenticated||!token()?"ok":"error");
  }catch(error){fileSha=null;applyAccessMode();setStatus("读取失败 · 点击重试","error");toast(error.message)}
}

function syncMeta(){
  plan.dateRange=derivePlanDateRange(plan); $("planTitle").value=plan.title||""; $("destination").textContent=plan.locations?.length?plan.locations.map(x=>x.name).join("、"):(plan.destination||"选择地点"); $("dateRange").value=plan.dateRange||""; $("companions").value=plan.companions||"";
}
function collectMeta(){ plan.title=$("planTitle").value; plan.destination=plan.locations?.length?plan.locations.map(x=>x.name).join("、"):plan.destination; plan.dateRange=derivePlanDateRange(plan); plan.companions=$("companions").value; plan.updatedAt=new Date().toISOString() }
function render(){
  syncMeta(); const groups=[];
  plan.items.forEach(item=>{ let group=groups.find(x=>x.date===item.date); if(!group){group={date:item.date||"待定日期",items:[]};groups.push(group)} group.items.push(item) });
  $("timeline").innerHTML=groups.map(group=>`<section class="day"><div class="day-label">${escapeHtml(group.date)}</div><div class="cards">${group.items.map(cardHtml).join("")}</div></section>`).join("");
  document.querySelectorAll(".card").forEach(card=>{
    card.draggable=canEdit()&&!window.matchMedia("(max-width: 760px)").matches;
    if(!canEdit())return;
    card.addEventListener("dragstart",()=>{dragging=card.dataset.id;card.classList.add("dragging")});
    card.addEventListener("dragend",()=>card.classList.remove("dragging"));
    card.addEventListener("dragover",e=>e.preventDefault()); card.addEventListener("drop",()=>reorder(card.dataset.id));
  });
  document.querySelectorAll(".more,.move-button").forEach(button=>button.disabled=!canEdit());
  if(canEdit())document.querySelectorAll(".more").forEach(button=>button.addEventListener("click",()=>openItem(button.dataset.id)));
  if(canEdit())document.querySelectorAll(".move-button").forEach(button=>button.addEventListener("click",()=>moveItem(button.dataset.id,Number(button.dataset.direction))));
  loadWeather();
}
function itineraryDateRange(value=plan){ const dates=value.items.map(item=>toDateInputValue(item.date)).filter(Boolean).sort(); return dates.length?{start:dates[0],end:dates.at(-1)}:null }
function weatherMeta(code){
  if(code===0)return {icon:"☀︎",label:"晴"}; if([1,2].includes(code))return {icon:"◑",label:"晴间多云"}; if(code===3)return {icon:"☁︎",label:"阴"}; if([45,48].includes(code))return {icon:"≋",label:"雾"};
  if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return {icon:"☂︎",label:"雨"}; if([71,73,75,77,85,86].includes(code))return {icon:"❄︎",label:"雪"}; if([95,96,99].includes(code))return {icon:"ϟ",label:"雷雨"}; return {icon:"☁︎",label:"天气"};
}
function displayLocationName(item){ return [item.name,item.admin1&&item.admin1!==item.name?item.admin1:"",item.country].filter(Boolean).join(" · ") }
async function geocodeLocations(query,count=6){
  const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=${count}&language=zh&format=json`);
  if(!response.ok)throw new Error("地点搜索暂时不可用"); return (await response.json()).results||[];
}
async function effectiveLocations(){
  if(plan.locations?.length)return plan.locations; if(!plan.destination)return [];
  try{const matches=await geocodeLocations(plan.destination.split(/[、,，/]/)[0],1);return matches.map(x=>({id:String(x.id||`${x.latitude},${x.longitude}`),name:x.name,admin1:x.admin1||"",country:x.country||"",latitude:x.latitude,longitude:x.longitude,timezone:x.timezone||"auto"}))}catch{return []}
}
async function fetchLocationWeather(location,range){
  const today=new Date();today.setHours(0,0,0,0);const start=new Date(`${range.start}T00:00:00`),end=new Date(`${range.end}T00:00:00`);const max=new Date(today);max.setDate(max.getDate()+15);const min=new Date(today);min.setDate(min.getDate()-92);
  if(end<min||start>max)return {location,status:start>max?"future":"past",days:[]};
  const toLocalDate=value=>`${value.getFullYear()}-${String(value.getMonth()+1).padStart(2,"0")}-${String(value.getDate()).padStart(2,"0")}`;
  const queryStart=start<min?toLocalDate(min):range.start,queryEnd=end>max?toLocalDate(max):range.end;
  const params=new URLSearchParams({latitude:location.latitude,longitude:location.longitude,timezone:location.timezone||"auto",start_date:queryStart,end_date:queryEnd,daily:"weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max",temperature_unit:"celsius",wind_speed_unit:"kmh"});
  const response=await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);if(!response.ok)throw new Error("天气读取失败");const data=await response.json();
  return {location,status:"ok",days:(data.daily?.time||[]).map((date,i)=>({date,code:data.daily.weather_code[i],max:Math.round(data.daily.temperature_2m_max[i]),min:Math.round(data.daily.temperature_2m_min[i]),rain:data.daily.precipitation_probability_max[i],rainfall:data.daily.precipitation_sum[i],wind:Math.round(data.daily.wind_speed_10m_max[i])}))};
}
function renderWeather(){
  const results=weatherState.locations,range=weatherState.range;
  if(weatherState.loading){$("weatherCardTitle").textContent="正在获取天气…";$("weatherCardSummary").textContent="请稍候";$("weatherCardDays").innerHTML="";return}
  if(!range){$("weatherCardTitle").textContent="添加行程日期后查看天气";$("weatherCardSummary").textContent="天气会按行程首尾日期自动匹配";$("weatherCardDays").innerHTML="";$("weatherDetails").innerHTML='<p class="weather-unavailable">添加带日期的行程后，这里会显示对应天气。</p>';return}
  if(!results.length){$("weatherCardTitle").textContent="选择目的地后查看天气";$("weatherCardSummary").textContent=`${range.start} 至 ${range.end}`;$("weatherCardDays").innerHTML="";$("weatherDetails").innerHTML='<p class="weather-unavailable">尚未配置可查询天气的目的地。</p>';return}
  const first=results.find(x=>x.days.length),today=new Date(),todayKey=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`,upcomingDays=(first?.days||[]).filter(day=>day.date>=todayKey),firstDay=upcomingDays[0];
  $("weatherCardIcon").textContent=firstDay?weatherMeta(firstDay.code).icon:"☁︎";$("weatherCardTitle").textContent=results.map(x=>x.location.name).join("、");$("weatherCardSummary").textContent=firstDay?`${weatherMeta(firstDay.code).label} · ${firstDay.min}°–${firstDay.max}° · 降雨 ${firstDay.rain??0}%`:(results.some(x=>x.status==="future")?"暂未进入 16 天预报范围":"本次行程已结束 · 点击查看历史天气");
  $("weatherCardDays").innerHTML=upcomingDays.slice(0,4).map(day=>`<span><small>${Number(day.date.slice(5,7))}/${Number(day.date.slice(8))}</small><b>${weatherMeta(day.code).icon}</b><em>${day.max}°</em></span>`).join("");
  $("weatherDetailRange").textContent=`行程日期：${range.start} 至 ${range.end}`;
  $("weatherDetails").innerHTML=results.map(result=>`<section class="weather-location"><h3>${escapeHtml(displayLocationName(result.location))}</h3>${result.days.length?`<div class="forecast-list">${result.days.map(day=>`<article><time>${Number(day.date.slice(5,7))}月${Number(day.date.slice(8))}日</time><span class="forecast-icon">${weatherMeta(day.code).icon}</span><strong>${weatherMeta(day.code).label}</strong><span>${day.min}° / ${day.max}°</span><small>降雨 ${day.rain??0}% · 风速 ${day.wind} km/h</small></article>`).join("")}</div>`:`<p class="weather-unavailable">${result.status==="future"?"尚未进入 16 天预报范围，临近出发时将自动显示。":"该日期暂无实时预报。"}</p>`}</section>`).join("");
}
async function loadWeather(){
  const range=itineraryDateRange();weatherState.range=range;if(!range){weatherState.locations=[];renderWeather();return}
  const locations=await effectiveLocations();const key=JSON.stringify([plan.id,range,locations.map(x=>[x.latitude,x.longitude])]);if($("weatherCard").dataset.key===key&&weatherState.locations.length)return;$("weatherCard").dataset.key=key;weatherState.loading=true;renderWeather();
  try{weatherState.locations=await Promise.all(locations.map(location=>fetchLocationWeather(location,range)))}catch(error){weatherState.locations=[];$("weatherCardSummary").textContent=error.message}finally{weatherState.loading=false;renderWeather()}
}
function renderSelectedLocations(){
  $("selectedLocations").innerHTML=plan.locations?.length?plan.locations.map((x,i)=>`<span>${escapeHtml(x.name)}${canEdit()?`<button type="button" data-remove-location="${i}" aria-label="移除 ${escapeHtml(x.name)}">×</button>`:""}</span>`).join(""):'<p>尚未选择地点</p>';
}
function openDestinationDialog(){renderSelectedLocations();$("locationSearch").value="";$("locationResults").innerHTML=canEdit()?'<p>输入至少两个字开始搜索</p>':'<p>当前为只读模式，连接 GitHub 后可修改目的地。</p>';$("locationSearch").disabled=!canEdit();$("destinationDialog").showModal()}
async function searchLocationOptions(){
  const query=$("locationSearch").value.trim();if(query.length<2){$("locationResults").innerHTML='<p>输入至少两个字开始搜索</p>';return}$("locationResults").innerHTML='<p>正在搜索…</p>';
  try{const results=await geocodeLocations(query);$("locationResults").innerHTML=results.length?results.map((x,i)=>`<button type="button" data-location-result="${i}"><strong>${escapeHtml(x.name)}</strong><small>${escapeHtml([x.admin1,x.country].filter(Boolean).join(" · "))}</small></button>`).join(""):'<p>没有找到匹配地点</p>';$("locationResults")._results=results}catch(error){$("locationResults").innerHTML=`<p>${escapeHtml(error.message)}</p>`}
}
function addLocation(result){
  if(!result)return;const location={id:String(result.id||`${result.latitude},${result.longitude}`),name:result.name,admin1:result.admin1||"",country:result.country||"",latitude:Number(result.latitude),longitude:Number(result.longitude),timezone:result.timezone||"auto"};plan.locations=plan.locations||[];if(plan.locations.some(x=>x.id===location.id)){toast("这个地点已经添加");return}
  plan.locations.push(location);plan.destination=plan.locations.map(x=>x.name).join("、");syncMeta();renderSelectedLocations();$("locationSearch").value="";$("locationResults").innerHTML='<p>可以继续搜索并添加其他地点</p>';markChanged();loadWeather();
}
function planState(value){
  if(!value.items.length)return {key:"draft",label:"规划中"};
  const states=value.items.map(item=>getItemStatus(item).key);
  if(states.includes("active"))return {key:"active",label:"进行中"};
  if(states.every(key=>key==="ended"))return {key:"history",label:"已结束"};
  return {key:"upcoming",label:"待出发"};
}
function planCardHtml(value){
  const state=planState(value),active=value.id===plan.id;
  return `<button type="button" class="plan-card${active?" selected":""}" data-plan-id="${escapeHtml(value.id)}"><span class="plan-card-main"><strong>${escapeHtml(value.title)}</strong><small>${escapeHtml(value.destination||"目的地待填写")} · ${escapeHtml(value.dateRange||"日期待填写")}</small></span><span class="plan-state ${state.key}">${state.label}</span>${active?'<span class="current-label">当前</span>':""}</button>`;
}
function renderPlanManager(){
  const current=[],history=[]; planStore.plans.forEach(value=>(planState(value).key==="history"?history:current).push(value));
  $("currentPlans").innerHTML=current.length?current.map(planCardHtml).join(""):'<p class="empty-plans">暂无当前或未来行程</p>';
  $("historyPlans").innerHTML=history.length?history.map(planCardHtml).join(""):'<p class="empty-plans">历史行程会自动出现在这里</p>';
  document.querySelectorAll("[data-plan-id]").forEach(button=>button.addEventListener("click",()=>switchPlan(button.dataset.planId)));
}
async function switchPlan(id){
  if(id===plan.id){$("plansDialog").close();return}
  collectMeta(); if(dirty&&token())await saveToGithub({automatic:true});
  const target=planStore.plans.find(value=>value.id===id); if(!target)return;
  plan=target; localStorage.setItem("travelActivePlanId",id); render(); $("plansDialog").close(); window.scrollTo({top:0,behavior:"smooth"}); toast(`已切换到「${plan.title}」`);
}
function createPlan(event){
  event.preventDefault(); collectMeta();
  const created=normalizePlan({id:newPlanId(),title:$("newPlanTitle").value.trim(),destination:$("newPlanDestination").value.trim(),dateRange:$("newPlanDateRange").value.trim(),companions:$("newPlanCompanions").value.trim(),items:[]});
  planStore.plans.unshift(created); plan=created; localStorage.setItem("travelActivePlanId",created.id); $("newPlanDialog").close(); $("plansDialog").close(); render(); markChanged(); window.scrollTo({top:0,behavior:"smooth"}); toast("新旅行已创建，可以开始添加行程");
}
function cardHtml(item){ const status=getItemStatus(item),category=typeCategory(item.transport); return `<article class="card status-${status.key} category-${category}" draggable="true" data-id="${escapeHtml(item.id)}"><button class="handle" aria-label="拖动">⠿</button><div class="time"><strong>${escapeHtml(item.startTime)}</strong><span>${escapeHtml(item.endTime)}</span><mark class="status-badge">${status.label}</mark></div><div class="icon">${transportIcon(item.transport)}</div><div class="card-main"><div class="title-row"><div><h3>${escapeHtml(item.title)}</h3><p class="location">${escapeHtml(item.location)}</p></div><button class="more" data-id="${escapeHtml(item.id)}" aria-label="编辑行程">•••</button></div><div class="pill"><span class="type-chip">${escapeHtml(item.transport)}</span>${item.details?`<span>·</span><span>${escapeHtml(item.details)}</span>`:""}<span>·</span><span>${formatDuration(item.durationMinutes)}</span></div>${item.note?`<p class="note">${escapeHtml(item.note)}</p>`:""}</div><div class="mobile-move" aria-label="调整行程顺序"><button class="move-button" data-id="${escapeHtml(item.id)}" data-direction="-1" aria-label="向上移动">↑</button><button class="move-button" data-id="${escapeHtml(item.id)}" data-direction="1" aria-label="向下移动">↓</button></div></article>` }
function reorder(target){ if(!dragging||dragging===target)return; const from=plan.items.findIndex(x=>x.id===dragging),to=plan.items.findIndex(x=>x.id===target); const [moved]=plan.items.splice(from,1); plan.items.splice(to,0,moved); recalculateSchedule(Math.min(from,to)); render(); markChanged() }
function moveItem(id,direction){ const from=plan.items.findIndex(item=>item.id===id),to=from+direction; if(from<0||to<0||to>=plan.items.length)return; [plan.items[from],plan.items[to]]=[plan.items[to],plan.items[from]]; recalculateSchedule(Math.min(from,to)); render(); markChanged() }

function selectedTimeMode(){ return document.querySelector('input[name="timeMode"]:checked').value }
function previousForItem(id){ const index=plan.items.findIndex(x=>x.id===id); return index>0?plan.items[index-1]:index<0?plan.items.at(-1):null }
function updateTimeForm(finalize=false){
  const previous=previousForItem($("itemId").value),linked=$("linkedPrevious").checked,mode=selectedTimeMode();
  $("linkedPrevious").disabled=!previous; if(!previous)$("linkedPrevious").checked=false;
  $("linkHint").textContent=previous?`开始时间将使用上一行程结束时间 ${previous.endTime}`:"当前没有可衔接的上一行程";
  $("startTime").readOnly=Boolean(previous&&linked); if(previous&&linked)$("startTime").value=previous.endTime;
  $("durationMinutes").disabled=mode==="fixedEnd"; $("durationMinutes").required=mode==="duration"; $("endTime").readOnly=mode==="duration";
  if(mode==="duration"){
    const raw=$("durationMinutes").value.trim();
    if(!raw&&!finalize){ $("durationOutput").textContent="等待输入"; return }
    const duration=Math.max(1,Number(raw)||60); if(finalize)$("durationMinutes").value=duration; $("endTime").value=minutesToTime(timeToMinutes($("startTime").value)+duration);
  }else $("durationMinutes").value=durationBetween($("startTime").value,$("endTime").value);
  $("durationOutput").textContent=formatDuration($("durationMinutes").value);
}
function renderTitleSuggestions(){
  const query=$("itemTitle").value.trim().toLowerCase();
  const matches=query?titleSuggestions.filter(value=>value.toLowerCase().includes(query)):titleSuggestions;
  $("titleMenu").innerHTML=matches.length?matches.map(value=>`<button type="button" role="option" data-title="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join(""):`<p>没有匹配项，继续输入即可使用自定义名称</p>`;
}
function toggleTitleMenu(open){
  const shouldOpen=typeof open==="boolean"?open:$("titleMenu").hidden;
  $("titleMenu").hidden=!shouldOpen; $("titleMenuBtn").setAttribute("aria-expanded",String(shouldOpen)); $("titleMenuBtn").classList.toggle("open",shouldOpen);
  if(shouldOpen)renderTitleSuggestions();
}

function openItem(id){
  const previous=id?previousForItem(id):plan.items.at(-1); const fallbackStart=previous?.endTime||"09:00";
  const item=normalizedItem(plan.items.find(x=>x.id===id)||{id:`item-${Date.now()}`,date:previous?.date||"",startTime:fallbackStart,endTime:minutesToTime(timeToMinutes(fallbackStart)+60),linkedPrevious:Boolean(previous),timeMode:"duration",durationMinutes:60,title:"",location:"",transport:"步行",details:"",note:""});
  $("modalTitle").textContent=id?"编辑行程":"新增行程"; $("itemId").value=item.id; $("itemDate").value=toDateInputValue(item.date); updateWeekday(); $("linkedPrevious").checked=item.linkedPrevious; $("startTime").value=item.startTime; $("endTime").value=item.endTime; document.querySelector(`input[name="timeMode"][value="${item.timeMode}"]`).checked=true; $("durationMinutes").value=item.durationMinutes; $("itemTitle").value=item.title; toggleTitleMenu(false); $("location").value=item.location; $("transport").value=item.transport; $("details").value=item.details; $("note").value=item.note; $("deleteBtn").style.visibility=id?"visible":"hidden"; updateTimeForm(); $("itemDialog").showModal(); $("itemDialog").scrollTop=0;
}
function saveItem(event){
  event.preventDefault(); updateTimeForm(true); const item={id:$("itemId").value,date:formatDateWithWeekday($("itemDate").value),startTime:$("startTime").value,endTime:$("endTime").value,linkedPrevious:$("linkedPrevious").checked,timeMode:selectedTimeMode(),durationMinutes:Math.max(1,Number($("durationMinutes").value)||60),title:$("itemTitle").value.trim(),location:$("location").value.trim(),transport:$("transport").value,details:$("details").value.trim(),note:$("note").value.trim()}; const index=plan.items.findIndex(x=>x.id===item.id); if(index>=0)plan.items[index]=item;else plan.items.push(item); recalculateSchedule(index>=0?index:plan.items.length-1); $("itemDialog").close();render();markChanged();
}

function calendarUrl(value=plan){ return `https://chanwang98.github.io/travel/calendars/${encodeURIComponent(value.id)}.ics` }
function icsEscape(value=""){ return String(value).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n") }
function foldIcsLine(line){
  const encoder=new TextEncoder(); let output="",chunk="";
  for(const character of line){ if(encoder.encode(chunk+character).length>74){output+=`${chunk}\r\n `;chunk=character}else chunk+=character }
  return output+chunk;
}
function calendarDateTime(item,time,end=false){
  const parts=parseItemDate(item.date); if(!parts||!/^\d{2}:\d{2}$/.test(time||""))return "";
  const [hours,minutes]=time.split(":").map(Number),date=new Date(parts.year,parts.month-1,parts.day);
  if(end&&timeToMinutes(time)<=timeToMinutes(item.startTime))date.setDate(date.getDate()+1);
  return `${date.getFullYear()}${String(date.getMonth()+1).padStart(2,"0")}${String(date.getDate()).padStart(2,"0")}T${String(hours).padStart(2,"0")}${String(minutes).padStart(2,"0")}00`;
}
function utcIcsDate(value=new Date().toISOString()){ return new Date(value).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"") }
function generateCalendar(value=plan){
  const timezone=value.timezone||"Asia/Shanghai",stamp=utcIcsDate(),sequence=Math.max(0,Math.floor(Date.parse(value.updatedAt||Date.now())/1000));
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Travel Planner//Subscribed Calendar//ZH-CN","CALSCALE:GREGORIAN","METHOD:PUBLISH",`X-WR-CALNAME:${icsEscape(value.title)}`,`X-WR-TIMEZONE:${timezone}`,"REFRESH-INTERVAL;VALUE=DURATION:PT1H","X-PUBLISHED-TTL:PT1H"];
  value.items.forEach(item=>{
    const start=calendarDateTime(item,item.startTime),end=calendarDateTime(item,item.endTime,true); if(!start||!end)return;
    const description=[item.transport?`类型：${item.transport}`:"",item.details?`详情：${item.details}`:"",item.note?`备注：${item.note}`:""].filter(Boolean).join("\n");
    lines.push("BEGIN:VEVENT",`UID:${icsEscape(item.id)}@travel.chanwang98.github.io`,`DTSTAMP:${stamp}`,`LAST-MODIFIED:${utcIcsDate(value.updatedAt)}`,`SEQUENCE:${sequence}`,`DTSTART;TZID=${timezone}:${start}`,`DTEND;TZID=${timezone}:${end}`,`SUMMARY:${icsEscape(item.title||"未命名行程")}`,`LOCATION:${icsEscape(item.location||value.destination||"")}`,`DESCRIPTION:${icsEscape(description)}`,"STATUS:CONFIRMED","END:VEVENT");
  });
  lines.push("END:VCALENDAR"); return `${lines.map(foldIcsLine).join("\r\n")}\r\n`;
}
async function saveCalendarFile(value=plan){
  const path=`docs/calendars/${value.id}.ics`,api=`https://api.github.com/repos/${REPO}/contents/${path}`;
  const current=await fetch(`${api}?ref=main&t=${Date.now()}`,{headers:headers(true)}); let sha;
  if(current.ok)sha=(await current.json()).sha; else if(current.status!==404)throw new Error(`读取订阅源失败 ${current.status}`);
  const response=await fetch(api,{method:"PUT",headers:{...headers(true),"Content-Type":"application/json"},body:JSON.stringify({message:`Update calendar for ${value.title}`,content:encodeBase64(generateCalendar(value)),branch:"main",...(sha?{sha}:{})})});
  const result=await response.json(); if(!response.ok)throw new Error(result.message||`日历发布失败 ${response.status}`); return true;
}
function showCalendarDialog(){
  $("calendarPlanName").textContent=plan.title||"旅行日历"; $("calendarTimezone").value=plan.timezone||"Asia/Shanghai"; $("calendarUrl").value=calendarUrl(); $("openCalendarLink").href=calendarUrl().replace(/^https:/,"webcal:");
  $("calendarTimezone").disabled=!canEdit(); $("refreshCalendarBtn").hidden=!canEdit();
  if(!$("calendarDialog").open)$("calendarDialog").showModal();
}
async function publishCalendar(options={}){
  const fromDialog=Boolean(options.fromDialog);
  if(!plan.items.some(item=>calendarDateTime(item,item.startTime)&&calendarDateTime(item,item.endTime,true))){toast("请先添加包含日期与时间的行程");return false}
  if(!canEdit()){showCalendarDialog();return true}
  collectMeta();
  if(fromDialog&&plan.timezone!==$("calendarTimezone").value){plan.timezone=$("calendarTimezone").value;markChanged()}
  setStatus("正在发布订阅日历…"); $("refreshCalendarBtn").disabled=true;
  try{
    const success=dirty?await saveToGithub({calendar:true}):await saveCalendarFile(plan); if(!success)return false;
    setStatus("日历订阅源已更新","ok");showCalendarDialog();toast("订阅日历已更新");return true;
  }catch(error){setStatus("日历发布失败 · 点击重试","error");toast(error.message);return false}finally{$("refreshCalendarBtn").disabled=false}
}

async function saveToGithub(options={}){
  const automatic=Boolean(options.automatic); if(!canEdit()){if(!automatic){$("settingsDialog").showModal();toast("请先成功读取云端数据并连接 GitHub")}return false} collectMeta();
  if(saving||(!dirty&&automatic))return false;
  if(!token()){
    setStatus("未同步 · 需要设置","error");
    if(!automatic){$("settingsDialog").showModal();toast("请先设置 GitHub 令牌")}
    return false;
  }
  saving=true; setStatus(automatic?"正在自动同步…":"正在提交到 GitHub…"); $("saveBtn").disabled=true;
  try{
    const response=await fetch(API,{method:"PUT",headers:{...headers(true),"Content-Type":"application/json"},body:JSON.stringify({message:`Update travel plans ${new Date().toLocaleString("zh-CN")}`,content:encodeBase64(JSON.stringify(planStore,null,2)),sha:fileSha,branch:"main"})});
    const result=await response.json(); if(!response.ok)throw new Error(result.message||`保存失败 ${response.status}`); fileSha=result.content.sha;await saveCalendarFile(plan);dirty=false;setStatus("已与 GitHub 同步 · 日历已更新","ok");if(!automatic&&!options.calendar)toast("所有设备与订阅日历均已更新");return true;
  }catch(error){setStatus("同步失败 · 点击重试","error");if(!automatic)toast(error.message);return false}finally{saving=false;applyAccessMode()}
}
function exportWord(){ collectMeta(); const rows=plan.items.map(x=>`<tr><td>${escapeHtml(x.date)}</td><td>${escapeHtml(x.startTime)}–${escapeHtml(x.endTime)}</td><td>${escapeHtml(x.title)}<br>${escapeHtml(x.location)}</td><td>${escapeHtml(x.transport)}<br>${escapeHtml(x.details)}</td><td>${escapeHtml(x.note)}</td></tr>`).join(""); const html=`<meta charset="utf-8"><h1>${escapeHtml(plan.title)}</h1><table border="1" cellpadding="8"><tr><th>日期</th><th>时间</th><th>行程</th><th>类型</th><th>备注</th></tr>${rows}</table>`;const url=URL.createObjectURL(new Blob(["\ufeff",html],{type:"application/msword"}));const a=document.createElement("a");a.href=url;a.download=`${plan.title}.doc`;a.click();URL.revokeObjectURL(url) }

Object.entries(typeGroups).forEach(([label,values])=>{const group=document.createElement("optgroup");group.label=label;values.forEach(value=>group.append(new Option(value,value)));$("transport").append(group)});
fields.forEach(id=>$(id).addEventListener("input",()=>{collectMeta();markChanged()}));
$("addBtn").onclick=$("addRowBtn").onclick=()=>openItem(); $("itemForm").onsubmit=saveItem; $("saveBtn").onclick=saveToGithub; $("wordBtn").onclick=exportWord;
$("itemDate").addEventListener("change",updateWeekday);
["linkedPrevious","startTime","endTime","durationMinutes"].forEach(id=>$(id).addEventListener("input",()=>updateTimeForm(false)));
$("durationMinutes").addEventListener("blur",()=>updateTimeForm(true));
document.querySelectorAll('input[name="timeMode"]').forEach(input=>input.addEventListener("change",()=>updateTimeForm(true)));
$("titleMenuBtn").onclick=()=>toggleTitleMenu();
$("itemTitle").addEventListener("input",()=>{if(!$("titleMenu").hidden)renderTitleSuggestions()});
$("titleMenu").addEventListener("click",event=>{const button=event.target.closest("[data-title]");if(!button)return;$("itemTitle").value=button.dataset.title;toggleTitleMenu(false);$("itemTitle").focus()});
document.addEventListener("click",event=>{if(!event.target.closest(".editable-select"))toggleTitleMenu(false)});
$("deleteBtn").onclick=()=>{const index=plan.items.findIndex(x=>x.id===$("itemId").value);plan.items=plan.items.filter(x=>x.id!==$("itemId").value);recalculateSchedule(Math.max(0,index));$("itemDialog").close();render();markChanged()};
$("settingsBtn").onclick=()=>{$("tokenInput").value=token();$("settingsDialog").showModal()};
$("plansBtn").onclick=()=>{renderPlanManager();$("plansDialog").showModal()};
$("plansSettingsBtn").onclick=()=>{$("plansDialog").close();$("tokenInput").value=token();$("settingsDialog").showModal()};
$("newPlanBtn").onclick=()=>{$("newPlanForm").reset();$("newPlanTitle").value="新的旅行";$("newPlanDialog").showModal();setTimeout(()=>$("newPlanTitle").select(),0)};
$("newPlanForm").onsubmit=createPlan;
$("calendarBtn").onclick=()=>publishCalendar();
$("destination").onclick=openDestinationDialog;
$("weatherCard").onclick=()=>{if(!weatherState.locations.length&&canEdit()){openDestinationDialog();return}renderWeather();$("weatherDialog").showModal()};
$("locationSearch").addEventListener("input",()=>{clearTimeout(locationSearchTimer);locationSearchTimer=setTimeout(searchLocationOptions,350)});
$("locationResults").addEventListener("click",event=>{const button=event.target.closest("[data-location-result]");if(button)addLocation($("locationResults")._results?.[Number(button.dataset.locationResult)])});
$("selectedLocations").addEventListener("click",event=>{const button=event.target.closest("[data-remove-location]");if(!button||!canEdit())return;plan.locations.splice(Number(button.dataset.removeLocation),1);plan.destination=plan.locations.map(x=>x.name).join("、");syncMeta();renderSelectedLocations();markChanged();loadWeather()});
$("refreshCalendarBtn").onclick=()=>publishCalendar({fromDialog:true});
$("copyCalendarUrl").onclick=async()=>{const value=$("calendarUrl").value;try{await navigator.clipboard.writeText(value)}catch{$("calendarUrl").select();document.execCommand("copy")}toast("订阅地址已复制")};
$("syncStatus").onclick=()=>{if(!canEdit()){$("tokenInput").value="";$("settingsDialog").showModal()}else if(dirty)saveToGithub()};
$("settingsForm").onsubmit=e=>{e.preventDefault();localStorage.setItem("travelGithubToken",$("tokenInput").value.trim());$("settingsDialog").close();toast("令牌已保存在本机");loadPlan()};
$("clearTokenBtn").onclick=()=>{localStorage.removeItem("travelGithubToken");$("tokenInput").value="";applyAccessMode();render();setStatus("只读模式 · 点此连接编辑","ok");toast("本机令牌已清除")};
document.querySelectorAll("[data-close]").forEach(button=>button.onclick=()=>$(button.dataset.close).close());
applyAccessMode();
loadPlan();
setInterval(()=>render(),60000);
setInterval(()=>saveToGithub({automatic:true}),30000);
