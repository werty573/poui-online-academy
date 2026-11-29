/* Poui Online Academy v3: clickable demo. All data is sample data kept in localStorage. */
(function(){
'use strict';
const KEY='poui.v3';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,w)=>`<i class="${w==='fill'?'ph-fill':w==='duo'?'ph-duotone':'ph-light'} ph-${n}" aria-hidden="true"></i>`;
const isle=n=>`<span class="isle">${ic(n||'arrow-up-right')}</span>`;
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
const today0=()=>{const t=new Date();t.setHours(0,0,0,0);return t;};
function schoolDay(){const t=today0();const w=t.getDay();return w===6?addDays(t,2):w===0?addDays(t,1):t;}
function weekMonday(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pct=(a,b)=>b?Math.round(a/b*100):0;
const dueLabel=s=>{const days=Math.round((fromIso(s)-today0())/864e5);if(days<0)return{t:'Overdue',c:'bad'};if(days===0)return{t:'Due today',c:'warn'};if(days===1)return{t:'Tomorrow',c:'warn'};return{t:fmtDate(s),c:''};};
const SUBJ={'c-math':'s-math','c-amath':'s-amath','c-bio':'s-bio','c-eng':'s-eng'};
const sc=id=>SUBJ[id]||'s-none';
const COVER={'c-math':'img/c-math.jpg','c-amath':'img/c-amath.jpg','c-bio':'img/c-bio.jpg','c-eng':'img/c-eng.jpg'};
const cover=c=>COVER[c.id]||'img/group.jpg';
const avClass=name=>['s-math','s-amath','s-bio','s-eng','s-none'][[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%5];
const av=(name,size,extra)=>`<span class="avatar ${size||''} ${extra||avClass(name)}" title="${esc(name)}">${initials(name)}</span>`;

/* ---------- Seed ---------- */
function seed(){
  const r=rng(868);const today=today0();
  const sd=schoolDay();const mon=weekMonday(sd);const lastMon=addDays(mon,-7);
  const teachers=[
    {id:'t1',name:'Kevon Baptiste',subjects:'Mathematics, Additional Mathematics',email:'k.baptiste@poui.edu.tt',phone:'868-341-7720'},
    {id:'t2',name:'Renee Mohammed',subjects:'Biology',email:'r.mohammed@poui.edu.tt',phone:'868-482-1906'},
    {id:'t3',name:'Darnell Joseph',subjects:'English Literature',email:'d.joseph@poui.edu.tt',phone:'868-297-5514'},
    {id:'t4',name:'Allison Gopaul',subjects:'Spanish',email:'a.gopaul@poui.edu.tt',phone:'868-760-3381'}];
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
        {id:'l9',title:'How and why we read',yt:'MSYw502dJNY',mins:11,pdf:'notes/english-reading-notes.pdf',summary:'Three questions to ask any text. Bring your answers to Thursday\'s class.'}]}]}];
  const zoom=t=>'https://zoom.us/j/'+({t1:'84213379051',t2:'86120554873',t3:'89302217645',t4:'87550931128'}[t]);
  const classes=[
    {id:'k1',course:'c-math',day:1,start:'08:30',end:'09:30'},{id:'k2',course:'c-bio',day:1,start:'10:00',end:'11:00'},
    {id:'k3',course:'c-eng',day:2,start:'08:30',end:'09:30'},{id:'k4',course:'c-amath',day:2,start:'11:00',end:'12:00'},
    {id:'k5',course:'c-math',day:3,start:'09:00',end:'10:00'},{id:'k6',course:'c-bio',day:4,start:'08:30',end:'09:30'},
    {id:'k7',course:'c-eng',day:4,start:'13:00',end:'14:00'},{id:'k8',course:'c-amath',day:5,start:'09:00',end:'10:00'},
    {id:'k9',course:'c-math',day:5,start:'13:00',end:'14:00'}
  ].map(k=>{const c=courses.find(x=>x.id===k.course);return Object.assign(k,{form:'Form 4B',teacher:c.teacher,zoom:zoom(c.teacher)});});
  const recordings={};recordings['k5|'+iso(addDays(lastMon,2))]='https://zoom.us/rec/share/demo-maths-wed';
  const D=n=>iso(addDays(today,n));
  const assignments=[
    {id:'a1',course:'c-math',title:'Equations worksheet',brief:'Solve the 12 equations on the worksheet. Show every step. Upload a clear photo or PDF of your working.',due:D(3),max:20},
    {id:'a2',course:'c-bio',title:'Label a plant cell',brief:'Draw and label a plant cell with at least 7 parts. Add one sentence on what each part does.',due:D(5),max:20},
    {id:'a3',course:'c-eng',title:'Short response: why we read',brief:'Answer the three questions from the notes for one poem in the anthology. 300 words maximum.',due:D(-4),max:20},
    {id:'a4',course:'c-amath',title:'Vector problems set A',brief:'Questions 1 to 8 from the vectors sheet. Calculators allowed.',due:D(6),max:20}];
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
      {t:'mcq',p:'Which structure is found in plant cells only?',o:['Cell membrane','Cell wall','Nucleus','Cytoplasm'],a:1}]}];
  const submissions=[];const quizResults=[];
  students.forEach((s,i)=>{
    const fn=s.name.split(' ')[0].toLowerCase();
    if(s.id==='s1'){submissions.push({id:uid('sub'),asg:'a3',student:'s1',file:'why-we-read-aaliyah.docx',size:48211,at:D(-5)+'T19:42',status:'graded',score:16,feedback:'Strong reading of the final stanza. Quote more directly next time to support your second point.'});return;}
    submissions.push({id:uid('sub'),asg:'a3',student:s.id,file:'response-'+fn+'.docx',size:30000+Math.floor(r()*40000),at:D(-5)+'T20:1'+(i%10),status:'graded',score:10+Math.floor(r()*10),feedback:'Good effort.'});
    if(i<8){const g=i<3;submissions.push({id:uid('sub'),asg:'a1',student:s.id,file:'equations-'+fn+'.pdf',size:200000+Math.floor(r()*900000),at:D(-1)+'T1'+(i%10)+':2'+i,status:g?'graded':'submitted',score:g?12+Math.floor(r()*8):null,feedback:g?'Neat working. Check your signs in question 9.':''});}
    if(i>4&&i<10)submissions.push({id:uid('sub'),asg:'a4',student:s.id,file:'vectors-set-a-'+fn+'.jpg',size:900000+Math.floor(r()*1500000),at:D(-1)+'T21:0'+(i%10),status:'submitted',score:null,feedback:''});
    if(i<6)submissions.push({id:uid('sub'),asg:'a2',student:s.id,file:'plant-cell-'+fn+'.jpg',size:700000+Math.floor(r()*900000),at:D(-1)+'T08:1'+i,status:'submitted',score:null,feedback:''});
    quizResults.push({id:uid('qr'),quiz:'q1',student:s.id,score:2+Math.floor(r()*4),total:5,at:D(-1)});
    if(i%3!==0)quizResults.push({id:uid('qr'),quiz:'q2',student:s.id,score:1+Math.floor(r()*4),total:4,at:D(-1)});
  });
  const attendance=[];
  classes.forEach(k=>{const date=iso(addDays(lastMon,k.day-1));students.forEach(s=>{if(s.status!=='Active')return;const x=r();if(x<.86){const late=x>.78;const [h,m]=k.start.split(':').map(Number);const mm=m+(late?8+Math.floor(r()*9):-3+Math.floor(r()*6));attendance.push({key:k.id+'|'+date,student:s.id,time:clock(new Date(2000,0,1,h,mm)),late});}});});
  const announcements=[
    {id:'n1',by:'Sharon Ali-Persad',role:'Principal',course:'all',title:'Term 1 exam timetable is out',body:'The full timetable for end of term exams is in your Courses tab under each subject. Exams run online through this portal, with your camera on in Zoom.',at:D(-1)+'T16:05'},
    {id:'n2',by:'Kevon Baptiste',role:'Mathematics',course:'c-math',title:'Graph paper for Wednesday',body:'Please have graph paper and a sharp pencil ready for Wednesday\'s class. We start straight lines and gradients.',at:D(-2)+'T18:30'},
    {id:'n3',by:'Renee Mohammed',role:'Biology',course:'c-bio',title:'Lab video replaces Thursday practical',body:'The microscope practical moves to a recorded demo this week. Watch the lesson called "Cell structure up close" before class.',at:D(-3)+'T12:10'}];
  const active={};for(let i=1;i<=6;i++)active[D(-i)]=true;
  return {v:3,me:{student:'s1',teacher:'t1'},completed:{l1:true,l6:true,l9:true},progress:{l2:.42},lastLesson:'l2',active,
    trend:[58,63,61,67,70,68,74],attTrend:[88,91,86,93,89,92,90,94,87,91],
    teachers,students,courses,classes,assignments,quizzes,submissions,quizResults,attendance,recordings,announcements};
}
let S;
function load(){try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){S=null;}if(!S||S.v!==3)S=seed();save();}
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
const teacherCourses=()=>S.courses.filter(c=>c.teacher===tid());
const subFor=(asg,st)=>S.submissions.filter(x=>x.asg===asg&&x.student===st).sort((a,b)=>b.at.localeCompare(a.at))[0];
const quizRes=(q,st)=>S.quizResults.filter(x=>x.quiz===q&&x.student===st).sort((a,b)=>b.at.localeCompare(a.at))[0];
const sessionsOn=(date,filter)=>S.classes.filter(k=>k.day===date.getDay()&&(!filter||filter(k))).sort((a,b)=>a.start.localeCompare(b.start));
const attended=(key,st)=>S.attendance.find(a=>a.key===key&&a.student===st);
function nextSession(filter){const now=new Date();for(let i=0;i<8;i++){const d=addDays(today0(),i);for(const k of sessionsOn(d,filter)){const [h,m]=k.start.split(':').map(Number);const [eh,em]=k.end.split(':').map(Number);const st=new Date(d);st.setHours(h,m,0,0);const en=new Date(d);en.setHours(eh,em,0,0);if(en>now)return{k,date:d,start:st,live:st<=now};}}return null;}
function markActive(){const t=iso(new Date());if(!S.active[t]){S.active[t]=true;save();}}
function streakCount(){let n=0;let d=today0();if(!S.active[iso(d)])d=addDays(d,-1);while(S.active[iso(d)]){n++;d=addDays(d,-1);}return n;}

/* ---------- UI helpers ---------- */
let toastT;
function toast(msg,icon){const t=$('#toast');t.innerHTML=ic(icon||'check-circle','fill')+'<span>'+esc(msg)+'</span>';t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800);}
function modal(title,body){$('#modal-root').innerHTML=`<div class="modal-bg" data-act="close-modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-h"><h3>${esc(title)}</h3><button class="icon-btn" data-act="close-modal" aria-label="Close">${ic('x')}</button></div>${body}</div></div>`;const f=$('#modal-root input,#modal-root select');if(f&&matchMedia('(min-width:901px)').matches)f.focus();}
function closeModal(){$('#modal-root').innerHTML='';}
const statusBadge=s=>({graded:`<span class="badge ok">${ic('check-circle','fill')}Graded</span>`,submitted:`<span class="badge acc">${ic('paper-plane-tilt','fill')}Handed in</span>`,none:'<span class="badge">Not handed in</span>',late:`<span class="badge bad">${ic('warning','fill')}Overdue</span>`}[s]);
const fsize=b=>b>1e6?(b/1e6).toFixed(1)+' MB':Math.round(b/1e3)+' KB';
const ago=s=>{const d=new Date(s.length>10?s:s+'T12:00');const ms=new Date()-d;const days=Math.floor(ms/864e5);if(days<1){const h=Math.max(1,Math.floor(ms/36e5));return h+'h ago';}if(days===1)return'Yesterday';return days+' days ago';};
const ring=(p,size,stroke,label)=>{size=size||72;stroke=stroke||8;const r=(size-stroke)/2,c=2*Math.PI*r;return`<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle class="t" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}"/><circle class="f" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}"/></svg><b style="font-size:${Math.round(size/4.2)}px">${label!=null?label:p+'%'}</b></div>`;};
function areaChart(vals,labels,opt){
  opt=opt||{};const W=opt.w||560,H=opt.h||200,pl=opt.ticks&&!opt.ticks.length?6:34,pr=12,pt=26,pb=labels.some(Boolean)?26:6;const max=opt.max||100,min=opt.min!=null?opt.min:0;const col=opt.color||'var(--brand)';
  const x=i=>pl+(W-pl-pr)*(vals.length<2?0:i/(vals.length-1));const y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min));
  const pts=vals.map((v,i)=>[x(i),y(v)]);
  let d='M'+pts[0][0]+','+pts[0][1];for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];const cx=(x0+x1)/2;d+=` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;}
  const gid=uid('g');const ticks=opt.ticks||[min,(min+max)/2,max];const last=pts[pts.length-1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.aria||'Chart')}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
  <g class="grid">${ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text x="${pl-8}" y="${y(t)+4}" text-anchor="end">${t}${opt.unit||''}</text>`).join('')}</g>
  <path d="${d} L${last[0]},${H-pb} L${pts[0][0]},${H-pb} Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>
  ${labels.map((l,i)=>l?`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${esc(l)}</text>`:'').join('')}
  <circle cx="${last[0]}" cy="${last[1]}" r="6" fill="var(--card)" stroke="${col}" stroke-width="3"/>
  ${opt.noTag?'':`<g transform="translate(${Math.min(last[0],W-26)},${last[1]-14})"><rect x="-24" y="-20" width="48" height="22" rx="11" fill="${col}"/><text x="0" y="-5" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:11.5px">${vals[vals.length-1]}${opt.unit||''}</text></g>`}</svg>`;
}
const spark=(vals,col)=>{const W=96,H=36,mx=Math.max(...vals),mn=Math.min(...vals);const p=vals.map((v,i)=>`${(i/(vals.length-1))*W},${H-3-((v-mn)/((mx-mn)||1))*(H-6)}`).join(' ');return`<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${p}" fill="none" stroke="${col||'var(--s)'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;};
function donut(segs,size,label,sub){size=size||150;const r=size/2-14,c=2*Math.PI*r;let off=0;const tot=segs.reduce((a,s)=>a+s.v,0)||1;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="var(--sunk)" stroke-width="18" fill="none"/>${segs.map(s=>{const len=c*s.v/tot;const el=s.v?`<circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="${s.c}" stroke-width="18" stroke-dasharray="${Math.max(0,len-3)} ${c}" stroke-dashoffset="${-off}" fill="none"/>`:'';off+=len;return el;}).join('')}</svg><b style="font-size:${size/5.5}px;line-height:1.05;display:grid;place-content:center;text-align:center">${label}<small style="display:block;font:600 11.5px var(--body);color:var(--muted);letter-spacing:0">${sub||''}</small></b></div>`;}
const cdBoxes=t=>`<div class="count-down" data-cd="${t}"><div><b data-u="h">00</b><span>hours</span></div><div><b data-u="m">00</b><span>minutes</span></div><div><b data-u="s">00</b><span>seconds</span></div></div>`;
function tickCountdowns(){document.querySelectorAll('[data-cd]').forEach(el=>{const ms=Math.max(0,+el.dataset.cd-Date.now());const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);const set=(u,v)=>{const b=el.querySelector(`[data-u=${u}]`);if(b)b.textContent=String(v).padStart(2,'0');};set('h',h);set('m',m);set('s',s);});}
setInterval(tickCountdowns,1000);

/* ---------- Navigation ---------- */
const NAV={
  s:{label:'Student',user:()=>student(sid()).name,sub:'Form 4B',items:[
    {k:'home',t:'Home',i:'house'},{k:'courses',t:'Courses',i:'books'},{k:'tasks',t:'Tasks',i:'check-square-offset',count:()=>studentTasks().filter(x=>!x.done).length},{k:'grades',t:'Grades',i:'chart-line-up'},{k:'timetable',t:'Timetable',i:'calendar-dots'},{k:'news',t:'Announcements',i:'megaphone-simple'}],bottom:['home','courses','tasks','grades']},
  t:{label:'Teacher',user:()=>teacher(tid()).name,sub:'Mathematics',items:[
    {k:'home',t:'Today',i:'sun-horizon'},{k:'timetable',t:'Timetable',i:'calendar-dots'},{k:'marking',t:'Marking',i:'pen-nib',count:()=>toMark().length},{k:'attendance',t:'Attendance',i:'user-check'},{k:'gradebook',t:'Gradebook',i:'table'},{k:'quizzes',t:'Quizzes',i:'list-checks'},{k:'news',t:'Announcements',i:'megaphone-simple'}],bottom:['home','timetable','marking','attendance']},
  a:{label:'Admin',user:()=>'Sharon Ali-Persad',sub:'Principal',items:[
    {k:'home',t:'Overview',i:'squares-four'},{k:'students',t:'Students',i:'student'},{k:'teachers',t:'Teachers',i:'chalkboard-teacher'},{k:'classes',t:'Classes',i:'calendar-dots'},{k:'courses',t:'Courses',i:'books'}],bottom:['home','students','teachers','classes']}};
const markEl=()=>`<span class="mark" aria-hidden="true">P</span>`;
const crumb=(...parts)=>parts.map((p,i)=>i<parts.length-1?`<a href="${p[1]}">${esc(p[0])}</a>${ic('caret-right')}`:`<b>${esc(p[0])}</b>`).join('');
function sidePromo(role){
  if(role==='s'){const n=streakCount();return`<div class="side-promo"><div class="flame">${ic('fire','fill')}</div><b>${n} day streak</b><span>Do one lesson or quiz today to keep it going.</span></div>`;}
  if(role==='t'){const m=toMark().length;return`<div class="side-promo"><div class="flame" style="background:linear-gradient(150deg,#E66A92,#B53260)">${ic('pen-nib','fill')}</div><b>${m} to mark</b><span>Students see marks the moment you save.</span></div>`;}
  return`<div class="side-promo"><div class="flame" style="background:linear-gradient(150deg,#5B7BF0,#2F49B8)">${ic('chart-line-up','fill')}</div><b>${S.attTrend[S.attTrend.length-1]}% attendance</b><span>Across all classes last week.</span></div>`;
}
function shell(role,page,crumbs,html){
  const cfg=NAV[role];const isDark=document.documentElement.dataset.theme==='dark';const name=cfg.user();
  const navA=it=>{const c=it.count&&it.count();const on=page===it.k;return`<a href="#/${role}/${it.k}" class="${on?'on':''}">${ic(it.i,on?'fill':'')}<span>${it.t}</span>${c?`<span class="count">${c}</span>`:''}</a>`;};
  const more=cfg.items.filter(i=>!cfg.bottom.includes(i.k));const moreOn=more.some(i=>i.k===page);
  return `<div class="app">
  <aside class="side" aria-label="Main navigation">
    <a class="brand" href="#/">${markEl()}<span>Poui Academy<small>${cfg.label} portal</small></span></a>
    <nav class="nav">${cfg.items.map(navA).join('')}</nav>
    ${sidePromo(role)}
    <div class="side-foot">
      <a href="#" data-act="theme">${ic(isDark?'sun':'moon')}<span>${isDark?'Light mode':'Dark mode'}</span></a>
      <a href="#/login">${ic('arrows-left-right')}<span>Switch role</span></a>
      <a href="#" data-act="reset">${ic('arrow-counter-clockwise')}<span>Reset demo data</span></a>
    </div>
  </aside>
  <div class="main">
    <header class="topbar">
      <a class="m-brand" href="#/${role}/home">${markEl()}<span>Poui</span></a>
      <div class="crumbs">${crumbs}</div>
      <div class="search" role="search">${ic('magnifying-glass')}<span>Search lessons, people</span></div>
      <button class="icon-btn" data-act="theme" aria-label="Toggle dark mode">${ic(isDark?'sun':'moon')}</button>
      <a class="me-pill" href="#/login" title="Switch role">${av(name,'','s-none')}<div><b>${esc(name)}</b><span>${esc(cfg.label)}</span></div></a>
    </header>
    <main class="content" id="main">${html}</main>
  </div>
  <nav class="bnav" aria-label="Bottom navigation">
    ${cfg.bottom.map(k=>{const it=cfg.items.find(i=>i.k===k);const on=page===k;return`<a href="#/${role}/${k}" class="${on?'on':''}">${ic(it.i,on?'fill':'')}<span>${it.t}</span></a>`;}).join('')}
    <button data-act="sheet" class="${moreOn?'on':''}">${ic('dots-three-outline',moreOn?'fill':'')}<span>More</span></button>
  </nav>
  <div class="sheet-wrap" id="sheet"><div class="sheet-bg" data-act="sheet-close"></div><div class="sheet"><div class="grip"></div>
    <div class="me">${av(name,'lg','s-none')}<div><b>${esc(name)}</b><br><span>${esc(cfg.label)}, ${esc(cfg.sub)}</span></div></div>
    <nav class="nav">${more.map(navA).join('')}
      <a href="#" data-act="theme">${ic(isDark?'sun':'moon')}<span>${isDark?'Light mode':'Dark mode'}</span></a>
      <a href="#/login">${ic('arrows-left-right')}<span>Switch role</span></a>
      <a href="#" data-act="reset">${ic('arrow-counter-clockwise')}<span>Reset demo data</span></a>
    </nav></div></div>
  </div>`;
}

/* ---------- Landing ---------- */
function landing(){
  const n=nextSession();const c=n&&course(n.k.course);
  const words='Every lesson, quiz and Zoom class in one place, on the phone your students already own. Teachers mark faster. Students see their progress. The school runs calmer.'.split(' ');
  return `<div class="lp">
  <header class="lp-nav"><a class="brand" href="#/">${markEl()}<span>Poui Academy</span></a>
    <nav><a href="#features">Platform</a><a href="#subjects">Subjects</a><a href="#why">Why it works</a></nav>
    <div class="row" style="gap:6px"><button class="icon-btn" data-act="theme" aria-label="Toggle dark mode">${ic(document.documentElement.dataset.theme==='dark'?'sun':'moon')}</button><a class="btn primary" href="#/login">Open the demo ${isle()}</a></div></header>
  <div class="wrap">
  <section class="lp-hero">
    <div>
      <h1>School that fits in <span class="inline-pill" style="background-image:url(img/group.jpg)"></span> your pocket.</h1>
      <p>Lessons, quizzes, homework, grades and live Zoom classes for every student and teacher, built for budget Android phones.</p>
      <div class="row" style="flex-wrap:wrap"><a class="btn primary lg" href="#/login">Open the demo ${isle()}</a><a class="btn lg" href="#features">See the platform</a></div>
    </div>
    <div class="lp-art">
      <div class="photo sc" style="background-image:url(img/hero.jpg)"></div>
      ${c?`<div class="fl fl-1 ${sc(c.id)}"><div class="row" style="justify-content:space-between"><span class="badge sub">${ic('video-camera','fill')}Next class</span><b style="font-size:13px">${fmtTime(n.k.start)}</b></div><div style="margin-top:10px;font-weight:700">${esc(c.title)}, ${esc(n.k.form)}</div><div class="li-sub">${esc(teacher(n.k.teacher).name)}</div><a class="btn subj sm block" style="margin-top:12px" href="#/login">${ic('video-camera','fill')}Join on Zoom</a></div>`:''}
      <div class="fl fl-2"><span class="avatar" style="background:linear-gradient(150deg,#F7B149,#E2552F);color:#fff">${ic('fire','fill')}</span>6 day streak</div>
      <div class="fl fl-3"><div style="font-size:12.5px;opacity:.8">Term average</div><div class="num" style="font-size:26px">74%</div>${areaChart([58,63,61,67,70,68,74],['','','','','','',''],{w:200,h:64,min:50,max:80,ticks:[],color:'#EC7AA0',noTag:true})}</div>
    </div>
  </section>
  <div class="subj-rail" id="subjects">${S.courses.map(c=>`<span class="subj-pill ${sc(c.id)}"><span class="tile">${ic(c.icon,'fill')}</span>${esc(c.title)}</span>`).join('')}<span class="subj-pill s-none"><span class="tile">${ic('plus','fill')}</span>Any subject you teach</span></div>
  <section class="sec" id="features">
    <h2>Everything a school day needs, nothing it does not.</h2>
    <div class="lp-bento">
      <a class="lb big" href="#/login" style="background-image:url(img/teacher.jpg)"><h3 style="color:#fff;font-size:30px">Live classes on your own Zoom</h3><p>Every class gets a Join button. Attendance logs itself the moment a student taps it, and recordings sit right under the class.</p></a>
      <div class="lb wide tinted s-math"><span class="top-ic">${ic('list-checks','fill')}</span><h3>Quizzes that mark themselves</h3><p>Scores and correct answers appear the second a student submits, straight into the gradebook.</p></div>
      <div class="lb tinted s-bio"><span class="top-ic">${ic('fire','fill')}</span><h3>Streaks and badges</h3><p>Small wins that bring students back every day.</p></div>
      <div class="lb tinted s-eng"><span class="top-ic">${ic('chart-line-up','fill')}</span><h3>Progress you can see</h3><p>Charts for grades, attendance and course completion.</p></div>
    </div>
  </section>
  <section class="sec" id="why" style="padding-top:20px"><p class="scrub" id="scrub">${words.map(w=>`<span>${esc(w)} </span>`).join('')}</p></section>
  <section class="cta"><div><h2>Walk through all three portals in two minutes.</h2><p style="color:rgba(255,255,255,.8);margin-top:14px;max-width:46ch">Log in as a student, a teacher or the principal. Every button works with sample data.</p></div><a class="btn white lg" href="#/login">Open the demo ${isle()}</a></section>
  <footer class="lp-foot"><span>Poui Online Academy is a placeholder name for this demo.</span><span>Prototype by Portside Digital</span></footer>
  </div></div>`;
}
function login(){
  return `<div class="login"><div class="login-cap"><h2>Good to see you. <span class="inline-pill" style="background-image:url(img/group.jpg)"></span> Pick up where you left off.</h2><p>Lessons, homework and Zoom classes for Poui students, teachers and staff.</p></div>
  <div class="login-card">
    <a class="brand" href="#/" style="padding:0">${markEl()}<span>Poui Academy</span></a>
    <h1>Sign in</h1><p class="muted">Pick a role to explore. Each one is filled with sample data.</p>
    <div class="stack" style="gap:10px;margin-top:20px">
      ${[['s','student','Log in as Student','Aaliyah Ramdial, Form 4B','s-math'],['t','chalkboard-teacher','Log in as Teacher','Kevon Baptiste, Mathematics','s-amath'],['a','buildings','Log in as Admin','Sharon Ali-Persad, Principal','s-eng']].map(x=>`<a class="role-btn ${x[4]}" href="#/${x[0]}/home"><span class="tile">${ic(x[1],'fill')}</span><div><b>${x[2]}</b><span>${x[3]}</span></div><span class="go">${ic('arrow-right')}</span></a>`).join('')}
    </div>
    <div class="divider">or with your school account</div>
    <div class="stack" style="gap:12px">
      <div class="field"><label for="em">Email</label><input class="input" id="em" type="email" placeholder="name@poui.edu.tt" autocomplete="off"></div>
      <div class="field"><label for="pw">Password</label><input class="input" id="pw" type="password" placeholder="Password" autocomplete="off"></div>
      <button class="btn block" data-act="fake-login">Sign in</button>
      <p class="faint" style="font-size:12.5px;text-align:center">Email sign in is switched off in this demo. Use a role button above.</p>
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
function taskRow(t){
  const c=course(t.course)||{title:'',icon:'books',id:''};const d=dueLabel(t.due);
  const right=t.kind==='quiz'?(t.done?`<span class="badge ok">${t.res.score}/${t.res.total}</span>`:`<div class="when"><b>${d.t}</b>Quiz</div>`):(t.done?(t.status==='graded'?`<span class="badge ok">${t.sub.score}/20</span>`:statusBadge(t.status)):`<div class="when"><b>${d.t}</b>${d.c==='bad'?'Overdue':'Assignment'}</div>`);
  return `<a class="task ${sc(t.course)}" href="#/s/${t.kind==='quiz'?'quiz':'assignment'}/${t.id}"><span class="tile">${ic(t.kind==='quiz'?'list-checks':'file-arrow-up','duo')}</span><div class="li-main"><div class="li-title">${esc(t.title)}</div><div class="li-sub">${esc(c.title)}</div></div>${right}</a>`;
}
function annItem(n){const c=n.course!=='all'&&course(n.course);return`<article class="ann ${c?sc(c.id):'s-none'}"><span class="strip"></span><div><div class="ann-h">${av(n.by,'sm')}<b>${esc(n.by)}</b><span>${esc(n.role)}</span><span class="badge sub">${c?esc(c.title):'Whole school'}</span><span>${ago(n.at)}</span></div><h3>${esc(n.title)}</h3><p class="muted">${esc(n.body)}</p></div></article>`;}
function badgesFor(){
  const me=sid();const mods=S.courses.flatMap(c=>c.modules.map(m=>({c,m})));const modDone=mods.filter(x=>x.m.lessons.every(l=>S.completed[l.id]));
  const ace=S.quizzes.some(q=>{const r=quizRes(q.id,me);return r&&r.score/r.total>=.8;});
  return [{t:'First lesson',i:'play-circle',c:'s-math',on:Object.keys(S.completed).length>0},{t:modDone.length?'Module done':'Finish a module',i:'medal',c:'s-eng',on:modDone.length>0},{t:'Quiz ace',i:'lightning',c:'s-amath',on:ace},{t:'7 day streak',i:'fire',c:'s-none',on:streakCount()>=7}];
}
function weekDots(){const mon=weekMonday(today0());const t=iso(today0());return`<div class="week-dots">${[0,1,2,3,4,5,6].map(i=>{const k=iso(addDays(mon,i));return`<div class="${S.active[k]?'on':''} ${k===t?'today':''}"><i>${ic(S.active[k]?'fire':'circle','fill')}</i>${'MTWTFSS'[i]}</div>`;}).join('')}</div>`;}
let stripDay=null;
function sHome(){
  const me=student(sid());const n=nextSession();const tasks=studentTasks().filter(t=>!t.done);
  const all=S.courses.flatMap(allLessons);const overall=pct(all.filter(l=>S.completed[l.id]).length,all.length);
  const h=new Date().getHours();const greet=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
  const nc=n&&course(n.k.course);const rs=S.quizResults.filter(r=>r.student===sid());const qavg=rs.length?Math.round(rs.reduce((a,r)=>a+r.score/r.total*100,0)/rs.length):null;
  const f=findLesson(S.lastLesson)||findLesson('l2');const lp=S.completed[f.l.id]?100:Math.round((S.progress[f.l.id]||0)*100);
  const sd=schoolDay();const mon=weekMonday(sd);if(stripDay==null)stripDay=sd.getDay();const sel=addDays(mon,stripDay-1);
  const news=S.announcements.slice().sort((a,b)=>b.at.localeCompare(a.at)).slice(0,2);
  const gv=gradeTrend();const isToday=n&&iso(n.date)===iso(new Date());
  return `<div class="bento">
  <section class="hero c8 ${nc?sc(nc.id):'s-none'}"><div>
    <div class="eyebrow">${ic('sun-horizon')}${DAYS[new Date().getDay()]} ${new Date().getDate()} ${MON[new Date().getMonth()]}</div>
    <h1 style="margin-top:8px">${greet}, ${esc(me.name.split(' ')[0])}</h1>
    ${n?`<p style="margin-top:6px">${n.live?'Live now':'Next up'}: <b style="color:#fff">${esc(nc.title)}</b> with ${esc(teacher(n.k.teacher).name)}, ${isToday?'today':DAYS[n.date.getDay()]} at ${fmtTime(n.k.start)}</p>${n.live?'<div style="height:16px"></div>':cdBoxes(n.start.getTime())}
    <div class="row" style="flex-wrap:wrap">${joinBtn(n.k,n.date,'s','white lg')}<a class="btn glass lg" href="#/s/timetable">${ic('calendar-dots')}Timetable</a></div>`:'<p>No classes scheduled.</p>'}
    <div class="hero-stats"><span class="hs">${ic('play-circle','fill')}<span><b>${Object.keys(S.completed).length} lessons</b>completed</span></span><span class="hs">${ic('list-checks','fill')}<span><b>${qavg!=null?qavg+'%':'No quizzes'}</b>quiz average</span></span><span class="hs">${ic('check-square-offset','fill')}<span><b>${tasks.length} due</b>this week</span></span></div>
  </div><div class="hero-photo" style="background-image:url(img/group.jpg)"><span class="float-chip">${ic('fire','fill')}${streakCount()} day streak</span></div></section>
  <section class="card c4 streak"><div class="streak-top"><span class="flame-big">${ic('fire','fill')}</span><div><b>${streakCount()}</b><div class="muted" style="font-size:13px;font-weight:600">day streak</div></div><span style="margin-left:auto" class="badge acc">${overall}% done</span></div>
    ${weekDots()}
    <div class="label" style="margin:20px 0 10px">Badges</div><div class="badges">${badgesFor().map(b=>`<div class="bdg ${b.c} ${b.on?'':'locked'}"><span class="medal">${ic(b.on?b.i:'lock-simple','fill')}</span>${esc(b.t)}</div>`).join('')}</div>${(()=>{const n=streakCount();const goal=n<7?7:n<14?14:30;return`<div class="next-badge s-none"><div class="row" style="justify-content:space-between"><b>Next badge: ${goal} day streak</b><span class="li-sub">${goal-n} to go</span></div><div class="bar"><i style="width:${pct(n,goal)}%"></i></div></div>`;})()}</section>
  <a class="card resume c5 ${sc(f.c.id)}" href="#/s/lesson/${f.l.id}"><div class="thumb" style="background-image:url(https://i.ytimg.com/vi/${f.l.yt}/hqdefault.jpg)"><span class="play">${ic('play','fill')}</span><div class="t-meta"><span class="badge sub" style="background:rgba(255,255,255,.92)">${esc(f.c.title)}</span><span>${f.l.mins} min</span></div></div>
    <div class="card-b" style="padding-top:16px"><div class="li-sub">Continue where you left off</div><h3 style="font-size:19px;margin:4px 0 12px">${esc(f.l.title)}</h3><div class="row"><div class="bar" style="flex:1"><i style="width:${lp}%"></i></div><b style="font-size:13px">${lp}%</b></div></div></a>
  <section class="card c7"><div class="card-h"><h3>Due this week</h3><a class="link" href="#/s/tasks">All tasks ${ic('arrow-right')}</a></div><div class="card-b" style="padding:10px 10px 12px">${tasks.slice(0,4).map(taskRow).join('')||`<div class="empty"><span class="ill">${ic('confetti','duo')}</span><b>All caught up</b><span>Nothing due. Enjoy the break.</span></div>`}</div></section>
  <section class="card c7"><div class="card-h"><div><h3>Grade trend</h3><div class="li-sub">Weekly average this term</div></div><span class="badge ok">${ic('trend-up','fill')}${gv[gv.length-1]-gv[0]>=0?'+':''}${gv[gv.length-1]-gv[0]} points</span></div><div class="card-b">${areaChart(gv,gv.map((_,i)=>i===gv.length-1?'Now':'Wk '+(i+1)),{min:40,max:100,ticks:[40,70,100],unit:'%',aria:'Grade trend'})}</div></section>
  <section class="card c5"><div class="card-h"><h3>My courses</h3><a class="link" href="#/s/courses">Open ${ic('arrow-right')}</a></div><div class="card-b"><div class="rings">${S.courses.map(c=>`<a class="ring-cell ${sc(c.id)}" href="#/s/course/${c.id}">${ring(courseProgress(c),58,7)}<div style="min-width:0"><b class="t">${esc(c.title)}</b><span>${allLessons(c).filter(l=>S.completed[l.id]).length}/${allLessons(c).length} lessons</span></div></a>`).join('')}</div></div></section>
  <section class="card c8"><div class="card-h"><h3>This week</h3><a class="link" href="#/s/timetable">Full timetable ${ic('arrow-right')}</a></div><div class="card-b">${weekStrip(mon,'s')}<div class="blocks">${dayBlocks(sel,'s')}</div></div></section>
  <section class="card c4"><div class="card-h"><h3>Announcements</h3><a class="link" href="#/s/news">All ${ic('arrow-right')}</a></div><div style="padding-bottom:6px">${news.map(annItem).join('')}</div></section>
  </div>`;
}
function weekStrip(mon,role){return`<div class="wstrip">${[1,2,3,4,5].map(d=>{const date=addDays(mon,d-1);const ks=sessionsOn(date,role==='t'?k=>k.teacher===tid():null);return`<button class="wday ${d===stripDay?'on':''}" data-act="strip" data-d="${d}"><small>${DAYS[d].slice(0,3)}</small><b>${date.getDate()}</b><span class="dots">${ks.map(k=>`<i class="${sc(k.course)}"></i>`).join('')}</span></button>`;}).join('')}</div>`;}
function dayBlocks(date,role){const ks=sessionsOn(date,role==='t'?k=>k.teacher===tid():null);if(!ks.length)return`<div class="empty"><span class="ill">${ic('coffee','duo')}</span><span>No classes on this day.</span></div>`;
  return ks.map(k=>{const c=course(k.course);const key=k.id+'|'+iso(date);const a=role==='s'&&attended(key,sid());const rec=S.recordings[key];
  return`<div class="block ${sc(k.course)}"><div class="tm">${fmtTime(k.start)}<span>${fmtTime(k.end)}</span></div><div style="min-width:0"><b>${esc(c.title)}</b><div class="li-sub">${role==='s'?esc(teacher(k.teacher).name):esc(k.form)}${a?` · <span style="color:var(--ok);font-weight:600">Joined ${esc(a.time)}</span>`:''}</div></div><div class="block-actions">${rec?`<a class="btn sm" href="${esc(rec)}" target="_blank" rel="noopener">${ic('play-circle')}Recording</a>`:''}${joinBtn(k,date,role,'sm')}</div></div>`;}).join('');}
function joinBtn(k,date,role,cls){const key=k.id+'|'+iso(date);const a=role==='s'&&attended(key,sid());const white=cls&&cls.includes('white');
  return `<a class="btn ${a&&!white?'':(white?'':'subj')} ${cls||''} ${sc(k.course)}" href="${esc(k.zoom)}" target="_blank" rel="noopener" data-act="join" data-key="${key}" data-role="${role}">${ic('video-camera','fill')}${a?'Rejoin':'Join on Zoom'}</a>`;}
function gradeTrend(){const me=sid();const items=[];S.quizResults.filter(r=>r.student===me).forEach(r=>items.push(r.score/r.total*100));S.submissions.filter(s=>s.student===me&&s.status==='graded').forEach(s=>items.push(s.score/20*100));const now=items.length?Math.round(items.reduce((a,b)=>a+b,0)/items.length):S.trend[S.trend.length-1];return[...S.trend,now];}
let courseTab='all';
function sCourses(){
  const list=S.courses.filter(c=>{const p=courseProgress(c);return courseTab==='all'||(courseTab==='done'?p===100:p<100);});
  return `<div class="page-h"><div><h1>My courses</h1><p>Form 4B · ${S.courses.length} subjects this term</p></div><div class="tabs">${[['all','All'],['prog','In progress'],['done','Completed']].map(t=>`<button class="tab ${courseTab===t[0]?'on':''}" data-act="ctab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div></div>
  <div class="course-grid">${list.map(courseCard).join('')||`<div class="card empty"><span class="ill">${ic('books','duo')}</span><span>No courses here yet.</span></div>`}</div>`;
}
function courseCard(c){const p=courseProgress(c);const ls=allLessons(c);const t=teacher(c.teacher);const next=ls.find(l=>!S.completed[l.id]);
  return `<a class="card ccard ${sc(c.id)}" href="#/s/course/${c.id}"><div class="ccover"><div class="img" style="background-image:url(${cover(c)})"></div><div class="top"><span class="chip">${ic(c.icon,'fill')}${esc(c.form)}</span><span class="chip">${ls.length} lessons</span></div><h3>${esc(c.title)}</h3></div>
  <div class="cbody"><div class="cmeta">${av(t.name,'',sc(c.id))}<div class="t"><b>${esc(t.name)}</b><span>${next?'Next: '+esc(next.title):'All lessons done'}</span></div>${ring(p,58,7)}</div>
  <div class="cfacts"><span>${ic('stack')}${c.modules.length} module${c.modules.length>1?'s':''}</span><span>${ic('check-circle')}${ls.filter(l=>S.completed[l.id]).length} done</span><span>${ic('clock')}${ls.reduce((a,l)=>a+l.mins,0)} min</span></div></div></a>`;}
function sCourse(id){
  const c=course(id);if(!c)return notFound();const p=courseProgress(c);const next=allLessons(c).find(l=>!S.completed[l.id]);
  const items=studentTasks().filter(t=>t.course===id);
  return `<div class="${sc(c.id)}"><section class="cbanner" style="background-image:url(${cover(c)})"><span class="badge" style="background:rgba(255,255,255,.9);color:var(--s);width:max-content">${ic(c.icon,'fill')}${esc(c.form)}</span><h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p>
    <div class="row" style="flex-wrap:wrap;gap:14px"><span class="row" style="gap:10px">${av(teacher(c.teacher).name,'','s-none')}<span>${esc(teacher(c.teacher).name)}</span></span><span class="hs" style="padding:6px 14px">${p}% complete</span>${next?`<a class="btn white" href="#/s/lesson/${next.id}">${ic('play','fill')}Continue: ${esc(next.title)}</a>`:`<span class="badge ok">${ic('medal','fill')}Course complete</span>`}</div></section>
  <div class="bento"><div class="c8 stack">${c.modules.map((m,mi)=>{const done=m.lessons.filter(l=>S.completed[l.id]).length;const all=done===m.lessons.length;return`<section class="card module"><div class="module-h"><span class="tile">${ic(all?'medal':'stack','fill')}</span><div style="flex:1"><h3>Module ${mi+1}: ${esc(m.title)}</h3><div class="li-sub">${done} of ${m.lessons.length} lessons${all?' · badge earned':''}</div></div>${ring(pct(done,m.lessons.length),46,6)}</div>
    ${m.lessons.map(l=>`<a class="lesson-row" href="#/s/lesson/${l.id}"><span class="check ${S.completed[l.id]?'done':''}">${ic('check','fill')}</span><div class="li-main"><div class="li-title">${esc(l.title)}</div><div class="li-sub">Video · ${l.mins} min · Notes PDF</div></div>${ic('caret-right')}</a>`).join('')}</section>`;}).join('')}</div>
  <section class="card c4"><div class="card-h"><h3>Quizzes and work</h3></div><div class="card-b" style="padding:10px">${items.map(taskRow).join('')||`<div class="empty"><span class="ill">${ic('tray','duo')}</span><span>Nothing set yet.</span></div>`}</div></section></div></div>`;
}
function sLesson(id){
  const f=findLesson(id);if(!f)return notFound();const {c,m,l}=f;const ls=allLessons(c);const i=ls.indexOf(l);const next=ls[i+1];const done=!!S.completed[l.id];
  if(S.lastLesson!==l.id){S.lastLesson=l.id;save();}
  return `<div class="lesson-layout ${sc(c.id)}"><div>
    <div class="video" id="vid"><button class="poster" data-act="play" data-yt="${l.yt}" data-id="${l.id}" style="background-image:url(https://i.ytimg.com/vi/${l.yt}/hqdefault.jpg)" aria-label="Play video: ${esc(l.title)}"><span>${ic('play','fill')}</span></button></div>
    <div class="lesson-bar"><div><div class="li-sub">${esc(c.title)} · ${esc(m.title)}</div><h1 style="font-size:28px;margin-top:4px">${esc(l.title)}</h1></div>
      <div class="row"><button class="btn ${done?'':'subj'}" data-act="complete" data-id="${l.id}">${ic(done?'check-circle':'circle',done?'fill':'')}${done?'Completed':'Mark complete'}</button>${next?`<a class="btn" href="#/s/lesson/${next.id}">Next ${isle('arrow-right')}</a>`:''}</div></div>
    <p class="prose muted">${esc(l.summary)}</p>
    <a class="file" href="${l.pdf}" download style="margin-top:18px;max-width:460px"><span class="tile">${ic('file-pdf','duo')}</span><div class="li-main"><div class="li-title">Lesson notes</div><div class="li-sub">PDF · opens offline</div></div>${ic('download-simple')}</a>
  </div>
  <aside class="card"><div class="card-h"><h3>${esc(c.title)}</h3>${ring(courseProgress(c),46,6)}</div>
    <div style="padding:10px 0 8px">${c.modules.map(mm=>`<div class="li-sub" style="padding:10px 22px 4px;font-weight:600">${esc(mm.title)}</div>${mm.lessons.map(x=>`<a class="lesson-row" href="#/s/lesson/${x.id}" style="border-top:0;${x.id===l.id?'background:var(--s-soft)':''}"><span class="check ${S.completed[x.id]?'done':''}">${ic('check','fill')}</span><div class="li-main"><div class="li-title" style="font-size:14px">${esc(x.title)}</div></div><span class="faint" style="font-size:12px">${x.mins}m</span></a>`).join('')}`).join('')}</div></aside></div>`;
}
function sTasks(){
  const ts=studentTasks();const todo=ts.filter(t=>!t.done),done=ts.filter(t=>t.done);
  return `<div class="page-h"><div><h1>Tasks</h1><p>${todo.length} to do · ${done.length} finished</p></div></div>
  <div class="bento"><section class="card c7"><div class="card-h"><h3>To do</h3><span class="badge acc">${todo.length}</span></div><div class="card-b" style="padding:10px">${todo.map(taskRow).join('')||`<div class="empty"><span class="ill">${ic('confetti','duo')}</span><b>All done</b></div>`}</div></section>
  <section class="card c5"><div class="card-h"><h3>Finished</h3><span class="badge ok">${done.length}</span></div><div class="card-b" style="padding:10px">${done.map(taskRow).join('')||`<div class="empty"><span class="ill">${ic('tray','duo')}</span><span>Finished work shows up here.</span></div>`}</div></section></div>`;
}
let quizDraft={};
function sQuiz(id){
  const q=S.quizzes.find(x=>x.id===id);if(!q)return notFound();const c=course(q.course);const res=quizRes(q.id,sid());const review=res&&res.answers;const dr=quizDraft[id]||{};
  const head=`<div class="page-h"><div><div class="li-sub">${esc(c.title)} · Quiz</div><h1>${esc(q.title)}</h1><p>${q.qs.length} questions · about ${q.mins} minutes · marked automatically</p></div>${res?`<button class="btn" data-act="retake" data-id="${q.id}">${ic('arrow-counter-clockwise')}Retake (demo)</button>`:`<span class="badge ${dueLabel(q.due).c}">${dueLabel(q.due).t}</span>`}</div>`;
  const P=res?pct(res.score,res.total):0;
  const resCard=res?`<section class="card result" style="margin-bottom:20px">${ring(P,110,12,res.score+'/'+res.total)}<div><h2>${P>=80?'Excellent work':P>=50?'Passed':'Keep practising'}</h2><p class="muted" style="margin-top:6px">${P}% · saved to your grades${review?'. Green shows the right answer.':''}</p>${P>=80?`<span class="badge ok" style="margin-top:10px">${ic('lightning','fill')}Quiz ace badge</span>`:''}</div></section>`:'';
  if(res&&!review)return `<div class="${sc(c.id)}">${head}${resCard}</div>`;
  return `<div class="${sc(c.id)}">${head}${resCard}${review?'':`<div class="qhead"><div class="qsteps">${q.qs.map((_,i)=>`<i class="${dr[i]!=null?'on':''}"></i>`).join('')}</div><span class="muted" id="qcount" style="font-size:13.5px;font-weight:600">${Object.keys(dr).length} of ${q.qs.length}</span></div>`}
  <form class="card" data-form="quiz" data-id="${q.id}">${q.qs.map((qq,i)=>`<fieldset class="q" style="border:0;margin:0"><h4><span class="n">${i+1}</span>${esc(qq.p)}</h4><div class="opts">${qq.o.map((o,j)=>{let cls='',mk='';if(review){if(j===qq.a){cls='right';mk=ic('check-circle','fill');}else if(review[i]===j){cls='wrong';mk=ic('x-circle','fill');}}else if(dr[i]===j)cls='sel';return`<label class="opt ${cls}"><input type="radio" name="q${i}" value="${j}" ${review?'disabled':''} ${(review?review[i]:dr[i])===j?'checked':''}><span class="key">${'ABCD'[j]}</span><span>${esc(o)}</span><span class="mk">${mk}</span></label>`;}).join('')}</div></fieldset>`).join('')}
  ${review?'':`<div style="padding:18px 22px;border-top:1px solid var(--line);display:flex;justify-content:flex-end"><button class="btn subj lg" type="submit">Submit answers ${isle('check')}</button></div>`}</form></div>`;
}
function sAssignment(id){
  const a=S.assignments.find(x=>x.id===id);if(!a)return notFound();const c=course(a.course);const sub=subFor(a.id,sid());const d=dueLabel(a.due);
  return `<div class="${sc(c.id)}"><div class="page-h"><div><div class="li-sub">${esc(c.title)} · Assignment</div><h1>${esc(a.title)}</h1><p>${esc(teacher(c.teacher).name)} · out of ${a.max}</p></div>${sub?statusBadge(sub.status):`<span class="badge ${d.c}">${d.c==='bad'?'Overdue':'Due '+d.t}</span>`}</div>
  <div class="bento"><div class="c7 stack">
    <section class="card"><div class="card-h"><h3>Instructions</h3></div><div class="card-b"><p class="prose">${esc(a.brief)}</p></div></section>
    <section class="card"><div class="card-h"><h3>Your work</h3></div><div class="card-b">
      ${sub?`<div class="file"><span class="tile">${ic(sub.file.endsWith('.pdf')?'file-pdf':/jpe?g|png/i.test(sub.file)?'file-image':'file-text','duo')}</span><div class="li-main"><div class="li-title">${esc(sub.file)}</div><div class="li-sub">${fsize(sub.size)} · handed in ${ago(sub.at)}</div></div></div>${sub.status==='graded'?'':`<button class="btn sm" style="margin-top:12px" data-act="pick-file">${ic('arrows-clockwise')}Replace file</button>`}`:
      `<label class="drop" data-act="pick-file" tabindex="0"><span class="tile">${ic('upload-simple','duo')}</span><b style="color:var(--ink)">Choose a file to hand in</b><span style="font-size:13px">Photo, PDF or Word document, up to 20 MB</span></label>`}
      <input type="file" id="filepick" data-id="${a.id}" accept="image/*,.pdf,.doc,.docx" hidden></div></section></div>
    <section class="card c5"><div class="card-h"><h3>Mark and feedback</h3></div><div class="card-b">${sub&&sub.status==='graded'?`<div class="row" style="gap:18px">${ring(pct(sub.score,a.max),96,11,sub.score+'/'+a.max)}<div><b style="font-size:18px">${pct(sub.score,a.max)}%</b><div class="li-sub">Marked by ${esc(teacher(c.teacher).name)}</div></div></div><p style="margin-top:16px;padding:14px;border-radius:16px;background:var(--s-soft)">${esc(sub.feedback)}</p>`:`<div class="empty"><span class="ill">${ic('hourglass-medium','duo')}</span><span>${sub?'Waiting for your teacher to mark this.':'Hand in your work to get a mark.'}</span></div>`}</div></section></div></div>`;
}
function sGrades(){
  const me=sid();
  const rows=S.courses.map(c=>{const items=[];S.quizzes.filter(q=>q.course===c.id).forEach(q=>{const r=quizRes(q.id,me);items.push({t:q.title,k:'Quiz',s:r?r.score:null,m:q.qs.length,h:'#/s/quiz/'+q.id});});S.assignments.filter(a=>a.course===c.id).forEach(a=>{const sb=subFor(a.id,me);items.push({t:a.title,k:'Assignment',s:sb&&sb.status==='graded'?sb.score:null,m:a.max,h:'#/s/assignment/'+a.id,pend:sb&&sb.status==='submitted'});});const g=items.filter(i=>i.s!=null);const avg=g.length?Math.round(g.reduce((x,i)=>x+i.s/i.m*100,0)/g.length):null;return{c,items,avg};});
  const marked=rows.filter(r=>r.avg!=null);const overall=marked.length?Math.round(marked.reduce((a,r)=>a+r.avg,0)/marked.length):0;const gv=gradeTrend();
  return `<div class="page-h"><div><h1>Grades</h1><p>Term 1 · updates the moment work is marked</p></div></div>
  <div class="bento"><section class="card c8"><div class="card-h"><div><h3>Term trend</h3><div class="li-sub">Weekly average across subjects</div></div></div><div class="card-b">${areaChart(gv,gv.map((_,i)=>i===gv.length-1?'Now':'Wk '+(i+1)),{min:40,max:100,ticks:[40,70,100],unit:'%'})}</div></section>
  <section class="card c4 s-none"><div class="card-h"><h3>Term average</h3></div><div class="card-b" style="display:grid;justify-items:center;gap:14px">${ring(overall,150,16)}<div class="legend" style="justify-content:center">${marked.map(r=>`<span class="${sc(r.c.id)}"><i></i>${esc(r.c.title)} ${r.avg}%</span>`).join('')}</div></div></section>
  ${rows.map(r=>`<section class="card c6 ${sc(r.c.id)}"><div class="card-h"><div class="row"><span class="tile">${ic(r.c.icon,'fill')}</span><h3>${esc(r.c.title)}</h3></div><span class="badge sub">${r.avg!=null?r.avg+'%':'No marks yet'}</span></div>
    <div class="card-b">${r.items.map(i=>`<a class="li" href="${i.h}"><div class="li-main"><div class="li-title">${esc(i.t)}</div><div class="li-sub">${i.k}</div>${i.s!=null?`<div class="bar" style="margin-top:8px"><i style="width:${pct(i.s,i.m)}%"></i></div>`:''}</div>${i.s!=null?`<b class="num" style="font-size:18px">${i.s}/${i.m}</b>`:i.pend?'<span class="badge acc">Being marked</span>':'<span class="badge">Not done</span>'}</a>`).join('')||'<div class="li-sub">No graded work yet.</div>'}</div></section>`).join('')}</div>`;
}
let ttSel=null;
function timetable(role){
  const sd=schoolDay();const mon=weekMonday(sd);const days=[1,2,3,4,5].map(d=>addDays(mon,d-1));
  const filt=role==='t'?k=>k.teacher===tid():null;
  const all=days.flatMap(d=>sessionsOn(d,filt).map(k=>({k,d})));
  if(!ttSel||!all.some(x=>x.k.id+'|'+iso(x.d)===ttSel)){const f=all.find(x=>iso(x.d)===iso(sd))||all[0];ttSel=f?f.k.id+'|'+iso(f.d):null;}
  if(stripDay==null)stripDay=sd.getDay();
  const H0=8,H1=15,PX=72;const top=t=>{const [h,m]=t.split(':').map(Number);return(h-H0)*PX+m*PX/60;};
  const selx=all.find(x=>x.k.id+'|'+iso(x.d)===ttSel);
  return `<div class="page-h"><div><h1>Timetable</h1><p>Week of ${fmtDate(iso(mon))} · ${role==='t'?'tap a class to start it or post the recording':'tap Join and your attendance is recorded'}</p></div><div class="legend">${S.courses.filter(c=>!filt||c.teacher===tid()).map(c=>`<span class="${sc(c.id)}"><i></i>${esc(c.title)}</span>`).join('')}</div></div>
  <div class="tt-layout"><section class="card" style="padding:20px">
    <div class="tgrid"><div></div>${days.map(d=>`<div class="hcell ${iso(d)===iso(sd)?'today':''}"><span>${DAYS[d.getDay()].slice(0,3)}</span><b>${d.getDate()}</b></div>`).join('')}
      <div class="taxis" style="height:${(H1-H0)*PX}px">${Array.from({length:H1-H0+1},(_,i)=>`<span style="top:${i*PX}px">${(H0+i)%12||12}${H0+i>=12?'pm':'am'}</span>`).join('')}</div>
      ${days.map(d=>`<div class="tcol" style="height:${(H1-H0)*PX}px">${sessionsOn(d,filt).map(k=>{const key=k.id+'|'+iso(d);const a=role==='s'&&attended(key,sid());return`<button class="tblock ${sc(k.course)} ${key===ttSel?'sel':''}" data-act="ttsel" data-key="${key}" style="top:${top(k.start)}px;height:${top(k.end)-top(k.start)-4}px"><span class="t">${fmtTime(k.start)}</span><b>${esc(course(k.course).title.replace('Additional Mathematics','Add. Maths'))}</b>${a?`<span class="j">${ic('check','fill')}</span>`:''}</button>`;}).join('')}</div>`).join('')}
    </div>
    <div class="tt-mobile">${weekStrip(mon,role)}<div class="blocks">${dayBlocks(addDays(mon,stripDay-1),role)}</div></div>
  </section>
  <aside class="tt-detail">${selx?sessionDetail(selx.k,selx.d,role):''}</aside></div>`;
}
function sessionDetail(k,d,role){const c=course(k.course);const key=k.id+'|'+iso(d);const rec=S.recordings[key];const a=role==='s'&&attended(key,sid());const present=S.attendance.filter(x=>x.key===key);
  return `<section class="card ${sc(k.course)}" style="overflow:hidden"><div style="height:110px;background:url(${cover(c)}) center/cover;position:relative;border-radius:22px 22px 0 0"><div style="position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--s) 80%,#000))"></div><span class="badge" style="position:absolute;left:16px;bottom:14px;background:rgba(255,255,255,.92);color:var(--s)">${DAYS[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</span></div>
  <div class="card-b stack" style="gap:14px"><div><h3 style="font-size:21px">${esc(c.title)}</h3><div class="li-sub">${fmtTime(k.start)} to ${fmtTime(k.end)} · ${role==='s'?esc(teacher(k.teacher).name):esc(k.form)}</div></div>
  ${role==='t'?`<div class="row"><div class="stack-av">${S.students.filter(s=>present.some(p=>p.student===s.id)).slice(0,5).map(s=>av(s.name,'sm')).join('')}</div><span class="li-sub">${present.length} joined so far</span></div>`:a?`<span class="badge ok">${ic('check-circle','fill')}Joined at ${esc(a.time)}</span>`:''}
  ${joinBtn(k,d,role,'block lg')}
  ${role==='t'?`<form class="field" data-form="rec" data-key="${key}"><label for="rec-url">Zoom recording link</label><div class="row"><input class="input" id="rec-url" name="url" type="url" placeholder="https://zoom.us/rec/..." value="${esc(rec||'')}"><button class="btn" type="submit">Save</button></div><span class="help">Students see a Watch recording button under this class.</span></form>`:rec?`<a class="btn block" href="${esc(rec)}" target="_blank" rel="noopener">${ic('play-circle')}Watch recording</a>`:'<span class="help">The recording appears here after class.</span>'}</div></section>`;}
function news(role){
  const canPost=role==='t'||role==='a';const list=S.announcements.slice().sort((a,b)=>b.at.localeCompare(a.at));
  return `<div class="page-h"><div><h1>Announcements</h1><p>${role==='s'?'From your school and your teachers.':'Post to one class or the whole school.'}</p></div></div>
  <div class="bento"><section class="card ${canPost?'c7':'c12'}">${list.map(annItem).join('')||`<div class="empty"><span class="ill">${ic('megaphone-simple','duo')}</span><span>No announcements yet.</span></div>`}</section>
  ${canPost?`<form class="card c5" data-form="news"><div class="card-h"><h3>New announcement</h3></div><div class="card-b stack" style="gap:14px">
    <div class="field"><label for="n-to">Send to</label><select class="select" id="n-to" name="to"><option value="all">Whole school</option>${(role==='t'?teacherCourses():S.courses).map(c=>`<option value="${c.id}">${esc(c.title)}, ${esc(c.form)}</option>`).join('')}</select></div>
    <div class="field"><label for="n-t">Title</label><input class="input" id="n-t" name="title" required maxlength="80" placeholder="For example: No class on Friday"></div>
    <div class="field"><label for="n-b">Message</label><textarea class="textarea" id="n-b" name="body" required placeholder="What do students need to know?"></textarea><span class="help">Students see this on their home screen straight away.</span></div>
    <button class="btn primary" type="submit">${ic('paper-plane-tilt','fill')}Post announcement</button></div></form>`:''}</div>`;
}

/* ---------- Teacher ---------- */
const toMark=()=>S.submissions.filter(s=>s.status==='submitted'&&teacherCourses().some(c=>c.id===(S.assignments.find(a=>a.id===s.asg)||{}).course));
function classAverages(){const out=[];teacherCourses().forEach(c=>{S.quizzes.filter(q=>q.course===c.id).forEach(q=>{const rs=S.quizResults.filter(r=>r.quiz===q.id);if(rs.length)out.push({t:q.title,c:c.id,v:Math.round(rs.reduce((a,r)=>a+r.score/r.total*100,0)/rs.length)});});S.assignments.filter(a=>a.course===c.id).forEach(a=>{const gs=S.submissions.filter(s=>s.asg===a.id&&s.status==='graded');if(gs.length)out.push({t:a.title,c:c.id,v:Math.round(gs.reduce((x,s)=>x+s.score/a.max*100,0)/gs.length)});});});return out;}
function tHome(){
  const t=teacher(tid());const n=nextSession(k=>k.teacher===tid());const nc=n&&course(n.k.course);const marks=toMark();
  const sd=schoolDay();const mon=weekMonday(sd);if(stripDay==null)stripDay=sd.getDay();
  const lastMon=addDays(mon,-7);const mineLast=S.classes.filter(k=>k.teacher===tid());const roster=S.students.filter(s=>s.status==='Active');
  const pres=S.attendance.filter(a=>mineLast.some(k=>a.key===k.id+'|'+iso(addDays(lastMon,k.day-1))));const late=pres.filter(a=>a.late).length;const exp=mineLast.length*roster.length;
  const avgs=classAverages();const mx=Math.max(...avgs.map(a=>a.v),1);const classAvg=avgs.length?Math.round(avgs.reduce((a,b)=>a+b.v,0)/avgs.length):0;
  const h=new Date().getHours();const isToday=n&&iso(n.date)===iso(new Date());
  return `<div class="bento">
  <section class="hero c8 ${nc?sc(nc.id):'s-none'}"><div>
    <div class="eyebrow">${ic('chalkboard-teacher')}${esc(t.subjects)}</div>
    <h1 style="margin-top:8px">${h<12?'Good morning':h<17?'Good afternoon':'Good evening'}, ${esc(t.name.split(' ')[0])}</h1>
    ${n?`<p style="margin-top:6px">${n.live?'Live now':'Your next class'}: <b style="color:#fff">${esc(nc.title)}, ${esc(n.k.form)}</b>, ${isToday?'today':DAYS[n.date.getDay()]} at ${fmtTime(n.k.start)}</p>${n.live?'<div style="height:16px"></div>':cdBoxes(n.start.getTime())}
    <div class="row" style="flex-wrap:wrap">${joinBtn(n.k,n.date,'t','white lg')}<a class="btn glass lg" href="#/t/quiz-new">${ic('plus')}New quiz</a></div>`:''}
    <div class="hero-stats"><span class="hs">${ic('users-three','fill')}<span><b>${roster.length} students</b>Form 4B</span></span><span class="hs">${ic('pen-nib','fill')}<span><b>${marks.length} to mark</b>handed in</span></span></div>
  </div><div class="hero-photo" style="background-image:url(img/teacher.jpg)"><span class="float-chip">${ic('user-check','fill')}${pct(pres.length,exp)}% attended</span></div></section>
  <section class="card c4"><div class="card-h"><h3>Class pulse</h3><span class="li-sub">Last week</span></div><div class="card-b donut-wrap" style="justify-content:center">${donut([{v:pres.length-late,c:'var(--ok)'},{v:late,c:'var(--warn)'},{v:Math.max(0,exp-pres.length),c:'var(--bad)'}],150,pct(pres.length,exp)+'%','attended')}<div class="legend" style="display:grid;gap:8px"><span><i style="background:var(--ok)"></i>On time ${pres.length-late}</span><span><i style="background:var(--warn)"></i>Late ${late}</span><span><i style="background:var(--bad)"></i>Absent ${Math.max(0,exp-pres.length)}</span></div><div class="pulse-rows">${mineLast.map(k=>{const key=k.id+'|'+iso(addDays(lastMon,k.day-1));const n=S.attendance.filter(a=>a.key===key).length;return`<div class="${sc(k.course)}"><div class="row"><span>${DAYS[k.day].slice(0,3)} ${fmtTime(k.start)}, ${esc(course(k.course).title.replace('Additional Mathematics','Add. Maths'))}</span><b>${pct(n,roster.length)}%</b></div><div class="bar"><i style="width:${pct(n,roster.length)}%"></i></div></div>`;}).join('')}</div></div></section>
  <div class="c12 kpis">
    <a class="card kpi fill s-none" href="#/t/marking"><div class="k"><span class="tile">${ic('pen-nib','fill')}</span>To mark</div><div class="v">${marks.length}</div><div class="d">submissions waiting</div></a>
    <div class="card kpi s-math"><div class="k"><span class="tile">${ic('chart-bar','fill')}</span>Class average</div><div class="v">${classAvg}%</div><div class="d">across ${avgs.length} assessments</div>${avgs.length>1?spark(avgs.map(a=>a.v)):''}</div>
    <div class="card kpi s-bio"><div class="k"><span class="tile">${ic('user-check','fill')}</span>Attendance</div><div class="v">${pct(pres.length,exp)}%</div><div class="d">last week, your classes</div>${spark(S.attTrend)}</div>
    <a class="card kpi s-eng" href="#/t/quizzes"><div class="k"><span class="tile">${ic('list-checks','fill')}</span>Quizzes live</div><div class="v">${S.quizzes.filter(q=>teacherCourses().some(c=>c.id===q.course)).length}</div><div class="d">auto-marked</div></a>
  </div>
  <section class="card c7"><div class="card-h"><div><h3>Class average by assessment</h3><div class="li-sub">Highest bar is solid</div></div><a class="link" href="#/t/gradebook">Gradebook ${ic('arrow-right')}</a></div><div class="card-b"><div class="cols">${avgs.map(a=>`<div class="c ${sc(a.c)}"><em>${a.v}%</em><div class="b ${a.v===mx?'hi':''}" style="height:${Math.max(6,a.v*.78)}%"></div><span title="${esc(a.t)}">${esc(a.t.split(' ')[0])}</span></div>`).join('')||'<div class="li-sub">No marks yet.</div>'}</div></div></section>
  <section class="card c5"><div class="card-h"><h3>Marking queue</h3><a class="link" href="#/t/marking">Open ${ic('arrow-right')}</a></div><div class="card-b" style="padding-top:6px"><div class="list">${marks.slice(0,5).map(subRow).join('')||`<div class="empty"><span class="ill">${ic('check-circle','duo')}</span><span>All marked.</span></div>`}</div></div></section>
  <section class="card c12"><div class="card-h"><h3>Your week</h3><a class="link" href="#/t/timetable">Timetable ${ic('arrow-right')}</a></div><div class="card-b">${weekStrip(mon,'t')}<div class="blocks">${dayBlocks(addDays(mon,stripDay-1),'t')}</div></div></section>
  </div>`;
}
function subRow(s){const a=S.assignments.find(x=>x.id===s.asg)||{};const st=student(s.student);return`<a class="li ${sc(a.course)}" href="#/t/submission/${s.id}">${av(st.name)}<div class="li-main"><div class="li-title">${esc(st.name)}</div><div class="li-sub">${esc(a.title||'')} · ${ago(s.at)}</div></div>${s.status==='graded'?`<span class="badge ok">${s.score}/20</span>`:`<span class="badge sub">${ic('paper-plane-tilt','fill')}To mark</span>`}</a>`;}
let markFilter='todo';
function tMarking(){
  const mineA=S.assignments.filter(a=>teacherCourses().some(c=>c.id===a.course));
  const subs=S.submissions.filter(s=>mineA.some(a=>a.id===s.asg)).filter(s=>markFilter==='todo'?s.status==='submitted':s.status==='graded').sort((a,b)=>(b.student===sid())-(a.student===sid())||b.at.localeCompare(a.at));
  return `<div class="page-h"><div><h1>Marking</h1><p>${toMark().length} waiting across ${mineA.length} assignments</p></div><div class="tabs"><button class="tab ${markFilter==='todo'?'on':''}" data-act="markf" data-f="todo">To mark (${toMark().length})</button><button class="tab ${markFilter==='done'?'on':''}" data-act="markf" data-f="done">Marked</button></div></div>
  <div class="bento"><div class="c4 stack">${mineA.map(a=>{const all=S.submissions.filter(s=>s.asg===a.id);const g=all.filter(s=>s.status==='graded').length;return`<div class="card kpi ${sc(a.course)}"><div class="k"><span class="tile">${ic('file-arrow-up','fill')}</span>${esc(a.title)}</div><div class="v">${g}/${all.length}</div><div class="d">marked · due ${fmtDate(a.due)}</div><div class="bar" style="margin-top:8px"><i style="width:${pct(g,all.length)}%"></i></div></div>`;}).join('')}</div>
  <section class="card c8"><div class="card-b" style="padding-top:8px;padding-bottom:8px"><div class="list">${subs.map(subRow).join('')||`<div class="empty"><span class="ill">${ic('check-circle','duo')}</span><span>${markFilter==='todo'?'Nothing left to mark.':'Nothing marked yet.'}</span></div>`}</div></div></section></div>`;
}
function tSubmission(id){
  const s=S.submissions.find(x=>x.id===id);if(!s)return notFound();const a=S.assignments.find(x=>x.id===s.asg);const st=student(s.student);
  return `<div class="${sc(a.course)}"><div class="page-h"><div class="row" style="gap:14px">${av(st.name,'lg')}<div><h1>${esc(st.name)}</h1><p>${esc(a.title)} · ${esc(course(a.course).title)}</p></div></div>${s.status==='graded'?statusBadge('graded'):`<span class="badge sub">To mark</span>`}</div>
  <div class="bento"><section class="card c7"><div class="card-h"><h3>Submitted work</h3></div><div class="card-b stack" style="gap:16px">
    <div class="file"><span class="tile">${ic(s.file.endsWith('.pdf')?'file-pdf':/jpe?g|png/i.test(s.file)?'file-image':'file-text','duo')}</span><div class="li-main"><div class="li-title">${esc(s.file)}</div><div class="li-sub">${fsize(s.size)} · ${ago(s.at)}</div></div><button class="btn sm" data-act="demo-open">Open</button></div>
    <div><div class="label" style="margin-bottom:6px">Task</div><p class="muted">${esc(a.brief)}</p></div></div></section>
  <form class="card c5" data-form="grade" data-id="${s.id}"><div class="card-h"><h3>Mark</h3></div><div class="card-b stack" style="gap:14px">
    <div class="field"><label for="g-s">Score out of ${a.max}</label><input class="input" id="g-s" name="score" type="number" inputmode="numeric" min="0" max="${a.max}" required value="${s.score!=null?s.score:''}" placeholder="0 to ${a.max}"></div>
    <div class="field"><label for="g-f">Feedback for ${esc(st.name.split(' ')[0])}</label><textarea class="textarea" id="g-f" name="feedback" placeholder="What went well, and one thing to improve">${esc(s.feedback||'')}</textarea></div>
    <button class="btn subj lg" type="submit">${s.status==='graded'?'Update mark':'Save mark and return'} ${isle('check')}</button></div></form></div></div>`;
}
let gbCourse=null;
const heat=v=>v==null?'h0':v>=80?'h1':v>=65?'h2':v>=50?'h3':'h4';
function tGradebook(){
  const cs=teacherCourses();if(!gbCourse||!cs.some(c=>c.id===gbCourse))gbCourse=cs[0].id;const c=course(gbCourse);
  const cols=[...S.quizzes.filter(q=>q.course===c.id).map(q=>({k:'q',id:q.id,t:q.title,m:q.qs.length})),...S.assignments.filter(a=>a.course===c.id).map(a=>({k:'a',id:a.id,t:a.title,m:a.max}))];
  const rows=S.students.map(st=>{const cells=cols.map(col=>{if(col.k==='q'){const r=quizRes(col.id,st.id);return r?pct(r.score,r.total):null;}const s=subFor(col.id,st.id);return s&&s.status==='graded'?pct(s.score,col.m):s?'sub':null;});const nums=cells.filter(x=>typeof x==='number');return{st,cells,avg:nums.length?Math.round(nums.reduce((a,b)=>a+b,0)/nums.length):null};});
  const avs=rows.filter(r=>r.avg!=null).map(r=>r.avg);const classAvg=avs.length?Math.round(avs.reduce((a,b)=>a+b,0)/avs.length):0;
  const bands=[['80+',v=>v>=80,'var(--ok)'],['65 to 79',v=>v>=65&&v<80,'color-mix(in srgb,var(--ok) 50%,var(--warn))'],['50 to 64',v=>v>=50&&v<65,'var(--warn)'],['Below 50',v=>v<50,'var(--bad)']];
  return `<div class="${sc(c.id)}"><div class="page-h"><div><h1>Gradebook</h1><p>${esc(c.title)}, ${esc(c.form)}</p></div><div class="row" style="flex-wrap:wrap"><div class="tabs">${cs.map(x=>`<button class="tab ${x.id===c.id?'on':''} ${sc(x.id)}" data-act="gb" data-c="${x.id}"><span class="dot"></span>${esc(x.title)}</button>`).join('')}</div><button class="btn" data-act="export">${ic('download-simple')}CSV</button></div></div>
  <div class="bento" style="margin-bottom:20px"><div class="card kpi fill c4"><div class="k"><span class="tile">${ic('chart-bar','fill')}</span>Class average</div><div class="v">${classAvg}%</div><div class="d">${avs.length} students with marks</div></div>
  <section class="card c8"><div class="card-h"><h3>Score bands</h3><span class="li-sub">Student averages</span></div><div class="card-b"><div class="cols" style="height:130px">${bands.map(b=>{const n=avs.filter(b[1]).length;return`<div class="c"><em>${n}</em><div class="b hi" style="height:${Math.max(5,pct(n,avs.length||1)*.8)}%;background:${b[2]}"></div><span>${b[0]}</span></div>`;}).join('')}</div></div></section></div>
  <section class="card tbl-wrap"><table class="tbl"><thead><tr><th class="sticky">Student</th>${cols.map(col=>`<th class="r" title="${esc(col.t)}">${esc(col.t)}<div class="faint" style="font-size:11px;font-weight:500">${col.k==='q'?'Quiz':'Assignment'}</div></th>`).join('')}<th class="r">Average</th></tr></thead>
  <tbody>${rows.map(r=>`<tr><td class="sticky"><div class="cellname">${av(r.st.name,'sm')}${esc(r.st.name)}</div></td>${r.cells.map(x=>`<td class="r">${x==='sub'?'<span class="heat" style="color:var(--s);background:var(--s-soft)">To mark</span>':`<span class="heat ${heat(x)}">${x==null?'-':x+'%'}</span>`}</td>`).join('')}<td class="r"><span class="heat ${heat(r.avg)}" style="min-width:60px">${r.avg!=null?r.avg+'%':'-'}</span></td></tr>`).join('')}</tbody></table></section></div>`;
}
let attKey=null;
function tAttendance(){
  const sd=schoolDay();const mon=weekMonday(sd);const mine=S.classes.filter(k=>k.teacher===tid());
  const opts=[];[[addDays(mon,-7),'Last week'],[mon,'This week']].forEach(([m,lab])=>{[1,2,3,4,5].forEach(d=>{const date=addDays(m,d-1);if(date>sd)return;mine.filter(k=>k.day===d).forEach(k=>opts.push({key:k.id+'|'+iso(date),label:`${fmtDate(iso(date))}, ${fmtTime(k.start)} · ${course(k.course).title}`,group:lab,course:k.course}));});});
  if(!attKey||!opts.some(o=>o.key===attKey)){const withMe=opts.slice().reverse().find(o=>attended(o.key,sid()));attKey=(withMe||opts.slice().reverse().find(o=>S.attendance.some(a=>a.key===o.key))||opts[opts.length-1]).key;}
  const roster=S.students;const present=roster.filter(s=>attended(attKey,s.id));const late=present.filter(s=>attended(attKey,s.id).late).length;const onTime=present.length-late;const absent=roster.length-present.length;
  const groups=[...new Set(opts.map(o=>o.group))];const cur=opts.find(o=>o.key===attKey);const future=fromIso(attKey.split('|')[1])>=today0();
  return `<div class="${sc(cur.course)}"><div class="page-h"><div><h1>Attendance</h1><p>Recorded automatically when a student taps Join on Zoom.</p></div><button class="btn" data-act="export">${ic('download-simple')}CSV</button></div>
  <div class="bento"><div class="c4 stack"><div class="field card" style="padding:18px"><label for="att-s">Class session</label><select class="select" id="att-s" data-act="attsel">${groups.map(g=>`<optgroup label="${g}">${opts.filter(o=>o.group===g).map(o=>`<option value="${o.key}" ${o.key===attKey?'selected':''}>${esc(o.label)}</option>`).join('')}</optgroup>`).join('')}</select>${future?`<span class="help">${ic('broadcast')} Live log: students appear here as they tap Join.</span>`:''}</div>
    <section class="card"><div class="card-b donut-wrap" style="justify-content:center;padding-top:22px">${donut([{v:onTime,c:'var(--ok)'},{v:late,c:'var(--warn)'},{v:absent,c:'var(--bad)'}],160,pct(present.length,roster.length)+'%','present')}<div class="legend" style="display:grid;gap:8px"><span><i style="background:var(--ok)"></i>Present ${onTime}</span><span><i style="background:var(--warn)"></i>Late ${late}</span><span><i style="background:var(--bad)"></i>Absent ${absent}</span></div></div></section></div>
  <section class="card c8 tbl-wrap"><table class="tbl rt"><thead><tr><th>Student</th><th>Status</th><th>Joined at</th><th></th></tr></thead><tbody>${roster.map(s=>{const a=attended(attKey,s.id);return`<tr><td class="first"><div class="cellname">${av(s.name,'sm')}${esc(s.name)}</div></td><td data-l="Status">${a?(a.late?'<span class="badge warn">Late</span>':'<span class="badge ok">Present</span>'):'<span class="badge bad">Absent</span>'}</td><td data-l="Joined at">${a?esc(a.time):'-'}</td><td data-l="Change" class="r"><button class="btn sm ghost" data-act="att-toggle" data-s="${s.id}">${a?'Mark absent':'Mark present'}</button></td></tr>`;}).join('')}</tbody></table></section></div></div>`;
}
function tQuizzes(){
  const mine=S.quizzes.filter(q=>teacherCourses().some(c=>c.id===q.course));
  return `<div class="page-h"><div><h1>Quizzes</h1><p>Marked automatically. Results go straight to the gradebook.</p></div><a class="btn primary" href="#/t/quiz-new">New quiz ${isle('plus')}</a></div>
  <div class="course-grid">${mine.map(q=>{const rs=S.quizResults.filter(r=>r.quiz===q.id);const avg=rs.length?Math.round(rs.reduce((a,r)=>a+r.score/r.total*100,0)/rs.length):0;return`<div class="card ${sc(q.course)}" style="padding:22px;display:grid;gap:14px"><div class="row"><span class="tile">${ic('list-checks','fill')}</span><div class="li-main"><h3 style="font-size:19px">${esc(q.title)}</h3><div class="li-sub">${esc(course(q.course).title)} · due ${fmtDate(q.due)}</div></div>${ring(avg,64,7)}</div><div class="cfacts"><span>${ic('question')}${q.qs.length} questions</span><span>${ic('users-three')}${rs.length}/${S.students.length} attempts</span><span>${ic('timer')}${q.mins} min</span></div><div class="bar"><i style="width:${pct(rs.length,S.students.length)}%"></i></div></div>`;}).join('')}</div>`;
}
let builder=null;
function newBuilder(){builder={title:'',course:teacherCourses()[0].id,due:iso(addDays(new Date(),3)),qs:[{t:'mcq',p:'',o:['','','',''],a:0}]};}
function tQuizNew(){
  if(!builder)newBuilder();const b=builder;
  return `<div class="page-h"><div><h1>New quiz</h1><p>Multiple choice and true or false. Students get their score the moment they submit.</p></div></div>
  <form class="stack" data-form="builder">
  <section class="card"><div class="card-b grid2" style="padding-top:22px">
    <div class="field" style="grid-column:1/-1"><label for="b-t">Quiz title</label><input class="input" id="b-t" data-b="title" value="${esc(b.title)}" required placeholder="For example: Straight lines check"></div>
    <div class="field"><label for="b-c">Course</label><select class="select" id="b-c" data-b="course">${teacherCourses().map(c=>`<option value="${c.id}" ${c.id===b.course?'selected':''}>${esc(c.title)}, ${esc(c.form)}</option>`).join('')}</select></div>
    <div class="field"><label for="b-d">Due date</label><input class="input" id="b-d" type="date" data-b="due" value="${b.due}" required></div></div></section>
  <section class="card">${b.qs.map((q,i)=>`<div class="qb"><div class="row" style="justify-content:space-between"><b>Question ${i+1}</b><div class="row" style="gap:6px"><select class="select" style="height:36px;width:auto;font-size:13px" data-bq="${i}" data-f="t" aria-label="Question type"><option value="mcq" ${q.t==='mcq'?'selected':''}>Multiple choice</option><option value="tf" ${q.t==='tf'?'selected':''}>True or false</option></select>${b.qs.length>1?`<button type="button" class="icon-btn" data-act="bq-del" data-i="${i}" aria-label="Delete question">${ic('trash')}</button>`:''}</div></div>
    <div class="field"><label class="sr" for="bq${i}">Question ${i+1}</label><input class="input" id="bq${i}" data-bq="${i}" data-f="p" value="${esc(q.p)}" required placeholder="Type the question"></div>
    <div class="label">Answers <span class="faint" style="font-weight:400">(select the correct one)</span></div>
    ${q.o.map((o,j)=>`<label class="qb-opt"><input type="radio" name="corr${i}" data-bq="${i}" data-f="a" value="${j}" ${q.a===j?'checked':''} aria-label="Mark answer ${j+1} correct"><input class="input" data-bq="${i}" data-o="${j}" value="${esc(o)}" ${q.t==='tf'?'readonly':''} required placeholder="Answer ${'ABCD'[j]}"></label>`).join('')}</div>`).join('')}
    <div style="padding:16px 22px;border-top:1px solid var(--line)"><button type="button" class="btn" data-act="bq-add">${ic('plus')}Add question</button></div></section>
  <div class="row" style="justify-content:flex-end"><a class="btn" href="#/t/quizzes" data-act="builder-cancel">Cancel</a><button class="btn primary lg" type="submit">Publish to students ${isle('paper-plane-tilt')}</button></div></form>`;
}

/* ---------- Admin ---------- */
const ENT={
  students:{title:'Students',one:'student',list:()=>S.students,fields:[['name','Full name','text'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['town','Town','text'],['guardian','Parent or guardian phone','tel'],['status','Status','select',['Active','On hold','Withdrawn']]],cols:[['name','Name'],['form','Form'],['town','Town'],['guardian','Guardian'],['status','Status']]},
  teachers:{title:'Teachers',one:'teacher',list:()=>S.teachers,fields:[['name','Full name','text'],['subjects','Subjects','text'],['email','Email','email'],['phone','Phone','tel']],cols:[['name','Name'],['subjects','Subjects'],['email','Email'],['phone','Phone']]},
  classes:{title:'Classes',one:'class',list:()=>S.classes.slice().sort((a,b)=>a.day-b.day||a.start.localeCompare(b.start)),fields:[['course','Course','course'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['day','Day','day'],['start','Starts','time'],['end','Ends','time'],['zoom','Zoom link','url']],cols:[['course','Course'],['form','Form'],['day','Day'],['start','Time'],['teacher','Teacher']]},
  courses:{title:'Courses',one:'course',list:()=>S.courses,fields:[['title','Course title','text'],['form','Form','select',['Form 4B','Form 4A','Form 5A','Form 5B']],['teacher','Teacher','teacher'],['desc','Short description','text']],cols:[['title','Course'],['form','Form'],['teacher','Teacher'],['modules','Lessons']]}};
function cellVal(ent,row,k){
  if(ent==='classes'){if(k==='course'){const c=course(row.course);return`<span class="badge sub ${sc(row.course)}">${ic(c?c.icon:'books','fill')}${esc(c?c.title:'Removed')}</span>`;}if(k==='day')return DAYS[row.day];if(k==='start')return`${fmtTime(row.start)} to ${fmtTime(row.end)}`;if(k==='teacher')return esc(teacher((course(row.course)||{}).teacher).name);}
  if(ent==='courses'){if(k==='title')return`<div class="cellname ${sc(row.id)}"><span class="tile" style="width:34px;height:34px;border-radius:11px">${ic(row.icon||'books','fill')}</span>${esc(row.title)}</div>`;if(k==='teacher')return esc(teacher(row.teacher).name);if(k==='modules')return`${row.modules.length} modules · ${allLessons(row).length} lessons`;}
  if(ent==='teachers'&&k==='subjects'){return String(row.subjects||'').split(',').filter(Boolean).map(s=>{const c=S.courses.find(x=>x.title===s.trim());return`<span class="badge sub ${c?sc(c.id):'s-none'}">${esc(s.trim())}</span>`;}).join(' ');}
  if(k==='status')return`<span class="badge ${row.status==='Active'?'ok':row.status==='On hold'?'warn':'bad'}">${esc(row.status)}</span>`;
  return esc(row[k]);
}
let adminQ='';
function aTable(ent){
  const E=ENT[ent];const q=adminQ.toLowerCase();
  const rows=E.list().filter(r=>!q||JSON.stringify(r).toLowerCase().includes(q)||(ent==='classes'&&(course(r.course)||{title:''}).title.toLowerCase().includes(q)));
  const stat=ent==='students'?[['Active',S.students.filter(s=>s.status==='Active').length,'s-bio','check-circle'],['On hold',S.students.filter(s=>s.status==='On hold').length,'s-eng','pause-circle'],['Form 4B',S.students.filter(s=>s.form==='Form 4B').length,'s-math','users-three']]:ent==='teachers'?[['Teachers',S.teachers.length,'s-math','chalkboard-teacher'],['Courses',S.courses.length,'s-amath','books'],['Classes a week',S.classes.length,'s-eng','video-camera']]:ent==='classes'?[['Classes a week',S.classes.length,'s-math','calendar-dots'],['Teaching days',new Set(S.classes.map(k=>k.day)).size,'s-bio','sun-horizon'],['On Zoom',S.classes.length,'s-amath','video-camera']]:[['Courses',S.courses.length,'s-math','books'],['Modules',S.courses.reduce((a,c)=>a+c.modules.length,0),'s-bio','stack'],['Lessons',S.courses.reduce((a,c)=>a+allLessons(c).length,0),'s-eng','play-circle']];
  return `<div class="page-h"><div><h1>${E.title}</h1><p>Add, edit or remove ${E.title.toLowerCase()}. Changes show up for everyone straight away.</p></div><button class="btn primary" data-act="ent-add" data-e="${ent}">Add ${E.one} ${isle('plus')}</button></div>
  <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:20px">${stat.map(s=>`<div class="card kpi ${s[2]}"><div class="k"><span class="tile">${ic(s[3],'fill')}</span>${s[0]}</div><div class="v">${s[1]}</div></div>`).join('')}</div>
  <div class="field" style="max-width:380px;margin-bottom:16px"><label class="sr" for="aq">Search</label><input class="input" id="aq" type="search" data-act="asearch" value="${esc(adminQ)}" placeholder="Search ${E.title.toLowerCase()}"></div>
  <section class="card tbl-wrap">${rows.length?`<table class="tbl rt"><thead><tr>${E.cols.map(c=>`<th>${c[1]}</th>`).join('')}<th style="width:1%"></th></tr></thead><tbody>${rows.map(r=>`<tr>${E.cols.map((c,i)=>`<td class="${i===0?'first':''}" data-l="${c[1]}">${i===0&&(ent==='students'||ent==='teachers')?`<div class="cellname">${av(r.name,'sm')}${cellVal(ent,r,c[0])}</div>`:cellVal(ent,r,c[0])}</td>`).join('')}<td data-l="Actions"><div class="row" style="gap:4px;justify-content:flex-end"><button class="btn sm" data-act="ent-edit" data-e="${ent}" data-id="${r.id}">${ic('pencil-simple')}Edit</button><button class="icon-btn" data-act="ent-del" data-e="${ent}" data-id="${r.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table>`:`<div class="empty"><span class="ill">${ic('magnifying-glass','duo')}</span><span>No ${E.title.toLowerCase()} match "${esc(adminQ)}".</span></div>`}</section>`;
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
  const byDay=[1,2,3,4,5].map(d=>{const date=iso(addDays(lastMon,d-1));const ks=S.classes.filter(k=>k.day===d);const att=S.attendance.filter(a=>ks.some(k=>a.key===k.id+'|'+date)).length;return ks.length?pct(att,ks.length*Math.max(1,active.length)):0;});
  const trend=[...S.attTrend.slice(0,5),...byDay];const avg=Math.round(byDay.reduce((a,b)=>a+b,0)/5);
  const pend=S.submissions.filter(s=>s.status==='submitted').length;
  const load=S.teachers.map(t=>({t,v:S.submissions.filter(s=>s.status==='submitted'&&(course((S.assignments.find(a=>a.id===s.asg)||{}).course)||{}).teacher===t.id).length}));const lmx=Math.max(...load.map(l=>l.v),1);
  const recent=[...S.submissions.map(s=>{const a=S.assignments.find(x=>x.id===s.asg)||{};return{at:s.at,t:`${student(s.student).name} handed in ${a.title||''}`,i:'file-arrow-up',c:sc(a.course)};}),...S.announcements.map(n=>({at:n.at,t:`${n.by} posted "${n.title}"`,i:'megaphone-simple',c:n.course==='all'?'s-none':sc(n.course)}))].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,5);
  const done=S.courses.map(c=>({c,p:Math.min(100,Math.round(courseProgress(c)*.6+38))}));
  const lessons=S.courses.map(c=>({c,v:allLessons(c).length}));
  return `<div class="bento">
  <section class="hero hero-wide c12 s-none"><div>
    <div class="eyebrow">${ic('buildings')}Term 1 · Week of ${fmtDate(iso(weekMonday(sd)))}</div>
    <h1 style="margin-top:8px">School overview</h1><p style="margin-top:6px;max-width:48ch">Everything running at Poui this week: attendance, marking and how each class is moving through the course.</p>
    <div class="row" style="margin-top:20px;flex-wrap:wrap"><a class="btn white lg" href="#/a/news">Announce ${isle('megaphone-simple')}</a><a class="btn glass lg" href="#/a/classes">${ic('calendar-dots')}Classes</a></div>
    <div class="hero-stats"><span class="hs">${ic('student','fill')}<span><b>${S.students.length} students</b>${active.length} active</span></span><span class="hs">${ic('chalkboard-teacher','fill')}<span><b>${S.teachers.length} teachers</b>${S.courses.length} courses</span></span></div>
  </div><div class="hero-photo" style="background-image:url(img/admin.jpg)"></div></section>
  <div class="c12 kpis">
    <a class="card kpi s-math" href="#/a/students"><div class="k"><span class="tile">${ic('student','fill')}</span>Students</div><div class="v">${S.students.length}</div><div class="d">${active.length} active</div>${spark([9,10,11,11,12,13,S.students.length])}</a>
    <div class="card kpi s-bio"><div class="k"><span class="tile">${ic('user-check','fill')}</span>Attendance</div><div class="v">${avg}%</div><div class="d">last week average</div>${spark(trend)}</div>
    <a class="card kpi s-eng" href="#/a/classes"><div class="k"><span class="tile">${ic('video-camera','fill')}</span>Classes a week</div><div class="v">${S.classes.length}</div><div class="d">all on Zoom</div></a>
    <div class="card kpi fill s-none"><div class="k"><span class="tile">${ic('pen-nib','fill')}</span>Waiting to be marked</div><div class="v">${pend}</div><div class="d">across all subjects</div></div>
  </div>
  <section class="card c8 s-bio"><div class="card-h"><div><h3>Attendance, last two weeks</h3><div class="li-sub">Share of students who joined each school day</div></div><span class="badge sub">${avg}% average</span></div><div class="card-b">${areaChart(trend,['M','T','W','T','F','M','T','W','T','F'],{min:60,max:100,ticks:[60,80,100],unit:'%',color:'var(--c-bio)'})}</div></section>
  <section class="card c4"><div class="card-h"><h3>Lessons by subject</h3><span class="li-sub">Published</span></div><div class="card-b donut-wrap" style="justify-content:center">${donut(lessons.map(e=>({v:e.v,c:`var(--c-${e.c.id.slice(2)})`})),150,lessons.reduce((a,b)=>a+b.v,0),'lessons')}<div class="legend" style="display:grid;gap:8px">${lessons.map(e=>`<span class="${sc(e.c.id)}"><i></i>${esc(e.c.title)} ${e.v}</span>`).join('')}</div></div></section>
  <section class="card c6"><div class="card-h"><h3>Marking load by teacher</h3></div><div class="card-b stack" style="gap:14px">${load.map(l=>{const c=S.courses.find(x=>x.teacher===l.t.id);return`<div class="${c?sc(c.id):'s-none'}"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="row" style="gap:8px">${av(l.t.name,'sm')}<b style="font-size:13.5px">${esc(l.t.name)}</b></span><b style="font-size:13.5px">${l.v} waiting</b></div><div class="bar"><i style="width:${pct(l.v,lmx)}%"></i></div></div>`;}).join('')}</div></section>
  <section class="card c6"><div class="card-h"><h3>Recent activity</h3></div><div class="card-b" style="padding-top:6px"><div class="list">${recent.map(r=>`<div class="li ${r.c}"><span class="tile" style="width:36px;height:36px;border-radius:12px">${ic(r.i,'fill')}</span><div class="li-main"><div class="li-title" style="font-size:14px;white-space:normal">${esc(r.t)}</div><div class="li-sub">${ago(r.at)}</div></div></div>`).join('')}</div></div></section>
  <section class="card c12"><div class="card-h"><h3>Course progress, Form 4B</h3><span class="li-sub">Average share of lessons completed per student</span></div><div class="card-b"><div class="rings" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${done.map(d=>`<div class="ring-cell ${sc(d.c.id)}">${ring(d.p,58,7)}<div><b class="t">${esc(d.c.title)}</b><span>${esc(teacher(d.c.teacher).name)}</span></div></div>`).join('')}</div></div></section>
  </div>`;
}
function notFound(){return`<div class="empty" style="padding:80px 16px"><span class="ill">${ic('compass','duo')}</span><b style="color:var(--ink)">That page is not here</b><a class="btn" href="#/login">Back to roles</a></div>`;}

/* ---------- Reveal ---------- */
let io,quiet=false;
function reveal(){
  document.querySelectorAll('.lp .lb,.lp .cta,.content .card,.content .hero,.content .cbanner').forEach(e=>e.classList.add('rv'));
  const all=[...document.querySelectorAll('.rv,.sc')];
  if(quiet||!('IntersectionObserver' in window)){all.forEach(e=>e.classList.add('in'));return;}
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>{let n=0;es.forEach(en=>{if(en.isIntersecting){en.target.style.setProperty('--d',Math.min(n++*60,360)+'ms');en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -5% 0px'});
  all.forEach(e=>io.observe(e));
  const scb=$('#scrub');if(scb){const spans=[...scb.children];const io2=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){spans.forEach((s,i)=>setTimeout(()=>s.classList.add('on'),i*55));io2.disconnect();}});},{threshold:.5});io2.observe(scb);}
}

/* ---------- Router ---------- */
function route(){
  const h=location.hash.replace(/^#\/?/,'');const [role,page,id]=h.split('/');
  closeModal();const app=$('#app');
  if(!role){app.innerHTML=landing();document.title='Poui Online Academy';reveal();if(!quiet)window.scrollTo(0,0);return;}
  if(role==='login'){app.innerHTML=login();document.title='Sign in · Poui Online Academy';window.scrollTo(0,0);return;}
  if(!NAV[role]){location.hash='#/';return;}
  const p=page||'home';let html,cr,navKey=p;const R={s:'Student',t:'Teacher',a:'Admin'}[role];
  const V={
    s:{home:()=>[sHome(),crumb(['Home'])],courses:()=>[sCourses(),crumb(['Courses'])],course:()=>{navKey='courses';const c=course(id);return[sCourse(id),crumb(['Courses','#/s/courses'],[c?c.title:'Course'])];},
       lesson:()=>{navKey='courses';const f=findLesson(id);return[sLesson(id),f?crumb(['Courses','#/s/courses'],[f.c.title,'#/s/course/'+f.c.id],[f.l.title]):''];},
       tasks:()=>[sTasks(),crumb(['Tasks'])],quiz:()=>{navKey='tasks';return[sQuiz(id),crumb(['Tasks','#/s/tasks'],['Quiz'])];},assignment:()=>{navKey='tasks';return[sAssignment(id),crumb(['Tasks','#/s/tasks'],['Assignment'])];},
       grades:()=>[sGrades(),crumb(['Grades'])],timetable:()=>[timetable('s'),crumb(['Timetable'])],news:()=>[news('s'),crumb(['Announcements'])]},
    t:{home:()=>[tHome(),crumb(['Today'])],timetable:()=>[timetable('t'),crumb(['Timetable'])],marking:()=>[tMarking(),crumb(['Marking'])],submission:()=>{navKey='marking';return[tSubmission(id),crumb(['Marking','#/t/marking'],['Submission'])];},
       attendance:()=>[tAttendance(),crumb(['Attendance'])],gradebook:()=>[tGradebook(),crumb(['Gradebook'])],quizzes:()=>[tQuizzes(),crumb(['Quizzes'])],'quiz-new':()=>{navKey='quizzes';return[tQuizNew(),crumb(['Quizzes','#/t/quizzes'],['New quiz'])];},news:()=>[news('t'),crumb(['Announcements'])]},
    a:{home:()=>[aHome(),crumb(['Overview'])],students:()=>[aTable('students'),crumb(['Students'])],teachers:()=>[aTable('teachers'),crumb(['Teachers'])],classes:()=>[aTable('classes'),crumb(['Classes'])],courses:()=>[aTable('courses'),crumb(['Courses'])],news:()=>{navKey='home';return[news('a'),crumb(['Overview','#/a/home'],['Announcements'])];}}};
  const fn=V[role][p];if(fn){[html,cr]=fn();}else{html=notFound();cr='';}
  app.innerHTML=shell(role,navKey,cr,html);reveal();tickCountdowns();
  document.title=(NAV[role].items.find(i=>i.k===navKey)||{t:R}).t+' · Poui '+R;
  if(!quiet)window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{adminQ='';stripDay=null;route();});

/* ---------- Events ---------- */
function rerender(){const y=window.scrollY;quiet=true;route();quiet=false;window.scrollTo(0,y);}
function setTheme(){const d=document.documentElement;const n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('poui.theme',n);}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=n==='dark'?'#141016':'#F3EEF2';rerender();}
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
    case 'fake-login':toast('Email sign in is off in this demo. Pick a role above.','info');break;
    case 'join':{const key=el.dataset.key;if(el.dataset.role==='s'){if(!attended(key,sid())){S.attendance.push({key,student:sid(),time:clock(new Date()),late:false});markActive();save();}toast('Opening Zoom. Your attendance is recorded.','video-camera');setTimeout(rerender,300);}else toast('Opening your Zoom meeting','video-camera');break;}
    case 'play':{const v=$('#vid');S.progress[el.dataset.id]=Math.max(S.progress[el.dataset.id]||0,.15);markActive();save();v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" title="Lesson video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;break;}
    case 'complete':{const id=el.dataset.id;if(S.completed[id])delete S.completed[id];else{S.completed[id]=true;markActive();}save();toast(S.completed[id]?'Lesson complete. Streak kept.':'Marked as not complete',S.completed[id]?'fire':'check-circle');const v=$('#vid');const keep=v&&v.querySelector('iframe')?v.innerHTML:null;rerender();if(keep)$('#vid').innerHTML=keep;break;}
    case 'retake':{const q=el.dataset.id;S.quizResults=S.quizResults.filter(r=>!(r.quiz===q&&r.student===sid()));quizDraft[q]={};save();rerender();break;}
    case 'pick-file':e.preventDefault();$('#filepick').click();break;
    case 'strip':stripDay=+el.dataset.d;rerender();break;
    case 'ttsel':ttSel=el.dataset.key;rerender();break;
    case 'ctab':courseTab=el.dataset.t;rerender();break;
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
  if(el.id==='filepick'&&el.files[0]){const f=el.files[0];const id=el.dataset.id;const old=subFor(id,sid());if(old&&old.status!=='graded')S.submissions.splice(S.submissions.indexOf(old),1);const n=new Date();S.submissions.push({id:uid('sub'),asg:id,student:sid(),file:f.name,size:f.size,at:iso(n)+'T'+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0'),status:'submitted',score:null,feedback:''});markActive();save();toast('Handed in. Your teacher has been notified.','paper-plane-tilt');rerender();}
  if(el.dataset.act==='attsel'){attKey=el.value;rerender();}
  if(el.closest('[data-form=quiz]')&&el.type==='radio'){const form=el.closest('form');const id=form.dataset.id;quizDraft[id]=quizDraft[id]||{};quizDraft[id][+el.name.slice(1)]=+el.value;form.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o.querySelector('input').checked));const q=S.quizzes.find(x=>x.id===id);const c=$('#qcount');if(c)c.textContent=Object.keys(quizDraft[id]).length+' of '+q.qs.length;document.querySelectorAll('.qsteps i').forEach((s,i)=>s.classList.toggle('on',quizDraft[id][i]!=null));}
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
  if(kind==='quiz'){const q=S.quizzes.find(x=>x.id===f.dataset.id);const ans=q.qs.map((_,i)=>fd.get('q'+i)==null?null:+fd.get('q'+i));const miss=ans.filter(a=>a==null).length;if(miss&&!confirm(miss+' question'+(miss>1?'s are':' is')+' not answered. Submit anyway?'))return;const score=q.qs.reduce((s,qq,i)=>s+(ans[i]===qq.a?1:0),0);S.quizResults.push({id:uid('qr'),quiz:q.id,student:sid(),score,total:q.qs.length,at:iso(new Date())+'T'+new Date().toTimeString().slice(0,5),answers:ans});delete quizDraft[q.id];markActive();save();toast('Marked: '+score+' out of '+q.qs.length,'check-circle');rerender();window.scrollTo(0,0);}
  if(kind==='grade'){const s=S.submissions.find(x=>x.id===f.dataset.id);const sc0=+fd.get('score');if(isNaN(sc0)||sc0<0||sc0>20){toast('Enter a score from 0 to 20','warning');return;}s.score=sc0;s.feedback=String(fd.get('feedback')||'').trim()||'Marked.';s.status='graded';save();toast('Mark saved and returned to '+student(s.student).name.split(' ')[0]);const next=toMark()[0];location.hash=next?'#/t/submission/'+next.id:'#/t/marking';}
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
