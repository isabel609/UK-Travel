const $=id=>document.getElementById(id),E=encodeURIComponent;
let data=JSON.parse(JSON.stringify(initial));
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.version===VERSION&&Array.isArray(s.todos)&&Array.isArray(s.days))data=s}catch(e){}
data.version=VERSION;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
const safe=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const linkify=(s='')=>safe(s).replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">開啟連結 ↗</a>');

/* ---------- 通用編輯視窗（不使用 prompt/confirm） ---------- */
let cur=null;
function form(title,fields,onSave,onDel){
  cur={fields,onSave,onDel};$('mTitle').textContent=title;
  $('mFields').innerHTML=fields.map((f,i)=>`<label class="field"><span>${f.label}</span>${f.area?`<textarea id="mf${i}"></textarea>`:`<input id="mf${i}">`}</label>`).join('');
  fields.forEach((f,i)=>$('mf'+i).value=f.value||'');
  const d=$('mDel');d.style.display=onDel?'inline-block':'none';d.textContent='刪除';d.dataset.armed='';
  $('modalBack').classList.add('show');
  const fi=fields.findIndex(f=>f.focus);$('mf'+(fi<0?0:fi)).focus();
}
const closeModal=()=>$('modalBack').classList.remove('show');
$('mSave').onclick=()=>{const v=cur.fields.map((f,i)=>$('mf'+i).value.trim());if(cur.onSave(v)===false)return;closeModal()};
$('mCancel').onclick=closeModal;
$('mDel').onclick=()=>{const d=$('mDel');if(!d.dataset.armed){d.dataset.armed='1';d.textContent='再按一次確認刪除';return}cur.onDel();closeModal()};
$('modalBack').addEventListener('click',e=>{if(e.target===$('modalBack'))closeModal()});

/* ---------- 待辦 ---------- */
function renderTodos(){
  $('todoList').innerHTML=data.todos.map((t,i)=>`<div class="todo ${t.done?'done':''}"><label class="tl"><input type="checkbox" data-todo="${i}" ${t.done?'checked':''}><span>${safe(t.text)}${t.note?`<small>${safe(t.note)}</small>`:''}</span></label><button class="mini" data-edittodo="${i}" type="button">編輯</button></div>`).join('');
  $('doneCount').textContent=`${data.todos.filter(t=>t.done).length} / ${data.todos.length}`;
}
$('todoList').addEventListener('change',e=>{if(e.target.matches('[data-todo]')){data.todos[+e.target.dataset.todo].done=e.target.checked;save();renderTodos()}});
$('todoList').addEventListener('click',e=>{
  const b=e.target.closest('[data-edittodo]');if(!b)return;const i=+b.dataset.edittodo,t=data.todos[i];
  form('編輯待辦',[{label:'待辦事項',value:t.text,focus:1},{label:'備註（可留空）',value:t.note||'',area:1}],v=>{if(!v[0])return false;t.text=v[0];t.note=v[1];save();renderTodos()},()=>{data.todos.splice(i,1);save();renderTodos()});
});
$('addTodoBtn').onclick=()=>form('新增待辦',[{label:'待辦事項',focus:1},{label:'備註（可留空）',area:1}],v=>{if(!v[0])return false;data.todos.push(v[1]?{text:v[0],note:v[1]}:{text:v[0]});save();renderTodos()});

/* ---------- 地圖（Leaflet + OpenStreetMap） ---------- */
let maps={};
function mapMarkup(i,d){
  const names=d.mapPlaces||[];if(!names.length)return'';
  const has=names.some(n=>PLACES[n]);
  const mid=names.length>2?'&waypoints='+names.slice(1,-1).map(E).join('%7C'):'';
  const route='https://www.google.com/maps/dir/?api=1&origin='+E(names[0])+'&destination='+E(names[names.length-1])+mid+'&travelmode=driving';
  return `<section class="map-card"><div class="map-head"><b>📍 今日地圖</b><a href="https://www.google.com/maps/search/?api=1&query=${E(names.join('、'))}" target="_blank" rel="noopener">在 Google 地圖查看 ↗</a></div>${has?`<div class="leaflet-map" id="map${i}"></div>`:'<p class="map-note">這天的地點還沒有座標，請在 data.js 的 PLACES 補上</p>'}<div class="map-links">${names.length>1?`<a href="${route}" target="_blank" rel="noopener">開啟今日路線 ↗</a>`:''}${names.map((n,k)=>`<a href="https://www.google.com/maps/search/?api=1&query=${E(n)}" target="_blank" rel="noopener">${k+1}. ${safe(n)} ↗</a>`).join('')}</div></section>`;
}
function initMap(i){
  const el=$('map'+i);if(!el||maps[i])return;
  if(typeof L==='undefined'){el.textContent='地圖載入失敗，請檢查網路';return}
  const m=L.map(el,{scrollWheelZoom:false}),pts=[];
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(m);
  (data.days[i].mapPlaces||[]).forEach((n,k)=>{const ll=PLACES[n];if(!ll)return;pts.push(ll);L.marker(ll,{icon:L.divIcon({className:'',html:`<div class="pin">${k+1}</div>`,iconSize:[26,26],iconAnchor:[13,13]})}).addTo(m).bindPopup(safe(n))});
  pts.length>1?m.fitBounds(pts,{padding:[30,30]}):m.setView(pts[0],13);
  maps[i]=m;setTimeout(()=>m.invalidateSize(),60);
}
$('days').addEventListener('toggle',e=>{if(e.target.open)initMap(+e.target.dataset.day)},true);

/* ---------- 每日行程 ---------- */
function renderDays(keep){
  const open=keep?[...document.querySelectorAll('.day')].map(x=>x.open):[];
  Object.values(maps).forEach(m=>m.remove());maps={};
  $('days').innerHTML=data.days.map((d,i)=>`<details class="day" data-day="${i}" ${(keep?open[i]:i===0)?'open':''}><summary class="day-head"><span class="date">${safe(d.date)}<small>${safe(d.week||'')}</small></span><span class="day-title"><b>${safe(d.title)}</b><small>${d.events.length} 個行程項目</small></span><span class="chev">⌄</span></summary><div class="day-body"><div class="events">${d.events.length?d.events.map((e,j)=>`<div class="event"><div class="time">${safe(e[0])||'未定'}</div><div class="event-main"><b>${safe(e[1])}</b>${e[2]?`<p>${linkify(e[2])}</p>`:''}</div><div class="event-actions"><button class="mini" data-edit="${i},${j}" type="button">編輯</button></div></div>`).join(''):'<div class="empty">尚未新增行程</div>'}</div>${mapMarkup(i,d)}<div class="add-row"><button class="btn" data-add="${i}" type="button">＋ 新增行程</button></div></div></details>`).join('');
  document.querySelectorAll('.day[open]').forEach(x=>initMap(+x.dataset.day));
}
function eventForm(day,index){
  const arr=data.days[day].events,e=index===null?['','','']:arr[index];
  form(index===null?'新增行程':'編輯行程',[{label:'時間',value:e[0]},{label:'標題',value:e[1],focus:1},{label:'備註（可貼連結）',value:e[2],area:1}],v=>{if(!v[1])return false;index===null?arr.push(v):arr[index]=v;save();renderDays(true)},index===null?null:()=>{arr.splice(index,1);save();renderDays(true)});
}
$('days').addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');if(a){eventForm(+a.dataset.add,null);return}
  const b=e.target.closest('[data-edit]');if(b){const[d,j]=b.dataset.edit.split(',').map(Number);eventForm(d,j)}
});
$('addDayBtn').onclick=()=>form('新增行程日',[{label:'日期（例如 7/8）',focus:1},{label:'星期（可留空）'},{label:'當日標題',value:'自由行'}],v=>{if(!v[0])return false;data.days.push({date:v[0],week:v[1],title:v[2]||'自由行',events:[],mapPlaces:[]});save();renderDays(true)});

/* ---------- 備份 ---------- */
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='英國銀石之旅_行程備份.json';a.click();URL.revokeObjectURL(a.href)};
$('importBtn').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const v=JSON.parse(await f.text());if(!Array.isArray(v.days)||!Array.isArray(v.todos))throw Error();v.version=VERSION;data=v;save();renderTodos();renderDays();alert('行程備份匯入成功')}catch(err){alert('檔案格式不正確，請選擇本網頁匯出的 JSON 備份')}e.target.value=''};

renderTodos();renderDays();
