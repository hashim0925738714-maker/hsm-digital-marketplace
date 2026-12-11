const products=[
{name:'قالب بوت متجر تيليجرام',cat:'قوالب',price:'30,000 SDG',desc:'منتجات وطلبات ولوحة إدارة ودفع بنكك.'},
{name:'قالب بوت متجر واتساب',cat:'قوالب',price:'30,000 SDG',desc:'كتالوج وطلبات وردود تلقائية.'},
{name:'موقع متجر رقمي',cat:'مواقع',price:'60,000 SDG',desc:'واجهة سريعة للهاتف والكمبيوتر.'},
{name:'HSM TRACKER',cat:'تطبيقات',price:'تواصل للسعر',desc:'منصة حماية وبلاغات هواتف.'},
{name:'بوت أفلام سودانية',cat:'بوتات',price:'تواصل للسعر',desc:'كتالوج ودفع ولوحة إدارة.'},
{name:'SudPay',cat:'تطبيقات',price:'نسخة تجريبية',desc:'محفظة رقمية تجريبية.'}];
const cats=['الكل',...new Set(products.map(p=>p.cat))];let active='الكل';
const nav=document.getElementById('cats');nav.innerHTML=cats.map(c=>`<button data-c="${c}">${c}</button>`).join('');
nav.onclick=e=>{if(e.target.dataset.c){active=e.target.dataset.c;render()}};
document.getElementById('q').oninput=render;
function render(){const q=document.getElementById('q').value.trim();const list=products.filter(p=>(active==='الكل'||p.cat===active)&&(!q||p.name.includes(q)));document.getElementById('grid').innerHTML=list.map(p=>`<article class="card"><h3>${p.name}</h3><p>${p.desc}</p><p class="price">${p.price}</p><a class="buy" target="_blank" href="https://t.me/HSM_TECHNOLOGY?text=${encodeURIComponent('طلب منتج من HSM DIGITAL MARKETPLACE\nالمنتج: '+p.name+'\nالسعر: '+p.price+'\nالاسم:\nرقم التواصل:')}">اطلب الآن</a></article>`).join('')||'<p>لا توجد نتائج.</p>'}
render();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
