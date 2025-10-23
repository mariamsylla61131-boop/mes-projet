// Cart logic (localStorage)
const CART_KEY = 'mariam_shop_cart';
function getCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch(e){return[]} }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); }
function updateCartCount(){
  const count = getCart().length;
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}
// Add item
function addToCart(name, price){
  const cart = getCart();
  cart.push({name, price});
  saveCart(cart);
  alert(`${name} ajouté au panier.`);
}
// Clear cart
function clearCart(){ saveCart([]); renderCart(); }
// Remove one
function removeFromCart(index){
  const cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
  renderCart();
}
// Render on cart page
function renderCart(){
  const wrap = document.getElementById('cart-items');
  if(!wrap) return;
  const cart = getCart();
  if(cart.length===0){ wrap.innerHTML = '<div class="empty">Votre panier est vide.</div>'; document.getElementById('cart-total').textContent = '0'; return; }
  let html='';
  let total=0;
  cart.forEach((item,i)=>{
    total += Number(item.price)||0;
    html += `<div class="cart-item"><div>${item.name}</div><div>${item.price} 000 GNF</div><button onclick="removeFromCart(${i})">Retirer</button></div>`;
  });
  wrap.innerHTML = html;
  const totalEl = document.getElementById('cart-total');
  if(totalEl) totalEl.textContent = total.toString();
}
// Forms (demo)
document.addEventListener('DOMContentLoaded', ()=>{
  updateCartCount();
  renderCart();
  const res = document.getElementById('reservation-form');
  if(res){ res.addEventListener('submit', e=>{ e.preventDefault(); alert('Réservation envoyée !'); res.reset(); }); }
  const ct = document.getElementById('contact-form');
  if(ct){ ct.addEventListener('submit', e=>{ e.preventDefault(); alert('Message envoyé !'); ct.reset(); }); }
});
