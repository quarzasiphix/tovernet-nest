// Generate readable companions from the SAME exported HTML that is deployed.
// No fetching, no client state, no invented facts. Run after Next static export.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ENT = { amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',hellip:'…',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',euro:'€',copy:'©',reg:'®',times:'×',middot:'·' };
export function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi,(all,k)=>{
    if(k[0]!=='#')return ENT[k]??all;
    const n=k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1));
    return n>0&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):'\ufffd';
  });
}
const VOID=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const RAW=new Set(['script','style','textarea','title']);
const OMIT=new Set(['header','script','style','noscript','template','svg','canvas','iframe','video','audio','nav','footer','button','input','select','textarea']);
const BLOCK=new Set('address article aside blockquote div dl dt dd fieldset figure figcaption h1 h2 h3 h4 h5 h6 hr li main ol p pre section table tr ul details summary'.split(' '));
const norm=s=>s.replace(/\s+/gu,' ').trim();
const esc=s=>s.replace(/[\\`*_[\]<>|]/g,'\\$&');
function attrs(s){
  const a=Object.create(null);for(const m of s.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))a[m[1].toLowerCase()]=decode(m[2]??m[3]??m[4]??'');
  return a;
}
// A small tokenizer for controlled Next/React static output, not a general browser HTML parser.
// Raw script/style contents are skipped before tokenizing; quoted > is supported.
export function parse(html){
  const root={tag:'#root',a:{},children:[]}, stack=[root];
  const token=/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-z][a-z0-9:-]*(?:"[^"]*"|'[^']*'|[^'">])*?>|[^<]+|</gi;
  let m;
  while((m=token.exec(html))){
    const v=m[0], parent=stack.at(-1);
    if(v.startsWith('<!'))continue;
    const tagMatch=/^<(\/?)([a-z][a-z0-9:-]*)([\s\S]*?)>$/i.exec(v);
    if(!tagMatch){parent.children.push(decode(v));continue;}
    const tag=tagMatch[2].toLowerCase();
    if(tagMatch[1]){const i=stack.map(x=>x.tag).lastIndexOf(tag);if(i>0)stack.length=i;continue;}
    const node={tag,a:attrs(tagMatch[3]),children:[]};parent.children.push(node);
    if(RAW.has(tag)){
      const end=new RegExp('</'+tag+'\\s*>','ig');end.lastIndex=token.lastIndex;const e=end.exec(html);
      if(e){node.children.push(tag==='title'?decode(html.slice(token.lastIndex,e.index)):html.slice(token.lastIndex,e.index));token.lastIndex=end.lastIndex;}
      continue;
    }
    if(!VOID.has(tag)&&!v.endsWith('/>'))stack.push(node);
  }
  return root;
}
function nodes(node,tag){if(typeof node==='string')return [];return [...(node.tag===tag?[node]:[]),...node.children.flatMap(n=>nodes(n,tag))];}
function hidden(n){return OMIT.has(n.tag)||Object.hasOwn(n.a,'data-agent-exclude')||Object.hasOwn(n.a,'hidden')||Object.hasOwn(n.a,'inert')||/(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\b/i.test(n.a.style??'')||/(?:^|\s)(?:hidden|sr-only)(?:\s|$)/.test(n.a.class??'');}
function visibleNodes(node,tag){if(typeof node==='string'||hidden(node))return [];return [...(node.tag===tag?[node]:[]),...node.children.flatMap(n=>visibleNodes(n,tag))];}
function plain(node){if(typeof node==='string')return node;if(hidden(node))return '';if(node.tag==='br')return ' ';return BLOCK.has(node.tag)?node.children.map(plain).join(' '):joinInline(node.children,plain);}
// Adjacent element siblings (e.g. <span>Title</span><span>Text</span> inside a card link) are
// separate visual lines; keep a space between them so words do not merge.
function joinInline(children,fn){let out='';let prevEl=false;for(const n of children){const t=fn(n);const el=typeof n!=='string';if(el&&prevEl&&out&&t&&!/\s$/.test(out)&&!/^\s/.test(t))out+=' ';out+=t;if(t)prevEl=el;}return out;}
function safeLink(href,base){if(!href)return null;try{const u=new URL(href,base);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function inline(node,base){
  if(typeof node==='string')return esc(node.replace(/\s+/g,' '));
  if(hidden(node))return '';
  const c=joinInline(node.children,n=>inline(n,base));
  if(node.tag==='a'){const href=safeLink(node.a.href??'',base);return href&&c.trim()?'['+c.trim()+']('+href.replace(/[()]/g,ch=>encodeURIComponent(ch))+')':c;}
  if(node.tag==='br')return ' ';
  if(['strong','b'].includes(node.tag))return c.trim()?'**'+c.trim()+'**':'';
  if(['em','i'].includes(node.tag))return c.trim()?'*'+c.trim()+'*':'';
  if(node.tag==='code')return c.trim()?'\`'+c.trim().replace(/\`/g,'')+'\`':'';
  if(node.tag==='img')return esc(node.a.alt??'');
  return c+(BLOCK.has(node.tag)?' ':'');
}
function blocks(node,base,output){
  if(typeof node==='string'){if(norm(node))output.push({type:'text',text:norm(node),markdown:esc(norm(node))});return;}
  if(hidden(node))return;
  const {tag}=node;
  if(tag==='table'){
    const rows=visibleNodes(node,'tr').map(r=>r.children.filter(c=>typeof c!=='string'&&['td','th'].includes(c.tag)).map(c=>norm(plain(c))));
    if(rows.length&&rows[0].length){const width=Math.max(...rows.map(r=>r.length));const line=r=>'| '+Array.from({length:width},(_,i)=>esc(r[i]??'')).join(' | ')+' |';output.push({type:'table',rows,markdown:[line(rows[0]),line(Array(width).fill('---')), ...rows.slice(1).map(line)].join('\n')});}return;
  }
  if(/^h[1-6]$/.test(tag)||['p','li','summary','dt','dd','pre','blockquote','figcaption'].includes(tag)){
    const t=norm(plain(node));if(!t)return;
    const md=norm(inline(node,base));const heading=/^h[1-6]$/.test(tag);
    const prefix=heading?'#'.repeat(Number(tag[1]))+' ':tag==='li'?'- ':tag==='blockquote'?'> ':'';
    output.push({type:heading?'heading':tag==='li'?'list_item':'text',...(heading?{level:Number(tag[1])}:{}),text:t,markdown:prefix+md});return;
  }
  // Aggregate inline siblings so styled numeric values and labels stay readable.
  let pending=[];
  function flush(){if(!pending.length)return;const t=norm(pending.map(plain).join(' ')),md=norm(pending.map(n=>inline(n,base)).join(' '));if(t)output.push({type:'text',text:t,markdown:md});pending=[];}
  for(const child of node.children){
    if(typeof child!=='string'&&(BLOCK.has(child.tag)||child.children.some(n=>typeof n!=='string'&&BLOCK.has(n.tag)))){flush();blocks(child,base,output);}
    else pending.push(child);
  }
  flush();
}
function meta(root,key){return nodes(root,'meta').filter(n=>(n.a.name??n.a.property??'').toLowerCase()===key).map(n=>n.a.content??'');}
const normalize=p=>p.replace(/\/+$/,'')||'/';
function routeFor(rel){return normalize('/'+rel.replace(/(?:^|\/)index\.html$/,'').replace(/\.html$/,'').replaceAll(path.sep,'/'));}
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.isFile()&&e.name.endsWith('.html')?[path.join(dir,e.name)]:[]);}
const excluded=p=>/^\/(?:[^/]+\/)?(?:oferta(?:-dla)?|panel|pdf|checkout|login|auth|konto|studio|embed)(?:\/|$)/.test(p)||/^\/(?:_next|404|500|blad|zaplac|android|api|\.well-known)(?:\/|$)/.test(p)||/\/(?:404|500)$/.test(p);
function xmlLocs(xml){return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m=>decode(m[1].trim()));}
function linkTags(p){return ['md','json'].map(f=>'<link rel="alternate" type="'+(f==='md'?'text/markdown':'application/json')+'" href="'+p+'index.'+f+'"/>').join('');}
function destination(out,p){return path.join(out,p==='/'?'':p.slice(1));}
function writePair(out,p,doc,markdown){
  const dir=destination(out,p);mkdirSync(dir,{recursive:true});
  for(const [name,body] of [['index.md',markdown],['index.json',JSON.stringify(doc,null,2)+'\n']]){
    const f=path.join(dir,name);if(existsSync(f))throw Error('Refusing to overwrite existing companion: '+f);
    writeFileSync(f,body);
  }
}
export function generate(out,origin,{localeRoot=false,strict=true}={}){
  const records=new Map();
  const sitemap=path.join(out,'sitemap.xml');
  if(!existsSync(sitemap))throw Error('Static sitemap.xml missing: '+out);
  const sitemapUrls=xmlLocs(readFileSync(sitemap,'utf8'));
  const allowed=new Set(sitemapUrls.map(s=>new URL(s)).filter(u=>u.origin===origin).map(u=>normalize(u.pathname)));
  for(const file of walk(out)){
    const rel=path.relative(out,file), p=routeFor(rel);
    if(excluded(p)||!allowed.has(p)||localeRoot&&p==='/')continue;
    const html=readFileSync(file,'utf8'), root=parse(html);
    if([...meta(root,'robots'),...meta(root,'googlebot')].some(s=>/\b(?:noindex|none)\b/i.test(s)))continue;
    const canonical=nodes(root,'link').find(n=>n.a.rel==='canonical')?.a.href;
    if(!canonical)continue;
    let u;try{u=new URL(canonical);}catch{continue;}
    if(u.origin!==origin||normalize(u.pathname)!==p||u.search||u.hash)continue;
    const main=nodes(root,'main')[0]??nodes(root,'body')[0];if(!main)throw Error('Canonical page has no content root: '+p);
    const title=norm(nodes(root,'title')[0]?.children.join('')??'');
    const description=meta(root,'description')[0]??'';
    const language=/^\/(pl|en|nl)(?:\/|$)/.exec(p)?.[1]??nodes(root,'html')[0]?.a.lang??null;
    const content=[];blocks(main,canonical,content);
    if(!content.length)throw Error('Canonical page has no public content: '+p);
    const prefix=p==='/'?'/':p+'/';
    const links=[...new Map(visibleNodes(main,'a').map(n=>({label:norm(plain(n)),url:safeLink(n.a.href??'',canonical)})).filter(l=>l.label&&l.url).map(l=>[l.url,l])).values()];
    const doc={schema:'public-page@1',canonical_url:canonical,title,description,language,source:'exported_public_html',representations:{html:canonical,markdown:origin+prefix+'index.md',json:origin+prefix+'index.json'},content:content.map(({markdown,...x})=>x),links};
    const markdown=['# '+esc(title),description?'\n'+esc(description):'', '\nCanonical: '+canonical,'',...content.map(x=>x.markdown)].join('\n\n').trim()+'\n';
    writePair(out,p,doc,markdown);records.set(p,doc);
    writeFileSync(file,html.replace(/<\/head>/i,linkTags(prefix)+'</head>'));
  }
  if(localeRoot&&records.has('/en')){
    const locales=['en','pl'].filter(l=>records.has('/'+l)).map(l=>records.get('/'+l));
    const doc={schema:'public-site@1',canonical_url:origin+'/',title:'Tovernet',description:'Localized public site. Select a language.',language:null,representations:{markdown:origin+'/index.md',json:origin+'/index.json'},locales:locales.map(d=>({language:d.language,...d.representations}))};
    writePair(out,'/',doc,['# Tovernet','Select a language:',...locales.map(d=>'- ['+d.language+']('+d.representations.markdown+')'),''].join('\n'));
  }
  const missing=sitemapUrls.filter(s=>{const u=new URL(s);return u.origin===origin&&!records.has(normalize(u.pathname));});
  if(missing.length){const message='Missing public page companions for sitemap URLs:\n'+missing.join('\n');if(strict)throw Error(message);console.warn(message);}
  console.log('public content: '+records.size+' canonical pages, '+missing.length+' missing sitemap routes');
  return records;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
  const [out,origin,mode]=process.argv.slice(2);
  if(!out||!origin)throw Error('Usage: public-content-companions.mjs OUT ORIGIN [locale-root]');
  generate(path.resolve(out),origin,{localeRoot:mode==='locale-root',strict:process.env.PUBLIC_CONTENT_STRICT==='1'});
}
