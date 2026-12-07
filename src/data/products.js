/**
 * Catalogue éditorial : aucune offre n'est visible tant que verified ne vaut pas true.
 * Pour chaque fiche, enregistrer la source et la date de contrôle. Pas de prix ni de note stockés.
 * Les noms de marques et informations commerciales sont réservés aux références contrôlées.
 */
export const products=[];

/** L'ASIN doit être vérifié sur Amazon.fr. Ne pas inventer d'identifiant. */
export function amazonLink(asin){
  if(typeof asin!=='string'||!/^[A-Z0-9]{10}$/.test(asin))return null;
  return 'https://www.amazon.fr/dp/'+asin+'?tag=amalys-21';
}

export function visibleProducts(){
  return products.filter(p=>p.verified===true&&typeof p.name==='string'&&typeof p.checkedAt==='string'&&amazonLink(p.asin));
}
