class CartItems extends HTMLElement{constructor(){super();this.cartCountDown=document.getElementById(`CartCountdown-${this.dataset.section}`)
this.giftCardElement=document.getElementById('is-a-gift')
this.giftCardButton=document.getElementById('cart-gift-wrapping')
this.removeButtons=document.querySelectorAll('[data-cart-remove]')
this.toCheckoutButton=document.getElementById('cart-checkout')
this.minimumOrderQuantity=Number(this.dataset.minimumOrderQuantity)||0
this.currentItemCount=Number(this.dataset.itemCount)||0
this.couponCodeInput=document.getElementById('cart-coupon-code')
this.cartNoteInput=document.getElementById('cart-note')
this.checkTerms=document.getElementById('cart_conditions')
this.handleCartUpdateBound=this.handleCartUpdate.bind(this)
document.addEventListener('cart-update',this.handleCartUpdateBound)
this.toCheckoutButton?.addEventListener('click',this.handleToCheckoutPage.bind(this))
this.initToCheckoutButtonDisabling()
this.initCartCountdown()
if(this.giftCardElement)this.initGiftCardElement()
this.initGiftCardManipulation()}
initGiftCardElement(){const isChecked=this.giftCardButton?.dataset.isChecked
if(isChecked==='true'){const variantId=this.giftCardButton?.dataset.giftId
const giftCardRemoveButton=document.querySelector(`[data-cart-remove-id="${variantId}"]`)
const giftCardQuantityInput=document.querySelector(`[data-cart-quantity-id="${variantId}"]`)
this.giftCardElement.style.display='none'
giftCardRemoveButton?.addEventListener('click',()=>{this.giftCardButton.dataset.isChecked='false'})
giftCardQuantityInput?.addEventListener('change',(e)=>{const value=Number(e.target.value)
if(value<=0){this.giftCardButton.dataset.isChecked='false'}})}else{this.giftCardElement.style.display='flex'}}
initGiftCardManipulation(){if(this.giftCardButton){this.giftCardButton.removeEventListener('click',this.onAddGiftCardClick.bind(this))
this.giftCardButton.addEventListener('click',this.onAddGiftCardClick.bind(this))}}
onAddGiftCardClick(e){e.preventDefault()
e.stopPropagation()
this.giftCardButton.dataset.isChecked='true'}
disconnectedCallback(){document.removeEventListener('cart-update',this.handleCartUpdateBound)}
initToCheckoutButtonDisabling(){this.checkTerms?.addEventListener('change',()=>{setTimeout(()=>this.updateCheckoutAvailability(),0)});this.updateCheckoutAvailability()}
handleCartUpdate(e){this.currentItemCount=Number(e.detail?.item_count)||0;this.dataset.itemCount=this.currentItemCount;this.updateCheckoutAvailability()}
updateCheckoutAvailability(){if(!this.toCheckoutButton)return;const meetsMinimum=this.currentItemCount>=this.minimumOrderQuantity;const termsAccepted=!this.checkTerms||this.checkTerms.checked;this.toCheckoutButton.disabled=!(meetsMinimum&&termsAccepted);this.toCheckoutButton.dataset.minimumOrderBlocked=String(!meetsMinimum);this.toCheckoutButton.setAttribute('aria-disabled',String(this.toCheckoutButton.disabled))}
async handleToCheckoutPage(e){e.preventDefault()
if(this.currentItemCount<this.minimumOrderQuantity)return
try{const couponCode=this.couponCodeInput?.value
if(couponCode){localStorage.setItem('storedDiscount',couponCode)
const couponRes=await fetch(`/discount/${couponCode}`)
const text1=await couponRes.text()}
const cartNote=this.cartNoteInput?.value
if(cartNote){const cartNoteBody=JSON.stringify({note:cartNote})
const cartNoteRes=await fetch(`${routes.cart_update_url}`,{...fetchConfig(),...{body:cartNoteBody}})
const text2=await cartNoteRes.text()}}catch(error){console.error(`Error: ${error.message}`)}
let checkoutHref=this.toCheckoutButton.dataset.href;if(checkoutHref==null){checkoutHref=`${window.routes?.root?window.routes.root:""}/checkout`;}
window.location=checkoutHref;}
initCartCountdown(){if(!this.cartCountDown)return;if(!this.cartCountDown.classList.contains('is-running')){const duration=this.cartCountDown.getAttribute('data-cart-countdown')*60
const element=this.cartCountDown.querySelector('.time');this.cartCountDown.classList.add('is-running');this.startTimerCartCountdown(duration,element);}}
startTimerCartCountdown(duration,element){var timer=duration,minutes,seconds,text;var startCoundown=setInterval(()=>{minutes=parseInt(timer/60,10);seconds=parseInt(timer%60,10);minutes=minutes<10?"0"+minutes:minutes;seconds=seconds<10?"0"+seconds:seconds;text=minutes+":"+seconds;element.innerText=text;if(--timer<0){clearInterval(startCoundown);this.cartCountDown.remove();}},1000);}}
customElements.define('cart-items',CartItems);
