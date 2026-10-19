// Converte trecho de HTML (Froala/Word) em blocos {type:'p'|'h2'|'ul'|'ol', text|items}, com links em [texto](url).
const NAMED={nbsp:' ',amp:'&',quot:'"',lt:'<',gt:'>',ccedil:'ç',Ccedil:'Ç',atilde:'ã',Atilde:'Ã',otilde:'õ',Otilde:'Õ',aacute:'á',Aacute:'Á',eacute:'é',Eacute:'É',iacute:'í',Iacute:'Í',oacute:'ó',Oacute:'Ó',uacute:'ú',Uacute:'Ú',acirc:'â',Acirc:'Â',ecirc:'ê',Ecirc:'Ê',ocirc:'ô',Ocirc:'Ô',agrave:'à',Agrave:'À',ordm:'º',ordf:'ª',ndash:'–',mdash:'—',ldquo:'“',rdquo:'”',lsquo:'‘',rsquo:'’',sect:'§',deg:'°',hellip:'…',bull:'•',middot:'·',uuml:'ü',times:'×',reg:'®',copy:'©',euro:'€',laquo:'«',raquo:'»',shy:'',zwj:'',zwnj:''};
const ent=s=>s.replace(/&#x([0-9a-f]+);/gi,(m,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(m,n)=>String.fromCodePoint(+n)).replace(/&([a-z]+);/gi,(m,n)=>NAMED[n]??m);
function fixUrl(u){
  u=ent(u).trim();
  if(/^\/\/[^/]*@/.test(u)) return 'mailto:'+u.slice(2);
  if(u.startsWith('//')) return 'https:'+u;
  if(/^https?:\/\/(www\.)?abla\.com\.br/i.test(u)) u=u.replace(/^https?:\/\/(www\.)?abla\.com\.br/i,'')||'/';
  if(/^\/MinhaConta\/Login/i.test(u)) return '/area-do-associado';
  if(u.startsWith('http://')) u='https://'+u.slice(7);
  return u;
}
function clean(h){return ent(h.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'')).replace(/[ \s]+/g,' ').trim();}
function inline(h){
  h=h.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,(m,href,txt)=>{
    const t=clean(txt); if(!t) return '';
    const u=fixUrl(href); if(!u||u.startsWith('javascript')) return t;
    if(u.startsWith('mailto:')&&t.includes('@')) return `[${t}](mailto:${t})`;
    if(/^https?:\/\//.test(t)||t.startsWith('www.')||t.startsWith('/')) return `[${t.replace(/^https?:\/\/(www\.)?abla\.com\.br/i,'abla.com.br')}](${u})`;
    return `[${t}](${u})`;
  });
  return clean(h);
}
function toBlocks(html){
  html=html.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
  html=html.replace(/\s*\r?\n\s*/g,' ');
  const blocks=[];
  html=html.replace(/<(ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi,(m,tag,inner)=>{const items=[...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x=>inline(x[1])).filter(Boolean); return `\n@@LIST${tag==='ol'?'O':'U'}${JSON.stringify(items)}@@\n`;});
  html=html.replace(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi,(m,i)=>`\n@@H${inline(i)}@@\n`);
  html=html.replace(/<\/(p|div|tr|table|blockquote|section)>|<(p|div|tr|table|blockquote)\b[^>]*>/gi,'\n').replace(/<br\s*\/?>\s*<br\s*\/?>/gi,'\n');
  for(const raw of html.split(/\n/)){
    const s=raw.trim(); if(!s) continue;
    let mm;
    if((mm=s.match(/^@@LIST([OU])(.*)@@$/))){ const items=JSON.parse(mm[2]); if(items.length) blocks.push({type:mm[1]==='O'?'ol':'ul',items}); continue; }
    if((mm=s.match(/^@@H(.*)@@$/))){ if(mm[1]) blocks.push({type:'h2',text:mm[1]}); continue; }
    const t=inline(s); if(t && !/^[\[\]\s*]*$/.test(t)) blocks.push({type:'p',text:t});
  }
  return blocks;
}
module.exports={toBlocks,clean,ent,inline,fixUrl};
