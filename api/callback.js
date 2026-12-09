export default async function handler(req,res){
  console.log('KwetuWin Callback:', req.body);
  return res.json({status:'received', message:'KwetuWin Callback OK - School Test Mode'});
}
