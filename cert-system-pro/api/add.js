
import fs from 'fs';
import path from 'path';
export default function(req,res){
 const f=path.join(process.cwd(),'data','db.json');
 const db=JSON.parse(fs.readFileSync(f));
 const d=JSON.parse(req.body);
 db[d.id]=d;
 fs.writeFileSync(f,JSON.stringify(db,null,2));
 res.json({ok:true});
}
