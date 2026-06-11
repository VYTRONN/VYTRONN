
const hamburger=document.getElementById('hamburger');
const mobileMenu=document.getElementById('mobile-menu');
hamburger.addEventListener('click',()=>{mobileMenu.classList.toggle('open')});
function closeMenu(){mobileMenu.classList.remove('open')}

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}});
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));

const skillObserver=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const fill=e.target.querySelector('.skill-fill');
      if(fill&&fill.dataset.width){fill.style.width=fill.dataset.width}
    }
  });
},{threshold:0.3});
document.querySelectorAll('.skill-card').forEach(el=>skillObserver.observe(el));

function handleSubmit(){
  const name=document.getElementById('f-name').value.trim();
  const email=document.getElementById('f-email').value.trim();
  const msg=document.getElementById('f-msg').value.trim();
  if(!name||!email||!msg){alert('Please fill in your name, email, and message.');return;}
  document.getElementById('form-fields').style.display='none';
  document.getElementById('form-success').style.display='block';
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id==='#')return;
    e.preventDefault();
    const el=document.querySelector(id);
    if(el){el.scrollIntoView({behavior:'smooth',block:'start'})}
    closeMenu();
  });
});