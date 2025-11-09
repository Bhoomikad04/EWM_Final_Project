
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST only'});

 const token = process.env.HF_API_TOKEN;
 const model = process.env.HF_MODEL || "mistralai/Mistral-7B-Instruct-v0.2";
 if(!token) return res.status(500).json({error:'Missing HF_API_TOKEN'});

 const prompt=req.body.messages.map(m=>m.content).join("\n");

 const r=await fetch(`https://api-inference.huggingface.co/models/${model}`,{
   method:'POST',
   headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},
   body:JSON.stringify({inputs:prompt})
 });

 const j=await r.json();
 const reply=(Array.isArray(j)?j[0]?.generated_text:j.generated_text)||"";
 res.json({reply});
}
