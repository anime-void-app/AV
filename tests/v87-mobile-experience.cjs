'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

test('V87 mobile layer is bootstrapped on every core page without replacing the existing page system',()=>{
 const css=read('av-visual-85.css'),js=read('av-visual-85.js');
 assert.match(css,/@import url\("av-mobile-v87\.css\?v=87\.0"\)/);
 assert.match(js,/av-mobile-v87\.js\?v=87\.0/);
 assert.match(read('tests/v85-release-smoke.cjs'),/26 core pages/);
});

test('V87 mobile styling covers navigation, touch, responsive page layouts and reduced motion',()=>{
 const css=read('av-mobile-v87.css');
 for(const pattern of [
  /@media\(max-width:760px\)/,/@media\(max-width:390px\)/,
  /\.av78-dock\{/,/\.av-mobile-nav\{display:none!important\}/,
  /body\.av-profile-page \.stats-row/,/body\.av-watch-page #avPlayer/,
  /body\.av-history-page \.av-46-metrics/,/\.av-ambience-panel/,
  /prefers-reduced-motion:reduce/,/@keyframes av87-rise/
 ])assert.match(css,pattern);
 assert.doesNotMatch(css,/body\.av-watch-page \.avp2-tracker>\.controls\{display:grid!important/);
});

test('V87 mobile script is lightweight, progressive and never starts audio automatically',()=>{
 const js=read('av-mobile-v87.js');
 assert.match(js,/body\.classList\.add\('av-mobile-v87'\)/);
 assert.match(js,/IntersectionObserver/);
 assert.match(js,/prefers-reduced-motion/);
 assert.match(js,/av-atmosphere\.js\?v=25\.3/);
 assert.match(js,/AVAmbience\?\.version!=='25\.3'/);
 assert.match(js,/av-shell\.js\?v=21/);
 assert.doesNotMatch(js,/\.play\(\)|\.start\(\)/);
 assert.doesNotThrow(()=>new vm.Script(js,{filename:'av-mobile-v87.js'}));
});

test('mobile navigation uses one dock and includes the universe map',()=>{
 const app=read('av-app-78.js'),css=read('av-mobile-v87.css');
 assert.match(app,/map:\['Карта','Map'\]/);
 assert.match(app,/\['map','◎','universe\.html'\]/);
 assert.match(app,/key==='map'&&path==='universe\.html'/);
 assert.match(css,/\.av-mobile-nav\{display:none!important\}/);
 assert.doesNotThrow(()=>new vm.Script(app,{filename:'av-app-78.js'}));
});

test('existing ambience remains opt-in and the new assets are available offline',()=>{
 const audio=read('av-atmosphere.js'),sw=read('service-worker.js');
 assert.match(audio,/version:'25\.3'/);
 assert.match(audio,/button\.onclick=open/);
 assert.match(audio,/panel\.querySelector\('#avAmbiencePlay'\)\.onclick/);
 assert.match(sw,/av-AV-core-v87\.0/);
 assert.match(sw,/av-mobile-v87\.css\?v=87\.0/);
 assert.match(sw,/av-mobile-v87\.js\?v=87\.0/);
 for(const p of ['av-mobile-v87.js','av-visual-85.js','av-app-78.js','service-worker.js'])
  assert.doesNotThrow(()=>new vm.Script(read(p),{filename:p}));
});
