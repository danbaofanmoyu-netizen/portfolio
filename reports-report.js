const toc=document.querySelector('.toc');
if(matchMedia('(max-width:700px)').matches)toc.open=false;
const links=[...document.querySelectorAll('.toc a')];
links.forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();const target=document.getElementById(link.dataset.section);
  if(!target)return;
  if(matchMedia('(max-width:700px)').matches)toc.open=false;
  history.replaceState(null,'',`#${target.id}`);
  target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  target.focus({preventScroll:true});
}));
const observer=new IntersectionObserver(entries=>{
  const first=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
  if(!first)return;links.forEach(link=>{if(link.dataset.section===first.target.id)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current')});
},{rootMargin:'0px 0px -65% 0px',threshold:0});
document.querySelectorAll('.report-body h2,.report-body h3,.report-body h4').forEach(h=>observer.observe(h));
const dialog=document.querySelector('.image-dialog'),largeImage=dialog.querySelector('img');
document.querySelectorAll('.report-image').forEach(button=>button.addEventListener('click',()=>{
  largeImage.src=button.dataset.image;largeImage.alt=button.querySelector('img').alt;
  const original=button.hasAttribute('data-original');dialog.classList.toggle('compact',!original);dialog.querySelector('.dialog-zoom').textContent=original?'适应宽度':'原尺寸查看';dialog.querySelector('.dialog-image-scroll').scrollTo(0,0);
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});

dialog.querySelector('.dialog-zoom').addEventListener('click',event=>{const fit=dialog.classList.toggle('compact');event.currentTarget.textContent=fit?'原尺寸查看':'适应宽度';const scroll=dialog.querySelector('.dialog-image-scroll');scroll.scrollTo(0,0)});
