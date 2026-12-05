/* Shared, browser-local wallet. No accounts or real money. */
(()=>{
 'use strict';
 const key='pixel-party-wallet-v1',root=new URL('./',document.currentScript.src);
 const items=[
  {id:'classic',kind:'theme',name:'Original',price:0,desc:'The original Pixel Party colors.',colors:['#faf8f2','#6554df','#e9efda']},
  {id:'mint',kind:'theme',name:'Mint condition',price:40,desc:'Fresh greens and a crisp, leafy arcade.',colors:['#edf7ee','#287356','#c9e7ce']},
  {id:'midnight',kind:'theme',name:'After hours',price:60,desc:'A dark arcade with soft violet highlights.',colors:['#151826','#bcabfa','#292b43']},
  {id:'sunset',kind:'theme',name:'Golden hour',price:80,desc:'Warm peach, coral, and sunset gold.',colors:['#fff0e6','#ad4d36','#f4cf9e']},
  {id:'echo',kind:'game',name:'Color Echo',price:100,desc:'Watch the colors. Repeat the sequence. How far can you remember?'},
  {id:'starcatch',kind:'game',name:'Star Catch',price:150,desc:'Catch falling stars, dodge comets, and build a streak.'}
 ];
 let data,session={game:'',paid:0,earned:0,bonuses:new Set()},saved=true,toastTimer;
 const blank=()=>({coins:0,lifetime:0,owned:['classic'],theme:'classic'});
 function read(){try{const value=JSON.parse(localStorage.getItem(key));if(!value)return blank();const owned=items.filter(i=>i.id==='classic'||value.owned?.includes(i.id)).map(i=>i.id);return {coins:Math.max(0,Math.floor(Number(value.coins)||0)),lifetime:Math.max(0,Math.floor(Number(value.lifetime)||0)),owned,theme:owned.includes(value.theme)&&items.some(i=>i.id===value.theme&&i.kind==='theme')?value.theme:'classic'}}catch{saved=false;return data||blank()}}
 data=read();
 function save(next){try{localStorage.setItem(key,JSON.stringify(next));saved=true}catch{saved=false}data=next;refresh();window.dispatchEvent(new Event('pp-wallet'));}
 function sync(){if(saved)data=read()}
 function owns(id){sync();return data.owned.includes(id)}
 let notificationCoins=0;
 function notify(amount){let el=document.querySelector('#pp-toast');if(!el){el=document.createElement('div');el.id='pp-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.setAttribute('aria-atomic','true');document.body.append(el)}if(el.hidden)notificationCoins=0;notificationCoins+=amount;el.innerHTML='<span class="pp-reward-coin" aria-hidden="true">◉</span><div><strong>+'+notificationCoins+' '+(notificationCoins===1?'coin':'coins')+' earned!</strong><span>'+session.earned+' earned this game · '+data.coins+' in your wallet</span></div>';el.hidden=false;const wallet=document.querySelector('.pp-wallet');if(wallet){wallet.classList.remove('pp-wallet-earned');void wallet.offsetWidth;wallet.classList.add('pp-wallet-earned')}clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true;notificationCoins=0;wallet?.classList.remove('pp-wallet-earned')},4000)}
 function refresh(){document.documentElement.dataset.theme=data.theme;document.querySelectorAll('[data-coins]').forEach(el=>el.textContent=data.coins);document.querySelectorAll('[data-run-coins]').forEach(el=>el.textContent=session.earned);const note=document.querySelector('#pp-save-note');if(note)note.textContent=saved?'Saved in this browser':'Saving unavailable · this tab only'}
 function credit(amount){amount=Math.floor(amount);if(!Number.isFinite(amount)||amount<=0)return 0;sync();save({...data,coins:data.coins+amount,lifetime:data.lifetime+amount});session.earned+=amount;refresh();notify(amount);return amount}
 function begin(game){clearTimeout(toastTimer);notificationCoins=0;const notice=document.querySelector('#pp-toast');if(notice)notice.hidden=true;document.querySelector('.pp-wallet')?.classList.remove('pp-wallet-earned');session={game,paid:0,earned:0,bonuses:new Set()};refresh()}
 const divisors={tetris:50,snake:10,'2048':100,breakout:20,memory:40,minesweeper:5,pong:1/3,starforge:10,echo:1,starcatch:20};
 function progress(game,points){if(session.game!==game)begin(game);if(!Number.isFinite(points)||points<0)return;const target=Math.floor(points/(divisors[game]||10));const delta=Math.max(0,target-session.paid);session.paid=Math.max(target,session.paid);credit(delta)}
 function bonus(id,amount){if(session.bonuses.has(id))return;session.bonuses.add(id);credit(amount)}
 function reaction(ms,round){if(session.game!=='reaction')begin('reaction');if(ms<80||ms>5000||round<1||round>5)return;bonus('round-'+round,ms<=200?8:ms<=300?5:ms<=500?3:1)}
 function buy(id){sync();const item=items.find(i=>i.id===id);if(!item)return{ok:false,message:'Item not found.'};if(data.owned.includes(id))return{ok:true,message:'Already owned.'};if(data.coins<item.price)return{ok:false,message:'You need '+(item.price-data.coins)+' more coins.'};save({...data,coins:data.coins-item.price,owned:[...data.owned,id]});return{ok:true,message:item.name+' unlocked!'}}
 function equip(id){sync();if(!data.owned.includes(id)||!items.some(i=>i.id===id&&i.kind==='theme'))return false;save({...data,theme:id});return true}
 window.PP={items,begin,progress,bonus,reaction,buy,equip,owns,state:()=>{sync();return {...data,owned:[...data.owned]}}};
 document.documentElement.dataset.theme=data.theme;
 document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.createElement('div');bar.className='pp-wallet';bar.innerHTML='<a class="pp-shop-link" href="'+new URL('shop.html',root)+'"><span aria-hidden="true">◉</span> <b data-coins>0</b> coins <span class="pp-shop-word">· Shop</span></a><span class="pp-run">This game: +<b data-run-coins>0</b></span><small id="pp-save-note"></small>';document.body.append(bar);refresh();
  if(document.querySelector('#mine')){begin('starforge');let clicks=0;document.querySelector('#mine').addEventListener('click',()=>progress('starforge',++clicks))}
 });
 window.addEventListener('storage',e=>{if(e.key===key){sync();refresh();window.dispatchEvent(new Event('pp-wallet'))}});
})();
