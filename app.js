const $=id=>document.getElementById(id);
const T={
'title':[`مختبر التغطية المثلى – بحوث العمليات`,`Optimal Coverage Lab – Operations Research`],
'n-home':[`الرئيسية`,`Home`],'n-prob':[`المشكلة`,`Problem`],'n-data':[`البيانات`,`Data`],'n-model':[`النموذج`,`Model`],'n-sim':[`المحاكاة`,`Simulation`],'n-solve':[`الحل`,`Solution`],'n-sens':[`ماذا لو؟`,`What if?`],'n-reco':[`التوصية`,`Verdict`],'n-refs':[`المراجع`,`References`],
'h1':[`أين توضع الحاويات<br>بأقل تكلفة؟`,`Where should the bins go,<br>at the lowest cost?`],
'hp':[`حيّ سكني، وثلاثة مواقع ممكنة، وشرط واحد: ألا يبعد أي مربع عن حاوية أكثر من 150 متراً. هنا أختبر الاحتمالات وأعرف أرخصها.`,`One neighbourhood, three possible sites, and one rule: no block may be more than 150 metres from a bin. Here I test the options and find the cheapest.`],
'hc1':[`جرّب بنفسك`,`Try it yourself`],'hc2':[`كيف بُني النموذج؟`,`How the model works`],
'hs1':[`التكلفة المثلى (ر.س)`,`Optimal cost (SAR)`],'hs2':[`المواقع المختارة`,`Chosen sites`],'hs3':[`نصف القطر`,`Coverage radius`],
'p-h':[`ما المشكلة؟`,`The problem`],
'p-lead':[`قرار صغير تواجهه كل مدينة: أين توضع الحاويات؟ هذه نسخة مصغّرة منه، بأرقام افتراضية.`,`A small decision every city faces: where do the bins go? This is a miniature version, with assumed numbers.`],
'p-c1t':[`القصة باختصار`,`In short`],
'p-c1':[`لديّ حيّ افتراضي من أربعة مربعات سكنية (A وB وC وD)، وثلاثة مواقع يمكن تركيب الحاويات فيها (S1 وS2 وS3). لكل موقع تكلفة سنوية. والشرط أن يكون كل مربع على بعد 150 متراً أو أقل من حاوية مفتوحة.`,`My imaginary neighbourhood has four residential blocks (A, B, C, D) and three places where bins can be installed (S1, S2, S3). Each site has a yearly cost. The rule: every block must be within 150 m of an open bin.`],
'p-c2t':[`القرار والهدف`,`Decision and goal`],
'p-c2':[`<li>القرار: أي المواقع أفتح؟</li><li>الهدف: أقل تكلفة سنوية ممكنة.</li><li>الشرط: كل مربع تغطيه حاوية واحدة على الأقل.</li>`,`<li>Decision: which sites do I open?</li><li>Goal: the lowest possible yearly cost.</li><li>Rule: every block is covered by at least one bin.</li>`],
'p-c3t':[`لماذا هذه الطريقة؟`,`Why this method?`],
'p-c3':[`لأن لكل موقع حالتين فقط: أفتحه أو لا أفتحه، والتكلفة والشروط كلها خطية. هذا النوع يسمى برمجة خطية ثنائية، وتُعرف هذه المسألة بـ تغطية المجموعات (Set Covering). وحجمها صغير: ثلاثة متغيرات وأربعة قيود. لذلك أفحص كل الاحتمالات ثم أتأكد بـ Excel Solver.`,`Each site has only two states, open or closed, and both the cost and the rules are linear. That makes it a 0-1 linear program, known as the Set Covering problem. It is small, with 3 variables and 4 constraints, so I can check every option and then confirm with Excel Solver.`],
'd-h':[`من أين الأرقام؟`,`Where the numbers come from`],
'd-lead':[`كل الأرقام هنا <b>افتراضية</b>، وضعتها لأشرح الطريقة. الوحدات: المتر والريال السعودي.`,`Every number here is <b>assumed</b>, chosen to explain the method. Units: metres and Saudi riyals.`],
'd-t1':[`المواقع المرشحة`,`Candidate sites`],'d-t2':[`المربعات السكنية`,`Residential blocks`],'d-t3':[`ما افترضته`,`My assumptions`],
'd-a':[`<li>يُعدّ المربع مغطى إذا كانت المسافة المستقيمة بينه وبين الموقع 150 متراً أو أقل.</li><li>تكلفة كل موقع ثابتة في السنة، مهما كانت كمية النفايات.</li><li>الإحداثيات والتكاليف من اختياري وليست قياسات حقيقية.</li><li>بنية النموذج مأخوذة من الأدبيات المذكورة في المراجع.</li>`,`<li>A block counts as covered when its straight-line distance to the site is 150 m or less.</li><li>Each site has a fixed yearly cost, whatever the amount of waste.</li><li>Coordinates and costs are my own choice, not real measurements.</li><li>The model structure comes from the literature listed in the references.</li>`],
'th-site':[`الموقع`,`Site`],'th-blk':[`المربع`,`Block`],'th-cost':[`التكلفة السنوية (ر.س)`,`Yearly cost (SAR)`],
'm-h':[`النموذج بالأرقام`,`The model in numbers`],
'm-lead':[`ثلاثة مواقع وأربعة مربعات، وكل مربع لا بد أن تغطيه حاوية واحدة على الأقل ضمن نصف القطر R.`,`Three sites, four blocks, and every block must be covered by at least one bin within radius R.`],
'm-c1t':[`المجموعات والمعاملات`,`Sets and parameters`],
'm-c1':[`<li>المواقع المرشحة: <span class="m">j ∈ {S1, S2, S3}</span></li><li>المربعات السكنية: <span class="m">i ∈ {A, B, C, D}</span></li><li>التكلفة: <span class="m" id="m-c"></span></li><li>التغطية: <span class="m">a<sub>ij</sub> = 1 if d<sub>ij</sub> ≤ R</span></li>`,`<li>Candidate sites: <span class="m">j ∈ {S1, S2, S3}</span></li><li>Residential blocks: <span class="m">i ∈ {A, B, C, D}</span></li><li>Cost: <span class="m" id="m-c"></span></li><li>Coverage: <span class="m">a<sub>ij</sub> = 1 if d<sub>ij</sub> ≤ R</span></li>`],
'm-c2t':[`متغيرات القرار والهدف`,`Decision variables and objective`],
'm-c2':[`<li><span class="m">x<sub>j</sub> ∈ {0, 1}</span> ← هل أفتح الموقع j؟</li><li>الهدف: <span class="m" id="m-z"></span></li>`,`<li><span class="m">x<sub>j</sub> ∈ {0, 1}</span> ← do I open site j?</li><li>Objective: <span class="m" id="m-z"></span></li>`],
'm-c3t':[`القيود (تتغير مع نصف القطر)`,`Constraints (they change with the radius)`],
's-h':[`جرّبها بنفسك`,`Try it yourself`],
's-lead':[`اضغط على أي موقع في الخريطة، أو اختره من القائمة، وشاهد التغطية والتكلفة تتغير.`,`Click a site on the map, or pick it from the list, and watch coverage and cost change.`],
's-c1t':[`المواقع المرشحة`,`Candidate sites`],'s-opt':[`اعرض الحل الأمثل`,`Show the optimal solution`],'s-rs':[`تفريغ`,`Clear`],
's-c2t':[`المؤشرات`,`Indicators`],'s-cov':[`تغطية الحي`,`Neighbourhood coverage`],'s-z':[`التكلفة Z`,`Total cost Z`],'s-st':[`الحالة`,`Status`],'s-c3t':[`تحقق من القيود`,`Constraint check`],
'hide':[`إخفاء المسافات`,`Hide distances`],'show':[`إظهار المسافات`,`Show distances`],
'v-h':[`كيف وصلتُ إلى الحل؟`,`How I got the answer`],
'v-lead':[`ثلاثة مواقع تعني 2³ = 8 احتمالات فقط، فأفحصها كلها وأتأكد أن الحل هو الأرخص.`,`Three sites mean only 2³ = 8 options, so I check them all and make sure the answer is the cheapest.`],
'v-c1t':[`الخطوات`,`Steps`],'v-th1':[`التكلفة`,`Cost`],'v-th2':[`المغطى`,`Covered`],'v-th3':[`الحكم`,`Verdict`],
'e-h':[`ماذا لو تغيّر شيء؟`,`What if something changes?`],
'e-lead':[`غيّر نصف القطر أو تكلفة أي موقع، وراقب متى يتغير الحل الأمثل.`,`Change the radius or any site's cost and see when the best answer shifts.`],
'e-r':[`نصف القطر R`,`Radius R`],'e-cs':[`تكلفة {0}`,`Cost of {0}`],
'e-p1':[`جرّب: تكلفة S3 = 1,100`,`Try: S3 cost = 1,100`],'e-p0':[`الحالة الأساسية`,`Back to base case`],
'e-ct':[`التكلفة المثلى مقابل نصف القطر`,`Optimal cost vs. radius`],
'e-cmt':[`الحالة الأساسية مقابل الحالة الحالية (تغيير مدخل واحد)`,`Base case vs. current case (one input changed)`],
'r-h':[`التوصية والحدود`,`Recommendation and limits`],
'r-lead':[`النتيجة في الحالة الأساسية، بالأرقام الافتراضية أعلاه.`,`The result for the base case, using the assumed numbers above.`],
'r-c1t':[`التوصية`,`Recommendation`],
'r-c1':[`ركّب الحاويات في <b>S2 وS3</b> بتكلفة سنوية <b>2,000 ر.س</b>. هذا أوفر بـ 200 ر.س (نحو 9%) من S1 + S2، وأوفر بـ 1,000 ر.س (نحو 33%) من فتح المواقع الثلاثة. وS2 لا غنى عنه، لأنه الوحيد الذي يغطي المربع C.`,`Install bins at <b>S2 and S3</b> for a yearly cost of <b>2,000 SAR</b>. That is 200 SAR (about 9%) cheaper than S1 + S2, and 1,000 SAR (about 33%) cheaper than opening all three. S2 is non-negotiable: it is the only site that covers block C.`],
'r-c2t':[`حدود هذه النتيجة`,`Limits of this result`],
'r-c2':[`<li>الأرقام افتراضية، ويلزم قياسها ميدانياً قبل أي تطبيق.</li><li>المسافة مستقيمة، وليست مسافة المشي الفعلية في الشوارع.</li><li>النموذج لا يأخذ سعة الحاوية ولا كمية النفايات في كل مربع.</li><li>التغطية إما موجودة أو لا، ولا أقيس جودة الخدمة.</li>`,`<li>The numbers are assumed and must be measured in the field before any real use.</li><li>Distance is a straight line, not the actual walking distance along streets.</li><li>The model ignores bin capacity and the amount of waste in each block.</li><li>Coverage is yes or no; service quality is not measured.</li>`],
'f-h':[`المراجع والملفات`,`References and files`],'f-c1t':[`المراجع`,`References`],'f-c2t':[`ملفات المشروع`,`Project files`],
'f-c2':[`ملف Excel فيه النموذج الأساسي والحالة بعد التعديل والتعداد الكامل وإعدادات Solver، مع التقرير الكامل بصيغة Word.`,`An Excel file with the base model, the modified case, the full enumeration and the Solver settings, plus the full report as a Word file.`],
'f-dl':[`تحميل ملف Excel`,`Download the Excel file`],'f-dl2':[`تحميل التقرير (Word)`,`Download the report (Word)`],
'cr-l':[`إعداد وتصميم`,`Designed & built by`],'cr-n':[`محمد راجح عبدالرحمن الشريف`,`محمد راجح عبدالرحمن الشريف`],'cr-s':[`مقرر IE3103 · بحوث العمليات · جامعة أم القرى`,`IE3103 Operations Research · Umm Al-Qura University`],
'foot':[`مشروع مادة بحوث العمليات · مسألة تغطية المجموعات`,`Operations Research course project · The Set Covering problem`],
'm':[`م`,`m`],'sar':[`ر.س`,`SAR`],'none':[`لا شيء`,`None`],'imp':[`0 ≥ 1 (مستحيل)`,`0 ≥ 1 (impossible)`],'nosol':[`لا حل`,`No solution`],
'radTb':[`📍 نصف القطر = {0} متراً`,`📍 Radius = {0} m`],'site':[`الموقع {0} ({1})`,`Site {0} ({1})`],
'st-bad':[`غير ممكن`,`Infeasible`],'st-opt':[`الحل الأمثل`,`Optimal`],'st-sub':[`ممكن، لكنه ليس الأرخص`,`Feasible, but not the cheapest`],
'al':[`التغطية كاملة لكنها أغلى مما يلزم. الأرخص هو {0} بتكلفة {1} ر.س.`,`Full coverage, but costlier than needed. The cheapest is {0} at {1} SAR.`],
'blk':[`المربع {0}`,`Block {0}`],'ok':[`✔ محقق`,`✔ Met`],'no':[`✖ مكشوف`,`✖ Uncovered`],
'forced':[`المربع {0} لا يغطيه إلا {1}، فلا غنى عن هذا الموقع.`,`Block {0} is covered only by {1}, so that site is a must.`],
'noforced':[`لا يوجد مربع يغطيه موقع واحد فقط.`,`No block depends on a single site.`],
'chk':[`أفحص الاحتمالات الثمانية، وأستبعد ما يترك مربعاً دون تغطية.`,`I check all eight options and drop any that leave a block uncovered.`],
'bestl':[`أرخص احتمال ممكن: <b>{0} = {1} ر.س</b>.`,`Cheapest feasible option: <b>{0} = {1} SAR</b>.`],
'nobest':[`لا يوجد احتمال يغطي كل المربعات. جرّب زيادة نصف القطر.`,`No option covers every block. Try a larger radius.`],
'vOpt':[`الأمثل ★`,`Optimal ★`],'vOk':[`ممكن`,`Feasible`],'vNo':[`غير ممكن`,`Infeasible`],
'ins':[`أصغر نصف قطر تصبح معه المسألة ممكنة: {0} م. الأعمدة الحمراء الصغيرة تعني أنه لا يوجد حل.`,`The smallest radius that makes the problem feasible: {0} m. The small red bars mean no solution exists.`],
'insno':[`لا يوجد حل في هذا المجال.`,`No solution in this range.`],
'c-item':[`البند`,`Item`],'c-base':[`الأساسية`,`Base`],'c-cur':[`الحالية`,`Current`],'c-chg':[`التغيير`,`Change`],
'c-r':[`نصف القطر R (م)`,`Radius R (m)`],'c-cs':[`تكلفة {0} (ر.س)`,`Cost of {0} (SAR)`],'c-opt':[`المواقع المثلى`,`Optimal sites`],'c-z':[`التكلفة المثلى Z* (ر.س)`,`Optimal cost Z* (SAR)`],'chg':[`تغيّر`,`Changed`],
'rng':[`يبقى الحل الحالي ({0}) هو الأمثل ما دامت تكلفة S3 بين {1} و{2} ر.س، مع ثبات بقية المدخلات.`,`The current answer ({0}) stays optimal as long as S3's cost is between {1} and {2} SAR, with all other inputs fixed.`]
};
let lang='ar';try{const sv=localStorage.getItem('uqu-lang');if(sv)lang=sv}catch(e){}
const t=(k,...a)=>{let s=(T[k]||['',''])[lang=='ar'?0:1];a.forEach((v,i)=>s=s.split('{'+i+'}').join(v));return s};
const sub=['₁','₂','₃'];
const S=[{n:'S1',x:170,y:210,cost:1000,col:'#d4ae62',on:0},{n:'S2',x:400,y:230,cost:1200,col:'#2fb3b9',on:0},{n:'S3',x:200,y:330,cost:800,col:'#c9ebe6',on:0}];
const B=[{k:'A',x:100,y:300},{k:'B',x:290,y:190},{k:'C',x:480,y:130},{k:'D',x:300,y:330}];
let R=150,showD=true,tick=0;
const rmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
S.forEach(s=>{s.vis=0;s.rip=1;s.pop=0});
const kick=i=>{if(rmo)return;S[i].rip=0;S[i].pop=1};
const BASE={R:150,c:S.map(s=>s.cost)};
const fmt=n=>n.toLocaleString('en-US');
const dist=(s,b)=>Math.hypot(s.x-b.x,s.y-b.y);
const cov=(s,b,r=R)=>dist(s,b)<=r;
function solve(r=R){const rows=[];for(let m=0;m<8;m++){const on=S.map((_,i)=>m>>i&1);const cost=S.reduce((a,s,i)=>a+on[i]*s.cost,0);const c=B.filter(b=>S.some((s,i)=>on[i]&&cov(s,b,r))).length;rows.push({on,cost,c,f:c==B.length})}
const f=rows.filter(x=>x.f);const sm=x=>x.on.reduce((a,b)=>a+b,0);
return{rows,best:f.length?f.reduce((a,x)=>x.cost<a.cost||(x.cost==a.cost&&sm(x)<sm(a))?x:a):null}}
function solveBase(){const cur=S.map(s=>s.cost);S.forEach((s,i)=>s.cost=BASE.c[i]);const x=solve(BASE.R).best;S.forEach((s,i)=>s.cost=cur[i]);return x}
const names=on=>S.filter((_,i)=>on[i]).map(s=>s.n).join(' + ')||t('none');
const coverers=b=>S.map((s,i)=>cov(s,b)?i:-1).filter(i=>i>=0);
function dataTables(){const th=(h,b)=>'<thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+b+'</tbody>',u=' ('+t('m')+')';
$('dt-s').innerHTML=th([t('th-site'),'X'+u,'Y'+u,t('th-cost')],S.map(s=>`<tr><td>${s.n}</td><td>${s.x}</td><td>${s.y}</td><td>${fmt(BASE.c[S.indexOf(s)])}</td></tr>`).join(''));
$('dt-b').innerHTML=th([t('th-blk'),'X'+u,'Y'+u],B.map(b=>`<tr><td>${b.k}</td><td>${b.x}</td><td>${b.y}</td></tr>`).join(''))}

function render(){
const {rows,best}=solve(),sar=t('sar'),mm=t('m');
$('m-c').textContent='c = ('+S.map(s=>fmt(s.cost)).join(', ')+')';
$('m-z').textContent='min Z = '+S.map((s,i)=>fmt(s.cost)+'x'+sub[i]).join(' + ');
$('m-cons').innerHTML=B.map(b=>{const c=coverers(b);return`<li><b>${b.k}:</b> <span class="m">${c.length?c.map(i=>'x'+sub[i]).join(' + ')+' ≥ 1':t('imp')}</span></li>`}).join('');
$('h-z').textContent=best?fmt(best.cost):t('nosol');$('h-s').textContent=best?names(best.on):'–';$('h-r').textContent=R+' '+mm;
$('tb-r').textContent=t('radTb',R);
$('sbs').innerHTML=S.map((s,i)=>`<button class="sb ${s.on?'on':''}" data-i="${i}"><span>${t('site',i+1,s.n)}</span><b><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${s.col};box-shadow:0 0 0 1px var(--ln);margin-inline-end:8px"></i>${fmt(s.cost)} ${sar}</b></button>`).join('');
const z=S.reduce((a,s)=>a+s.on*s.cost,0);
const cv=B.map(b=>S.some(s=>s.on&&cov(s,b)));const n=cv.filter(Boolean).length,pc=n/B.length*100;
$('pc').textContent=pc+'%';$('fl').style.width=pc+'%';$('fl').style.background=pc==100?'var(--ok)':pc?'var(--wn)':'var(--er)';
$('zv').textContent=fmt(z)+' '+sar;
const bd=$('bd'),al=$('al');al.textContent='';
if(n<B.length){bd.textContent=t('st-bad');bd.className='bd er'}
else if(best&&z==best.cost){bd.textContent=t('st-opt');bd.className='bd ok'}
else{bd.textContent=t('st-sub');bd.className='bd wn';al.textContent=t('al',names(best.on),fmt(best.cost))}
$('cl').innerHTML=B.map((b,i)=>`<li><span>${t('blk',b.k)}</span><span class="${cv[i]?'ok':'er'}">${cv[i]?t('ok'):t('no')}</span></li>`).join('');
const forced=B.filter(b=>coverers(b).length==1);
$('st').innerHTML=(forced.length?forced.map(b=>`<li>${t('forced',b.k,S[coverers(b)[0]].n)}</li>`).join(''):`<li>${t('noforced')}</li>`)+`<li>${t('chk')}</li>`+(best?`<li>${t('bestl',names(best.on),fmt(best.cost))}</li>`:`<li class="er">${t('nobest')}</li>`);
$('tb').innerHTML=rows.map(r=>`<tr class="${r===best?'best':''}"><td><span class="m">${r.on.join(' ')}</span></td><td>${fmt(r.cost)}</td><td>${r.c}/4</td><td class="${r.f?'ok':'er'}">${r===best?t('vOpt'):r.f?t('vOk'):t('vNo')}</td></tr>`).join('');
// sensitivity
$('rv').textContent=R+' '+mm;S.forEach((s,i)=>$('c'+(i+1)+'v').textContent=fmt(s.cost)+' '+sar);
let svg='',first=null,mx=0;const pts=[];
for(let r=80;r<=250;r+=5){const b=solve(r).best;pts.push([r,b?b.cost:null]);if(b){mx=Math.max(mx,b.cost);if(first===null)first=r}}
const top=Math.max(mx,1000)*1.12,X=r=>30+(r-80)*5;
svg+=`<line x1="20" y1="262" x2="885" y2="262" stroke="var(--ln)" stroke-width="2"/>`;
pts.forEach(([r,c])=>{const x=X(r);if(c===null){svg+=`<rect x="${x}" y="257" width="22" height="5" rx="2.5" fill="var(--er)" opacity=".6"/>`}else{const h=c/top*230;svg+=`<rect x="${x}" y="${262-h}" width="22" height="${h}" rx="6" fill="${r==R?'var(--ac)':'var(--mu)'}" opacity="${r==R?1:.5}"><title>R=${r}: ${fmt(c)} ${sar}</title></rect>`}});
[100,150,200,250].forEach(r=>svg+=`<text x="${X(r)+11}" y="288" text-anchor="middle" font-size="15" fill="var(--mu)">${r}</text>`);
svg+=`<text x="890" y="288" text-anchor="end" font-size="14" fill="var(--mu)">R (${mm})</text>`;
$('ch').innerHTML=svg;
$('ins').textContent=first?t('ins',first):t('insno');
const bb=solveBase();
const rc=[[t('c-r'),BASE.R,R],...S.map((s,i)=>[t('c-cs',s.n),BASE.c[i],s.cost]),[t('c-opt'),bb?names(bb.on):t('nosol'),best?names(best.on):t('nosol')],[t('c-z'),bb?bb.cost:'–',best?best.cost:'–']];
$('cmp').innerHTML=`<thead><tr><th>${t('c-item')}</th><th>${t('c-base')}</th><th>${t('c-cur')}</th><th>${t('c-chg')}</th></tr></thead><tbody>`+rc.map(([a,b,c])=>{const num=typeof b=='number'&&typeof c=='number',ch=num?c-b:(b==c?0:1);return`<tr><td>${a}</td><td>${num?fmt(b):b}</td><td>${num?fmt(c):c}</td><td class="${ch?'wn':''}">${num?(ch>0?'+':'')+fmt(ch):(ch?t('chg'):'—')}</td></tr>`}).join('')+'</tbody>';
const key=best?best.on.join(''):'',keep=S[2].cost;let lo=null,hi=null;
if(best){for(let v=0;v<=3000;v+=10){S[2].cost=v;const x=solve().best;if(x&&x.on.join('')==key){if(lo===null)lo=v;hi=v}}S[2].cost=keep}
$('rng').textContent=best?t('rng',names(best.on),fmt(lo),fmt(hi)):'';
}
function applyLang(){const d=document.documentElement;d.lang=lang;d.dir=lang=='ar'?'rtl':'ltr';document.title=t('title');
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i,...(e.dataset.a||'').split('|').filter(Boolean)));
document.querySelectorAll('[data-h]').forEach(e=>e.innerHTML=t(e.dataset.h));
document.querySelectorAll('.lsw button').forEach(b=>b.classList.toggle('on',b.dataset.l==lang));
$('tg').textContent=t(showD?'hide':'show');dataTables();render()}
// canvas
const cvs=$('cv'),ctx=cvs.getContext('2d');
function frame(){
tick+=.05;ctx.clearRect(0,0,600,420);
ctx.strokeStyle='rgba(255,255,255,.04)';ctx.lineWidth=1;
for(let i=0;i<=600;i+=40){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,420);ctx.stroke()}
for(let i=0;i<=420;i+=40){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(600,i);ctx.stroke()}
S.forEach(s=>{s.vis+=((s.on?1:0)-s.vis)*(rmo?1:.13);if(Math.abs((s.on?1:0)-s.vis)<.004)s.vis=s.on?1:0;if(s.vis<.01)return;const e=1-Math.pow(1-s.vis,3);ctx.save();ctx.globalAlpha=s.vis;ctx.beginPath();ctx.arc(s.x,s.y,R*e,0,7);ctx.fillStyle=s.col+'1f';ctx.fill();ctx.setLineDash([6,4]);ctx.lineWidth=2;ctx.strokeStyle=s.col;ctx.stroke();ctx.restore()});
if(showD){ctx.save();ctx.font='bold 11px Tajawal';ctx.textAlign='center';ctx.textBaseline='middle';
S.forEach(s=>{if(!s.on)return;B.forEach(b=>{const d=dist(s,b),ok=d<=R,c=ok?s.col:'#e8806f';
ctx.setLineDash([5,5]);ctx.strokeStyle=c;ctx.globalAlpha=ok?1:.35;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(b.x,b.y);ctx.stroke();
if(ok){const q=.5,mx=s.x+(b.x-s.x)*q,my=s.y+(b.y-s.y)*q;ctx.setLineDash([]);ctx.fillStyle='rgba(5,42,45,.95)';ctx.beginPath();ctx.roundRect(mx-29,my-11,58,22,7);ctx.fill();ctx.stroke();ctx.fillStyle=c;ctx.fillText(Math.round(d)+' '+t('m'),mx,my+1)}ctx.globalAlpha=1})});ctx.restore()}
B.forEach(b=>{const c=S.some(s=>s.on&&cov(s,b));ctx.save();if(c){ctx.shadowColor='#4fd1c0';ctx.shadowBlur=14}ctx.fillStyle=c?'#4fd1c0':'#3d5f61';ctx.beginPath();ctx.roundRect(b.x-17,b.y-17,34,34,9);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 13px Tajawal';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.k,b.x,b.y+1);ctx.restore()});
S.forEach(s=>{ctx.save();if(s.rip<1){ctx.save();ctx.globalAlpha=1-s.rip;ctx.lineWidth=3;ctx.strokeStyle=s.col;ctx.beginPath();ctx.arc(s.x,s.y,14+s.rip*70,0,7);ctx.stroke();ctx.restore();s.rip+=.035}s.pop*=.88;if(s.on){ctx.beginPath();ctx.arc(s.x,s.y,19+Math.sin(tick)*2,0,7);ctx.strokeStyle=s.col+'88';ctx.lineWidth=2;ctx.stroke();ctx.shadowColor=s.col;ctx.shadowBlur=14}
ctx.fillStyle=s.on?s.col:'#3d5f61';ctx.beginPath();ctx.arc(s.x,s.y,14*(1+.3*s.pop),0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 11px Tajawal';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s.n,s.x,s.y+1);ctx.restore()});
requestAnimationFrame(frame)}
// events
const tog=i=>{S[i].on^=1;kick(i);render();const b=document.querySelector(`.sb[data-i="${i}"]`);if(b&&!rmo)b.classList.add('pulse')};
cvs.onclick=e=>{const r=cvs.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*420/r.height;const i=S.findIndex(s=>Math.hypot(s.x-x,s.y-y)<24);if(i>=0)tog(i)};
$('sbs').onclick=e=>{const b=e.target.closest('.sb');if(b)tog(+b.dataset.i)};
$('rs').onclick=()=>{S.forEach((s,i)=>{if(s.on)kick(i);s.on=0});render()};
$('opt').onclick=()=>{const b=solve().best;if(b){S.forEach((s,i)=>{if(s.on!=b.on[i])kick(i);s.on=b.on[i]});render()}};
$('tg').onclick=e=>{showD=!showD;e.target.textContent=t(showD?'hide':'show')};
$('rg').oninput=e=>{R=+e.target.value;render()};
[1,2,3].forEach(i=>$('c'+i).oninput=e=>{S[i-1].cost=+e.target.value;render()});
const sync=()=>{$('rg').value=R;S.forEach((s,i)=>$('c'+(i+1)).value=s.cost);render()};
$('p1').onclick=()=>{S[2].cost=1100;sync()};$('p0').onclick=()=>{R=BASE.R;S.forEach((s,i)=>s.cost=BASE.c[i]);sync()};
document.querySelectorAll('.lsw button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('uqu-lang',lang)}catch(e){}applyLang()});
// nav highlight
const links=[...document.querySelectorAll('nav a')],secs=links.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<200)k=i});links.forEach((a,i)=>a.classList.toggle('on',i==k))},{passive:true});
// كشف التمرير + شاشة المقدمة
(function(){
const d=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,it=$('intro');
const els=[...document.querySelectorAll('.hero h1,.hero p,.hero .cta,.stats .glass,section>h2,section>.lead,.grid2>.glass,.cv,.side>.glass,footer')],cnt=new Map();
if(!rm&&'IntersectionObserver' in window)els.forEach(el=>{const p=el.parentElement,i=cnt.get(p)||0;cnt.set(p,i+1);el.style.setProperty('--d',(Math.min(i,5)*90+(el.closest('.stats')?270:0))+'ms');el.classList.add('rv');if(el.matches('.cv,.stats .glass'))el.classList.add('sc')});
let started=0;
function go(){if(started++||rm||!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(!e.isIntersecting){el.classList.remove('is');return}if(e.intersectionRect.height>=Math.min(90,e.boundingClientRect.height*.5))el.classList.add('is')}),{threshold:[0,.05,.1,.15,.25,.4,.6,1],rootMargin:'0px 0px -6% 0px'});
els.forEach(el=>io.observe(el))}
function finish(){d.classList.remove('intro');if(it)it.remove()}
if(d.classList.contains('intro')&&it){
try{sessionStorage.setItem('uqu-intro','1')}catch(e){}
const img=it.querySelector('img');let ran=0;
const run=()=>{if(ran++)return;requestAnimationFrame(()=>it.classList.add('in'));setTimeout(()=>{it.classList.add('out');go()},rm?1300:2500);setTimeout(finish,rm?1700:3500)};
const dk=d.dataset.theme==='dark'||(d.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);img.onload=run;img.onerror=()=>{finish();go()};img.src=dk&&window.UQU_LOGO_W?window.UQU_LOGO_W:window.UQU_LOGO;
it.onclick=()=>{it.classList.add('out');go();setTimeout(finish,500)};
}else{finish();go()}
})();
applyLang();requestAnimationFrame(frame);
