const DEPARTMENTS=[
  {id:'CSE',name:'Computer Science',code:'CSE'},
  {id:'ECE',name:'Electronics & Comm',code:'ECE'},
  {id:'MECH',name:'Mechanical',code:'MECH'},
  {id:'CIVIL',name:'Civil Engineering',code:'CIVIL'},
  {id:'EEE',name:'Electrical & Electronics',code:'EEE'},
  {id:'IT',name:'Information Tech',code:'IT'},
  {id:'MBA',name:'Business Admin',code:'MBA'},
  {id:'ADMIN',name:'Administration',code:'ADMIN'},
  {id:'LIB',name:'Library',code:'LIB'},
  {id:'SPORTS',name:'Sports',code:'SPORTS'},
];

const LOCATIONS=[
  {id:'l1',name:'CS Lab 001',type:'Lab',block:'Block A'},
  {id:'l2',name:'CS Lab 002',type:'Lab',block:'Block A'},
  {id:'l3',name:'ECE Lab',type:'Lab',block:'Block B'},
  {id:'l4',name:'Hall 101',type:'Hall',block:'Block C'},
  {id:'l5',name:'Hall 102',type:'Hall',block:'Block C'},
  {id:'l6',name:'Classroom 201',type:'Classroom',block:'Block A'},
  {id:'l7',name:'Classroom 202',type:'Classroom',block:'Block B'},
  {id:'l8',name:'Admin Office',type:'Office',block:'Admin Block'},
  {id:'l9',name:'Principal Office',type:'Office',block:'Admin Block'},
  {id:'l10',name:'Main Library',type:'Hall',block:'Block D'},
  {id:'l11',name:'Mechanical Workshop',type:'Workshop',block:'Block C'},
  {id:'l12',name:'Civil Workshop',type:'Workshop',block:'Block C'},
  {id:'l13',name:'Staff Room A',type:'Office',block:'Block A'},
  {id:'l14',name:'Restroom Ground',type:'Other',block:'Block A'},
  {id:'l15',name:'Sports Complex',type:'Other',block:'Block D'},
];

const STAFF=[
  {id:'s1',name:'Dr. Alan Turing',role:'HOD',dept:'CSE',contact:'alan.t@tk.edu'},
  {id:'s2',name:'John Smith',role:'Lab Assistant',dept:'CSE',contact:'john.s@tk.edu'},
  {id:'s3',name:'Sarah Connor',role:'Maintenance',dept:'ADMIN',contact:'sarah.c@tk.edu'},
  {id:'s4',name:'Dr. Emily Chen',role:'HOD',dept:'ECE',contact:'emily.c@tk.edu'},
  {id:'s5',name:'Mike Ross',role:'IT Support',dept:'IT',contact:'mike.r@tk.edu'},
  {id:'s6',name:'David Palmer',role:'Plumber',dept:'ADMIN',contact:'david.p@tk.edu'},
  {id:'s7',name:'Jessica Pearson',role:'Electrician',dept:'ADMIN',contact:'jessica.p@tk.edu'},
  {id:'s8',name:'Louis Litt',role:'Librarian',dept:'LIB',contact:'louis.l@tk.edu'},
];

function daysAgo(n){return new Date(Date.now()-86400000*n).toISOString();}

let complaints=[
  {id:'GE-001',subject:'AC not working in CS Lab 001',category:'HVAC',priority:'High',dept:'CSE',location:'CS Lab 001',raisedBy:'Alice Student',assignedTo:'s3',status:'In Progress',desc:'The central AC is making a loud noise and not cooling the lab.',remarks:'Technician dispatched.',createdAt:daysAgo(2),log:[{action:'Complaint raised',by:'Alice Student',at:daysAgo(2),type:'green'},{action:'Status changed to In Progress',by:'Admin',at:daysAgo(1.5),type:'blue'}]},
  {id:'GE-002',subject:'Projector fault in ECE Lab',category:'IT',priority:'Medium',dept:'ECE',location:'ECE Lab',raisedBy:'Bob Student',assignedTo:'s5',status:'Pending',desc:'Projector bulb seems to be burnt out. Screen is very dim.',remarks:'',createdAt:daysAgo(1),log:[{action:'Complaint raised',by:'Bob Student',at:daysAgo(1),type:'green'}]},
  {id:'GE-003',subject:'Plumbing leak in Restroom',category:'Plumbing',priority:'High',dept:'ADMIN',location:'Restroom Ground',raisedBy:'Charlie Staff',assignedTo:'s6',status:'Resolved',desc:'Water leaking from the sink in the ground floor restroom.',remarks:'Pipe replaced.',createdAt:daysAgo(5),log:[{action:'Complaint raised',by:'Charlie Staff',at:daysAgo(5),type:'green'},{action:'Resolved — Pipe replaced',by:'David Palmer',at:daysAgo(4),type:'green'}]},
  {id:'GE-004',subject:'Broken chairs in Hall 101',category:'Furniture',priority:'Medium',dept:'ADMIN',location:'Hall 101',raisedBy:'Diana Teacher',assignedTo:'',status:'Pending',desc:'3 chairs in the back row are broken and unsafe.',remarks:'',createdAt:daysAgo(1),log:[{action:'Complaint raised',by:'Diana Teacher',at:daysAgo(1),type:'green'}]},
  {id:'GE-005',subject:'Internet down in Civil Workshop',category:'IT',priority:'High',dept:'CIVIL',location:'Civil Workshop',raisedBy:'Eve Student',assignedTo:'s5',status:'In Progress',desc:'No internet connectivity in the civil workshop since morning.',remarks:'',createdAt:daysAgo(0.2),log:[{action:'Complaint raised',by:'Eve Student',at:daysAgo(0.2),type:'green'},{action:'Assigned to Mike Ross',by:'Admin',at:daysAgo(0.1),type:'blue'}]},
  {id:'GE-006',subject:'Lights flickering in Main Library',category:'Electrical',priority:'Medium',dept:'LIB',location:'Main Library',raisedBy:'Louis Litt',assignedTo:'s7',status:'Resolved',desc:'Tube lights in the south wing are flickering constantly.',remarks:'Starter replaced.',createdAt:daysAgo(10),log:[{action:'Complaint raised',by:'Louis Litt',at:daysAgo(10),type:'green'},{action:'Resolved — Starter replaced',by:'Jessica Pearson',at:daysAgo(9),type:'green'}]},
  {id:'GE-007',subject:'Cracked window in Staff Room A',category:'Civil',priority:'Low',dept:'ADMIN',location:'Staff Room A',raisedBy:'Frank Teacher',assignedTo:'',status:'Pending',desc:'Small crack on the rightmost window pane.',remarks:'',createdAt:daysAgo(3),log:[{action:'Complaint raised',by:'Frank Teacher',at:daysAgo(3),type:'green'}]},
  {id:'GE-008',subject:'PC not booting in CS Lab 002',category:'IT',priority:'High',dept:'CSE',location:'CS Lab 002',raisedBy:'Grace Student',assignedTo:'s2',status:'Cancelled',desc:'PC number 12 is completely dead.',remarks:'Student had unplugged the power cable by mistake.',createdAt:daysAgo(4),log:[{action:'Complaint raised',by:'Grace Student',at:daysAgo(4),type:'green'},{action:'Cancelled — Was just unplugged',by:'John Smith',at:daysAgo(3.8),type:'amber'}]},
  {id:'GE-009',subject:'Water cooler not dispensing cold water',category:'Plumbing',priority:'Medium',dept:'ADMIN',location:'Hall 102',raisedBy:'Hank Student',assignedTo:'',status:'Pending',desc:'Water cooler near the entrance is dispensing warm water.',remarks:'',createdAt:daysAgo(1.2),log:[{action:'Complaint raised',by:'Hank Student',at:daysAgo(1.2),type:'green'}]},
  {id:'GE-010',subject:'Whiteboard needs replacement',category:'Furniture',priority:'Low',dept:'MBA',location:'Classroom 201',raisedBy:'Ivy Teacher',assignedTo:'',status:'In Progress',desc:'Whiteboard surface is totally ruined and markers don\'t erase.',remarks:'New board ordered.',createdAt:daysAgo(6),log:[{action:'Complaint raised',by:'Ivy Teacher',at:daysAgo(6),type:'green'},{action:'Status changed to In Progress — New board ordered',by:'Admin',at:daysAgo(5),type:'blue'}]},
  {id:'GE-011',subject:'Exhaust fan making loud noise',category:'Electrical',priority:'Medium',dept:'MECH',location:'Mechanical Workshop',raisedBy:'Jack Staff',assignedTo:'s7',status:'Resolved',desc:'The main exhaust fan sounds like a jet engine.',remarks:'Lubricated bearings.',createdAt:daysAgo(15),log:[{action:'Complaint raised',by:'Jack Staff',at:daysAgo(15),type:'green'},{action:'Resolved — Lubricated bearings',by:'Jessica Pearson',at:daysAgo(14),type:'green'}]},
  {id:'GE-012',subject:'AutoCAD missing on Lab PCs',category:'IT',priority:'High',dept:'EEE',location:'CS Lab 001',raisedBy:'Karen Teacher',assignedTo:'s5',status:'Pending',desc:'AutoCAD is missing on PCs 5-10.',remarks:'',createdAt:daysAgo(0.1),log:[{action:'Complaint raised',by:'Karen Teacher',at:daysAgo(0.1),type:'green'}]},
];

let idCounter=13;
let activeFilter='all';
let viewMode='list';
let openId=null;
let tempStatus=null;

function now(){return new Date().toISOString();}
function fmtDate(iso){return new Date(iso).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});}
function genId(){return 'GE-'+(String(idCounter++).padStart(3,'0'));}
function getStaff(id){return STAFF.find(s=>s.id===id);}
function getDept(id){return DEPARTMENTS.find(d=>d.id===id);}

function statusChip(s){
  const map={Pending:'pending','In Progress':'inprogress',Resolved:'resolved',Cancelled:'cancelled'};
  return `<span class="chip chip-${map[s]||'cancelled'}">${s}</span>`;
}
function priorityChip(p){
  const map={High:'high',Medium:'medium',Low:'low'};
  return `<span class="chip chip-${map[p]||'medium'}">${p}</span>`;
}
function catChip(c){return `<span class="cat-chip">${c}</span>`;}

function showView(name, el){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  if(el) el.classList.add('active');
  if(name==='dashboard') renderDash();
  if(name==='complaints') renderComplaints();
  if(name==='staff') renderStaff();
  if(name==='reports') renderReports();
  if(name==='locations') renderLocations();
}

function jumpToComplaints(status){
  activeFilter=status;
  const tabs=document.querySelectorAll('.stab');
  tabs.forEach(t=>t.classList.remove('active'));
  const idx={all:0,Pending:1,'In Progress':2,Resolved:3,Cancelled:4}[status]??0;
  if(tabs[idx]) tabs[idx].classList.add('active');
  showView('complaints', document.querySelectorAll('.nav-item')[1]);
}

function updateStats(){
  const total=complaints.length;
  const pending=complaints.filter(c=>c.status==='Pending').length;
  const ip=complaints.filter(c=>c.status==='In Progress').length;
  const resolved=complaints.filter(c=>c.status==='Resolved').length;
  const cancelled=complaints.filter(c=>c.status==='Cancelled').length;

  ['total','pending','inprogress','resolved'].forEach(k=>{
    const val={total,pending,inprogress:ip,resolved}[k];
    ['st-','rpt-'].forEach(prefix=>{
      const el=document.getElementById(prefix+(k==='inprogress'?(prefix==='rpt-'?'ip':k):k));
      if(el) el.textContent=val;
    });
  });

  document.getElementById('pendingCount').textContent=pending;
  document.getElementById('fc-all').textContent=total;
  document.getElementById('fc-pending').textContent=pending;
  document.getElementById('fc-inprogress').textContent=ip;
  document.getElementById('fc-resolved').textContent=resolved;
  document.getElementById('fc-cancelled').textContent=cancelled;
}

function renderDash(){
  const recent=[...complaints].slice(0,8);
  const body=document.getElementById('dashBody');
  if(!recent.length){body.innerHTML=`<tr><td colspan="5"><div class="empty-state"><p>No complaints found</p></div></td></tr>`;return;}
  body.innerHTML=recent.map((c,i)=>`
    <tr onclick="openDetail('${c.id}')">
      <td class="id-mono">${c.id}</td>
      <td>${c.subject}</td>
      <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text2);">${c.dept}</td>
      <td>${statusChip(c.status)}</td>
      <td style="text-align:right;font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text2);">${fmtDate(c.createdAt)}</td>
    </tr>`).join('');
}

function setStatusFilter(s,el){
  activeFilter=s;
  document.querySelectorAll('.stab').forEach(t=>t.classList.remove('active'));
  if(el) el.classList.add('active');
  renderComplaints();
}

function setViewMode(m){
  viewMode=m;
  document.getElementById('listView').style.display=m==='list'?'block':'none';
  document.getElementById('cardView').style.display=m==='card'?'block':'none';
  document.getElementById('vt-list').classList.toggle('active',m==='list');
  document.getElementById('vt-card').classList.toggle('active',m==='card');
  renderComplaints();
}

function getFiltered(){
  const q=(document.getElementById('searchInput')?.value||'').toLowerCase();
  const cat=document.getElementById('catFilter')?.value||'';
  const pri=document.getElementById('priFilter')?.value||'';
  return complaints.filter(c=>{
    if(activeFilter!=='all' && c.status!==activeFilter) return false;
    if(cat && c.category!==cat) return false;
    if(pri && c.priority!==pri) return false;
    if(q && !c.subject.toLowerCase().includes(q) && !c.id.toLowerCase().includes(q) && !c.location.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderComplaints(){
  const filtered=getFiltered();
  if(viewMode==='list'){
    const body=document.getElementById('complaintBody');
    if(!filtered.length){body.innerHTML=`<tr><td colspan="9"><div class="empty-state"><p>No complaints match your filters</p></div></td></tr>`;return;}
    body.innerHTML=filtered.map(c=>{
      const assignee=getStaff(c.assignedTo);
      return `<tr onclick="openDetail('${c.id}')">
        <td class="id-mono">${c.id}</td>
        <td style="font-weight:500;">${c.subject}</td>
        <td>${catChip(c.category)}</td>
        <td style="font-size:12px;color:var(--text2);">${c.location}</td>
        <td style="font-size:12px;color:var(--text2);">${assignee?assignee.name:'—'}</td>
        <td>${statusChip(c.status)}</td>
        <td>${priorityChip(c.priority)}</td>
        <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text2);">${fmtDate(c.createdAt)}</td>
        <td onclick="event.stopPropagation()">
          <div class="actions-cell">
            <button class="btn-icon" title="Delete" onclick="delComplaint('${c.id}')">&#x2715;</button>
          </div>
        </td>
      </tr>`;}).join('');
  } else {
    const grid=document.getElementById('cardGrid');
    if(!filtered.length){grid.innerHTML=`<div class="empty-state"><p>No complaints match your filters</p></div>`;return;}
    grid.innerHTML=filtered.map(c=>`
      <div class="complaint-card" onclick="openDetail('${c.id}')">
        <div class="cc-id">${c.id}</div>
        <div class="cc-subject">${c.subject}</div>
        <div class="cc-desc">${c.desc}</div>
        <div class="cc-meta">
          ${statusChip(c.status)} ${priorityChip(c.priority)} ${catChip(c.category)}
        </div>
        <div class="cc-footer">
          <span style="font-size:12px;color:var(--text2);">${c.dept}</span>
          <span class="cc-date">${fmtDate(c.createdAt)}</span>
        </div>
      </div>`).join('');
  }
}

function renderStaff(){
  const body=document.getElementById('staffBody');
  body.innerHTML=STAFF.map((s,i)=>{
    const count=complaints.filter(c=>c.assignedTo===s.id&&c.status!=='Resolved'&&c.status!=='Cancelled').length;
    return `<tr>
      <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text3);">${i+1}</td>
      <td style="font-weight:600;">${s.name}</td>
      <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text2);">${s.role}</td>
      <td>${catChip(s.dept)}</td>
      <td style="font-size:12px;color:var(--text2);">${s.contact}</td>
      <td style="font-family:'IBM Plex Mono',monospace;font-size:13px;color:${count>0?'var(--pending)':'var(--text3)'};">${count}</td>
    </tr>`;}).join('');
}

function renderReports(){
  const cats=['Electrical','Plumbing','Furniture','HVAC','IT','Civil','Other'];
  const catHtml=cats.map(cat=>{
    const count=complaints.filter(c=>c.category===cat).length;
    const pct=complaints.length?Math.round(count/complaints.length*100):0;
    if(!count) return '';
    return `<div class="bar-row">
      <div class="bar-label"><span class="bar-name">${cat}</span><span class="bar-count">${count}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).filter(Boolean).join('');
  document.getElementById('catReport').innerHTML=catHtml||'<p style="color:var(--text3);font-family:IBM Plex Mono,monospace;font-size:11px;">No data.</p>';

  const deptHtml=DEPARTMENTS.map(d=>{
    const count=complaints.filter(c=>c.dept===d.id).length;
    const pct=complaints.length?Math.round(count/complaints.length*100):0;
    if(!count) return '';
    return `<div class="bar-row">
      <div class="bar-label"><span class="bar-name">${d.name}</span><span class="bar-count">${count}</span></div>
      <div class="bar-track"><div class="bar-fill alt" style="width:${pct}%"></div></div>
    </div>`;
  }).filter(Boolean).join('');
  document.getElementById('deptReport').innerHTML=deptHtml||'<p style="color:var(--text3);font-family:IBM Plex Mono,monospace;font-size:11px;">No data.</p>';
}

function renderLocations(){
  document.getElementById('deptBody').innerHTML=DEPARTMENTS.map((d,i)=>`<tr>
    <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text3);">${i+1}</td>
    <td style="font-weight:500;">${d.name}</td>
    <td class="id-mono">${d.code}</td>
  </tr>`).join('');
  document.getElementById('locBody').innerHTML=LOCATIONS.map((l,i)=>`<tr>
    <td style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--text3);">${i+1}</td>
    <td style="font-weight:500;">${l.name}</td>
    <td style="font-size:12px;color:var(--text2);">${l.type}</td>
    <td style="font-size:12px;color:var(--text2);">${l.block}</td>
  </tr>`).join('');
}

function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
document.querySelectorAll('.overlay').forEach(o=>{o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('open');});});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.overlay.open').forEach(o=>o.classList.remove('open'));});

function openNewModal(){
  ['f-subject','f-desc'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('f-category').value='';
  document.getElementById('f-priority').value='Medium';
  document.getElementById('f-dept').value='';
  document.getElementById('f-raisedby').value='';
  document.getElementById('f-assignee').value='';
  populateLocations();
  openModal('modalNew');
}

function populateLocations(){
  const dept=document.getElementById('f-dept').value;
  const locSel=document.getElementById('f-location');
  locSel.innerHTML='<option value="">Select location</option>'+LOCATIONS.map(l=>`<option value="${l.name}">${l.name} (${l.block})</option>`).join('');
}

function submitComplaint(){
  const subject=document.getElementById('f-subject').value.trim();
  const category=document.getElementById('f-category').value;
  const priority=document.getElementById('f-priority').value;
  const dept=document.getElementById('f-dept').value;
  const location=document.getElementById('f-location').value;
  const desc=document.getElementById('f-desc').value.trim();
  const raisedBy=document.getElementById('f-raisedby').value;
  const assignedTo=document.getElementById('f-assignee').value;

  if(!subject||!category||!priority||!dept||!location||!desc||!raisedBy){
    toast('Please fill all required fields.','error');return;
  }
  const raisedName=getStaff(raisedBy)?.name||raisedBy;
  const id=genId();
  const log=[{action:'Complaint raised',by:raisedName,at:now(),type:'green'}];
  if(assignedTo){
    const aName=getStaff(assignedTo)?.name||assignedTo;
    log.push({action:`Assigned to ${aName}`,by:'Admin',at:now(),type:'blue'});
  }
  complaints.unshift({id,subject,category,priority,dept,location,raisedBy,assignedTo,status:'Pending',desc,remarks:'',createdAt:now(),log});
  closeModal('modalNew');
  updateStats();
  renderDash();
  renderComplaints();
  toast(`Complaint ${id} raised successfully.`,'success');
}

function openDetail(id){
  const c=complaints.find(x=>x.id===id);
  if(!c) return;
  openId=id;
  tempStatus=c.status;

  document.getElementById('dm-id').textContent=c.id;
  document.getElementById('dm-subject').textContent=c.subject;
  document.getElementById('dm-cat').innerHTML=catChip(c.category);
  document.getElementById('dm-pri').innerHTML=priorityChip(c.priority);
  document.getElementById('dm-dept').textContent=getDept(c.dept)?.name||c.dept;
  document.getElementById('dm-loc').textContent=c.location;
  document.getElementById('dm-raised').textContent=getStaff(c.raisedBy)?.name||c.raisedBy||'—';
  document.getElementById('dm-date').textContent=fmtDate(c.createdAt);
  document.getElementById('dm-desc').textContent=c.desc;
  document.getElementById('dm-remarks').value=c.remarks||'';

  const dmA=document.getElementById('dm-assignee');
  dmA.innerHTML='<option value="">Unassigned</option>'+STAFF.map(s=>`<option value="${s.id}"${c.assignedTo===s.id?' selected':''}>${s.name} (${s.role})</option>`).join('');

  const statuses=['Pending','In Progress','Resolved','Cancelled'];
  const selClass={Pending:'sel-pending','In Progress':'sel-inprogress',Resolved:'sel-resolved',Cancelled:'sel-cancelled'};
  document.getElementById('dm-statbtns').innerHTML=statuses.map(s=>`<button class="sbtn${c.status===s?' '+selClass[s]:''}" onclick="pickStatus('${s}',this)">${s}</button>`).join('');

  document.getElementById('dm-timeline').innerHTML=c.log.map(l=>`
    <div class="tl-item">
      <div class="tl-dot ${l.type}">&#x25CF;</div>
      <div>
        <div class="tl-title">${l.action}</div>
        <div class="tl-time">${l.by} &middot; ${fmtDate(l.at)}</div>
      </div>
    </div>`).join('');

  openModal('modalDetail');
}

function pickStatus(s,btn){
  tempStatus=s;
  const selClass={Pending:'sel-pending','In Progress':'sel-inprogress',Resolved:'sel-resolved',Cancelled:'sel-cancelled'};
  document.querySelectorAll('#dm-statbtns .sbtn').forEach(b=>{
    b.className='sbtn';
  });
  btn.className='sbtn '+selClass[s];
}

function saveDetail(){
  const c=complaints.find(x=>x.id===openId);
  if(!c) return;
  const newAssignee=document.getElementById('dm-assignee').value;
  const newRemarks=document.getElementById('dm-remarks').value;

  if(tempStatus!==c.status){
    c.log.push({action:`Status changed to ${tempStatus}`,by:'Admin (Principal)',at:now(),type:tempStatus==='Resolved'?'green':tempStatus==='In Progress'?'blue':'amber'});
    c.status=tempStatus;
  }
  if(newAssignee!==c.assignedTo){
    const oldName=c.assignedTo?getStaff(c.assignedTo)?.name:'Unassigned';
    const newName=newAssignee?getStaff(newAssignee)?.name:'Unassigned';
    c.log.push({action:`Reassigned: ${oldName} → ${newName}`,by:'Admin',at:now(),type:'blue'});
    c.assignedTo=newAssignee;
  }
  if(newRemarks&&newRemarks!==c.remarks){
    c.log.push({action:`Note: "${newRemarks.substring(0,60)}${newRemarks.length>60?'…':''}"`,by:'Admin',at:now(),type:'blue'});
    c.remarks=newRemarks;
  }
  closeModal('modalDetail');
  updateStats();
  renderDash();
  renderComplaints();
  toast(`Complaint ${c.id} updated.`,'success');
}

function delComplaint(id){
  if(!confirm('Delete this complaint? This cannot be undone.')) return;
  complaints=complaints.filter(c=>c.id!==id);
  updateStats();
  renderDash();
  renderComplaints();
  toast('Complaint deleted.','info');
}

function toast(msg,type='success'){
  const el=document.createElement('div');
  el.className=`toast ${type}`;
  const icon={success:'&#x2713;',error:'&#x2715;',info:'&#x2139;'}[type]||'';
  el.innerHTML=`<span>${icon}</span> ${msg}`;
  document.getElementById('toastWrap').appendChild(el);
  setTimeout(()=>el.remove(),3200);
}

function populateFormDropdowns(){
  const deptSel=document.getElementById('f-dept');
  deptSel.innerHTML='<option value="">Select department</option>'+DEPARTMENTS.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');

  const raisedSel=document.getElementById('f-raisedby');
  raisedSel.innerHTML='<option value="">Select staff</option>'+STAFF.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');

  const assigneeSel=document.getElementById('f-assignee');
  assigneeSel.innerHTML='<option value="">Unassigned</option>'+STAFF.map(s=>`<option value="${s.id}">${s.name} (${s.role})</option>`).join('');

  populateLocations();
}

function init(){
  populateFormDropdowns();
  updateStats();
  renderDash();
  renderLocations();
}

init();
