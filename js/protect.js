document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
  if(e.keyCode==44|| (e.ctrlKey&&e.key=='p')){alert("Screenshots disabled on protected content.");e.preventDefault();}
});