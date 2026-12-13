import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
for (const path of ['index.html','projects','lab','docs/index.html','contact','assets','CNAME']) await cp(path,'dist/'+path,{recursive:true});
await writeFile('dist/.nojekyll','');
// The public build must not contain a CV route or internal planning notes.

console.log('Built static GAWI portfolio in dist/');