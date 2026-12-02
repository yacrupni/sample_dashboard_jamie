const $=id=>document.getElementById(id);
let view='week',offset=0,filter='all',allTasks=false;
const complete=new Set(); // Session-only demo state; no backend or persistent account.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateOf=s=>new Date(s+'T12:00:00');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pretty=s=>dateOf(s).toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'});
const clock=t=>{if(!t)return 'All day';const [h,m]=t.split(':').map(Number);return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'AM':'PM'}`};
function sourceLink(id){return `<a class="source-link" href="#source/${id}">${esc(sources[id].kind)} source</a>`;}
function openDialog(title,body){$('dialog-title').textContent=title;$('dialog-body').innerHTML=body;if(!$('detail').open)$('detail').showModal();}
function render(){
 const pending=tasks.filter(t=>!complete.has(t.id)&&(filter==='all'||filter===t.child));
 $('action-count').textContent=pending.length+' open';
 $('actions').innerHTML=pending.slice(0,allTasks?pending.length:3).map(t=>`<article class="action"><span class="eyebrow">${esc(t.due)}</span><h3>${esc(t.title)}</h3><p>${esc(t.child)} · ${esc(t.detail)}</p><div class="links"><button data-task="${t.id}" class="text-button">${t.action}</button>${sourceLink(t.source)}</div></article>`).join('')||'<div class="empty">No open tasks for this child in the demo.</div>';
 $('more-tasks').hidden=pending.length<=3; $('more-tasks').textContent=allTasks?'Show fewer tasks':`Show all ${pending.length} tasks`;
 $('week-tab').setAttribute('aria-pressed',view==='week');$('ahead-tab').setAttribute('aria-pressed',view==='ahead');$('week-nav').hidden=view!=='week';
 let shown=events.filter(e=>filter==='all'||e.child===filter);
 if(view==='week'){
  let start=dateOf('2026-11-30');start.setDate(start.getDate()+offset*7);let end=new Date(start);end.setDate(end.getDate()+6);
  $('schedule-title').textContent=`${start.toLocaleDateString('en-US',{month:'long',day:'numeric'})} – ${end.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
  $('view-note').textContent='School, activities and plans · Today is Wednesday, December 2';
  shown=shown.filter(e=>e.date>=iso(start)&&e.date<=iso(end));
 }else{
  $('schedule-title').textContent='Dates to plan around';$('view-note').textContent='Registration, special dates and closures · through January 2027';
  shown=shown.filter(e=>e.date>'2026-12-06'&&!e.id.startsWith('school-')&&!e.id.startsWith('nursery-')&&!e.id.startsWith('swim-')&&!e.id.startsWith('art-')&&!e.id.startsWith('music-'));
  // Include registration opening even though it falls within this week.
  shown=events.filter(e=>e.id==='reg-open'&&(filter==='all'||e.child===filter)).concat(shown);
 }
 shown.sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
 let groups={};shown.forEach(e=>(groups[e.date]??=[]).push(e));
 $('schedule').innerHTML=Object.entries(groups).map(([date,items])=>`<div class="day"><div class="day-heading"><h3>${pretty(date)}</h3>${date==='2026-12-02'?'<span class="today">Today</span>':''}</div>${items.map(e=>`<article class="event"><div class="event-time">${clock(e.start)}${e.end?'<br>– '+clock(e.end):''}</div><div><h4>${esc(e.title)}</h4><div class="meta"><span class="tag">${e.child}</span>${e.category} · ${esc(e.location)}</div>${e.requirement?`<div class="requirement">${esc(e.requirement)}</div>`:''}</div>${sourceLink(e.source)}</article>`).join('')}</div>`).join('')||'<div class="empty">No sample events for this week. The demo includes November 30–December 13 and selected later dates.</div>';
}
function handleHash(){const id=location.hash.replace('#source/','');if(!sources[id])return;const s=sources[id];openDialog(s.title,`<p>${esc(s.kind)} · ${esc(s.date)}</p><p>${esc(s.from)}</p><div class="source-body">${esc(s.body)}</div><p class="notice">Fictional source preview. In the real version this link would open the exact email thread, calendar event, portal post or saved note. It would retain the source ID and last checked time.</p>`);}
window.addEventListener('hashchange',handleHash);
$('close').onclick=()=>$('detail').close();
$('detail').addEventListener('close',()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search);});
$('detail').addEventListener('click',e=>{if(e.target===$('detail')){const r=$('detail').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('detail').close();}});
$('more-tasks').onclick=()=>{allTasks=!allTasks;render()};
$('week-tab').onclick=()=>{view='week';offset=0;render()};$('ahead-tab').onclick=()=>{view='ahead';render()};
$('prev').onclick=()=>{offset--;render()};$('next').onclick=()=>{offset++;render()};$('child').onchange=e=>{filter=e.target.value;render()};
$('actions').onclick=e=>{const id=e.target.dataset.task;if(!id)return;const task=tasks.find(t=>t.id===id);
 if(id==='rsvp')openDialog('Review RSVP',`<p>Alex · Maya’s birthday · Saturday, December 5, 2–4 PM</p><div class="source-body">Draft: Thanks for inviting Alex! He’d love to come to Maya’s party. We’ll see you Saturday.</div>${sourceLink('party')}<p class="notice">Demo only. In a real version, confirm the recipient and message before sending. This button only marks the sample as reviewed.</p><div class="dialog-actions"><button class="primary" data-finish="rsvp">Approve draft (demo)</button><button data-dismiss>Keep pending</button></div>`);
 else if(id==='winter')openDialog('Choose a winter swim time',`<p>Alex · Ages 5–6 · January 9–February 27 · $160 for 8 lessons</p><form id="swim-choice" class="options"><label><input type="radio" name="slot" value="9 AM" required> Saturday, 9–9:30 AM</label><label><input type="radio" name="slot" value="10 AM" required> Saturday, 10–10:30 AM</label>${sourceLink('winter')}<p class="notice">Registration opens December 3 at 9 AM Eastern. No availability has been checked. In a real version, the agent would prepare the form, then request approval before submitting or paying.</p><div class="dialog-actions"><button type="submit" class="primary">Save preference (demo)</button></div></form>`);
 else{complete.add(id);render();}
};
$('dialog-body').onclick=e=>{if(e.target.dataset.finish){complete.add(e.target.dataset.finish);$('detail').close();render();openDialog('Draft approved in this demo','<p>No message was sent. The sample RSVP is marked reviewed for this session.</p>');}if(e.target.hasAttribute('data-dismiss'))$('detail').close();};
$('dialog-body').onsubmit=e=>{e.preventDefault();const slot=new FormData(e.target).get('slot');complete.add('winter');render();openDialog('Preference saved in this demo',`<p>Saturday at ${esc(slot)} selected. No registration was submitted and no payment was made.</p><p class="notice">In the real version the pending task would remain “Waiting for registration to open,” with a reminder and a separate approval before submission.</p>`);};
$('connections').onclick=()=>openDialog('Sources & connections',`<p>This mockup reads only the sample data included in its folder.</p><div class="connection"><h3>Gmail · Not connected</h3><p>Personal email, school notices, signup announcements and attachments. Real source links open the exact message.</p></div><div class="connection"><h3>Google Calendar · Not connected</h3><p>Shared family calendar and accepted invitations. A real version combines duplicate email/calendar entries and catches changed or cancelled events.</p></div><div class="connection"><h3>School portals & texts · Sample notes only</h3><p>Use supported connections where available; otherwise forward, paste or upload a notice. They are not assumed to be automatically accessible.</p></div><div class="connection"><h3>Work email · Not connected</h3><p>Optional, only with employer permission. Household notices can be forwarded where permitted.</p></div><p class="notice">A real connection screen would show Connect, selected accounts, permissions, last successful sync, errors and Disconnect. All-day closures and preparation reminders would also appear in the shared calendar. This static page cannot monitor email or run an agent.</p>`);
$('export').onclick=()=>{
 const line=s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
 const parts=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Family Schedule Demo//EN','CALSCALE:GREGORIAN'];
 events.filter(e=>(filter==='all'||filter===e.child)).forEach(e=>{let start,end;
 if(e.start){const utc=t=>new Date(`${e.date}T${t}:00-05:00`).toISOString().replace(/[-:]/g,'').replace('.000','');start='DTSTART:'+utc(e.start);end=e.end?'DTEND:'+utc(e.end):null;}
 else{start='DTSTART;VALUE=DATE:'+e.date.replace(/-/g,'');end='DTEND;VALUE=DATE:20270104';}
 parts.push('BEGIN:VEVENT','UID:'+e.id+'@family-dashboard.example','DTSTAMP:20261202T120000Z',start,...(end?[end]:[]),'SUMMARY:'+line(e.child+' · '+e.title+' (sample)'),'LOCATION:'+line(e.location),'DESCRIPTION:'+line(e.requirement+'\nFictional source: '+sources[e.source].title),'END:VEVENT');});
 parts.push('END:VCALENDAR');
 // Fold long content lines by UTF-8 byte count as required by iCalendar.
 const folded=parts.flatMap(s=>{let rows=[],row='',bytes=0;for(const c of s){const n=new TextEncoder().encode(c).length;if(bytes+n>75){rows.push(row);row=' ';bytes=1;}row+=c;bytes+=n;}rows.push(row);return rows;});
 const url=URL.createObjectURL(new Blob([folded.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='sample-family-calendar.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
render();handleHash();
