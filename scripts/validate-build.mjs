import fs from 'node:fs';
import path from 'node:path';

const root='dist', errors=[];
const pages=[];
const traverse=d=>{for(const entry of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,entry.name);if(entry.isDirectory())traverse(p);else if(entry.isFile()&&p.endsWith('.html'))pages.push(p);}};
traverse(root);
const existsUrl=(url)=>{
  let p;
  try { p=new URL(url,'https://example.com').pathname; } catch{return false;}
  let target=path.join(root,decodeURIComponent(p));
  if(fs.existsSync(target)&&fs.statSync(target).isFile())return true;
  if(fs.existsSync(path.join(target,'index.html')))return true;
  if(fs.existsSync(target+'.html'))return true;
  return false;
};
for(const file of pages){
  const html=fs.readFileSync(file,'utf8');
  if(!/<html\s+lang="fr"/i.test(html))errors.push(file+': lang absent');
  if(!/<meta\s+name="description"/i.test(html))errors.push(file+': meta description absente');
  if(!/<link\s+rel="canonical"/i.test(html))errors.push(file+': canonical absente');
  const h1=[...html.matchAll(/<h1(?:\s[^>]*)?>/gi)].length;
  if(h1!==1)errors.push(file+': '+h1+' balises H1 (attendu : 1)');
  for(const match of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*(?:\?[^"#]*)?)(?:#[^"]*)?"[^>]*>/gi)){
    const href=match[1];
    if(!existsUrl(href))errors.push(file+': lien interne absent '+href);
  }
}
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
if(!sitemap.includes('/glossaire'))errors.push('Sitemap : glossaire absent');
if(!sitemap.includes('/guides/materiel-linogravure'))errors.push('Sitemap : articles absents');
console.log('Pages HTML contrôlées : '+pages.length);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Balises et liens internes vérifiés avec succès.');
