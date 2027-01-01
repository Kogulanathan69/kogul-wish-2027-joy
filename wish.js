const $=id=>document.getElementById(id), on=(id,f)=>$(id).onclick=f;
const q=new URLSearchParams(location.search),clean=(s,n)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,n);
const ideas=[
['Here’s to a year of good news, long conversations and more days we’ll want to remember.','May 2027 bring you a place you feel at home, work you’re proud of and time for the people you love.','I hope this is the year you finally get to say, “I did it.” Happy New Year!','More sunsets together, more reasons to laugh and a few wonderful surprises along the way.'],
['இந்தப் புத்தாண்டில் நீ மனதில் நினைத்த கனவுகள் எல்லாம் நனவாகட்டும். இனிய புத்தாண்டு வாழ்த்துகள்!','சின்னச் சின்ன சந்தோஷங்களும், மனம் நிறைந்த சிரிப்புகளும் உன் நாட்களை அழகாக்கட்டும்!','இந்த வருடம் நமக்கு இன்னும் நிறைய இனிய நினைவுகளைத் தரட்டும். இனிய புத்தாண்டு வாழ்த்துகள்!']];
const thanks=['Your wish made me smile. I hope 2027 gives you a hundred reasons to smile back. Happy New Year!','உன் வாழ்த்து எனக்கு ரொம்ப சந்தோஷமா இருந்தது. இந்த வருடம் உனக்கும் நிறைய மகிழ்ச்சியைத் தரட்டும்!'];
const presets=[...thanks,...ideas.flat()];
function unpack(){
 if(q.has('p') && presets[Number(q.get('p'))])return presets[Number(q.get('p'))];
 if(q.has('m'))try{return new TextDecoder().decode(Uint8Array.from(atob(q.get('m').replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)))}catch{}
 return q.get('wish')
}
const pairs=[
['நீ ரொம்ப நாளாக மனசுக்குள் வைத்திருக்கும் அந்தக் கனவு இந்த வருடம் நனவாகட்டும். “நான் சாதிச்சிட்டேன்!” என்று நீ சிரித்துக்கொண்டே சொல்லும் அந்த நிமிடத்துக்காகக் காத்திருக்கிறேன். உன் ஒவ்வொரு முயற்சிக்கும் என் ஆதரவு எப்போதும் உண்டு. இனிய புத்தாண்டு வாழ்த்துகள்!',
'I hope 2027 is the year that quiet dream of yours comes true. I can already picture the smile on your face when you call to say, “I did it!” I’ll be cheering for you every step of the way.'],
['ஒரு சின்னச் செய்தியால் என் நாளை அழகாக்கிவிட்டாய். நன்றி! இந்த வருடம் நீ எதிர்பார்த்த நல்ல செய்தி உன்னைத் தேடி வரட்டும். அதை உன்னோடு சேர்ந்து கொண்டாடும் நாளுக்காகக் காத்திருக்கிறேன். உனக்கும் இனிய புத்தாண்டு வாழ்த்துகள்!',
'Your message made my day. Thank you for thinking of me. I hope this year brings the news you’ve been waiting for, and when it does, I’d love to celebrate with you. Happy New Year to you too!'],
['இந்த வருடம் நமக்கு இன்னும் நிறைய நேரம் கிடைக்கட்டும். தேநீர் ஆறிப்போவதுகூடத் தெரியாமல் பேசவும், பழைய கதைகளைச் சொல்லி மீண்டும் சிரிக்கவும், புதிதாகச் சில நினைவுகளைச் சேர்க்கவும் ஆசை. இனிய புத்தாண்டு வாழ்த்துகள்!',
'This year, I hope we get more afternoons when the tea goes cold because we’re still talking. Let’s laugh at our old stories and make a few new ones worth telling for years. Happy New Year!'],
['கடந்த வருடம் நீ எவ்வளவு தூரம் கடந்து வந்திருக்கிறாய் என்று ஒரு கணம் திரும்பிப் பார். உன்னை நினைத்துப் பெருமைப்படுகிறேன். இந்த வருடம் உன் காலைகள் நிம்மதியாகவும், உன் மாலைகள் மனம் நிறைந்ததாகவும் அமையட்டும்.',
'Take a moment to look back at how far you’ve come. I’m proud of you, especially for the days you kept going when nobody was watching. May 2027 bring you peaceful mornings and evenings you wish would last a little longer.']];
pairs.push(['இந்தப் புத்தாண்டில் உங்கள் வீட்டில் சிரிப்பும், மனதில் நிம்மதியும் நிறைந்திருக்கட்டும். தூரத்தில் இருக்கும் அன்பானவர்களை மீண்டும் சந்திக்கவும், சேர்ந்து அமர்ந்து மனம் விட்டுப் பேசவும் நிறைய வாய்ப்புகள் கிடைக்கட்டும். உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் இனிய புத்தாண்டு வாழ்த்துகள்!',
'May your home be full of laughter and your heart a little lighter this year. I hope you get to sit across the table from someone you’ve missed and talk until you lose track of time. Happy New Year to you and everyone you love!']);
function readPair(){
 if(q.has('text')){const pair=pairs[0].slice();pair[q.get('lang')==='en'?1:0]=clean(q.get('text'),300)||pair[0];return pair}
 if(/^\d+$/.test(q.get('duo')||'')&&pairs[+q.get('duo')])return pairs[+q.get('duo')];
 if(q.has('both'))try{let pair=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(q.get('both').replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))));if(Array.isArray(pair)&&pair.length===2&&pair.every(t=>typeof t==='string'&&t.trim()))return pair.map(t=>clean(t,300))}catch{}
 let old=clean(unpack(),180);if(!old)return pairs[4];
 let alt=pairs[[0,1].includes(+q.get('p'))&&q.has('p')?1:0];
 return /[\u0b80-\u0bff]/.test(old)?[old,alt[1]]:[alt[0],old]
}
const base={from:clean(q.get('from'),28)||'Kogul',to:clean(q.get('to')||q.get('name'),28),pair:readPair()};
let lang=q.get('lang')==='en'||(!q.has('lang')&&unpack()&&!/[௦-௯அ-ஹா-்]/.test(unpack()))?1:0;
const title=['இனிய புத்தாண்டு வாழ்த்துகள்','Happy New Year'],sign=['அன்புடன், ','With love, '],intro=['உங்களுக்காக','A wish for you'];
function greeting(d,i){return (i?'Dear ':'அன்புள்ள ')+d.to+','}
function select(i,update=true){
 lang=i;labels(i);let code=i?'en':'ta';
 $('ta').setAttribute('aria-pressed',String(!i));$('en').setAttribute('aria-pressed',String(!!i));
 document.querySelector('article').lang=code;
 $('author').textContent=base.from;
 $('dear').classList.toggle('named',!!base.to);$('dear').textContent=base.to?greeting(base,i):intro[i];
 document.querySelector('h1').firstChild.textContent=title[i];
 let t=document.createElement('span');t.lang=t.className=code;t.textContent=base.pair[i];$('words').replaceChildren(t);
 document.querySelector('.by').firstChild.textContent=sign[i];
 if(update){let u=new URL(location.href);if(u.searchParams.has('text')){u.searchParams.delete('text');u.searchParams.set('both',btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(base.pair)))).replaceAll('+','-').replaceAll('/','_').replaceAll('=',''))}u.searchParams.set('lang',code);history.replaceState(null,'',u)}
}
on('ta',()=>select(0));on('en',()=>select(1));select(lang,false);
const low=matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;function notify(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2600)}
const dust=$('dust'),ctx=dust.getContext('2d'),specks=Array.from({length:115},()=>[Math.random(),Math.random(),Math.random()]);let bits=[];
function burst(x,y){if(low)return;for(let i=0;i<94;i++){let v=1+Math.random()*5;bits.push({x,y,dx:v*Math.cos(i*2.4),dy:v*Math.sin(i*2.4),life:1})}}
function tick(ms){
let w=innerWidth,h=innerHeight;if(w!==dust.width||h!==dust.height){dust.width=w;dust.height=h}ctx.clearRect(0,0,w,h);
for(let [x,y,z] of specks){ctx.fillStyle='rgba(255,223,148,'+(.4+.36*Math.sin(ms*.0017+x*51))+')';ctx.beginPath();ctx.arc(x*w,h-(y*h+ms*.012*z)%h,z*1.65,0,7);ctx.fill()}
for(let b of bits){ctx.fillStyle='rgba(255,211,125,'+b.life+')';ctx.fillRect(b.x,b.y,3,3);b.x+=b.dx;b.y+=b.dy;b.dx*=.98;b.dy=b.dy*.98+.034;b.life-=.012}bits=bits.filter(b=>b.life>0);requestAnimationFrame(tick)}
if(!low)requestAnimationFrame(tick);
let likeState=false;
try{likeState=localStorage.getItem('wishlight_liked')==='1'}catch{}
function liked(v){likeState=v;try{localStorage.setItem('wishlight_liked',v?'1':'0')}catch{}$('like').setAttribute('aria-pressed',String(v));$('like').querySelector('span').textContent=v?'Liked':'Like'}
liked(likeState);
on('like',()=>{
 const button=$('like');
 liked(!likeState);
 if(likeState){const r=button.getBoundingClientRect();burst(r.left+r.width/2,r.top);notify(lang?'Thanks for the love!':'அன்புக்கு நன்றி!')}
});
let commentId;
on('feedbackOpen',()=>{
 $('feedback').showModal();
 $('commentStatus').textContent='';
});
on('closeComment',()=>$('feedback').close());
$('commentForm').oninput=()=>{commentId=null};
$('commentForm').onsubmit=async e=>{
 e.preventDefault();const body=$('commentBody').value.trim();if(!body){$('commentBody').focus();return}
 $('submitComment').disabled=true;
 try{commentId??=crypto.randomUUID();await send('message',{id:commentId,kind:'comment',name:$('commentName').value.trim(),body});
 $('commentForm').reset();commentId=null;$('feedback').close();notify(lang?'Thank you! Comment sent privately.':'நன்றி! உங்கள் கருத்து அனுப்பப்பட்டது.');
 }catch(err){$('commentStatus').textContent=err.message||'Please try again.'}finally{$('submitComment').disabled=false}
};
function labels(i){
 const labels={commentTitle:['கருத்து தெரிவிக்க','Leave a comment'],commentInfo:['இந்த வாழ்த்து இணையதளம் பற்றி என்ன நினைக்கிறீர்கள்? உங்கள் கருத்தைத் தள உரிமையாளர் மட்டுமே பார்க்க முடியும்.','What did you think of Wishlight? Only the site owner can read your comment.'],nameLabel:['பெயர் (விருப்பம்)','Name (optional)'],bodyLabel:['உங்கள் கருத்து','Your comment'],submitComment:['தனியாக அனுப்பவும்','Send privately']};
 for(const k in labels)$(k).textContent=labels[k][i];
 $('feedbackOpen').querySelector('span').textContent=labels.commentTitle[i];
}
let index=0,replying=false,url='',active,original=false;
let editing=lang,draft=[];
function count(){$('count').textContent=$('message').value.length+' / 300';$('message').setCustomValidity('');$('sender').setCustomValidity('')}
function choose(i){editing=i;$('message').lang=i?'en':'ta';$('editTa').setAttribute('aria-pressed',String(!i));$('editEn').setAttribute('aria-pressed',String(!!i));$('message').value=draft[i];count()}
function suggest(){draft=pairs[index].slice();choose(editing)}
on('editTa',()=>choose(0));on('editEn',()=>choose(1));
function show(edit){$('editor').hidden=!edit;$('ready').hidden=edit;if(!$('panel').open)$('panel').showModal();$('panel').scrollTop=0}
let previousCard=null;
function setupForm(mode){
 replying=mode==='owner';
 $('recipient').setCustomValidity('');$('recipient').readOnly=replying;
 $('recipient').required=mode==='friend';
 $('recipient').placeholder=mode==='friend'?'Friend’s name':'Everyone';
 $('headline').textContent=replying?'Reply to Kogul':mode==='friend'?'Wish a friend':'Create a wish';
 $('editorNote').textContent=replying?'Only Kogul will receive this reply.':'Anyone with the link can read this wish.';
 document.querySelectorAll('.returnFriend').forEach(b=>b.hidden=!replying);
}
function compose(mode,from=base.to,i=lang){
 original=false;editing=i;setupForm(mode);index=replying?1:mode==='friend'?2:4;
 $('sender').value=from;$('recipient').value=replying?'Kogul':'';
 suggest();show(true);($('sender').value?replying?$('message'):$('recipient'):$('sender')).focus();
}
on('make',()=>compose('general'));on('friend',()=>compose('friend'));
on('another',()=>compose('friend',active.from,active.i));
on('toOwner',()=>{
 previousCard={data:active,draft:draft.slice(),index,mode:$('recipient').required?'friend':'general'};
 compose('owner',active.from,active.i);
});
document.querySelectorAll('.returnFriend').forEach(button=>button.onclick=()=>{
 if(!previousCard)return;
 const saved=previousCard;setupForm(saved.mode);draft=saved.draft;index=saved.index;
 $('sender').value=saved.data.from;$('recipient').value=saved.data.to;
 choose(saved.data.i);prepare(saved.data);
});
on('close',()=>$('panel').classList.contains('zoomed')?zoomCard(false):$('panel').close());on('edit',()=>show(true));
on('shuffle',()=>{index=replying?(index+1)%pairs.length:index===0?2:(index+1)%pairs.length;suggest()});$('message').oninput=()=>{draft[editing]=$('message').value;count()};$('sender').oninput=count;$('recipient').oninput=()=>$('recipient').setCustomValidity('');
$('editor').onsubmit=e=>{e.preventDefault();for(let id of ($('recipient').required?['sender','recipient','message']:['sender','message']))if(!$(id).value.trim()){let f=$(id);f.setCustomValidity('Please enter some text.');f.reportValidity();return}prepare({from:clean($('sender').value,28),to:clean($('recipient').value,28),msg:clean($('message').value,300),i:editing})}
on('shareNow',()=>{original=true;replying=false;prepare({...base,msg:base.pair[lang],i:lang})});
const replyPage=location.pathname.includes('/reply/');
const portraits=new Image(),friends=new Image();
portraits.src='vanakkam-cover.png';
function artwork(group){
 if(group&&!friends.getAttribute('src'))friends.src='together.png';
 return group?friends:portraits
}
function wrapLetter(g,msg,width){
 const words=msg.trim().split(/\s+/),tokens=[];
 const measure=s=>g.measureText(s).width;
 for(const word of words){
   if(measure(word)<=width){tokens.push(word);continue}
   const chars=Intl.Segmenter?Array.from(new Intl.Segmenter('ta',{granularity:'grapheme'}).segment(word),v=>v.segment):Array.from(word);
   let part='';
   for(const ch of chars){if(part&&measure(part+ch)>width){tokens.push(part);part=''} part+=ch}
   if(part)tokens.push(part)
 }
 const n=tokens.length,penalty=Array(n+1).fill(Infinity),next=[];
 penalty[n]=0;
 for(let i=n-1;i>=0;i--){
   let text='';
   for(let j=i;j<n;j++){
     text+=(text?' ':'')+tokens[j];
     const space=width-measure(text);
     if(space<0&&j>i)break;
     const cost=space**2+penalty[j+1]+(j===n-1&&j===i&&i>0?width*width*.22:0);
     if(cost<penalty[i]){penalty[i]=cost;next[i]=j+1}
   }
 }
 const lines=[];for(let i=0;i<n;i=next[i])lines.push(tokens.slice(i,next[i]).join(' '));
 return lines;
}
function card(data){
 const g=$('card').getContext('2d');
 const paper=g.createLinearGradient(0,0,0,1920);
 paper.addColorStop(0,'#4c1022');paper.addColorStop(.7,'#270717');paper.addColorStop(1,'#500f26');
 g.fillStyle=paper;g.fillRect(0,0,1080,1920);
 const back=artwork(data.group);const ratio=back.naturalWidth/back.naturalHeight;
 if(data.group){const w=ratio*838;g.drawImage(back,(1080-w)/2,0,w,838)}
 else{
  const height=1080/ratio;
  g.drawImage(back,0,0,1080,height);
  const blend=g.createLinearGradient(0,height-100,0,height);
  blend.addColorStop(0,'#390c1c00');blend.addColorStop(1,'#390c1c');
  g.fillStyle=blend;g.fillRect(0,height-100,1080,101);
  g.fillStyle='#390c1c';g.fillRect(0,height,1080,290);
 }
 const fade=g.createLinearGradient(0,642,0,840);fade.addColorStop(0,'#390c1c00');fade.addColorStop(1,'#350b1b');
 g.fillStyle=fade;g.fillRect(0,642,1080,198);
 for(let i=1;i<225;i++){
  const x=(i*757)%1080,y=1800+120*Math.sin(i*59.5)+75*Math.cos(x/120);
  if(y<1735&&x>110&&x<970)continue;
  g.fillStyle='rgba(255,195,104,'+(.42+.31*Math.cos(i*7))+')';
  g.beginPath();g.arc(x,y,1.8+1.5*Math.sin(i*92),0,Math.PI*2);g.fill()
 }
 for(let i=0;i<4;i++){
  g.strokeStyle=['#ffbd6155','#fb965551','#ffcf8790','#ffe6a759'][i];g.lineWidth=1.8;
  g.beginPath();g.moveTo(0,1710+36*i);g.bezierCurveTo(300,1940+i*17,800,1650+i*19,1080,1820+i*29);g.stroke()
 }
 const oc=document.createElement('canvas');oc.width=1600;oc.height=180;
 const o=oc.getContext('2d',{willReadFrequently:true});
 const gold=o.createLinearGradient(0,15,0,145);
 gold.addColorStop(0,'#ffbf60');gold.addColorStop(.42,'#fff1b9');gold.addColorStop(1,'#edab53');
 function line(text,y,font,color,width=910,glow=false){
  if(!text)return;
  const W=oc.width,H=oc.height,baseY=125;
  o.clearRect(0,0,W,H);
  o.save();
  o.textAlign='left';o.textBaseline='alphabetic';
  o.font=font;o.fillStyle=color;
  if(glow){o.shadowColor='rgba(236,113,40,0.45)';o.shadowBlur=12}
  o.fillText(text,30,baseY);
  o.restore();
  const d=o.getImageData(0,0,W,H).data;
  let minX=W,maxX=-1;
  for(let py=0;py<H;py+=2){
   const row=py*W*4;
   for(let px=0;px<W;px+=2){
    if(d[row+px*4+3]>10){if(px<minX)minX=px;if(px>maxX)maxX=px}
   }
  }
  if(maxX<minX)return;
  minX=Math.max(0,minX-4);maxX=Math.min(W-1,maxX+4);
  const aw=maxX-minX+1,scale=aw>width?width/aw:1;
  const dw=aw*scale,dh=H*scale;
  g.drawImage(oc,minX,0,aw,H,(1080-dw)/2,y-baseY*scale,dw,dh);
 }
 const en=data.i===1,cream='#ffefdc',honey='#ffcf8a';
 if(!data.group){g.save();g.translate(0,-145)}
 if(!en)line(title[data.i],957,'58px TamSerif, Tamil','#ffd98a',958,true);
 else line(title[data.i],957,'italic 119px Ser',gold,958);
 if(data.to)line(greeting(data,data.i),1069,en?'italic 74px Ser, Tamil':'50px TamSerif, Letter',honey,884);
 else{
  g.strokeStyle='#d99c58';g.lineWidth=2;
  for(let d of [-1,1]){
   g.beginPath();g.moveTo(540+d*44,1042);g.lineTo(540+d*182,1042);g.stroke();
   g.beginPath();g.arc(540+d*198,1042,3,0,Math.PI*2);g.fillStyle=honey;g.fill()
  }
  g.save();g.translate(540,1042);g.rotate(Math.PI/4);
  g.strokeRect(-14,-14,28,28);g.rotate(Math.PI/4);g.strokeRect(-14,-14,28,28);g.restore()
 }
 if(!data.group)g.restore();
 const top=(data.to?1114:1078)-(data.group?0:145),bottom=data.group?1550:1510;
 let size=en?51:44,lines,step,font;
 do{
  font=size+'px Letter, TamSerif, Tamil';g.font=font;
  lines=wrapLetter(g,data.msg,890);step=size*(en?1.42:1.68);
  if(lines.length*step<=bottom-top)break;
  size--;
 }while(size>=12);
 const center=(top+bottom)/2+size*.31;
 lines.forEach((t,k)=>line(t,center+step*(k-(lines.length-1)/2),font,cream,900));
 line(sign[data.i]+data.from,1648,en?'italic 72px Ser, Tamil':'49px TamSerif, Letter',honey,756);
}
function zoomCard(open){
 $('panel').classList.toggle('zoomed',open);
 $('zoom').setAttribute('aria-label',open?'Return to sharing':'Enlarge card');
 $('panel').scrollTop=0;
}
on('zoom',()=>zoomCard(!$('panel').classList.contains('zoomed')));
$('panel').addEventListener('cancel',e=>{if($('panel').classList.contains('zoomed')){e.preventDefault();zoomCard(false)}});
$('panel').addEventListener('close',()=>zoomCard(false));
const sentReplies=new Map();
function replyKey(d){return JSON.stringify([d.from,d.to,d.msg])}
function direct(d){
 const allowed=replying&&d.to.trim().toLowerCase()==='kogul';
 $('sendBox').hidden=!allowed;if(!allowed)return;
 const key=replyKey(d);
 if(!sentReplies.has(key))sentReplies.set(key,{id:crypto.randomUUID()});
 const state=sentReplies.get(key);
 $('sendDirect').textContent=state.done?'Sent ✓':state.busy?'Sending…':'Send to Kogul';
 $('sendDirect').disabled=!!(state.done||state.busy);
 $('directInfo').textContent=state.done?'Your private reply was sent to Kogul.':'Send your name and wish privately to the site owner.';
}
on('sendDirect',async()=>{
 const d=active,state=sentReplies.get(replyKey(d));if(!replying||!d.group||d.to!=='Kogul'||!state||state.done||state.busy)return;
 state.busy=true;direct(d);
 try{await send('message',{id:state.id,kind:'reply',body:d.msg,name:d.from});state.done=true}
 catch(err){state.error=err.message}
 finally{state.busy=false;if(active===d){direct(d);if(!state.done)$('directInfo').textContent=state.error||'Please try again.'}}
});
async function prepare(d){direct(d);
zoomCard(false);$('zoom').disabled=true;$('pending').textContent='Preparing your card…';$('pending').hidden=false;active=d;d.group=replying||(original&&replyPage);const basePath=location.pathname.replace(/\/reply\/?$/,'/').replace(/\/index\.html$/,'/');const normBase=basePath.endsWith('/')?basePath:basePath+'/';let link=new URL(d.group?normBase+'reply/':normBase,location.origin);link.searchParams.set('lang',d.i?'en':'ta');link.searchParams.set('from',d.from);if(d.to)link.searchParams.set('to',d.to);
let preset=pairs.findIndex(p=>p[d.i]===d.msg);if(preset>=0)link.searchParams.set('duo',preset);else link.searchParams.set('text',d.msg);
url=link.href;
$('wa').href='https://wa.me/?text='+encodeURIComponent((d.to?greeting(d,d.i)+'\n':'')+title[d.i]+' 2027 ✨\n\n'+d.msg+'\n\n'+sign[d.i]+d.from+'\n\n'+url);
$('download').download='Wishlight-2027-'+(d.i?'English':'Tamil')+'.png';
$('fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);
$('sharing').hidden=replying;
$('optional').hidden=true;
$('another').hidden=original||replying;
$('guide').hidden=replying;
$('guide').textContent=!original&&d.to?'Choose '+d.to+' in WhatsApp or share the link.':'Share the greeting link or save the image for your Story.';
$('ready').querySelector('h2').textContent=original?'Share this wish':replying?'Your reply to Kogul':d.to?'For '+d.to:'Your wish is ready';
$('copy').querySelector('span').textContent='Copy link';$('manual').hidden=true;$('edit').hidden=original;$('download').hidden=true;$('card').hidden=true;show(false);
try{await Promise.all([artwork(d.group).decode(),document.fonts.load('51px Letter'),document.fonts.load('58px TamSerif','இனிய புத்தாண்டு வாழ்த்துகள்'),document.fonts.ready,document.fonts.load('italic 76px Ser'),document.fonts.load('66px Ser'),document.fonts.load('44px Tamil','இனிய புத்தாண்டு வாழ்த்துகள்')]);if(active!==d)return;card(d);$('zoom').disabled=false;$('pending').hidden=true;$('download').href=$('card').toDataURL('image/png');$('card').hidden=false;$('download').hidden=false}catch{if(active!==d)return;$('pending').textContent='Preview unavailable';$('guide').textContent='Image unavailable. You can still share the greeting link.'}}
on('copy',async()=>{try{await navigator.clipboard.writeText(url);$('copy').querySelector('span').textContent='Copied ✓'}catch{$('manual').hidden=false;$('manual').value=url;$('manual').select()}})
