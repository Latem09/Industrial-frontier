const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map(),storage=new Map(),baseIds=['nav','view','title','eyebrow','context','cash','clock','speed','reset','mission','log','cloudStatus'];
const nothing=()=>{},canvas=new Proxy({createRadialGradient:()=>({addColorStop:nothing})},{get:(o,k)=>k in o?o[k]:nothing});
class Element {constructor(id){this.id=id;this.clientWidth=1000;this.clientHeight=650;this.width=1000;this.height=650;this.scrollTop=0;this.style={};this.dataset={};this.classList={toggle:nothing};this._html='';this.value='';this.options=[]}set innerHTML(v){this._html=String(v);for(const m of this._html.matchAll(/\bid=["']([^"']+)["']/g)){if(!elements.has(m[1]))elements.set(m[1],new Element(m[1]))}}get innerHTML(){return this._html}set textContent(v){this._html=String(v)}get textContent(){return this._html}getContext(){return canvas}querySelector(){return null}contains(){return false}insertAdjacentHTML(pos,v){this.innerHTML+=v}getBoundingClientRect(){return {width:this.clientWidth,height:this.clientHeight,left:0,top:0}}scrollIntoView(){}}
for(let id of baseIds)elements.set(id,new Element(id));
const ctx={console,Date,Math,JSON,performance:{now:()=>1},setInterval:nothing,setTimeout:nothing,clearTimeout:nothing,devicePixelRatio:1,confirm:()=>true,prompt:()=>null,document:{body:{classList:{toggle:nothing}},getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[],addEventListener:nothing,hidden:false},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},scrollTo:nothing};
ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
for(let f of ['catalogue.js','data.js','engine.js','ui.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
const run=code=>vm.runInContext(code,ctx);
function renderOnly(code){for(let id of [...elements.keys()])if(!baseIds.includes(id))elements.delete(id);run(code);}
for(let p of ['dash','map','hq','infra','ships','fleet','routes','market','fin','recipes','atlas','research']){renderOnly(`go('${p}')`);assert(elements.get('view').innerHTML.length>100,p)}
for(let section of ['land','hq','exploration','space','industry']){renderOnly(`go('research');setResearchTab('${section}')`);let branches=run(`Object.keys(G.TREES['${section}'])`);for(let br of branches){renderOnly(`setResearchBranch(${JSON.stringify(br)})`);assert(elements.get('view').innerHTML.includes('technologies'))}}
renderOnly(`s.cash=1e9;s.sites.mine.explored=true;s.kits.mine.module=1;G.chooseLanding(s,50,50,'mine');if(!G.port(s,'mine')){for(let y=0;y<100&&!G.port(s,'mine');y++)for(let x=0;x<100&&!G.port(s,'mine');x++)G.chooseLanding(s,x,y,'mine')}selectPlanet('mine')`);
for(let tab of ['surface','overview','stocks','routes','trains'])renderOnly(`setPlanetTab('${tab}')`);
renderOnly(`go('fleet');G.buy(s,'explorer');G.buy(s,'builder');fleetTab='explorer';render()`);
renderOnly(`go('map');selection={type:'planet',id:'s0_0'};if(G.PLANETS.s0_0)detail()`);
renderOnly(`go('atlas');setAtlasTab('unique')`);assert(elements.get('view').innerHTML.includes('Ferrath'));
renderOnly(`selectPlanet('mine');s.research.rail=true;s.research.station=true;s.research.loco1=true;s.research.wagonsolid1=true;let points;outer:for(let y=0;y<100;y++)for(let x=0;x<90;x++)if(G.infrastructurePreview(s,'mine','rail',[[x,y],[x+10,y]])){points=[[x,y],[x+10,y]];break outer}G.buildInfrastructure(s,'mine','rail',points);for(let p of points){W().revealed[p[1]*100+p[0]]=1;s.kits.mine.station=1;G.place(s,'station',...p,'mine')}s.kits.mine.loco1=1;s.kits.mine.wagonsolid1=1;setPlanetTab('trains');openTrainForm();for(let b of trainStops())trainDraft.stops[b.id].on=true;renderTrainForm()`);
assert(elements.get('trainForm').innerHTML.includes('Charge min.'));
for(let el of elements.values())for(let m of el.innerHTML.matchAll(/(?:onclick|onchange|oninput)="([^"]*)"/g)){try{new Function(m[1].replaceAll('&amp;','&').replaceAll('&quot;','"'))}catch(e){throw Error('Attribut invalide '+m[1]+': '+e.message)}}
console.log('PASS UI : 12 pages, 5 sections et sous-arbres, surfaces, flotte, atlas dans DOM simulé.');
