'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const books=[
 ['一顆橘子的旅行','散文','果園・記憶','從山上的果園，到城市裡的一張餐桌。跟著一顆橘子，讀一段關於氣味和家鄉的旅程。','車子每轉一次彎，木箱裡便傳來一陣細細的滾動聲。阿公說，橘子記得回家的路。我一直不信，直到那年冬天在異鄉剝開一顆，指甲縫裡竟然藏著整座山。'],
 ['夜行劇場','小說','城市・奇想','午夜的門票沒有座號。當最後一班電車離站，巷子盡頭的劇場才亮起第一盞燈。','開演前，黑貓沿著階梯走下來，把尾巴捲在唯一的空椅上。我只好站在門口。布幕升起時，台上有一個和我長得一模一樣的人，正躡手躡腳地進場。'],
 ['潮池觀察記','自然','海岸・生態','退潮後，岩石之間留下許多口小小的海。蹲下來看，潮池裡的一天正要開始。','我把影子收進膝蓋後面，等了七分鐘。一雙透明的小鉗子從石縫探出來，夾起一縷海藻。那一刻，手上的放大鏡變成了一扇窗。'],
 ['房間的比例','設計','建築・空間','從椅背的高度到窗框的寬度，重新丈量那些每天經過、卻少有機會細看的地方。','兩扇一樣大的窗，一扇離地三十公分，一扇離地一百二十公分。坐下來，前者給我一整片草地，後者只給我一條安靜的天際線。'],
 ['失物保管所','小說','物件・懸疑','一串沒有門的鑰匙、一封寄給明天的信。新來的管理員發現，物件會自己挑選主人。','星期一的交接簿上多了一行字，請在日落以前把三號抽屜交還給失主。我拉開抽屜，裡頭只放了一張我小時候的照片。'],
 ['窗邊的星期三','散文','日常・植物','把每週三的下午留給窗邊。十二篇短文，寫盆栽、日照和獨自吃飯的小小儀式。','我用鉛筆在桌面上描下花盆的影子。水煮開了，影子已經移到線外。我又畫了一筆，原來一杯茶的時間是這麼寬。'],
 ['森林的年輪','自然','樹木・季節','撫過一片樹皮，沿著木紋讀出雨水、乾旱和一棵樹曾經歷的季節。','倒木橫在小徑中間，我們蹲下來，用指頭順著一圈圈深淺的木紋移動。某一段，線條挨得特別緊，彷彿樹也有過屏住呼吸的時候。'],
 ['字的重心','設計','字體・排版','從一個「字」開始，拆開筆畫和留白，觀察版面裡看不見的重量。','把一個黑點放在白紙正中間，再把它往上挪一點。眼睛會跟著走。排字時，我常先瞇起眼睛，尋找這些聚在一起的黑點。']
];
const shelf=$('#shelf'),drawer=$('#drawer'),panel=$('#panel'),selected=[],picks=[0,1,2],genres=['全部書目','小說','散文','自然','設計'];
const icon='<svg aria-hidden="true"><use href="#tag"/></svg>',num=n=>String(n).padStart(2,'0'),pic=i=>'assets/'+num(i+1)+'.svg';
let genre=0,slide=0;
function bindSave(b,i,wide){
 b.dataset.id=i;b.classList.add('save');
 b.onclick=()=>{toggle(i);if(drawer.open)$('#inside').textContent=selected.includes(i)?'已加入書單。':'已從書單移除。'};
 b.dataset.wide=wide?'1':'0';
}
function update(){
 $$('.count').forEach(n=>n.textContent=selected.length);
 $$('.save').forEach(b=>{
  const i=Number(b.dataset.id),saved=selected.includes(i);
  b.setAttribute('aria-pressed',String(saved));
  b.setAttribute('aria-label',(saved?'從書單移除':'加入書單')+books[i][0]);
  b.innerHTML=icon+(b.dataset.wide==='1'?(saved?'已在書單':'加入書單'):'');
 });
}
function toggle(i){
 const idx=selected.indexOf(i);
 if(idx===-1)selected.push(i);else selected.splice(idx,1);
 $('#msg').textContent=books[i][0]+(idx===-1?'已加入。':'已移除。')+'書單共 '+selected.length+' 本。';update();
}
function feature(n){
 slide=(n+picks.length)%picks.length;
 const i=picks[slide],b=books[i];
 $('.feature').dataset.pick=i;$('#heroBook').src=pic(i);
 $('#featureTitle').textContent=b[0];$('#intro').textContent=b[3];
 $('#number').textContent=num(slide+1)+' / 03';
 $('#sample').onclick=()=>read(i);bindSave($('#save'),i,true);update();
}
$('#next').onclick=()=>feature(slide+1);$('#prev').onclick=()=>feature(slide-1);
function render(){
 const term=$('#q').value.trim().toLowerCase();
 $$('#genres button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===genre)));
 $('#heading').textContent=genres[genre];
 const root=$('#books');root.replaceChildren();
 books.forEach(([name,cat,tags],i)=>{
  if((genre&&cat!==genres[genre])||!(name+cat+tags).toLowerCase().includes(term))return;
  const article=document.createElement('article');
  article.innerHTML='<button class="read" aria-label="試讀'+name+'"><span class="cover"><img src="'+pic(i)+'" alt=""></span><strong>'+name+'</strong></button><p>'+cat+'　/　'+tags+'</p><button></button>';
  article.querySelector('.read').onclick=()=>read(i);bindSave(article.lastChild,i,false);root.append(article);
 });
 $('#found').textContent=root.childElementCount+' 本';$('#empty').hidden=!!root.childElementCount;update();
}
genres.forEach((name,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span>'+name+'</span><small>'+num(books.filter(x=>!i||x[1]===name).length)+'</small>';
 b.onclick=()=>{genre=i;render();(matchMedia('(max-width:900px)').matches?$('nav'):shelf).scrollIntoView({block:'start'})};
 $('#genres').append(b);
});
$('#q').oninput=render;$('#all').onclick=()=>{genre=0;$('#q').value='';render();$('#q').focus()};
function openPanel(){
 if(!drawer.open)drawer.showModal();
 $('#close').focus({preventScroll:true});drawer.scrollTop=0;
}
function read(i){
 const [title,cat,tags,desc,excerpt]=books[i];
 panel.innerHTML='<div class="sample"><img src="'+pic(i)+'" alt=""><p>'+cat+'　/　'+tags+'</p><h2 id="dialogTitle">'+title+'</h2><p>'+desc+'</p><h3>試讀一段</h3><blockquote>'+excerpt+'</blockquote><p class="fiction">虛構書目 · AI 協助原創試讀</p><button id="readSave"></button><p id="inside" role="status"></p><button class="primary" id="goList">查看書單 →</button></div>';
 bindSave($('#readSave'),i,true);$('#goList').onclick=()=>list();update();openPanel();
}
function list(){
 panel.innerHTML='<h2 id="dialogTitle">我的書單 <small>'+selected.length+' 本</small></h2>';
 if(!selected.length){
  panel.insertAdjacentHTML('beforeend','<div class="blank"><img src="assets/cat.svg" alt="" width="122"><h3>還沒放進任何書</h3><p>按書封旁的書籤，收下想讀的書。</p><button id="return" class="primary">回到書架</button></div>');
  $('#return').onclick=()=>{drawer.close();shelf.focus()};
 }else{
  const ol=document.createElement('ol');panel.append(ol);
  selected.forEach((i,n)=>{
   const row=document.createElement('li'),title=books[i][0];
   row.innerHTML='<span>'+num(n+1)+'</span><img width="55" src="'+pic(i)+'" alt=""><div><strong>'+title+'</strong><small>'+books[i][1]+'</small></div><button class="remove" aria-label="移除'+title+'">移除</button>';
   row.lastChild.onclick=()=>{toggle(i);list();($$('.remove')[Math.min(n,selected.length-1)]||$('#return')).focus()};
   ol.append(row);
  });
  panel.insertAdjacentHTML('beforeend','<button id="clear">清空書單</button><button class="primary" id="more">繼續選書</button>');
  $('#more').onclick=()=>drawer.close();
  $('#clear').onclick=()=>{
   panel.insertAdjacentHTML('beforeend','<div id="confirm"><p>要移除書單中的所有書嗎？</p><button id="no">保留書單</button><button id="yes">確定清空</button></div>');
   $('#clear').hidden=$('#more').hidden=true;$('#no').focus();
   $('#no').onclick=()=>{list();$('#clear').focus()};
   $('#yes').onclick=()=>{selected.length=0;update();list();$('#return').focus()};
  };
 }
 openPanel();
}
$$('.openList').forEach(b=>b.onclick=()=>list());
$('#close').onclick=()=>drawer.close();
drawer.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;
 const btns=$$('dialog button:not([hidden])'),a=btns[0],b=btns.at(-1);
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}
 if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}
});
feature(0);render();
