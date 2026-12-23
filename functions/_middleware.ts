// Shared Pages middleware for static marketing companions. Directory routes keep their own API.
type Context = {request:Request; env:{ASSETS:{fetch(request:Request):Promise<Response>}}; next():Promise<Response>};
const TYPES={md:'text/markdown; charset=utf-8',json:'application/json; charset=utf-8'} as const;
type Format=keyof typeof TYPES;
const dynamic=/^\/(?:[^/]+\/)?(?:oferta(?:-dla)?|panel|pdf|checkout|login|auth|konto|studio|embed|api|_next|\.well-known)(?:\/|$)/;
function format(accept:string|null):Format|null{
  const prefs=(accept??'').split(',').map(p=>{const [type,...params]=p.toLowerCase().split(';');const q=Number(params.map(x=>x.trim()).find(x=>x.startsWith('q='))?.slice(2)??1);return {type:type.trim(),q:Number.isFinite(q)&&q>=0&&q<=1?q:0};});
  const q=(t:string)=>Math.max(0,...prefs.filter(p=>p.type===t).map(p=>p.q));
  const html=Math.max(q('text/html'),q('*/*')*.99,q('text/*'));
  if(q('text/markdown')>0&&q('text/markdown')>=html&&q('text/markdown')>=q('application/json'))return 'md';
  if(q('application/json')>0&&q('application/json')>html)return 'json';
  return null;
}
const companion=(p:string,f:Format)=>p.replace(/\/+$/,'')+'/index.'+f;
function vary(headers:Headers,key:string){const old=headers.get('Vary');if(!old?.split(',').some(x=>x.trim().toLowerCase()===key.toLowerCase())&&old!=='*')headers.set('Vary',old?old+', '+key:key);}
function discovery(p:string){return (['md','json'] as const).map(f=>'<'+companion(p,f)+'>; rel="alternate"; type="'+TYPES[f].split(';')[0]+'"').join(', ')+', </llms.txt>; rel="describedby"; type="text/plain"';}
async function asset(context:Context,p:string,f:Format):Promise<Response|null>{
  const url=new URL(context.request.url);url.pathname=companion(p,f);url.search='';url.hash='';
  // No credentials or conditional requests from the HTML representation.
  const response=await context.env.ASSETS.fetch(new Request(url,{method:context.request.method==='HEAD'?'HEAD':'GET'}));
  const type=response.headers.get('Content-Type')??'';
  if(response.status!==200||/text\/html/i.test(type)||f==='json'&&!/json/i.test(type))return null;
  return response;
}
export async function publicContent(context:Context):Promise<Response>{
  const {request}=context;
  if(request.method!=='GET'&&request.method!=='HEAD')return context.next();
  const url=new URL(request.url),p=url.pathname;
  if(dynamic.test(p)||p.includes('%')||p.includes('\\'))return context.next();
  const explicit=/^(.*)\/index\.(md|json)$/.exec(p);
  const base=explicit?(explicit[1]||'/'):p;
  if(!explicit&&/\.[^/]+$/.test(p))return context.next();
  const chosen=explicit?explicit[2] as Format:format(request.headers.get('Accept'));
  if(chosen){
    const res=await asset(context,base,chosen);
    if(res){
      const h=new Headers(res.headers);h.set('Content-Type',TYPES[chosen]);h.set('Content-Signal','search=yes, ai-input=yes, ai-train=yes');
      h.set('Access-Control-Allow-Origin','*');h.set('X-Content-Type-Options','nosniff');h.set('X-Robots-Tag','noindex');
      h.set('Cache-Control',explicit?'public, max-age=300':'private, no-store');vary(h,'Accept');
      h.delete('ETag');h.delete('Content-Length');h.set('Link',discovery(base));
      return new Response(request.method==='HEAD'?null:res.body,{status:200,headers:h});
    }
    if(explicit)return new Response(request.method==='HEAD'?null:chosen==='json'?'{"status":"not_found"}':'Not found\n',{status:404,headers:{'Content-Type':TYPES[chosen],'X-Robots-Tag':'noindex','Cache-Control':'no-store'}});
  }
  const res=await context.next();
  if(res.status!==200||!res.headers.get('Content-Type')?.includes('text/html'))return res;
  // Verify a companion exists rather than advertising one on noindex or missing pages.
  const probe=await asset(context,base,'json');
  if(!probe)return res;
  await probe.body?.cancel();
  const h=new Headers(res.headers);h.append('Link',discovery(base));vary(h,'Accept');
  return new Response(request.method==='HEAD'?null:res.body,{status:res.status,statusText:res.statusText,headers:h});
}
export const onRequest = publicContent;
