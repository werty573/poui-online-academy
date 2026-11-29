/* Poui Online Academy: clickable demo. All data is sample data kept in localStorage. */
(function(){
'use strict';
const KEY='poui.v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,fill)=>`<i class="${fill?'ph-fill':'ph-light'} ph ph-${n}" aria-hidden="true"></i>`;
const isle=n=>`<span class="isle">${ic(n||'arrow-up-right')}</span>`;
const COVER={'c-math':'img/c-math.jpg','c-amath':'img/c-amath.jpg','c-bio':'img/c-bio.jpg','c-eng':'img/c-eng.jpg'};
const cover=c=>COVER[c.id]||'img/group.jpg';
const uid=p=>p+Math.random().toString(36).slice(2,8);
const initials=n=>n.split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fmtDate=s=>{const d=fromIso(s);return DAYS[d.getDay()].slice(0,3)+' '+d.getDate()+' '+MON[d.getMonth()];};
const fmtTime=t=>{let [h,m]=t.split(':').map(Number);const ap=h>=12?'pm':'am';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap;};
const clock=d=>fmtTime(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'));
function schoolDay(){const t=new Date();t.setHours(0,0,0,0);const w=t.getDay();return w===6?addDays(t,2):w===0?addDays(t,1):t;}
function weekMonday(d){const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pct=(a,b)=>b?Math.round(a/b*100):0;
const dueLabel=s=>{const days=Math.round((fromIso(s)-new Date(new Date().setHours(0,0,0,0)))/864e5);if(days<0)return{t:'Overdue',c:'bad'};if(days===0)return{t:'Due today',c:'warn'};if(days===1)return{t:'Due tomorrow',c:'warn'};return{t:'Due '+fmtDate(s),c:''};};

/* ---------- Seed ---------- */
function seed(){
  const r=rng(868);
  const today=new Date();today.setHours(0,0,0,0);
  const sd=schoolDay();const mon=weekMonday(sd);const lastMon=addDays(mon,-7);
  const teachers=[
    {id:'t1',name:'Kevon Baptiste',subjects:'Mathematics, Additional Mathematics',email:'k.baptiste@poui.edu.tt',phone:'868-341-7720'},
    {id:'t2',name:'Renee Mohammed',subjects:'Biology',email:'r.mohammed@poui.edu.tt',phone:'868-482-1906'},
    {id:'t3',name:'Darnell Joseph',subjects:'English Literature',email:'d.joseph@poui.edu.tt',phone:'868-297-5514'},
    {id:'t4',name:'Allison Gopaul',subjects:'Spanish',email:'a.gopaul@poui.edu.tt',phone:'868-760-3381'}
  ];
  const names=['Aaliyah Ramdial','Jaden Charles','Ravi Maharaj','Shania Williams','Tyrese Phillip','Amara Ali','Nikhil Persad','Gabrielle La Fortune','Josiah Thomas','Kristen Samaroo','Marcus De Freitas','Priya Rampersad','Isaiah Lewis','Keziah Noel'];
  const towns=['Arima','Chaguanas','San Fernando','Couva','Tunapuna','Point Fortin','Sangre Grande','Diego Martin','Curepe','Penal','Arouca','Princes Town','Siparia','Scarborough'];
  const students=names.map((n,i)=>({id:'s'+(i+1),name:n,form:'Form 4B',town:towns[i],guardian:'868-'+(300+Math.floor(r()*600))+'-'+String(1000+Math.floor(r()*8999)),status:i===9?'On hold':'Active'}));
  const courses=[
    {id:'c-math',title:'Mathematics',form:'Form 4B',teacher:'t1',icon:'function',desc:'CSEC Mathematics: algebra, graphs, geometry and statistics.',modules:[
      {id:'m1',title:'Algebra basics',lessons:[
        {id:'l1',title:'What algebra is',yt:'NybHckSEQBI',mins:11,pdf:'notes/maths-algebra-notes.pdf',summary:'Variables, expressions and why we use letters for unknown numbers. Watch the video, then try the three practice questions in the notes.'},
        {id:'l2',title:'Solving simple equations',yt:'9DxrF6Ttws4',mins:9,pdf:'notes/maths-algebra-notes.pdf',summary:'Doing the same thing to both sides. Work through each example with your own paper before the answer is shown.'}]},
      {id:'m2',title:'Rates of change',lessons:[
        {id:'l3',title:'The idea behind calculus',yt:'WUvTyaaNkzM',mins:17,pdf:'notes/maths-algebra-notes.pdf',summary:'An optional enrichment lesson: how small changes add up. Useful preparation for Additional Mathematics.'}]}]},
    {id:'c-amath',title:'Additional Mathematics',form:'Form 4B',teacher:'t1',icon:'vector-two',desc:'Vectors, matrices and an introduction to calculus.',modules:[
      {id:'m1',title:'Vectors',lessons:[
        {id:'l4',title:'Vectors in two dimensions',yt:'fNk_zzaMoSs',mins:10,pdf:'notes/add-maths-vectors-notes.pdf',summary:'Magnitude, direction and column notation. Pause at each diagram and sketch it yourself.'},
        {id:'l5',title:'Linear transformations',yt:'kYB8IZa5AuE',mins:11,pdf:'notes/add-maths-vectors-notes.pdf',summary:'How a matrix moves every vector on the plane. We will use this in the matrices unit next term.'}]}]},
    {id:'c-bio',title:'Biology',form:'Form 4B',teacher:'t2',icon:'leaf',desc:'Cells, nutrition, transport and ecology for CSEC Biology.',modules:[
      {id:'m1',title:'Cells',lessons:[
        {id:'l6',title:'A tour of the cell',yt:'8IlzKri08kk',mins:9,pdf:'notes/biology-cells-notes.pdf',summary:'Animal and plant cells side by side. Use the notes to label the diagram as you watch.'},
        {id:'l7',title:'Cell structure up close',yt:'URUJD5NEXC8',mins:6,pdf:'notes/biology-cells-notes.pdf',summary:'Organelles and what each one does. Short, so watch it twice.'}]},
      {id:'m2',title:'Biochemistry',lessons:[
        {id:'l8',title:'Why carbon matters',yt:'QnQe0xW_JY4',mins:12,pdf:'notes/biology-cells-notes.pdf',summary:'The element at the centre of every living thing.'}]}]},
    {id:'c-eng',title:'English Literature',form:'Form 4B',teacher:'t3',icon:'book-open-text',desc:'Poetry, prose and drama from the CSEC anthology.',modules:[
      {id:'m1',title:'Reading closely',lessons:[
        {id:'l9',title:'How and why we read',yt:'MSYw502dJNY',mins:11,pdf:'notes/english-reading-notes.pdf',summary:'Three questions to ask any text. Bring your answers to Thursday\'s class.'}]}]}
  ];
  const zoom=t=>'https://zoom.us/j/'+({t1:'84213379051',t2:'86120554873',t3:'89302217645',t4:'87550931128'}[t]);
  const classes=[
    {id:'k1',course:'c-math',day:1,start:'08:30',end:'09:30'},{id:'k2',course:'c-bio',day:1,start:'10:00',end:'11:00'},
    {id:'k3',course:'c-eng',day:2,start:'08:30',end:'09:30'},{id:'k4',course:'c-amath',day:2,start:'11:00',end:'12:00'},
    {id:'k5',course:'c-math',day:3,start:'09:00',end:'10:00'},{id:'k6',course:'c-bio',day:4,start:'08:30',end:'09:30'},
    {id:'k7',course:'c-eng',day:4,start:'13:00',end:'14:00'},{id:'k8',course:'c-amath',day:5,start:'09:00',end:'10:00'},
    {id:'k9',course:'c-math',day:5,start:'13:00',end:'14:00'}
  ].map(k=>{const c=courses.find(x=>x.id===k.course);return Object.assign(k,{form:'Form 4B',teacher:c.teacher,zoom:zoom(c.teacher)});});
  const recordings={};
  recordings['k5|'+iso(addDays(lastMon,2))]='https://zoom.us/rec/share/demo-maths-wed';
  const D=n=>iso(addDays(today,n));
  const assignments=[
    {id:'a1',course:'c-math',title:'Equations worksheet',brief:'Solve the 12 equations on the worksheet. Show every step. Upload a clear photo or PDF of your working.',due:D(3),max:20},
    {id:'a2',course:'c-bio',title:'Label a plant cell',brief:'Draw and label a plant cell with at least 7 parts. Add one sentence on what each part does.',due:D(5),max:20},
    {id:'a3',course:'c-eng',title:'Short response: why we read',brief:'Answer the three questions from the notes for one poem in the anthology. 300 words maximum.',due:D(-4),max:20},
    {id:'a4',course:'c-amath',title:'Vector problems set A',brief:'Questions 1 to 8 from the vectors sheet. Calculators allowed.',due:D(6),max:20}
  ];
  const quizzes=[
    {id:'q1',course:'c-math',title:'Algebra check',due:D(2),mins:10,qs:[
      {t:'mcq',p:'Solve 3x + 5 = 20.',o:['x = 3','x = 5','x = 8','x = 15'],a:1},
      {t:'mcq',p:'Which of these is an expression, not an equation?',o:['2x = 10','4y + 3','x - 1 = 0','7 = a + 2'],a:1},
      {t:'tf',p:'If 2(x + 1) = 10, then x = 4.',o:['True','False'],a:0},
      {t:'mcq',p:'Simplify 5a + 2b - 3a + b.',o:['2a + 3b','8a + 3b','2a + b','2a - 3b'],a:0},
      {t:'mcq',p:'A taxi charges $10 plus $4 per km. Which expression gives the fare for k km?',o:['14k','10k + 4','10 + 4k','4 + k'],a:2}]},
    {id:'q2',course:'c-bio',title:'Cell basics',due:D(4),mins:8,qs:[
      {t:'mcq',p:'Which part controls the activities of the cell?',o:['Cell wall','Nucleus','Vacuole','Cytoplasm'],a:1},
      {t:'tf',p:'Animal cells have chloroplasts.',o:['True','False'],a:1},
      {t:'mcq',p:'Where does aerobic respiration mainly happen?',o:['Ribosomes','Chloroplasts','Mitochondria','Cell membrane'],a:2},
      {t:'mcq',p:'Which structure is found in plant cells only?',o:['Cell membrane','Cell wall','Nucleus','Cytoplasm'],a:1}]}
  ];
  const submissions=[];const quizResults=[];
  students.forEach((s,i)=>{
    if(s.id==='s1'){submissions.push({id:uid('sub'),asg:'a3',student:'s1',file:'why-we-read-aaliyah.docx',size:48211,at:D(-5)+'T19:42',status:'graded',score:16,feedback:'Strong reading of the final stanza. Quote more directly next time to support your second point.'});return;}
    submissions.push({id:uid('sub'),asg:'a3',student:s.id,file:'response-'+s.name.split(' ')[0].toLowerCase()+'.docx',size:30000+Math.floor(r()*40000),at:D(-5)+'T20:1'+(i%10),status:'graded',score:10+Math.floor(r()*10),feedback:'Good effort.'});
    if(i<8){const g=i<3;submissions.push({id:uid('sub'),asg:'a1',student:s.id,file:'equations-'+s.name.split(' ')[0].toLowerCase()+'.pdf',size:200000+Math.floor(r()*900000),at:D(-1)+'T1'+(i%10)+':2'+i,status:g?'graded':'submitted',score:g?12+Math.floor(r()*8):null,feedback:g?'Neat working. Check your signs in question 9.':''});}
    if(i>4&&i<10)submissions.push({id:uid('sub'),asg:'a4',student:s.id,file:'vectors-set-a-'+s.name.split(' ')[0].toLowerCase()+'.jpg',size:900000+Math.floor(r()*1500000),at:D(-1)+'T21:0'+(i%10),status:'submitted',score:null,feedback:''});
    if(i<6)submissions.push({id:uid('sub'),asg:'a2',student:s.id,file:'plant-cell-'+s.name.split(' ')[0].toLowerCase()+'.jpg',size:700000+Math.floor(r()*900000),at:D(-1)+'T08:1'+i,status:'submitted',score:null,feedback:''});
    quizResults.push({id:uid('qr'),quiz:'q1',student:s.id,score:2+Math.floor(r()*4),total:5,at:D(-1)});
    if(i%3!==0)quizResults.push({id:uid('qr'),quiz:'q2',student:s.id,score:1+Math.floor(r()*4),total:4,at:D(-1)});
  });
  // last week attendance
  const attendance=[];
  classes.forEach(k=>{const date=iso(addDays(lastMon,k.day-1));students.forEach(s=>{if(s.status!=='Active')return;const x=r();if(x<.86){const late=x>.78;const [h,m]=k.start.split(':').map(Number);const mm=m+(late?8+Math.floor(r()*9):-3+Math.floor(r()*6));const t=new Date(2000,0,1,h,mm);attendance.push({key:k.id+'|'+date,student:s.id,time:clock(t),late});}});});
  const announcements=[
    {id:'n1',by:'Sharon Ali-Persad',role:'Principal',course:'all',title:'Term 1 exam timetable is out',body:'The full timetable for end of term exams is in your Courses tab under each subject. Exams run online through this portal, with your camera on in Zoom.',at:D(-1)+'T16:05'},
    {id:'n2',by:'Kevon Baptiste',role:'Mathematics',course:'c-math',title:'Graph paper for Wednesday',body:'Please have graph paper and a sharp pencil ready for Wednesday\'s class. We start straight lines and gradients.',at:D(-2)+'T18:30'},
    {id:'n3',by:'Renee Mohammed',role:'Biology',course:'c-bio',title:'Lab video replaces Thursday practical',body:'The microscope practical moves to a recorded demo this week. Watch the lesson called "Cell structure up close" before class.',at:D(-3)+'T12:10'}
  ];
  return {v:1,seededAt:iso(today),me:{student:'s1',teacher:'t1'},completed:{l1:true,l6:true,l9:true},teachers,students,courses,classes,assignments,quizzes,submissions,quizResults,attendance,recordings,announcements};
}
let S;
function load(){try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){S=null;}if(!S||S.v!==1)S=seed();save();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
load();

/* ---------- Lookups ---------- */
const course=id=>S.courses.find(c=>c.id===id);
const teacher=id=>S.teachers.find(t=>t.id===id)||{name:'Unassigned'};
const student=id=>S.students.find(s=>s.id===id)||{name:'Removed student'};
const allLessons=c=>c.modules.flatMap(m=>m.lessons);
const findLesson=id=>{for(const c of S.courses)for(const m of c.modules)for(const l of m.lessons)if(l.id===id)return{c,m,l};return null;};
const courseProgress=c=>{const ls=allLessons(c);return pct(ls.filter(l=>S.completed[l.id]).length,ls.length);};
const sid=()=>S.me.student, tid=()=>S.me.teacher;
const myCourses=()=>S.courses;
const teacherCourses=()=>S.courses.filter(c=>c.teacher===tid());
const subFor=(asg,st)=>S.submissions.filter(x=>x.asg===asg&&x.student===st).sort((a,b)=>b.at.localeCompare(a.at))[0];
const quizRes=(q,st)=>S.quizResults.filter(x=>x.quiz===q&&x.student===st).sort((a,b)=>b.at.localeCompare(a.at))[0];
const sessionsOn=(date,filter)=>S.classes.filter(k=>k.day===date.getDay()&&(!filter||filter(k))).sort((a,b)=>a.start.localeCompare(b.start));
const attended=(key,st)=>S.attendance.find(a=>a.key===key&&a.student===st);

/* ---------- UI helpers ---------- */
let toastT;
function toast(msg,icon){const t=$('#toast');t.innerHTML=ic(icon||'check-circle')+'<span>'+esc(msg)+'</span>';t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800);}
function modal(title,body,foot){$('#modal-root').innerHTML=`<div class="modal-bg" data-act="close-modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-h"><h3>${esc(title)}</h3><button class="icon-btn" data-act="close-modal" aria-label="Close">${ic('x')}</button></div>${body}${foot||''}</div></div>`;const f=$('#modal-root input,#modal-root select,#modal-root textarea');if(f&&matchMedia('(min-width:901px)').matches)f.focus();}
function closeModal(){$('#modal-root').innerHTML='';}
function badgeFor(status){return{graded:'<span class="badge ok">'+ic('check')+'Graded</span>',submitted:'<span class="badge acc">'+ic('paper-plane-tilt')+'Submitted</span>',none:'<span class="badge">Not submitted</span>',late:'<span class="badge bad">Overdue</span>'}[status];}
const fsize=b=>b>1e6?(b/1e6).toFixed(1)+' MB':Math.round(b/1e3)+' KB';
const ago=s=>{const d=new Date(s.length>10?s:s+'T12:00');const days=Math.floor((new Date()-d)/864e5);if(days<1){const h=Math.max(1,Math.floor((new Date()-d)/36e5));return h<24&&h>0?h+'h ago':'Today';}if(days===1)return'Yesterday';return days+' days ago';};
const ring=(p,size)=>{size=size||104;const r=(size-12)/2,c=2*Math.PI*r;return`<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle class="t" cx="${size/2}" cy="${size/2}" r="${r}"/><circle class="f" cx="${size/2}" cy="${size/2}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}"/></svg><b>${p}%</b></div>`;};

/* ---------- Navigation config ---------- */
const NAV={
  s:{label:'Student',user:()=>student(sid()).name,sub:'Form 4B',items:[
    {k:'home',t:'Home',i:'house'},{k:'courses',t:'Courses',i:'books'},{k:'tasks',t:'Tasks',i:'check-square-offset',count:()=>studentTasks().filter(x=>!x.done).length},{k:'grades',t:'Grades',i:'chart-bar'},{k:'timetable',t:'Timetable',i:'calendar-dots'},{k:'news',t:'Announcements',i:'megaphone-simple'}],bottom:['home','courses','tasks','grades']},
  t:{label:'Teacher',user:()=>teacher(tid()).name,sub:'Mathematics',items:[
    {k:'home',t:'Today',i:'sun-horizon'},{k:'timetable',t:'Timetable',i:'calendar-dots'},{k:'marking',t:'Marking',i:'pen-nib',count:()=>toMark().length},{k:'attendance',t:'Attendance',i:'user-check'},{k:'gradebook',t:'Gradebook',i:'table'},{k:'quizzes',t:'Quizzes',i:'list-checks'},{k:'news',t:'Announcements',i:'megaphone-simple'}],bottom:['home','timetable','marking','attendance']},
  a:{label:'Admin',user:()=>'Sharon Ali-Persad',sub:'Principal',items:[
    {k:'home',t:'Overview',i:'squares-four'},{k:'students',t:'Students',i:'student'},{k:'teachers',t:'Teachers',i:'chalkboard-teacher'},{k:'classes',t:'Classes',i:'calendar-dots'},{k:'courses',t:'Courses',i:'books'}],bottom:['home','students','teachers','classes']}
};
const ROLE_KEY={s:'student',t:'teacher',a:'admin'};

function shell(role,page,crumbs,html){
  const cfg=NAV[role];const isDark=document.documentElement.dataset.theme==='dark';
  const navA=(it,cls)=>{const c=it.count&&it.count();return`<a href="#/${role}/${it.k}" class="${page===it.k?'on':''} ${cls||''}">${ic(it.i,page===it.k)}<span>${it.t}</span>${c?`<span class="count">${c}</span>`:''}</a>`;};
  const more=cfg.items.filter(i=>!cfg.bottom.includes(i.k));
  const moreOn=more.some(i=>i.k===page);
  const name=cfg.user();
  return `<div class="app">
  <aside class="side" aria-label="Main navigation">
    <a class="brand" href="#/">${markEl()}<span>Poui Online Academy<small>${cfg.label} portal</small></span></a>
    <nav class="nav">${cfg.items.map(it=>navA(it)).join('')}</nav>
    ${sideCard(role)}
    <div class="side-foot">
      <div class="nav">
        <a href="#" data-act="theme">${ic(isDark?'sun':'moon')}<span>${isDark?'Light mode':'Dark mode'}</span></a>
        <a href="#/login">${ic('arrows-left-right')}<span>Switch role</span></a>
        <a href="#" data-act="reset">${ic('arrow-counter-clockwise')}<span>Reset demo data</span></a>
      </div>
      <div class="me"><span class="avatar acc">${initials(name)}</span><div><b>${esc(name)}</b><span>${esc(cfg.sub)}</span></div></div>
    </div>
  </aside>
  <div class="main">
    <header class="topbar">
      <a class="m-brand" href="#/${role}/home">${markEl()}<span>Poui</span></a>
      <div class="crumbs">${crumbs}</div>
      <div style="margin-left:auto" class="row">
        <button class="icon-btn" data-act="theme" aria-label="Toggle dark mode">${ic(isDark?'sun':'moon')}</button>
        <a class="avatar acc" href="#/login" title="${esc(name)}: switch role">${initials(name)}</a>
      </div>
    </header>
    <main class="content" id="main">${html}</main>
  </div>
  <nav class="bnav" aria-label="Bottom navigation">
    ${cfg.bottom.map(k=>{const it=cfg.items.find(i=>i.k===k);return`<a href="#/${role}/${k}" class="${page===k?'on':''}">${ic(it.i,page===k)}<span>${it.t}</span></a>`;}).join('')}
    <button data-act="sheet" class="${moreOn?'on':''}">${ic('dots-three-outline',moreOn)}<span>More</span></button>
  </nav>
  <div class="sheet-wrap" id="sheet"><div class="sheet-bg" data-act="sheet-close"></div><div class="sheet"><div class="grip"></div>
    <div class="me" style="padding:6px 10px 10px"><span class="avatar acc">${initials(name)}</span><div><b>${esc(name)}</b><span>${esc(cfg.label)} · ${esc(cfg.sub)}</span></div></div>
    <nav class="nav">${more.map(it=>navA(it)).join('')}
      <a href="#" data-act="theme">${ic(isDark?'sun':'moon')}<span>${isDark?'Light mode':'Dark mode'}</span></a>
      <a href="#/login">${ic('arrows-left-right')}<span>Switch role</span></a>
      <a href="#" data-act="reset">${ic('arrow-counter-clockwise')}<span>Reset demo data</span></a>
    </nav></div></div>
  </div>`;
}
function sideCard(role){if(role==='a')return`<a class="side-card" href="#/a/classes" style="background-image:url(img/admin.jpg)"><b>${S.classes.length} classes a week</b><span>All on Zoom, Form 4B</span></a>`;const sd=schoolDay();const k=sessionsOn(sd,role==='t'?x=>x.teacher===tid():null)[0];if(!k)return'';const c=course(k.course);return`<a class="side-card" href="#/${role}/timetable" style="background-image:url(${cover(c)})"><span>Next class · ${DAYS[sd.getDay()].slice(0,3)} ${fmtTime(k.start)}</span><b>${esc(c.title)}</b></a>`;}
const markEl=()=>`<span class="mark" aria-hidden="true">P</span>`;
const crumb=(...parts)=>parts.map((p,i)=>i<parts.length-1?`<a href="${p[1]}">${esc(p[0])}</a>${ic('caret-right')}`:`<b>${esc(p[0])}</b>`).join('');

/* ---------- Landing + login ---------- */
function landing(){
  const sd=schoolDay();const k=sessionsOn(sd)[0];const c=k&&course(k.course);
  return `<div class="lp">
  <header class="lp-nav"><a class="brand" href="#/">${markEl()}<span>Poui Online Academy</span></a>
    <div class="row"><button class="icon-btn" data-act="theme" aria-label="Toggle dark mode">${ic(document.documentElement.dataset.theme==='dark'?'sun':'moon')}</button><a class="btn primary" href="#/login">Open the demo</a></div></header>
  <section class="lp-hero">
    <div>
      <span class="hero-tag">${ic('graduation-cap')}Online school platform for Trinidad and Tobago</span>
      <h1>Your whole school,<br>in one calm place.</h1>
      <p>Lessons, quizzes, homework, grades and Zoom classes for every student and teacher. Built for the phones your students already have.</p>
      <div class="row"><a class="btn primary lg" href="#/login">Open the demo ${isle()}</a><a class="btn lg" href="#features">See what is inside</a></div>
    </div>
    <div class="hero-art"><img src="img/hero.jpg" alt="Student watching an online lesson on a laptop" width="1400" height="934" fetchpriority="high">
      ${k?`<div class="card float-card"><div class="row" style="justify-content:space-between"><span class="badge acc">${ic('video-camera')}Next class</span><span class="mono faint" style="font-size:12.5px">${fmtTime(k.start)}</span></div>
      <div style="margin-top:10px;font-weight:600">${esc(c.title)}, ${esc(k.form)}</div><div class="li-sub">${esc(teacher(k.teacher).name)} · ${DAYS[sd.getDay()]}</div>
      <a class="btn primary sm block" style="margin-top:12px" href="#/login">${ic('video-camera')}Join on Zoom</a></div>`:''}
    </div>
  </section>
  <section class="lp-roles" id="features">
    <h2>Three portals, one login page.</h2>
    <div class="roles-split">
      <div class="role-pick" role="tablist">
        ${[['s','student','Students','Watch lessons, take quizzes, hand in homework and track progress.'],['t','chalkboard-teacher','Teachers','Run Zoom classes, mark work, keep the gradebook and take attendance.'],['a','buildings','Administration','Manage students, teachers, classes and courses with live numbers.']].map((x,i)=>`<button role="tab" data-act="lp-role" data-r="${x[0]}" class="${i===0?'on':''}">${ic(x[1])}<div><b>${x[2]}</b><span>${x[3]}</span></div></button>`).join('')}
      </div>
      <div class="feat-list" id="lp-feats">${lpFeats('s')}</div>
    </div>
  </section>
  <section class="lp-band"><img src="img/group.jpg" alt="Three students working together on laptops" loading="lazy" width="1200" height="800">
    <div class="txt"><h2>Made for how Trinidad and Tobago studies.</h2>
      <ul><li>${ic('device-mobile')}<span>Light enough for budget Android phones and patchy data.</span></li><li>${ic('video-camera')}<span>Classes stay on your school's own Zoom. One tap to join, attendance logs itself.</span></li><li>${ic('file-pdf')}<span>Notes download once and open offline.</span></li></ul>
      <div><a class="btn primary" href="#/login">Open the demo ${isle()}</a></div></div>
  </section>
  <footer class="lp-foot"><span>Poui Online Academy is a placeholder name for this demo.</span><span>Prototype by Portside Digital</span></footer>
  </div>`;
}
function lpFeats(r){
  const F={s:[['play-circle','Video lessons','Courses split into modules and lessons, each with notes to download.'],['list-checks','Quizzes that mark themselves','Scores appear the moment a student submits.'],['upload-simple','Homework uploads','Photo or PDF of the work, with status and teacher feedback.'],['chart-line-up','Progress and grades','See what is done, what is due and how each subject is going.']],
    t:[['video-camera','Zoom timetable','Every class has a join button and a place to post the recording.'],['pen-nib','Marking queue','Grade submissions and leave feedback in one screen.'],['table','Gradebook','Every quiz and assignment per class, with averages.'],['user-check','Attendance','Logged automatically when students tap Join.']],
    a:[['student','Students','Add, edit and pause student accounts.'],['chalkboard-teacher','Teachers','Assign teachers to subjects and classes.'],['calendar-dots','Classes','Build the weekly timetable and Zoom links.'],['chart-bar','School overview','Attendance, marking and course progress at a glance.']]};
  return F[r].map(f=>`<div class="feat">${ic(f[0])}<b>${f[1]}</b><p>${f[2]}</p></div>`).join('');
}
function login(){
  return `<div class="login"><div class="login-cap"><span class="pill-tag">Online school</span><h2>Learning that fits in your pocket.</h2><p>Lessons, homework and Zoom classes for Poui students, teachers and staff.</p></div><div class="card login-card">
    <a class="brand" href="#/" style="padding:0">${markEl()}<span>Poui Online Academy</span></a>
    <h1>Sign in</h1><p class="muted">Pick a role to explore. Each one is filled with sample data.</p>
    <div class="stack" style="gap:10px;margin-top:20px">
      ${[['s','student','Log in as Student','Aaliyah Ramdial, Form 4B'],['t','chalkboard-teacher','Log in as Teacher','Kevon Baptiste, Mathematics'],['a','buildings','Log in as Admin','Sharon Ali-Persad, Principal']].map(x=>`<a class="role-btn" href="#/${x[0]}/home"><span class="ic">${ic(x[1])}</span><div><b>${x[2]}</b><span>${x[3]}</span></div>${ic('caret-right')}</a>`).join('')}
    </div>
    <div class="divider">or with your school account</div>
    <div class="stack" style="gap:12px">
      <div class="field"><label for="em">Email</label><input class="input" id="em" type="email" placeholder="name@poui.edu.tt" autocomplete="off"></div>
      <div class="field"><label for="pw">Password</label><input class="input" id="pw" type="password" placeholder="Password" autocomplete="off"></div>
      <button class="btn block" data-act="fake-login">Sign in</button>
      <p class="faint" style="font-size:12.5px;text-align:center">In this demo, email sign in is switched off. Use a role button above.</p>
    </div>
  </div></div>`;
}

/* ---------- Student ---------- */
function studentTasks(){
  const me=sid();const out=[];
  S.assignments.forEach(a=>{const sub=subFor(a.id,me);out.push({kind:'asg',id:a.id,title:a.title,course:a.course,due:a.due,done:!!sub,status:sub?sub.status:(dueLabel(a.due).c==='bad'?'late':'none'),sub});});
  S.quizzes.forEach(q=>{const r=quizRes(q.id,me);out.push({kind:'quiz',id:q.id,title:q.title,course:q.course,due:q.due,done:!!r,res:r});});
  return out.sort((a,b)=>a.done-b.done||a.due.localeCompare(b.due));
}
function joinBtn(k,date,role){
  const key=k.id+'|'+iso(date);const a=role==='s'&&attended(key,sid());
  return `<a class="btn ${a?'':'primary'} sm" href="${esc(k.zoom)}" target="_blank" rel="noopener" data-act="join" data-key="${key}" data-role="${role}">${ic('video-camera')}${a?'Rejoin':'Join on Zoom'}</a>`;
}
function sessionRows(list,date,role){
  if(!list.length)return`<div class="empty">${ic('coffee')}<span>No classes on this day.</span></div>`;
  return list.map(k=>{const c=course(k.course);const key=k.id+'|'+iso(date);const a=role==='s'&&attended(key,sid());const rec=S.recordings[key];
    return `<div class="session"><div class="time">${fmtTime(k.start)}<span>${fmtTime(k.end)}</span></div>
    <div class="li-main"><div class="li-title">${esc(c.title)}</div><div class="li-sub">${role==='s'?esc(teacher(k.teacher).name):esc(k.form)}${a?` · <span style="color:var(--ok)">Joined ${esc(a.time)}</span>`:''}</div></div>
    <div class="session-actions">${rec?`<a class="btn sm" href="${esc(rec)}" target="_blank" rel="noopener">${ic('play')}Recording</a>`:''}${joinBtn(k,date,role)}</div></div>`;}).join('');
}
function sHome(){
  const me=student(sid());const sd=schoolDay();const isToday=iso(sd)===iso(new Date());
  const tasks=studentTasks().filter(t=>!t.done).slice(0,4);
  const all=S.courses.flatMap(allLessons);const overall=pct(all.filter(l=>S.completed[l.id]).length,all.length);
  const h=new Date().getHours();const greet=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
  const news=S.announcements.slice().sort((a,b)=>b.at.localeCompare(a.at)).slice(0,2);
  const nk=sessionsOn(sd)[0];
  return `<section class="banner rv" style="background-image:url(img/group.jpg);background-position:center 35%"><div class="banner-top"><div><h1>${greet}, ${esc(me.name.split(' ')[0])}</h1><p>${DAYS[new Date().getDay()]} ${new Date().getDate()} ${MON[new Date().getMonth()]}. ${tasks.length?`You have ${tasks.length} thing${tasks.length>1?'s':''} due soon.`:'You are all caught up.'}</p></div><a class="btn primary" href="#/s/courses">Continue learning ${isle()}</a></div>
  <div class="chips"><span class="chip"><span class="ci">${ic('chart-pie-slice')}</span><span><b>${overall}%</b>course progress</span></span><span class="chip"><span class="ci">${ic('check-square-offset')}</span><span><b>${tasks.length} due</b>this week</span></span>${nk?`<span class="chip"><span class="ci">${ic('video-camera')}</span><span><b>${fmtTime(nk.start)}</b>${esc(course(nk.course).title)}</span></span>`:''}</div></section>
  <div class="dash">
    <div class="stack">
      <section class="card"><div class="card-h"><h3>${isToday?"Today's classes":DAYS[sd.getDay()]+"'s classes"}</h3><a class="btn ghost sm" href="#/s/timetable">Full timetable</a></div>
        <div class="card-b" style="padding-top:4px">${sessionRows(sessionsOn(sd),sd,'s')}</div></section>
      <section class="card"><div class="card-h"><h3>Due soon</h3><a class="btn ghost sm" href="#/s/tasks">All tasks</a></div>
        <div class="card-b" style="padding-top:4px"><div class="list">${tasks.length?tasks.map(taskRow).join(''):`<div class="empty">${ic('confetti')}<span>Nothing due. Nice work.</span></div>`}</div></div></section>
    </div>
    <div class="stack">
      <section class="card"><div class="card-h"><h3>Your progress</h3></div>
        <div class="card-b" style="display:flex;gap:20px;align-items:center">${ring(overall)}
        <div class="course-prog">${S.courses.map(c=>{const p=courseProgress(c);return`<a href="#/s/course/${c.id}"><div class="top"><span>${esc(c.title)}</span><span class="mono muted">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></a>`;}).join('')}</div></div></section>
      <section class="card"><div class="card-h"><h3>Announcements</h3><a class="btn ghost sm" href="#/s/news">See all</a></div>
        <div>${news.map(annItem).join('')}</div></section>
    </div>
  </div>`;
}
function taskRow(t){
  const c=course(t.course);const d=dueLabel(t.due);
  const right=t.kind==='quiz'?(t.done?`<span class="badge ok">${t.res.score}/${t.res.total}</span>`:`<span class="badge ${d.c}">${d.t}</span>`):(t.done?badgeFor(t.status)+(t.status==='graded'?` <span class="badge ok">${t.sub.score}/20</span>`:''):`<span class="badge ${d.c}">${d.t}</span>`);
  return `<a class="li" href="#/s/${t.kind==='quiz'?'quiz':'assignment'}/${t.id}"><span class="subj">${ic(t.kind==='quiz'?'list-checks':'file-arrow-up')}</span><div class="li-main"><div class="li-title">${esc(t.title)}</div><div class="li-sub">${esc(c?c.title:'')} · ${t.kind==='quiz'?'Quiz':'Assignment'}</div></div><div class="row">${right}</div></a>`;
}
function annItem(n){return`<article class="ann"><div class="ann-h"><span class="avatar">${initials(n.by)}</span><div><b>${esc(n.by)}</b> · ${esc(n.role)}<div class="faint" style="font-size:12.5px">${ago(n.at)}${n.course!=='all'&&course(n.course)?' · '+esc(course(n.course).title):' · Whole school'}</div></div></div><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p></article>`;}
function sCourses(){
  return `<div class="page-h"><div><h1>Courses</h1><p>Form 4B · ${S.courses.length} subjects</p></div></div>
  <div class="course-grid">${S.courses.map(c=>{const p=courseProgress(c);const ls=allLessons(c);return`<a class="card course-card rv" href="#/s/course/${c.id}"><div class="cover" style="background-image:url(${cover(c)})"><span class="pct">${p}%</span><span class="subj">${ic(c.icon)}</span></div><div class="course-body">
    <div><h3 style="font-size:17px">${esc(c.title)}</h3><div class="li-sub">${esc(teacher(c.teacher).name)}</div></div>
    <p class="muted" style="font-size:14px">${esc(c.desc)}</p>
    <div class="bar"><i style="width:${p}%"></i></div>
    <div class="meta"><span>${ic('stack')}${c.modules.length} module${c.modules.length>1?'s':''}</span><span>${ic('play-circle')}${ls.length} lessons</span><span>${ic('check-circle')}${ls.filter(l=>S.completed[l.id]).length} done</span></div></div></a>`;}).join('')}</div>`;
}
function sCourse(id){
  const c=course(id);if(!c)return notFound();
  const p=courseProgress(c);const next=allLessons(c).find(l=>!S.completed[l.id]);
  return `<section class="banner course-head rv" style="background-image:url(${cover(c)})"><div class="banner-top"><div><span class="pill-tag">${esc(c.form)}</span><h1 style="margin-top:12px">${esc(c.title)}</h1><p>${esc(teacher(c.teacher).name)} · ${p}% complete</p></div>${next?`<a class="btn primary" href="#/s/lesson/${next.id}">${ic('play',true)}Continue: ${esc(next.title)}</a>`:'<span class="badge ok">'+ic('check')+'Course complete</span>'}</div></section>
  <div class="stack">${c.modules.map((m,mi)=>{const done=m.lessons.filter(l=>S.completed[l.id]).length;return`<section class="card module"><div class="module-h"><h3>Module ${mi+1}: ${esc(m.title)}</h3><span class="mono muted" style="font-size:13px">${done}/${m.lessons.length}</span></div>
    ${m.lessons.map(l=>`<a class="lesson-row" href="#/s/lesson/${l.id}"><span class="check ${S.completed[l.id]?'done':''}">${ic('check')}</span><div class="li-main"><div class="li-title">${esc(l.title)}</div><div class="li-sub">Video · ${l.mins} min · Notes PDF</div></div>${ic('caret-right')}</a>`).join('')}</section>`;}).join('')}
  ${(()=>{const qs=S.quizzes.filter(q=>q.course===id),as=S.assignments.filter(a=>a.course===id);if(!qs.length&&!as.length)return'';return`<section class="card"><div class="card-h"><h3>Quizzes and assignments</h3></div><div class="card-b" style="padding-top:4px"><div class="list">${studentTasks().filter(t=>t.course===id).map(taskRow).join('')}</div></div></section>`;})()}</div>`;
}
function sLesson(id){
  const f=findLesson(id);if(!f)return notFound();const {c,m,l}=f;const ls=allLessons(c);const i=ls.indexOf(l);const next=ls[i+1];const done=!!S.completed[l.id];
  return `<div class="lesson-layout"><div>
    <div class="video" id="vid"><button class="poster" data-act="play" data-yt="${l.yt}" style="background-image:url(https://i.ytimg.com/vi/${l.yt}/hqdefault.jpg)" aria-label="Play video: ${esc(l.title)}"><span>${ic('play',true)}</span></button></div>
    <div class="lesson-bar"><div><div class="li-sub">${esc(c.title)} · ${esc(m.title)}</div><h1 style="font-size:22px;margin-top:2px">${esc(l.title)}</h1></div>
      <div class="row"><button class="btn ${done?'':'primary'}" data-act="complete" data-id="${l.id}">${ic(done?'check-circle':'circle')}${done?'Completed':'Mark complete'}</button>${next?`<a class="btn" href="#/s/lesson/${next.id}">Next ${ic('arrow-right')}</a>`:''}</div></div>
    <div class="prose"><p>${esc(l.summary)}</p></div>
    <div style="margin-top:18px;max-width:440px"><a class="file" href="${l.pdf}" download>${ic('file-pdf')}<div class="li-main"><div class="li-title">Lesson notes</div><div class="li-sub">PDF · opens offline</div></div>${ic('download-simple')}</a></div>
  </div>
  <aside class="card"><div class="card-h"><h3>${esc(c.title)}</h3><span class="mono muted" style="font-size:13px">${courseProgress(c)}%</span></div>
    <div style="padding:8px 0 6px">${c.modules.map(mm=>`<div class="li-sub" style="padding:10px 18px 4px">${esc(mm.title)}</div>${mm.lessons.map(x=>`<a class="lesson-row" href="#/s/lesson/${x.id}" style="${x.id===l.id?'background:var(--accent-soft)':''}"><span class="check ${S.completed[x.id]?'done':''}">${ic('check')}</span><div class="li-main"><div class="li-title" style="font-size:14px">${esc(x.title)}</div></div><span class="mono faint" style="font-size:12px">${x.mins}m</span></a>`).join('')}`).join('')}</div></aside></div>`;
}
function sTasks(){
  const ts=studentTasks();
  return `<div class="page-h"><div><h1>Tasks</h1><p>Quizzes and assignments across your subjects.</p></div></div>
  <div class="stack"><section class="card"><div class="card-h"><h3>To do</h3><span class="mono muted">${ts.filter(t=>!t.done).length}</span></div><div class="card-b" style="padding-top:4px"><div class="list">${ts.filter(t=>!t.done).map(taskRow).join('')||`<div class="empty">${ic('confetti')}<span>All done.</span></div>`}</div></div></section>
  <section class="card"><div class="card-h"><h3>Done</h3><span class="mono muted">${ts.filter(t=>t.done).length}</span></div><div class="card-b" style="padding-top:4px"><div class="list">${ts.filter(t=>t.done).map(taskRow).join('')||`<div class="empty">${ic('tray')}<span>Finished work shows up here.</span></div>`}</div></div></section></div>`;
}
let quizDraft={};
function sQuiz(id){
  const q=S.quizzes.find(x=>x.id===id);if(!q)return notFound();const c=course(q.course);const res=quizRes(q.id,sid());const review=res&&res.answers;
  const head=`<div class="page-h"><div><div class="li-sub">${esc(c.title)} · Quiz</div><h1>${esc(q.title)}</h1><p>${q.qs.length} questions · about ${q.mins} minutes · marked automatically</p></div>${res?`<button class="btn" data-act="retake" data-id="${q.id}">${ic('arrow-counter-clockwise')}Retake (demo)</button>`:`<span class="badge ${dueLabel(q.due).c}">${dueLabel(q.due).t}</span>`}</div>`;
  if(res&&!review)return head+`<section class="card score"><div class="big">${res.score}/${res.total}</div><div><b>${pct(res.score,res.total)}%</b><p class="muted">Submitted ${ago(res.at)}.</p></div></section>`;
  return head+(review?`<section class="card score" style="margin-bottom:18px"><div class="big">${res.score}/${res.total}</div><div><b>${pct(res.score,res.total)}%${pct(res.score,res.total)>=80?' · Excellent':pct(res.score,res.total)>=50?' · Passed':' · Keep practising'}</b><p class="muted">Saved to your grades. Green shows the right answer.</p></div></section>`:'')+
  `<form class="card" data-form="quiz" data-id="${q.id}">${q.qs.map((qq,i)=>`<fieldset class="q" style="border:0;margin:0"><h4><span class="n">${String(i+1).padStart(2,'0')}</span>${esc(qq.p)}</h4><div class="opts">${qq.o.map((o,j)=>{let cls='';let mark='';if(review){const picked=review[i]===j;if(j===qq.a){cls='right';mark=ic('check-circle',true);}else if(picked){cls='wrong';mark=ic('x-circle',true);}}else if(quizDraft[id]&&quizDraft[id][i]===j)cls='sel';return`<label class="opt ${cls}"><input type="radio" name="q${i}" value="${j}" ${review?'disabled':''} ${(review?review[i]:(quizDraft[id]||{})[i])===j?'checked':''}><span>${esc(o)}</span>${mark}</label>`;}).join('')}</div></fieldset>`).join('')}
  ${review?'':`<div style="padding:16px 18px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span class="muted" style="font-size:13.5px" id="qcount">0 of ${q.qs.length} answered</span><button class="btn primary" type="submit">Submit answers</button></div>`}</form>`;
}
function sAssignment(id){
  const a=S.assignments.find(x=>x.id===id);if(!a)return notFound();const c=course(a.course);const sub=subFor(a.id,sid());const d=dueLabel(a.due);
  return `<div class="page-h"><div><div class="li-sub">${esc(c.title)} · Assignment</div><h1>${esc(a.title)}</h1><p>${esc(teacher(c.teacher).name)} · out of ${a.max}</p></div>${sub?badgeFor(sub.status):`<span class="badge ${d.c}">${d.t}</span>`}</div>
  <div class="dash"><div class="stack">
    <section class="card"><div class="card-h"><h3>Instructions</h3></div><div class="card-b"><p class="prose">${esc(a.brief)}</p></div></section>
    <section class="card"><div class="card-h"><h3>Your work</h3></div><div class="card-b">
      ${sub?`<div class="file">${ic(sub.file.endsWith('.pdf')?'file-pdf':sub.file.match(/jpe?g|png/)?'file-image':'file-text')}<div class="li-main"><div class="li-title">${esc(sub.file)}</div><div class="li-sub">${fsize(sub.size)} · handed in ${ago(sub.at)}</div></div></div>
        ${sub.status==='graded'?'':`<button class="btn sm" style="margin-top:12px" data-act="pick-file">${ic('arrows-clockwise')}Replace file</button>`}`:
      `<label class="drop" data-act="pick-file" tabindex="0">${ic('upload-simple')}<b style="color:var(--text)">Choose a file to hand in</b><span style="font-size:13px">Photo, PDF or Word document, up to 20 MB</span></label>`}
      <input type="file" id="filepick" data-id="${a.id}" accept="image/*,.pdf,.doc,.docx" hidden>
    </div></section></div>
    <section class="card"><div class="card-h"><h3>Mark and feedback</h3></div><div class="card-b">${sub&&sub.status==='graded'?`<div class="row" style="gap:16px"><div style="font-size:36px;font-weight:600;letter-spacing:-.03em" class="mono">${sub.score}<span class="faint" style="font-size:20px">/${a.max}</span></div><span class="badge ok">${pct(sub.score,a.max)}%</span></div><p style="margin-top:12px">${esc(sub.feedback)}</p><div class="ann-h" style="margin-top:12px"><span class="avatar">${initials(teacher(c.teacher).name)}</span>${esc(teacher(c.teacher).name)}</div>`:`<div class="empty" style="padding:16px 0">${ic('hourglass-medium')}<span>${sub?'Waiting for your teacher to mark this.':'Hand in your work to get a mark.'}</span></div>`}</div></section>
  </div>`;
}
function sGrades(){
  const me=sid();
  const rows=S.courses.map(c=>{const items=[];S.quizzes.filter(q=>q.course===c.id).forEach(q=>{const r=quizRes(q.id,me);items.push({t:q.title,k:'Quiz',s:r?r.score:null,m:q.qs.length,h:'#/s/quiz/'+q.id});});S.assignments.filter(a=>a.course===c.id).forEach(a=>{const sb=subFor(a.id,me);items.push({t:a.title,k:'Assignment',s:sb&&sb.status==='graded'?sb.score:null,m:a.max,h:'#/s/assignment/'+a.id,pend:sb&&sb.status==='submitted'});});const g=items.filter(i=>i.s!=null);const avg=g.length?Math.round(g.reduce((x,i)=>x+i.s/i.m*100,0)/g.length):null;return{c,items,avg};});
  const marked=rows.filter(r=>r.avg!=null);const overall=marked.length?Math.round(marked.reduce((a,r)=>a+r.avg,0)/marked.length):null;
  return `<div class="page-h"><div><h1>Grades</h1><p>Term 1 · updates as soon as work is marked</p></div>${overall!=null?`<div class="card" style="padding:10px 16px"><span class="muted" style="font-size:13px">Term average</span> <b class="mono" style="font-size:20px;margin-left:8px">${overall}%</b></div>`:''}</div>
  <div class="stack">${rows.map(r=>`<section class="card"><div class="card-h"><h3>${esc(r.c.title)}</h3><span class="mono ${r.avg!=null&&r.avg<50?'lo':'muted'}">${r.avg!=null?r.avg+'%':'No marks yet'}</span></div>
    <div class="card-b" style="padding-top:4px">${r.items.length?`<div class="list">${r.items.map(i=>`<a class="li" href="${i.h}"><div class="li-main"><div class="li-title">${esc(i.t)}</div><div class="li-sub">${i.k}</div></div>${i.s!=null?`<span class="mono">${i.s}/${i.m}</span><span class="badge ${pct(i.s,i.m)>=50?'ok':'bad'}">${pct(i.s,i.m)}%</span>`:i.pend?'<span class="badge acc">Being marked</span>':'<span class="badge">Not done</span>'}</a>`).join('')}</div>`:`<div class="empty" style="padding:12px">${ic('tray')}<span>No graded work yet.</span></div>`}</div></section>`).join('')}</div>`;
}
let ttDay=null;
function timetable(role){
  const sd=schoolDay();const mon=weekMonday(sd);const days=[1,2,3,4,5].map(d=>addDays(mon,d-1));
  const filt=role==='t'?k=>k.teacher===tid():null;if(ttDay==null)ttDay=sd.getDay();
  return `<div class="page-h"><div><h1>Timetable</h1><p>Week of ${fmtDate(iso(mon))}${role==='t'?' · tap Join to start the class on Zoom':' · tap Join and your attendance is recorded'}</p></div></div>
  <div class="tabs day-tabs" role="tablist">${days.map(d=>`<button class="tab ${d.getDay()===ttDay?'on':''}" data-act="ttday" data-d="${d.getDay()}">${DAYS[d.getDay()].slice(0,3)} ${d.getDate()}</button>`).join('')}</div>
  <div class="week">${days.map(d=>{const list=sessionsOn(d,filt);const today=iso(d)===iso(sd);return`<div class="day ${d.getDay()===ttDay?'show':''}"><h4 class="${today?'today':''}"><span>${DAYS[d.getDay()]}</span><span class="mono">${d.getDate()} ${MON[d.getMonth()]}</span></h4>
    ${list.length?list.map(k=>{const c=course(k.course);const key=k.id+'|'+iso(d);const rec=S.recordings[key];const a=role==='s'&&attended(key,sid());return`<div class="card slot"><span class="t">${fmtTime(k.start)} to ${fmtTime(k.end)}</span><b>${esc(c.title)}</b><span class="li-sub">${role==='s'?esc(teacher(k.teacher).name):esc(k.form)}${a?' · Joined '+esc(a.time):''}</span>${joinBtn(k,d,role)}
      ${role==='t'?`<form class="rec" data-form="rec" data-key="${key}"><input class="input" name="url" type="url" placeholder="Recording link" value="${esc(rec||'')}" aria-label="Zoom recording link"><button class="btn sm" type="submit" aria-label="Save recording link">${ic('floppy-disk')}</button></form>`:rec?`<a class="btn sm" href="${esc(rec)}" target="_blank" rel="noopener">${ic('play')}Watch recording</a>`:''}</div>`;}).join(''):`<div class="faint" style="font-size:13px;padding:8px 2px">No classes</div>`}</div>`;}).join('')}</div>`;
}
function news(role){
  const canPost=role==='t'||role==='a';
  const list=S.announcements.slice().sort((a,b)=>b.at.localeCompare(a.at));
  return `<div class="page-h"><div><h1>Announcements</h1><p>${role==='s'?'From your school and your teachers.':'Post to one class or the whole school.'}</p></div></div>
  <div class="${canPost?'dash':''}"><section class="card">${list.map(annItem).join('')||`<div class="empty">${ic('megaphone-simple')}<span>No announcements yet.</span></div>`}</section>
  ${canPost?`<form class="card" data-form="news"><div class="card-h"><h3>New announcement</h3></div><div class="card-b stack" style="gap:14px">
    <div class="field"><label for="n-to">Send to</label><select class="select" id="n-to" name="to"><option value="all">Whole school</option>${(role==='t'?teacherCourses():S.courses).map(c=>`<option value="${c.id}">${esc(c.title)}, ${esc(c.form)}</option>`).join('')}</select></div>
    <div class="field"><label for="n-t">Title</label><input class="input" id="n-t" name="title" required maxlength="80" placeholder="For example: No class on Friday"></div>
    <div class="field"><label for="n-b">Message</label><textarea class="textarea" id="n-b" name="body" required placeholder="What do students need to know?"></textarea><span class="help">Students see this on their home screen straight away.</span></div>
    <button class="btn primary" type="submit">${ic('paper-plane-tilt')}Post announcement</button></div></form>`:''}</div>`;
}

/* ---------- Teacher ---------- */
const toMark=()=>S.submissions.filter(s=>s.status==='submitted'&&teacherCourses().some(c=>c.id===(S.assignments.find(a=>a.id===s.asg)||{}).course));
function tHome(){
  const t=teacher(tid());const sd=schoolDay();const isToday=iso(sd)===iso(new Date());
  const mine=sessionsOn(sd,k=>k.teacher===tid());const marks=toMark();
  const lastWeek=S.attendance.filter(a=>S.classes.some(k=>k.teacher===tid()&&a.key.startsWith(k.id+'|')));
  const roster=S.students.filter(s=>s.status==='Active').length;
  const myLast=S.classes.filter(k=>k.teacher===tid()).length*roster;
  const att=pct(lastWeek.filter(a=>a.key<'z'&&fromIso(a.key.split('|')[1])<weekMonday(sd)).length,myLast);
  return `<section class="banner rv" style="background-image:url(img/teacher.jpg);background-position:center 30%"><div class="banner-top"><div><h1>Good to see you, ${esc(t.name.split(' ')[0])}</h1><p>${isToday?'Here is your day.':'Here is '+DAYS[sd.getDay()]+', your next school day.'}</p></div><div class="row"><a class="btn" href="#/t/timetable">${ic('calendar-dots')}Week</a><a class="btn primary" href="#/t/quiz-new">New quiz ${isle('plus')}</a></div></div>
  ${mine[0]?`<div class="chips"><span class="chip"><span class="ci">${ic('video-camera')}</span><span><b>${fmtTime(mine[0].start)}</b>first class, ${esc(course(mine[0].course).title)}</span></span><span class="chip"><span class="ci">${ic('pen-nib')}</span><span><b>${marks.length}</b>to mark</span></span></div>`:''}</section>
  <div class="stats" style="margin-bottom:18px">
    <div class="card stat"><div class="k">${ic('video-camera')}Classes ${isToday?'today':DAYS[sd.getDay()].slice(0,3)}</div><div class="v">${mine.length}</div></div>
    <a class="card stat hot" href="#/t/marking"><div class="k">${ic('pen-nib')}To mark</div><div class="v">${marks.length}</div><div class="d">submissions waiting</div></a>
    <div class="card stat"><div class="k">${ic('user-check')}Attendance</div><div class="v">${att}%</div><div class="d">last week, your classes</div></div>
    <div class="card stat"><div class="k">${ic('users-three')}Students</div><div class="v">${roster}</div><div class="d">Form 4B</div></div>
  </div>
  <div class="dash"><section class="card"><div class="card-h"><h3>${isToday?'Today':DAYS[sd.getDay()]}</h3><a class="btn ghost sm" href="#/t/timetable">Week view</a></div><div class="card-b" style="padding-top:4px">${sessionRows(mine,sd,'t')}</div></section>
  <section class="card"><div class="card-h"><h3>Marking queue</h3><a class="btn ghost sm" href="#/t/marking">Open</a></div><div class="card-b" style="padding-top:4px"><div class="list">${marks.slice(0,5).map(subRow).join('')||`<div class="empty">${ic('check-circle')}<span>All marked.</span></div>`}</div></div></section></div>`;
}
function subRow(s){const a=S.assignments.find(x=>x.id===s.asg);const st=student(s.student);return`<a class="li" href="#/t/submission/${s.id}"><span class="avatar ${s.student===sid()?'acc':''}">${initials(st.name)}</span><div class="li-main"><div class="li-title">${esc(st.name)}</div><div class="li-sub">${esc(a?a.title:'')} · ${ago(s.at)}</div></div>${s.status==='graded'?`<span class="badge ok">${s.score}/20</span>`:badgeFor('submitted')}</a>`;}
let markFilter='todo';
function tMarking(){
  const mineA=S.assignments.filter(a=>teacherCourses().some(c=>c.id===a.course));
  const subs=S.submissions.filter(s=>mineA.some(a=>a.id===s.asg)).filter(s=>markFilter==='todo'?s.status==='submitted':s.status==='graded').sort((a,b)=>(b.student===sid())-(a.student===sid())||b.at.localeCompare(a.at));
  return `<div class="page-h"><div><h1>Marking</h1><p>${mineA.map(a=>esc(a.title)).join(' and ')}</p></div><div class="tabs"><button class="tab ${markFilter==='todo'?'on':''}" data-act="markf" data-f="todo">To mark (${toMark().length})</button><button class="tab ${markFilter==='done'?'on':''}" data-act="markf" data-f="done">Marked</button></div></div>
  <section class="card"><div class="card-b" style="padding-top:4px;padding-bottom:4px"><div class="list">${subs.map(subRow).join('')||`<div class="empty">${ic('check-circle')}<span>${markFilter==='todo'?'Nothing left to mark.':'Nothing marked yet.'}</span></div>`}</div></div></section>`;
}
function tSubmission(id){
  const s=S.submissions.find(x=>x.id===id);if(!s)return notFound();const a=S.assignments.find(x=>x.id===s.asg);const st=student(s.student);
  return `<div class="page-h"><div class="row" style="gap:14px"><span class="avatar acc" style="width:44px;height:44px;font-size:15px">${initials(st.name)}</span><div><h1>${esc(st.name)}</h1><p>${esc(a.title)} · ${esc(course(a.course).title)}</p></div></div>${badgeFor(s.status)}</div>
  <div class="dash"><section class="card"><div class="card-h"><h3>Submitted work</h3></div><div class="card-b stack" style="gap:14px">
    <div class="file">${ic(s.file.endsWith('.pdf')?'file-pdf':s.file.match(/jpe?g|png/i)?'file-image':'file-text')}<div class="li-main"><div class="li-title">${esc(s.file)}</div><div class="li-sub">${fsize(s.size)} · ${ago(s.at)}</div></div><button class="btn sm" data-act="demo-open">Open</button></div>
    <div><div class="label" style="margin-bottom:6px">Task</div><p class="muted">${esc(a.brief)}</p></div></div></section>
  <form class="card" data-form="grade" data-id="${s.id}"><div class="card-h"><h3>Mark</h3></div><div class="card-b stack" style="gap:14px">
    <div class="field"><label for="g-s">Score out of ${a.max}</label><input class="input mono" id="g-s" name="score" type="number" inputmode="numeric" min="0" max="${a.max}" required value="${s.score!=null?s.score:''}" placeholder="0 to ${a.max}"></div>
    <div class="field"><label for="g-f">Feedback for ${esc(st.name.split(' ')[0])}</label><textarea class="textarea" id="g-f" name="feedback" placeholder="What went well, and one thing to improve">${esc(s.feedback||'')}</textarea></div>
    <button class="btn primary" type="submit">${ic('check')}${s.status==='graded'?'Update mark':'Save mark and return'}</button></div></form></div>`;
}
let gbCourse=null;
function tGradebook(){
  const cs=teacherCourses();if(!gbCourse||!cs.some(c=>c.id===gbCourse))gbCourse=cs[0].id;const c=course(gbCourse);
  const cols=[...S.quizzes.filter(q=>q.course===c.id).map(q=>({k:'q',id:q.id,t:q.title,m:q.qs.length})),...S.assignments.filter(a=>a.course===c.id).map(a=>({k:'a',id:a.id,t:a.title,m:a.max}))];
  const rows=S.students.map(st=>{const cells=cols.map(col=>{if(col.k==='q'){const r=quizRes(col.id,st.id);return r?pct(r.score,r.total):null;}const s=subFor(col.id,st.id);return s&&s.status==='graded'?pct(s.score,col.m):s?'sub':null;});const nums=cells.filter(x=>typeof x==='number');return{st,cells,avg:nums.length?Math.round(nums.reduce((a,b)=>a+b,0)/nums.length):null};});
  const cls=rows.filter(r=>r.avg!=null);const classAvg=cls.length?Math.round(cls.reduce((a,r)=>a+r.avg,0)/cls.length):0;
  return `<div class="page-h"><div><h1>Gradebook</h1><p>${esc(c.title)}, ${esc(c.form)} · class average <b class="mono">${classAvg}%</b></p></div><div class="row"><div class="tabs">${cs.map(x=>`<button class="tab ${x.id===c.id?'on':''}" data-act="gb" data-c="${x.id}">${esc(x.title)}</button>`).join('')}</div><button class="btn" data-act="export">${ic('download-simple')}<span>CSV</span></button></div></div>
  <section class="card tbl-wrap"><table class="tbl"><thead><tr><th class="sticky">Student</th>${cols.map(col=>`<th class="num" title="${esc(col.t)}">${esc(col.t)}<div class="faint" style="font-size:11px">${col.k==='q'?'Quiz':'Assignment'}</div></th>`).join('')}<th class="num">Average</th></tr></thead>
  <tbody>${rows.map(r=>`<tr><td class="sticky"><div class="cellname"><span class="avatar ${r.st.id===sid()?'acc':''}" style="width:26px;height:26px;font-size:11px">${initials(r.st.name)}</span>${esc(r.st.name)}</div></td>${r.cells.map(x=>`<td class="num ${typeof x==='number'&&x<50?'lo':''}">${x==null?'<span class="faint">-</span>':x==='sub'?'<span class="badge acc">To mark</span>':x+'%'}</td>`).join('')}<td class="num"><b class="${r.avg!=null&&r.avg<50?'lo':''}">${r.avg!=null?r.avg+'%':'-'}</b></td></tr>`).join('')}</tbody></table></section>`;
}
let attKey=null;
function tAttendance(){
  const sd=schoolDay();const mon=weekMonday(sd);const mine=S.classes.filter(k=>k.teacher===tid());
  const opts=[];[[addDays(mon,-7),'Last week'],[mon,'This week']].forEach(([m,lab])=>{[1,2,3,4,5].forEach(d=>{const date=addDays(m,d-1);if(date>sd)return;mine.filter(k=>k.day===d).forEach(k=>opts.push({key:k.id+'|'+iso(date),label:`${fmtDate(iso(date))}, ${fmtTime(k.start)} · ${course(k.course).title}`,group:lab}));});});
  if(!attKey||!opts.some(o=>o.key===attKey)){const withMe=opts.slice().reverse().find(o=>attended(o.key,sid()));attKey=(withMe||opts.slice().reverse().find(o=>S.attendance.some(a=>a.key===o.key))||opts[opts.length-1]).key;}
  const roster=S.students;const present=roster.filter(s=>attended(attKey,s.id));
  const groups=[...new Set(opts.map(o=>o.group))];
  return `<div class="page-h"><div><h1>Attendance</h1><p>Recorded automatically when a student taps Join on Zoom.</p></div><button class="btn" data-act="export">${ic('download-simple')}<span>CSV</span></button></div>
  <div class="field" style="max-width:460px;margin-bottom:16px"><label for="att-s">Class session</label><select class="select" id="att-s" data-act="attsel">${groups.map(g=>`<optgroup label="${g}">${opts.filter(o=>o.group===g).map(o=>`<option value="${o.key}" ${o.key===attKey?'selected':''}>${esc(o.label)}</option>`).join('')}</optgroup>`).join('')}</select></div>
  ${fromIso(attKey.split("|")[1])>=new Date(new Date().setHours(0,0,0,0))?`<p class="muted" style="margin:-4px 0 14px;font-size:14px">${ic("broadcast")} Live log: this class has not finished yet, so students appear here as they tap Join.</p>`:""}<div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:16px"><div class="card stat"><div class="k">Present</div><div class="v" style="color:var(--ok)">${present.filter(s=>!attended(attKey,s.id).late).length}</div></div><div class="card stat"><div class="k">Late</div><div class="v" style="color:var(--warn)">${present.filter(s=>attended(attKey,s.id).late).length}</div></div><div class="card stat"><div class="k">Absent</div><div class="v" style="color:var(--bad)">${roster.length-present.length}</div></div></div>
  <section class="card"><table class="tbl rt"><thead><tr><th>Student</th><th>Status</th><th>Joined at</th><th></th></tr></thead><tbody>${roster.map(s=>{const a=attended(attKey,s.id);return`<tr><td class="first"><div class="cellname"><span class="avatar ${s.id===sid()?'acc':''}" style="width:26px;height:26px;font-size:11px">${initials(s.name)}</span>${esc(s.name)}</div></td><td data-l="Status">${a?(a.late?'<span class="badge warn">Late</span>':'<span class="badge ok">Present</span>'):'<span class="badge bad">Absent</span>'}</td><td data-l="Joined at" class="mono">${a?esc(a.time):'-'}</td><td data-l="Change"><button class="btn sm ghost" data-act="att-toggle" data-s="${s.id}">${a?'Mark absent':'Mark present'}</button></td></tr>`;}).join('')}</tbody></table></section>`;
}
function tQuizzes(){
  const mine=S.quizzes.filter(q=>teacherCourses().some(c=>c.id===q.course));
  return `<div class="page-h"><div><h1>Quizzes</h1><p>Marked automatically. Results go straight to the gradebook.</p></div><a class="btn primary" href="#/t/quiz-new">${ic('plus')}New quiz</a></div>
  <section class="card"><table class="tbl rt"><thead><tr><th>Quiz</th><th>Course</th><th class="num">Questions</th><th class="num">Attempts</th><th class="num">Average</th><th>Due</th></tr></thead><tbody>${mine.map(q=>{const rs=S.quizResults.filter(r=>r.quiz===q.id);const av=rs.length?Math.round(rs.reduce((a,r)=>a+r.score/r.total*100,0)/rs.length):null;return`<tr><td class="first">${esc(q.title)}</td><td data-l="Course">${esc(course(q.course).title)}</td><td class="num" data-l="Questions">${q.qs.length}</td><td class="num" data-l="Attempts">${rs.length}/${S.students.length}</td><td class="num" data-l="Average">${av!=null?av+'%':'-'}</td><td data-l="Due">${fmtDate(q.due)}</td></tr>`;}).join('')}</tbody></table></section>`;
}
let builder=null;
function newBuilder(){builder={title:'',course:teacherCourses()[0].id,due:iso(addDays(new Date(),3)),qs:[{t:'mcq',p:'',o:['','','',''],a:0}]};}
function tQuizNew(){
  if(!builder)newBuilder();const b=builder;
  return `<div class="page-h"><div><h1>New quiz</h1><p>Multiple choice and true or false. Students get their score the moment they submit.</p></div></div>
  <form class="stack" data-form="builder">
  <section class="card"><div class="card-b grid2">
    <div class="field" style="grid-column:1/-1"><label for="b-t">Quiz title</label><input class="input" id="b-t" data-b="title" value="${esc(b.title)}" required placeholder="For example: Straight lines check"></div>
    <div class="field"><label for="b-c">Course</label><select class="select" id="b-c" data-b="course">${teacherCourses().map(c=>`<option value="${c.id}" ${c.id===b.course?'selected':''}>${esc(c.title)}, ${esc(c.form)}</option>`).join('')}</select></div>
    <div class="field"><label for="b-d">Due date</label><input class="input" id="b-d" type="date" data-b="due" value="${b.due}" required></div></div></section>
  <section class="card">${b.qs.map((q,i)=>`<div class="qb"><div class="row" style="justify-content:space-between"><b>Question ${i+1}</b><div class="row" style="gap:6px"><select class="select" style="height:32px;width:auto;font-size:13px" data-bq="${i}" data-f="t" aria-label="Question type"><option value="mcq" ${q.t==='mcq'?'selected':''}>Multiple choice</option><option value="tf" ${q.t==='tf'?'selected':''}>True or false</option></select>${b.qs.length>1?`<button type="button" class="icon-btn" data-act="bq-del" data-i="${i}" aria-label="Delete question">${ic('trash')}</button>`:''}</div></div>
    <div class="field"><label class="sr" for="bq${i}">Question ${i+1}</label><input class="input" id="bq${i}" data-bq="${i}" data-f="p" value="${esc(q.p)}" required placeholder="Type the question"></div>
    <div class="label">Answers <span class="faint" style="font-weight:400">(select the correct one)</span></div>
    ${q.o.map((o,j)=>`<label class="qb-opt"><input type="radio" name="corr${i}" data-bq="${i}" data-f="a" value="${j}" ${q.a===j?'checked':''} aria-label="Mark answer ${j+1} correct"><input class="input" data-bq="${i}" data-o="${j}" value="${esc(o)}" ${q.t==='tf'?'readonly':''} required placeholder="Answer ${j+1}"></label>`).join('')}</div>`).join('')}
    <div style="padding:14px 18px;border-top:1px solid var(--border)"><button type="button" class="btn" data-act="bq-add">${ic('plus')}Add question</button></div></section>
  <div class="row" style="justify-content:flex-end"><a class="btn" href="#/t/quizzes" data-act="builder-cancel">Cancel</a><button class="btn primary" type="submit">${ic('paper-plane-tilt')}Publish to students</button></div></form>`;
}

/* ---------- Admin ---------- */
const ENT={
  students:{title:'Students',one:'student',list:()=>S.students,fields:[['name','Full name','text'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['town','Town','text'],['guardian','Parent or guardian phone','tel'],['status','Status','select',['Active','On hold','Withdrawn']]],cols:[['name','Name'],['form','Form'],['town','Town'],['guardian','Guardian'],['status','Status']]},
  teachers:{title:'Teachers',one:'teacher',list:()=>S.teachers,fields:[['name','Full name','text'],['subjects','Subjects','text'],['email','Email','email'],['phone','Phone','tel']],cols:[['name','Name'],['subjects','Subjects'],['email','Email'],['phone','Phone']]},
  classes:{title:'Classes',one:'class',list:()=>S.classes.slice().sort((a,b)=>a.day-b.day||a.start.localeCompare(b.start)),fields:[['course','Course','course'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['day','Day','day'],['start','Starts','time'],['end','Ends','time'],['zoom','Zoom link','url']],cols:[['course','Course'],['form','Form'],['day','Day'],['start','Time'],['teacher','Teacher']]},
  courses:{title:'Courses',one:'course',list:()=>S.courses,fields:[['title','Course title','text'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['teacher','Teacher','teacher'],['desc','Short description','text']],cols:[['title','Course'],['form','Form'],['teacher','Teacher'],['modules','Lessons']]}
};
function cellVal(ent,row,k){
  if(ent==='classes'){if(k==='course')return esc((course(row.course)||{title:'Removed'}).title);if(k==='day')return DAYS[row.day];if(k==='start')return`<span class="mono">${fmtTime(row.start)} to ${fmtTime(row.end)}</span>`;if(k==='teacher')return esc(teacher((course(row.course)||{}).teacher).name);}
  if(ent==='courses'){if(k==='teacher')return esc(teacher(row.teacher).name);if(k==='modules')return`<span class="mono">${row.modules.length} mod · ${allLessons(row).length} lessons</span>`;}
  if(k==='status')return`<span class="badge ${row.status==='Active'?'ok':row.status==='On hold'?'warn':'bad'}">${esc(row.status)}</span>`;
  if(k==='guardian'||k==='phone')return`<span class="mono">${esc(row[k])}</span>`;
  return esc(row[k]);
}
let adminQ='';
function aTable(ent){
  const E=ENT[ent];const q=adminQ.toLowerCase();
  const rows=E.list().filter(r=>!q||JSON.stringify(r).toLowerCase().includes(q)||(ent==='classes'&&(course(r.course)||{title:''}).title.toLowerCase().includes(q)));
  return `<div class="page-h"><div><h1>${E.title}</h1><p>${E.list().length} ${E.list().length===1?E.one:E.title.toLowerCase()}</p></div><button class="btn primary" data-act="ent-add" data-e="${ent}">${ic('plus')}Add ${E.one}</button></div>
  <div class="field" style="max-width:360px;margin-bottom:14px"><label class="sr" for="aq">Search</label><input class="input" id="aq" type="search" data-act="asearch" value="${esc(adminQ)}" placeholder="Search ${E.title.toLowerCase()}"></div>
  <section class="card">${rows.length?`<table class="tbl rt"><thead><tr>${E.cols.map(c=>`<th>${c[1]}</th>`).join('')}<th style="width:1%"></th></tr></thead><tbody>${rows.map(r=>`<tr>${E.cols.map((c,i)=>`<td class="${i===0?'first':''}" data-l="${c[1]}">${i===0&&(ent==='students'||ent==='teachers')?`<div class="cellname"><span class="avatar" style="width:26px;height:26px;font-size:11px">${initials(r.name)}</span>${cellVal(ent,r,c[0])}</div>`:cellVal(ent,r,c[0])}</td>`).join('')}<td data-l="Actions"><div class="row" style="gap:4px;justify-content:flex-end"><button class="btn sm" data-act="ent-edit" data-e="${ent}" data-id="${r.id}">${ic('pencil-simple')}Edit</button><button class="icon-btn" data-act="ent-del" data-e="${ent}" data-id="${r.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table>`:`<div class="empty">${ic('magnifying-glass')}<span>No ${E.title.toLowerCase()} match "${esc(adminQ)}".</span></div>`}</section>`;
}
function entForm(ent,id){
  const E=ENT[ent];const row=id?E.list().find(r=>r.id===id):{};
  const f=E.fields.map(([k,l,t,opts])=>{const v=row[k]!=null?row[k]:'';const idf='ef-'+k;let input;
    if(t==='select')input=`<select class="select" id="${idf}" name="${k}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
    else if(t==='course')input=`<select class="select" id="${idf}" name="${k}">${S.courses.map(c=>`<option value="${c.id}" ${c.id===v?'selected':''}>${esc(c.title)}</option>`).join('')}</select>`;
    else if(t==='teacher')input=`<select class="select" id="${idf}" name="${k}">${S.teachers.map(c=>`<option value="${c.id}" ${c.id===v?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`;
    else if(t==='day')input=`<select class="select" id="${idf}" name="${k}">${[1,2,3,4,5].map(d=>`<option value="${d}" ${d===v?'selected':''}>${DAYS[d]}</option>`).join('')}</select>`;
    else input=`<input class="input" id="${idf}" name="${k}" type="${t}" value="${esc(v)}" ${k==='name'||k==='title'?'required':''}>`;
    return`<div class="field"><label for="${idf}">${l}</label>${input}</div>`;}).join('');
  modal((id?'Edit ':'Add ')+E.one,`<form id="entform" data-form="ent" data-e="${ent}" data-id="${id||''}"><div class="modal-b">${f}</div><div class="modal-f"><button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary" type="submit">${id?'Save changes':'Add '+E.one}</button></div></form>`);
}
function aHome(){
  const sd=schoolDay();const lastMon=addDays(weekMonday(sd),-7);const active=S.students.filter(s=>s.status==='Active');
  const byDay=[1,2,3,4,5].map(d=>{const date=iso(addDays(lastMon,d-1));const ks=S.classes.filter(k=>k.day===d);const att=S.attendance.filter(a=>ks.some(k=>a.key===k.id+'|'+date)).length;return{d,p:ks.length?pct(att,ks.length*active.length):0};});
  const avg=Math.round(byDay.reduce((a,b)=>a+b.p,0)/5);
  const all=S.courses.flatMap(allLessons);const pend=S.submissions.filter(s=>s.status==='submitted').length;
  const recent=[...S.submissions.map(s=>({at:s.at,t:`${student(s.student).name} handed in ${(S.assignments.find(a=>a.id===s.asg)||{}).title}`,i:'file-arrow-up'})),...S.announcements.map(n=>({at:n.at,t:`${n.by} posted "${n.title}"`,i:'megaphone-simple'}))].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,6);
  return `<section class="banner rv" style="background-image:url(img/admin.jpg);background-position:center 60%"><div class="banner-top"><div><span class="pill-tag">Term 1</span><h1 style="margin-top:12px">School overview</h1><p>Week of ${fmtDate(iso(weekMonday(sd)))}. Everything running at Poui, in one view.</p></div><a class="btn primary" href="#/a/news">Announce ${isle('megaphone-simple')}</a></div></section>
  <div class="stats" style="margin-bottom:18px">
    <a class="card stat" href="#/a/students"><div class="k">${ic('student')}Students</div><div class="v">${S.students.length}</div><div class="d">${active.length} active</div></a>
    <a class="card stat" href="#/a/teachers"><div class="k">${ic('chalkboard-teacher')}Teachers</div><div class="v">${S.teachers.length}</div><div class="d">${S.courses.length} courses running</div></a>
    <a class="card stat" href="#/a/classes"><div class="k">${ic('video-camera')}Classes a week</div><div class="v">${S.classes.length}</div><div class="d">all on Zoom</div></a>
    <div class="card stat hot"><div class="k">${ic('pen-nib')}Waiting to be marked</div><div class="v">${pend}</div><div class="d">across all subjects</div></div>
  </div>
  <div class="dash"><section class="card"><div class="card-h"><h3>Attendance last week</h3><span class="mono muted">${avg}% average</span></div><div class="card-b"><div class="cols">${byDay.map(x=>`<div class="c"><em>${x.p}%</em><i style="height:${Math.max(3,Math.round(x.p*.72))}%"></i><span>${DAYS[x.d].slice(0,3)}</span></div>`).join('')}</div></div></section>
  <section class="card"><div class="card-h"><h3>Recent activity</h3></div><div class="card-b" style="padding-top:4px"><div class="list">${recent.map(r=>`<div class="li"><span class="subj" style="width:32px;height:32px;border-radius:8px">${ic(r.i)}</span><div class="li-main"><div class="li-title" style="font-size:14px;white-space:normal">${esc(r.t)}</div><div class="li-sub">${ago(r.at)}</div></div></div>`).join('')}</div></div></section></div>
  <section class="card" style="margin-top:18px"><div class="card-h"><h3>Course progress, Form 4B</h3><span class="muted" style="font-size:13px">${all.length} lessons published</span></div><div class="card-b"><div class="course-prog" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));display:grid;gap:16px 28px">${S.courses.map(c=>{const p=Math.min(100,Math.round(courseProgress(c)*.6+38));return`<div><div class="top"><span>${esc(c.title)}</span><span class="mono muted">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`;}).join('')}</div><p class="faint" style="font-size:12.5px;margin-top:12px">Average share of lessons completed per student.</p></div></section>`;
}

function notFound(){return`<div class="empty" style="padding:80px 16px">${ic('compass')}<b style="color:var(--text)">That page is not here</b><a class="btn" href="#/login">Back to roles</a></div>`;}

/* ---------- Reveal ---------- */
let io,quiet=false;
function reveal(){
  const els=[...document.querySelectorAll('.content .card:not(.rv),.content .banner,.lp-roles .feat,.lp-band,.role-pick button')];
  els.forEach(e=>e.classList.add('rv'));
  const all=[...document.querySelectorAll('.rv')];
  if(quiet){all.forEach(e=>e.classList.add('in'));return;}
  if(!('IntersectionObserver' in window)){all.forEach(e=>e.classList.add('in'));return;}
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>{let n=0;es.forEach(en=>{if(en.isIntersecting){en.target.style.setProperty('--d',Math.min(n++*70,350)+'ms');en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -6% 0px'});
  all.forEach(e=>io.observe(e));
}
function rerenderNoAnim(){}
/* ---------- Router ---------- */
function route(){
  const h=location.hash.replace(/^#\/?/,'');const [role,page,id]=h.split('/');
  closeModal();const app=$('#app');
  if(!role){app.innerHTML=landing();reveal();document.title='Poui Online Academy';window.scrollTo(0,0);return;}
  if(role==='login'){app.innerHTML=login();document.title='Sign in · Poui Online Academy';window.scrollTo(0,0);return;}
  if(!NAV[role]){location.hash='#/';return;}
  const p=page||'home';let html,cr,navKey=p;
  const R={s:'Student',t:'Teacher',a:'Admin'}[role];const home=['#/'+role+'/home'];
  const V={
    s:{home:()=>[sHome(),crumb(['Home'])],courses:()=>[sCourses(),crumb(['Courses'])],course:()=>{navKey='courses';const c=course(id);return[sCourse(id),crumb(['Courses','#/s/courses'],[c?c.title:'Course'])];},
       lesson:()=>{navKey='courses';const f=findLesson(id);return[sLesson(id),f?crumb(['Courses','#/s/courses'],[f.c.title,'#/s/course/'+f.c.id],[f.l.title]):''];},
       tasks:()=>[sTasks(),crumb(['Tasks'])],quiz:()=>{navKey='tasks';return[sQuiz(id),crumb(['Tasks','#/s/tasks'],['Quiz'])];},assignment:()=>{navKey='tasks';return[sAssignment(id),crumb(['Tasks','#/s/tasks'],['Assignment'])];},
       grades:()=>[sGrades(),crumb(['Grades'])],timetable:()=>[timetable('s'),crumb(['Timetable'])],news:()=>[news('s'),crumb(['Announcements'])]},
    t:{home:()=>[tHome(),crumb(['Today'])],timetable:()=>[timetable('t'),crumb(['Timetable'])],marking:()=>[tMarking(),crumb(['Marking'])],submission:()=>{navKey='marking';return[tSubmission(id),crumb(['Marking','#/t/marking'],['Submission'])];},
       attendance:()=>[tAttendance(),crumb(['Attendance'])],gradebook:()=>[tGradebook(),crumb(['Gradebook'])],quizzes:()=>[tQuizzes(),crumb(['Quizzes'])],'quiz-new':()=>{navKey='quizzes';return[tQuizNew(),crumb(['Quizzes','#/t/quizzes'],['New quiz'])];},news:()=>[news('t'),crumb(['Announcements'])]},
    a:{home:()=>[aHome(),crumb(['Overview'])],students:()=>[aTable('students'),crumb(['Students'])],teachers:()=>[aTable('teachers'),crumb(['Teachers'])],classes:()=>[aTable('classes'),crumb(['Classes'])],courses:()=>[aTable('courses'),crumb(['Courses'])],news:()=>{navKey='home';return[news('a'),crumb(['Overview','#/a/home'],['Announcements'])];}}
  };
  const fn=V[role][p];
  if(fn){[html,cr]=fn();}else{html=notFound();cr='';}
  app.innerHTML=shell(role,navKey,cr,html);
  reveal();
  document.title=(NAV[role].items.find(i=>i.k===navKey)||{t:R}).t+' · Poui '+R;
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{adminQ='';route();});

/* ---------- Events ---------- */
function setTheme(){const d=document.documentElement;const n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('poui.theme',n);}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=n==='dark'?'#141619':'#F4F5F7';const y=window.scrollY;quiet=true;route();quiet=false;window.scrollTo(0,y);}
function rerender(){const y=window.scrollY;quiet=true;route();quiet=false;window.scrollTo(0,y);}
function csv(rows,name){const s=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const act=el.dataset.act;
  switch(act){
    case 'theme':e.preventDefault();setTheme();break;
    case 'reset':e.preventDefault();if(confirm('Reset all demo data back to the start?')){S=seed();save();quizDraft={};builder=null;toast('Demo data reset');route();}break;
    case 'sheet':$('#sheet').classList.add('open');break;
    case 'sheet-close':$('#sheet').classList.remove('open');break;
    case 'close-modal':closeModal();break;
    case 'close-modal-bg':if(e.target===el)closeModal();break;
    case 'lp-role':document.querySelectorAll('.role-pick button').forEach(b=>b.classList.toggle('on',b===el));$('#lp-feats').innerHTML=lpFeats(el.dataset.r);break;
    case 'fake-login':toast('Email sign in is off in this demo. Pick a role above.','info');break;
    case 'join':{const key=el.dataset.key;if(el.dataset.role==='s'){if(!attended(key,sid())){S.attendance.push({key,student:sid(),time:clock(new Date()),late:false});save();}toast('Opening Zoom. Your attendance is recorded.','video-camera');setTimeout(rerender,300);}else toast('Opening your Zoom meeting','video-camera');break;}
    case 'play':{const v=$('#vid');v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" title="Lesson video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;break;}
    case 'complete':{const id=el.dataset.id;if(S.completed[id])delete S.completed[id];else S.completed[id]=true;save();toast(S.completed[id]?'Lesson marked complete':'Marked as not complete');const v=$('#vid');const keep=v&&v.querySelector('iframe')?v.innerHTML:null;rerender();if(keep)$('#vid').innerHTML=keep;break;}
    case 'retake':{const q=el.dataset.id;S.quizResults=S.quizResults.filter(r=>!(r.quiz===q&&r.student===sid()));quizDraft[q]={};save();rerender();break;}
    case 'pick-file':e.preventDefault();$('#filepick').click();break;
    case 'ttday':ttDay=+el.dataset.d;rerender();break;
    case 'markf':markFilter=el.dataset.f;rerender();break;
    case 'gb':gbCourse=el.dataset.c;rerender();break;
    case 'demo-open':toast('In the real platform the file opens here for marking.','file');break;
    case 'att-toggle':{const s=el.dataset.s;const a=attended(attKey,s);if(a)S.attendance=S.attendance.filter(x=>x!==a);else S.attendance.push({key:attKey,student:s,time:'Manual',late:false});save();rerender();break;}
    case 'export':{const p=location.hash.split('/')[2];if(p==='gradebook'){const c=course(gbCourse);const cols=[...S.quizzes.filter(q=>q.course===c.id),...S.assignments.filter(a=>a.course===c.id)];csv([['Student',...cols.map(x=>x.title)],...S.students.map(st=>[st.name,...cols.map(x=>{if(x.qs){const r=quizRes(x.id,st.id);return r?r.score+'/'+r.total:'';}const sb=subFor(x.id,st.id);return sb&&sb.status==='graded'?sb.score+'/'+x.max:'';})])],'gradebook-'+c.id+'.csv');}else{csv([['Student','Status','Joined'],...S.students.map(s=>{const a=attended(attKey,s.id);return[s.name,a?(a.late?'Late':'Present'):'Absent',a?a.time:''];})],'attendance.csv');}toast('CSV downloaded','download-simple');break;}
    case 'bq-add':syncBuilder();builder.qs.push({t:'mcq',p:'',o:['','','',''],a:0});rerender();break;
    case 'bq-del':syncBuilder();builder.qs.splice(+el.dataset.i,1);rerender();break;
    case 'builder-cancel':builder=null;break;
    case 'ent-add':entForm(el.dataset.e);break;
    case 'ent-edit':entForm(el.dataset.e,el.dataset.id);break;
    case 'ent-del':{const ent=el.dataset.e;const E=ENT[ent];const row=E.list().find(r=>r.id===el.dataset.id);const label=row.name||row.title||(course(row.course)||{}).title+' on '+DAYS[row.day];if(!confirm('Delete '+label+'? This only affects the demo data.'))break;const arr={students:S.students,teachers:S.teachers,classes:S.classes,courses:S.courses}[ent];arr.splice(arr.indexOf(row),1);save();toast(E.one[0].toUpperCase()+E.one.slice(1)+' deleted','trash');rerender();break;}
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='filepick'&&el.files[0]){const f=el.files[0];const id=el.dataset.id;const old=subFor(id,sid());if(old&&old.status!=='graded')S.submissions.splice(S.submissions.indexOf(old),1);const n=new Date();S.submissions.push({id:uid('sub'),asg:id,student:sid(),file:f.name,size:f.size,at:iso(n)+'T'+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0'),status:'submitted',score:null,feedback:''});save();toast('Handed in. Your teacher has been notified.','paper-plane-tilt');rerender();}
  if(el.dataset.act==='attsel'){attKey=el.value;rerender();}
  if(el.closest('[data-form=quiz]')&&el.type==='radio'){const form=el.closest('form');const id=form.dataset.id;quizDraft[id]=quizDraft[id]||{};quizDraft[id][+el.name.slice(1)]=+el.value;form.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o.querySelector('input').checked));const q=S.quizzes.find(x=>x.id===id);const c=$('#qcount');if(c)c.textContent=Object.keys(quizDraft[id]).length+' of '+q.qs.length+' answered';}
  if(el.dataset.bq!==undefined&&el.dataset.f==='t'){syncBuilder();const q=builder.qs[+el.dataset.bq];if(q.t==='tf'){q.o=['True','False'];q.a=Math.min(q.a,1);}else if(q.o.length<4){q.o=['','','',''];q.a=0;}rerender();}
});
let searchT;
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.act==='asearch'){adminQ=el.value;clearTimeout(searchT);searchT=setTimeout(()=>{const pos=el.selectionStart;rerender();const n=$('#aq');n.focus();n.setSelectionRange(pos,pos);},180);}});
function syncBuilder(){
  const f=document.querySelector('[data-form=builder]');if(!f||!builder)return;
  f.querySelectorAll('[data-b]').forEach(x=>builder[x.dataset.b]=x.value);
  f.querySelectorAll('[data-bq]').forEach(x=>{const q=builder.qs[+x.dataset.bq];if(!q)return;if(x.dataset.f==='p')q.p=x.value;else if(x.dataset.f==='t')q.t=x.value;else if(x.dataset.f==='a'){if(x.checked)q.a=+x.value;}else if(x.dataset.o!==undefined)q.o[+x.dataset.o]=x.value;});
}
document.addEventListener('submit',e=>{
  const f=e.target;const kind=f.dataset.form;if(!kind)return;e.preventDefault();const fd=new FormData(f);
  if(kind==='quiz'){const q=S.quizzes.find(x=>x.id===f.dataset.id);const ans=q.qs.map((_,i)=>fd.get('q'+i)==null?null:+fd.get('q'+i));const miss=ans.filter(a=>a==null).length;if(miss&&!confirm(miss+' question'+(miss>1?'s are':' is')+' not answered. Submit anyway?'))return;const score=q.qs.reduce((s,qq,i)=>s+(ans[i]===qq.a?1:0),0);S.quizResults.push({id:uid('qr'),quiz:q.id,student:sid(),score,total:q.qs.length,at:iso(new Date())+'T'+new Date().toTimeString().slice(0,5),answers:ans});delete quizDraft[q.id];save();toast('Marked: '+score+' out of '+q.qs.length,'check-circle');rerender();}
  if(kind==='grade'){const s=S.submissions.find(x=>x.id===f.dataset.id);const sc=+fd.get('score');if(isNaN(sc)||sc<0||sc>20){toast('Enter a score from 0 to 20','warning');return;}s.score=sc;s.feedback=String(fd.get('feedback')||'').trim()||'Marked.';s.status='graded';save();toast('Mark saved and returned to '+student(s.student).name.split(' ')[0]);const next=toMark()[0];location.hash=next?'#/t/submission/'+next.id:'#/t/marking';}
  if(kind==='rec'){S.recordings[f.dataset.key]=String(fd.get('url')||'').trim();if(!S.recordings[f.dataset.key])delete S.recordings[f.dataset.key];save();toast('Recording link saved. Students can watch it now.');rerender();}
  if(kind==='news'){const role=location.hash.split('/')[1];const by=role==='a'?{n:'Sharon Ali-Persad',r:'Principal'}:{n:teacher(tid()).name,r:'Mathematics'};const n=new Date();S.announcements.push({id:uid('n'),by:by.n,role:by.r,course:fd.get('to'),title:String(fd.get('title')).trim(),body:String(fd.get('body')).trim(),at:iso(n)+'T'+n.toTimeString().slice(0,5)});save();toast('Posted. Students will see it on their home screen.','megaphone-simple');rerender();}
  if(kind==='builder'){syncBuilder();const b=builder;if(!b.title.trim()){toast('Give the quiz a title','warning');return;}if(b.qs.some(q=>!q.p.trim()||q.o.some(o=>!o.trim()))){toast('Fill in every question and answer','warning');return;}const c=course(b.course);S.quizzes.push({id:uid('q'),course:b.course,title:b.title.trim(),due:b.due,mins:Math.max(5,b.qs.length*2),qs:b.qs.map(q=>({t:q.t,p:q.p.trim(),o:q.o.map(o=>o.trim()),a:q.a}))});save();builder=null;toast('Published to '+c.title+' students','paper-plane-tilt');location.hash='#/t/quizzes';}
  if(kind==='ent'){const ent=f.dataset.e;const id=f.dataset.id;const data=Object.fromEntries(fd.entries());if(ent==='classes'){data.day=+data.day;if(data.end<=data.start){toast('End time must be after start time','warning');return;}}
    const arr={students:S.students,teachers:S.teachers,classes:S.classes,courses:S.courses}[ent];
    if(id){Object.assign(arr.find(r=>r.id===id),data);}else{const base={students:{status:'Active'},teachers:{},classes:{zoom:'https://zoom.us/j/80000000000'},courses:{icon:'books',modules:[]}}[ent];arr.push(Object.assign({id:uid(ent[0])},base,data));}
    if(ent==='classes'){const k=id?arr.find(r=>r.id===id):arr[arr.length-1];const c=course(k.course);k.teacher=c?c.teacher:'';if(!k.zoom)k.zoom='https://zoom.us/j/80000000000';}
    save();closeModal();toast(id?'Changes saved':ENT[ent].one[0].toUpperCase()+ENT[ent].one.slice(1)+' added');rerender();}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();const s=$('#sheet');if(s)s.classList.remove('open');}if((e.key==='Enter'||e.key===' ')&&e.target.matches('.drop')){e.preventDefault();$('#filepick').click();}});
route();
})();
