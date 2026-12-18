/* CONFIGURAÇÃO PRINCIPAL — altere o telefone para o WhatsApp real da loja. */
const WHATSAPP_NUMBER = "5521999999999"; // Código do país + DDD + número, somente dígitos.
const ASSET = name => `assets/images/${name}`;
const PRODUCTS = window.VELLORA_PRODUCTS;
let activeProduct = null, activeImageIndex = 0, selectedColor = "", selectedFinish = "", quantity = 1;

const categories = [
 {name:"Sala de Estar",key:"Sala",image:ASSET("sofa.jpg")},
 {name:"Quarto",key:"Quarto",image:ASSET("bedroom.jpg")},
 {name:"Sala de Jantar",key:"Jantar",image:ASSET("dining.jpg")},
 {name:"Cozinha",key:"Cozinha",image:ASSET("kitchen.jpg")},
 {name:"Poltronas",key:"Poltrona",image:ASSET("armchair.jpg")},
 {name:"Decoração",key:"Decoração",image:ASSET("decor.jpg")},
 {name:"Área Externa",key:"Externa",image:ASSET("dining.jpg")}
];
const brl = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const wa = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
function generalWhatsApp(){window.open(wa("Olá! Conheci a Vellora Móveis pelo site e gostaria de receber atendimento e solicitar um orçamento."),"_blank","noopener");}
function renderCategories(){document.getElementById("categoryList").innerHTML=categories.map(c=>`<button class="category" onclick="filterProducts('${c.key}');document.getElementById('produtos').scrollIntoView({behavior:'smooth'})"><img src="${c.image}" alt="${c.name}" loading="lazy"><span>${c.name}</span></button>`).join("");}
function productCard(p){return `<article class="product-card" onclick="openProduct(${p.id})"><div class="product-photo"><img src="${ASSET(p.images[0])}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><h3>${p.name}</h3><div class="product-bottom"><div><span class="price-caption">A partir de</span><span class="price">${brl(p.price)}</span></div><button class="round-arrow" aria-label="Ver produto">➜</button></div><button class="quote-mini" onclick="event.stopPropagation();quickWhatsApp(${p.id})">◉ Comprar pelo WhatsApp</button></div></article>`;}
function renderProducts(list=PRODUCTS,target="productGrid"){document.getElementById(target).innerHTML=list.map(productCard).join("")||"<p>Nenhum produto encontrado.</p>";}
function filterProducts(key){const list=key==="Todos"?PRODUCTS:PRODUCTS.filter(p=>p.category.toLowerCase().includes(key.toLowerCase())||key.toLowerCase().includes(p.category.toLowerCase()));renderProducts(list);}
function searchProducts(term){const t=term.toLowerCase().trim();renderProducts(PRODUCTS.filter(p=>(p.name+" "+p.category+" "+p.tag).toLowerCase().includes(t)));}
function quickWhatsApp(id){const p=PRODUCTS.find(x=>x.id===id);window.open(wa(`Olá! Tenho interesse em ${p.name}, com preço de referência de ${brl(p.price)}. Gostaria de confirmar disponibilidade e condições.`),"_blank","noopener");}
function showHome(){document.body.classList.remove("product-open");document.getElementById("homeView").classList.remove("hidden");document.getElementById("productView").classList.remove("active");window.scrollTo({top:0,behavior:"smooth"});}
function openProduct(id){activeProduct=PRODUCTS.find(p=>p.id===id);if(!activeProduct)return;document.body.classList.add("product-open");activeImageIndex=0;quantity=1;selectedColor=activeProduct.colors[0]||"A combinar";selectedFinish=activeProduct.finishes[0]||"A combinar";document.getElementById("homeView").classList.add("hidden");document.getElementById("productView").classList.add("active");document.getElementById("crumbCategory").textContent=activeProduct.category;document.getElementById("crumbProduct").textContent=activeProduct.name;document.getElementById("detailCategory").textContent=activeProduct.category+" · "+activeProduct.tag;document.getElementById("detailTitle").textContent=activeProduct.name;document.getElementById("detailPrice").textContent=brl(activeProduct.price);document.getElementById("detailDescription").textContent=activeProduct.description;document.getElementById("detailDimensions").textContent=activeProduct.dimensions;document.getElementById("quantity").textContent=quantity;renderGallery();renderOptions();renderProducts(PRODUCTS.filter(p=>p.id!==id).slice(0,4),"relatedGrid");window.scrollTo({top:0,behavior:"smooth"});}
function renderGallery(){const p=activeProduct;document.getElementById("mainPhoto").src=ASSET(p.images[activeImageIndex]);document.getElementById("mainPhoto").alt=p.name+" - Foto "+(activeImageIndex+1);document.getElementById("thumbs").innerHTML=p.images.map((img,i)=>`<button class="thumb ${i===activeImageIndex?"active":""}" onclick="selectPhoto(${i})"><img src="${ASSET(img)}" alt="${p.name} - miniatura ${i+1}"></button>`).join("");}
function selectPhoto(i){activeImageIndex=i;renderGallery();}
function changePhoto(delta){activeImageIndex=(activeImageIndex+delta+activeProduct.images.length)%activeProduct.images.length;renderGallery();}
function renderOptions(){document.getElementById("selectedColor").textContent=selectedColor;document.getElementById("selectedFinish").textContent=selectedFinish;document.getElementById("colorOptions").innerHTML=activeProduct.colors.map(c=>`<button class="swatch ${c===selectedColor?"active":""}" onclick="chooseOption('color','${c.replace(/'/g,"\\'")}')">${c}</button>`).join("");document.getElementById("finishOptions").innerHTML=activeProduct.finishes.map(f=>`<button class="swatch ${f===selectedFinish?"active":""}" onclick="chooseOption('finish','${f.replace(/'/g,"\\'")}')">${f}</button>`).join("");}
function chooseOption(type,value){if(type==="color")selectedColor=value;else selectedFinish=value;renderOptions();}
function changeQty(delta){quantity=Math.max(1,Math.min(20,quantity+delta));document.getElementById("quantity").textContent=quantity;}
function buyProduct(){const p=activeProduct;const msg=`Olá! Quero continuar a compra pelo WhatsApp.\nProduto: ${p.name}\nPreço de referência: ${brl(p.price)}\nCor: ${selectedColor}\nAcabamento: ${selectedFinish}\nQuantidade: ${quantity}\nGostaria de confirmar disponibilidade, frete, prazo e formas de pagamento.`;window.open(wa(msg),"_blank","noopener");}
document.getElementById("year").textContent=new Date().getFullYear();renderCategories();renderProducts();
