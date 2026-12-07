import fs from 'node:fs';
import path from 'node:path';

const dir='src/content/articles';
const names=fs.readdirSync(dir).filter(x=>x.endsWith('.md'));
const slugs=new Set(names.map(x=>x.slice(0,-3)));
const cats=new Set(['bien-debuter','outils-materiel','techniques','projets-creatifs','atelier-entretien']);
const errors=[];
if(names.length!==15)errors.push('Nombre d’articles attendu : 15 ; obtenu : '+names.length);
const counts={};
for(const name of names){
  const file=fs.readFileSync(path.join(dir,name),'utf8');
  const slug=name.slice(0,-3);
  const title=file.match(/^title:\s*"(.+)"$/m);
  const description=file.match(/^description:\s*"(.+)"$/m);
  const cat=file.match(/^category:\s*"(.+)"$/m);
  const ill=file.match(/^illustration:\s*"(.+)"$/m);
  if(!file.startsWith('---\n'))errors.push(slug+': frontmatter manquant');
  if(!title||title[1].length<15)errors.push(slug+': titre manquant');
  if(!description||description[1].length<30)errors.push(slug+': description insuffisante');
  if(!cat||!cats.has(cat[1]))errors.push(slug+': categorie inconnue');
  if(cat)counts[cat[1]]=(counts[cat[1]]||0)+1;
  if(ill&&!fs.existsSync('public/illustrations/'+ill[1]+'.svg'))errors.push(slug+': SVG absent');
  const refs=[...file.matchAll(/\]\(\/guides\/([a-z0-9-]+)\)/g)].map(x=>x[1]);
  for(const other of refs){if(!slugs.has(other))errors.push(slug+': lien interne absent : '+other);}
  const relatedBlock=file.match(/^related:\n((?:\s+- .*\n)+)/m);
  if(relatedBlock){for(const m of relatedBlock[1].matchAll(/^\s+-\s+"([^"]+)"/gm)){if(!slugs.has(m[1]))errors.push(slug+': article lié absent : '+m[1]);}}
  const words=file.replace(/^---[\s\S]*?---/,'').trim().split(/\s+/).length;
  if(words<300)errors.push(slug+': guide trop court pour une première version : '+words+' mots');
}
console.log('Articles:',names.length,'| Repartition:',counts);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Contrôle éditorial et maillage : OK');
