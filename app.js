(function(){
'use strict';
var SB_URL='https://tvbbtwlmbwxpzhebpopf.supabase.co',SB_KEY='sb_publishable_q9Xzr3e8ZLVAR0tm_1ljhw_gSeXXNuq';
var WA='201012047453';
var sb=null;try{sb=window.supabase.createClient(SB_URL,SB_KEY)}catch(e){}
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var CATS={hot:['☕','الساخنة'],cold:['🧊','الباردة'],tea:['🍵','الشاي'],food:['🍟','الأكلات']};
var FALLBACK=[[1,'hot','قهوة تركي',25],[2,'hot','قهوة سوداء',30],[3,'hot','قهوة بالحليب',30],[4,'hot','كابتشينو',25],[5,'hot','لاتيه',30],[6,'hot','موكا ساخنة',30],[7,'hot','شوكولاتة ساخنة',30],[8,'hot','شاي (عادي - نكهات)',30],[9,'cold','آيس كوفي',45],[10,'cold','آيس لاتيه',40],[11,'cold','آيس موكا',40],[12,'cold','آيس كرامل',35],[13,'tea','شاي أحمر',20],[14,'tea','شاي أخضر',20],[15,'tea','شاي بنكهة النعناع',20],[16,'tea','شاي بنكهة الياسمين',20],[17,'food','بطاطس',40]];
var S={products:[],offers:[],cart:[],coupon:null,cat:'all',user:null,isAdmin:false,live:false,last:null};
try{S.cart=JSON.parse(localStorage.getItem('es_cart')||'[]').filter(function(i){return i&&i.id&&i.qty>0})}catch(e){}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function nf(n){n=Number(n)||0;return Math.round(n*100)%100?n.toFixed(2):String(Math.round(n))}
function money(n){n=Number(n)||0;return (Math.round(n*100)%100?n.toFixed(2):String(Math.round(n)))+' ج'}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2600)}
function saveCart(){try{localStorage.setItem('es_cart',JSON.stringify(S.cart))}catch(e){}}
function msg(e){var m=(e&&e.message)||String(e||'');
 if(/bad coupon/.test(m))return 'كود الخصم غير صحيح أو منتهي';
 if(/item unavailable/.test(m))return 'في صنف في السلة مش متاح دلوقتي. حدّث السلة وجرب تاني.';
 if(/past date/.test(m))return 'اختار تاريخ النهارده أو بعده';
 if(/bad area|bad fee/.test(m))return 'رسوم التوصيل دي مش متاحة';
 if(/not enough points/.test(m))return 'نقاطك مش كفاية للمشروب المجاني';if(/no drink/.test(m))return 'المشروب المجاني بيتحسب على مشروب في السلة';if(/login required/.test(m))return 'سجّل دخولك الأول عشان تستخدم نقاطك';
 if(/need address/.test(m))return 'اكتب العنوان بالتفصيل';
 if(/bad kind/.test(m))return 'نوع الطلب غلط';
 if(/Invalid login/i.test(m))return 'الإيميل أو الباسورد غلط';
 if(/already registered|already been registered/i.test(m))return 'الإيميل ده مسجل قبل كده. جرب تسجيل الدخول.';
 if(/Password should be/i.test(m))return 'الباسورد لازم يكون ٦ حروف على الأقل';
 if(/rate limit/i.test(m))return 'محاولات كتير. استنى شوية وجرب تاني.';
 if(/Email not confirmed/i.test(m))return 'الإيميل لسه متأكدش.';
 if(/fetch|network/i.test(m))return 'مشكلة في الاتصال. تأكد من النت وجرب تاني.';
 return 'حصلت مشكلة. جرب تاني.'}
var CATORDER=['hot','cold','tea','food'];

/* theme */
$('#themeBtn').addEventListener('click',function(){var d=document.documentElement,n=d.getAttribute('data-theme')==='light'?'dark':'light';d.setAttribute('data-theme',n);try{localStorage.setItem('es_theme',n)}catch(e){}$('meta[name=theme-color]').setAttribute('content',n==='light'?'#faf4e8':'#0d0b09')});

/* overlays */
var openEl=null,lastFocus=null;
function openOv(el){closeOv(true);lastFocus=document.activeElement;openEl=el;if(el.classList.contains('drawer')){el.classList.add('open');el.setAttribute('aria-hidden','false')}else el.hidden=false;$('#scrim').hidden=el.classList.contains('modal');if(el.classList.contains('drawer'))$('#scrim').hidden=false;document.body.classList.add('lock');var f=$('input,button.x',el);setTimeout(function(){try{(el.querySelector('input:not([type=radio]),select,textarea')||el.querySelector('.x')).focus()}catch(e){}},50)}
function closeOv(keep){if(!openEl)return;var el=openEl;openEl=null;if(el.classList.contains('drawer')){el.classList.remove('open');el.setAttribute('aria-hidden','true')}else el.hidden=true;$('#scrim').hidden=true;document.body.classList.remove('lock');if(!keep&&lastFocus)try{lastFocus.focus()}catch(e){}}
document.addEventListener('click',function(e){if(e.target.closest('[data-close]')||e.target.id==='scrim'||(e.target.classList.contains('modal')))closeOv()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeOv()});

/* data */
function loadData(){
 var p=Promise.resolve();
 if(sb){p=Promise.all([
  sb.from('products').select('id,cat,name,price,discountable,sort,image_url,available,kcal,allergens').eq('active',true).order('cat').order('sort').order('id'),
  sb.from('offers').select('id,title,body,percent,apply_to,ends_on').eq('active',true).is('code',null),
  sb.from('cafe_tables').select('*').order('id'),
  sb.from('reviews').select('name,rating,comment,created_at').eq('visible',true).order('created_at',{ascending:false}).limit(30),
  sb.from('settings').select('key,value'),
  sb.from('delivery_areas').select('id,name,fee').eq('active',true).order('fee').order('id'),
  sb.from('option_groups').select('*').eq('active',true).order('sort').order('id'),
  sb.from('option_choices').select('*').eq('active',true).order('sort').order('id'),
  sb.rpc('best_sellers')
 ]).then(function(r){
  if(!r[0].error&&r[0].data&&r[0].data.length){S.products=r[0].data.sort(function(x,y){return CATORDER.indexOf(x.cat)-CATORDER.indexOf(y.cat)||x.sort-y.sort||x.id-y.id});S.live=true}
  if(!r[1].error)S.offers=liveOffers(r[1].data);
  renderTables(r[2].error?[]:r[2].data);renderReviews(r[3].error?[]:r[3].data);
  if(!r[4].error){var op=(r[4].data||[]).filter(function(x){return x.key==='open'})[0];S.open=!op||op.value!=='false';var sp=(r[4].data||[]).filter(function(x){return x.key==='daily_special'})[0];S.special=sp?+sp.value||null:null;var md=(r[4].data||[]).filter(function(x){return x.key==='min_delivery'})[0];S.minDlv=md?+md.value||0:0}
  if(!r[5].error)S.areas=r[5].data||[];
  if(!r[6].error&&!r[7].error){var ch=r[7].data||[];S.opts=(r[6].data||[]).map(function(g){g.choices=ch.filter(function(c){return c.group_id===g.id});return g}).filter(function(g){return g.choices.length})}
  if(!r[8].error)S.best=(r[8].data||[]).map(function(x){return x.id})
 }).catch(function(){})}
 return p.then(function(){
  if(!S.products.length){S.products=FALLBACK.map(function(f){return {id:f[0],cat:f[1],name:f[2],price:f[3],discountable:f[1]!=='food',available:true}})}
  S.cart=S.cart.filter(function(i){return S.products.some(function(p){return p.id===i.id})});
  renderChips();renderMenu();renderOffers();renderCart();renderOpen();fillFees()})}

function renderOpen(){var b=$('#closedBar');if(b)b.hidden=S.open!==false}
function refreshSettings(){if(!sb)return;sb.from('settings').select('key,value').then(function(r){if(r.error)return;var op=(r.data||[]).filter(function(x){return x.key==='open'})[0];var v=!op||op.value!=='false';if(v!==S.open){S.open=v;renderOpen()}
 var sp=(r.data||[]).filter(function(x){return x.key==='daily_special'})[0],ns=sp?+sp.value||null:null;if(ns!==S.special){S.special=ns;renderMenu()}var md2=(r.data||[]).filter(function(x){return x.key==='min_delivery'})[0],nm=md2?+md2.value||0:0;if(nm!==S.minDlv){S.minDlv=nm;renderSum()}})}
function fillFees(){var c=$('#coArea');if(c)c.innerHTML='<option value="">اختار منطقتك</option>'+(S.areas||[]).map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+' — توصيل '+nf(x.fee)+' ج</option>'}).join('');var d=$('#dlvOpt');if(d)d.hidden=!(S.areas||[]).length}
function selArea(){var f=$('#coForm');if(!f||!f.kind||f.kind.value!=='delivery'||!f.area)return null;var v=f.area.value;return (S.areas||[]).filter(function(y){return String(y.id)===v})[0]||null}
function selFee(){var f=$('#coForm');return (f&&f.kind&&f.kind.value==='delivery')?35:0}
function liveOffers(d){var t=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});return (d||[]).filter(function(o){return !o.ends_on||o.ends_on>=t})}
function refreshOffers(){if(!sb)return;sb.from('offers').select('id,title,body,percent,apply_to,ends_on').eq('active',true).is('code',null).then(function(r){if(r.error)return;var n=liveOffers(r.data);if(JSON.stringify(n)!==JSON.stringify(S.offers)){S.offers=n;renderOffers();renderMenu();renderCart()}})}
setInterval(function(){refreshOffers();refreshSettings()},120000);document.addEventListener('visibilitychange',function(){if(!document.hidden){refreshOffers();refreshSettings()}});
/* menu */
function renderChips(){var c=$('#chips');var counts={all:S.products.length};S.products.forEach(function(p){counts[p.cat]=(counts[p.cat]||0)+1});
 var h='<button class="chip'+(S.cat==='all'?' on':'')+'" data-c="all" role="tab">الكل<small>'+counts.all+'</small></button>';
 if(S.user)h+='<button class="chip'+(S.cat==='fav'?' on':'')+'" data-c="fav" role="tab">♡ المفضلة<small>'+(S.favs?S.favs.length:0)+'</small></button>';
 CATORDER.forEach(function(k){if(counts[k])h+='<button class="chip'+(S.cat===k?' on':'')+'" data-c="'+k+'" role="tab">'+CATS[k][0]+' '+CATS[k][1]+'<small>'+counts[k]+'</small></button>'});c.innerHTML=h}
$('#chips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;S.cat=b.dataset.c;renderChips();renderMenu()});
['q','sort','cheap'].forEach(function(id){$('#'+id).addEventListener('input',renderMenu);$('#'+id).addEventListener('change',renderMenu)});
function offerPct(p){var best=0;S.offers.forEach(function(o){if(o.apply_to==='all'||(p.cat!=='food'&&p.discountable))best=Math.max(best,o.percent)});return best}
function qtyOf(id){var i=S.cart.filter(function(x){return x.id===id})[0];return i?i.qty:0}
function norm(s){return String(s).replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()}
function renderMenu(){
 var q=norm($('#q').value.trim()),sort=$('#sort').value,cheap=$('#cheap').checked;
 var list=S.products.filter(function(p){return (S.cat==='all'||p.cat===S.cat||(S.cat==='fav'&&S.favs&&S.favs.indexOf(p.id)>-1))&&(!q||norm(p.name).indexOf(q)>-1)&&(!cheap||Number(p.price)<=30)});
 if(sort==='asc')list.sort(function(a,b){return a.price-b.price});else if(sort==='desc')list.sort(function(a,b){return b.price-a.price});else if(sort==='az')list.sort(function(a,b){return a.name.localeCompare(b.name,'ar')});
 var g=$('#grid');if(!list.length){g.innerHTML='<p class="empty">مفيش نتيجة. جرب كلمة تانية أو شيل الفلتر.</p>';return}
 var h='',lastCat='';
 list.forEach(function(p,i){
  if(S.cat==='all'&&sort==='menu'&&!q&&p.cat!==lastCat){lastCat=p.cat;h+='<h3 class="catt">'+CATS[p.cat][0]+' '+({hot:'المشروبات الساخنة',cold:'المشروبات الباردة',tea:'الشاي',food:'الأكلات'})[p.cat]+'</h3>'}
  var pct=offerPct(p),n=hasOpts(p)?0:qtyOf(p.id),oos=p.available===false;
  h+='<div class="pc'+(oos?' oos':'')+'" style="animation-delay:'+Math.min(i,10)*30+'ms"><div class="ico" aria-hidden="true">'+CATS[p.cat][0]+''+(p.image_url?'<img class="pi" src="'+esc(p.image_url)+'" alt="" loading="lazy" decoding="async" onerror="this.remove()">':'')+'</div><div class="tx"><h4>'+(S.user?'<button class="fav'+(S.favs&&S.favs.indexOf(p.id)>-1?' on':'')+'" data-fav="'+p.id+'" aria-label="مفضلة" type="button">♡</button>':'')+esc(p.name)+(pct?'<span class="tg">-'+pct+'%</span>':'')+(hasOpts(p)?'<span class="tg">إضافات</span>':'')+((S.best||[]).indexOf(p.id)>-1?'<span class="tg hot">🔥 الأكثر مبيعاً</span>':'')+(S.special===p.id?'<span class="tg sp">⭐ عرض النهارده</span>':'')+'</h4><div class="pr">'+(pct?'<s class="old">'+nf(p.price)+'</s> <span class="nw">'+nf(p.price*(100-pct)/100)+'</span>':nf(p.price))+' <small>ج</small></div>'+(p.kcal>0?'<small class="kc">'+p.kcal+' كالوري</small>':'')+(p.allergens?'<small class="alrg">⚠ '+esc(p.allergens)+'</small>':'')+'</div>'+
  (oos?'<span class="oosb">نفد النهارده</span>':n?'<div class="qty" data-id="'+p.id+'"><button data-a="dec" aria-label="نقص">−</button><span>'+n+'</span><button data-a="inc" aria-label="زوّد">+</button></div>':'<button class="add" data-add="'+p.id+'" aria-label="ضيف '+esc(p.name)+' للسلة">+</button>')+'</div>'});
 g.innerHTML=h}
$('#grid').addEventListener('click',function(e){var fv=e.target.closest('[data-fav]');if(fv){togFav(+fv.dataset.fav);return}var a=e.target.closest('[data-add]');if(a){addItem(+a.dataset.add);return}var q=e.target.closest('.qty');if(q){var b=e.target.closest('button');if(b)changeQty(q.dataset.id,b.dataset.a==='inc'?1:-1)}});
function addItem(id){var p=prod(id);if(p&&hasOpts(p)){openOpt(p);return}var i=S.cart.filter(function(x){return x.id===id&&!(x.optids&&x.optids.length)})[0];if(i)i.qty=Math.min(50,i.qty+1);else S.cart.push({id:id,qty:1,optids:[],opts:[]});afterCart();var cb=$('#cartBtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
function changeQty(k,d){k=String(k);var i=S.cart.filter(function(x){return cartKey(x)===k})[0];if(!i)return;i.qty=Math.min(50,i.qty+d);if(i.qty<=0)S.cart=S.cart.filter(function(x){return cartKey(x)!==k});afterCart()}
function afterCart(){saveCart();renderMenu();renderCart()}
function updateCb(){var bar=$('#cbBar');if(!bar)return;var n=S.cart.reduce(function(a,i){return a+i.qty},0);bar.hidden=!n;document.body.classList.toggle('has-cb',!!n);
 if(!n){document.body.style.paddingBottom='';return}
 $('#cbN').textContent=n;$('#cbT').textContent=money(totals().total);
 $('#cbLines').innerHTML=S.cart.map(function(i){var p=prod(i.id);if(!p)return '';var pc=offerPct(p),u=unitPrice(i),ot=optsTxt(i);return '<div class="cbl" data-key="'+cartKey(i)+'"><span class="cbn">'+i.qty+' × '+esc(p.name)+(ot?'<small class="op">'+ot+'</small>':'')+'</span><span class="cbp">'+(pc?'<s class="old">'+nf(u*i.qty)+'</s> '+nf(u*i.qty*(100-pc)/100)+' ج':money(u*i.qty))+'</span><span class="cbq"><button type="button" data-a="dec" aria-label="نقص">−</button><button type="button" data-a="inc" aria-label="زوّد">+</button><button type="button" data-a="del" aria-label="احذف">✕</button></span></div>'}).join('');
 requestAnimationFrame(function(){document.body.style.paddingBottom=(bar.offsetHeight+8)+'px'})}
function prod(id){return S.products.filter(function(p){return p.id===id})[0]}
function optsFor(p){return (S.opts||[]).filter(function(g){return g.product_id?g.product_id===p.id:(g.cat==='*'||g.cat===p.cat)})}
function hasOpts(p){return optsFor(p).length>0}
function keyOf(id,ids){return (ids&&ids.length)?id+':'+ids.slice().sort(function(a,b){return a-b}).join('-'):String(id)}
function cartKey(i){return i.key||String(i.id)}
function unitPrice(i){var p=prod(i.id);if(!p)return 0;return p.price+(i.opts||[]).reduce(function(a,o){return a+Number(o.d)},0)}
function optsTxt(i,br){var t=(i.opts&&i.opts.length)?i.opts.map(function(o){return esc(o.c)+(Number(o.d)?' +'+nf(o.d):'')}).join('، '):'';return t?(br?'<br><small>':'')+t+(br?'</small>':''):''}

/* option picker modal */
var OP=null;
function openOpt(p){OP={p:p,sel:{}};
 var gs=optsFor(p);
 gs.forEach(function(g){if(!g.multi)OP.sel[g.id]=g.choices[0].id});
 $('#opT').textContent=p.name;
 $('#opBody').innerHTML=gs.map(function(g){return '<div class="og"><b>'+esc(g.name_ar)+(g.multi?' <small>(ممكن تختار أكتر من واحدة)</small>':'')+'</b><div class="ogc" data-g="'+g.id+'" data-m="'+(g.multi?1:0)+'">'+g.choices.map(function(c){return '<button type="button" data-c="'+c.id+'" class="'+(!g.multi&&OP.sel[g.id]===c.id?'on':'')+'">'+esc(c.name_ar)+(Number(c.delta)?' +'+nf(c.delta)+' ج':'')+'</button>'}).join('')+'</div></div>'}).join('')+'<div class="opf"><b id="opPrice"></b><button class="btn gold" id="opAdd" type="button" style="cursor:pointer;font-family:inherit">ضيف للسلة</button></div>';
 updOptPrice();openOv($('#mOpt'))}
function updOptPrice(){var d=0;(S.opts||[]).forEach(function(g){g.choices.forEach(function(c){if(OP.sel[g.id]===c.id||(Array.isArray(OP.sel[g.id])&&OP.sel[g.id].indexOf(c.id)>-1))d+=Number(c.delta)})});$('#opPrice').textContent=money(OP.p.price+d)}
$('#opBody').addEventListener('click',function(e){var b=e.target.closest('button[data-c]');
 if(b){var g=b.parentElement,gid=+g.dataset.g,cid=+b.dataset.c;
  if(g.dataset.m==='1'){b.classList.toggle('on');var arr=Array.isArray(OP.sel[gid])?OP.sel[gid]:[];var ix=arr.indexOf(cid);if(ix>-1)arr.splice(ix,1);else arr.push(cid);OP.sel[gid]=arr}
  else{[...g.children].forEach(function(x){x.classList.toggle('on',x===b)});OP.sel[gid]=cid}
  updOptPrice();return}
 if(e.target.id==='opAdd'){var ids=[],labels=[];
  (S.opts||[]).forEach(function(g){g.choices.forEach(function(c){var on=OP.sel[g.id]===c.id||(Array.isArray(OP.sel[g.id])&&OP.sel[g.id].indexOf(c.id)>-1);if(on){ids.push(c.id);labels.push({g:g.name_ar,c:c.name_ar,d:c.delta})}})});
  var k=keyOf(OP.p.id,ids),line=S.cart.filter(function(x){return cartKey(x)===k})[0];
  if(line)line.qty=Math.min(50,line.qty+1);else S.cart.push({id:OP.p.id,key:k,qty:1,opts:labels,optids:ids});
  afterCart();closeOv();var cb=$('#cartBtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}})

/* totals (estimate; server recalculates) */
function totals(){var sub=0,base=0;S.cart.forEach(function(i){var p=prod(i.id);if(!p)return;var u=unitPrice(i);sub+=u*i.qty;if(p.cat!=='food'&&p.discountable)base+=u*i.qty});
 var best=0,label='';S.offers.forEach(function(o){var d=o.apply_to==='all'?sub*o.percent/100:base*o.percent/100;if(d>best){best=d;label=o.title}});
 if(S.coupon){var c=S.coupon,d2=c.apply_to==='all'?sub*c.percent/100:base*c.percent/100;if(d2>best){best=d2;label=c.title}}
 best=Math.round(best*100)/100;return {sub:sub,disc:best,total:sub-best,label:label}}

/* cart */
function renderCart(){
 var n=S.cart.reduce(function(a,i){return a+i.qty},0),b=$('#cartCount');b.textContent=n;b.hidden=!n;updateCb();
 var body=$('#cartBody'),foot=$('#cartFoot');
 if(!S.cart.length){body.innerHTML='<p class="empty">السلة فاضية. ضيف حاجة من المنيو.</p>';foot.innerHTML='';return}
 body.innerHTML=S.cart.map(function(i){var p=prod(i.id),u=unitPrice(i),ot=optsTxt(i);return '<div class="ci" data-key="'+cartKey(i)+'"><div class="nm"><b>'+esc(p.name)+'</b>'+(ot?'<small class="op">'+ot+'</small>':'')+'<small>'+(offerPct(p)?'<s class="old">'+nf(u)+'</s> '+nf(u*(100-offerPct(p))/100)+' ج':money(u))+' للواحد</small></div><div class="qty"><button data-a="dec" aria-label="نقص">−</button><span>'+i.qty+'</span><button data-a="inc" aria-label="زوّد">+</button></div><div class="lp">'+(offerPct(p)?'<s class="old">'+nf(u*i.qty)+'</s> '+nf(u*i.qty*(100-offerPct(p))/100)+' ج':money(u*i.qty))+'</div><button class="rm" data-a="del" aria-label="احذف">✕</button></div>'}).join('');
 var t=totals();
 foot.innerHTML='<div class="trow"><span>المجموع</span><span>'+money(t.sub)+'</span></div>'+(t.disc?'<div class="trow d"><span>خصم ('+esc(t.label)+')</span><span>-'+money(t.disc)+'</span></div>':'')+'<div class="trow t"><span>الإجمالي</span><span>'+money(t.total)+'</span></div>'+(S.coupon?'<div class="okline"><span>✓ '+esc(S.coupon.title||S.coupon.code)+' · مطبّق</span><button id="coupRm" type="button">إزالة</button></div>':'')+'<button class="btn gold big" id="goCo" type="button" style="width:100%;margin-top:8px;cursor:pointer;font-family:inherit">كمّل الطلب</button><button class="btn line" id="clrCart" type="button" style="width:100%;margin-top:8px;cursor:pointer;font-family:inherit;background:none">فضّي السلة</button>'+(S.coupon?'':'<p class="coupLink"><button id="coupTg" type="button">عندك كود خصم؟</button></p><div class="coup" id="coupRow" hidden><input id="coupIn" placeholder="كود الخصم" dir="ltr" autocomplete="off"><button id="coupBtn" type="button">تطبيق</button></div>')+'<p class="err" id="coupMsg"></p>'}
$('#cartBody').addEventListener('click',function(e){var row=e.target.closest('.ci'),b=e.target.closest('button');if(!row||!b)return;var k=row.dataset.key;if(b.dataset.a==='del'){S.cart=S.cart.filter(function(x){return cartKey(x)!==k});afterCart()}else changeQty(k,b.dataset.a==='inc'?1:-1)});
$('#cartFoot').addEventListener('click',function(e){
 if(e.target.id==='coupTg'){var cr=$('#coupRow');cr.hidden=!cr.hidden;if(!cr.hidden)$('#coupIn').focus();return}
 if(e.target.id==='coupRm'){S.coupon=null;renderCart();return}
 if(e.target.id==='clrCart'){S.cart=[];S.coupon=null;afterCart()}
 if(e.target.id==='goCo')openCheckout();
 if(e.target.id==='coupBtn'){var code=$('#coupIn').value.trim(),m=$('#coupMsg');m.className='err';m.textContent='';if(!code){S.coupon=null;renderCart();return}
  if(!sb){m.textContent='الكوبونات محتاجة اتصال بالنت';return}
  sb.rpc('check_coupon',{p_code:code}).then(function(r){if(r.error||!r.data){S.coupon=null;renderCart();var mm=$('#coupMsg');mm.className='err';mm.textContent='كود الخصم غير صحيح أو منتهي'}else{S.coupon=Object.assign({code:code.toUpperCase()},r.data);renderCart();var m2=$('#coupMsg');m2.className='err ok';m2.textContent='تم تطبيق الكود: '+r.data.title}})}});
$('#cartBtn').addEventListener('click',function(){renderCart();openOv($('#cart'))});
var cbGo=$('#cbGo');if(cbGo)cbGo.addEventListener('click',function(){renderCart();openOv($('#cart'))});
var cbTg=$('#cbTg');if(cbTg)cbTg.addEventListener('click',function(){var b=$('#cbBar');b.classList.toggle('mini');cbTg.textContent=b.classList.contains('mini')?'▴':'▾';requestAnimationFrame(function(){document.body.style.paddingBottom=(b.offsetHeight+8)+'px'})});
var cbLines=$('#cbLines');if(cbLines)cbLines.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var row=e.target.closest('.cbl');if(!row)return;var k=row.dataset.key;if(b.dataset.a==='del'){S.cart=S.cart.filter(function(x){return cartKey(x)!==k});afterCart()}else changeQty(k,b.dataset.a==='inc'?1:-1)});

/* checkout */
function openCheckout(){closeOv(true);var f=$('#coForm');
 var pf=null;try{pf=JSON.parse(localStorage.getItem('es_prof')||'null')}catch(e){}
 if(S.user&&S.prof)pf=S.prof;if(pf){if(!f.name.value)f.name.value=pf.name||'';if(!f.phone.value)f.phone.value=pf.phone||''}
 renderSum();$('#coErr').textContent='';openOv($('#mCheckout'))}
function freeDrink(){var m=0;S.cart.forEach(function(x){var p=prod(x.id);if(p&&p.cat!=='food')m=Math.max(m,unitPrice(x))});return m}
function canRedeem(){return S.user&&S.prof&&(S.prof.points||0)>=200&&freeDrink()>0}
function renderSum(){var t=totals(),fee=selFee(),kk=$('#coForm').kind.value,ml=(kk==='delivery'&&S.minDlv>0&&t.total<S.minDlv)?S.minDlv-t.total:0,rr=$('#redeemRow'),ok=canRedeem();if(rr)rr.hidden=!ok;var rd=ok&&$('#redeem')&&$('#redeem').checked?Math.min(freeDrink(),Math.max(t.total,0)):0;$('#coSum').innerHTML=S.cart.map(function(i){var p=prod(i.id),ot=optsTxt(i);return '<div class="trow"><span>'+i.qty+' × '+esc(p.name)+(ot?'<br><small class="op">'+ot+'</small>':'')+'</span><span>'+money(unitPrice(i)*i.qty)+'</span></div>'}).join('')+(t.disc?'<div class="trow d"><span>خصم</span><span>-'+money(t.disc)+'</span></div>':'')+(rd?'<div class="trow d"><span>مشروب مجاني 🎁</span><span>-'+money(rd)+'</span></div>':'')+(ml?'<div class="trow d"><span>⚠ الحد الأدنى للدليفري '+money(S.minDlv)+' — فاضل '+money(ml)+'</span><span></span></div>':'')+(fee?'<div class="trow"><span>التوصيل'+(selArea()?' ('+esc(selArea().name)+')':'')+'</span><span>'+money(fee)+'</span></div>':'')+'<div class="trow t"><span>الإجمالي</span><span>'+money(t.total+fee-rd)+'</span></div>';var cb=$('#coBtn');if(cb)cb.disabled=ml>0}
function payHint(){var v=$('#coForm').pay.value;$('#payHint').textContent=v==='cash'?'الدفع كاش عند الاستلام.':v==='wallet'?'حوّل على رقم كاش 01012047453 وابعت صورة التحويل على واتساب.':'حوّل على إنستا باي 01004302440 وابعت صورة التحويل على واتساب.'}
$('#coForm').addEventListener('change',function(){var k=$('#coForm').kind.value;$('#tableRow').hidden=k!=='dinein';var dr=$('#dlvRow');if(dr)dr.hidden=k!=='delivery';payHint();renderSum()});payHint();
function validPhone(p){return /^[0-9+\s-]{8,20}$/.test(p.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}))}
function ar2en(s){return s.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
$('#coForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,err=$('#coErr');err.textContent='';
 var name=f.name.value.trim(),phone=ar2en(f.phone.value.trim());
 if(!name){err.textContent='اكتب اسمك';f.name.focus();return}
 if(!validPhone(phone)){err.textContent='اكتب رقم موبايل صحيح';f.phone.focus();return}
 if(!S.cart.length){err.textContent='السلة فاضية';return}
 if(!sb){err.textContent='الطلب أونلاين مش متاح دلوقتي. كلمنا على واتساب.';return}
 var kind=f.kind.value,areaId=null,addr=null;
 if(kind==='delivery'){addr=(f.address.value||'').trim();if(addr.length<5){err.textContent='اكتب العنوان بالتفصيل';f.address.focus();return}}
 if(kind==='delivery'&&S.minDlv>0&&totals().total<S.minDlv){err.textContent='الحد الأدنى لطلب الدليفري '+money(S.minDlv)+' ج';return}
 var btn=$('#coBtn');btn.disabled=true;btn.textContent='بنبعت الطلب...';
 sb.rpc('place_order',{p_name:name,p_phone:phone,p_kind:f.kind.value,p_table:f.table.value.trim()||null,p_notes:f.notes.value.trim()||null,p_pay:f.pay.value,p_items:S.cart.map(function(i){return {id:i.id,qty:i.qty,opts:i.optids||[]}}),p_coupon:S.coupon?S.coupon.code:null,p_area:null,p_address:addr,p_fee:null,p_redeem:!!(canRedeem()&&$('#redeem')&&$('#redeem').checked)}).then(function(r){
  btn.disabled=false;btn.textContent='تأكيد وإرسال الطلب';
  if(r.error){err.textContent=msg(r.error);return}
  try{localStorage.setItem('es_prof',JSON.stringify({name:name,phone:phone}));var h=JSON.parse(localStorage.getItem('es_hist')||'[]');h.unshift(r.data);localStorage.setItem('es_hist',JSON.stringify(h.slice(0,15)))}catch(x){}
  S.cart=[];S.coupon=null;saveCart();renderCart();renderMenu();if(S.prof&&r.data&&r.data.total!==undefined)S.prof.points=Math.max(0,(S.prof.points||0)-((r.data.coupon||'').indexOf('LOYALTY200')>-1?200:0)+Math.floor(Number(r.data.total)/10));showReceipt(r.data)}).catch(function(x){btn.disabled=false;btn.textContent='تأكيد وإرسال الطلب';err.textContent=msg(x)})});

/* receipt */
var KIND={dinein:'في الكافيه',pickup:'استلام',delivery:'دليفري'},PAY={cash:'كاش',wallet:'محفظة كاش',instapay:'إنستا باي',visa:'فيزا'};
function etaTxt(o){if(o.status==='done'||o.status==='cancelled'||o.status==='ready')return '';return o.kind==='delivery'?'الوقت التقريبي للتوصيل: ٣٠-٤٥ دقيقة':'الوقت التقريبي: حوالي ١٠-١٥ دقيقة'}
function fmtDate(d){try{return new Date(d).toLocaleString((window.i18nLoc?window.i18nLoc():'ar-EG'),{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Cairo'})}catch(e){return d}}
function receiptHTML(o){var h='<div class="rcpt"><h4>السطح · El Sath</h4><div class="c">Rooftop Café</div><hr><div class="code">'+esc(o.code)+'</div><div class="c">'+esc(fmtDate(o.created_at))+'</div><hr>'+
 '<div class="r"><span>الاسم</span><span>'+esc(o.name)+'</span></div><div class="r"><span>الموبايل</span><span dir="ltr">'+esc(o.phone)+'</span></div><div class="r"><span>النوع</span><span>'+KIND[o.kind]+(o.table_no?' - طاولة '+esc(o.table_no):'')+'</span></div>'+(o.address?'<div class="r"><span>العنوان</span><span>'+esc(o.address)+'</span></div>':'')+'<div class="r"><span>الدفع</span><span>'+PAY[o.pay]+'</span></div>'+(etaTxt(o)?'<div class="r"><span>⏱ '+etaTxt(o)+'</span><span></span></div>':'')+'<hr>'+
 (o.items||[]).map(function(i){return '<div class="r"><span>'+i.qty+' × '+esc(i.name)+optsTxt(i,true)+'</span><span>'+Number(i.price*i.qty)+'</span></div>'}).join('')+'<hr>'+
 '<div class="r"><span>المجموع</span><span>'+Number(o.subtotal)+'</span></div>'+(Number(o.discount)?'<div class="r"><span>الخصم</span><span>-'+Number(o.discount)+'</span></div>':'')+((o.coupon||'').indexOf('LOYALTY200')>-1?'<div class="r"><span>🎁 منها مشروب مجاني بالنقاط</span><span></span></div>':'')+(Number(o.fee)?'<div class="r"><span>التوصيل'+(o.area?' ('+esc(o.area)+')':'')+'</span><span>'+Number(o.fee)+'</span></div>':'')+'<div class="r tt"><span>الإجمالي</span><span>'+Number(o.total)+' ج</span></div>'+(o.notes?'<hr><div>ملاحظات: '+esc(o.notes)+'</div>':'')+(o.loyalty_coupon?'<hr><div class="c">🎁 مبروك! دي المرة '+o.loyalty_coupon.count+' اللي تطلب فيها من عندنا — كسبت كود خصم '+o.loyalty_coupon.percent+'% على طلبك الجاي: <b dir="ltr">'+esc(o.loyalty_coupon.code)+'</b> (صالح لحد '+esc(o.loyalty_coupon.ends)+'). اكتبه في "عندك كود خصم؟" وقت الطلب.</div>':'')+'<hr><div class="c">شكراً لزيارتكم ♡</div><div class="c">01012047453</div></div>';return h}
function showReceipt(o){S.last=o;$('#rcBody').innerHTML=receiptHTML(o);
 var lines=['أهلاً السطح، دي نسخة من طلبي','رقم الطلب: '+o.code].concat((o.items||[]).map(function(i){return i.qty+' × '+i.name+((i.opts&&i.opts.length)?' ('+i.opts.map(function(x){return x.c}).join('، ')+')':'')})).concat(['الإجمالي: '+o.total+' ج','الدفع: '+PAY[o.pay]]);
 $('#rcWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
 $('#rcT').textContent='تم استلام طلبك ✓';openOv($('#mReceipt'))}
function printReceipt(o){$('#printarea').innerHTML=receiptHTML(o);setTimeout(function(){window.print()},60)}
$('#rcPrint').addEventListener('click',function(){if(S.last)printReceipt(S.last)});

/* booking */
(function(){var f=$('#bookForm'),d=f.date,t=new Date(Date.now()+2*3600e3).toISOString().slice(0,10);d.min=t;d.value=t;
 function iso(add){return new Date(Date.now()+2*3600e3+add*86400e3).toISOString().slice(0,10)}
 $('#dayChips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[...this.children].forEach(function(x){x.classList.toggle('on',x===b)});
  if(b.dataset.day==='x'){d.hidden=false;d.focus();if(d.value<d.min)d.value=d.min}else{d.hidden=true;d.value=iso(+b.dataset.day)}});
 $('#timeChips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[...this.children].forEach(function(x){x.classList.toggle('on',x===b)});
  var t=f.time;if(b.dataset.t==='x'){t.hidden=false;t.focus()}else{t.hidden=true;t.value=b.dataset.t}});
 var pv=$('#partyV');f.querySelector('.step').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=Math.min(30,Math.max(1,(+f.party.value||2)+(+b.dataset.d)));f.party.value=v;pv.textContent=v});})();
$('#bookForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,err=$('#bookErr');err.className='err';err.textContent='';
 var name=f.name.value.trim(),phone=ar2en(f.phone.value.trim());
 if(!name){err.textContent='اكتب اسمك وباقي الحجز جاهز';return}if(!validPhone(phone)){err.textContent='اكتب رقم موبايل صحيح وباقي الحجز جاهز';return}
 if(!f.date.value)f.date.value=f.date.min;if(f.date.value<f.date.min)f.date.value=f.date.min;if(!f.time.value)f.time.value='20:00';
 if(!sb){err.textContent='الحجز أونلاين مش متاح دلوقتي. كلمنا على واتساب.';return}
 var b=f.querySelector('button');b.disabled=true;
 sb.rpc('place_booking',{p_name:name,p_phone:phone,p_date:f.date.value,p_time:f.time.value,p_party:+f.party.value||2,p_notes:f.notes.value.trim()||null}).then(function(r){b.disabled=false;
  if(r.error){err.textContent=msg(r.error);return}
  try{localStorage.setItem('es_prof',JSON.stringify({name:name,phone:phone}))}catch(x){}
  var bk=r.data;err.className='err ok';err.textContent='وصل طلب الحجز ✓ رقمه '+bk.code+' - '+bk.bdate+' الساعة '+bk.btime+' لـ '+bk.party+' أفراد. الكافيه هيراجعه ويرد عليك.';f.notes.value='';toast('تم إرسال طلب الحجز')}).catch(function(x){b.disabled=false;err.textContent=msg(x)})});

/* offers / tables / reviews */
function renderOffers(){var l=$('#offerList'),has=S.offers.length>0;
 l.innerHTML=S.offers.map(function(o){return '<div class="oc"><b class="pc2">'+o.percent+'%</b><div><h3>'+esc(o.title)+'</h3><p>'+esc(o.body||'')+'</p>'+(o.apply_to==='drinks'?'<small>على المشروبات</small> ':'<small>على كل الطلب</small> ')+(o.ends_on?'<small>لحد '+esc(o.ends_on)+'</small>':'')+'</div></div>'}).join('');
 $('#offers').hidden=!has;$('#navOffers').hidden=!has;
 var bd=$('#badge'),rb=$('#ribbon');bd.hidden=!has;rb.hidden=!has;
 if(has){var top=S.offers.slice().sort(function(a,b){return b.percent-a.percent})[0];bd.innerHTML='<span>'+esc(top.title)+'</span><b>'+top.percent+'%</b><em>خصم</em>';bd.setAttribute('aria-label',top.title+' '+top.percent+'%');
  var unit=S.offers.map(function(o){return esc(o.title)+(o.body?': '+esc(o.body):': خصم '+o.percent+'%')}).join(' ✦ ')+' ✦ ';var rep=unit;while(rep.length<160)rep+=unit;
  $('#ribIn').innerHTML='<span>'+rep+'</span><span>'+rep+'</span><span>'+rep+'</span>'}}
function renderTables(t){S.tables=t||[];var sel=$('#coTable');if(sel){var L2={free:'',busy:' · مشغولة',reserved:' · محجوزة'};sel.innerHTML='<option value="">اختار طاولتك (اختياري)</option>'+S.tables.map(function(x){return '<option value="'+esc(x.label)+'">'+esc(x.label)+' ('+x.seats+' أفراد)'+(L2[x.status]||'')+'</option>'}).join('')}var s=$('#tables');if(!t||!t.length){s.hidden=true;return}s.hidden=false;var L={free:'فاضية',busy:'مشغولة',reserved:'محجوزة'};$('#tableList').innerHTML=t.map(function(x){return '<div class="tl '+x.status+'"><b>'+esc(x.label)+'</b><span>'+x.seats+' أفراد · '+L[x.status]+'</span></div>'}).join('')}
function renderReviews(r){var l=$('#revList');if(!r||!r.length){l.innerHTML='';$('#revSummary').textContent='لسه مفيش تقييمات. كون أول واحد.';return}
 var avg=r.reduce(function(a,x){return a+x.rating},0)/r.length;$('#revSummary').textContent='متوسط التقييم '+avg.toFixed(1)+' من 5 ('+r.length+' تقييم)';
 l.innerHTML=r.map(function(x){return '<div class="rv"><span class="st">'+'★'.repeat(x.rating)+'☆'.repeat(5-x.rating)+'</span><b>'+esc(x.name)+'</b><small>'+esc(fmtDate(x.created_at))+'</small>'+(x.comment?'<p>'+esc(x.comment)+'</p>':'')+'</div>'}).join('')}
$('#revForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,err=$('#revErr');err.className='err';err.textContent='';
 if(!S.user){err.textContent='سجّل دخول الأول عشان تكتب تقييم';openAccount('login');return}
 var rating=+(f.rating.value||0);if(!rating){err.textContent='اختار عدد النجوم';return}
 var nm=(S.prof&&S.prof.name)||(S.user.email||'').split('@')[0]||'عميل';
 sb.from('reviews').insert({user_id:S.user.id,name:nm.slice(0,60),rating:rating,comment:f.comment.value.trim()||null}).then(function(r){if(r.error){err.textContent=msg(r.error);return}f.reset();err.className='err ok';err.textContent='شكراً! التقييم اتنشر.';loadReviews()})});
function loadReviews(){if(!sb)return;sb.from('reviews').select('name,rating,comment,created_at').eq('visible',true).order('created_at',{ascending:false}).limit(30).then(function(r){if(!r.error)renderReviews(r.data)})}

/* accounts */
function togFav(id){if(!S.user||!sb)return;S.favs=S.favs||[];var on=S.favs.indexOf(id)>-1;
 if(on){S.favs=S.favs.filter(function(x){return x!==id});sb.from('favorites').delete().eq('user_id',S.user.id).eq('product_id',id).then(function(){})}
 else{S.favs.push(id);sb.from('favorites').insert({user_id:S.user.id,product_id:id}).then(function(){})}
 renderChips();renderMenu()}
function setUser(u){S.user=u;S.prof=null;S.isAdmin=false;S.favs=[];$('#accName').textContent='';
 if(!u){$('#revHint').hidden=false;renderChips();renderMenu();return}
 sb.from('favorites').select('product_id').eq('user_id',u.id).then(function(r){if(!r.error){S.favs=(r.data||[]).map(function(x){return x.product_id});renderChips();renderMenu()}});
 $('#revHint').hidden=true;
 sb.from('profiles').select('name,phone,points').eq('id',u.id).maybeSingle().then(function(r){if(r.data){S.prof=r.data;$('#accName').textContent=(r.data.name||'').split(' ')[0]}});
 sb.rpc('is_admin').then(function(r){S.isAdmin=r.data===true})}
function openAccount(tab){renderAccount(tab||'login');openOv($('#mAccount'))}
$('#accBtn').addEventListener('click',function(){openAccount(S.user?'me':'login')});
function renderAccount(tab){var b=$('#acBody');$('#acT').textContent=S.user?'حسابي':'تسجيل الدخول';
 if(!sb){b.innerHTML='<p class="empty">الحسابات مش متاحة دلوقتي.</p>';return}
 if(S.user){b.innerHTML='<p><b>'+esc((S.prof&&S.prof.name)||'')+'</b><br><small dir="ltr">'+esc(S.user.email)+'</small><br><small class="pts">🎁 نقاطك: '+(S.prof&&S.prof.points||0)+' نقطة <span style="opacity:.7">(كل ١٠ جنيه طلب = نقطة)</span><br><span style="opacity:.85">'+(((S.prof&&S.prof.points||0)>=200)?'عندك '+Math.floor((S.prof.points||0)/200)+' مشروب مجاني! 🎉 فعّله من سلة الطلب':'باقي '+(200-((S.prof&&S.prof.points||0)%200))+' نقطة وتكسب مشروب مجاني')+'</span></small></p><div class="tabs" style="margin-top:12px"><button data-t="orders" class="on">طلباتي</button><button data-t="books">حجوزاتي</button><button data-t="prof">بياناتي</button></div><div id="acList"></div><div class="acts" style="margin-top:14px">'+(S.isAdmin?'<a class="btn gold" href="admin.html">لوحة الإدارة</a>':'')+'<button class="btn line" id="logout" type="button">تسجيل خروج</button></div>';showOrders();return}
 b.innerHTML='<div class="tabs"><button data-t="login" class="'+(tab==='login'?'on':'')+'">دخول</button><button data-t="signup" class="'+(tab==='signup'?'on':'')+'">حساب جديد</button><button data-t="track" class="'+(tab==='track'?'on':'')+'">تتبع طلب</button></div>'+(tab==='track'?'<form id="trackForm" class="form" novalidate><label>رقم الموبايل<input name="phone" required inputmode="tel" maxlength="20" dir="ltr" autocomplete="tel"></label><p class="small">هتلاقي هنا حالة طلبك وتاريخه.</p><button class="btn gold" type="submit">تتبع</button></form><div id="trackRes"></div>':'<form id="authForm" class="form" novalidate>'+(tab==='signup'?'<label>الاسم<input name="name" required maxlength="80" autocomplete="name"></label><label>رقم الموبايل<input name="phone" required inputmode="tel" maxlength="20" dir="ltr" autocomplete="tel"></label>':'')+'<label>الإيميل<input name="email" type="email" required dir="ltr" autocomplete="email"></label><label>الباسورد<input name="pw" type="password" required minlength="6" autocomplete="'+(tab==='signup'?'new-password':'current-password')+'" dir="ltr"></label><p class="err" id="authErr" role="alert"></p><button class="btn gold" type="submit">'+(tab==='signup'?'إنشاء حساب':'دخول')+'</button></form>')}
$('#acBody').addEventListener('click',function(e){var t=e.target.closest('button[data-t]');if(t){var k=t.dataset.t;if(k==='login'||k==='signup'||k==='track')return renderAccount(k);$$('.tabs button',$('#acBody')).forEach(function(x){x.classList.toggle('on',x===t)});if(k==='orders')showOrders();else if(k==='books')showBooks();else showProf()}
 if(e.target.id==='logout')sb.auth.signOut().then(function(){toast('تم تسجيل الخروج');closeOv()});
 var re=e.target.closest('[data-reorder]');if(re){var o=(S.myOrders||[])[+re.dataset.reorder];if(o){S.cart=[];(o.items||[]).forEach(function(i){if(!prod(i.id))return;var ids=(i.optids||[]).map(Number),k=keyOf(i.id,ids),ex=S.cart.filter(function(x){return cartKey(x)===k})[0];if(ex)ex.qty=Math.min(50,ex.qty+i.qty);else S.cart.push({id:i.id,key:k,qty:i.qty,opts:i.opts||[],optids:ids})});afterCart();closeOv(true);renderCart();openOv($('#cart'))}}});
$('#acBody').addEventListener('submit',function(e){if(e.target.id==='profForm'){e.preventDefault();var f=e.target;sb.from('profiles').upsert({id:S.user.id,name:f.name.value.trim(),phone:f.phone.value.trim()}).then(function(r){var m=$('#profMsg');if(r.error){m.className='err';m.textContent=msg(r.error)}else{S.prof={name:f.name.value.trim(),phone:f.phone.value.trim(),points:(S.prof&&S.prof.points)||0};$('#accName').textContent=S.prof.name.split(' ')[0];m.className='err ok';m.textContent='اتحفظت'}});return}
 if(e.target.id==='trackForm'){e.preventDefault();var tf=e.target,ph=ar2en(tf.phone.value.trim()),res=$('#trackRes');if(!validPhone(ph)){res.innerHTML='<p class="err">اكتب رقم موبايل صحيح</p>';return}res.innerHTML='<p class="empty">بندور...</p>';if(!sb){res.innerHTML='<p class="err">التتبع مش متاح دلوقتي</p>';return}sb.rpc('track_orders',{p_phone:ph}).then(function(r){if(r.error){res.innerHTML='<p class="err">'+msg(r.error)+'</p>';return}var L=(r.data||[]);if(!L.length){res.innerHTML='<p class="empty">مفيش طلبات على الرقم ده</p>';return}var TR={new:'جديد',preparing:'بيتحضّر',ready:'جاهز ✓',done:'اتسلّم',cancelled:'ملغي'};res.innerHTML=L.map(function(o){return '<div class="ol" style="border:1px solid var(--ln);border-radius:10px;padding:10px;margin-top:8px"><b>'+esc(o.code)+'</b> <span class="tg">'+TR[o.status]+'</span><br><small>'+fmtDate(o.created_at)+' · '+KIND[o.kind]+' · '+Number(o.total)+' ج</small>'+(etaTxt(o)?'<br><small>⏱ '+etaTxt(o)+'</small>':'')+'<br><small>'+(o.items||[]).map(function(i){return esc(i.qty+' × '+i.name)}).join(' · ')+'</small></div>'}).join('')});return}
 if(e.target.id!=='authForm')return;e.preventDefault();var f=e.target,err=$('#authErr'),signup=!!f.name;err.textContent='';
 var email=f.email.value.trim(),pw=f.pw.value;if(!email||pw.length<6){err.textContent='اكتب الإيميل وباسورد ٦ حروف على الأقل';return}
 var b=f.querySelector('button');b.disabled=true;
 if(signup){var name=f.name.value.trim(),phone=ar2en(f.phone.value.trim());if(!name||!validPhone(phone)){b.disabled=false;err.textContent='اكتب الاسم ورقم موبايل صحيح';return}
  sb.auth.signUp({email:email,password:pw,options:{data:{name:name,phone:phone}}}).then(function(r){
   if(r.error){b.disabled=false;err.textContent=msg(r.error);return}
   if(!r.data.session){b.disabled=false;err.className='err ok';err.textContent='اتعمل الحساب. سجّل دخول دلوقتي.';return}
   return sb.from('profiles').upsert({id:r.data.user.id,name:name,phone:phone}).then(function(){S.prof={name:name,phone:phone};$('#accName').textContent=name.split(' ')[0];toast('أهلاً '+name);closeOv()})})}
 else sb.auth.signInWithPassword({email:email,password:pw}).then(function(r){b.disabled=false;if(r.error){err.textContent=msg(r.error);return}toast('أهلاً بيك');closeOv()})});
function showOrders(){var l=$('#acList');l.innerHTML='<p class="empty">بنحمّل...</p>';sb.from('orders').select('*').eq('user_id',S.user.id).order('created_at',{ascending:false}).limit(20).then(function(r){S.myOrders=r.data||[];
 l.innerHTML=r.error?'<p class="err">'+msg(r.error)+'</p>':S.myOrders.length?'<div class="hist">'+S.myOrders.map(function(o,i){return '<div class="hi"><span class="stt">'+({new:'جديد',preparing:'بيتحضّر',ready:'جاهز',done:'تم',cancelled:'ملغي'})[o.status]+'</span><b>'+esc(o.code)+'</b> · '+money(o.total)+'<br><small>'+esc(fmtDate(o.created_at))+'</small>'+(etaTxt(o)?'<br><small>⏱ '+etaTxt(o)+'</small>':'')+'<br><small>'+(o.items||[]).map(function(x){return x.qty+'× '+esc(x.name)+((x.opts&&x.opts.length)?' ('+x.opts.map(function(z){return z.c}).join('، ')+')':'')}).join('، ')+'</small><br><button data-reorder="'+i+'">اطلب تاني</button></div>'}).join('')+'</div>':'<p class="empty">مفيش طلبات لسه.</p>'})}
function showBooks(){var l=$('#acList');l.innerHTML='<p class="empty">بنحمّل...</p>';sb.from('bookings').select('*').eq('user_id',S.user.id).order('created_at',{ascending:false}).limit(20).then(function(r){var L={new:'قيد المراجعة',confirmed:'مؤكد',cancelled:'ملغي',done:'تم'};
 l.innerHTML=r.error?'<p class="err">'+msg(r.error)+'</p>':(r.data||[]).length?'<div class="hist">'+r.data.map(function(o){return '<div class="hi"><span class="stt">'+L[o.status]+'</span><b>'+esc(o.code)+'</b><br>'+esc(o.bdate)+' · '+esc(o.btime)+' · '+o.party+' أفراد</div>'}).join('')+'</div>':'<p class="empty">مفيش حجوزات لسه.</p>'})}
function showProf(){$('#acList').innerHTML='<form id="profForm" class="form" novalidate><label>الاسم<input name="name" maxlength="80" value="'+esc(S.prof&&S.prof.name)+'"></label><label>الموبايل<input name="phone" maxlength="20" dir="ltr" value="'+esc(S.prof&&S.prof.phone)+'"></label><p class="err" id="profMsg"></p><button class="btn gold" type="submit">حفظ</button></form>'}
if(sb){sb.auth.onAuthStateChange(function(ev,s){setTimeout(function(){setUser(s&&s.user||null)},0)});sb.auth.getSession().then(function(r){setUser(r.data.session&&r.data.session.user||null)})}

/* anchors close overlays */
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){closeOv(true)})});
loadData();
})();
