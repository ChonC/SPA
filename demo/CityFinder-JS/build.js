import fs from 'node:fs';
const read = p=>fs.readFileSync(new URL(p, import.meta.url),'utf8');
const files = JSON.parse(read('order.json'));
const modules = files.map(path=>read('src/'+path).replace(/^import .*;$/gm,'').replace(/^export class /gm,'class '));
const resources = {};
for(const name of ['houston','austin']){
  const map = fs.readFileSync(new URL('src/'+name+'Map.gif',import.meta.url)).toString('base64');
  resources[name] = {map:'data:image/gif;base64,'+map, xml:read('src/'+name+'XML.txt')};
}
const script = '"use strict";\n'+modules.join('\n')+'\nCityFinder.main('+
  JSON.stringify(resources).replace(/</g,'\\u003c')+');';
new Function(script);
const html = read('page.html').replace('/* THEME */',()=>read('style.css'))
  .replace('/* MODULES */',()=>script.replace(/<\/script/gi,'<\\/script'));
fs.writeFileSync(new URL('CityFinder.html', import.meta.url),html.replace(/<a id="source".*?<\/a>/,''));
if(process.argv[2])fs.writeFileSync(process.argv[2],html.replace('<a id="source"', '<a href="./CityFinder.html" download>오프라인 HTML</a><a id="source"'));
