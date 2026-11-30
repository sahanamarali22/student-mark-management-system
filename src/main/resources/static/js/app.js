const API = '/api/v1/marks';
let allMarks = [];
let reportMarks = null;
const modal = new bootstrap.Modal(document.getElementById('markModal'));
const $ = id => document.getElementById(id);

function gradeFor(m) {
  if (m >= 75) return ['Distinction','grade-distinction'];
  if (m >= 60) return ['First Class','grade-first'];
  if (m >= 50) return ['Second Class','grade-second'];
  if (m >= 35) return ['Pass','grade-pass'];
  return ['Needs Improvement','grade-low'];
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function showAlert(message, type='success') {
  $('alertArea').innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
  window.scrollTo({top:0,behavior:'smooth'});
}
async function request(url, options={}) {
  const response = await fetch(url, {headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
  if (response.status === 204) return null;
  const data = await response.json().catch(()=>null);
  if (!response.ok) {
    const message = data?.messages ? Object.values(data.messages).join(', ') : (data?.message || data?.error || 'Request failed');
    throw new Error(message);
  }
  return data;
}
async function loadMarks() {
  try { allMarks = await request(API); reportMarks = null; render(); }
  catch (e) { showAlert(e.message,'danger'); $('marksTable').innerHTML='<tr><td colspan="7" class="text-center text-danger">Could not load records. Check that the Spring Boot application is running.</td></tr>'; }
}
function renderStats(rows) {
  const total=rows.length, avg=total?rows.reduce((s,r)=>s+r.marks,0)/total:0;
  $('totalCount').textContent=total; $('averageMarks').textContent=avg.toFixed(1)+'%';
  $('distinctionCount').textContent=rows.filter(r=>r.marks>=75).length;
  $('passRate').textContent=(total?rows.filter(r=>r.marks>=35).length/total*100:0).toFixed(0)+'%';
}
function renderRows(rows, target='marksTable') {
  if (!rows.length) { $(target).innerHTML='<tr><td colspan="7" class="text-center text-secondary py-4">No matching records found.</td></tr>'; return; }
  $(target).innerHTML=rows.map(r=>{
    const [grade,cls]=gradeFor(r.marks);
    return `<tr><td class="text-secondary">#${r.studentId}</td><td class="fw-semibold">${escapeHtml(r.studentName)}</td><td>${escapeHtml(r.subject)}</td><td class="fw-bold">${r.marks}/100</td><td><span class="grade ${cls}">${grade}</span></td><td>${escapeHtml(r.examDate)}</td><td><button class="btn btn-sm btn-outline-primary me-1" onclick="editMark(${r.studentId})">Edit</button><button class="btn btn-sm btn-outline-danger" onclick="deleteMark(${r.studentId})">Delete</button></td></tr>`;
  }).join('');
}
function render() {
  renderStats(allMarks);
  const search=$('searchInput').value.toLowerCase(), grade=$('gradeFilter').value;
  const rows=allMarks.filter(r=>(r.studentName.toLowerCase().includes(search)||r.subject.toLowerCase().includes(search))&&(!grade||gradeFor(r.marks)[0]===grade));
  renderRows(rows); $('recordCount').textContent=`Showing ${rows.length} of ${allMarks.length} records`;
}
function openNew() {
  $('markForm').reset(); $('studentId').value=''; $('modalTitle').textContent='Add student mark'; $('saveBtn').textContent='Save record'; modal.show();
}
async function editMark(id) {
  try {
    const r=await request(`${API}/${id}`);
    $('studentId').value=r.studentId; $('studentName').value=r.studentName; $('subject').value=r.subject; $('marks').value=r.marks; $('examDate').value=r.examDate;
    $('modalTitle').textContent='Update student mark'; $('saveBtn').textContent='Update record'; modal.show();
  } catch(e) { showAlert(e.message,'danger'); }
}
async function deleteMark(id) {
  if (!confirm(`Delete student mark record #${id}? This cannot be undone.`)) return;
  try { await request(`${API}/${id}`,{method:'DELETE'}); showAlert('Student mark deleted successfully.'); await loadMarks(); }
  catch(e) { showAlert(e.message,'danger'); }
}
window.editMark=editMark; window.deleteMark=deleteMark;
$('addNewBtn').addEventListener('click',openNew);
$('markForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const id=$('studentId').value;
  const payload={studentName:$('studentName').value.trim(),subject:$('subject').value.trim(),marks:Number($('marks').value),examDate:$('examDate').value};
  if(!payload.studentName||!payload.subject||!payload.examDate||!Number.isInteger(payload.marks)||payload.marks<0||payload.marks>100){showAlert('Enter all fields correctly. Marks must be an integer from 0 to 100.','warning');return;}
  try {
    await request(id?`${API}/${id}`:API,{method:id?'PUT':'POST',body:JSON.stringify(payload)});
    modal.hide(); showAlert(id?'Record updated successfully.':'New student mark added successfully.'); await loadMarks();
  } catch(err) { showAlert(err.message,'danger'); }
});
$('searchInput').addEventListener('input',render); $('gradeFilter').addEventListener('change',render);
$('resetFilters').addEventListener('click',()=>{$('searchInput').value='';$('gradeFilter').value='';render();});
function showReport(title,rows) { $('reportHeading').textContent=title; $('reportTable').innerHTML=rows.length?rows.map(r=>`<tr><td class="fw-semibold">${escapeHtml(r.studentName)}</td><td>${escapeHtml(r.subject)}</td><td>${r.marks}/100</td><td>${gradeFor(r.marks)[0]}</td><td>${escapeHtml(r.examDate)}</td></tr>`).join(''):'<tr><td class="text-secondary">No matching records found.</td></tr>'; }
$('thresholdBtn').addEventListener('click',async()=>{try{const n=Number($('thresholdInput').value);const rows=await request(`${API}/reports/threshold?minMarks=${encodeURIComponent(n)}`);showReport(`Students scoring at least ${n} marks`,rows);}catch(e){showAlert(e.message,'danger');}});
$('subjectBtn').addEventListener('click',async()=>{try{const s=$('subjectInput').value.trim();if(!s)throw new Error('Enter a subject name.');const rows=await request(`${API}/reports/subject?subject=${encodeURIComponent(s)}`);showReport(`Subject report: ${s}`,rows);}catch(e){showAlert(e.message,'danger');}});
$('topBtn').addEventListener('click',async()=>{try{const n=Number($('topInput').value);const rows=await request(`${API}/reports/top?limit=${encodeURIComponent(n)}`);showReport(`Top ${n} scorers`,rows);}catch(e){showAlert(e.message,'danger');}});
$('showAllBtn').addEventListener('click',()=>{ $('reportHeading').textContent='';$('reportTable').innerHTML='<tr><td class="text-secondary">Choose a report above to view results.</td></tr>'; });
$('exportBtn').addEventListener('click',()=>{
  if(!allMarks.length){showAlert('There are no records to export.','warning');return;}
  const rows=[['StudentID','StudentName','Subject','Marks','Grade','ExamDate'],...allMarks.map(r=>[r.studentId,r.studentName,r.subject,r.marks,gradeFor(r.marks)[0],r.examDate])];
  const csv=rows.map(row=>row.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='student-marks-report.csv';a.click();URL.revokeObjectURL(url);
});
loadMarks();
