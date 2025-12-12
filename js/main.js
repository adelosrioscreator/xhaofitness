// basic fade-in or scroll effects placeholder
window.addEventListener('scroll',()=>{
  document.querySelectorAll('section').forEach(s=>{
    const top=s.getBoundingClientRect().top;
    if(top<window.innerHeight/1.2)s.classList.add('visible');
  });
});