// Contrôle rapide avant chaque mise en ligne : node outils/verifier.mjs
// Vérifie la syntaxe du script, les noms de fonctions en double (une fonction déclarée deux fois
// remplace l'autre sans prévenir : c'est arrivé avec oq, l'Intrus affichait l'oral),
// la version (BUILD = version.json) et l'absence de tiret cadratin.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const dir=new URL('..',import.meta.url);
const html=readFileSync(new URL('index.html',dir),'utf8');
const js=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
const err=[];
try{new vm.Script(js)}catch(e){err.push('Syntaxe : '+e.message)}
const cnt={};for(const m of js.matchAll(/(?<![\w.$])function\s+([A-Za-z_$][\w$]*)/g))cnt[m[1]]=(cnt[m[1]]||0)+1;
const dup=Object.keys(cnt).filter(k=>cnt[k]>1);if(dup.length)err.push('Fonctions déclarées deux fois : '+dup.join(', '));
const views={};for(const m of js.matchAll(/(?<![\w$])V\.([A-Za-z_$][\w$]*)\s*=(?![=>])/g))views[m[1]]=(views[m[1]]||0)+1;
const vdup=Object.keys(views).filter(k=>views[k]>1);if(vdup.length)err.push('Vues définies deux fois : '+vdup.map(v=>'V.'+v).join(', '));
const b=(js.match(/const BUILD='([^']+)'/)||[])[1],v=JSON.parse(readFileSync(new URL('version.json',dir),'utf8')).build;
if(b!==v)err.push(`Version : BUILD ${b} ≠ version.json ${v}`);
for(const f of ['index.html','README.md']){const n=(readFileSync(new URL(f,dir),'utf8').match(/—/g)||[]).length;if(n)err.push(`${f} : ${n} tiret(s) cadratin(s)`)}
console.log(err.length?'À corriger :\n- '+err.join('\n- '):`Tout est bon (version ${b}).`);process.exit(err.length?1:0);
