const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('[data-contact-form]');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry — The Maker Studio');const body=encodeURIComponent([...d.entries()].map(([k,v])=>`${k}: ${v}`).join('\n'));window.location.href=`mailto:themakerstudio.my@gmail.com?subject=${subject}&body=${body}`;});}
