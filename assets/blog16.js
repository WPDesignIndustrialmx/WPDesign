const filterButtons=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('.blog-card')];
function applyFilter(value){let count=0;filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)));cards.forEach(c=>{c.hidden=value!=='all'&&c.dataset.category!==value;if(!c.hidden)count++;});document.getElementById('filter-status').textContent=`${count} publicaciones`;}
filterButtons.forEach(b=>b.addEventListener('click',()=>{applyFilter(b.dataset.filter);try{sessionStorage.setItem('wp-blog-filter',b.dataset.filter)}catch{}}));
try{const saved=sessionStorage.getItem('wp-blog-filter');if(filterButtons.some(b=>b.dataset.filter===saved))applyFilter(saved);}catch{}
