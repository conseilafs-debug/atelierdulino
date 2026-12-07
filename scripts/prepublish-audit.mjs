import fs from 'node:fs';
const site=fs.readFileSync('src/data/site.js','utf8');
const packageFile=JSON.parse(fs.readFileSync('package.json','utf8'));
const env=fs.existsSync('.env')?fs.readFileSync('.env','utf8'):'';
const catalogue=fs.readFileSync('src/data/products.js','utf8');
const failures=[];
if(/\[à compléter\]/i.test(site)) failures.push('Coordonnées légales incomplètes');
if(/email:""/.test(site)) failures.push('Adresse de contact absente');
if(!process.env.PUBLIC_SITE_URL||/example\.com/.test(process.env.PUBLIC_SITE_URL)) failures.push('URL canonique de production non définie');
if(!packageFile.scripts?.build)failures.push('Commande de compilation manquante');
const md=fs.readdirSync('src/content/articles').filter(x=>x.endsWith('.md'));
if(md.length!==15)failures.push('Nombre d’articles différent de 15');
for(const f of md){
const content=fs.readFileSync('src/content/articles/'+f,'utf8');
if(/Références documentaires à examiner et à vérifier avant publication/.test(content))failures.push('Sources non encore validées : '+f);
}
console.log('AUDIT AVANT PUBLICATION — lecture seule');
if(failures.length){console.log('\nPoints bloquants :\n- '+failures.join('\n- '));process.exitCode=1;}
else console.log('Aucun blocage automatique détecté. Vérifier également l’aspect visuel, les sources et les obligations légales.');
