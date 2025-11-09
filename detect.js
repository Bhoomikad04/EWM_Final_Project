
let vid=document.getElementById("cam");
let can=document.getElementById("canvas");
let ctx=can.getContext("2d");
let det=document.getElementById("det");
let conf=document.getElementById("conf");
let steps=document.getElementById("steps");
let model;

navigator.mediaDevices.getUserMedia({video:true}).then(s=>{
 vid.srcObject=s;
 vid.onloadedmetadata=()=>{can.width=vid.videoWidth;can.height=vid.videoHeight;}
});

const RULES={
 phone:["Reset device","Remove SIM","Recycle at e-waste point"],
 laptop:["Backup data","Erase disk","Recycle safely"],
 battery:["Tape terminals","Do not burn","Recycle immediately"]
};

function getSteps(x){x=x.toLowerCase();for(let k in RULES){if(x.includes(k))return RULES[k];}return["Recycle safely"];}

cocoSsd.load().then(m=>{model=m;loop();});

function loop(){
 model.detect(vid).then(pred=>{
  ctx.drawImage(vid,0,0);
  if(pred[0]){
    det.innerText=pred[0].class;
    conf.innerText=(pred[0].score*100).toFixed(1)+"%";
    steps.innerHTML=getSteps(pred[0].class).map(s=>"<li>"+s+"</li>").join("");
  }
 });
 requestAnimationFrame(loop);
}
