
import fs from 'fs';
import path from 'path';
const file=path.join(process.cwd(),'data','db.json');
const db=JSON.parse(fs.readFileSync(file));

export default function(req,res){
 const u=db[req.query.id];
 res.json(u||{});
}
