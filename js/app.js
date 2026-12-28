
const PROMOS=[
 {"id":"promo1","n":1,"name":"2 pizzas de muzzarella a la piedra","price":26000,"img":"./assets/generated/2c86e5406bf83c5c.webp"},
 {"id":"promo2","n":2,"name":"1 pizza de muzzarella a la piedra + 1 pizza especial","price":28900,"img":"./assets/generated/b0242a8e465fbcfb.webp"},
 {"id":"promo3","n":3,"name":"1 pizza de muzzarella a la piedra + 1 docena de empanadas","price":28000,"img":"./assets/generated/72d4083d7a3ecb24.webp","desc":"Docena a elección: jamón y queso, carne o pollo"},
 {"id":"promo5","n":4,"name":"2 lomos completos + fritas","price":29900,"img":"./assets/generated/fa49ae670f632e45.webp"},
 {"id":"promo6","n":5,"name":"2 sándwiches de bondiola + fritas","price":27000,"img":"./assets/generated/1e5d7e41cda95910.webp"},
 {"id":"promo7","n":6,"name":"2 hamburguesas completas XL + fritas","price":23000,"img":"./assets/generated/342abe21e4e319b4.webp","desc":"Medallones de 150 g cada uno"},
 {"id":"promo8","n":7,"name":"2 pizzas de muzzarella al molde","price":23000,"img":"./assets/generated/a64437401731e458.webp"}
];
const YEAR_MENU="Menú de Año Nuevo";
const yearPhase=document.documentElement.dataset.celebration;
function yearMatches(text,term){
 const fold=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 return fold(text).includes(fold(term));
}
function yearMenuNotice(){
 if(yearPhase==="greeting")return "";
 const title=yearPhase==="booking"?"Reservas hasta el 29 de diciembre":"Consultá disponibilidad por WhatsApp";
 return '<div class="yearNotice"><strong>'+title+'</strong><span>Retiro el 31 de diciembre · Seña del 50 %</span></div>';
}
const PRODUCTS=[
{"cat":YEAR_MENU,"name":"Vitel toné · 500 g","price":18000,"desc":"Especial de Año Nuevo","img":"assets/navidad/vitel.png","sinExtras":true},
{"cat":YEAR_MENU,"name":"Pollo relleno","price":30000,"desc":"Jamón, queso, huevo, morrones y zanahoria.","img":"assets/navidad/pollo.webp","sinExtras":true},
{"cat":YEAR_MENU,"name":"Arrollado de pollo · 500 g","price":15000,"desc":"Jamón, queso, huevo, morrones y zanahoria.","img":"assets/navidad/arrollado.webp","sinExtras":true},
{"cat":YEAR_MENU,"name":"Torre de fiambres","price":16000,"desc":"Para 2 a 3 personas. Morrones, jamón, queso, lechuga, tomate, huevo, aceitunas y mayonesa.","img":"assets/navidad/torre.webp","sinExtras":true},
{"cat":YEAR_MENU,"name":"Bondiola rellena","price":30000,"desc":"Cebolla, morrón, jamón, queso y aceitunas.","sinExtras":true,"img":"assets/bondiola-rellena.jpg"},
{"cat":YEAR_MENU,"name":"Sándwiches de miga · Docena","price":25000,"desc":"12 unidades.","sinExtras":true,"img":"assets/sandwiches-miga.jpg"},
 {"cat":"Hamburguesas","name":"Hamburguesa completa XL + fritas sazonadas","price":13500,"desc":"Pan de papa, medallón de 150 g, lechuga, tomate, jamón, muzzarella, huevo y mayonesa."},
 {"cat":"Hamburguesas","name":"Hamburguesa Americana XL + fritas sazonadas","price":15000,"desc":"Pan de papa, medallón de 150 g, doble feta de cheddar en barra Milkaut, doble bacon y mayonesa."},
 {"cat":"Pizzas","name":"Pizza mozzarella al molde","price":13500,"desc":"250 g de mozzarella, salsa de tomate, orégano y aceitunas verdes."},
 {"cat":"Pizzas","name":"Pizza mozzarella a la piedra","price":14500,"desc":"300 g de mozzarella, salsa de tomate, orégano y aceitunas verdes."},
 {"cat":"Pizzas","name":"Pizza doble mozzarella a la piedra","price":16500,"desc":"400 g de mozzarella, salsa de tomate, orégano y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza napolitana a la piedra","price":16500,"desc":"300 g de mozzarella, salsa de tomate, orégano, tomate y ajo y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza roquefort a la piedra","price":16500,"desc":"300 g de mozzarella, salsa de tomate, orégano, 100 g de queso azul y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza fugazza a la piedra","price":16500,"desc":"300 g de mozzarella, salsa de tomate, orégano, cebolla y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza de huevo y morrón a la piedra","price":16500,"desc":"300 g de mozzarella, salsa de tomate, orégano, huevo duro rallado y morrones y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza especial a la piedra","price":17900,"desc":"300 g de mozzarella, salsa de tomate, orégano, jamón cocido y morrones y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza especial de huevo y morrón a la piedra","price":18900,"desc":"300 g de mozzarella, salsa de tomate, orégano, jamón cocido, huevo duro rallado y morrones y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza de pepperoni a la piedra","price":17900,"desc":"300 g de mozzarella, salsa de tomate, orégano, pepperoni y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza cuatro quesos a la piedra","price":18900,"desc":"300 g de mozzarella, salsa de tomate, orégano, roquefort, parmesano y queso Fymbo y aceitunas negras."},
 {"cat":"Pizzas","name":"Pizza de jamón crudo y rúcula a la piedra","price":19900,"desc":"300 g de mozzarella, salsa de tomate, orégano, jamón crudo y rúcula y aceitunas negras."},
 {"cat":"Papas","name":"Papas chicas","price":4500,"desc":"200 g de papas sazonadas con Doritos."},
 {"cat":"Papas","name":"Papas medianas","price":6500,"desc":"400 g de papas sazonadas con Doritos."},
 {"cat":"Papas","name":"Papas grandes","price":8900,"desc":"600 g de papas sazonadas con Doritos."},
 {"cat":"Papas","name":"Papas chicas con cheddar y bacon","price":6900,"desc":"200 g de papas sazonadas con Doritos, cheddar líquido, cebolla de verdeo y bacon en cubos."},
 {"cat":"Papas","name":"Papas medianas con cheddar y bacon","price":8500,"desc":"400 g de papas sazonadas con Doritos, cheddar líquido, cebolla de verdeo y bacon en cubos."},
 {"cat":"Papas","name":"Papas grandes con cheddar y bacon","price":10900,"desc":"600 g de papas sazonadas con Doritos, cheddar líquido, cebolla de verdeo y bacon en cubos."},
 {"cat":"Sándwiches","name":"Sándwich de pollo desmechado (sin fritas)","price":9900,"desc":"Pan de la casa, pollo desmechado, lechuga, tomate, queso Tybo y mayonesa."},
 {"cat":"Sándwiches","name":"Sándwich de milanesa de pollo + fritas","price":13500,"desc":"Pan de la casa, milanesa de pollo de 300 g, lechuga, tomate, huevo, jamón y mayonesa."},
 {"cat":"Sándwiches","name":"Sándwich de milanesa de carne + fritas","price":15900,"desc":"Pan de la casa, milanesa de carne de 250 g, lechuga, tomate, huevo, jamón y mayonesa."},
 {"cat":"Sándwiches","name":"Sándwich de bondiola desmechada + fritas","price":15500,"desc":"Pan de la casa, bondiola desmechada cocinada en cerveza negra y vegetales, lechuga, tomate y mayonesa."},
 {"cat":"Sándwiches","name":"Sándwich de carne desmechada + fritas","price":15500,"desc":""},
 {"cat":"Sándwiches","name":"Sándwich de matambre de cerdo a la pizza + fritas","price":14500,"desc":""},
 {"cat":"Lomos","name":"Lomo completo + fritas","price":16900,"desc":"Pan de la casa, 150 g de lomo, mozzarella, jamón cocido, huevo, lechuga, tomate y mayonesa."},
 {"cat":"Lomos","name":"Lomo completo XL + fritas","price":21900,"desc":"Pan de la casa, 250 g de lomo, mozzarella, jamón cocido, huevo, lechuga, tomate y mayonesa."},
 {"cat":"Lomos","name":"Lomo pizza completo XL + fritas","price":24500,"desc":"Pan de la casa, 250 g de lomo, mozzarella, jamón cocido, huevo, lechuga, tomate y mayonesa. Cubierto con mozzarella, aceitunas y morrones."},
 {"cat":"Lomos","name":"Lomo americano + fritas","price":17900,"desc":"Pan de la casa, 150 g de lomo, panceta ahumada, cheddar líquido, huevo, mozzarella y salsa Consuma."},
 {"cat":"Lomos","name":"Lomo americano XL + fritas","price":23900,"desc":"Pan de la casa, 250 g de lomo, panceta ahumada, cheddar líquido, huevo, mozzarella y salsa Consuma."},
 {"cat":"Lomos","name":"Lomo pizza americano XL + fritas","price":25900,"desc":"Pan de la casa, 250 g de lomo, panceta ahumada, cheddar líquido, huevo, mozzarella y salsa Consuma. Cubierto con mozzarella, aceitunas y morrones."},
 {"cat":"Lomos","name":"Lomo gigante para compartir (tamaño pizza) + fritas","price":35900,"desc":"Rinde 8 porciones. Pan de la casa, 500 g de lomo, mozzarella, jamón, huevo, lechuga, tomate y mayonesa. Sin extras.","sinExtras":true},
 {"cat":"Lomos","name":"Pizza lomo para compartir (tamaño pizza) + fritas","price":39900,"desc":"Rinde 8 porciones. Pan de la casa, 500 g de lomo, mozzarella, jamón, huevo, lechuga, tomate y mayonesa. Cubierto con mozzarella, aceitunas y morrones. Sin extras.","sinExtras":true},
 {"cat":"Platos","name":"Filet de pollo al limón + fritas o ensalada","price":10000,"desc":""},
 {"cat":"Platos","name":"Filet de pollo a la pizza + fritas o ensalada","price":12000,"desc":""},
 {"cat":"Platos","name":"Matambre de cerdo al limón + fritas o ensalada","price":10000,"desc":""},
 {"cat":"Platos","name":"Matambre de cerdo a la pizza + fritas o ensalada","price":12000,"desc":""},
 {"cat":"Platos","name":"Doble costeleta de cerdo + fritas o ensalada","price":12000,"desc":""},
 {"cat":"Platos","name":"Doble costeleta de ternera + fritas o ensalada","price":14000,"desc":""},
 {"cat":"Platos","name":"Sorrentinos de jamón y queso con boloñesa","price":12000,"desc":"","sinExtras":true},
 {"cat":"Platos","name":"Bondiola a la pizza","price":12000,"desc":"","sinExtras":true},
 {"cat":"Milanesas","name":"Milanesa de pollo al limón + fritas o ensalada","price":10000,"desc":""},
 {"cat":"Milanesas","name":"Milanesa de pollo a la napolitana + fritas o ensalada","price":12000,"desc":"300 g de milanesa de pollo, mozzarella, jamón, tomate y orégano."},
 {"cat":"Milanesas","name":"Milanesa de carne al limón + fritas o ensalada","price":12000,"desc":""},
 {"cat":"Milanesas","name":"Milanesa de carne a la napolitana + fritas o ensalada","price":14000,"desc":"300 g de milanesa de carne, mozzarella, jamón, tomate y orégano."},
 {"cat":"Empanadas","name":"Jamón y queso · Unidad","price":1500,"desc":""},
 {"cat":"Empanadas","name":"Jamón y queso · Media docena","price":8500,"desc":""},
 {"cat":"Empanadas","name":"Jamón y queso · Docena","price":17000,"desc":""},
 {"cat":"Empanadas","name":"Carne · Unidad","price":1500,"desc":""},
 {"cat":"Empanadas","name":"Carne · Media docena","price":8500,"desc":""},
 {"cat":"Empanadas","name":"Carne · Docena","price":17000,"desc":""},
 {"cat":"Empanadas","name":"Pollo · Unidad","price":1500,"desc":""},
 {"cat":"Empanadas","name":"Pollo · Media docena","price":8500,"desc":""},
 {"cat":"Empanadas","name":"Pollo · Docena","price":17000,"desc":""},
 {"cat":"Empanadas","name":"Árabe · Unidad","price":1800,"desc":""},
 {"cat":"Empanadas","name":"Árabe · Media docena","price":9000,"desc":""},
 {"cat":"Empanadas","name":"Árabe · Docena","price":18000,"desc":""},
 {"cat":"Empanadas","name":"Bondiola a la cerveza · Unidad","price":1800,"desc":""},
 {"cat":"Empanadas","name":"Bondiola a la cerveza · Media docena","price":9000,"desc":""},
 {"cat":"Empanadas","name":"Bondiola a la cerveza · Docena","price":18000,"desc":""},
 {"cat":"Ensaladas","name":"Ensalada mixta","price":4500,"desc":"Lechuga, tomate y cebolla."},
 {"cat":"Ensaladas","name":"Ensalada de zanahoria y huevo","price":4500,"desc":""},
 {"cat":"Ensaladas","name":"Ensalada completa","price":5500,"desc":"Lechuga, tomate, zanahoria rallada y huevo duro."},
 {"cat":"Ensaladas","name":"Ensalada César","price":7500,"desc":"160 g de pollo desmechado, lechuga repollada, parmesano, crutones y aderezo César."},
 {"cat":"Postres","name":"Bombón escocés","price":3000,"desc":"Postre helado con cobertura de chocolate."},
 {"cat":"Postres","name":"Flan casero con dulce de leche","price":4000,"desc":"Flan tradicional acompañado con dulce de leche."},
 {"cat":"Postres","name":"Postre Oreo","price":4000,"desc":"Postre cremoso con galletitas Oreo."},
 {"cat":"Postres","name":"Tiramisú","price":4000,"desc":"Postre en capas con café, crema y cacao."},
 {"cat":"Postres","name":"Chocotorta","price":4000,"desc":"Capas de galletitas Chocolinas y crema de dulce de leche."},
 {"cat":"Postres","name":"Mousse de dulce de leche con crema","price":4000,"desc":"Mousse de dulce de leche acompañado con crema."},
 {"cat":"Postres","name":"Mousse de chocolate con crema","price":4000,"desc":"Mousse de chocolate acompañado con crema."},
 {"cat":"Bebidas","name":"Lata de Coca-Cola","price":2000,"desc":""},
 {"cat":"Bebidas","name":"Lata de Sprite","price":2000,"desc":""},
 {"cat":"Bebidas","name":"Lata de Fanta","price":2000,"desc":""},
 {"cat":"Bebidas","name":"Coca-Cola de 500 ml","price":2400,"desc":""},
 {"cat":"Bebidas","name":"Fanta de 500 ml","price":2400,"desc":""},
 {"cat":"Bebidas","name":"Sprite de 500 ml","price":2400,"desc":""},
 {"cat":"Bebidas","name":"Latón Quilmes 710 cc","price":3500,"desc":""},
 {"cat":"Bebidas","name":"Latón Schneider 710 cc","price":3500,"desc":""},
 {"cat":"Bebidas","name":"Consultar por otras opciones de bebidas 🥤🍷","price":null,"desc":""}
];
const CATS=[...(yearPhase?[YEAR_MENU]:[]),"Promos","Hamburguesas","Pizzas","Papas","Sándwiches","Lomos","Platos","Milanesas","Empanadas","Ensaladas","Postres","Bebidas"];
let active="Promos", cart=[];
try{const stored=JSON.parse(localStorage.getItem("consumaCart")||"[]");cart=Array.isArray(stored)?stored:[]}catch(e){cart=[];try{localStorage.removeItem("consumaCart")}catch(_){}}
// Los pedidos ya enviados quedan intactos. Sincronizar los ítems de carritos locales.
const retiredItems=new Set([
  "Hamburguesa completa XL + fritas",
  "Cheeseburger XL simple + fritas",
  "Cheeseburger doble XL + fritas",
  "Hamburguesa Americana simple XL + fritas",
  "Hamburguesa Americana doble XL + fritas",
  "Hamburguesa Gigante para Compartir (tamaño pizza) + fritas",
  "Pizza Burger para Compartir (tamaño pizza) + fritas",
  "Milanesa de pollo a caballo + fritas o ensalada",
  "Milanesa de pollo a la suiza + fritas o ensalada",
  "Milanesa de carne a caballo + fritas o ensalada",
  "Milanesa de carne a la suiza + fritas o ensalada",
  "Matambre de cerdo al limón a la pizza"
]);
let yearCartUpdated=false;
const previousYearNames=new Map([
 ["Torre de fiambre","Torre de fiambres"],
 ["Arrollado de pollo","Arrollado de pollo · 500 g"]
]);
let priceUpdated=false;
for(const item of cart){
 if(!item || typeof item.name!=="string")continue;
 const name=previousYearNames.get(item.name)||item.name;
 const product=PRODUCTS.find(p=>(["Empanadas","Platos","Milanesas","Ensaladas",YEAR_MENU].includes(p.cat))&&p.name===name);
 if(product&&product.cat!=="Empanadas"&&(item.price!==product.price||name!==item.name)){
   item.name=name;
   yearCartUpdated=priceUpdated=true;
 }
 const half=item.name.startsWith("½ ")?PRODUCTS.find(p=>p.cat==="Pizzas"&&p.name===item.name.slice(2)):null;
 const currentPrice=product?product.price:half?halfPrice(half.price):null;
 if(currentPrice!==null&&item.price!==currentPrice){item.price=currentPrice;priceUpdated=true;}
}
if(priceUpdated){try{localStorage.setItem("consumaCart",JSON.stringify(cart))}catch(e){}}
const FREE_SAUCES = ["Sin aderezo", "Mayonesa", "Ketchup", "Mostaza"].map(name => ({name, price:0}));
const SHARED_EXTRAS = [
 {name:"Cebolla caramelizada",price:1000},
 {name:"Cheddar extra",price:2000},
 {name:"Bacon extra",price:3000},
 {name:"Salsa Consuma",price:800}
];
const BURGER_SAUCES = [...FREE_SAUCES, ...SHARED_EXTRAS, {name:"Medallón extra",price:3000}];
const SANDWICH_SAUCES = [...FREE_SAUCES, ...SHARED_EXTRAS, {name:"Huevo",price:1000}, {name:"Chimichurri",price:800}, {name:"Salsa criolla",price:800}];
const FRIES_SAUCES = FREE_SAUCES.filter(option => option.name !== "Mostaza");
const PROMO_DRINKS=[
 {name:"Sin bebida",price:0},
 {name:"Coca-Cola lata",price:2000},
 {name:"Fanta lata",price:2000},
 {name:"Sprite lata",price:2000},
 {name:"Coca-Cola 1,5 L",price:4700},
 {name:"Fanta 1,5 L",price:4700},
 {name:"Sprite 1,5 L",price:4700}
];
const COMBO_DRINKS=[
 {name:"Coca-Cola 500 ml incluida",price:0},
 {name:"Fanta 500 ml incluida",price:0},
 {name:"Sprite 500 ml incluida",price:0}
];
let deliveryMode="delivery",shippingCost=1500,shippingZone="Dentro de las 4 avenidas",gpsLink="";
let pending=null;
const money=n=>"$"+Number(n||0).toLocaleString("es-AR");
const QUICK_WHATSAPP="542664576554";
function quickWhatsAppLink(category){
 if(category===YEAR_MENU){
   const request=yearPhase==="booking"?"Quiero reservar":"Quisiera consultar disponibilidad para";
   const date=yearPhase==="greeting"?"":" con retiro el 31/12";
   const text="¡Hola, Consuma! "+request+" el menú de Año Nuevo"+date+".\nPedido: ";
   return "https://wa.me/"+QUICK_WHATSAPP+"?text="+encodeURIComponent(text);
 }
 const message=["Hola! Quiero pedir 👇","","Pedido : ","Dirección o retiro:","Forma de pago:","Observacion:"].join("\n");
 return `https://wa.me/${QUICK_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
function quickWhatsAppButton(category){
 return `<a class="quickOrder" href="${quickWhatsAppLink(category)}" target="_blank" rel="noopener noreferrer" aria-label="Enviar pedido de ${category} por WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a12.6 12.6 0 0 0-10.8 19.1L3.5 28.5l6.6-1.7A12.7 12.7 0 1 0 16 3Zm0 22.9c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1.1-3.8-.3-.4A10.3 10.3 0 1 1 16 25.9Zm5.7-7.7c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.7.1-1.8-.9-3-1.6-4.2-3.7-.3-.6.3-.5.9-1.8.1-.2 0-.4 0-.6l-1-2.5c-.3-.6-.6-.5-.9-.5h-.7c-.2 0-.6.1-1 .5-1.1 1.2-1.5 2.7-1.1 4.3.5 2.4 2.2 4.6 4.3 6.1 2.4 1.8 5.7 2.8 7.6 2 .8-.3 1.7-1.3 1.9-2.2.2-.8.2-1.5.1-1.7-.2-.2-.5-.3-.8-.5Z"/></svg><span>Enviar pedido por WhatsApp</span></a>`;
}
function nav(){
 document.getElementById("nav").innerHTML=CATS.map(c=>`<button data-cat="${c}" onclick="scrollToCat('${c.replaceAll("'","\\'")}')">${c}</button>`).join("");
}
function slug(x){return x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").toLowerCase();}
function setViewMode(mode){
 const safe=mode==="book"?"book":"scroll";
 document.body.classList.toggle("bookMode",safe==="book");
 document.getElementById("viewScroll")?.classList.toggle("active",safe==="scroll");
 document.getElementById("viewBook")?.classList.toggle("active",safe==="book");
 document.getElementById("viewScroll")?.setAttribute("aria-pressed",String(safe==="scroll"));
 document.getElementById("viewBook")?.setAttribute("aria-pressed",String(safe==="book"));
 document.getElementById("bookPager")?.classList.toggle("show",safe==="book");
 try{localStorage.setItem("consumaViewMode",safe)}catch(e){}
 if(safe==="book") requestAnimationFrame(()=>goBookPage(0));
}
function restoreViewMode(){
 let mode="scroll";try{mode=localStorage.getItem("consumaViewMode")||"scroll"}catch(e){}
 setViewMode(mode);
}
function scrollToCat(cat){
 const el=document.getElementById("sec-"+slug(cat));
 if(!el)return;
 if(document.body.classList.contains("bookMode")){
   const pages=[...document.querySelectorAll("#content>.menuSection")];
   const i=pages.indexOf(el); if(i>=0)goBookPage(i);
 }else el.scrollIntoView({behavior:"smooth",block:"start"});
}

function halfPrice(price){return price/2}
function addHalfPizza(name,price){
 const hp=halfPrice(price);
 cart.push({name:"½ "+name,price:hp,mods:["Media pizza"],qty:1});
 saveCart();
}

const ADDON_CATEGORIES=new Set(["Hamburguesas","Papas","Sándwiches","Lomos"]);
const PLATE_SIDES=[{name:"Papas fritas",price:0},{name:"Ensalada",price:0}];
function add(name,price,cat=""){
 const customizable=cat==="Promos"||["Platos","Milanesas","Pollo al horno de barro"].includes(cat)||ADDON_CATEGORIES.has(cat);
 if(customizable && !PRODUCTS.some(x=>x.cat===cat && x.name===name && x.sinExtras)){openModifier(name,price,cat);return}
 cart.push({name,price,mods:[],qty:1});saveCart();
}
function saveCart(){try{localStorage.setItem("consumaCart",JSON.stringify(cart))}catch(e){}count()}
function openModifier(name,price,cat){
 pending={name,price,cat};
 document.getElementById("modTitle").textContent=name;
 const comboMode=name==="Combo Consuma";
 const promoMode=cat==="Promos"&&!comboMode;
 const plateMode=["Platos","Milanesas","Pollo al horno de barro"].includes(cat);
 const sauces = plateMode ? PLATE_SIDES : comboMode ? COMBO_DRINKS : promoMode ? PROMO_DRINKS : cat==="Hamburguesas" ? BURGER_SAUCES : cat==="Papas" ? FRIES_SAUCES : SANDWICH_SAUCES;
 const hint=document.querySelector("#modifierModal .modHint");
 if(hint)hint.textContent=plateMode?"Elegí una guarnición":(comboMode?"Elegí la gaseosa de 500 ml incluida":(promoMode?"Agregá una bebida a la promo (opcional)":"Elegí los aderezos o extras que quieras"));
 const inputType=(comboMode||plateMode)?"radio":"checkbox";
 const inputGroup=comboMode?' name="comboDrink"':(plateMode?' name="plateSide"':"");
 document.getElementById("sauceGrid").innerHTML=sauces.map((x,i)=>`<label class="sauceOpt"><input type="${inputType}"${inputGroup} value="${x.name}" data-price="${x.price}" onchange="toggleSauce(this)" ${i===0?"checked":""}><span>${x.name}${x.price?` · +${money(x.price)}`:""}${x.detail?`<small style="display:block;margin-top:4px;opacity:.75;font-size:.78rem">${x.detail}</small>`:""}</span></label>`).join("");
 document.getElementById("medallonRow").style.display="none";
 document.getElementById("modifierModal").classList.add("open");
}
function toggleSauce(input){
 const inputs=[...document.querySelectorAll("#sauceGrid input")];
 const noneValues=["Sin aderezo","Sin bebida"];
 if(noneValues.includes(input.value)&&input.checked){
   inputs.forEach(item=>{if(item!==input)item.checked=false});
 }else if(input.checked){
   const none=inputs.find(item=>noneValues.includes(item.value));
   if(none)none.checked=false;
 }
}
function closeModifier(){document.getElementById("modifierModal").classList.remove("open");pending=null}
function confirmModifier(){
 if(!pending)return;
 const selected=[...document.querySelectorAll("#sauceGrid input:checked")].map(input=>({
   name:input.value,
   price:Number(input.dataset.price||0)
 }));
 let mods=selected.map(item=>item.price?`${item.name} +${money(item.price)}`:item.name);
 let price=pending.price+selected.reduce((total,item)=>total+item.price,0);
 cart.push({name:pending.name,price,mods,qty:1});saveCart();closeModifier();
}
function count(){document.getElementById("count").textContent=cart.length}
let renderTimer;
function scheduleRender(){
 clearTimeout(renderTimer);
 renderTimer=setTimeout(render,120);
}
function promoMedia(x){
 if(!x.img)return "";
 const eager=x.n===1;
 const priority=eager?" fetchpriority=\"high\"":"";
 const image=`<img src="${x.img}" alt="" width="${eager?720:1024}" height="${eager?1042:1536}" loading="${eager?"eager":"lazy"}" decoding="${eager?"sync":"async"}"${priority}>`;
 return eager?`<picture><source srcset="./assets/generated/promo1-720-audit.avif" type="image/avif">${image}</picture>`:image;
}
function render(){
 const q=document.getElementById("search").value.toLowerCase().trim();
 let blocks=[];
 const pp=PROMOS.filter(x=>(x.name+" "+(x.desc||"")+" "+(x.label||"")+" "+(x.note||"")).toLowerCase().includes(q));
 if(pp.length){
   blocks.push(`<section id="sec-${slug("Promos")}" class="menuSection"><div class="sectionTitle"><h2>Promociones y combos</h2>${quickWhatsAppButton("Promociones y combos")}</div><div class="goldline"></div><p class="desc">Las promociones no incluyen bebidas. </p><div class="grid">${pp.map(x=>`<article class="card promo"><div class="pbg promo-bg-${x.id.slice(5)}">${promoMedia(x)}</div><div class="pcontent"><span class="pill">${x.label||`Promo ${x.n}`}</span><h3>${x.name}</h3>${x.desc?`<div class="desc">${x.desc}</div>`:""}${x.note?`<div class="desc">${x.note}</div>`:""}<div class="row"><span class="price">${money(x.price)}</span><button class="add" aria-label="Agregar al pedido" onclick="add('${x.name.replaceAll("'","\\'")}',${x.price},'Promos')">${x.cat===YEAR_MENU?"Agregar al carrito":"+"}</button></div></div></article>`).join("")}</div></section>`);
 }
 for(const cat of CATS.filter(c=>c!=="Promos")){
   let a=PRODUCTS.filter(x=>x.cat===cat && (cat===YEAR_MENU?yearMatches(x.name+" "+x.desc+" "+YEAR_MENU,q):(x.name+" "+x.desc).toLowerCase().includes(q)));
   a.sort((a,b)=>(a.price===null)-(b.price===null));
   if(!a.length)continue;
   blocks.push(`<section id="sec-${slug(cat)}" class="menuSection"><div class="sectionTitle"><h2>${cat==="Platos"?"Comidas al plato":cat==="Papas"?"Papas fritas":cat}</h2>${quickWhatsAppButton(cat)}</div><div class="goldline"></div>${cat===YEAR_MENU?yearMenuNotice():""}${cat==="Papas"?`<p class="desc"><strong>Importante:</strong> todos los gramajes corresponden al peso de las papas antes de freír.</p>`:""}<div class="grid">${a.map(x=>`<article class="card product">${x.img?`<div class="seasonFrame"><img class="seasonPhoto" src="${x.img}" alt="${x.name}" width="600" height="656" decoding="async"></div>`:""}<h3>${x.name}</h3><div class="desc">${x.desc||""}</div><div class="row">${x.price!==null?`<span class="price">${money(x.price)}</span>${x.cat==="Pizzas"&&!/al molde/i.test(x.name)?`<button class="halfBtn" onclick="addHalfPizza('${x.name.replaceAll("'","\\'")}',${x.price})">½ · ${money(halfPrice(x.price))}</button>`:""}<button class="add" aria-label="Agregar al pedido" onclick="add('${x.name.replaceAll("'","\\'")}',${x.price},'${x.cat.replaceAll("'","\\'")}')">${x.cat===YEAR_MENU?"Agregar al carrito":"+"}</button>`:`<span class="soon">CONSULTAR</span>`}</div></article>`).join("")}</div></section>`);
 }
 document.getElementById("content").innerHTML=blocks.sort((a,b)=>Number(b.includes('id="sec-'+slug(YEAR_MENU)+'"'))-Number(a.includes('id="sec-'+slug(YEAR_MENU)+'"'))).join("");
 buildBookPager();
 bindAddButtons();
}
function buildBookPager(){
 const pager=document.getElementById("bookPager"); if(!pager)return;
 const pages=[...document.querySelectorAll("#content>.menuSection")];
 pager.innerHTML=pages.map((p,i)=>`<button type="button" data-page="${i}" onclick="goBookPage(${i})" aria-label="Página ${i+1}">${i+1}</button>`).join("");
 pager.classList.toggle("show",document.body.classList.contains("bookMode"));
}
function goBookPage(i){
 const pages=[...document.querySelectorAll("#content>.menuSection")]; const page=pages[i]; if(!page)return;
 const content=document.getElementById("content");
 content.scrollTo({left:page.offsetLeft-content.offsetLeft,behavior:"smooth"});
 document.querySelectorAll("#bookPager button").forEach((b,n)=>b.classList.toggle("active",n===i));
}
function openCart(){
 const saucesNote=document.querySelector("#modal .sauces");
 if(saucesNote)saucesNote.textContent="Los aderezos y extras elegidos se detallan debajo de cada producto.";
 document.getElementById("modal").classList.add("open");renderCart();
}
function closeCart(){document.getElementById("modal").classList.remove("open")}
function changeQty(i,delta){
 if(!cart[i])return;
 cart[i].qty=(cart[i].qty||1)+delta;
 if(cart[i].qty<=0)cart.splice(i,1);
 saveCart();renderCart();
}
function cartTotal(){return cart.reduce((sum,x)=>sum+(x.price||0)*(x.qty||1),0)}
function renderCart(){
 const priceNote=document.getElementById("yearCartUpdate");
 if(priceNote)priceNote.hidden=!(yearCartUpdated&&cart.length);
 const el=document.getElementById("cartItems");
 if(!cart.length){el.innerHTML="<p>Tu pedido está vacío.</p>";updateOrderTotals();return}
 el.innerHTML=cart.map((x,i)=>`<div class="ci">
 <div style="flex:1"><b>${x.name}</b>${retiredItems.has(x.name)?"<small>Fuera de carta. Quitá este producto para continuar.</small>":""}${x.mods&&x.mods.length?`<small>${x.mods.join(" · ")}</small>`:""}</div>
 <div class="qtyCtl"><button onclick="changeQty(${i},-1)">−</button><strong>${x.qty||1}</strong><button onclick="changeQty(${i},1)">+</button></div>
 <span>${money((x.price||0)*(x.qty||1))}</span>
 <button class="remove" onclick="cart.splice(${i},1);saveCart();renderCart()">Quitar</button>
 </div>`).join("");
 updateOrderTotals();
}
function setDeliveryMode(mode){
 deliveryMode=mode;
 document.getElementById("btnDelivery").classList.toggle("active",mode==="delivery");
 document.getElementById("btnPickup").classList.toggle("active",mode==="pickup");
 document.getElementById("deliveryFields").classList.toggle("hidden",mode==="pickup");
 updateOrderTotals();
}
function selectZone(btn,name,cost){
 shippingZone=name;shippingCost=cost;
 document.querySelectorAll(".zoneBtn").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
 document.getElementById("shippingText").textContent=cost==null?"A confirmar":money(cost);
 updateOrderTotals();
}
function toggleChange(){document.getElementById("changeField").classList.toggle("hidden",document.getElementById("payment").value!=="Efectivo")}
function updateOrderTotals(){
 const subtotal=cartTotal(),ship=deliveryMode==="delivery"&&shippingCost!=null?shippingCost:0;
 const a=document.getElementById("orderSubtotal"),b=document.getElementById("grandTotal");
 if(a)a.textContent=money(subtotal);if(b)b.textContent=money(subtotal+ship);
}
function shareGPS(){
 const st=document.getElementById("gpsStatus");
 if(!window.isSecureContext){st.textContent="Para compartir ubicación abrí la página publicada con HTTPS.";return}
 if(!navigator.geolocation){st.textContent="Tu navegador no permite compartir ubicación.";return}
 st.textContent="Buscando ubicación…";
 navigator.geolocation.getCurrentPosition(pos=>{
  const lat=pos.coords.latitude.toFixed(6),lon=pos.coords.longitude.toFixed(6);
  gpsLink=`https://maps.google.com/?q=${lat},${lon}`;
  st.innerHTML=`✓ Ubicación lista · <a href="${gpsLink}" target="_blank">ver mapa</a>`;
 },err=>{st.textContent=err.code===1?"Permiso rechazado. Escribí dirección y referencia.":"No pudimos obtener la ubicación.";},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
}
function sendWA(){
 const err=document.getElementById("formError");err.classList.remove("show");err.textContent="";
 if(cart.some(i=>retiredItems.has(i.name))){err.textContent="Quitá los productos que ya no están en la carta antes de enviar el pedido.";err.classList.add("show");return}
 if(!cart.length){err.textContent="Agregá al menos un producto.";err.classList.add("show");return}
 const name=document.getElementById("customerName").value.trim(),phone=document.getElementById("customerPhone").value.trim(),address=document.getElementById("customerAddress").value.trim(),barrio=document.getElementById("customerBarrio").value.trim(),ref=document.getElementById("customerRef").value.trim(),payment=document.getElementById("payment").value,change=document.getElementById("changeFor").value.trim(),note=document.getElementById("orderNote").value.trim();
 const errors=[];if(!name)errors.push("Ingresá tu nombre.");if(!phone)errors.push("Ingresá un teléfono.");if(deliveryMode==="delivery"&&!address)errors.push("Ingresá la dirección de entrega.");if(!payment)errors.push("Elegí la forma de pago.");
 if(errors.length){err.innerHTML=errors.join("<br>");err.classList.add("show");return}
 const lines=cart.map(x=>`• ${x.qty||1} × ${x.name}${x.mods&&x.mods.length?` [${x.mods.join(", ")}]`:""} · ${money((x.price||0)*(x.qty||1))}`);
 const subtotal=cartTotal(),ship=deliveryMode==="delivery"&&shippingCost!=null?shippingCost:0;
 const parts=["🟡 *PEDIDO CONSUMA*","",...lines,"",`*Subtotal:* ${money(subtotal)}`];
 if(deliveryMode==="delivery"){parts.push(`*Envío:* ${shippingCost==null?"A confirmar":money(shippingCost)} · ${shippingZone}`,`*Total estimado:* ${money(subtotal+ship)}`)}else parts.push("*Retiro en el local*");
 parts.push("",`*Nombre:* ${name}`,`*Teléfono:* ${phone}`);
 if(deliveryMode==="delivery"){parts.push(`*Dirección:* ${address}`);if(barrio)parts.push(`*Barrio/Zona:* ${barrio}`);if(ref)parts.push(`*Referencia:* ${ref}`);if(gpsLink)parts.push(`*Ubicación:* ${gpsLink}`)}
 parts.push(`*Pago:* ${payment}${payment==="Efectivo"&&change?` · paga con ${change}`:""}`);if(note)parts.push(`*Aclaraciones:* ${note}`);
 const waUrl="https://wa.me/542664576554?text="+encodeURIComponent(parts.join("\n"));
 const waWin=window.open(waUrl,"_blank","noopener,noreferrer");
 if(!waWin){ window.location.href=waUrl; }
}
function tick(){let d=new Date();document.getElementById("time").textContent=d.toLocaleTimeString("es-AR",{hour12:false});let h=d.getHours();document.getElementById("status").textContent=(h>=9)?"ABIERTO":"CERRADO"}

function bindAddButtons(){
 document.querySelectorAll("button.add").forEach(button=>{
   button.removeAttribute("onclick");
   button.onclick=()=>{
     const card=button.closest("article.card");
     const itemName=card?.querySelector("h3")?.textContent?.trim()||"";
     const isPromo=Boolean(card?.classList.contains("promo"));
     const item=(isPromo?PROMOS:PRODUCTS).find(x=>x.name===itemName);
     if(item)add(item.name,item.price,isPromo?"Promos":item.cat);
   };
 });
}
function bindModifierControls(){
 const closeButton=document.querySelector("#modifierModal .xclose");
 if(closeButton){
   closeButton.removeAttribute("onclick");
   closeButton.onclick=closeModifier;
 }
 const confirmButton=document.querySelector("#modifierModal .checkout");
 if(confirmButton){
   confirmButton.removeAttribute("onclick");
   confirmButton.onclick=confirmModifier;
 }
 const sauceGrid=document.getElementById("sauceGrid");
 if(sauceGrid){
   sauceGrid.onchange=event=>{
     const input=event.target;
     if(input instanceof HTMLInputElement)toggleSauce(input);
   };
 }
}

cart=cart.map(x=>({...x,qty:x.qty||1,mods:x.mods||[]}));
nav();render();bindModifierControls();count();tick();setInterval(tick,1000);


/* ---- original runtime block ---- */

(function(){
  function moneyAR(n){return "$"+Number(n||0).toLocaleString("es-AR")}
  function findSearch(){
    return document.getElementById("search") ||
      document.querySelector('input[type="search"]') ||
      document.querySelector('input[placeholder*="Buscar" i]');
  }
  function sectionFor(name){
    const els=[...document.querySelectorAll("section,[id^='sec-']")];
    return els.find(el=>{
      const t=(el.id+" "+(el.querySelector("h1,h2,h3")?.textContent||"")).toLowerCase();
      return t.includes(name.toLowerCase());
    });
  }
  function go(name){
    const el=sectionFor(name);
    if(!el)return;
    if(document.body.classList.contains("bookMode")) el.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"});
    else el.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function buildQuick(){
    if(document.querySelector(".premiumQuick")) return;
    const names=[...(yearPhase?[YEAR_MENU]:[]),"Promos","Hamburguesas","Pizzas","Papas","Sándwiches","Lomos","Comidas al plato","Milanesas","Empanadas","Bebidas"];
    const nav=document.createElement("nav");
    nav.className="premiumQuick";
    nav.setAttribute("aria-label","Accesos rápidos");
    names.forEach((n,i)=>{
      const b=document.createElement("button");
      b.type="button"; b.textContent=n;
      if(i===0)b.classList.add("active");
      b.onclick=()=>{[...nav.children].forEach(x=>x.classList.remove("active"));b.classList.add("active");go(n)};
      nav.appendChild(b);
    });
    const anchor=document.querySelector("main")||document.querySelector(".wrap")||document.body.firstElementChild;
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(nav,anchor);
  }
  function enhanceSearch(){
    const q=findSearch(); if(!q)return;
    q.setAttribute("autocomplete","off");
    q.setAttribute("enterkeyhint","search");
    q.setAttribute("aria-label","Buscar productos");
    if(!q.parentElement.querySelector(".premiumSearchInfo")){
      const info=document.createElement("div");info.className="premiumSearchInfo";info.setAttribute("aria-live","polite");
      q.parentElement.appendChild(info);
      const update=()=>{
        const term=q.value.trim();
        info.textContent=term?("Buscando: “"+term+"”"):"";
      };
      q.addEventListener("input",update,{passive:true});
    }
  }
  function backTop(){
    if(document.querySelector(".premiumTopBtn"))return;
    const b=document.createElement("button");b.className="premiumTopBtn";b.type="button";
    b.innerHTML="↑";b.title="Volver arriba";b.setAttribute("aria-label","Volver arriba");
    b.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
    document.body.appendChild(b);
    addEventListener("scroll",()=>b.classList.toggle("show",scrollY>700),{passive:true});
  }
  function cartAccessibility(){
    document.querySelectorAll("button").forEach(b=>{
      if(!b.getAttribute("aria-label") && b.textContent.trim()==="+") b.setAttribute("aria-label","Agregar");
      if(!b.getAttribute("aria-label") && b.textContent.trim()==="−") b.setAttribute("aria-label","Restar");
    });
  }
  function init(){
    buildQuick();enhanceSearch();backTop();cartAccessibility();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();
})();


/* Auditoría 2026-09-09: se retiró el ajuste JS de viewport.
   CSS ya usa unidades dvh y los controles nativos ya son accesibles por teclado. */


/* ---- original runtime block ---- */

(function(){
 let savedY=0;
 function lock(){
   if(document.body.classList.contains("modal-open")) return;
   savedY=window.scrollY||document.documentElement.scrollTop||0;
   document.body.style.top=(-savedY)+"px";
   document.body.classList.add("modal-open");
 }
 function unlock(){
   if(!document.body.classList.contains("modal-open")) return;
   document.body.classList.remove("modal-open");
   document.body.style.top="";
   window.scrollTo(0,savedY);
 }
 function visible(el){
   if(!el)return false;
   const cs=getComputedStyle(el);
   return cs.display!=="none" && cs.visibility!=="hidden" && !el.hidden &&
          (el.classList.contains("show")||el.classList.contains("open")||el.getAttribute("aria-hidden")==="false");
 }
 const ids=["modifierModal","cartModal"];
 function sync(){
   const any=ids.some(id=>visible(document.getElementById(id)));
   any?lock():unlock();
 }
 const obs=new MutationObserver(sync);
 ids.forEach(id=>{
   const el=document.getElementById(id);
   if(el)obs.observe(el,{attributes:true,attributeFilter:["class","style","hidden","aria-hidden"]});
 });
 document.addEventListener("click",()=>setTimeout(sync,0),true);
 document.addEventListener("keydown",e=>{
   if(e.key==="Escape")setTimeout(sync,0);
 });
 sync();
})();


/* ---- original runtime block ---- */

(function(){
 function fixCart(){
   const modal=document.getElementById('cartModal');
   if(!modal)return;
   const nodes=modal.querySelectorAll('*');
   nodes.forEach(el=>{
     if(el.closest('button')) return;
     const cs=getComputedStyle(el);
     const c=cs.color.match(/\d+/g);
     if(!c || c.length<3) return;
     const r=+c[0],g=+c[1],b=+c[2],a=c[3]===undefined?1:+c[3];
     /* sólo corrige texto extremadamente claro dentro del carrito */
     if(a < .65 || (r>205 && g>205 && b>205)){
       el.style.setProperty('color','#111','important');
       el.style.setProperty('-webkit-text-fill-color','#111','important');
       el.style.setProperty('opacity','1','important');
     }
   });
 }
 const m=document.getElementById('cartModal');
 if(m){
   new MutationObserver(()=>requestAnimationFrame(fixCart))
     .observe(m,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});
 }
 document.addEventListener('click',()=>setTimeout(fixCart,20),true);
 fixCart();
})();


/* ---- original runtime block ---- */

(function(){
 function forceBlack(){
   const root=document.querySelector('#cartModal #cartItems')||document.getElementById('cartModal');
   if(!root)return;
   root.querySelectorAll('*').forEach(el=>{
     if(el.matches('button') || el.closest('button')) return;
     if(el.children.length===0 && el.textContent.trim()){
       el.style.setProperty('color','#000','important');
       el.style.setProperty('-webkit-text-fill-color','#000','important');
       el.style.setProperty('opacity','1','important');
       el.style.setProperty('filter','none','important');
     }
   });
 }
 const modal=document.getElementById('cartModal');
 if(modal){
   new MutationObserver(forceBlack).observe(modal,{subtree:true,childList:true,characterData:true});
 }
 document.addEventListener('click',()=>setTimeout(forceBlack,0),true);
 setInterval(forceBlack,700);
 forceBlack();
})();


/* ---- original runtime block ---- */

(function(){
  function paint(){
    var modal=document.getElementById('cartModal');
    if(!modal) return;
    var root=modal.querySelector('#cartItems')||modal;
    root.querySelectorAll('*').forEach(function(el){
      if(el.closest('button')) return;
      if(el.textContent && el.textContent.trim() && el.children.length===0){
        el.style.setProperty('color','#111','important');
        el.style.setProperty('-webkit-text-fill-color','#111','important');
        el.style.setProperty('opacity','1','important');
        el.style.setProperty('filter','none','important');
      }
    });
    modal.querySelectorAll('[class*="subtotal"],[id*="subtotal"]').forEach(function(el){
      el.style.setProperty('background','#E4B72E','important');
      el.style.setProperty('color','#090909','important');
      el.style.setProperty('-webkit-text-fill-color','#090909','important');
      el.querySelectorAll('*').forEach(function(x){
        x.style.setProperty('color','#090909','important');
        x.style.setProperty('-webkit-text-fill-color','#090909','important');
        x.style.setProperty('opacity','1','important');
      });
    });
  }
  var modal=document.getElementById('cartModal');
  if(modal) new MutationObserver(function(){requestAnimationFrame(paint)}).observe(modal,{subtree:true,childList:true,attributes:true});
  document.addEventListener('click',function(){setTimeout(paint,10)},true);
  paint();
})();


/* ---- original runtime block ---- */

(function(){
 function forceCartContrast(){
   var modal=document.getElementById('modal');
   if(!modal)return;
   modal.querySelectorAll('#cartItems .ci').forEach(function(row){
     row.style.setProperty('opacity','1','important');
     var name=row.querySelector('div:first-child b');
     var price=row.querySelector(':scope > span');
     var qty=row.querySelector('.qtyCtl strong');
     [name,price,qty].forEach(function(el){
       if(el){
         el.style.setProperty('color','#050505','important');
         el.style.setProperty('-webkit-text-fill-color','#050505','important');
         el.style.setProperty('opacity','1','important');
       }
     });
     row.querySelectorAll('small').forEach(function(el){
       el.style.setProperty('color','#3E3A34','important');
       el.style.setProperty('-webkit-text-fill-color','#3E3A34','important');
       el.style.setProperty('opacity','1','important');
     });
   });
   var sub=document.getElementById('orderSubtotal');
   if(sub){
     sub.style.setProperty('color','#050505','important');
     sub.style.setProperty('-webkit-text-fill-color','#050505','important');
     sub.style.setProperty('opacity','1','important');
   }
 }
 var target=document.getElementById('modal');
 if(target)new MutationObserver(forceCartContrast).observe(target,{subtree:true,childList:true,characterData:true});
 document.addEventListener('click',function(){setTimeout(forceCartContrast,0)},true);
 forceCartContrast();
})();
