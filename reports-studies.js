const branches=[...document.querySelectorAll('.topic-tree details')];
document.querySelectorAll('[data-tree]').forEach(button=>button.addEventListener('click',()=>{branches.forEach(branch=>branch.open=button.dataset.tree==='expand')}));
function revealTopic(hash){const target=document.getElementById(hash.slice(1));if(!target)return;let parent=target.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement}target.scrollIntoView({block:'center',behavior:'smooth'})}
document.querySelectorAll('.relationship-list a').forEach(link=>link.addEventListener('click',()=>revealTopic(link.hash)));
if(location.hash.startsWith('#topic-'))revealTopic(location.hash);
