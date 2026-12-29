try{history.scrollRestoration='manual'}catch(e){}
/* Chez les K : démarrage. Aucune donnée de famille ici : tout vient du téléphone ou du script de la famille. */
var CK=(function(){
 var LS=window.localStorage,get=function(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}},put=function(k,v){try{if(v==null)LS.removeItem(k);else LS.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
 var D=new Date(),p2=function(n){return String(n).padStart(2,'0')},dd=/\/demo\/(index\.html)?$/.test(location.pathname),demo=dd||/[?&#]demo\b/.test(location.href),NS=demo?'ckd_':'ck_';
 var b64=function(s){return decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))))},e64=function(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 /* la démo a sa propre adresse (chez-k/demo/), hors de l'appli installée : les anciens liens « ?demo » y mènent. Un lien rouvert repart toujours de la porte. */
 if(demo&&!dd&&/github\.io$/.test(location.hostname)){location.replace(location.origin+'/chez-k/demo/');document.documentElement.style.display='none'}
 if(dd)try{if(!sessionStorage.getItem('ckd_on')){['cfg','s_p1','q_p1','s_p2'].forEach(function(k){put(NS+k,null)});sessionStorage.setItem('ckd_on','1')}}catch(e){}
 var C=get(NS+'cfg',{});
 if(!demo){var m=location.hash.match(/#f=([\w-]+)/);if(m)try{var o=JSON.parse(b64(m[1]));if(o.u&&o.k&&(o.u!==C.u||o.k!==C.fk)){C={u:o.u,fk:o.k,tk:{},prof:C.u===o.u?C.prof:null};put(NS+'cfg',C)}}catch(e){}}
 /* retour de Google (connexion d'un compte) : la réponse est mise de côté et retirée de l'adresse */
 try{var Q=new URLSearchParams(location.search),st=Q.get('state')||'';if(!demo&&/^(gg|bk)\w+$/.test(st)&&(Q.get('code')||Q.get('error'))){put(NS+(st.slice(0,2)==='bk'?'br':'gr'),{t:Date.now(),st:st,code:Q.get('code')||'',err:Q.get('error')||''});history.replaceState(null,'',location.pathname)}}catch(e){}
 var who=C.who&&C.tk&&C.tk[C.who]?C.who:null,base=who?get(NS+'s_'+who,null):null,B=base&&base.b||{},P={};
 Object.keys(B).forEach(function(k){if(k.slice(0,2)==='P|')try{P[k.slice(2)]=JSON.parse(B[k])}catch(e){}});
 if(!Object.keys(P).length)(C.prof||[]).forEach(function(q){P[q.id]={n:q.n,c:q.c,av:q.av,avm:q.avm||undefined,child:q.child||undefined,adm:q.adm||undefined,noapp:q.noapp||undefined}});
 if(!Object.keys(P).length)P={p1:{n:'Adulte 1',c:'#cfe6ff',av:0},p2:{n:'Adulte 2',c:'#ffe0c2',av:1}};
 var last=0;
 return{v:'V2.34',R:dd?'../../chez-les-k/':'',demo:demo,NS:NS,get:get,put:put,e64:e64,cfg:C,who:who,rev:base&&base.rev||0,base:B,q:who?get(NS+'q_'+who,{}):{},P:P,fam:C.fam||'',pinMsg:'',sv:get(NS+'sv',''),
  today:D.getFullYear()+'-'+p2(D.getMonth()+1)+'-'+p2(D.getDate()),y:D.getFullYear(),m:D.getMonth()+1,d:D.getDate(),
  ref:(function(){var o={};Object.keys(B).forEach(function(k){if(k.slice(0,4)==='ref|')try{Object.assign(o,JSON.parse(B[k]))}catch(e){}});return o})(),
  id:function(){var n=Date.now()*8+Math.floor(Math.random()*8);if(n<=last)n=last+1;last=n;return n},
  link:function(){return C.u?location.origin+location.pathname+'#f='+e64(JSON.stringify({u:C.u,k:C.fk})):location.origin+location.pathname},
  save:function(){put(NS+'cfg',C)}}})();
var REF=CK.ref;Object.keys(REF.PRECO||{}).forEach(function(k){REF.PRECO[k].L.forEach(function(r){if(typeof r[4]==='string')r[4]=new RegExp(r[4],'i')})});var TODAY=CK.today;function nm(k){return CK.P[k]?CK.P[k].n:({p1:'Adulte 1',p2:'Adulte 2',k1:'Enfant 1',k2:'Enfant 2'})[k]||k}
