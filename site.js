const papers = [
{year:2026,title:'High-Performance Nitrogen-Phosphorus Co-doped Armchair Graphene Nanoribbon Transistor for Low-Power Applications: A Density Functional Theory Based Investigation',journal:'Journal of Electronic Materials, 55, 1191–1204',categories:['2d','transport']},
{year:2025,title:'Atomically Thin Metallenes at the Edge',journal:'2D Materials, 12, 025016',doi:"10.1088/2053-1583/adafc1",categories:['2d','interfaces']},
{year:2025,title:'Edge and Surface Functionalization on Prolonged and Narrow Zigzag Graphene Nanoribbon with –COOH, –OH, –O–, –NH₂ Group',journal:'Physica B: Condensed Matter',doi:"10.1016/j.physb.2025.417476",categories:['2d','interfaces']},
{year:2025,title:'Efficient Detection of H₂ Gas on ZnO-/SnO₂-Graphene Nanohybrids: Experimental and DFT Study',journal:'Physica B: Condensed Matter',categories:['2d','interfaces']},
{year:2023,title:'Bisphenol-A–Carbon Nanotube Nanocomposite: Interfacial DFT Prediction and Experimental Strength Testing',journal:'Langmuir, 39(3)',doi:"10.1021/acs.langmuir.2c02723",categories:['interfaces']},
{year:2023,title:'Investigating the Photovoltaic Performance for Si-doped Zigzag Graphene Nanoribbons Using a DFT Framework',journal:'Journal of Computational Electronics, 22, 856',categories:['2d']},
{year:2022,title:'Boronic Acid Decorated Graphene Nanoflakes for Glucose Sensing in Diabetes: A DFT Prediction',journal:'IEEE Sensors Journal, 22(8), 7579',categories:['2d','interfaces']},
{year:2020,title:'Bandgap Engineering in Armchair Graphene Nanoribbon of Zigzag-Armchair-Zigzag Based Nano-FET: A DFT Investigation',journal:'Physica E: Low-dimensional Systems and Nanostructures, 118, 113960',doi:"10.1016/j.physe.2020.113960",categories:['2d','transport']},
{year:2017,title:'Electronic and Transport Behavior of Doped Armchair Silicene Nanoribbons Exhibiting Negative Differential Resistance and Its FET Performance',journal:'RSC Advances, 7, 12783',doi:"10.1039/C6RA27101D",categories:['2d','transport']}
];
let active='all'; const list=document.getElementById('publication-list'), search=document.getElementById('publication-search'), yearSelect=document.getElementById('publication-year');
if(list && search && yearSelect){
  for(const y of [...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a)){const opt=document.createElement('option');opt.value=String(y);opt.textContent=y;yearSelect.append(opt)}
  const count=document.createElement('p');count.className='publication-count';count.setAttribute('role','status');list.before(count);

function renderPapers(){
 const query=search.value.trim().toLowerCase();
 const result=papers.filter(p=>(yearSelect.value==='all'||String(p.year)===yearSelect.value)&&(active==='all'||p.categories.includes(active))&&[p.title,p.journal,p.year,...p.categories].join(' ').toLowerCase().includes(query));
 list.replaceChildren();count.textContent=result.length+" selected publication"+(result.length===1?"":"s");
 if(!result.length){const p=document.createElement('p');p.className='empty';p.textContent='No selected publications match your search. Try another term or select All.';list.append(p);return;}
 result.forEach(p=>{
  const article=document.createElement('article');article.className='publication';
  const year=document.createElement('time');year.textContent=p.year;
  const info=document.createElement('div');const h=document.createElement('h3');h.textContent=p.title;const j=document.createElement('p');j.textContent=p.journal;info.append(h,j);
  const a=document.createElement('a');a.className='text-link';a.href=p.doi?'https://doi.org/'+p.doi:'https://scholar.google.com/scholar?q='+encodeURIComponent(p.title);a.target='_blank';a.rel='noopener';a.textContent=p.doi?'View DOI':'Find article';a.setAttribute('aria-label',(p.doi?'View DOI: ':'Find article: ')+p.title);
  article.append(year,info,a);list.append(article);
 });
}
yearSelect.addEventListener('change',renderPapers);search.addEventListener('input',renderPapers);document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;document.querySelectorAll('.filter').forEach(el=>{el.classList.toggle('active',el===b);el.setAttribute('aria-pressed',String(el===b))});renderPapers()}));renderPapers();
}
const menu=document.querySelector('.menu-toggle'), nav=document.getElementById('navigation');
function closeMenu(){nav.querySelectorAll('details[open]').forEach(d=>d.open=false);nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target)){nav.querySelectorAll('details[open]').forEach(d=>d.open=false)}});
document.getElementById('copy-email')?.addEventListener('click',async()=>{const s=document.getElementById('copy-status');try{await navigator.clipboard.writeText('singhsukhbir05@gmail.com');s.textContent='Copied';}catch(e){s.textContent='Select the email address to copy.';}});
document.getElementById('enquiry-form')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=data.get('topic')+' — '+data.get('name');const message='Dear Dr. Singh,\n\n'+data.get('message')+'\n\nBest regards,\n'+data.get('name')+'\n'+data.get('email');window.location.href='mailto:singhsukhbir05@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)});
