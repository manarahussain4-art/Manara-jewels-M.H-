const cart = [];
const count = document.getElementById('cart-count');
const panel = document.getElementById('cart-panel');
const backdrop = document.getElementById('cart-backdrop');
const items = document.getElementById('cart-items');
function renderCart(){
  count.textContent = cart.length;
  if(!cart.length){items.innerHTML='<p class="empty-cart">Your bag is waiting for something beautiful.</p>';return;}
  items.innerHTML = cart.map((name,index)=>`<div class="cart-row"><span>${name}</span><button data-remove="${index}" aria-label="Remove ${name}">Remove ×</button></div>`).join('');
}
function openCart(){panel.classList.add('open');backdrop.classList.add('show');panel.setAttribute('aria-hidden','false');}
function closeCart(){panel.classList.remove('open');backdrop.classList.remove('show');panel.setAttribute('aria-hidden','true');}
document.querySelectorAll('.add-cart').forEach(button=>button.addEventListener('click',()=>{cart.push(button.dataset.product);renderCart();openCart();}));
document.querySelector('.cart-trigger').addEventListener('click',openCart);
document.getElementById('close-cart').addEventListener('click',closeCart);
backdrop.addEventListener('click',closeCart);
items.addEventListener('click',event=>{const button=event.target.closest('[data-remove]');if(button){cart.splice(Number(button.dataset.remove),1);renderCart();}});
document.getElementById('checkout').addEventListener('click',()=>{if(!cart.length){alert('Your bag is empty. Add a piece first.');return;}const message='Hello MH, I would like to enquire about: '+cart.join(', ');window.open('https://wa.me/923XXXXXXXXX?text='+encodeURIComponent(message),'_blank');});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('show'));
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>document.querySelector('.nav').classList.remove('show')));
document.getElementById('year').textContent=new Date().getFullYear();
renderCart();
