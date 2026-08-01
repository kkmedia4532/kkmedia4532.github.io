(function(){
  /* ================= NAME SETTINGS ================= */
  var NEW_NAME='Krishnendu Kander';
  var NEW_FIRST='Krishnendu';
  var NEW_INITIALS='KK';
  var OLD_NAME_RE=/(Subrata\s*Pramanik|Krishnendu\s*Pramanik|Subrata\s*Kander)/gi;
  var OLD_FIRST_RE=/\bSubrata\b/g;
  /* ================================================= */

  /* ---- fixed group lists (each shows its own + button) ---- */
  var MUSIC_LANGS=['Bengali','Hindi','Marathi','Bhojpuri','Odia','Tamil','Telugu','Kannada','Malayalam'];
  var MOVIE_LANGS=['Hindi','Bengali','Bhojpuri','Odia','Tamil','Kannada','Malayalam'];
  var FOOD_CATS=['Veg','Non-Veg'];
  var PLACE_STATES=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi'];
  var GAME_LIST=['Cricket','Football','Chess','Kabaddi','Badminton','Tennis','Hockey','Table Tennis','Athletics','Wrestling'];
  var FIXED={movies:MOVIE_LANGS,food:FOOD_CATS,places:PLACE_STATES,games:GAME_LIST};

  /* ---- rotating multilingual welcome + name (best-effort transliterations; editable) ---- */
  var LANGS=[
    {greet:'Welcome',        name:'Krishnendu Kander'},
    {greet:'\u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE',           name:'\u0995\u09C3\u09B7\u09CD\u09A3\u09C7\u09A8\u09CD\u09A6\u09C1 \u0995\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0'},
    {greet:'\u0938\u094D\u0935\u093E\u0917\u0924 \u0939\u0948',      name:'\u0915\u0943\u0937\u094D\u0923\u0947\u0902\u0926\u0941 \u0915\u093E\u0902\u0926\u093E\u0930'},
    {greet:'\u0938\u094D\u0935\u093E\u0917\u0924 \u0906\u0939\u0947', name:'\u0915\u0943\u0937\u094D\u0923\u0947\u0902\u0926\u0941 \u0915\u093E\u0902\u0926\u093E\u0930'},
    {greet:'\u0BA8\u0BB2\u0BCD\u0BB5\u0BB0\u0BB5\u0BC1',            name:'\u0B95\u0BBF\u0BB0\u0BC1\u0BB7\u0BCD\u0BA3\u0BC7\u0BA8\u0BCD\u0BA4\u0BC1 \u0B95\u0BBE\u0BA8\u0BCD\u0BA4\u0BBE\u0BB0\u0BCD'},
    {greet:'\u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02',           name:'\u0C15\u0C43\u0C37\u0C4D\u0C23\u0C47\u0C02\u0C26\u0C41 \u0C15\u0C3E\u0C02\u0C26\u0C3E\u0C30\u0C4D'},
    {greet:'\u0CB8\u0CCD\u0CB5\u0CBE\u0C97\u0CA4',                 name:'\u0C95\u0CC3\u0CB7\u0CCD\u0CA3\u0CC7\u0C82\u0CA6\u0CC1 \u0C95\u0CBE\u0C82\u0CA6\u0CBE\u0CB0\u0CCD'},
    {greet:'\u0D38\u0D4D\u0D35\u0D3E\u0D17\u0D24\u0D02',           name:'\u0D15\u0D43\u0D37\u0D4D\u0D23\u0D47\u0D28\u0D4D\u0D26\u0D41 \u0D15\u0D3E\u0D28\u0D4D\u0D26\u0D3E\u0D7C'},
    {greet:'\u0AB8\u0ACD\u0AB5\u0ABE\u0A97\u0AA4 \u0A9B\u0AC7',    name:'\u0A95\u0AC3\u0AB7\u0ACD\u0AA3\u0AC7\u0AA8\u0ACD\u0AA6\u0AC1 \u0A95\u0ABE\u0A82\u0AA6\u0ABE\u0AB0'},
    {greet:'\u0A1C\u0A40 \u0A06\u0A07\u0A06\u0A02 \u0A28\u0A42\u0A70', name:'\u0A15\u0A4D\u0A30\u0A3F\u0A38\u0A3C\u0A28\u0A47\u0A02\u0A26\u0A41 \u0A15\u0A3E\u0A02\u0A26\u0A3E\u0A30'},
    {greet:'\u0B38\u0B4D\u0B71\u0B3E\u0B17\u0B24',                 name:'\u0B15\u0B43\u0B37\u0B4D\u0B23\u0B47\u0B28\u0B4D\u0B26\u0B41 \u0B15\u0B3E\u0B28\u0B4D\u0B26\u0B3E\u0B30'},
    {greet:'\u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE',           name:'\u0995\u09C3\u09B7\u09CD\u09A3\u09C7\u09A8\u09CD\u09A6\u09C1 \u0995\u09BE\u09A8\u09CD\u09A6\u09BE\u09F0'}
  ];

  /* ---------- FORCE THE NEW NAME EVERYWHERE ---------- */
  function fixNameStr(s){
    if(typeof s!=='string'||!s) return s;
    OLD_NAME_RE.lastIndex=0;
    return s.replace(OLD_NAME_RE,NEW_NAME);
  }
  function curName(){
    try{if(typeof DATA!=='undefined'&&DATA&&DATA.profile&&DATA.profile.name)return DATA.profile.name;}catch(e){}
    return NEW_NAME;
  }
  function fixName(){
    /* 1. the data itself — ONLY migrate the old name, never lock the new one */
    try{
      if(typeof DATA!=='undefined'&&DATA&&DATA.profile){
        OLD_NAME_RE.lastIndex=0;
        if(!DATA.profile.name||OLD_NAME_RE.test(DATA.profile.name))DATA.profile.name=NEW_NAME;
        OLD_NAME_RE.lastIndex=0;
        ['tagline','status'].forEach(function(k){if(DATA.profile[k])DATA.profile[k]=fixNameStr(DATA.profile[k]);});
      }
      if(typeof DATA!=='undefined'&&DATA&&DATA.content){
        for(var k in DATA.content){if(typeof DATA.content[k]==='string')DATA.content[k]=fixNameStr(DATA.content[k]);}
      }
    }catch(e){}
    var NM=curName(),FIRST=(NM.split(' ')[0]||NM);
    var INI=NM.split(' ').map(function(w){return w[0]||'';}).join('').slice(0,2).toUpperCase()||NEW_INITIALS;
    /* 2. visible text on the page */
    try{
      var h=document.getElementById('heroName');
      if(h&&!(typeof EDIT!=='undefined'&&EDIT&&document.activeElement===h))h.textContent=NM;
      var nb=document.getElementById('navBrand'); if(nb)nb.textContent=FIRST;
      var sn=document.querySelector('.splash-name'); if(sn)sn.textContent=NM;
      document.title=NM;
      document.querySelectorAll('footer .ed[data-field="name"]').forEach(function(el){
        if(!(typeof EDIT!=='undefined'&&EDIT&&document.activeElement===el))el.textContent=NM;
      });
      var av=document.getElementById('avatar');
      if(av&&!av.querySelector('img'))av.textContent=INI;
    }catch(e){}
    /* 3. meta / SEO tags */
    try{
      [['meta[property="og:title"]',NM],['meta[name="twitter:title"]',NM]].forEach(function(p){
        var m=document.head.querySelector(p[0]); if(m)m.setAttribute('content',p[1]);
      });
      ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(function(sel){
        var m=document.head.querySelector(sel);
        if(m)m.setAttribute('content',fixNameStr(m.getAttribute('content')||''));
      });
      var ld=document.getElementById('ldjson');
      if(ld){try{var o=JSON.parse(ld.textContent);o.name=NM;ld.textContent=JSON.stringify(o);}catch(x){}}
      var fav=document.querySelector("link[rel='icon']");
      if(fav&&/%3ESP%3C/.test(fav.href))fav.href=fav.href.replace('%3ESP%3C','%3E'+INI+'%3C');
    }catch(e){}
  }

  function startSplashRotation(){
    var greet=document.querySelector('.splash-greet');
    var name=document.querySelector('.splash-name');
    if(!greet&&!name) return;
    var i=0,iv=null,stop=false;
    function tick(){
      var sp=document.getElementById('splash');
      if(stop||!sp||sp.classList.contains('hide')){if(iv)clearInterval(iv);stop=true;return;}
      var L=LANGS[i%LANGS.length]; i++;
      try{if(greet)greet.textContent=L.greet;if(name)name.textContent=L.name;}catch(e){}
    }
    iv=setInterval(tick,240);
    tick();
    setTimeout(function(){stop=true;if(iv)clearInterval(iv);},4000);
  }
  /* ---- rotate the BIG hero name through Indian scripts ---- */
  function startHeroRotation(){
    var el=document.getElementById('heroName');
    if(!el) return;
    try{
      var st=document.createElement('style');
      st.textContent='#heroName{transition:opacity .35s ease}';
      (document.head||document.documentElement).appendChild(st);
    }catch(e){}
    var i=0;
    setInterval(function(){
      var h=document.getElementById('heroName');
      if(!h) return;
      if(typeof EDIT!=='undefined'&&EDIT){
        try{h.textContent=curName();h.style.opacity='1';}catch(e){}
        return;
      }
      i++;
      var L=LANGS[i%LANGS.length];
      h.style.opacity='0';
      setTimeout(function(){
        var h2=document.getElementById('heroName');
        if(!h2) return;
        h2.textContent=(i%LANGS.length===0)?curName():L.name;
        h2.style.opacity='1';
      },360);
    },2600);
  }

  function fixSplashSub(){var s=document.querySelector('.splash-sub');if(s&&/research\s*scholar/i.test(s.textContent))s.textContent=s.textContent.replace(/research\s*scholar/ig,'Researcher');}
  var RS=/research\s*scholar/ig;
  function fixResearcher(){
    /* deep-walk every string in DATA (experience roles, tagline, status, eyebrow, custom sections...) */
    function walk(o,depth){
      if(!o||depth>6) return;
      if(Array.isArray(o)){for(var i=0;i<o.length;i++){var v=o[i];if(typeof v==='string'){if(RS.test(v)){RS.lastIndex=0;o[i]=v.replace(RS,'Researcher');}RS.lastIndex=0;}else walk(v,depth+1);}return;}
      if(typeof o==='object'){for(var k in o){if(!Object.prototype.hasOwnProperty.call(o,k))continue;var val=o[k];
        if(typeof val==='string'){if(val.length<4000){RS.lastIndex=0;if(RS.test(val)){RS.lastIndex=0;o[k]=val.replace(RS,'Researcher');}RS.lastIndex=0;}}
        else walk(val,depth+1);}}
    }
    try{walk(DATA,0);}catch(e){}
    /* static hero text that isn't re-rendered from DATA */
    try{
      ['.eyebrow','.tagline','.hero-status span','.splash-sub'].forEach(function(sel){
        document.querySelectorAll(sel).forEach(function(el){
          RS.lastIndex=0;
          if(RS.test(el.textContent)){RS.lastIndex=0;el.textContent=el.textContent.replace(RS,'Researcher');}
          RS.lastIndex=0;
        });
      });
    }catch(e){}
  }

  function uniq(a){var o=[],s={};a.forEach(function(x){if(x!=null&&!s[x]){s[x]=1;o.push(x);}});return o;}
  function groupsOf(coll,gf,fixed){var present=(DATA[coll]||[]).map(function(m){return m[gf]||'Other';});return uniq((fixed||[]).concat(present));}

  /* ---------- new renderGrouped: per-group + button ---------- */
  function renderGroupedNew(coll,listId,gf,o){
    var L=document.getElementById(listId); if(!L) return; L.innerHTML='';
    var order=FIXED[coll]?groupsOf(coll,gf,FIXED[coll]):groupsOf(coll,gf,null);
    var byG={}; (DATA[coll]||[]).forEach(function(m){var g=m[gf]||'Other';(byG[g]=byG[g]||[]).push(m);});
    order.forEach(function(g){
      var items=byG[g]||[];
      var head=document.createElement('div');head.style.cssText='margin:18px 0 8px;cursor:pointer;user-select:none';
      head.innerHTML='<h3 style="font-size:19px;font-weight:800;display:inline-block;background:linear-gradient(90deg,var(--c1),var(--c3),var(--c2));-webkit-background-clip:text;background-clip:text;color:transparent">'+esc(g)+'</h3><span class="crt" style="color:var(--c3);margin-left:8px;font-size:14px">'+(items.length?'\u25be':'\u25b8')+'</span>';
      L.appendChild(head);
      var grid=document.createElement('div');grid.className='grid g2';grid.style.marginBottom='4px';grid.style.display=items.length?'':'none';
      items.forEach(function(m){
        var c=document.createElement('div');c.className='card';
        var inner=proofBlock(coll,m);
        inner+='<span class="badge ed" data-coll="'+coll+'" data-id="'+m.id+'" data-field="'+gf+'">'+esc(m[gf]||'')+'</span>';
        inner+='<h4 class="ed" data-coll="'+coll+'" data-id="'+m.id+'" data-field="'+o.t+'" style="margin-top:6px">'+esc(m[o.t]||'')+'</h4>';
        if(o.s)inner+='<div class="sub ed" data-coll="'+coll+'" data-id="'+m.id+'" data-field="'+o.s+'">'+esc(m[o.s]||'')+'</div>';
        if(o.d)inner+='<p class="ed" data-coll="'+coll+'" data-id="'+m.id+'" data-field="'+o.d+'" style="font-size:14px;margin-top:4px">'+esc(m[o.d]||'')+'</p>';
        c.innerHTML='<div class="row"><div style="flex:1">'+inner+'</div><button class="del-x" data-del="'+coll+'" data-id="'+m.id+'">\u00d7</button></div>';
        grid.appendChild(c);
      });
      L.appendChild(grid);
      var add=document.createElement('button');add.className='add-btn';add.type='button';add.textContent='+ Add to '+g;
      add.onclick=function(){addItemToGroup(coll,gf,g,o);};
      L.appendChild(add);
      head.onclick=function(){var hid=grid.style.display==='none';grid.style.display=hid?'':'none';head.querySelector('.crt').textContent=hid?'\u25be':'\u25b8';};
    });
  }

  function addItemToGroup(coll,gf,val,o){
    if(!Array.isArray(DATA[coll]))DATA[coll]=[];
    var it={id:nid(DATA[coll])}; it[gf]=val; it[o.t]='New entry'; if(o.s)it[o.s]=''; if(o.d)it[o.d]=''; it.img='';
    DATA[coll].push(it); save(); renderAll();
  }

  /* ---------- new renderMusic: per-language + button ---------- */
  function renderMusicNew(){
    var L=document.getElementById('musicList'); if(!L) return; L.innerHTML='';
    var order=groupsOf('music','lang',MUSIC_LANGS);
    var byG={}; (DATA.music||[]).forEach(function(m){var g=m.lang||'Other';(byG[g]=byG[g]||[]).push(m);});
    order.forEach(function(g){
      var items=byG[g]||[];
      var head=document.createElement('div');head.style.cssText='margin:16px 0 8px;cursor:pointer;user-select:none';
      head.innerHTML='<h3 style="font-size:19px;font-weight:800;display:inline-block;background:linear-gradient(90deg,var(--c1),var(--c3),var(--c2));-webkit-background-clip:text;background-clip:text;color:transparent">\ud83c\udfb5 '+esc(g)+'</h3><span class="crt" style="color:var(--c3);margin-left:8px;font-size:14px">'+(items.length?'\u25be':'\u25b8')+'</span>';
      L.appendChild(head);
      var grid=document.createElement('div');grid.className='grid g2';grid.style.marginBottom='4px';grid.style.display=items.length?'':'none';
      items.forEach(function(m){
        var c=document.createElement('div');c.className='card';
        var linkPart=EDIT?('<div style="font-size:12px;margin-top:8px;color:var(--c2)">Link: <span class="ed" data-coll="music" data-id="'+m.id+'" data-field="link">'+esc(m.link||'')+'</span></div>'):(m.link?('<a class="chip" style="margin-top:10px;text-decoration:none" href="'+esc(m.link)+'" target="_blank">\u25b6 Listen</a>'):'');
        c.innerHTML='<div class="row"><div style="flex:1">'+photoStrip('music',m)
          +'<span class="badge ed" data-coll="music" data-id="'+m.id+'" data-field="lang">'+esc(m.lang)+'</span>'
          +'<h4 class="ed" data-coll="music" data-id="'+m.id+'" data-field="title" style="margin-top:6px">'+esc(m.title)+'</h4>'
          +'<div class="sub ed" data-coll="music" data-id="'+m.id+'" data-field="artist">'+esc(m.artist)+'</div>'
          +(m.audio?('<audio controls src="'+m.audio+'"></audio>'):'')
          +(EDIT?('<div class="aud-btn" data-audiocoll="music" data-audioid="'+m.id+'" data-audiofield="audio">\ud83c\udfb5 '+(m.audio?'Replace':'Add')+' audio</div>'):'')
          +linkPart+'</div><button class="del-x" data-del="music" data-id="'+m.id+'">\u00d7</button></div>';
        grid.appendChild(c);
      });
      L.appendChild(grid);
      var add=document.createElement('button');add.className='add-btn';add.type='button';add.textContent='+ Add to '+g;
      add.onclick=function(){if(!Array.isArray(DATA.music))DATA.music=[];DATA.music.push({id:nid(DATA.music),lang:g,title:'Song / album name',artist:'Artist',link:'',audio:''});save();renderAll();};
      L.appendChild(add);
      head.onclick=function(){var hid=grid.style.display==='none';grid.style.display=hid?'':'none';head.querySelector('.crt').textContent=hid?'\u25be':'\u25b8';};
    });
  }

  /* ---------- Conference + Journal (link + place) ---------- */
  function linkRow(coll,it){
    if(EDIT) return '<div class="proofln">\ud83d\udd17 Link: <span class="ed" data-coll="'+coll+'" data-id="'+it.id+'" data-field="link">'+esc(it.link||'')+'</span></div>';
    return it.link?('<a class="chip proofchip" href="'+esc(it.link)+'" target="_blank">\u2197 View / Link</a>'):'';
  }
  function renderPubLike(coll,listId){
    if(!Array.isArray(DATA[coll]))DATA[coll]=[];
    var L=document.getElementById(listId); if(!L) return; L.innerHTML='';
    DATA[coll].forEach(function(p){
      var c=document.createElement('div');c.className='card';c.style.marginBottom='14px';
      c.innerHTML='<div class="row"><div style="flex:1">'+photoStrip(coll,p)
        +'<span class="badge ed" data-coll="'+coll+'" data-id="'+p.id+'" data-field="year">'+esc(p.year||'')+'</span>'
        +'<h4 class="ed" data-coll="'+coll+'" data-id="'+p.id+'" data-field="title" style="margin-top:6px">'+esc(p.title||'')+'</h4>'
        +'<div class="sub ed" data-coll="'+coll+'" data-id="'+p.id+'" data-field="place">'+esc(p.place||'')+'</div>'
        +'<p class="ed" data-coll="'+coll+'" data-id="'+p.id+'" data-field="desc" style="font-size:14px;margin-top:4px">'+esc(p.desc||'')+'</p>'
        +linkRow(coll,p)+'</div><button class="del-x" data-del="'+coll+'" data-id="'+p.id+'">\u00d7</button></div>';
      L.appendChild(c);
    });
  }
  function renderConference(){renderPubLike('conference','conferenceList');}
  function renderJournal(){renderPubLike('journal','journalList');}

  /* ---------- inject the two new sections + nav once ---------- */
  function injectSections(){
    if(document.getElementById('conference')) return;
    var main=document.querySelector('main'); if(!main) return;
    var anchor=document.getElementById('talks')||document.getElementById('projects');
    function mkSection(id,field,ttl,intro,listId,btnId,btnText){
      var s=document.createElement('section');s.id=id;
      s.innerHTML='<div class="shell"><div class="sec-head"><h2 class="ed" data-coll="titles" data-field="'+field+'">'+ttl+'</h2></div><p style="margin-bottom:14px">'+intro+'</p><div id="'+listId+'"></div><button class="add-btn" id="'+btnId+'" type="button">'+btnText+'</button></div>';
      return s;
    }
    var conf=mkSection('conference','conference','Conferences','Conferences attended / presented — add a link & place.','conferenceList','addConfBtn','+ Add conference');
    var jour=mkSection('journal','journal','Journals','Journal papers — add a link & place (journal / publisher).','journalList','addJournalBtn','+ Add journal');
    if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(conf,anchor.nextSibling);conf.parentNode.insertBefore(jour,conf.nextSibling);}
    else{main.appendChild(conf);main.appendChild(jour);}
    var nav=document.querySelector('nav'),talksLink=nav&&nav.querySelector('a[href="#talks"]');
    function mkNav(href,txt,after){var a=document.createElement('a');a.href=href;a.textContent=txt;a.onclick=function(e){e.preventDefault();var t=document.querySelector(href);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};if(after&&after.parentNode)after.parentNode.insertBefore(a,after.nextSibling);else if(nav)nav.appendChild(a);return a;}
    if(nav){var n1=mkNav('#conference','Conference',talksLink);mkNav('#journal','Journal',n1);}
    var ab=document.getElementById('addConfBtn');if(ab)ab.onclick=function(){if(!Array.isArray(DATA.conference))DATA.conference=[];DATA.conference.push({id:nid(DATA.conference),year:String(new Date().getFullYear()),title:'Conference / paper title',place:'City, Country',desc:'Short note.',link:'',imgs:[]});save();renderAll();};
    var jb=document.getElementById('addJournalBtn');if(jb)jb.onclick=function(){if(!Array.isArray(DATA.journal))DATA.journal=[];DATA.journal.push({id:nid(DATA.journal),year:String(new Date().getFullYear()),title:'Journal paper title',place:'Journal / publisher',desc:'Short note.',link:'',imgs:[]});save();renderAll();};
  }

  /* ---------- one-time setup ---------- */
  function setupOnce(){
    if(DATA.titles){DATA.titles.videos='Videos';if(!DATA.titles.conference)DATA.titles.conference='Conferences';if(!DATA.titles.journal)DATA.titles.journal='Journals';}
    try{fixResearcher();}catch(e){}
    try{fixName();}catch(e){}
    var vp=document.querySelector('#videos p');if(vp)vp.textContent='My videos — paste a YouTube or Vimeo link in edit mode and it embeds automatically.';
    if(!Array.isArray(DATA.conference))DATA.conference=[];
    if(!Array.isArray(DATA.journal))DATA.journal=[];
    if(Array.isArray(DATA.faq)){
      var vdu=[
        {q:'What is Visual Document Understanding (VDU)?',a:'VDU teaches machines to read and interpret documents the way people do — combining layout, text and visual cues (tables, figures, stamps, handwriting) to extract meaning from scanned pages, forms and PDFs.'},
        {q:'Which tasks does VDU cover?',a:'Common tasks include document layout analysis, OCR & text recognition, key-information extraction from forms/invoices, table detection, document classification and document visual question answering (DocVQA).'},
        {q:'How do LLMs and RAG help document understanding?',a:'Multimodal LLMs read a page as both image and text, while Retrieval-Augmented Generation (RAG) grounds the answers in the actual document content — so the model can answer and summarise while staying faithful to the source.'},
        {q:'Why is Pattern Recognition important in VDU?',a:'Pattern recognition detects the recurring visual structures in a document — columns, headers, tables, signatures — which lets a model understand a page\u2019s organisation before reading its words.'}
      ];
      var have={};DATA.faq.forEach(function(f){have[(f.q||'').toLowerCase()]=1;});
      vdu.forEach(function(v){if(!have[v.q.toLowerCase()])DATA.faq.push({id:nid(DATA.faq),q:v.q,a:v.a});});
    }
    ['music','food','movies','places'].forEach(function(k){var b=document.querySelector('[data-add="'+k+'"]');if(b)b.style.display='none';});
    var gb=document.querySelector('[data-add="games"]');
    if(gb){gb.textContent='+ Add a new game';gb.onclick=function(){var g=prompt('New game name (e.g. Volleyball):');if(g&&g.trim())addItemToGroup('games','game',g.trim(),{t:'player',s:'role',d:'note'});};}
  }

  /* ---------- install overrides + wrap renderAll (runs after site is ready) ---------- */
  function install(){
    var _renderAll=renderAll;
    renderAll=function(){
      _renderAll.apply(this,arguments);
      try{renderConference();renderJournal();}catch(e){}
      try{fixName();}catch(e){}
      try{if(typeof syncEd==='function')syncEd();if(typeof bindImages==='function')bindImages();if(typeof applyTilt==='function')applyTilt();}catch(e){}
    };
    window.addItemToGroup=addItemToGroup;
    renderGrouped=renderGroupedNew;
    renderMusic=renderMusicNew;
    injectSections();
    setupOnce();
    renderAll();
    try{startHeroRotation();}catch(e){}
    /* keep the name correct even if Firebase pushes old data later */
    try{setInterval(fixName,4000);}catch(e){}
  }

  /* ---------- profile pic clarity (safe, DOM only) ---------- */
  try{var st=document.createElement('style');st.textContent='.avatar img{object-fit:cover;object-position:center top;image-rendering:auto}';(document.head||document.documentElement).appendChild(st);}catch(e){}

  /* ---------- multilingual welcome + name (waits for the splash to exist) ---------- */
  var sTries=0;
  (function splashBoot(){
    sTries++;
    if(!document.querySelector('.splash-name')&&!document.querySelector('.splash-greet')){
      if(sTries<60) return setTimeout(splashBoot,60);
      return;
    }
    try{fixSplashSub();startSplashRotation();}catch(e){}
  })();

  /* ---------- boot: wait until your site's code + data are ready ---------- */
  var tries=0;
  (function boot(){
    tries++;
    if(typeof renderAll!=='function'||typeof DATA==='undefined'||!DATA||!DATA.profile||typeof esc!=='function'||typeof nid!=='function'){
      if(tries<120) return setTimeout(boot,150);
      return;
    }
    if(window.__ssEnhanced) return; window.__ssEnhanced=true;
    try{install();}catch(e){window.__ssEnhanced=false;if(tries<120)return setTimeout(boot,150);}
  })();
})();
