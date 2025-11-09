
let out=document.getElementById("out");
let hf=false;

async function testCloud(){
 try{
  let r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({messages:[{role:'user',content:'test'}]})});
  hf=r.ok;
 }catch(e){hf=false;}
}
testCloud();

let localLoaded=false, llm=null;
webllm.createLLM({model:"Llama-3.1-1B"}).then(m=>{llm=m;localLoaded=true;}).catch(()=>{});

async function send(){
 let q=document.getElementById("msg").value;
 if(hf){
  let r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({messages:[{role:'user',content:q}]})});
  let j=await r.json();
  out.innerText+="\nCLOUD AI: "+j.reply;
  return;
 }
 if(localLoaded){
  let r=await llm.chat([{role:"user",content:q}]);
  out.innerText+="\nLOCAL AI: "+r;
  return;
 }
 out.innerText+="\nFALLBACK: Recycle safely.";
}
