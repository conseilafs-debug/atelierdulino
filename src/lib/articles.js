const modules=import.meta.glob('/src/content/articles/*.md',{eager:true});
export const articles=Object.entries(modules).map(([path,m])=>({...m.frontmatter,slug:path.split('/').pop().replace('.md',''),Content:m.Content})).sort((a,b)=>a.order-b.order);
