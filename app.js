const $ = (s) => document.querySelector(s);
const money = n => `S/ ${Number(n).toFixed(2)}`;
const load = (key, fallback) => { try { const v=localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
let products = load("mini_products", window.DEFAULT_PRODUCTS);
let cart = load("mini_cart", []);
let orders = load("mini_orders", []);
let role = load("mini_role", "Cliente");
let cameraStream = null;
const save = () => { localStorage.setItem("mini_products",JSON.stringify(products));localStorage.setItem("mini_cart",JSON.stringify(cart));localStorage.setItem("mini_orders",JSON.stringify(orders));localStorage.setItem("mini_role",JSON.stringify(role)); };
const toast = msg => { const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300); };
const productById = id => products.find(p=>p.id===Number(id));
function showView(view){
  if(view==="admin" && role!=="Administrador"){toast("Cambia al rol Administrador para ingresar.");return;}
  document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
  const target=$("#view-"+view); if(target) target.classList.remove("hidden");
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  if(view==="cart") renderCart(); if(view==="admin") renderAdmin(); if(view==="history") renderHistory(); if(view==="products") renderProducts();
  if(view==="checkout") $("#checkoutTotal").textContent=money(cartTotal());
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b){e.preventDefault();showView(b.dataset.view);}});
function renderProductCard(p){return `<article class="product-card"><div class="product-art">${p.icon||"🛒"}</div><h3>${escapeHtml(p.name)}</h3><div class="product-meta">${escapeHtml(p.category)} · Código ${escapeHtml(p.code)}</div><div class="product-bottom"><span class="price">${money(p.price)}</span><span class="stock">${p.stock>0?`Stock: ${p.stock}`:"Agotado"}</span></div><button class="btn btn-primary btn-block" ${p.stock<1?"disabled":""} onclick="addToCart(${p.id})">Agregar al carrito</button></article>`;}
function renderProducts(){
 const q=($("#productSearch")?.value||"").toLowerCase(),cat=$("#categoryFilter")?.value||"Todos";
 const list=products.filter(p=>(p.name.toLowerCase().includes(q)||p.code.includes(q))&&(cat==="Todos"||p.category===cat));
 $("#allProducts").innerHTML=list.length?list.map(renderProductCard).join():"<p class='muted'>No se encontraron productos.</p>";
}
function renderHome(){ $("#featuredProducts").innerHTML=products.slice(0,4).map(renderProductCard).join(); }
function addToCart(id){const p=productById(id);if(!p||p.stock<1){toast("Producto sin stock.");return;}const item=cart.find(x=>x.id===p.id);if(item){if(item.qty>=p.stock){toast("No hay más unidades disponibles.");return;}item.qty++;}else cart.push({id:p.id,qty:1});save();updateCartCount();toast("Producto agregado al carrito.");}
function cartTotal(){return cart.reduce((sum,i)=>{const p=productById(i.id);return sum+(p?p.price*i.qty:0);},0);}
function updateCartCount(){$("#cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);}
function renderCart(){
 const box=$("#cartItems");
 if(!cart.length){box.innerHTML="<div style='text-align:center;padding:35px 10px'><div style='font-size:42px'>🛒</div><h3>Tu carrito está vacío</h3><p class='muted'>Agrega productos desde el catálogo para comenzar.</p><button class='btn btn-primary' data-view='products'>Ver productos</button></div>";}
 else box.innerHTML=cart.map(i=>{const p=productById(i.id);if(!p)return "";return `<div class="cart-row"><div class="mini-art">${p.icon||"🛒"}</div><div><h3>${escapeHtml(p.name)}</h3><small>${money(p.price)} por unidad</small></div><div class="qty-control"><button onclick="changeQty(${p.id},-1)">−</button><b>${i.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div><span class="price">${money(p.price*i.qty)}</span></div>`;}).join();
 $("#subtotal").textContent=money(cartTotal());$("#cartTotal").textContent=money(cartTotal());
}
function changeQty(id,delta){const i=cart.find(x=>x.id===id),p=productById(id);if(!i||!p)return;i.qty+=delta;if(i.qty<1)cart=cart.filter(x=>x.id!==id);else if(i.qty>p.stock){i.qty=p.stock;toast("Stock máximo alcanzado.");}save();updateCartCount();renderCart();}
$("#goCheckout").addEventListener("click",()=>{if(!cart.length){toast("Tu carrito está vacío.");return;}showView("checkout");});
$("#confirmPayment").addEventListener("click",()=>{
 if(!cart.length){toast("No hay productos en el carrito.");showView("products");return;}
 for(const i of cart){const p=productById(i.id);if(!p||p.stock<i.qty){toast("Stock insuficiente para completar la compra.");showView("cart");return;}}
 const method=document.querySelector('input[name="payment"]:checked').value;
 const order={number:String(Date.now()).slice(-8),date:new Date().toLocaleString("es-PE"),items:cart.map(i=>({name:productById(i.id).name,qty:i.qty,price:productById(i.id).price})),total:cartTotal(),method};
 cart.forEach(i=>productById(i.id).stock-=i.qty);orders.unshift(order);cart=[];save();updateCartCount();renderReceipt(order);showView("success");
});
function renderReceipt(o){$("#receipt").innerHTML=`<div><strong>MINIMARKET+</strong><br>Comprobante de compra de demostración</div><hr><div>Número de venta: <b>#${o.number}</b><br>Fecha: ${o.date}<br>Método: ${o.method}</div><hr>${o.items.map(i=>`${escapeHtml(i.name)} × ${i.qty} <span style="float:right">${money(i.price*i.qty)}</span>`).join("<br>")}<hr><strong>TOTAL <span style="float:right">${money(o.total)}</span></strong>`;}
$("#newPurchase").addEventListener("click",()=>{renderHome();showView("home");});
$("#printReceipt").addEventListener("click",()=>window.print());
function renderHistory(){const box=$("#historyList");box.innerHTML=orders.length?`<div class="table-wrap"><table><thead><tr><th>N.º de venta</th><th>Fecha</th><th>Método</th><th>Total</th></tr></thead><tbody>${orders.map(o=>`<tr><td>#${o.number}</td><td>${o.date}</td><td>${o.method}</td><td><b>${money(o.total)}</b></td></tr>`).join("")}</tbody></table></div>`:"<p class='muted'>Todavía no tienes compras registradas.</p>";}
function renderAdmin(){
 $("#statProducts").textContent=products.length;$("#statStock").textContent=products.reduce((s,p)=>s+p.stock,0);$("#statSales").textContent=orders.length;$("#statRevenue").textContent=money(orders.reduce((s,o)=>s+o.total,0));
 $("#adminProducts").innerHTML=products.map(p=>`<tr><td><b>${escapeHtml(p.name)}</b></td><td>${p.code}</td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><button class="action-btn" onclick="editProduct(${p.id})">Editar</button><button class="action-btn danger" onclick="deleteProduct(${p.id})">Eliminar</button></td></tr>`).join("");
}
function openModal(p=null){$("#productForm").reset();$("#editId").value=p?.id||"";$("#modalTitle").textContent=p?"Editar producto":"Nuevo producto";if(p){$("#formName").value=p.name;$("#formCode").value=p.code;$("#formCategory").value=p.category;$("#formPrice").value=p.price;$("#formStock").value=p.stock;}$("#productModal").classList.remove("hidden");}
window.editProduct=id=>openModal(productById(id));
window.deleteProduct=id=>{if(!confirm("¿Eliminar este producto del catálogo?"))return;products=products.filter(p=>p.id!==id);cart=cart.filter(i=>i.id!==id);save();renderAdmin();updateCartCount();toast("Producto eliminado.");};
$("#addProductBtn").addEventListener("click",()=>openModal());$("#closeModal").addEventListener("click",()=>$("#productModal").classList.add("hidden"));
$("#productForm").addEventListener("submit",e=>{e.preventDefault();const id=$("#editId").value;const data={name:$("#formName").value.trim(),code:$("#formCode").value.trim(),category:$("#formCategory").value,price:Number($("#formPrice").value),stock:Number($("#formStock").value),icon:"🛒"};if(products.some(p=>p.code===data.code&&p.id!==Number(id))){toast("Ese código ya está registrado.");return;}if(id){Object.assign(productById(id),data);}else{products.push({id:Date.now(),...data});}save();$("#productModal").classList.add("hidden");renderAdmin();renderHome();toast("Producto guardado correctamente.");});
$("#productSearch").addEventListener("input",renderProducts);$("#categoryFilter").addEventListener("change",renderProducts);
$("#scanForm").addEventListener("submit",e=>{e.preventDefault();findScannedProduct($("#scanCode").value.trim());});
function findScannedProduct(code){const p=products.find(x=>x.code.toLowerCase()===code.toLowerCase());const result=$("#scanResult");if(!p){result.innerHTML="<b>No encontramos ese producto.</b><br>Verifica el código e inténtalo nuevamente.";return;}result.innerHTML=`<div style="display:flex;gap:12px;align-items:center"><div style="font-size:35px">${p.icon||"🛒"}</div><div><b>${escapeHtml(p.name)}</b><br>${money(p.price)} · Stock: ${p.stock}</div></div><button class="btn btn-primary btn-block" ${p.stock<1?"disabled":""} onclick="addToCart(${p.id})">Agregar al carrito</button>`;}
$("#switchRole").addEventListener("click",()=>{role=role==="Cliente"?"Administrador":"Cliente";save();updateRole();showView(role==="Administrador"?"admin":"home");toast(`Ingresaste como ${role}.`);});
function updateRole(){$("#userBadge").textContent=role;$("#adminNav").classList.toggle("hidden",role!=="Administrador");$("#switchRole").textContent=role==="Cliente"?"Cambiar a administrador":"Cambiar a cliente";}
$("#startCamera").addEventListener("click",async()=>{
 if(!navigator.mediaDevices?.getUserMedia){toast("Tu navegador no permite activar la cámara.");return;}
 try{cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});const v=$("#cameraVideo");v.srcObject=cameraStream;v.classList.remove("hidden");await v.play();$("#startCamera").classList.add("hidden");$("#stopCamera").classList.remove("hidden");if("BarcodeDetector" in window){const detector=new BarcodeDetector({formats:["qr_code","ean_13","code_128"]});const scan=async()=>{if(!cameraStream)return;try{const codes=await detector.detect(v);if(codes.length){$("#scanCode").value=codes[0].rawValue;findScannedProduct(codes[0].rawValue);stopCamera();return;}}catch{}requestAnimationFrame(scan);};scan();}else toast("Cámara activa. Ingresa el código manualmente si no se detecta automáticamente.");}catch{toast("No se pudo acceder a la cámara. Revisa los permisos.");}
});
function stopCamera(){if(cameraStream)cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null;$("#cameraVideo").classList.add("hidden");$("#startCamera").classList.remove("hidden");$("#stopCamera").classList.add("hidden");}
$("#stopCamera").addEventListener("click",stopCamera);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.addEventListener("beforeunload",stopCamera);
updateRole();updateCartCount();renderHome();showView("home");