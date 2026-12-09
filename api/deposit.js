export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({message:'Method not allowed'});
  const {phone, amount, gateway, reference} = req.body;
  if(Number(amount) > 10 || Number(amount) <= 0){
    return res.json({message:'School rule: Test with 10 KES or less only'});
  }
  try{
    if(gateway==='optimapay'){
      const r = await fetch('https://global.optimapaybridge.co.ke/api/v2/collecto/initiate',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'X-API-KEY': process.env.OPTIMAPAY_API_KEY,
          'X-API-SECRET': process.env.OPTIMAPAY_API_SECRET
        },
        body: JSON.stringify({phone, amount: Number(amount), reference})
      });
      const data = await r.json();
      return res.json({status:'initiated', message:'KwetuWin: OptimaPay STK Push Sent', data});
    }
    if(gateway==='lipwa'){
      const r = await fetch('https://pay.lipwa.app/api/payments',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'Authorization': `Bearer ${process.env.LIPWA_API_KEY}`
        },
        body: JSON.stringify({phone, amount: Number(amount), reference})
      });
      const data = await r.json();
      return res.json({status:'initiated', message:'KwetuWin: Lipwa STK Push Sent', data});
    }
    return res.status(400).json({message:'Unknown gateway'});
  }catch(e){
    return res.status(500).json({message:'Deposit failed: '+e.message});
  }
}
