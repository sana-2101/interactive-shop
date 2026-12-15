(() => {
  const cfg = window.SHOP_CONFIG;
  const $ = (s) => document.querySelector(s);
  const state = { store:"butcher", cart:loadCart(), lastProduct:null, sound:true };
  const digits = n => new Intl.NumberFormat("fa-IR").format(n);
  const money = n => digits(Math.round(n)) + " " + cfg.currency;
  const fmtWeight = n => digits(Number(n).toFixed(3)).replace("٫", "٫");
  function loadCart(){try{return JSON.parse(localStorage.getItem("bazaar-cart")||"[]")}catch{return []}}
  function save(){localStorage.setItem("bazaar-cart",JSON.stringify(state.cart))}
  function total(){return state.cart.reduce((s,x)=>s+x.price*x.amount,0)}
  function product(id){return Object.values(cfg.products).flat().find(p=>p.id===id)}
  function say(text){$("#speech-bubble").textContent=text}
  function randomLine(lines){return lines[Math.floor(Math.random()*lines.length)]}
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2200)}
  function renderStore(){
    const dairy=state.store==="dairy";
    document.querySelectorAll(".store-tab").forEach(b=>b.classList.toggle("active",b.dataset.store===state.store));
    $("#scene-kicker").textContent=dairy?"بخش دوم · لبنیاتی":"بخش اول · قصابی";
    $("#scene-title").textContent=dairy?"لبنیاتی آقای ماست‌بند":"قصابی آقا قصاب";
    $("#fridge-label").textContent=dairy?"لبنیات تازه‌ی امروز":"تازه‌های امروز";
    $("#scene-sign").textContent=dairy?"🥛 لبنیاتی":"🥩 قصابی";
    $("#scene").style.background=dairy?"linear-gradient(180deg,#e8f1e7 0 65%,#c9b99d 65%)":"";
    $("#keeper-tip").textContent=dairy?"شیر و ماست تازه‌ی امروز رو از دست نده!":"هر محصولی رو خواستی انتخاب کن؛ بقیه‌ش با ما!";
    if(dairy) say(randomLine(cfg.dialogs.dairy)); else say(randomLine(cfg.dialogs.hello));
    $("#product-grid").innerHTML=cfg.products[state.store].map(p=>`<button class="product-tile" data-product="${p.id}" aria-label="افزودن ${p.name}"><span class="emoji">${p.emoji}</span><b>${p.name}</b><small>${money(p.price)} / ${p.unit==="kg"?"کیلو":"عدد"}</small></button>`).join("");
    document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>addProduct(b.dataset.product)));
  }
  function addProduct(id){
    const p=product(id); if(!p)return;
    const amount=p.unit==="kg"?p.weight:p.qty;
    const found=state.cart.find(x=>x.id===id);
    if(found) found.amount=+(found.amount+amount).toFixed(3);
    else state.cart.push({id:p.id,name:p.name,emoji:p.emoji,price:p.price,unit:p.unit,amount});
    state.lastProduct=id;save();renderAll();say(randomLine(cfg.dialogs.add));toast(p.name+" به سبد اضافه شد");
  }
  function renderBoard(){
    $("#board-items").innerHTML=state.cart.length?state.cart.map(x=>`<div class="board-line"><span>${x.emoji} ${x.name} × ${digits(x.amount)} ${x.unit==="kg"?"کیلو":"عدد"}</span><span>${money(x.price*x.amount)} <button data-remove="${x.id}" aria-label="حذف">×</button></span></div>`).join(""):'<p class="board-empty">هنوز چیزی انتخاب نکردی...</p>';
    document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(b.dataset.remove)));
    $("#board-total").textContent=money(total());
    $("#cart-count").textContent=digits(state.cart.reduce((s,x)=>s+(x.unit==="kg"?1:x.amount),0));
    const last=state.cart.find(x=>x.id===state.lastProduct)||state.cart[state.cart.length-1];
    if(last&&last.unit==="kg"){
      $("#scale-weight").textContent=fmtWeight(last.amount);$("#scale-price").textContent=money(last.amount*last.price);$("#scale-status").textContent="وزن آخرین انتخاب";
    }else{$("#scale-weight").textContent="۰٫۰۰۰";$("#scale-price").textContent="—";$("#scale-status").textContent=last?"این محصول عددی است":"آماده‌ی وزن‌کشی"}
  }
  function removeItem(id){state.cart=state.cart.filter(x=>x.id!==id);save();renderAll();toast("محصول حذف شد")}
  function renderAll(){renderBoard()}
  function openModal(html){$("#modal-content").innerHTML=html;$("#modal-backdrop").hidden=false;$("#modal-close").focus()}
  function closeModal(){$("#modal-backdrop").hidden=true}
  function cartModal(){
    if(!state.cart.length){openModal('<h3>سبدت هنوز خالیه!</h3><p class="modal-sub">از یخچال قصابی یا لبنیاتی یه چیزی انتخاب کن.</p><button class="primary-button" id="continue-shopping">ادامه خرید</button>');$("#continue-shopping").onclick=closeModal;return}
    const rows=state.cart.map(x=>`<div class="cart-row"><span class="cart-emoji">${x.emoji}</span><div class="cart-info"><b>${x.name}</b><small>${money(x.price)} · ${x.unit==="kg"?"هر کیلو":"هر عدد"}</small></div><div class="quantity-controls"><button data-dec="${x.id}">−</button><span>${digits(x.amount)}</span><button data-inc="${x.id}">+</button></div><b>${money(x.price*x.amount)}</b></div>`).join("");
    openModal(`<h3 id="modal-title">سبد خرید تو 🛍️</h3><p class="modal-sub">اگه خواستی تعداد رو کم‌وزیاد کن یا محصولی رو حذف کن.</p>${rows}<div class="modal-total"><span>جمع سفارش</span><strong>${money(total())}</strong></div><button class="primary-button" id="go-checkout">ثبت سفارش</button><button class="secondary-button" id="keep-shopping">ادامه خرید</button>`);
    document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeAmount(b.dataset.inc,1));
    document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeAmount(b.dataset.dec,-1));
    $("#go-checkout").onclick=checkout;$("#keep-shopping").onclick=closeModal;
  }
  function changeAmount(id,dir){const x=state.cart.find(v=>v.id===id),p=product(id);if(!x)return;const step=p.step||1; x.amount=+(x.amount+dir*step).toFixed(3);if(x.amount<=0)state.cart=state.cart.filter(v=>v.id!==id);save();renderAll();cartModal()}
  function checkout(){
    if(!state.cart.length)return;
    const fee=cfg.delivery.enabled&&total()<cfg.delivery.freeAbove?cfg.delivery.fee:0;
    openModal(`<h3 id="modal-title">تقریباً آماده‌ایم! 🧾</h3><p class="modal-sub">اطلاعاتت رو وارد کن تا سفارش داخل همین مرورگر ثبت بشه.</p><label class="form-field"><span>نام و نام خانوادگی</span><input id="customer-name" placeholder="مثلاً سارا محمدی" autocomplete="name"></label><label class="form-field"><span>شماره تماس</span><input id="customer-phone" inputmode="tel" placeholder="09xxxxxxxxx"></label><label class="form-field"><span>نشانی یا توضیحات (اختیاری)</span><textarea id="customer-address" rows="2" placeholder="نشانی تحویل یا توضیح سفارش"></textarea></label><div class="checkout-summary"><div>مبلغ محصولات: <b>${money(total())}</b></div><div>هزینه ارسال: <b>${fee?money(fee):"رایگان"}</b></div><hr><div>مبلغ نهایی: <b>${money(total()+fee)}</b></div></div><button class="primary-button" id="confirm-order">تأیید و ثبت سفارش</button>`);
    $("#confirm-order").onclick=confirmOrder;
  }
  function confirmOrder(){
    const name=$("#customer-name").value.trim(),phone=$("#customer-phone").value.trim();
    if(!name){toast("لطفاً نامت رو وارد کن");return}
    if(!/^09\d{9}$/.test(phone)){toast("شماره موبایل رو درست وارد کن");return}
    const fee=cfg.delivery.enabled&&total()<cfg.delivery.freeAbove?cfg.delivery.fee:0;
    const order={code:String(Math.floor(1000+Math.random()*9000)),name,phone,address:$("#customer-address").value.trim(),items:state.cart,total:total()+fee,createdAt:new Date().toISOString()};
    try{const orders=JSON.parse(localStorage.getItem("bazaar-orders")||"[]");orders.push(order);localStorage.setItem("bazaar-orders",JSON.stringify(orders));}catch(e){toast("ذخیره سفارش در مرورگر ممکن نشد");return}
    state.cart=[];state.lastProduct=null;save();renderAll();
    openModal(`<div class="success-mark">🎉</div><h3 style="text-align:center">سفارشت ثبت شد!</h3><p class="modal-sub" style="text-align:center">ممنون ${name} جان؛ این سفارش فقط در همین مرورگر ذخیره شده.</p><div class="order-code">${digits(order.code)}</div><p style="font-size:11px;text-align:center;color:#778074">کد پیگیری سفارش تو</p><button class="primary-button" id="new-order">شروع خرید جدید</button>`);
    $("#new-order").onclick=()=>{closeModal();state.store="butcher";renderStore();say("منتظرت بودیم! خرید بعدی مبارک.")};
  }
  document.querySelectorAll(".store-tab").forEach(b=>b.addEventListener("click",()=>{state.store=b.dataset.store;renderStore()}));
  $("#open-cart").addEventListener("click",cartModal);
  $("#modal-close").addEventListener("click",closeModal);
  $("#modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
  $("#exit-button").addEventListener("click",()=>{if(history.length>1)history.back();else toast("صفحه‌ی قبلی در دسترس نیست")});
  $("#sound-toggle").addEventListener("click",()=>{state.sound=!state.sound;$("#sound-toggle").textContent=state.sound?"♪":"♫̸";toast(state.sound?"صدای فروشگاه روشن شد":"صدای فروشگاه خاموش شد")});
  $("#shop-name").textContent=cfg.shopName;$("#shop-tagline").textContent=cfg.tagline;$("#welcome-title").textContent=cfg.welcomeTitle;
  renderStore();renderAll();
})();