export default async function handler(req,res){
  console.log('Callback received:', req.body);
  return res.json({status:'received', message:'Callback OK - School Test Mode'});
}
