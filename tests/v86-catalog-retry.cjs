'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

test('catalog errors stay inline and loading state always recovers',()=>{
 const html=read('index.html');
 assert.match(html,/let catalogLoadError = false;/);
 assert.match(html,/apiLoading = true;\s*catalogLoadError = false;\s*render\(\);/);
 assert.match(html,/catalogLoadError = true;\s*\} finally \{\s*apiLoading = false;\s*render\(\);/);
 assert.doesNotMatch(html,/alert\(I24\.t\("Не удалось загрузить аниме/);
});

test('load more reveals local cards immediately and advances remote pages only on success',()=>{
 const html=read('index.html');
 const next=html.match(/function showNextCatalogPage\(\) \{[\s\S]*?\n\}/)?.[0];
 const loader=html.match(/async function loadAnimeFromApi\(options = \{\}\) \{[\s\S]*?\n\}/)?.[0];
 assert.ok(next,'showNextCatalogPage exists');
 assert.ok(loader,'loadAnimeFromApi exists');
 assert.match(next,/visibleCatalogCount < currentFilteredCount/);
 assert.match(next,/loadAnimeFromApi\(\{ revealMore: true \}\)/);
 assert.doesNotMatch(next,/visibleCatalogCount \+= 24/);
 assert.match(loader,/if \(revealMore\) visibleCatalogCount \+= 24;/);
 assert.doesNotMatch(loader,/alert\(/);
 assert.doesNotThrow(()=>new vm.Script(next+'\n'+loader,{filename:'catalog-loader.js'}));
});

test('retry state is localized, accessible and preserves already loaded cards',()=>{
 const html=read('index.html');
 const css=read('site-polish.css');
 assert.match(html,/Не удалось загрузить новые аниме\. Уже загруженные карточки сохранены\./);
 assert.match(html,/Повторить загрузку/);
 assert.match(html,/Retry loading/);
 assert.match(html,/filtered\.slice\(0, visibleCatalogCount\)/);
 assert.match(html,/visibleItems\.map\(cardHTML\)/);
 assert.match(html,/catalogStatus\.dataset\.state = catalogLoadError \? "error"/);
 assert.match(css,/av-catalog-status\[data-state="error"\]/);
});

test('PWA cache revision includes the updated catalogue recovery stylesheet',()=>{
 const html=read('index.html');
 const sw=read('service-worker.js');
 assert.match(html,/site-polish\.css\?v=48\.0/);
 assert.match(sw,/av-AV-core-v87\.0/);
 assert.match(sw,/site-polish\.css\?v=48\.0/);
 assert.doesNotThrow(()=>new vm.Script(sw,{filename:'service-worker.js'}));
});
