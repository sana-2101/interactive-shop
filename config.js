/* تنظیمات فروشگاه: برای تغییر نام، محصولات، قیمت‌ها و رنگ‌ها همین فایل را ویرایش کن. */
window.SHOP_CONFIG = {
  shopName: "بازارچه",
  tagline: "تازه، خوشمزه، دوست‌داشتنی",
  welcomeTitle: "چی برات آماده کنیم؟",
  keeperName: "آقا قصاب",
  currency: "تومان",
  showWeight: true,
  colors: { green: "#23483e", gold: "#e5b85c", cream: "#fbf5e9", red: "#bd6552" },
  largeOrderThreshold: 1500000,
  delivery: { enabled: true, fee: 35000, freeAbove: 1000000 },
  dialogs: {
    hello: ["سلام! خوش اومدی، چی میل داری؟", "به‌به! امروز چی برات بذارم؟"],
    add: ["انتخاب خوشمزه‌ایه!", "چشم، با دقت برات آماده می‌کنم.", "این یکی از تازه‌های امروزه!"],
    dairy: ["به لبنیاتی خوش اومدی! همه‌شون تازه‌ان.", "ماست و پنیر محلی هم داریم!"],
    empty: "اول یه محصول خوشمزه انتخاب کن!"
  },
  products: {
    butcher: [
      {id:"beef",name:"گوشت گوساله",emoji:"🥩",price:620000,unit:"kg",step:0.25,weight:0.5,description:"تازه و پاک‌شده"},
      {id:"lamb",name:"گوشت گوسفندی",emoji:"🍖",price:780000,unit:"kg",step:0.25,weight:0.5,description:"لطیف و خوش‌طعم"},
      {id:"chicken",name:"مرغ تازه",emoji:"🍗",price:145000,unit:"kg",step:0.5,weight:1,description:"روزانه و تازه"},
      {id:"mince",name:"گوشت چرخ‌کرده",emoji:"🥩",price:590000,unit:"kg",step:0.25,weight:0.5,description:"آماده‌ی طبخ"},
      {id:"steak",name:"استیک",emoji:"🥓",price:850000,unit:"kg",step:0.25,weight:0.5,description:"برش مخصوص"},
      {id:"sausage",name:"سوسیس خانگی",emoji:"🌭",price:390000,unit:"kg",step:0.25,weight:0.25,description:"دست‌ساز"}
    ],
    dairy: [
      {id:"milk",name:"شیر تازه",emoji:"🥛",price:55000,unit:"piece",step:1,qty:1,description:"بطری یک لیتری"},
      {id:"yogurt",name:"ماست محلی",emoji:"🥣",price:85000,unit:"piece",step:1,qty:1,description:"ظرف ۹۰۰ گرمی"},
      {id:"cheese",name:"پنیر سفید",emoji:"🧀",price:120000,unit:"piece",step:1,qty:1,description:"قالب ۴۰۰ گرمی"},
      {id:"butter",name:"کره حیوانی",emoji:"🧈",price:95000,unit:"piece",step:1,qty:1,description:"بسته ۱۰۰ گرمی"},
      {id:"cream",name:"خامه صبحانه",emoji:"🍶",price:68000,unit:"piece",step:1,qty:1,description:"تازه و خوشمزه"},
      {id:"doogh",name:"دوغ محلی",emoji:"🍶",price:45000,unit:"piece",step:1,qty:1,description:"بطری یک لیتری"}
    ]
  }
};