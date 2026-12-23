import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { generate } from './public-content-companions.mjs';

const origin='https://tovernet.online';
function fixture(t,site=origin){
 const dir=mkdtempSync(path.join(tmpdir(),'companions-'));t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const file=(rel,content)=>{const f=path.join(dir,rel);mkdirSync(path.dirname(f),{recursive:true});writeFileSync(f,content);};
 const html=(rel,url,body,robots='index,follow')=>file(rel,'<!DOCTYPE html><html lang="pl"><head><title>Test &amp; VAT</title><link rel="canonical" href="'+site+url+'"><meta name="robots" content="'+robots+'"><meta name="description" content="Opis"></head><body><header>navigation noise</header><main>'+body+'</main><footer>footer noise</footer></body></html>');
 const sitemap=(urls)=>file('sitemap.xml','<urlset>'+urls.map(u=>'<url><loc>'+site+u+'</loc></url>').join('')+'</urlset>');
 return {dir,file,html,sitemap,read:rel=>readFileSync(path.join(dir,rel),'utf8')};
}
test('both export layouts, correct discovery, public content and tables',t=>{
 const f=fixture(t);
 f.html('index.html','/','<h1>Strona główna</h1>');
 f.html('pay/index.html','/pay/','<h1>Płatności</h1><p>Kwota <strong>10 zł</strong>.</p><table><tr><th>Wpłata</th><th>Opłata</th></tr><tr><td>10</td><td>1,53</td></tr></table><details><summary>Przykład</summary><p>VAT 0,27 zł</p></details><div hidden><a href="/private">Hidden secret</a></div><script>window.x="<p>script noise</p>"</script><a href="/cennik/">Cennik</a>');
 f.html('cennik.html','/cennik','<h1>Cennik</h1>');
 f.sitemap(['/','/pay/','/cennik']);
 assert.equal(generate(f.dir,origin).size,3);
 const md=f.read('pay/index.md'),doc=JSON.parse(f.read('pay/index.json'));
 assert.match(md,/Kwota \*\*10 zł\*\*/);assert.match(md,/\| 10 \| 1,53 \|/);assert.match(md,/VAT 0,27 zł/);
 assert.doesNotMatch(md,/navigation noise|footer noise|Hidden secret|script noise/);
 assert.deepEqual(doc.links,[{label:'Cennik',url:origin+'/cennik/'}]);assert.equal(doc.title,'Test & VAT');assert.equal(doc.canonical_url,origin+'/pay/');
 assert.match(f.read('pay/index.html'),/type="text\/markdown" href="\/pay\/index.md"/);
 assert.ok(existsSync(path.join(f.dir,'cennik/index.json')));
});
test('noindex, aliases, checkout and missing sitemap fail safely',t=>{
 const f=fixture(t);f.html('index.html','/','<h1>Home</h1>');f.html('draft/index.html','/draft/','<p>draft</p>','noindex');
 f.html('alias/index.html','/','<p>alias</p>');f.html('zaplac/index.html','/zaplac/','<p>payment</p>');f.sitemap(['/']);
 generate(f.dir,origin);
 for(const p of ['draft','alias','zaplac'])assert.equal(existsSync(path.join(f.dir,p,'index.json')),false);
 const g=fixture(t);g.sitemap(['/missing/']);assert.throws(()=>generate(g.dir,origin),/Missing public page companions/);
});
test('Tovernet root links to generated language companions',t=>{
 const o='https://tovernet.online',f=fixture(t,o);
 for(const locale of ['en','pl'])f.html(locale+'.html','/'+locale,'<h1>'+locale+'</h1>');
 f.sitemap(['/en','/pl']);generate(f.dir,o,{localeRoot:true});
 const doc=JSON.parse(f.read('index.json'));assert.equal(doc.schema,'public-site@1');assert.equal(doc.locales.length,2);assert.match(f.read('index.md'),/https:\/\/tovernet.online\/pl\/index.md/);
});

test('Tovernet excludes demo content and routes absent from sitemap',t=>{
 const f=fixture(t);
 f.file('pl/index.html','<html lang="en"><head><title>Tovernet</title><link rel="canonical" href="'+origin+'/pl"></head><body><nav>Nav</nav><div><h1>Cennik</h1><p>599 zł</p><div data-agent-exclude><p>Demo data</p></div></div></body></html>');
 f.html('pl/oferta/private/index.html','/pl/oferta/private','<p>Confidential</p>');
 f.html('unsitemap/index.html','/unsitemap','<p>Not public</p>');
 f.sitemap(['/pl']); generate(f.dir,origin);
 const doc=JSON.parse(f.read('pl/index.json')); assert.equal(doc.language,'pl');
 assert.match(f.read('pl/index.md'),/599 zł/);assert.doesNotMatch(f.read('pl/index.md'),/Demo data|Nav/);
 assert.equal(existsSync(path.join(f.dir,'unsitemap/index.json')),false);
 assert.equal(existsSync(path.join(f.dir,'pl/oferta/private/index.json')),false);
});

test('adjacent inline elements keep a word boundary',t=>{
 const f=fixture(t);
 f.html('pl/index.html','/pl','<a href="/x"><span>Nowa strona</span><span>Pakiet ze stroną</span><strong>od 1 490 zł</strong></a><p>Cena <strong>149</strong> zł</p>');
 f.sitemap(['/pl']); generate(f.dir,origin);
 const md=f.read('pl/index.md');
 assert.match(md,/Nowa strona Pakiet ze stroną \*\*od 1 490 zł\*\*/);assert.match(md,/Cena \*\*149\*\* zł/);
});
