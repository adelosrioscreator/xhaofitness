const preppilot=document.getElementById('preppilot-container');
if(preppilot){
  preppilot.innerHTML=`<div class="chatbox"><div class="chat-log" id="chatLog"></div>
  <input id="chatInput" placeholder="Ask PrepPilot about nutrition..."></div>`;
  const chatLog=document.getElementById('chatLog');
  const input=document.getElementById('chatInput');
  input.addEventListener('keypress',e=>{
    if(e.key==="Enter"&&input.value){
      const q=input.value;
      chatLog.innerHTML+=`<p class="user">${q}</p>`;
      input.value='';
      setTimeout(()=>chatLog.innerHTML+=`<p class="bot">I’m PrepPilot — here for your nutrition. Let's fuel your goals smartly.</p>`,800);
    }
  });
}