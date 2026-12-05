'use strict';
/* ===== util ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const P={cast:"M1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11zm20-7H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",bell:"M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",search:"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",home:"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",shorts:"M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",download:"M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",user:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",like:"M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z",save:"M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z",share:"M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z",lyrics:"M4 4h16v2H4zm0 4h16v2H4zm0 4h10v2H4zm0 4h10v2H4z",pencil:"M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",pip:"M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z",play:"M8 5v14l11-7z",pause:"M6 19h4V5H6v14zm8-14v14h4V5h-4z",close:"M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",hp:"M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z"};
const ic=(n,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor"><path d="${P[n]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={g:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)};
const fmtDur=s=>{s=+s|0;if(s<=0)return'';const h=s/3600|0,m=(s%3600)/60|0,x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const mb=b=>b>0?Math.max(1,Math.round(b/1048576))+' MB':'– MB';
const vidOf=u=>(u||'').match(/[?&]v=([\w-]{11})/)?.[1]||'';
const hgt=v=>parseInt(v.quality)||v.height||0;
const short=n=>n>=1e6?(n/1e6).toFixed(1)+' jt':n>=1e3?Math.round(n/1e3)+' rb':n;
const skeleton='<div class="sk"></div>'.repeat(3);
const inNative=!!window.Android;

/* ===== jaringan: fetch via native (bebas CORS) + failover instance ===== */
const pend={};let seq=0;
window.__cb=(id,ok,txt)=>{const p=pend[id];delete pend[id];p&&(ok?p.res(txt):p.rej(new Error(txt)))};
const nfetch=url=>new Promise((res,rej)=>{if(!inNative){fetch(url).then(r=>r.text()).then(res,rej);return}const id=++seq;pend[id]={res,rej};Android.fetch(id,url)});
const DEF_INST=["https://pipedapi.kavin.rocks","https://api.piped.private.coffee","https://pipedapi.adminforge.de"];
let INST=store.g('inst',DEF_INST);
async function api(path){let err;for(const i of [...INST]){try{const j=JSON.parse(await nfetch(i+path));if(j.error)throw new Error(j.message||j.error);INST=[i,...INST.filter(x=>x!==i)];return j}catch(e){err=e}}throw err||new Error('Tidak ada instance')}
/* Extractor: default = Piped. Bisa ditimpa skrip remote (window.Extractor.streams(id, api)) dari URL di Setelan. */
async function loadRemote(){const u=store.g('extUrl','');if(!u)return;try{const code=await nfetch(u);(0,eval)(code);store.s('extCache',code)}catch{const c=store.g('extCache','');if(c)try{(0,eval)(c)}catch{}}}
async function refreshInstances(){try{const l=JSON.parse(await nfetch('https://piped-instances.kavin.rocks/'));const u=l.filter(x=>x.api_url&&x.uptime_24h>90).sort((a,b)=>b.uptime_24h-a.uptime_24h).slice(0,6).map(x=>x.api_url);if(u.length){INST=[...new Set([...INST.slice(0,1),...u])];store.s('inst',INST)}}catch{}}
const getStreams=id=>window.Extractor?.streams?window.Extractor.streams(id,api):api('/streams/'+id);

/* ===== header / navigasi ===== */
$$('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
const CHIPS=[['All',''],['Musik','music'],['Mix','mix'],['Live','live'],['Game','gaming'],['Animasi','animation'],['Podcast','podcast']];
let chip=0,view='home',query='';
$('#chips').innerHTML=CHIPS.map((c,i)=>`<button class="chip${i?'':' on'}" data-i="${i}">${c[0]}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;chip=+b.dataset.i;query='';$$('.chip').forEach(x=>x.classList.toggle('on',x===b));loadHome()};
$('#bCast').onclick=()=>inNative?Android.cast():toast('Cast hanya di aplikasi');
$('#bBell').onclick=()=>toast('Belum ada notifikasi');
$('#bSearch').onclick=()=>{$('#hMain').hidden=true;$('#sForm').hidden=false;$('#sIn').focus()};
$('#sBack').onclick=()=>{$('#sForm').hidden=true;$('#hMain').hidden=false};
$('#sForm').onsubmit=e=>{e.preventDefault();query=$('#sIn').value.trim();if(!query)return;$('#sIn').blur();show('home');loadHome()};
$('#nav').onclick=e=>{const b=e.target.closest('button');b&&show(b.dataset.v)};
function show(v){view=v;$$('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  document.body.classList.toggle('nochips',v!=='home');$('#top').style.display=v==='shorts'?'none':'';$('#chips').style.display=v==='home'?'flex':'none';
  if(v==='shorts')loadShorts();if(v==='dl')renderDl();if(v==='you')renderYou()}

/* ===== beranda ===== */
async function loadHome(){const box=$('#feed');box.innerHTML=skeleton;
  try{let items;const q=CHIPS[chip][1];
    if(query)items=(await api('/search?q='+encodeURIComponent(query)+'&filter=all')).items;
    else if(!chip)items=await api('/trending?region='+store.g('region','ID'));
    else items=(await api('/search?q='+encodeURIComponent(q==='mix'?'mix playlist':q)+'&filter='+(q==='mix'?'playlists':'videos'))).items;
    renderFeed(box,items)}
  catch(e){box.innerHTML=`<p class="err">Gagal memuat: ${esc(e.message)}</p><button class="btn" onclick="loadHome()">Coba lagi</button>`}}
function renderFeed(box,items){box.innerHTML=(items||[]).filter(i=>i.type==='stream'||i.type==='playlist'||!i.type).map(it=>{
  const pl=it.type==='playlist',id=pl?(it.url.split('list=')[1]||''):vidOf(it.url);if(!id)return'';
  return `<article class="card" data-id="${id}" data-pl="${pl?1:''}"><div class="th"><img loading="lazy" src="${esc(it.thumbnail)}">${pl?`<span class="bd">${it.videos||''} video</span>`:it.duration>0?`<span class="bd">${fmtDur(it.duration)}</span>`:''}</div>
  <div class="cm"><div class="t"><h3>${esc(it.title||it.name)}</h3><p>${esc(it.uploaderName||'')}${it.views>0?' • '+short(it.views)+' x ditonton':''}${it.uploadedDate?' • '+esc(it.uploadedDate):''}</p></div><button class="kb" data-k="${id}">⋮</button></div></article>`}).join('')||'<p class="err">Tidak ada hasil</p>'}
$('#feed').onclick=e=>{const c=e.target.closest('.card');if(!c)return;
  if(e.target.closest('.kb'))return cardMenu(c.dataset.id);
  c.dataset.pl?openPlaylist(c.dataset.id):openWatch(c.dataset.id)};
async function openPlaylist(id){const box=$('#feed');box.innerHTML=skeleton;try{const p=await api('/playlists/'+id);renderFeed(box,p.relatedStreams)}catch(e){box.innerHTML=`<p class="err">${esc(e.message)}</p>`}}
function cardMenu(id){sheetOpen(`<div class="grab"></div><button class="set" data-m="play">Putar</button><button class="set" data-m="dl">Unduh</button><button class="set" data-m="save">Simpan</button><button class="set" data-m="share">Bagikan</button>`,async e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m)return;sheetClose();
  if(m==='play')openWatch(id);else if(m==='share')shareId(id);else if(m==='save')toggleSet('saved',id,{id,title:'Video '+id,thumb:`https://i.ytimg.com/vi/${id}/mqdefault.jpg`});
  else{try{const s=await getStreams(id);openDl(s,{id,title:s.title,thumb:s.thumbnailUrl,dur:s.duration})}catch(x){toast('Gagal: '+x.message)}}})}
const shareId=id=>inNative?Android.share('https://youtu.be/'+id):toast('Bagikan hanya di aplikasi');
function toggleSet(k,id,meta){const m=store.g(k,{});if(m[id]){delete m[id];toast('Dihapus')}else{m[id]=meta;toast('Disimpan')}store.s(k,m);return !!m[id]}

/* ===== watch view ===== */
let cur=null,S=null,minimized=false,playing=false;
window.__ps=p=>{playing=p;$('#mPlay').innerHTML=ic(p?'pause':'play')};
$('#mPlay').innerHTML=ic('play');
async function openWatch(id){const w=$('#watch');w.classList.add('on');minimized=false;$('#mini').hidden=true;w.scrollTop=0;
  $('#wBody').innerHTML='<p class="err">Memuat…</p>';placeSlot();
  try{S=await getStreams(id)}catch(e){$('#wBody').innerHTML=`<p class="err">Gagal: ${esc(e.message)}</p><button class="btn" onclick="openWatch('${id}')">Coba lagi</button>`;return}
  cur={id,title:S.title,artist:S.uploader,thumb:S.thumbnailUrl,dur:S.duration};
  const h=store.g('hist',[]).filter(x=>x.id!==id);h.unshift({id,title:S.title,thumb:S.thumbnailUrl,artist:S.uploader});store.s('hist',h.slice(0,60));
  renderWatch();doPlay();placeSlot()}
window.__open=openWatch;
function pickPlay(s){const aud=(s.audioStreams||[]).filter(a=>a.format==='M4A').sort((a,b)=>b.bitrate-a.bitrate)[0]||(s.audioStreams||[])[0];
  if(s.livestream&&s.hls)return{hls:s.hls};
  const vo=(s.videoStreams||[]).filter(v=>v.videoOnly&&v.format==='MPEG_4'&&/avc/i.test(v.codec||'')&&hgt(v)<=720).sort((a,b)=>hgt(b)-hgt(a))[0];
  if(vo&&aud)return{videoUrl:vo.url,audioUrl:aud.url};
  const m=(s.videoStreams||[]).filter(v=>!v.videoOnly).sort((a,b)=>hgt(b)-hgt(a))[0];
  return m?{videoUrl:m.url}:{audioUrl:aud?.url}}
function doPlay(){const p=pickPlay(S);if(inNative)Android.play(JSON.stringify({...p,title:cur.title,artist:cur.artist,thumb:cur.thumb}));$('#mImg').src=cur.thumb;$('#mTitle').textContent=cur.title;$('#mArt').textContent=cur.artist}
function renderWatch(){const L=store.g('liked',{}),V=store.g('saved',{}),rel=(S.relatedStreams||[]).filter(r=>r.type==='stream');
  $('#wBody').innerHTML=`<h1 class="wt">${esc(S.title)}</h1><div class="wm">${S.views>0?short(S.views)+' x ditonton • ':''}${esc(S.uploadDate||'')}</div>
  <div class="acts"><button class="pill${L[cur.id]?' on':''}" data-a="like">${ic('like')}${S.likes>0?short(S.likes+(L[cur.id]?1:0)):'Like'}</button><button class="pill dis" data-a="dislike">${ic('like')}</button>
  <button class="pill${V[cur.id]?' on':''}" data-a="save">${ic('save')}Save</button><button class="pill" data-a="share">${ic('share')}Share</button><button class="pill" data-a="lyrics">${ic('lyrics')}Lyrics</button><button class="pill hl" data-a="dl">${ic('download',20)}Download</button></div>
  <div class="ch"><div><b>${esc(S.uploader)}</b><div class="mu">${S.uploaderVerified?'✓ ':''}${S.uploaderSubscriberCount>0?short(S.uploaderSubscriberCount)+' subscriber':''}</div></div></div>
  <div class="sec">Up next</div><div class="un">${rel.map(r=>`<div class="row" data-id="${vidOf(r.url)}"><div class="th"><img loading="lazy" src="${esc(r.thumbnail)}"><span class="bd">${fmtDur(r.duration)}</span></div><div><h3>${esc(r.title)}</h3><p class="mu">${esc(r.uploaderName||'')}</p></div></div>`).join('')}</div>`}
$('#wBody').onclick=async e=>{const r=e.target.closest('.row');if(r)return openWatch(r.dataset.id);
  const b=e.target.closest('[data-a]');if(!b||!cur)return;const a=b.dataset.a;
  if(a==='like'){toggleSet('liked',cur.id,{id:cur.id,title:cur.title,thumb:cur.thumb});renderWatch()}
  else if(a==='dislike')toast('Terima kasih atas masukanmu');
  else if(a==='save'){toggleSet('saved',cur.id,{id:cur.id,title:cur.title,thumb:cur.thumb});renderWatch()}
  else if(a==='share')shareId(cur.id);
  else if(a==='lyrics')lyrics();
  else if(a==='dl')openDl(S,cur)};
async function lyrics(){sheetOpen('<div class="grab"></div><p class="err">Mencari lirik…</p>');
  try{const t=cur.title.replace(/\(.*?\)|\[.*?\]|official|video|lyrics?/gi,'').trim();const r=JSON.parse(await nfetch('https://lrclib.net/api/search?q='+encodeURIComponent(t)));
    const x=r.find(i=>i.plainLyrics);$('#sheet').innerHTML=`<div class="grab"></div><h3>${esc(x?x.trackName+' — '+x.artistName:t)}</h3><pre class="ly">${esc(x?x.plainLyrics:'Lirik tidak ditemukan.')}</pre>`}
  catch(e){$('#sheet').innerHTML='<div class="grab"></div><p class="err">Gagal memuat lirik.</p>'}}
function placeSlot(){requestAnimationFrame(()=>{if(!inNative)return;const w=$('#watch');if(!w.classList.contains('on')){Android.setPlayerRect(0,0,0,0,false);return}const r=$('#slot').getBoundingClientRect();Android.setPlayerRect(r.left,r.top,r.width,r.height,true)})}
$('#watch').addEventListener('scroll',placeSlot,{passive:true});addEventListener('resize',placeSlot);
$('#wPip').onclick=()=>inNative?Android.enterPip():0;
function minimize(){$('#watch').classList.remove('on');placeSlot();if(cur){minimized=true;$('#mini').hidden=false;inNative&&Android.audioOnly(true)}}
$('#wBack').onclick=minimize;
$('#mini').onclick=e=>{if(e.target.closest('#mPlay')){inNative&&Android.toggle();return}if(e.target.closest('#mClose')){inNative&&Android.stop();$('#mini').hidden=true;cur=null;return}
  $('#watch').classList.add('on');$('#mini').hidden=true;inNative&&Android.audioOnly(false);placeSlot()};
window.__back=()=>{if($('#sheet').classList.contains('on')){sheetClose();return true}
  if($('#watch').classList.contains('on')){minimize();return true}
  if(!$('#sForm').hidden){$('#sBack').click();return true}
  if(query){query='';loadHome();return true}
  if(view!=='home'){show('home');return true}return false};

/* ===== bottom sheet ===== */
let sheetCb=null;
function sheetOpen(html,cb){$('#sheet').innerHTML=html;sheetCb=cb||null;$('#scrim').classList.add('on');$('#sheet').classList.add('on')}
function sheetClose(){$('#scrim').classList.remove('on');$('#sheet').classList.remove('on')}
$('#scrim').onclick=sheetClose;$('#sheet').onclick=e=>sheetCb&&sheetCb(e);

/* ===== modal unduhan (gaya YMusic) ===== */
const FOLDERS=['Download/Media','Download/Music','Download/Video','Download'];
function openDl(s,meta){
  const aud=s.audioStreams||[],vids=s.videoStreams||[],dur=meta.dur||s.duration||0;
  const D={tab:store.g('dl_tab','audio'),fmt:store.g('dl_fmt','m4a'),cont:store.g('dl_cont','mp4'),res:0,track:0,sub:-1,more:false,edit:false,remember:true,folder:store.g('dl_dir',FOLDERS[0]),title:meta.title||s.title};
  const tracks=[...new Set(aud.map(a=>a.audioTrackName||'Default'))];
  const bestA=f=>{const l=aud.filter(a=>a.format===f&&(a.audioTrackName||'Default')===tracks[D.track]);const x=(l.length?l:aud.filter(a=>a.format===f)).sort((a,b)=>b.bitrate-a.bitrate)[0];return x};
  const audFor=()=>bestA(D.cont==='mp4'?'M4A':'WEBMA_OPUS')||bestA('M4A')||bestA('WEBMA_OPUS');
  function resList(){const m={};vids.forEach(v=>{const ok=D.cont==='mp4'?(v.videoOnly?v.format==='MPEG_4'&&/avc/i.test(v.codec||''):v.format==='MPEG_4'):v.format==='WEBM';if(!ok)return;const h=hgt(v);if(!m[h]||v.bitrate>m[h].bitrate)m[h]=v});
    return Object.keys(m).map(Number).sort((a,b)=>b-a).map(h=>{const v=m[h];return{h,v,size:(v.contentLength>0?v.contentLength:v.bitrate*dur/8)+(v.videoOnly?(audFor()?.contentLength||0):0)}})}
  const ext=()=>D.tab==='audio'?({opus:'webm',m4a:'m4a',mp3:'mp3'})[D.fmt]:D.cont;
  function render(){const L=resList();if(!L.find(x=>x.h===D.res))D.res=(L.find(x=>x.h===1080)||L[0]||{}).h||0;
    const shown=D.more?L:L.slice(0,5),rest=L.length-5;
    const aO=bestA('WEBMA_OPUS'),aM=bestA('M4A');
    const head=`<div class="grab"></div><div class="sh-h"><div class="th"><img src="${esc(meta.thumb||s.thumbnailUrl)}"><span class="bd">${fmtDur(dur)}</span></div>
      <div class="nm">${D.edit?`<input id="tIn" value="${esc(D.title)}">`:`${esc(D.title)}<span>.${ext()}</span>`}</div><button data-a="edit" style="width:44px;height:44px">${ic('pencil')}</button></div>
      <div class="seg"><button data-a="tab" data-v="audio" class="${D.tab==='audio'?'on':''}">${ic('hp',20)}Audio saja</button><button data-a="tab" data-v="video" class="${D.tab==='video'?'on':''}">${ic('shorts',20)}Video</button></div>`;
    const radio=(k,t,sub,sz)=>`<button class="radio${D.fmt===k?' on':''}" data-a="fmt" data-v="${k}"><i></i><div><b>${t}</b><small>${sub}</small></div><em>${sz}</em></button>`;
    const body=D.tab==='audio'
      ?`<div class="lb">FORMAT</div>${radio('opus','Opus','Opus · stream asli',mb(aO?.contentLength))}${radio('m4a','M4A','AAC · stream asli',mb(aM?.contentLength))}${radio('mp3','MP3','Bisa diputar di mana saja (konversi hingga 320 kbps)',mb(dur*40000))}
        <button class="set" data-a="track">${ic('hp')}Trek audio<span>${esc(tracks[D.track])} ›</span></button>`
      :`<div class="lb">KUALITAS</div><div class="grid">${shown.map(x=>`<button class="opt${x.h===D.res?' on':''}" data-a="res" data-v="${x.h}"><b>${x.h}p</b><small>${mb(x.size)}</small></button>`).join('')}${rest>0&&!D.more?`<button class="opt more" data-a="more"><b style="font-size:17px">+${rest} lainnya</b><small>hingga ${L[L.length-1].h}p</small></button>`:''}</div>
        <button class="set" data-a="cont">Kontainer<span>${D.cont.toUpperCase()} ›</span></button><button class="set" data-a="track">Trek audio<span>${esc(tracks[D.track])} ›</span></button>`;
    const subs=s.subtitles||[];
    const common=`${D.tab==='video'?`<button class="set" data-a="sub">Teks<span>${D.sub<0?'Nonaktif':esc(subs[D.sub].name||subs[D.sub].code)} ›</span></button>`:''}
      <button class="set" data-a="dir">Folder<span>${esc(D.folder)} ›</span></button><button class="chk${D.remember?' on':''}" data-a="rem"><i></i>Ingat pilihan ini</button>
      <button class="cta" data-a="go">Unduh ${D.tab==='audio'?D.fmt.toUpperCase():(D.res?D.res+'p':'')}</button>`;
    $('#sheet').innerHTML=head+body+common}
  sheetOpen('',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
    if(a==='edit'){D.edit=!D.edit;render();if(D.edit)$('#tIn').focus();return}
    if(a==='tab')D.tab=v;else if(a==='fmt')D.fmt=v;else if(a==='res')D.res=+v;else if(a==='more')D.more=true;
    else if(a==='cont'){D.cont=D.cont==='mp4'?'webm':'mp4'}
    else if(a==='track')D.track=(D.track+1)%tracks.length;
    else if(a==='sub')D.sub=((D.sub+2)%((s.subtitles||[]).length+1))-1;
    else if(a==='dir')D.folder=FOLDERS[(FOLDERS.indexOf(D.folder)+1)%FOLDERS.length];
    else if(a==='rem')D.remember=!D.remember;
    else if(a==='go')return go();
    render()});
  $('#sheet').oninput=e=>{if(e.target.id==='tIn')D.title=e.target.value};
  $('#sheet').onchange=e=>{if(e.target.id==='tIn'){D.edit=false;render()}};
  render();
  function go(){
    const id='d'+Date.now(),job={id,title:(D.title||'video').replace(/[\\/:*?"<>|]/g,'_').slice(0,120),folder:D.folder};
    if(D.tab==='audio'){const A=D.fmt==='opus'?bestA('WEBMA_OPUS'):bestA('M4A');if(!A)return toast('Stream audio tidak tersedia');
      Object.assign(job,{kind:'audio',audioUrl:A.url,ext:D.fmt==='opus'?'webm':'m4a',mp3:D.fmt==='mp3'})}
    else{const x=resList().find(r=>r.h===D.res);if(!x)return toast('Resolusi tidak tersedia');const A=x.v.videoOnly?audFor():null;
      if(x.v.videoOnly&&!A)return toast('Stream audio tidak tersedia');
      Object.assign(job,{kind:'video',videoUrl:x.v.url,audioUrl:A?.url||'',mux:!!x.v.videoOnly,ext:D.cont});
      if(D.sub>=0)job.subUrl=s.subtitles[D.sub].url}
    if(D.remember){store.s('dl_tab',D.tab);store.s('dl_fmt',D.fmt);store.s('dl_cont',D.cont);store.s('dl_dir',D.folder)}
    const l=store.g('dls',[]);l.unshift({id,title:job.title+'.'+(job.mp3?'m4a':job.ext),thumb:meta.thumb||s.thumbnailUrl,state:'run',pct:0});store.s('dls',l.slice(0,100));
    if(inNative)Android.startDownload(JSON.stringify(job));else toast('Unduhan hanya di aplikasi');
    sheetClose();toast('Mengunduh…');if(view==='dl')renderDl()}
}

/* ===== Downloads ===== */
window.__dl=o=>{const l=store.g('dls',[]),i=l.findIndex(x=>x.id===o.id);if(i<0)return;Object.assign(l[i],{state:o.state,pct:o.pct,uri:o.uri||l[i].uri,msg:o.msg});store.s('dls',l);
  if(o.state==='done')toast(o.msg||'Unduhan selesai');if(o.state==='err')toast('Gagal: '+o.msg);if(view==='dl')renderDl()};
function renderDl(){const l=store.g('dls',[]);$('#dlList').innerHTML=l.length?l.map(x=>`<div class="dli" data-id="${x.id}" data-uri="${esc(x.uri||'')}"><img src="${esc(x.thumb)}"><div class="t"><h3>${esc(x.title)}</h3>
  ${x.state==='run'?`<div class="bar"><i style="width:${x.pct}%"></i></div><div class="mu">${x.pct}%</div>`:`<div class="mu">${x.state==='done'?'Selesai'+(x.msg?' • '+esc(x.msg):''):'Gagal'+(x.msg?': '+esc(x.msg):'')}</div>`}</div>
  ${x.state==='run'?`<button data-c="1" style="width:44px;height:44px">${ic('close')}</button>`:''}</div>`).join(''):'<p class="err">Belum ada unduhan</p>'}
$('#dlList').onclick=e=>{const r=e.target.closest('.dli');if(!r)return;if(e.target.closest('[data-c]')){inNative&&Android.cancel(r.dataset.id);return}
  if(r.dataset.uri&&inNative)Android.openFile(r.dataset.uri)};

/* ===== You ===== */
function renderYou(){const H=store.g('hist',[]),V=Object.values(store.g('saved',{})),L=Object.values(store.g('liked',{}));
  const list=a=>a.length?a.slice(0,20).map(x=>`<div class="row" data-id="${x.id}"><div class="th"><img src="${esc(x.thumb)}"></div><div><h3>${esc(x.title)}</h3><p class="mu">${esc(x.artist||'')}</p></div></div>`).join(''):'<p class="mu" style="padding:6px 16px">Kosong</p>';
  $('#you').innerHTML=`<div class="sec">Riwayat</div>${list(H)}<div class="sec">Disimpan</div>${list(V)}<div class="sec">Disukai</div>${list(L)}
  <div class="sec">Setelan</div><label class="fld">Wilayah trending (kode negara)<input id="sReg" value="${esc(store.g('region','ID'))}" maxlength="2"></label>
  <label class="fld">Instance Piped (pisahkan koma)<input id="sInst" value="${esc(INST.join(','))}"></label>
  <label class="fld">URL extractor JS remote (opsional)<input id="sExt" value="${esc(store.g('extUrl',''))}" placeholder="https://…/extractor.js"></label>
  <button class="btn" id="sSave">Simpan setelan</button><button class="btn" id="sClr">Hapus riwayat</button>`;
  $('#sSave').onclick=()=>{store.s('region',$('#sReg').value.toUpperCase()||'ID');const i=$('#sInst').value.split(',').map(x=>x.trim()).filter(Boolean);if(i.length){INST=i;store.s('inst',i)}store.s('extUrl',$('#sExt').value.trim());toast('Tersimpan');loadRemote()};
  $('#sClr').onclick=()=>{store.s('hist',[]);renderYou()}}
$('#you').onclick=e=>{const r=e.target.closest('.row');r&&openWatch(r.dataset.id)};

/* ===== Shorts ===== */
let shortsLoaded=false;
async function loadShorts(){if(shortsLoaded){return}shortsLoaded=true;const box=$('#shorts');box.innerHTML='<p class="err" style="padding-top:40vh">Memuat…</p>';
  try{const r=await api('/search?q='+encodeURIComponent('#shorts')+'&filter=videos');const it=r.items.filter(i=>i.isShort||(i.duration>0&&i.duration<=61));
    box.innerHTML=it.map(i=>`<div class="sh" data-id="${vidOf(i.url)}"><div class="cap"><b>${esc(i.title)}</b><div class="mu">${esc(i.uploaderName||'')}</div></div><div class="side"><button data-s="dl">${ic('download')}</button><button data-s="share">${ic('share')}</button></div></div>`).join('')||'<p class="err">Tidak ada shorts</p>';
    const io=new IntersectionObserver(es=>es.forEach(en=>{const d=en.target;if(en.isIntersecting&&en.intersectionRatio>.7)playShort(d);else{const v=$('video',d);v&&v.pause()}}),{root:box,threshold:[.7]});
    $$('.sh',box).forEach(d=>io.observe(d))}
  catch(e){shortsLoaded=false;box.innerHTML=`<p class="err" style="padding-top:40vh">Gagal: ${esc(e.message)}</p>`}}
async function playShort(d){let v=$('video',d);if(v){v.play();return}
  try{const s=await getStreams(d.dataset.id);const m=(s.videoStreams||[]).filter(x=>!x.videoOnly).sort((a,b)=>hgt(b)-hgt(a))[0];if(!m)return;
    v=document.createElement('video');v.src=m.url;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');d.prepend(v);d._s=s;if(d.getBoundingClientRect().top<innerHeight/2)v.play()}catch{}}
$('#shorts').onclick=e=>{const d=e.target.closest('.sh');if(!d)return;const b=e.target.closest('[data-s]');
  if(b){if(b.dataset.s==='share')shareId(d.dataset.id);else if(d._s)openDl(d._s,{id:d.dataset.id,title:d._s.title,thumb:d._s.thumbnailUrl,dur:d._s.duration});return}
  const v=$('video',d);v&&(v.paused?v.play():v.pause())};

/* ===== start ===== */
loadRemote().finally(()=>{loadHome();refreshInstances()});
