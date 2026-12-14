(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.querySelector('.loader');
  if (!reduced && !sessionStorageSafe()) {
    document.documentElement.classList.add('js');
    loader.classList.add('active');
    let n=0; const timer=setInterval(()=>{n=Math.min(100,n+10);document.querySelector('#count').textContent=String(n).padStart(2,'0');if(n===100){clearInterval(timer);loader.classList.add('out');setTimeout(()=>loader.remove(),600);}},65);
    try{sessionStorage.setItem('raghunex-intro','1')}catch{}
  } else {loader.remove();}
  function sessionStorageSafe(){try{return sessionStorage.getItem('raghunex-intro')}catch{return null}}
  if(!reduced && 'IntersectionObserver' in window){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}
  const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
  document.documentElement.classList.add('menu-ready');
  const mobileNav=matchMedia('(max-width: 900px)');
  function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';nav.classList.toggle('open',open)}
  function closeMenu(){setMenu(false)}
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
  document.addEventListener('click',e=>{if(mobileNav.matches && !e.target.closest('.header'))closeMenu()});
  mobileNav.addEventListener('change',closeMenu);
  const progress=document.querySelector('.progress');function update(){let max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
  const projects={vidya:{title:'VidyaVerse AI',description:'An AI-powered classroom prototype exploring multilingual explanations, voice interaction and an interactive teaching interface.',links:[['Founder projects','https://github.com/shivampatil6393']]},fruit:{title:'FruitVision AI',description:'A computer vision project for recognizing fruit categories using machine learning, with a web application for classification and detection.',links:[['Founder projects','https://github.com/shivampatil6393']]},translator:{title:'Translator Pro',description:'A translation application featuring language detection, voice input and text-to-speech capabilities.',links:[['Source code','https://github.com/shivampatil6393/translator-pro'],['Live demo (if available)','https://translator-pro-28jm.onrender.com']]}};
  const dialog=document.querySelector('#project-dialog');document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{const p=projects[btn.dataset.project];document.querySelector('#project-title').textContent=p.title;document.querySelector('#project-description').textContent=p.description;const links=document.querySelector('#project-links');links.replaceChildren(...p.links.map(([text,url])=>{const a=document.createElement('a');a.href=url;a.textContent=text+' ↗';return a}));dialog.showModal()}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>document.querySelector('#service').value=a.dataset.service));
  document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject='Raghunex AI inquiry: '+d.get('service');const body=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nInterested in: ${d.get('service')}\n\n${d.get('message')}`;document.querySelector('#form-status').textContent='Email draft prepared. If your email application does not open, use the founder email link.';location.href='mailto:patilshivam975@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
  document.querySelector('#year').textContent=new Date().getFullYear();
})();
