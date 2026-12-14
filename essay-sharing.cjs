'use strict';
const summaries=require('./essay-share-summaries.json');
function summaryFor(essay) {
 const summary=summaries[essay.slug];
 if(typeof summary!=='string'||summary.length<120||summary.length>480||/[\r\n<>]/.test(summary))
  throw Error('An essay needs a plain-language share summary: '+essay.slug);
 return summary;
}
function messageFor({essay,url}) {
 return essay.title+'\n\n'+summaryFor(essay)+'\n\n'+url;
}
function whatsappFor(options) {
 return 'https://wa.me/?text='+encodeURIComponent(messageFor(options));
}
module.exports={summaryFor,messageFor,whatsappFor};
