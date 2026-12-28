// Add verified storefront data before static rendering. Keep editorial copy intact.
module.exports = apps=>{
 const feeds=require('../data/store-history.json').listings;
 const ios=require('../data/store-media/ios.json');
 const languages=require('../data/languages.json').map(l=>l.code);
 for(const a of apps){
  const listings=feeds.filter(x=>x.slug===a.slug);
  const id=listings.find(x=>x.store==='play')?.id;
  for(const l of languages){
   const m=require('../data/store-media/'+l+'.json')[id];
   if(!m)continue;
   a.playDescription[l]=require('./production-description.cjs').publishedDescription(a.slug,l,m.description);
   const actual=m.verifiedLocale||l;
   if(languages.includes(actual))a.localizedScreenshots[actual]=m.shots;
  }
  const apple=ios[listings.find(x=>x.store==='ios')?.id];
  if(apple){a.iosDescription=apple.description;a.iosShots=apple.shots}
  a.updates=listings.flatMap(o=>o.history.map(e=>({...e,store:o.store}))).sort((a,b)=>b.date.localeCompare(a.date));
 }
};
