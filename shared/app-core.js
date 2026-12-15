(function(global){
"use strict";

var IMGBB_API_KEY='92bfa550d1f90081661770c6ebd4f100';
var SB_URL='https://olcwtysrnosgkilvwxii.supabase.co';
var SB_KEY='sb_publishable_9pNiHlo3l31uoOjKiFkvTA_qFrPZFm_';
var STORAGE_KEY='puding_desktop_sync_v15';
var LEGACY_KEY='puding_desktop_sync_v14';
var LOCAL_THEME_KEY='puding_local_theme_v1';
var EDIT_SESSION_KEY='puding_edit_unlocked_v1';
var DEFAULT_EDIT_PASSWORD='puding';
var DEFAULT_GAS_URL='https://script.google.com/macros/s/AKfycbwSjRZTDTuG3rizegSotk-XZHGFqVpacIJ1XfHHIXIkajRfZYgSKg6ubI6cJfBAghVG/exec';

var THEME_PRESETS={
  pudding:{wall:'#5f7052',wall2:'#55684a',panel:'#2e2e2e',panel2:'#3a3d38',titleA:'#88a45c',titleB:'#6d8a46',accent:'#dd7d1e',accent2:'#eda33c',pattern:true,bgUrl:''},
  win95:{wall:'#008080',wall2:'#006666',panel:'#2b2d30',panel2:'#3c4045',titleA:'#000080',titleB:'#1084d0',accent:'#c0392b',accent2:'#f1c40f',pattern:false,bgUrl:''},
  berry:{wall:'#7c4d5b',wall2:'#663c49',panel:'#322429',panel2:'#453138',titleA:'#c96f8b',titleB:'#a8526e',accent:'#e06d53',accent2:'#f7b267',pattern:true,bgUrl:''},
  night:{wall:'#1a1c2c',wall2:'#121420',panel:'#222536',panel2:'#2e3248',titleA:'#3a4f8a',titleB:'#293866',accent:'#e07a5f',accent2:'#f2cc8f',pattern:true,bgUrl:''}
};

var POST_CATS=[
  {name:'공지',icon:'📢',desc:'안내와 새 소식'},
  {name:'커플',icon:'💗',desc:'두 사람의 이야기와 에피소드'},
  {name:'캐릭터',icon:'🌸',desc:'캐릭터 설정 정리'},
  {name:'일상',icon:'🍮',desc:'소소한 기록'}
];

var DEFAULT_GALLERY_CATS=['갤러리/BICOO','갤러리/YUDI'];

var START_CAT_META={
  oc:{id:'oc',label:'💗 커플 · 캐릭터'},
  board:{id:'board',label:'🗂️ 게시판 · 글/검색'},
  apps:{id:'apps',label:'🧰 유틸 · 위젯'},
  sys:{id:'sys',label:'⚙️ 설정'}
};
var DEFAULT_START_CAT_ORDER=['oc','board','apps','sys'];

var DEFAULT_APPS=[
  {key:'couple',title:'커플 소개',barTitle:'커플 소개 · 여러 커플 이야기',cat:'oc',emoji:'💗',url:'./apps/couple.html',w:420,left:'22%',top:'7%',desktop:true,svgKey:'couple',useSvg:true},
  {key:'characters',title:'캐릭터',barTitle:'캐릭터 · 다수 캐릭터 관리',cat:'oc',emoji:'👥',url:'./apps/characters.html',w:395,left:'90px',top:'50px',desktop:true,svgKey:'characters',useSvg:true},
  {key:'loveapart',title:'러브아파트',barTitle:'러브아파트 · 대화 뷰어',cat:'oc',emoji:'🏠',url:'./apps/loveapart.html',w:430,left:'20%',top:'6%',desktop:true,svgKey:'loveapart',useSvg:true},
  {key:'board',title:'게시판',barTitle:'게시판',cat:'board',emoji:'🗂️',url:'./apps/board.html',w:385,left:'120px',top:'85px',desktop:true,svgKey:'board',useSvg:true},
  {key:'gallery',title:'갤러리',barTitle:'갤러리',cat:'board',emoji:'🖼️',url:'./apps/gallery.html',w:380,left:'110px',top:'95px',desktop:true,svgKey:'gallery',useSvg:true},
  {key:'posts',title:'글 보기·검색',barTitle:'글 보기 · 검색',cat:'board',emoji:'📄',url:'./apps/posts.html',w:390,left:'150px',top:'75px',desktop:true,svgKey:'posts',useSvg:true},
  {key:'music',title:'Music Player',barTitle:'Music Player',cat:'apps',emoji:'🎵',url:'./apps/music.html',w:420,left:'36%',top:'16%',desktop:true,svgKey:'music',useSvg:true},
  {key:'dday',title:'D-day',barTitle:'D-day',cat:'apps',emoji:'🤍',url:'./apps/dday.html',w:335,left:'56%',top:'18%',green:true,desktop:true,svgKey:'dday',useSvg:true},
  {key:'calendar',title:'캘린더',barTitle:'캘린더',cat:'apps',emoji:'📅',url:'./apps/calendar.html',w:335,left:'38%',top:'10%',green:true,desktop:true,svgKey:'calendar',useSvg:true},
  {key:'clock',title:'시계',barTitle:'시계 · 알람 · 타이머',cat:'apps',emoji:'🕐',url:'./apps/clock.html',w:340,left:'22%',top:'18%',desktop:false,svgKey:'',useSvg:false},
  {key:'todo',title:'투두',barTitle:'투두',cat:'apps',emoji:'✅',url:'./apps/todo.html',w:340,left:'16%',top:'26%',desktop:true,svgKey:'todo',useSvg:true},
  {key:'game',title:'미니게임',barTitle:'푸딩 잡기 게임',cat:'apps',emoji:'🎮',url:'./apps/game.html',w:350,left:'50%',top:'20%',desktop:true,svgKey:'game',useSvg:true},
  {key:'memo',title:'메모장',barTitle:'메모장',cat:'apps',emoji:'📝',url:'./apps/memo.html',w:345,left:'44%',top:'24%',desktop:true,svgKey:'memo',useSvg:true},
  {key:'theme',title:'배경 설정',barTitle:'배경화면 · 테마 설정',cat:'sys',emoji:'🎨',url:'./apps/theme.html',w:370,left:'28%',top:'14%',desktop:true,svgKey:'theme',useSvg:true}
];

function cloneDefaultApps(){
  return DEFAULT_APPS.map(function(a){ return Object.assign({},a); });
}
function cloneDefaultBoardCats(){
  return POST_CATS.map(function(c){ return Object.assign({},c); });
}
function defaultStartCatNames(){
  var obj={};
  DEFAULT_START_CAT_ORDER.forEach(function(cid){ obj[cid]=START_CAT_META[cid].label; });
  return obj;
}

function normalizeAppEntry(a,idx){
  if(!a||typeof a!=='object') return null;
  var key=String(a.key||(a.id?'custom-'+a.id:'app-'+(idx+1))).trim();
  if(!key||key==='secret-menu'||key==='reader') return null;
  return {
    key:key,
    title:String(a.title||a.name||'새 페이지').trim()||'새 페이지',
    barTitle:String(a.barTitle||a.title||a.name||'새 페이지').trim(),
    cat:START_CAT_META[a.cat]?a.cat:'apps',
    emoji:String(a.emoji||a.icon||'📄').trim()||'📄',
    url:String(a.url||'').trim(),
    w:Math.max(280,Math.min(900,parseInt(a.w,10)||390)),
    left:a.left||((110+(idx%5)*30)+'px'),
    top:a.top||((64+(idx%5)*26)+'px'),
    green:!!a.green,
    desktop:(typeof a.desktop==='boolean')?a.desktop:true,
    svgKey:String(a.svgKey||''),
    useSvg:!!(a.svgKey && a.useSvg!==false)
  };
}

function normalizeBoardCats(arr){
  var seen={}, out=[];
  (arr||[]).forEach(function(c){
    if(!c) return;
    var name=typeof c==='string'?c.trim():String(c.name||'').trim();
    if(!name||seen[name]) return;
    seen[name]=1;
    out.push({
      name:name,
      icon:(typeof c==='object'&&c.icon)?String(c.icon).trim():'📁',
      desc:(typeof c==='object'&&typeof c.desc==='string')?c.desc.trim():''
    });
  });
  return out.length?out:cloneDefaultBoardCats();
}

function dedupeStrings(arr){
  var seen={}, out=[];
  (arr||[]).forEach(function(s){
    var v=String(s||'').trim();
    if(v && !seen[v]){ seen[v]=1; out.push(v); }
  });
  return out;
}

function syncOrderList(savedOrder,validKeys){
  var validSet={}, out=[], seen={};
  validKeys.forEach(function(k){ validSet[k]=1; });
  (savedOrder||[]).forEach(function(k){
    if(validSet[k] && !seen[k]){ seen[k]=1; out.push(k); }
  });
  validKeys.forEach(function(k){
    if(!seen[k]){ seen[k]=1; out.push(k); }
  });
  return out;
}

function syncStartOrderList(savedOrder,validKeys){
  var validSet={}, out=[], seen={};
  validKeys.forEach(function(k){ validSet[k]=1; });
  (savedOrder||[]).forEach(function(k){
    if(typeof k!=='string') return;
    if(k.indexOf('sep_')===0){
      if(!seen[k]){ seen[k]=1; out.push(k); }
    } else if(validSet[k] && !seen[k]){
      seen[k]=1; out.push(k);
    }
  });
  validKeys.forEach(function(k){
    if(!seen[k]){ seen[k]=1; out.push(k); }
  });
  return out;
}

function defaultState(){
  var apps=cloneDefaultApps();
  return {
    app:'puding-desktop',
    v:18,
    updatedAt:0,
    characters:[
      {id:'c1',name:'캐릭터 1',role:'',age:'',height:'',personality:'',likes:'',relation:'',profile:'',emoji:'🌸',color:'#e8a2b4',img:''},
      {id:'c2',name:'캐릭터 2',role:'',age:'',height:'',personality:'',likes:'',relation:'',profile:'',emoji:'🌙',color:'#8fb8d8',img:''}
    ],
    couples:[
      {id:'cp1',charAId:'c1',charBId:'c2',name:'',since:'',relation:'',quote:'',story:''}
    ],
    selectedCoupleId:'cp1',
    ytQueue:[],
    loveapartFiles:[],
    boardArchiveFiles:[],
    desktopTokens:[{id:'tok_1',xPct:null,yPct:null,img:'',size:96,phrases:[],randomMode:true,bubbleBg:'#7a9a3f',bubbleColor:'#ffffff',bubbleSize:13,bubbleStyle:'retro'}],
    memos:[
      {id:1,title:'오늘의 메모',body:'- 전산회계 분개 30문제 풀기\n- 그림: 투시 연습\n- 푸딩 데스크톱 꾸미기'},
      {id:2,title:'미국 여행 계획',body:'2028년, 약 2주 일정\n- 캘리포니아 디즈니랜드\n- 뉴욕'}
    ],
    ddays:[
      {id:1,name:'전산회계 1급 제130회 시험',date:'2027-01-30',type:'until'},
      {id:2,name:'슈퍼단간론파 2x2 발매',date:'2027-01-14',type:'until'},
      {id:3,name:'페르소나4 리바이벌 (PC)',date:'2027-02-18',type:'until'},
      {id:4,name:'페르소나4 리바이벌 (스위치2)',date:'2027-05-20',type:'until'},
      {id:5,name:'함께한 날',date:'2026-12-14',type:'since'}
    ],
    blogPosts:[
      {id:1,place:'board',title:'우리 커플을 소개합니다',cat:'커플',type:'글',date:'2026-12-14',pinned:false,secret:false,tags:['커플','소개'],color:'#e8a2b4',body:'이곳은 자작캐릭터 커플 이야기를 전시하는 공간이에요.'},
      {id:2,place:'board',title:'게시판 이용 안내',cat:'공지',type:'글',date:'2026-12-14',pinned:true,secret:false,tags:['공지'],color:'#f0b269',body:'카테고리와 검색을 통해 글을 찾아볼 수 있어요.'},
      {id:6,place:'gallery',title:'벚꽃 아래 두 사람',cat:'그림',galCat:'갤러리/BICOO',type:'그림',date:'2026-12-12',pinned:false,secret:false,tags:['그림','커플'],color:'#e8a2b4',alpha:100,img:'',body:'벚꽃이 흩날리는 길에서 나란히 걷는 두 사람.'},
      {id:10,place:'board',title:'둘만의 비밀 메모',cat:'일상',type:'글',date:'2026-12-10',pinned:false,secret:true,tags:['비밀'],color:'#b9b9a8',body:'비밀번호 힌트는 블로그 주인 이름(푸딩)이에요.'}
    ],
    boardCats:cloneDefaultBoardCats(),
    galleryCats:DEFAULT_GALLERY_CATS.slice(),
    todos:[
      {t:'전산회계 분개 30문제',done:false},
      {t:'그림 - 인체·투시 연습 20분',done:false},
      {t:'JLPT 한자 복습',done:true}
    ],
    themeState:Object.assign({},THEME_PRESETS.pudding),
    editPassword:DEFAULT_EDIT_PASSWORD,
    ghConfig:{owner:'',repo:'',branch:'main',path:'index.html',message:'Update via 푸딩 데스크톱'},
    gasUrl:DEFAULT_GAS_URL,
    appsList:apps,
    desktopOrder:apps.filter(function(a){return a.desktop;}).map(function(a){return a.key;}),
    startCatOrder:DEFAULT_START_CAT_ORDER.slice(),
    startCatNames:defaultStartCatNames(),
    startOrder:apps.map(function(a){return a.key;})
  };
}

function normalizeState(raw){
  var base=defaultState();
  if(!raw||typeof raw!=='object') return base;
  var out=Object.assign({},base);
  if(typeof raw.updatedAt==='number') out.updatedAt=raw.updatedAt;
  if(raw.clientId) out.clientId=raw.clientId;
  if(Array.isArray(raw.characters)&&raw.characters.length) out.characters=raw.characters;
  if(Array.isArray(raw.couples)&&raw.couples.length) out.couples=raw.couples;
  if(raw.selectedCoupleId && out.couples.some(function(cp){return cp.id===raw.selectedCoupleId;})){
    out.selectedCoupleId=raw.selectedCoupleId;
  } else {
    out.selectedCoupleId=out.couples[0].id;
  }
  if(Array.isArray(raw.ytQueue)) out.ytQueue=raw.ytQueue;
  if(Array.isArray(raw.loveapartFiles)) out.loveapartFiles=raw.loveapartFiles;
  if(Array.isArray(raw.boardArchiveFiles)) out.boardArchiveFiles=raw.boardArchiveFiles;
  if(Array.isArray(raw.desktopTokens)&&raw.desktopTokens.length){
    out.desktopTokens=raw.desktopTokens.map(function(tk,idx){
      if(!tk||typeof tk!=='object') return null;
      var sz=parseInt(tk.size,10);
      if(isNaN(sz)) sz=96;
      sz=Math.max(40,Math.min(260,sz));
      var ph=Array.isArray(tk.phrases)?tk.phrases.map(function(s){return String(s||'').trim();}).filter(Boolean).slice(0,30):[];
      var bSz=parseInt(tk.bubbleSize,10);
      if(isNaN(bSz)) bSz=13;
      bSz=Math.max(10,Math.min(22,bSz));
      var bStyle=['retro','round','minimal','outline'].indexOf(tk.bubbleStyle)>-1?tk.bubbleStyle:'retro';
      return {
        id:String(tk.id||('tok_'+(idx+1))),
        xPct:(typeof tk.xPct==='number' && isFinite(tk.xPct))?tk.xPct:null,
        yPct:(typeof tk.yPct==='number' && isFinite(tk.yPct))?tk.yPct:null,
        img:String(tk.img||''),
        size:sz,
        phrases:ph,
        randomMode:(typeof tk.randomMode==='boolean')?tk.randomMode:true,
        bubbleBg:/^#[0-9a-fA-F]{6}$/.test(tk.bubbleBg||'')?tk.bubbleBg:'#7a9a3f',
        bubbleColor:/^#[0-9a-fA-F]{6}$/.test(tk.bubbleColor||'')?tk.bubbleColor:'#ffffff',
        bubbleSize:bSz,
        bubbleStyle:bStyle
      };
    }).filter(Boolean);
    if(!out.desktopTokens.length) out.desktopTokens=[{id:'tok_1',xPct:null,yPct:null,img:'',size:96,phrases:[],randomMode:true,bubbleBg:'#7a9a3f',bubbleColor:'#ffffff',bubbleSize:13,bubbleStyle:'retro'}];
  }
  if(Array.isArray(raw.memos)) out.memos=raw.memos;
  if(Array.isArray(raw.ddays)) out.ddays=raw.ddays;
  if(Array.isArray(raw.blogPosts)&&raw.blogPosts.length){
    out.blogPosts=raw.blogPosts.map(function(p){
      if(!p||typeof p!=='object') return p;
      var copy=Object.assign({},p);
      copy.pinned=(isBoardPost(copy) && copy.cat==='공지');
      return copy;
    });
  }
  if(Array.isArray(raw.todos)) out.todos=raw.todos;

  // Board categories
  if(Array.isArray(raw.boardCats)&&raw.boardCats.length){
    out.boardCats=normalizeBoardCats(raw.boardCats);
  } else {
    var bCats=cloneDefaultBoardCats();
    out.blogPosts.forEach(function(p){
      if(isBoardPost(p) && p.cat && !bCats.some(function(c){return c.name===p.cat;})){
        bCats.push({name:String(p.cat).trim(),icon:'📁',desc:''});
      }
    });
    out.boardCats=normalizeBoardCats(bCats);
  }

  // Gallery categories
  var gCats=[];
  if(Array.isArray(raw.galleryCats)){
    gCats=dedupeStrings(raw.galleryCats);
  } else {
    gCats=DEFAULT_GALLERY_CATS.slice();
    out.blogPosts.forEach(function(p){
      if(isGalleryPost(p)){
        var gc=String(p.galCat||(p.cat&&p.cat!=='그림'?p.cat:'')||'').trim();
        if(gc && gCats.indexOf(gc)===-1) gCats.push(gc);
      }
    });
  }
  if(!gCats.length) gCats=DEFAULT_GALLERY_CATS.slice();
  out.galleryCats=gCats;

  var t=raw.themeState||(raw.userThemes&&(raw.userThemes.puding||raw.userThemes[Object.keys(raw.userThemes)[0]]))||null;
  if(t && typeof t==='object') out.themeState=Object.assign({},THEME_PRESETS.pudding,t);
  if(typeof raw.editPassword==='string' && raw.editPassword.length>=2) out.editPassword=raw.editPassword;
  if(raw.ghConfig && typeof raw.ghConfig==='object'){
    out.ghConfig=Object.assign({},base.ghConfig,{
      owner:raw.ghConfig.owner||'',
      repo:raw.ghConfig.repo||'',
      branch:raw.ghConfig.branch||'main',
      path:raw.ghConfig.path||'index.html',
      message:raw.ghConfig.message||'Update via 푸딩 데스크톱'
    });
  }
  if(typeof raw.gasUrl==='string' && raw.gasUrl.trim()) out.gasUrl=raw.gasUrl.trim();
  if(raw.removedDefaultApps && typeof raw.removedDefaultApps==='object') out.removedDefaultApps=Object.assign({},raw.removedDefaultApps);
  if(Array.isArray(raw.appsList)){
    out.appsList=raw.appsList.map(normalizeAppEntry).filter(Boolean);
    if(!out.appsList.some(function(a){return a.key==='loveapart';}) && !(raw.removedDefaultApps&&raw.removedDefaultApps.loveapart)){
      var laDef=DEFAULT_APPS.filter(function(a){return a.key==='loveapart';})[0];
      if(laDef) out.appsList.splice(Math.min(2,out.appsList.length),0,Object.assign({},laDef));
    }
  } else {
    var merged=cloneDefaultApps();
    if(Array.isArray(raw.customApps)){
      raw.customApps.forEach(function(ca,i){
        var norm=normalizeAppEntry({
          key:'custom-'+(ca.id||Date.now()+i),
          title:ca.name||ca.title,
          barTitle:ca.name||ca.title,
          cat:ca.cat||'apps',
          emoji:ca.icon||ca.emoji||'📄',
          url:ca.url||'',
          w:ca.w||400,
          desktop:true,
          svgKey:'',
          useSvg:false
        },merged.length+i);
        if(norm) merged.push(norm);
      });
    }
    out.appsList=merged;
  }

  var desktopKeys=out.appsList.filter(function(a){return a.desktop;}).map(function(a){return a.key;});
  var allKeys=out.appsList.map(function(a){return a.key;});
  out.desktopOrder=syncOrderList(Array.isArray(raw.desktopOrder)?raw.desktopOrder:desktopKeys,desktopKeys);
  out.startOrder=syncStartOrderList(Array.isArray(raw.startOrder)?raw.startOrder:allKeys,allKeys);
  out.startCatOrder=syncOrderList(Array.isArray(raw.startCatOrder)?raw.startCatOrder:DEFAULT_START_CAT_ORDER,DEFAULT_START_CAT_ORDER);

  var names=defaultStartCatNames();
  if(raw.startCatNames && typeof raw.startCatNames==='object'){
    DEFAULT_START_CAT_ORDER.forEach(function(cid){
      var v=String(raw.startCatNames[cid]||'').trim();
      if(v) names[cid]=v;
    });
  }
  out.startCatNames=names;

  return out;
}

function readEnvelope(){
  try{
    var s=localStorage.getItem(STORAGE_KEY);
    if(s){
      var env=JSON.parse(s);
      if(env && env.data) return {dirty:!!env.dirty,data:normalizeState(env.data)};
    }
    var leg=localStorage.getItem(LEGACY_KEY);
    if(leg){
      var lenv=JSON.parse(leg);
      if(lenv && lenv.data) return {dirty:!!lenv.dirty,data:normalizeState(lenv.data)};
    }
  }catch(e){}
  return {dirty:false,data:defaultState()};
}

function writeEnvelope(data,dirtyFlag){
  var norm=normalizeState(data);
  try{
    localStorage.setItem(STORAGE_KEY,JSON.stringify({dirty:!!dirtyFlag,data:norm}));
  }catch(e){}
  return norm;
}

/* Local Theme Storage (No Edit Permission Required) */
function getLocalTheme(){
  try{
    var raw=localStorage.getItem(LOCAL_THEME_KEY);
    if(!raw) return null;
    var parsed=JSON.parse(raw);
    if(parsed && typeof parsed==='object') return Object.assign({},THEME_PRESETS.pudding,parsed);
  }catch(e){}
  return null;
}

function getEffectiveTheme(){
  var lt=getLocalTheme();
  if(lt) return lt;
  return Object.assign({},THEME_PRESETS.pudding,(state&&state.themeState)||{});
}

var bus=null;
try{
  if(typeof BroadcastChannel!=='undefined') bus=new BroadcastChannel('pudding_desktop_bus');
}catch(e){}

var listeners=[];
var lockListeners=[];
var lockMemory=null;
var state=readEnvelope().data;

function applyThemeVars(t){
  t=Object.assign({},THEME_PRESETS.pudding,t||getEffectiveTheme());
  var r=document.documentElement.style;
  r.setProperty('--wall',t.wall);
  r.setProperty('--wall2',t.wall2||t.wall);
  r.setProperty('--panel',t.panel);
  r.setProperty('--panel2',t.panel2);
  r.setProperty('--title-a',t.titleA);
  r.setProperty('--title-b',t.titleB||t.titleA);
  r.setProperty('--accent',t.accent);
  r.setProperty('--accent2',t.accent2);
}

function notifyAll(){
  applyThemeVars(getEffectiveTheme());
  listeners.forEach(function(fn){ try{ fn(state); }catch(e){ console.warn(e); } });
}

function saveLocalTheme(mutatorOrObj){
  var cur=getEffectiveTheme();
  var next=Object.assign({},cur);
  if(typeof mutatorOrObj==='function') mutatorOrObj(next);
  else if(mutatorOrObj && typeof mutatorOrObj==='object') next=Object.assign({},THEME_PRESETS.pudding,mutatorOrObj);
  try{ localStorage.setItem(LOCAL_THEME_KEY,JSON.stringify(next)); }catch(e){}
  notifyAll();
  try{ if(bus) bus.postMessage({type:'pudding:theme'}); }catch(e){}
  if(isInDesktop()){
    try{ window.parent.postMessage({type:'pudding:theme'},'*'); }catch(e){}
  }
  return next;
}

function resetLocalTheme(){
  return saveLocalTheme(Object.assign({},THEME_PRESETS.pudding));
}

function notifyLockChange(flag){
  lockListeners.forEach(function(fn){ try{ fn(!!flag); }catch(e){ console.warn(e); } });
}

function isInDesktop(){
  try{ return window.parent && window.parent!==window; }catch(e){ return false; }
}

function isUnlocked(){
  try{
    if(sessionStorage.getItem(EDIT_SESSION_KEY)==='1') return true;
  }catch(e){}
  return lockMemory===true;
}

function setUnlocked(flag){
  lockMemory=!!flag;
  try{
    if(flag) sessionStorage.setItem(EDIT_SESSION_KEY,'1');
    else sessionStorage.removeItem(EDIT_SESSION_KEY);
  }catch(e){}
  notifyLockChange(!!flag);
}

function requireUnlock(msg){
  if(isUnlocked()) return true;
  if(isInDesktop()){
    try{ window.parent.postMessage({type:'pudding:requestUnlock',msg:msg||'편집하려면 비밀번호를 입력해 주세요.'},'*'); }catch(e){}
    return false;
  }
  var entered=window.prompt(msg||'편집 비밀번호를 입력해 주세요:');
  if(entered===null) return false;
  if(String(entered)===String(state.editPassword||DEFAULT_EDIT_PASSWORD)){
    setUnlocked(true);
    return true;
  }
  window.alert('비밀번호가 맞지 않아요.');
  return false;
}

function broadcastState(source){
  var msg={type:'pudding:state',source:source||'app',updatedAt:state.updatedAt};
  try{ if(bus) bus.postMessage(msg); }catch(e){}
  if(isInDesktop()){
    try{ window.parent.postMessage({type:'pudding:mutated',updatedAt:state.updatedAt},'*'); }catch(e){}
  }
}

function save(mutator,opts){
  opts=opts||{};
  if(!opts.skipLock && !requireUnlock(opts.lockMsg)) return false;
  var next=readEnvelope().data;
  if(typeof mutator==='function') mutator(next);
  next.updatedAt=Date.now();
  state=writeEnvelope(next,true);
  notifyAll();
  broadcastState('local');
  return true;
}

function replaceFromCloud(remoteData){
  state=writeEnvelope(remoteData,false);
  notifyAll();
  try{ if(bus) bus.postMessage({type:'pudding:state',source:'cloud',updatedAt:state.updatedAt}); }catch(e){}
}

function reloadFromLocal(){
  state=readEnvelope().data;
  notifyAll();
}

if(bus){
  bus.onmessage=function(ev){
    var d=ev&&ev.data;
    if(d && d.type==='pudding:lockState'){ setUnlocked(!!d.unlocked); return; }
    if(d && d.type==='pudding:theme'){ notifyAll(); return; }
    reloadFromLocal();
  };
}
window.addEventListener('storage',function(e){
  if(e.key===STORAGE_KEY) reloadFromLocal();
  else if(e.key===LOCAL_THEME_KEY) notifyAll();
});
window.addEventListener('message',function(e){
  var d=e&&e.data;
  if(!d||typeof d!=='object') return;
  if(d.type==='pudding:lockState'){ setUnlocked(!!d.unlocked); return; }
  if(d.type==='pudding:theme'){ notifyAll(); return; }
  if(d.type==='pudding:sync' || d.type==='pudding:state') reloadFromLocal();
});
if(isInDesktop()){
  try{ window.parent.postMessage({type:'pudding:queryLock'},'*'); }catch(e){}
}

function toast(text){
  if(isInDesktop()){
    try{ window.parent.postMessage({type:'pudding:toast',text:String(text||'')},'*'); return; }catch(e){}
  }
  console.log('[Pudding]',text);
}

function openApp(key,params){
  if(isInDesktop()){
    try{ window.parent.postMessage({type:'pudding:open',key:key,params:params||null},'*'); return; }catch(e){}
  }
  var q='';
  if(params && typeof params==='object'){
    var parts=[];
    Object.keys(params).forEach(function(k){
      if(params[k]!==undefined && params[k]!==null && params[k]!=='') parts.push(encodeURIComponent(k)+'='+encodeURIComponent(params[k]));
    });
    if(parts.length) q='?'+parts.join('&');
  }
  window.location.href=key+'.html'+q;
}

function getParam(name){
  try{ return new URLSearchParams(window.location.search).get(name)||''; }catch(e){ return ''; }
}

function sanitizeStorageFilename(name){
  var clean=String(name||'file.txt').trim().replace(/\\/g,'/').split('/').pop();
  var dot=clean.lastIndexOf('.');
  var base=dot>0?clean.slice(0,dot):clean;
  var ext=dot>0?clean.slice(dot).toLowerCase():'.txt';
  if(!/^\.[a-z0-9]{1,8}$/.test(ext)) ext='.txt';
  var safeBase=base.replace(/[^a-zA-Z0-9_-]/g,'_').replace(/_+/g,'_').replace(/^_|_$/g,'')||'archive';
  return Date.now()+'_'+Math.random().toString(36).slice(2,6)+'_'+safeBase.slice(0,32)+ext;
}

function bytesToBase64Core(bytes){
  var bin='', chunk=0x8000;
  for(var i=0;i<bytes.length;i+=chunk) bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+chunk));
  return btoa(bin);
}

function getGasWebAppUrl(){
  var st=readEnvelope().data;
  var u=(st&&st.gasUrl)?String(st.gasUrl).trim():'';
  if(!u){
    try{ u=(localStorage.getItem('puding_gas_url_v1')||'').trim(); }catch(e){}
  }
  return u||DEFAULT_GAS_URL;
}

function uploadToGoogleDriveGas(file,folder){
  var gasUrl=getGasWebAppUrl();
  if(!gasUrl) return Promise.reject(new Error('Google Apps Script URL 미설정'));
  return new Promise(function(resolve,reject){
    var rd=new FileReader();
    rd.onload=function(){
      var b64=bytesToBase64Core(new Uint8Array(rd.result));
      var isHtml=/\.html?$/i.test(file.name);
      var payload=JSON.stringify({
        action:'upload',
        folder:folder||'logs',
        name:file.name,
        mimeType:isHtml?'text/html':'text/plain',
        data:b64
      });
      fetch(gasUrl,{
        method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:payload
      })
      .then(function(r){ return r.text(); })
      .then(function(txt){
        var res=null;
        try{ res=JSON.parse(txt); }catch(e){
          throw new Error('Apps Script 응답 파싱 실패 (배포 권한을 "모든 사용자"로 설정했는지 확인해 주세요)');
        }
        if(!res||!res.ok||!res.fileId){
          throw new Error((res&&res.error)||'Google Drive 업로드 실패');
        }
        var refUrl='gas://'+encodeURIComponent(res.fileId);
        resolve({url:refUrl,fileId:res.fileId,webUrl:res.webUrl||'',storage:'gdrive',name:file.name});
      })
      .catch(reject);
    };
    rd.onerror=function(){ reject(new Error('파일을 읽지 못했습니다.')); };
    rd.readAsArrayBuffer(file);
  });
}

function uploadToGitHubArchive(file,folder){
  var tok='';
  try{ tok=(localStorage.getItem('puding_gh_token_v1')||'').trim(); }catch(e){}
  var st=readEnvelope().data;
  var cfg=st.ghConfig||{};
  var owner=(cfg.owner||'').trim(), repo=(cfg.repo||'').trim(), branch=(cfg.branch||'main').trim()||'main';
  if(!owner||!repo){
    try{
      var host=(window.location.hostname||'').toLowerCase();
      if(host.slice(-10)==='.github.io'){
        owner=host.slice(0,-10);
        var segs=(window.location.pathname||'').split('/').filter(Boolean);
        repo=(segs.length && segs[0].indexOf('.')===-1)?segs[0]:host;
      }
    }catch(e){}
  }
  if(!tok||!owner||!repo) return Promise.reject(new Error('GitHub 연동 설정이 없습니다.'));
  var fname=sanitizeStorageFilename(file.name);
  var path='uploads/'+(folder||'logs')+'/'+fname;
  return new Promise(function(resolve,reject){
    var rd=new FileReader();
    rd.onload=function(){
      var b64=bytesToBase64Core(new Uint8Array(rd.result));
      var apiUrl='https://api.github.com/repos/'+encodeURIComponent(owner)+'/'+encodeURIComponent(repo)+'/contents/'+path;
      fetch(apiUrl,{
        method:'PUT',
        headers:{
          'Authorization':'Bearer '+tok,
          'Accept':'application/vnd.github+json',
          'X-GitHub-Api-Version':'2022-11-28',
          'Content-Type':'application/json'
        },
        body:JSON.stringify({message:'Upload archive '+fname,content:b64,branch:branch})
      })
      .then(function(r){ return r.json().then(function(j){ return {ok:r.ok,status:r.status,data:j}; }); })
      .then(function(res){
        if(!res.ok) throw new Error((res.data&&res.data.message)||('GitHub 업로드 오류 ('+res.status+')'));
        var rawUrl='https://raw.githubusercontent.com/'+encodeURIComponent(owner)+'/'+encodeURIComponent(repo)+'/'+encodeURIComponent(branch)+'/'+path;
        resolve({url:rawUrl,storage:'github',name:file.name});
      })
      .catch(reject);
    };
    rd.onerror=function(){ reject(new Error('파일을 읽지 못했습니다.')); };
    rd.readAsArrayBuffer(file);
  });
}

function uploadTextFileToStorage(file,folder){
  if(!file) return Promise.reject(new Error('파일이 선택되지 않았습니다.'));
  var sub=String(folder||'logs').replace(/[^a-zA-Z0-9_-]/g,'')||'logs';
  var gasUrl=getGasWebAppUrl();
  if(gasUrl){
    return uploadToGoogleDriveGas(file,sub);
  }
  return uploadToGitHubArchive(file,sub).catch(function(){
    throw new Error('비밀 메뉴 → Google Drive 연동에서 Apps Script 웹 앱 URL을 먼저 등록해 주세요.');
  });
}

function fetchTextFromUrl(url){
  var target=String(url||'').trim();
  if(!target) return Promise.reject(new Error('파일 주소가 비어 있습니다.'));
  if(target.indexOf('gas://')===0){
    var fileId=decodeURIComponent(target.slice(6));
    var gasUrl=getGasWebAppUrl();
    if(!gasUrl) return Promise.reject(new Error('비밀 메뉴에서 Google Apps Script 웹 앱 URL을 먼저 등록해 주세요.'));
    var sep=gasUrl.indexOf('?')>-1?'&':'?';
    return fetch(gasUrl+sep+'action=get&id='+encodeURIComponent(fileId)+'&_t='+Date.now(),{cache:'no-store'})
      .then(function(r){ return r.text(); })
      .then(function(txt){
        var res=null;
        try{ res=JSON.parse(txt); }catch(e){
          throw new Error('Google Drive 응답을 읽지 못했습니다. 웹 앱 배포 권한을 확인해 주세요.');
        }
        if(!res||!res.ok) throw new Error((res&&res.error)||'Google Drive에서 파일을 불러오지 못했습니다.');
        return String(res.content||'');
      });
  }
  var sep2=target.indexOf('?')>-1?'&':'?';
  return fetch(target+sep2+'_t='+Date.now(),{cache:'no-store'})
    .then(function(r){
      if(!r.ok) throw new Error('저장소에서 파일을 불러오지 못했습니다. ('+r.status+')');
      return r.text();
    });
}

function uploadToImgbb(file){
  return new Promise(function(resolve,reject){
    if(!file){ reject(new Error('파일이 선택되지 않았습니다.')); return; }
    var fd=new FormData();
    fd.append('key',IMGBB_API_KEY);
    fd.append('image',file);
    fetch('https://api.imgbb.com/1/upload',{method:'POST',body:fd})
      .then(function(r){ return r.json(); })
      .then(function(res){
        if(res && res.success && res.data && (res.data.display_url || res.data.url)){
          resolve(res.data.display_url || res.data.url);
        } else {
          var errMsg=(res && res.error && res.error.message)?res.error.message:'imgbb 업로드 실패';
          reject(new Error(errMsg));
        }
      })
      .catch(function(err){ reject(err||new Error('네트워크 오류로 업로드에 실패했습니다.')); });
  });
}

function pad(n){ return (n<10?'0':'')+n; }
function fmtDateKo(iso){ var p=String(iso||'').split('-'); return p.length===3 ? (p[0]+'. '+p[1]+'. '+p[2]) : String(iso||''); }
function ddayDiff(target){ var t=new Date(target+'T00:00:00'), today=new Date(); today.setHours(0,0,0,0); return Math.round((t-today)/86400000); }
function ddayLabelFixed(item){
  var d=ddayDiff(item.date);
  if(item.type==='since') return d<=0 ? 'D+'+(Math.abs(d)+1) : 'D+1';
  return d>0?'D-'+d : d===0?'D-DAY':'D+'+Math.abs(d);
}
function hexToRgba(hex,alphaPct){
  var clean=(hex||'#f6e3b4').replace('#','');
  if(clean.length===3) clean=clean[0]+clean[0]+clean[1]+clean[1]+clean[2]+clean[2];
  var num=parseInt(clean,16); if(isNaN(num)) num=0xf6e3b4;
  var r=(num>>16)&255, g=(num>>8)&255, b=num&255;
  var a=Math.max(0,Math.min(100,+alphaPct||0))/100;
  return 'rgba('+r+','+g+','+b+','+a.toFixed(2)+')';
}
function nextNumId(arr,prop){
  var m=0; (arr||[]).forEach(function(it){ var v=parseInt(it&&it[prop||'id'],10); if(!isNaN(v)&&v>m) m=v; }); return m+1;
}
function nextPrefixId(arr,prefix){
  var m=0, re=new RegExp('^'+prefix+'(\\d+)$');
  (arr||[]).forEach(function(it){ var mt=it&&typeof it.id==='string'&&it.id.match(re); if(mt){ var n=parseInt(mt[1],10); if(!isNaN(n)&&n>m) m=n; } });
  return prefix+(m+1);
}
function findCharById(st,id){
  var list=(st&&st.characters)||[];
  for(var i=0;i<list.length;i++){ if(list[i].id===id) return list[i]; }
  return list[0]||{id:'',name:'캐릭터',emoji:'🙂',color:'#444',img:''};
}
function currentCouple(st){
  var list=(st&&st.couples)||[];
  for(var i=0;i<list.length;i++){ if(list[i].id===st.selectedCoupleId) return list[i]; }
  return list[0]||null;
}
function coupleDisplayTitle(st,cp){
  if(!cp) return '커플 소개';
  if(cp.name && cp.name.trim()) return cp.name.trim();
  return (findCharById(st,cp.charAId).name||'캐릭터 1')+' × '+(findCharById(st,cp.charBId).name||'캐릭터 2');
}
function substNames(st,txt){
  var out=String(txt==null?'':txt), cs=(st&&st.characters)||[];
  if(cs[0]) out=out.split('캐릭터 A').join(cs[0].name).split('캐릭터 1').join(cs[0].name);
  if(cs[1]) out=out.split('캐릭터 B').join(cs[1].name).split('캐릭터 2').join(cs[1].name);
  return out;
}
function faceHTML(el,c){
  if(!el) return; el.innerHTML=''; el.style.background=(c&&c.color)||'#444';
  if(c&&c.img){ var im=document.createElement('img'); im.src=c.img; im.alt=c.name||''; el.appendChild(im); }
  else el.textContent=(c&&c.emoji)||'🙂';
}
function isGalleryPost(p){ return (p.place||((p.type==='그림'||p.cat==='그림')?'gallery':'board'))==='gallery'; }
function isBoardPost(p){ return !isGalleryPost(p); }
function sortedPosts(st){
  return ((st&&st.blogPosts)||[]).slice().sort(function(a,b){
    if(!!a.pinned!==!!b.pinned) return a.pinned?-1:1;
    return a.date<b.date?1:a.date>b.date?-1:b.id-a.id;
  });
}
function getBoardCats(st){
  return (st&&Array.isArray(st.boardCats)&&st.boardCats.length)?st.boardCats:cloneDefaultBoardCats();
}
function getStartCatLabel(st,cid){
  var custom=(st&&st.startCatNames&&st.startCatNames[cid])?String(st.startCatNames[cid]).trim():'';
  if(custom) return custom;
  return (START_CAT_META[cid]&&START_CAT_META[cid].label)||cid;
}

applyThemeVars(getEffectiveTheme());

global.PuddingCore={
  SB_URL:SB_URL,
  SB_KEY:SB_KEY,
  STORAGE_KEY:STORAGE_KEY,
  LOCAL_THEME_KEY:LOCAL_THEME_KEY,
  EDIT_SESSION_KEY:EDIT_SESSION_KEY,
  DEFAULT_EDIT_PASSWORD:DEFAULT_EDIT_PASSWORD,
  DEFAULT_GAS_URL:DEFAULT_GAS_URL,
  THEME_PRESETS:THEME_PRESETS,
  POST_CATS:POST_CATS,
  DEFAULT_GALLERY_CATS:DEFAULT_GALLERY_CATS,
  START_CAT_META:START_CAT_META,
  DEFAULT_START_CAT_ORDER:DEFAULT_START_CAT_ORDER,
  DEFAULT_APPS:DEFAULT_APPS,
  cloneDefaultApps:cloneDefaultApps,
  cloneDefaultBoardCats:cloneDefaultBoardCats,
  defaultStartCatNames:defaultStartCatNames,
  normalizeAppEntry:normalizeAppEntry,
  normalizeBoardCats:normalizeBoardCats,
  defaultState:defaultState,
  normalizeState:normalizeState,
  readEnvelope:readEnvelope,
  writeEnvelope:writeEnvelope,
  getState:function(){ return state; },
  subscribe:function(fn){ listeners.push(fn); try{ fn(state); }catch(e){ console.warn(e); } },
  onLockChange:function(fn){ lockListeners.push(fn); },
  save:save,
  replaceFromCloud:replaceFromCloud,
  reloadFromLocal:reloadFromLocal,
  getLocalTheme:getLocalTheme,
  getEffectiveTheme:getEffectiveTheme,
  saveLocalTheme:saveLocalTheme,
  resetLocalTheme:resetLocalTheme,
  applyThemeVars:applyThemeVars,
  isInDesktop:isInDesktop,
  isUnlocked:isUnlocked,
  setUnlocked:setUnlocked,
  requireUnlock:requireUnlock,
  toast:toast,
  openApp:openApp,
  getParam:getParam,
  uploadToImgbb:uploadToImgbb,
  getGasWebAppUrl:getGasWebAppUrl,
  uploadTextFileToStorage:uploadTextFileToStorage,
  fetchTextFromUrl:fetchTextFromUrl,
  pad:pad,
  fmtDateKo:fmtDateKo,
  ddayDiff:ddayDiff,
  ddayLabelFixed:ddayLabelFixed,
  hexToRgba:hexToRgba,
  nextNumId:nextNumId,
  nextPrefixId:nextPrefixId,
  findCharById:findCharById,
  currentCouple:currentCouple,
  coupleDisplayTitle:coupleDisplayTitle,
  substNames:substNames,
  faceHTML:faceHTML,
  isGalleryPost:isGalleryPost,
  isBoardPost:isBoardPost,
  sortedPosts:sortedPosts,
  getBoardCats:getBoardCats,
  getStartCatLabel:getStartCatLabel
};
})(window);
