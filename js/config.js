// Preview & Configuration
const previewMode = true;
const previewPass = "Oh captain, my captain.";

function unlockSite(){
  const input = document.getElementById('accessCode').value;
  if(input===previewPass){sessionStorage.setItem('xhaoAccess','granted');location.href='index.html';}
  else alert('Incorrect code');
}
// redirect enforcement
if(location.pathname!='/comingsoon.html' && sessionStorage.getItem('xhaoAccess')!=='granted' && previewMode){
  location.replace('comingsoon.html');
}