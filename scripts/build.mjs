import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
for (const path of ['index.html','404.html','robots.txt','sitemap.xml','projects','lab','docs/index.html','contact','fantasyai','assets','CNAME']) await cp(path,'dist/'+path,{recursive:true});
await writeFile('dist/.nojekyll','');
// The public build must not contain a CV route or internal planning notes.

console.log('Built static GAWI portfolio in dist/');
if(process.env.BASE_PATH){
  for(const page of ["index.html","projects/index.html","projects/atlas/index.html","projects/bachelor-real-time-detection/index.html","projects/bajazzo/index.html","projects/fantasy-football-ai/index.html","projects/sigdoctor/index.html","lab/index.html","lab/evidence/index.html","docs/index.html","contact/index.html","fantasyai/index.html"]){const path='dist/'+page;await writeFile(path,(await readFile(path,'utf8')).replace('</head>','<meta name="robots" content="noindex,nofollow"></head>'));}
  await writeFile('dist/robots.txt','User-agent: *\nDisallow: /\n');
}

// Google Search Console ownership verification, production domain only.
if(!process.env.BASE_PATH) await cp('google836c6d6bc922fc3a.html','dist/google836c6d6bc922fc3a.html');
