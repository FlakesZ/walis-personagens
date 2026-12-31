// Regras da conversa, sem tela: da para testar em Node.
(function(R){
const VENCE={graca:'bronca',bronca:'manha',manha:'graca'};           // graca desarma bronca, bronca corta manha, manha amolece graca
const NOME={graca:'Graça',bronca:'Bronca',manha:'Manha'};
const COMP={
 pitaco:{nome:'Pitaco',golpes:[['Comentário','graca'],['Replay Dramático','manha']]},
 lyra:{nome:'Lyra',golpes:[['Olhar de Colo','manha'],['Rosnadinha','bronca']]},
 zeca:{nome:'Zeca',golpes:[['Bronca Quente','bronca'],['Piada Crocante','graca']]}};
const ADV={capivara:{nome:'Capivara',vontade:24,forca:5,ordem:[['Preguiça','manha'],['Patinho Fofo','graca'],['Patinho Fofo','graca'],['Preguiça','manha']]}};
const forca=(meu,dele)=>VENCE[meu]===dele?2:VENCE[dele]===meu?0:1;    // 2 forte, 1 normal, 0 fraco
const nova=(c,a)=>({c,a,animo:20,max:20,von:ADV[a].vontade,vmax:ADV[a].vontade,t:0,foco:0});
const proximo=b=>ADV[b.a].ordem[b.t%ADV[b.a].ordem.length];
function turno(b,acao){ // acao: 0, 1 ou 'escutar'
 const [gn,gh]=proximo(b),r={golpeDele:gn,humorDele:gh};let rec=ADV[b.a].forca;
 if(acao==='escutar'){rec=Math.ceil(rec/2)-1;r.cura=b.foco?0:Math.min(3,b.max-b.animo);b.animo+=r.cura;b.foco=3;r.tipo='escutar'}
 else{const [n,h]=COMP[b.c].golpes[acao],f=forca(h,gh);r.nome=n;r.humor=h;r.f=f;r.dano=[3,5,8][f]+b.foco;b.foco=0;b.von=Math.max(0,b.von-r.dano);if(f===2)rec=Math.ceil(rec/2);if(f===0)rec+=1}
 if(b.von<=0){r.fim='venceu';return r}
 r.rec=rec;b.animo=Math.max(0,b.animo-rec);b.t++;if(b.animo<=0)r.fim='perdeu';return r}
Object.assign(R,{VENCE,NOME,COMP,ADV,forca,nova,proximo,turno});
})(typeof module!=='undefined'?module.exports:(window.REGRAS={}));
