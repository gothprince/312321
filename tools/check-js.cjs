const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
const files=walk(path.join(root,'js')).filter(f=>f.endsWith('.js'));
let bad=0;
for(const f of files){
  try{new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});}
  catch(e){bad++;console.log('FAIL',path.relative(root,f),e.message);}
}
console.log(`Checked ${files.length} JS files, errors: ${bad}`);
process.exit(bad?1:0);
