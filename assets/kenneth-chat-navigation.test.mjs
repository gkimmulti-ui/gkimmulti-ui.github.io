import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chatLabels,routeQuestion,contextualAnswer} from './kenneth-chat-navigation.mjs';
const catalog=JSON.parse(readFileSync(new URL('../data/chat-catalog.json',import.meta.url),'utf8'));
function answer(q,last='',lang='ko'){
 const route=routeQuestion(q,catalog,last);
 assert.ok(route,q);
 return contextualAnswer(route,catalog,{},lang);
}
test('remembers the selected app and filters links to the requested platform',()=>{
 const initial=answer('\ub77c\uc774\ud2b8\uc5d8\uc774\ub514 \uc54c\ub824\uc918');
 assert.equal(initial.cards[0].slug,'lightled');
 let response=answer('\uc544\uc774\ud3f0\uc5d0\uc11c\ub3c4 \ub3fc?',initial.cards[0].slug);
 assert.match(response.message,/App Store/);
 assert.equal(response.cards[0].links.filter(x=>x.url.includes('apps.apple.com')).length,1);
 assert.ok(!response.cards[0].links.some(x=>x.url.includes('play.google.com')));
 response=answer('and on Android?',initial.cards[0].slug,'en');
 assert.match(response.message,/Google Play/);
 assert.ok(!response.cards[0].links.some(x=>x.url.includes('apps.apple.com')));
});
test('explicit new app overrides context; broad questions keep original path',()=>{
 assert.equal(answer('QuestMio \uc124\uce58','lightled').cards[0].slug,'questmio');
 assert.equal(routeQuestion('\uc544\uc774\ud3f0 \uc571 \ucd94\ucc9c\ud574\uc918',catalog,'lightled'),null);
 assert.equal(routeQuestion('Light LED vs Boopiri',catalog,'lightled'),null);
 assert.equal(routeQuestion('\uc544\uc774\ud3f0\uc5d0\uc11c\ub3c4 \ub3fc?',catalog,''),null);
});
test('recognizes four remaining closed tests and never invents public download links',()=>{
 for(const slug of ['wearsays','pausepip','questmio','christ-miles']){
  const reply=answer(slug+' download','','en');
  assert.equal(reply.category,'availability');
  assert.match(reply.message,/closed testing/);
  assert.ok(reply.links[0].url.includes('/upcoming/'));
  assert.equal(reply.cards[0].links.filter(x=>/play\.google|apps\.apple/.test(x.url)).length,0);
 }
});
test('uses the exact public store when published; never generalizes across stores',()=>{
 const bday=answer('bdayori download','','en');
 assert.match(bday.message,/Available on Google Play/);
 assert.ok(bday.cards[0].links.some(x=>x.url.endsWith('com.kennethapp.bdayori')));
 assert.ok(!bday.cards[0].links.some(x=>x.url.includes('apps.apple.com')));
 const boopiri=answer('\ubd80\ud53c\ub9ac \ub098\uc654\uc5b4?');
 assert.match(boopiri.message,/Google Play/);
 assert.ok(boopiri.cards[0].links.some(x=>x.url.endsWith('com.kennethapp.boopiri')));
 const ios=answer('\uc544\uc774\ud3f0\uc5d0\uc11c\ub3c4 \ub3fc?','boopiri');
 assert.match(ios.message,/\uc544\uc9c1 \ud655\uc778\ub418\uc9c0/);
 assert.equal(ios.cards[0].links.length,1);
 assert.equal(ios.links.length,0);
 assert.match(answer('Light LED app store','boopiri','en').message,/Available on App Store/);
});
test('feedback buttons have localized labels in every homepage locale',()=>{
 for(const locale of ['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'])assert.equal(chatLabels(locale).filter(Boolean).length,9);
});
