// Aucune offre présentée sans vérification individuelle de l'ASIN et des caractéristiques.
export const products=[];
export function amazonLink(asin){return /^[A-Z0-9]{10}$/.test(asin)?'https://www.amazon.fr/dp/'+asin+'?tag=amalys-21':null;}
