
export default function(req,res){
 const {u,p}=JSON.parse(req.body);
 res.json({ok:u==='admin'&&p==='123456',t:'token'});
}
