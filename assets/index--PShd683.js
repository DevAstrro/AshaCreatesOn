(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={},t=null;function n(t,n){e[t]=n}function r(){return window.location.hash.slice(1)||`/`}async function i(){let n=r(),i=document.getElementById(`app`),a=null,o={};if(e[n])a=e[n];else for(let[t,r]of Object.entries(e)){let e=t.split(`/`).filter(Boolean),i=n.split(`/`).filter(Boolean);if(e.length===i.length){let t=!0,n={};for(let r=0;r<e.length;r++)if(e[r].startsWith(`:`))n[e[r].slice(1)]=i[r];else if(e[r]!==i[r]){t=!1;break}if(t){a=r,o=n;break}}}a?(t&&typeof t==`function`&&t(),i.classList.add(`page-transitioning`),await new Promise(e=>setTimeout(e,200)),window.scrollTo({top:0,behavior:`instant`}),t=await a(i,o),requestAnimationFrame(()=>{i.classList.remove(`page-transitioning`),i.classList.add(`page-entered`),setTimeout(()=>i.classList.remove(`page-entered`),500)})):i.innerHTML=`
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:2rem;">
        <h1 style="font-family:'Playfair Display',serif;font-size:4rem;color:var(--color-maroon);">404</h1>
        <p style="font-size:1.2rem;color:var(--color-warm-brown);margin:1rem 0 2rem;">This page seems to have wandered off.</p>
        <a href="#/" style="display:inline-block;padding:0.8rem 2rem;background:var(--color-gold);color:white;text-decoration:none;border-radius:4px;font-weight:600;">Return Home</a>
      </div>
    `}function a(){window.addEventListener(`hashchange`,i),window.location.hash?i():window.location.hash=`/`}function o(){document.getElementById(`app`)||document.body;let e=document.createElement(`nav`);e.className=`navbar`,e.innerHTML=`
        <div class="navbar-container" style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
            <!-- Mobile Menu Button -->
            <button class="mobile-menu-btn icon-btn" aria-label="Menu" style="display: none;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>

            <!-- Logo -->
            <a href="#/" class="logo" style="display: flex; align-items: center; gap: 10px;">
                <img src="/AshaCreatesOn/images/logo.png" alt="AshaCreates Logo" style="height: 40px; width: auto; border-radius: 4px;">
                <span style="font-size: 1.15em;"><span style="font-family: 'Copperplate Gothic', 'Copperplate Gothic Light', Copperplate, serif; font-weight: normal; letter-spacing: 0.5px; text-transform: uppercase;">Asha</span><span style="font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; text-transform: none; margin-left: 2px;">Creates</span></span>
            </a>

            <!-- Center Links (Desktop) -->
            <div class="nav-links">
                <a href="#/" class="nav-link">Home</a>
                <a href="#/shop" class="nav-link">Shop</a>
                <a href="#/shop" class="nav-link">Collections</a>
                <a href="#our-story" class="nav-link">Our Story</a>
            </div>

            <!-- Right Icons -->
            <div class="nav-actions">
                <button class="icon-btn search-btn" aria-label="Search">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </button>
                <a href="#/wishlist" class="icon-btn wishlist-btn" aria-label="Wishlist">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    <span class="badge wishlist-badge">0</span>
                </a>
                <button class="icon-btn cart-btn" aria-label="Cart">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    <span class="badge cart-badge">0</span>
                </button>
            </div>
        </div>

        <!-- Mobile Drawer -->
        <style>
            .mobile-menu-drawer { position: fixed; top: 0; left: -100%; width: 280px; height: 100vh; background: var(--color-ivory); z-index: 100; transition: left 0.3s; padding: 20px; display: flex; flex-direction: column; gap: 20px; box-shadow: var(--shadow-medium); }
            .mobile-menu-drawer.active { left: 0; }
            .mobile-close-btn { align-self: flex-end; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--color-text-dark); }
            .mobile-links { display: flex; flex-direction: column; gap: 15px; }
            .mobile-link { text-decoration: none; color: var(--color-text-dark); font-size: 18px; font-weight: 500; font-family: var(--font-family-body); }
            .mobile-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 90; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
            .mobile-backdrop.active { opacity: 1; pointer-events: auto; }
            @media (max-width: 768px) {
                .mobile-menu-btn { display: block !important; }
            }
        </style>
        <div class="mobile-menu-drawer">
            <button class="mobile-close-btn">&times;</button>
            <div class="mobile-links">
                <a href="#/" class="mobile-link">Home</a>
                <a href="#/shop" class="mobile-link">Shop</a>
                <a href="#/shop" class="mobile-link">Collections</a>
                <a href="#our-story" class="mobile-link">Our Story</a>
            </div>
        </div>
        <div class="mobile-backdrop"></div>
    `,document.body.insertBefore(e,document.body.firstChild);let t=()=>{window.scrollY>80?e.classList.add(`navbar-scrolled`):e.classList.remove(`navbar-scrolled`)};window.addEventListener(`scroll`,t);let n=()=>{let e=window.location.hash||`#/`;document.querySelectorAll(`.nav-link, .mobile-link`).forEach(t=>{t.getAttribute(`href`)===e?t.classList.add(`active`):t.classList.remove(`active`)})};window.addEventListener(`hashchange`,n),n();let r=e.querySelector(`.mobile-menu-btn`),i=e.querySelector(`.mobile-close-btn`),a=e.querySelector(`.mobile-menu-drawer`),o=e.querySelector(`.mobile-backdrop`),s=e=>{a.classList.toggle(`active`,e),o.classList.toggle(`active`,e)};r.addEventListener(`click`,()=>s(!0)),i.addEventListener(`click`,()=>s(!1)),o.addEventListener(`click`,()=>s(!1)),e.querySelectorAll(`.mobile-link`).forEach(e=>{e.addEventListener(`click`,()=>s(!1))});let c=e.querySelector(`.cart-badge`),l=e.querySelector(`.cart-btn`),u=e.querySelector(`.wishlist-badge`),d=e=>{let t=e.detail?.count||0;c.textContent=t,l.classList.remove(`cart-bounce`),l.offsetWidth,l.classList.add(`cart-bounce`)},f=e=>{u.textContent=e.detail?.count||0};return window.addEventListener(`cart-updated`,d),window.addEventListener(`wishlist-updated`,f),function(){window.removeEventListener(`scroll`,t),window.removeEventListener(`hashchange`,n),window.removeEventListener(`cart-updated`,d),window.removeEventListener(`wishlist-updated`,f),e.parentNode&&e.parentNode.removeChild(e)}}function s(e){return`₹`+e.toLocaleString(`en-IN`)}function c(e){let t=Math.floor(e),n=e%1>=.5,r=5-t-!!n;return`<span class="stars">`+`★`.repeat(t)+(n?`☆`:``)+`☆`.repeat(r)+`</span>`}function l(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{clearTimeout(n),e(...r)},t)}}function u(e){return`/AshaCreatesOn/images/placeholder.jpg`}var d=`asha_cart`;function f(e){localStorage.setItem(d,JSON.stringify(e)),window.dispatchEvent(new CustomEvent(`cart-updated`,{detail:{cart:e,count:v(),total:_()}}))}function p(){try{let e=localStorage.getItem(d);return e?JSON.parse(e):[]}catch(e){return console.error(`Error parsing cart from localStorage`,e),[]}}function m(e,t=1){let n=p(),r=n.find(t=>t.product.id===e.id);r?r.quantity+=t:n.push({product:e,quantity:t}),f(n)}function h(e){f(p().filter(t=>t.product.id!==e))}function g(e,t){let n=p();if(t<=0)n=n.filter(t=>t.product.id!==e);else{let r=n.find(t=>t.product.id===e);r&&(r.quantity=t)}f(n)}function _(){return p().reduce((e,t)=>e+t.product.price*t.quantity,0)}function v(){return p().reduce((e,t)=>e+t.quantity,0)}function y(){f([])}function b(){document.getElementById(`app`)||document.body;let e=document.createElement(`div`);e.className=`cart-drawer-backdrop`;let t=document.createElement(`div`);t.className=`cart-drawer`,t.innerHTML=`
        <div class="cart-drawer-header">
            <h2>Shopping Bag <span class="cart-item-count">(0)</span></h2>
            <button class="cart-drawer-close">&times;</button>
        </div>
        <div class="cart-drawer-body">
            <div class="cart-items-list">
                <!-- Items will be injected here -->
                <div class="cart-empty-message">Your bag is empty.</div>
            </div>
        </div>
        <div class="cart-drawer-footer">
            <div class="cart-subtotal-row">
                <span>Subtotal</span>
                <span class="cart-subtotal-amount">₹0</span>
            </div>
            <p class="cart-tax-note">Taxes and shipping calculated at checkout</p>
            <div class="cart-drawer-actions">
                <a href="#/cart" class="btn ghost view-cart-btn">View Cart</a>
                <a href="#/checkout" class="btn primary checkout-btn">Checkout</a>
            </div>
        </div>
    `,document.body.appendChild(e),document.body.appendChild(t);let n=t.querySelector(`.cart-drawer-close`),r=t.querySelector(`.cart-items-list`),i=t.querySelector(`.cart-subtotal-amount`),a=t.querySelector(`.cart-item-count`),o=()=>{e.classList.add(`active`),t.classList.add(`active`),document.body.style.overflow=`hidden`},c=()=>{e.classList.remove(`active`),t.classList.remove(`active`),document.body.style.overflow=``};n.addEventListener(`click`,c),e.addEventListener(`click`,c);let l=e=>{if(!e||e.length===0){r.innerHTML=`<div class="cart-empty-message">Your bag is empty.</div>`,i.textContent=s?s(0):`₹0`,a.textContent=`(0)`;return}let t=0,n=0;r.innerHTML=e.map(e=>{let r=e.product;return t+=r.price*e.quantity,n+=e.quantity,`
                <div class="cart-drawer-item" data-id="${r.id}">
                    <img src="${r.image}" alt="${r.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${r.name}</h4>
                        <p class="cart-item-price">${s?s(r.price):`₹`+r.price}</p>
                        <div class="cart-item-qty-row">
                            <div class="qty-selector">
                                <button class="qty-btn qty-minus" data-id="${r.id}">-</button>
                                <span class="qty-value">${e.quantity}</span>
                                <button class="qty-btn qty-plus" data-id="${r.id}">+</button>
                            </div>
                            <button class="cart-item-remove" data-id="${r.id}">Remove</button>
                        </div>
                    </div>
                </div>
            `}).join(``),i.textContent=s?s(t):`₹`+t,a.textContent=`(${n})`,r.querySelectorAll(`.qty-minus`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.dataset.id,n=p().find(e=>e.product.id===t);n&&n.quantity>1&&g(t,n.quantity-1)})}),r.querySelectorAll(`.qty-plus`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.dataset.id,n=p().find(e=>e.product.id===t);n&&g(t,n.quantity+1)})}),r.querySelectorAll(`.cart-item-remove`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.dataset.id;h(t)})})},u=0;window.addEventListener(`cart-updated`,e=>{let t=e.detail?.cart||[],n=e.detail?.count||0;l(t),(n>u&&u!==0||n===1&&u===0&&e.isTrusted===!1)&&o(),u=n});let d=document.querySelector(`.navbar .cart-btn`);return d&&d.addEventListener(`click`,o),{open:o,close:c}}function x(){return`
    <div style="background: var(--color-text-dark);">
        <footer class="site-footer">
            <div class="footer-brand">
                <a class="logo" href="#/" style="color: var(--color-ivory); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <img src="/AshaCreatesOn/images/logo.png" alt="AshaCreates Logo" style="height: 50px; width: auto; border-radius: 4px;">
                    <span style="font-size: 1.15em;"><span style="font-family: 'Copperplate Gothic', 'Copperplate Gothic Light', Copperplate, serif; font-weight: normal; letter-spacing: 0.5px; text-transform: uppercase;">Asha</span><span style="font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; text-transform: none; margin-left: 2px;">Creates</span></span>
                </a>
                <p style="color: var(--color-ivory);">Made slowly.<br>Inspired by India.</p>
            </div>
            <div class="footer-nav">
                <h5 class="footer-title">Explore</h5>
                <a href="#/shop" class="footer-link">Shop</a>
                <a href="#/story" class="footer-link">Our Story</a>
                <a href="#/journal" class="footer-link">Journal</a>
                <a href="#/contact" class="footer-link">Contact</a>
            </div>
            <div class="footer-nav">
                <h5 class="footer-title">Stay in the loop</h5>
                <p style="font-size: 13px; margin: 0; color: var(--color-cream);">New pieces, small batches & stories from Asha.</p>
                <form class="newsletter-form" onsubmit="event.preventDefault();">
                    <input type="email" placeholder="Your email address" required>
                    <button type="submit" aria-label="Subscribe">→</button>
                </form>
                <a href="#" class="footer-link" style="margin-top: 15px;">Instagram</a>
            </div>
        </footer>
        <div class="footer-bottom" style="color: var(--color-ivory);">
            <span>© 2026 AshaCreates</span>
            <div class="footer-bottom-links">
                <a href="#/privacy" class="footer-link" style="font-size: 11px; color: var(--color-ivory);">Privacy</a>
                <a href="#/terms" class="footer-link" style="font-size: 11px; color: var(--color-ivory);">Terms</a>
            </div>
        </div>
    </div>
    `}var S=[{id:`prod-1`,name:`Classic Golden Jhumkas`,price:1299,originalPrice:1599,rating:4.8,reviewCount:124,image:`/AshaCreatesOn/images/earrings-jhumka.jpg`,collection:`earrings`,description:`Beautiful handmade Jhumka earrings crafted with intricate details. Perfect for festive occasions.`,materials:[`Gold-plated brass`,`Faux pearls`],dimensions:`Length: 2.5 inches`,handmadeDetails:`Handcrafted by skilled artisans in Jaipur.`,careInstructions:`Keep away from moisture and perfumes.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`earrings`,`jhumka`,`traditional`,`bestseller`]},{id:`prod-2`,name:`Antique Temple Necklace`,price:4999,originalPrice:5999,rating:4.9,reviewCount:89,image:`/AshaCreatesOn/images/traditional-ornament.jpg`,collection:`traditional`,description:`A regal temple necklace inspired by ancient Indian architecture. Adds a royal touch to any outfit.`,materials:[`Copper alloy`,`Semi-precious stones`],dimensions:`Length: 22 inches adjustable`,handmadeDetails:`Intricate carving done by master craftsmen.`,careInstructions:`Store in an airtight box when not in use.`,inStock:!0,isNew:!0,isBestseller:!1,tags:[`necklace`,`traditional`,`temple jewelry`]},{id:`prod-3`,name:`Silver Chime Bracelet`,price:899,originalPrice:null,rating:4.5,reviewCount:45,image:`/AshaCreatesOn/images/bracelet-bells.jpg`,collection:`bracelets`,description:`A delicate silver-tone bracelet adorned with tiny chiming bells. Casual yet elegant.`,materials:[`Oxidized silver plating`,`Brass`],dimensions:`Diameter: 2.4 inches to 2.8 inches adjustable`,handmadeDetails:`Each bell is individually attached by hand.`,careInstructions:`Wipe with a soft cloth after use.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`bracelet`,`silver`,`casual`]},{id:`prod-4`,name:`Royal Kundan Choker`,price:3499,originalPrice:4299,rating:4.7,reviewCount:210,image:`/AshaCreatesOn/images/necklace-kundan.jpg`,collection:`necklaces`,description:`Stunning Kundan choker set featuring vibrant stones and meenakari work.`,materials:[`Kundan stones`,`Gold-plated alloy`],dimensions:`Choker style, adjustable Dori`,handmadeDetails:`Traditional Kundan setting technique used.`,careInstructions:`Avoid direct contact with water and sprays.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`kundan`,`choker`,`wedding`]},{id:`prod-5`,name:`Diwali Sparkle Set`,price:2799,originalPrice:3199,rating:4.6,reviewCount:67,image:`/AshaCreatesOn/images/festive-set.jpg`,collection:`festive`,description:`A complete jewelry set perfect for Diwali and other major celebrations.`,materials:[`Mixed metals`,`Crystal beads`],dimensions:`Standard fit`,handmadeDetails:`Beads strung together on durable silk thread.`,careInstructions:`Keep in the provided cotton pouch.`,inStock:!1,isNew:!1,isBestseller:!1,tags:[`festive`,`set`,`crystal`]},{id:`prod-6`,name:`Personalized Name Pendant`,price:1499,originalPrice:null,rating:4.9,reviewCount:34,image:`/AshaCreatesOn/images/custom-pendant.jpg`,collection:`custom`,description:`A bespoke pendant customized with your name or initials in elegant cursive script.`,materials:[`Sterling Silver 925`],dimensions:`Pendant: 1-1.5 inches wide, Chain: 18 inches`,handmadeDetails:`Custom cut and polished upon order.`,careInstructions:`Use silver polishing cloth to maintain shine.`,inStock:!0,isNew:!0,isBestseller:!1,tags:[`custom`,`pendant`,`silver`,`gift`]},{id:`prod-7`,name:`Oxidized Silver Jhumkis`,price:699,originalPrice:899,rating:4.4,reviewCount:156,image:`/AshaCreatesOn/images/earrings-jhumka.jpg`,collection:`earrings`,description:`Trendy oxidized silver jhumkis that pair perfectly with kurtis and casual ethnic wear.`,materials:[`Oxidized metal alloy`],dimensions:`Length: 2 inches`,handmadeDetails:`Features tribal-inspired motifs.`,careInstructions:`Keep dry and away from humidity.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`oxidized`,`earrings`,`everyday`]},{id:`prod-8`,name:`Heritage Bangle Set`,price:2199,originalPrice:2499,rating:4.7,reviewCount:92,image:`/AshaCreatesOn/images/traditional-ornament.jpg`,collection:`traditional`,description:`A heavy bridal bangle set showcasing intricate heritage designs and colorful enamel work.`,materials:[`Brass`,`Enamel`],dimensions:`Size: 2.6`,handmadeDetails:`Hand-painted enamel work (Meenakari).`,careInstructions:`Store in a bangle box.`,inStock:!0,isNew:!1,isBestseller:!1,tags:[`bangles`,`bridal`,`meenakari`]},{id:`prod-9`,name:`Floral Charm Bracelet`,price:1099,originalPrice:null,rating:4.3,reviewCount:28,image:`/AshaCreatesOn/images/bracelet-bells.jpg`,collection:`bracelets`,description:`A dainty bracelet with floral charms. Lightweight and perfect for daily wear.`,materials:[`Stainless steel`,`Enamel charms`],dimensions:`Adjustable chain`,handmadeDetails:`Charms are individually linked.`,careInstructions:`Wipe clean with soft fabric.`,inStock:!0,isNew:!0,isBestseller:!1,tags:[`bracelet`,`floral`,`modern`]},{id:`prod-10`,name:`Pearl Drop Long Necklace`,price:1899,originalPrice:2299,rating:4.8,reviewCount:115,image:`/AshaCreatesOn/images/necklace-kundan.jpg`,collection:`necklaces`,description:`An elegant long necklace featuring lustrous faux pearl drops. Ideal for sarees.`,materials:[`Faux pearls`,`Gold finish alloy`],dimensions:`Length: 28 inches`,handmadeDetails:`Pearls are carefully hand-knotted.`,careInstructions:`Avoid spraying perfume directly on pearls.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`necklace`,`pearls`,`elegant`]},{id:`prod-11`,name:`Navratri Special Chaniya Choli Set`,price:3299,originalPrice:3999,rating:4.9,reviewCount:240,image:`/AshaCreatesOn/images/festive-set.jpg`,collection:`festive`,description:`A vibrant oxidized jewelry set specially curated for Navratri garba nights.`,materials:[`German silver`,`Cotton threads`],dimensions:`Adjustable thread closure`,handmadeDetails:`Features authentic Gujarati mirror work motifs.`,careInstructions:`Do not wash. Dry clean only if necessary.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`navratri`,`oxidized`,`festive`]},{id:`prod-12`,name:`Bespoke Engagement Ring`,price:4999,originalPrice:null,rating:5,reviewCount:12,image:`/AshaCreatesOn/images/custom-pendant.jpg`,collection:`custom`,description:`A custom-designed ring. Collaborate with our artisans to bring your dream design to life.`,materials:[`Gold or Silver base`,`Zirconia`],dimensions:`Custom sizing`,handmadeDetails:`Made to order based on client specifications.`,careInstructions:`Professional cleaning recommended yearly.`,inStock:!0,isNew:!1,isBestseller:!1,tags:[`ring`,`custom`,`engagement`]},{id:`prod-13`,name:`Meenakari Chaandbalis`,price:1599,originalPrice:1899,rating:4.6,reviewCount:88,image:`/AshaCreatesOn/images/earrings-jhumka.jpg`,collection:`earrings`,description:`Stunning Chaandbali earrings with vibrant Meenakari (enamel) detailing.`,materials:[`Brass`,`Enamel`,`Pearls`],dimensions:`Length: 3 inches`,handmadeDetails:`Intricate hand-painted enamel.`,careInstructions:`Store in ziplock bags to prevent oxidation.`,inStock:!0,isNew:!0,isBestseller:!1,tags:[`earrings`,`chaandbali`,`meenakari`]},{id:`prod-14`,name:`South Indian Kasu Mala`,price:2999,originalPrice:3499,rating:4.7,reviewCount:150,image:`/AshaCreatesOn/images/traditional-ornament.jpg`,collection:`traditional`,description:`Traditional South Indian coin necklace (Kasu Mala) with Goddess Lakshmi motifs.`,materials:[`Copper alloy`,`Matte gold finish`],dimensions:`Length: 24 inches`,handmadeDetails:`Coins are individually stamped and linked.`,careInstructions:`Keep away from moisture.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`kasu mala`,`traditional`,`south indian`]},{id:`prod-15`,name:`Beaded Boho Anklet/Bracelet`,price:499,originalPrice:599,rating:4.2,reviewCount:56,image:`/AshaCreatesOn/images/bracelet-bells.jpg`,collection:`bracelets`,description:`A colorful beaded piece that can be worn as a chunky bracelet or an anklet. Boho chic.`,materials:[`Glass beads`,`Cotton cord`],dimensions:`Adjustable sliding knot`,handmadeDetails:`Hand-woven macrame style.`,careInstructions:`Washable with mild soap.`,inStock:!0,isNew:!0,isBestseller:!1,tags:[`boho`,`beaded`,`casual`]},{id:`prod-16`,name:`Polki Choker Layered Set`,price:4599,originalPrice:4999,rating:4.8,reviewCount:105,image:`/AshaCreatesOn/images/necklace-kundan.jpg`,collection:`necklaces`,description:`A majestic layered necklace featuring uncut Polki style stones and intricate borders.`,materials:[`Polki stones`,`Gold-plated metal`],dimensions:`Adjustable length`,handmadeDetails:`Stones set securely by master artisans.`,careInstructions:`Keep wrapped in soft cotton tissue.`,inStock:!0,isNew:!1,isBestseller:!0,tags:[`polki`,`layered`,`bridal`]}];function C(e){return S.find(t=>t.id===e)}function w(){return S.filter(e=>e.isBestseller)}function ee(e,t=4){let n=C(e);return n?S.filter(t=>t.id!==e&&t.collection===n.collection).slice(0,t):[]}var T=`asha_wishlist`;function E(e){localStorage.setItem(T,JSON.stringify(e)),window.dispatchEvent(new CustomEvent(`wishlist-updated`,{detail:{wishlist:e,count:A()}}))}function D(){try{let e=localStorage.getItem(T);return e?JSON.parse(e):[]}catch(e){return console.error(`Error parsing wishlist from localStorage`,e),[]}}function O(e){let t=D(),n=!1;return t.includes(e)?t=t.filter(t=>t!==e):(t.push(e),n=!0),E(t),n}function k(e){return D().includes(e)}function A(){return D().length}function j(){let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver((e,t)=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add(`active`)})},{threshold:.1,rootMargin:`0px 0px -50px 0px`});e.forEach(e=>t.observe(e));let n=document.querySelector(`.hero-art`);n&&window.innerWidth>768&&window.addEventListener(`scroll`,()=>{let e=window.scrollY;n.style.transform=`translateY(${e*.3}px)`},{passive:!0})}function M(e){if(window.innerWidth<=768)return;let t=document.createElement(`div`);t.className=`petal-container`,t.style.position=`absolute`,t.style.top=`0`,t.style.left=`0`,t.style.width=`100%`,t.style.height=`100%`,t.style.pointerEvents=`none`,t.style.overflow=`hidden`,t.style.zIndex=`1`;let n=e.querySelector(`.hero`);n&&n.appendChild(t);for(let e=0;e<15;e++)N(t)}function N(e){let t=document.createElement(`div`),n=[`#e7a34c`,`#dfb47d`,`#c8a17d`,`#e9a348`],r=n[Math.floor(Math.random()*n.length)];t.style.position=`absolute`,t.style.background=r,t.style.width=Math.random()*6+4+`px`,t.style.height=Math.random()*6+4+`px`,t.style.borderRadius=`50% 50% 50% 2px`,t.style.filter=`blur(${Math.random()*2+1}px)`,t.style.opacity=Math.random()*.4+.1;let i=Math.random()*100;t.style.left=i+`%`,t.style.top=`-10%`,e.appendChild(t),P(t)}function P(e){let t=Math.random()*8e3+7e3,n=(Math.random()-.5)*20,r=Math.random()*360;e.animate([{transform:`translate(0, 0) rotate(0deg)`},{transform:`translate(${n}vw, 110vh) rotate(${r}deg)`}],{duration:t,easing:`ease-in-out`,iterations:1/0})}var F=()=>`
    <div class="announcement-bar">
        <span>✦</span>
        HANDCRAFTED IN SMALL BATCHES • INSPIRED BY INDIAN ARTISTRY • MADE TO BE KEPT
        <span>✦</span>
    </div>
`,I=()=>`
    <section class="hero reveal">
        <div class="hero-copy">
            <p class="eyebrow">HANDMADE • INDIAN INSPIRED • MADE WITH LOVE</p>
            <h1>Little pieces of<br><em>Indian magic.</em></h1>
            <p class="hero-copy-desc">I started AshaCreates to share the beauty of Indian heritage through jewelry that feels deeply personal. Every piece here is handcrafted with care, meant to bring a little warmth and joy to your everyday moments.</p>
            <div class="hero-buttons">
                <a class="btn primary" href="#/shop">Shop the collection <span>→</span></a>
                <a class="btn ghost" href="#/story">Our story</a>
            </div>
        </div>
        <div class="hero-image-container reveal delay-1">
            <div class="hero-product-frame">
                <img src="/AshaCreatesOn/images/hero-ornament.jpg" alt="AshaCreates Jewelry" fetchpriority="high">
            </div>
        </div>
    </section>
`,L=()=>`
    <div class="ornament-divider" aria-hidden="true" style="display: flex; align-items: center; justify-content: center; gap: 15px; margin: 40px 0;">
        <span style="height: 1px; width: 60px; background: var(--color-gold); opacity: 0.3;"></span>
        <svg class="diya-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" style="filter: drop-shadow(0 2px 4px rgba(217,136,78,0.3));">
            <!-- Flame -->
            <path d="M12 2C12 2 9 7 9 10C9 11.6569 10.3431 13 12 13C13.6569 13 15 11.6569 15 10C15 7 12 2 12 2Z" fill="var(--color-gold)"/>
            <!-- Bowl -->
            <path d="M4 14C4 18.4183 7.58172 22 12 22C16.4183 22 20 18.4183 20 14H4Z" fill="var(--color-maroon)"/>
        </svg>
        <span style="height: 1px; width: 60px; background: var(--color-gold); opacity: 0.3;"></span>
    </div>
`,R=()=>`
    <section id="collections" class="section reveal delay-1">
        <div class="section-head">
            <div>
                <p class="eyebrow">EXPLORE</p>
                <h2>Made for every <em>moment.</em></h2>
            </div>
            <a class="text-link" href="#/shop">
                View all <span>→</span>
            </a>
        </div>
        <div class="collections-grid">
            <a href="#/shop?category=everyday" class="collection-photo-card">
                <img src="/AshaCreatesOn/images/earrings-jhumka.jpg" alt="Everyday" loading="lazy">
                <div class="overlay"></div>
                <div class="content">
                    <span>Everyday</span>
                    <small>Pieces for every day →</small>
                </div>
            </a>
            <a href="#/shop?category=necklaces" class="collection-photo-card">
                <img src="/AshaCreatesOn/images/necklace-kundan.jpg" alt="Necklaces" loading="lazy">
                <div class="overlay"></div>
                <div class="content">
                    <span>Necklaces</span>
                    <small>Layered elegance →</small>
                </div>
            </a>
            <a href="#/shop?category=festive" class="collection-photo-card">
                <img src="/AshaCreatesOn/images/festive-set.jpg" alt="Festive" loading="lazy">
                <div class="overlay"></div>
                <div class="content">
                    <span>Festive</span>
                    <small>Statement jewelry →</small>
                </div>
            </a>
            <a href="#/shop?category=custom" class="collection-photo-card">
                <img src="/AshaCreatesOn/images/artisan-workspace.jpg" alt="Custom" loading="lazy">
                <div class="overlay"></div>
                <div class="content">
                    <span>Custom</span>
                    <small>Made for you →</small>
                </div>
            </a>
        </div>
    </section>
`,z=()=>`
        <section id="shop" class="section reveal" style="background: var(--color-ivory);">
            <div class="section-head">
                <div>
                    <p class="eyebrow">THE EDIT</p>
                    <h2>Beloved <em>pieces.</em></h2>
                    <p style="font-size: 14px; color: var(--color-brown-soft); margin-top: 5px;">A few of the pieces our customers return to, again and again.</p>
                </div>
            </div>
            <div class="product-grid">
                ${w().slice(0,4).map(e=>{let t=e.image||`/AshaCreatesOn/images/earrings-jhumka.jpg`,n=e.description?e.description.split(`.`)[0]:`Handcrafted • Made in India`,r=k(e.id);return`
            <article class="product-card">
                <button class="heart wishlist-btn ${r?`is-wishlisted`:``}" data-id="${e.id}" aria-label="Add ${e.name} to wishlist">
                    <svg viewBox="0 0 24 24" fill="${r?`currentColor`:`none`}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                <a href="#/product/${e.id}" style="display: block; text-decoration: none; color: inherit; cursor: pointer;">
                    <div class="product-image-wrapper">
                        <img src="${t}" alt="${e.name}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${e.name}</h3>
                        <div class="product-meta" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                            <span style="font-size: 11px; opacity: 0.8;">${n}</span>
                            <strong>₹${e.price.toLocaleString(`en-IN`)}</strong>
                        </div>
                    </div>
                </a>
                <button class="btn primary add add-to-cart-btn" data-id="${e.id}">Add to bag →</button>
            </article>
        `}).join(``)}
            </div>
        </section>
    `,B=()=>`
    <section id="story" class="story-section reveal">
        <div class="story-image-container">
            <img src="/AshaCreatesOn/images/custom-pendant.jpg" alt="The Asha Story" loading="lazy">
        </div>
        <div class="story-copy">
            <p class="eyebrow">THE ASHA STORY</p>
            <h2>Tradition, with a little <em>twist.</em></h2>
            <p class="story-desc">I've always believed that the things we wear should tell a story. AshaCreates was born from my love for the vibrant colors, intricate motifs, and joyous celebrations of India.</p>
            <p class="story-desc">I sit down every day to shape and assemble these pieces by hand, pouring my heart into every detail. Because they aren't mass-produced, each ornament carries its own unique little quirks. I think that's the true magic of handmade jewelry—it's wonderfully imperfect and completely yours.</p>
            <a class="btn primary" href="#/story" style="align-self: flex-start; margin-top: 18px;">Discover the pieces <span>→</span></a>
        </div>
    </section>
`,V=()=>`
    <section class="section craftsmanship-section reveal">
        <div class="craftsmanship-copy">
            <p class="eyebrow">CRAFTSMANSHIP</p>
            <h2>Made <em>slowly.</em></h2>
            <p style="color: var(--color-brown-soft); margin-bottom: 30px;">From the first sketch to the final polish, every piece passes through human hands.</p>
            
            <div class="craft-steps">
                <div>
                    <span class="craft-step-number">01</span>
                    <strong class="craft-step-title">SHAPE</strong>
                    <p style="color: var(--color-brown-soft); font-size: 14px; margin: 5px 0 0;">Each piece begins with a form.</p>
                </div>
                <div>
                    <span class="craft-step-number">02</span>
                    <strong class="craft-step-title">ASSEMBLE</strong>
                    <p style="color: var(--color-brown-soft); font-size: 14px; margin: 5px 0 0;">Details are joined by hand.</p>
                </div>
                <div>
                    <span class="craft-step-number">03</span>
                    <strong class="craft-step-title">FINISH</strong>
                    <p style="color: var(--color-brown-soft); font-size: 14px; margin: 5px 0 0;">Every piece is checked before it leaves us.</p>
                </div>
            </div>
        </div>
        <div>
            <img src="/AshaCreatesOn/images/artisan-workspace.jpg" alt="Craftsmanship" class="craft-image" loading="lazy">
        </div>
    </section>
`,H=()=>`
    <section class="materials-section reveal delay-1">
        <h2 style="font-size: clamp(32px, 4vw, 45px); margin-bottom: 40px;">The little details <em>matter.</em></h2>
        <div class="materials-grid">
            <div class="material-item">
                <div class="material-icon icon-brass"></div>
                <h4 style="color: var(--color-maroon); font-family: var(--font-family-body);">Brass</h4>
                <p style="color: var(--color-brown-soft); font-size: 14px;">Warm, timeless and beautifully imperfect.</p>
            </div>
            <div class="material-item">
                <div class="material-icon icon-gold"></div>
                <h4 style="color: var(--color-maroon); font-family: var(--font-family-body);">Gold finish</h4>
                <p style="color: var(--color-brown-soft); font-size: 14px;">Softly luminous, never overly polished.</p>
            </div>
            <div class="material-item">
                <div class="material-icon icon-kundan"></div>
                <h4 style="color: var(--color-maroon); font-family: var(--font-family-body);">Kundan</h4>
                <p style="color: var(--color-brown-soft); font-size: 14px;">Traditional detail with a contemporary expression.</p>
            </div>
        </div>
    </section>
`,U=()=>`
    <section id="reviews" class="section reveal" style="background: var(--color-ivory);">
        <div class="section-head">
            <div>
                <p class="eyebrow">KIND WORDS</p>
                <h2>Loved by <em>you.</em></h2>
            </div>
        </div>
        <div class="reviews-grid">
            <blockquote class="review-card">
                <div class="review-stars">★★★★★</div>
                “I bought the Jhumkas for my sister's wedding and ended up wearing them three times that month.”
                <footer class="review-author">— Ananya S. · The Gul Jhumkas</footer>
            </blockquote>
            <blockquote class="review-card">
                <div class="review-stars">★★★★★</div>
                “The Kundan Choker is a showstopper! Beautifully packed and exactly what I was hoping for.”
                <footer class="review-author">— Meera K. · Kundan Choker</footer>
            </blockquote>
            <blockquote class="review-card">
                <div class="review-stars">★★★★★</div>
                “It feels like wearing a tiny piece of a celebration. You can actually feel the handmade touch.”
                <footer class="review-author">— Diya S. · Meera Drops</footer>
            </blockquote>
        </div>
    </section>
`,W=()=>`
    <section class="final-cta reveal delay-1">
        ${L()}
        <h2>A little piece of India,<br><em>made for you.</em></h2>
        <a class="btn primary" href="#/shop" style="margin-top: 20px;">Discover the collection →</a>
        ${L()}
    </section>
`;async function G(e){if(!document.querySelector(`.grain`)){let e=document.createElement(`div`);e.className=`grain`,document.body.appendChild(e)}e.innerHTML=`
        <main>
            ${F()}
            ${I()}
            ${R()}
            ${L()}
            ${z()}
            ${L()}
            ${B()}
            ${V()}
            ${H()}
            ${U()}
            ${W()}
            ${x()}
        </main>
    `;let t=e=>{let t=e.target.closest(`.add-to-cart-btn`);if(t){let e=t.dataset.id,n=C(e);n&&m(n)}let n=e.target.closest(`.wishlist-btn`);if(n){let e=n.dataset.id,t=C(e),r=O(e);n.classList.toggle(`is-wishlisted`,r);let i=n.querySelector(`svg`);i&&i.setAttribute(`fill`,r?`currentColor`:`none`),n.setAttribute(`aria-label`,r?`Remove ${t.name} from wishlist`:`Add ${t.name} to wishlist`)}};return e.addEventListener(`click`,t),j(),M(e),()=>{e.removeEventListener(`click`,t)}}function K(e){if(!e)return``;let t=e.originalPrice&&e.originalPrice>e.price,n=e.badge?`<span class="badge badge-${e.badge.toLowerCase()}">${e.badge}</span>`:``,r=e.image||`/AshaCreatesOn/images/earrings-jhumka.jpg`;e.description&&e.description.split(`.`)[0];let i=k(e.id);return`
        <article class="product-card" data-id="${e.id}">
            <button class="heart wishlist-btn ${i?`is-wishlisted`:``}" data-id="${e.id}" aria-label="Add ${e.name} to wishlist">
                <svg viewBox="0 0 24 24" fill="${i?`currentColor`:`none`}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
            <a href="#/product/${e.id}" style="display: block; text-decoration: none; color: inherit; cursor: pointer;">
                <div class="product-image-wrapper">
                    ${n}
                    <img src="${r}" alt="${e.name}" loading="lazy">
                </div>
                
                <div class="product-info">
                    <h3 class="product-name">${e.name}</h3>
                    <div class="product-meta" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                        <div style="color: var(--color-gold); font-size: 12px; margin-bottom: 2px;">
                            ${c?c(e.rating||5):`★★★★★`}
                            <span style="color: var(--color-brown-soft); font-size: 11px;">(${e.reviews||0})</span>
                        </div>
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <strong>${s?s(e.price):`₹`+e.price.toLocaleString(`en-IN`)}</strong>
                            ${t?`<span style="text-decoration: line-through; opacity: 0.6; font-size: 12px;">${s?s(e.originalPrice):`₹`+e.originalPrice.toLocaleString(`en-IN`)}</span>`:``}
                        </div>
                    </div>
                </div>
            </a>
            <button class="btn primary add add-to-cart-btn" data-id="${e.id}">Add to bag →</button>
        </article>
    `}var q=null,J=null;function Y(){let e=document.getElementById(`app`)||document.body;J=document.createElement(`div`),J.className=`quick-view-backdrop`,q=document.createElement(`div`),q.className=`quick-view-modal`,e.appendChild(J),e.appendChild(q);let t=()=>Z();J.addEventListener(`click`,t),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&q.classList.contains(`active`)&&t()})}function X(e){if(!e)return;q||Y();let t=1;q.innerHTML=`
        <button class="quick-view-close">&times;</button>
        <div class="quick-view-content">
            <div class="quick-view-image-container">
                <img src="${e.image||`placeholder.jpg`}" alt="${e.name}">
            </div>
            <div class="quick-view-details">
                <h2 class="quick-view-title">${e.name}</h2>
                <div class="quick-view-rating">
                    ${c?c(e.rating||5):`★★★★★`}
                    <span>(${e.reviews||0} reviews)</span>
                </div>
                <div class="quick-view-price-row">
                    <span class="price">${s?s(e.price):`₹`+e.price}</span>
                    ${e.originalPrice&&e.originalPrice>e.price?`<span class="original-price">${s?s(e.originalPrice):`₹`+e.originalPrice}</span>`:``}
                </div>
                <p class="quick-view-description">${e.shortDescription||`Experience the beauty of Indian craftsmanship with this stunning piece. Handcrafted to perfection.`}</p>
                
                <div class="quick-view-add-section">
                    <div class="qty-selector">
                        <button class="qty-btn" id="qv-qty-minus">-</button>
                        <span class="qty-value" id="qv-qty-value">${t}</span>
                        <button class="qty-btn" id="qv-qty-plus">+</button>
                    </div>
                    <button class="btn-primary" id="qv-add-to-cart">Add to Cart</button>
                </div>
                
                <a href="#/product/${e.id}" class="quick-view-full-link">View Full Details</a>
            </div>
        </div>
    `,q.querySelector(`.quick-view-close`).addEventListener(`click`,Z);let n=q.querySelector(`#qv-qty-value`);q.querySelector(`#qv-qty-minus`).addEventListener(`click`,()=>{t>1&&(t--,n.textContent=t)}),q.querySelector(`#qv-qty-plus`).addEventListener(`click`,()=>{t++,n.textContent=t}),q.querySelector(`#qv-add-to-cart`).addEventListener(`click`,()=>{window.dispatchEvent(new CustomEvent(`add-to-cart`,{detail:{product:e,quantity:t}})),Z()}),J.classList.add(`active`),q.classList.add(`active`),document.body.style.overflow=`hidden`}function Z(){q&&(q.classList.remove(`active`),J.classList.remove(`active`),document.body.style.overflow=``)}var Q=[{id:`earrings`,name:`Handmade Earrings`,description:`Intricately designed earrings for every occasion, crafted with love.`,image:`/AshaCreatesOn/images/earrings-jhumka.jpg`,itemCount:3},{id:`traditional`,name:`Traditional Ornaments`,description:`Timeless traditional jewelry pieces that celebrate our heritage.`,image:`/AshaCreatesOn/images/traditional-ornament.jpg`,itemCount:3},{id:`bracelets`,name:`Bracelets`,description:`Beautifully crafted bracelets from delicate chains to statement cuffs.`,image:`/AshaCreatesOn/images/bracelet-bells.jpg`,itemCount:3},{id:`necklaces`,name:`Necklaces`,description:`Elegant necklaces featuring traditional motifs and modern elements.`,image:`/AshaCreatesOn/images/necklace-kundan.jpg`,itemCount:3},{id:`festive`,name:`Festive Collection`,description:`Specially curated matching sets for festive celebrations and weddings.`,image:`/AshaCreatesOn/images/festive-set.jpg`,itemCount:2},{id:`custom`,name:`Custom Creations`,description:`Bespoke jewelry tailored specifically to your unique taste and style.`,image:`/AshaCreatesOn/images/custom-pendant.jpg`,itemCount:2}];async function te(e,t){let n=new URLSearchParams(window.location.hash.split(`?`)[1]||``).get(`collection`),r=[...S],i={collections:n?[n]:[],maxPrice:5e3,search:``},a=`newest`,o=()=>{let t=r.filter(e=>{let t=i.collections.length===0||i.collections.includes(e.collection),n=e.price<=i.maxPrice,r=e.name.toLowerCase().includes(i.search.toLowerCase());return t&&n&&r});t.sort((e,t)=>a===`price-low`?e.price-t.price:a===`price-high`?t.price-e.price:a===`newest`?new Date(t.createdAt||0)-new Date(e.createdAt||0):a===`popular`?(t.sales||0)-(e.sales||0):0);let n=e.querySelector(`.product-grid`),c=e.querySelector(`.results-count`);if(c.textContent=`Showing ${t.length} products`,t.length===0){n.innerHTML=`<div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: #666;">
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">No products found matching your criteria.</p>
                <button id="clear-all-filters" class="btn" style="background: #800000; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">Clear All Filters</button>
            </div>`;let t=n.querySelector(`#clear-all-filters`);t&&t.addEventListener(`click`,()=>{i={collections:[],maxPrice:5e3,search:``},e.querySelectorAll(`.collection-cb`).forEach(e=>e.checked=!1),e.querySelector(`#price-range`).value=5e3,e.querySelector(`#price-display`).textContent=`₹5000`,e.querySelector(`#search-input`).value=``,s(),o()})}else n.innerHTML=t.map((e,t)=>`<div data-reveal="fade-up" data-delay="${t%4*100}">${K(e)}</div>`).join(``),n.querySelectorAll(`.add-to-cart-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=C(e.dataset.productId||e.closest(`[data-id]`)?.dataset.id);n&&m(n,1)})}),n.querySelectorAll(`.wishlist-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=t.target.closest(`[data-id]`).dataset.id,r=O(n);e.classList.toggle(`is-wishlisted`,r);let i=e.querySelector(`svg`);i&&i.setAttribute(`fill`,r?`currentColor`:`none`)})}),n.querySelectorAll(`.quick-view-btn`).forEach(e=>{e.addEventListener(`click`,e=>{e.preventDefault(),X&&X(e.target.closest(`[data-id]`).dataset.id)})}),j()},s=()=>{let t=e.querySelector(`.active-filters`),n=``;i.collections.forEach(e=>{n+=`<span class="filter-chip" style="display: inline-block; background: #FFF8DC; border: 1px solid #D4AF37; padding: 5px 10px; border-radius: 15px; margin-right: 10px; margin-bottom: 10px; font-size: 0.9rem;">
                ${e} <button data-collection="${e}" class="remove-chip" style="background: none; border: none; color: #800000; cursor: pointer; margin-left: 5px;">&times;</button>
            </span>`}),i.maxPrice<5e3&&(n+=`<span class="filter-chip" style="display: inline-block; background: #FFF8DC; border: 1px solid #D4AF37; padding: 5px 10px; border-radius: 15px; margin-right: 10px; margin-bottom: 10px; font-size: 0.9rem;">
                Up to ₹${i.maxPrice} <button class="remove-price-chip" style="background: none; border: none; color: #800000; cursor: pointer; margin-left: 5px;">&times;</button>
            </span>`),t.innerHTML=n,t.querySelectorAll(`.remove-chip`).forEach(t=>{t.addEventListener(`click`,t=>{let n=t.target.dataset.collection;i.collections=i.collections.filter(e=>e!==n),e.querySelector(`.collection-cb[value="${n}"]`).checked=!1,s(),o()})});let r=t.querySelector(`.remove-price-chip`);r&&r.addEventListener(`click`,()=>{i.maxPrice=5e3,e.querySelector(`#price-range`).value=5e3,e.querySelector(`#price-display`).textContent=`₹5000`,s(),o()})};e.innerHTML=`
        <style>
            .shop-layout { display: flex; max-width: 1200px; margin: 2rem auto; padding: 0 2rem; gap: 2rem; }
            .sidebar { width: 250px; flex-shrink: 0; }
            .main-content { flex: 1; }
            .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.5rem; }
            @media (max-width: 768px) {
                .shop-layout { flex-direction: column; }
                .sidebar { width: 100%; display: none; } /* Could add a toggle button to show */
                .sidebar.active { display: block; }
            }
        </style>
        
        <div class="page-header" style="text-align: center; padding: 100px 2rem 60px; background: var(--color-ivory); position: relative;">
            <p class="eyebrow" style="margin-bottom: 20px;">ASHACREATES</p>
            <h1 style="font-size: clamp(40px, 5vw, 58px); color: var(--color-text-dark); margin-bottom: 15px;">Our <em>Collection</em></h1>
            <p style="color: var(--color-brown-soft); font-size: 16px; max-width: 600px; margin: 0 auto;">Discover the perfect piece that speaks to your soul.</p>
        </div>
        
        <div class="shop-controls" style="max-width: 1200px; margin: 2rem auto 0; padding: 0 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <button id="mobile-filter-btn" class="btn btn-outline" style="display: none; border: 1px solid var(--border-warm); color: var(--color-brown-soft); padding: 8px 16px; background: transparent; border-radius: 4px;">Filters</button>
            <div class="search-bar" style="position: relative; flex: 1; max-width: 400px;">
                <input type="text" id="search-input" placeholder="Search pieces..." style="width: 100%; padding: 12px 15px 12px 40px; border: 1px solid var(--border-warm); border-radius: var(--border-radius-full); outline: none; background: var(--color-cream); color: var(--color-text-dark); font-family: var(--font-family-body);">
                <i class="fas fa-search" style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--color-brown-soft); font-size: 14px;"></i>
            </div>
            <div class="sort-control">
                <select id="sort-dropdown" style="padding: 12px 35px 12px 15px; border: 1px solid var(--border-warm); border-radius: var(--border-radius-full); outline: none; background: var(--color-cream) url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%238c6b5d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>') no-repeat right 15px center; color: var(--color-text-dark); font-family: var(--font-family-body); appearance: none; cursor: pointer;">
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                </select>
            </div>
        </div>

        <div class="shop-layout">
            <aside class="sidebar">
                <div class="filter-group" style="margin-bottom: 2rem;">
                    <h3 style="font-family: 'Playfair Display', serif; color: #800000; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem;">Categories</h3>
                    <div class="checkbox-list">
                        ${Q.map(e=>`
                            <label style="display: block; margin-bottom: 0.5rem; cursor: pointer; color: #444;">
                                <input type="checkbox" class="collection-cb" value="${e.id}" ${n===e.id?`checked`:``} style="accent-color: #D4AF37; margin-right: 8px;">
                                ${e.name}
                            </label>
                        `).join(``)}
                    </div>
                </div>
                
                <div class="filter-group" style="margin-bottom: 2rem;">
                    <h3 style="font-family: 'Playfair Display', serif; color: #800000; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem;">Price Range</h3>
                    <input type="range" id="price-range" min="0" max="5000" step="100" value="5000" style="width: 100%; accent-color: #D4AF37;">
                    <div style="display: flex; justify-content: space-between; margin-top: 0.5rem; color: #666; font-size: 0.9rem;">
                        <span>₹0</span>
                        <span id="price-display">₹5000</span>
                    </div>
                </div>
            </aside>
            
            <main class="main-content">
                <div class="active-filters-row" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div class="active-filters"></div>
                    <div class="results-count" style="color: #666; font-size: 0.9rem;"></div>
                </div>
                <div class="product-grid"></div>
            </main>
        </div>
        <div id="footer-container"></div>
    `,e.querySelector(`#footer-container`).innerHTML=x();let c=document.createElement(`style`);c.innerHTML=`@media (max-width: 768px) { #mobile-filter-btn { display: block !important; } }`,e.appendChild(c),e.querySelector(`#mobile-filter-btn`).addEventListener(`click`,()=>{e.querySelector(`.sidebar`).classList.toggle(`active`)}),e.querySelector(`#search-input`).addEventListener(`input`,l(e=>{i.search=e.target.value,o()},300)),e.querySelectorAll(`.collection-cb`).forEach(e=>{e.addEventListener(`change`,e=>{e.target.checked?i.collections.push(e.target.value):i.collections=i.collections.filter(t=>t!==e.target.value),s(),o()})});let u=e.querySelector(`#price-range`),d=e.querySelector(`#price-display`);u.addEventListener(`input`,e=>{d.textContent=`₹${e.target.value}`}),u.addEventListener(`change`,e=>{i.maxPrice=Number(e.target.value),s(),o()}),e.querySelector(`#sort-dropdown`).addEventListener(`change`,e=>{a=e.target.value,o()}),s(),o()}async function ne(e,t){let n=C(t.id);if(!n){e.innerHTML=`<div style="padding: 5rem; text-align: center;"><h2>Product not found</h2><a href="#/shop">Return to Shop</a></div>`;return}let r=ee(n.id,4),i=Array.isArray(n.images)?n.images:[n.image,n.image,n.image];e.innerHTML=`
        <style>
            .product-layout { display: flex; max-width: 1200px; margin: 2rem auto; padding: 0 2rem; gap: 4rem; }
            .product-gallery { width: 55%; }
            .product-info { width: 45%; }
            .indian-frame { border: 2px solid #D4AF37; padding: 2rem; position: relative; background: #fff; border-radius: 8px; }
            .indian-frame::before, .indian-frame::after { content: ''; position: absolute; width: 20px; height: 20px; border: 2px solid #D4AF37; }
            .indian-frame::before { top: 5px; left: 5px; border-right: none; border-bottom: none; }
            .indian-frame::after { bottom: 5px; right: 5px; border-left: none; border-top: none; }
            
            .main-image-container { overflow: hidden; border-radius: 8px; margin-bottom: 1rem; cursor: zoom-in; position: relative; aspect-ratio: 4/5; }
            .main-image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
            .main-image-container:hover .main-image { transform: scale(1.5); }
            
            .thumbnail-row { display: flex; gap: 1rem; }
            .thumbnail { width: 80px; height: 80px; object-fit: cover; border: 2px solid transparent; cursor: pointer; border-radius: 4px; transition: border 0.2s; }
            .thumbnail.active { border-color: #800000; }
            
            .qty-control { display: flex; align-items: center; border: 1px solid #ddd; border-radius: 4px; width: fit-content; }
            .qty-btn { background: none; border: none; padding: 8px 12px; cursor: pointer; font-size: 1.2rem; color: #333; }
            .qty-input { width: 40px; text-align: center; border: none; border-left: 1px solid #ddd; border-right: 1px solid #ddd; padding: 8px 0; font-size: 1rem; pointer-events: none; }
            
            .accordion-header { display: flex; justify-content: space-between; cursor: pointer; padding: 1rem 0; font-weight: bold; border-bottom: 1px solid #eee; }
            .accordion-content { display: none; padding: 1rem 0; color: #666; font-size: 0.9rem; border-bottom: 1px solid #eee; }
            .accordion-content.active { display: block; }
            
            @media (max-width: 900px) {
                .product-layout { flex-direction: column; }
                .product-gallery, .product-info { width: 100%; }
            }
        </style>
        
        <div class="breadcrumb" style="max-width: 1200px; margin: 2rem auto 0; padding: 0 2rem; font-size: 0.9rem; color: var(--color-brown-soft); font-family: var(--font-family-body);">
            <a href="#/" style="color: var(--color-brown-soft); text-decoration: none; transition: color 0.3s;">Home</a> &rsaquo; 
            <a href="#/shop" style="color: var(--color-brown-soft); text-decoration: none; transition: color 0.3s;">Shop</a> &rsaquo; 
            <span style="color: var(--color-text-dark);">${n.name}</span>
        </div>
        
        <div class="product-layout">
            <div class="product-gallery">
                <div class="main-image-container" id="main-image-container">
                    <img src="${i[0]}" alt="${n.name}" class="main-image" id="main-image">
                </div>
                <div class="thumbnail-row">
                    ${i.map((e,t)=>`
                        <img src="${e}" class="thumbnail ${t===0?`active`:``}" data-src="${e}" alt="Thumbnail ${t+1}">
                    `).join(``)}
                </div>
            </div>
            
            <div class="product-info">
                <div style="padding: 1rem 0; position: relative;">
                    <h1 style="font-family: var(--font-family-heading); font-size: clamp(32px, 4vw, 42px); color: var(--color-text-dark); margin-bottom: 0.5rem; line-height: 1.1;">${n.name}</h1>
                    
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                        <span style="font-size: 1.8rem; font-weight: 500; color: var(--color-maroon);">${s(n.price)}</span>
                        ${n.originalPrice?`<span style="text-decoration: line-through; color: var(--color-brown-soft);">${s(n.originalPrice)}</span>
                        <span style="background: var(--color-cream); color: var(--color-maroon); padding: 4px 10px; border-radius: var(--border-radius-full); font-size: 0.8rem; font-weight: 600;">Save ${s(n.originalPrice-n.price)}</span>`:``}
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;">
                        <div style="color: var(--color-gold); font-size: 14px;">${c(n.rating||5)}</div>
                        <span style="color: var(--color-brown-soft); font-size: 0.9rem;">(${n.reviews||12} reviews)</span>
                    </div>
                    
                    <p style="color: var(--color-text-dark); line-height: 1.7; margin-bottom: 2rem; font-size: 1.05rem;">${n.description||`A beautiful handcrafted piece that embodies the essence of traditional Indian artistry.`}</p>
                    
                    <div style="margin-bottom: 2rem;">
                        <strong style="display: block; margin-bottom: 0.8rem; color: var(--color-text-dark); font-family: var(--font-family-heading); font-size: 1.1rem;">Details & Materials</strong>
                        <ul style="color: var(--color-brown-soft); padding-left: 1.2rem; font-size: 0.95rem; display: flex; flex-direction: column; gap: 8px;">
                            <li>Premium quality materials</li>
                            <li>Hypoallergenic finish</li>
                            <li>Ethically sourced components</li>
                        </ul>
                    </div>
                    
                    <div style="background: var(--color-cream); padding: 12px 16px; border-radius: var(--border-radius-sm); display: inline-flex; align-items: center; gap: 10px; margin-bottom: 2.5rem; border: 1px solid var(--border-warm);">
                        <span style="font-size: 1.2rem;">🪔</span> <span style="font-size: 0.9rem; font-weight: 500; color: var(--color-maroon);">Handcrafted with Love in India</span>
                    </div>
                    
                    <div class="accordion">
                        <div class="accordion-header">
                            <span style="font-family: var(--font-family-heading); font-size: 1.1rem; color: var(--color-text-dark);">Care Instructions</span>
                            <span style="color: var(--color-brown-soft);">+</span>
                        </div>
                        <div class="accordion-content" style="line-height: 1.6;">
                            Keep away from moisture, perfumes, and harsh chemicals. Store in the provided AshaCreates pouch when not in use.
                        </div>
                    </div>
                    
                    <div style="margin: 2rem 0; height: 1px; background: var(--border-warm);"></div>
                    
                    <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem;">
                        <div class="qty-control" style="border-color: var(--border-warm); border-radius: var(--border-radius-full); overflow: hidden;">
                            <button class="qty-btn minus" style="padding: 10px 15px; background: var(--color-ivory); color: var(--color-maroon);">-</button>
                            <input type="text" class="qty-input" value="1" style="background: var(--color-ivory); color: var(--color-text-dark); font-weight: 600;">
                            <button class="qty-btn plus" style="padding: 10px 15px; background: var(--color-ivory); color: var(--color-maroon);">+</button>
                        </div>
                        <div style="color: var(--color-brown-soft); font-size: 0.9rem; font-weight: 500;">In Stock</div>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem;">
                        <button id="add-to-cart" class="btn" style="background: var(--color-ivory); color: var(--color-maroon); border: 1px solid var(--border-warm); padding: 16px; border-radius: var(--border-radius-full); cursor: pointer; font-size: 1.05rem; font-weight: 500; width: 100%; transition: all 0.3s ease;">Add to Cart</button>
                        <button id="buy-now" class="btn" style="background: var(--color-maroon); color: var(--color-ivory); border: 1px solid var(--color-maroon); padding: 16px; border-radius: var(--border-radius-full); cursor: pointer; font-size: 1.05rem; font-weight: 500; width: 100%; transition: all 0.3s ease;">Buy Now</button>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <button id="wishlist-toggle" style="background: none; border: none; color: var(--color-brown-soft); display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.95rem; font-weight: 500; transition: color 0.3s;">
                            <i class="${k(n.id)?`fas`:`far`} fa-heart" style="color: ${k(n.id)?`var(--color-maroon)`:`inherit`}; font-size: 1.2rem;"></i>
                            <span>${k(n.id)?`Added to Wishlist`:`Add to Wishlist`}</span>
                        </button>
                        
                        <div style="display: flex; align-items: center; gap: 8px; color: var(--color-brown-soft); font-size: 0.95rem;">
                            <i class="fas fa-truck"></i> Free delivery above ₹999
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <section class="related-products" style="max-width: 1200px; margin: 5rem auto; padding: 0 2rem;">
            <h2 style="text-align: center; font-family: 'Playfair Display', serif; font-size: 2rem; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem;">You May Also Like</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2rem;">
                ${r.map(e=>K(e)).join(``)}
            </div>
        </section>
        
        <div id="footer-container"></div>
    `,e.querySelector(`#footer-container`).innerHTML=x();let a=e.querySelector(`#main-image`),o=e.querySelector(`#main-image-container`);e.querySelectorAll(`.thumbnail`).forEach(t=>{t.addEventListener(`click`,t=>{e.querySelectorAll(`.thumbnail`).forEach(e=>e.classList.remove(`active`)),t.target.classList.add(`active`),a.src=t.target.dataset.src})}),o.addEventListener(`mousemove`,e=>{let{left:t,top:n,width:r,height:i}=o.getBoundingClientRect(),s=(e.clientX-t)/r,c=(e.clientY-n)/i;a.style.transformOrigin=`${s*100}% ${c*100}%`}),o.addEventListener(`mouseleave`,()=>{a.style.transformOrigin=`center center`});let l=e.querySelector(`.accordion-header`),u=e.querySelector(`.accordion-content`);l.addEventListener(`click`,()=>{u.classList.toggle(`active`),l.querySelector(`span:last-child`).textContent=u.classList.contains(`active`)?`-`:`+`});let d=e.querySelector(`.qty-input`);e.querySelector(`.minus`).addEventListener(`click`,()=>{let e=parseInt(d.value);e>1&&(d.value=e-1)}),e.querySelector(`.plus`).addEventListener(`click`,()=>{let e=parseInt(d.value);e<10&&(d.value=e+1)}),e.querySelector(`#add-to-cart`).addEventListener(`click`,()=>{m(n,parseInt(d.value))}),e.querySelector(`#buy-now`).addEventListener(`click`,()=>{m(n,parseInt(d.value)),window.location.hash=`#/checkout`});let f=e.querySelector(`#wishlist-toggle`);f.addEventListener(`click`,()=>{O(n.id);let e=f.querySelector(`i`),t=f.querySelector(`span`);k(n.id)?(e.classList.remove(`far`),e.classList.add(`fas`),e.style.color=`#800000`,t.textContent=`Added to Wishlist`):(e.classList.remove(`fas`),e.classList.add(`far`),e.style.color=`inherit`,t.textContent=`Add to Wishlist`)}),j()}async function re(e,t){let n=()=>{let t=p(),n=_();if(t.length===0){e.innerHTML=`
                <div style="min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
                    <i class="fas fa-shopping-bag" style="font-size: 5rem; color: #eee; margin-bottom: 2rem;"></i>
                    <h2 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: #333; margin-bottom: 1rem;">Your bag is empty</h2>
                    <p style="color: #666; margin-bottom: 2rem;">Looks like you haven't added anything to your cart yet.</p>
                    <a href="#/shop" class="btn" style="background: #D4AF37; color: #000; padding: 12px 30px; text-decoration: none; border-radius: 4px; font-weight: bold;">Continue Shopping</a>
                </div>
                <div id="footer-container"></div>
            `,e.querySelector(`#footer-container`).innerHTML=x();return}let r=n>999?0:99,i=0;e.innerHTML=`
            <style>
                .cart-layout { display: flex; max-width: 1200px; margin: 4rem auto; padding: 0 2rem; gap: 3rem; }
                .cart-items { flex: 1; }
                .order-summary { width: 350px; flex-shrink: 0; background: #faf9f6; padding: 2rem; border-radius: 8px; height: fit-content; }
                
                .cart-item-row { display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid #eee; }
                .cart-item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 4px; }
                .cart-item-info { flex: 1; }
                
                .qty-control { display: flex; align-items: center; border: 1px solid #ddd; border-radius: 4px; width: fit-content; }
                .qty-btn { background: none; border: none; padding: 4px 10px; cursor: pointer; }
                .qty-input { width: 30px; text-align: center; border: none; border-left: 1px solid #ddd; border-right: 1px solid #ddd; padding: 4px 0; }
                
                .remove-btn { color: #999; background: none; border: none; cursor: pointer; font-size: 1.2rem; }
                .remove-btn:hover { color: #800000; }
                
                .summary-row { display: flex; justify-content: space-between; margin-bottom: 1rem; color: #555; }
                
                @media (max-width: 800px) {
                    .cart-layout { flex-direction: column; }
                    .order-summary { width: 100%; }
                    .cart-item-row { flex-wrap: wrap; }
                }
            </style>
            
            <div style="max-width: 1200px; margin: 0 auto; padding: 2rem 2rem 0;">
                <h1 style="font-family: 'Playfair Display', serif; font-size: 2.5rem; color: #800000; border-bottom: 2px solid #D4AF37; padding-bottom: 1rem; display: inline-block;">Shopping Bag</h1>
                <span style="color: #666; margin-left: 1rem;">(${t.length} items)</span>
            </div>
            
            <div class="cart-layout">
                <div class="cart-items">
                    <div class="cart-headers" style="display: flex; border-bottom: 1px solid #ddd; padding-bottom: 1rem; color: #666; font-size: 0.9rem; font-weight: bold; text-transform: uppercase;">
                        <div style="flex: 1;">Product</div>
                        <div style="width: 100px; text-align: center;">Price</div>
                        <div style="width: 120px; text-align: center;">Quantity</div>
                        <div style="width: 100px; text-align: right;">Total</div>
                        <div style="width: 40px;"></div>
                    </div>
                    
                    ${t.map(e=>{let t=e.product;return t?`
                        <div class="cart-item-row" data-id="${t.id}">
                            <img src="${t.image||u(t.id)}" alt="${t.name}" class="cart-item-img">
                            <div class="cart-item-info">
                                <a href="#/product/${t.id}" style="text-decoration: none; color: #333; font-weight: bold; font-family: 'Playfair Display', serif; font-size: 1.1rem; display: block; margin-bottom: 0.5rem;">${t.name}</a>
                                <p style="color: #666; font-size: 0.85rem; margin: 0;">Handcrafted</p>
                            </div>
                            <div style="width: 100px; text-align: center; color: #555;">${s(t.price)}</div>
                            <div style="width: 120px; display: flex; justify-content: center;">
                                <div class="qty-control">
                                    <button class="qty-btn minus">-</button>
                                    <input type="text" class="qty-input" value="${e.quantity}" readonly>
                                    <button class="qty-btn plus">+</button>
                                </div>
                            </div>
                            <div style="width: 100px; text-align: right; font-weight: bold; color: #333;">${s(t.price*e.quantity)}</div>
                            <div style="width: 40px; text-align: right;">
                                <button class="remove-btn"><i class="fas fa-times"></i></button>
                            </div>
                        </div>
                        `:``}).join(``)}
                </div>
                
                <div class="order-summary">
                    <h3 style="font-family: 'Playfair Display', serif; margin-bottom: 1.5rem; color: #333; font-size: 1.5rem; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Order Summary</h3>
                    
                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>${s(n)}</span>
                    </div>
                    
                    <div class="summary-row">
                        <span>Shipping <br><small style="font-size: 0.7rem;">(Free above ₹999)</small></span>
                        <span>${r===0?`Free`:s(r)}</span>
                    </div>
                    
                    <div class="coupon-section" style="margin: 1.5rem 0; display: flex; gap: 10px;">
                        <input type="text" id="coupon-input" placeholder="Coupon code (e.g. ASHA10)" style="flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                        <button id="apply-coupon" style="background: #333; color: white; border: none; padding: 10px 15px; border-radius: 4px; cursor: pointer;">Apply</button>
                    </div>
                    
                    <div id="discount-row" class="summary-row" style="display: none; color: #2e7d32;">
                        <span>Discount</span>
                        <span id="discount-amount"></span>
                    </div>
                    
                    <div style="height: 1px; background: #ddd; margin: 1rem 0;"></div>
                    
                    <div class="summary-row" style="font-weight: bold; font-size: 1.2rem; color: #800000;">
                        <span>Total</span>
                        <span id="final-total">${s(n+r)}</span>
                    </div>
                    
                    <a href="#/checkout" class="btn" style="display: block; width: 100%; text-align: center; background: #D4AF37; color: #000; font-weight: bold; padding: 15px; border: none; border-radius: 4px; text-decoration: none; margin-top: 2rem; font-size: 1.1rem;">Proceed to Checkout</a>
                    <a href="#/shop" style="display: block; text-align: center; margin-top: 1rem; color: #666; text-decoration: none; font-size: 0.9rem;">Continue Shopping</a>
                </div>
            </div>
            <div id="footer-container"></div>
        `,e.querySelector(`#footer-container`).innerHTML=x(),e.querySelectorAll(`.cart-item-row`).forEach(e=>{let t=e.dataset.id,n=e.querySelector(`.qty-input`);e.querySelector(`.minus`).addEventListener(`click`,()=>{let e=parseInt(n.value);e>1&&g(t,e-1)}),e.querySelector(`.plus`).addEventListener(`click`,()=>{let e=parseInt(n.value);e<10&&g(t,e+1)}),e.querySelector(`.remove-btn`).addEventListener(`click`,()=>{h(t)})});let a=e.querySelector(`#apply-coupon`);a&&a.addEventListener(`click`,()=>{e.querySelector(`#coupon-input`).value.trim().toUpperCase()===`ASHA10`?(i=n*.1,e.querySelector(`#discount-row`).style.display=`flex`,e.querySelector(`#discount-amount`).textContent=`-`+s(i),e.querySelector(`#final-total`).textContent=s(n+r-i),a.textContent=`Applied`,a.style.background=`#2e7d32`,a.disabled=!0):alert(`Invalid coupon code`)})},r=()=>n();return window.addEventListener(`cart-updated`,r),n(),()=>{window.removeEventListener(`cart-updated`,r)}}async function ie(e,t){let n=p();if(n.length===0){window.location.hash=`#/cart`;return}let r=_(),i=r>999?0:99,a=r+i;e.innerHTML=`
        <style>
            .checkout-layout { display: flex; max-width: 1200px; margin: 2rem auto 4rem; padding: 0 2rem; gap: 4rem; }
            .checkout-main { flex: 1; }
            .checkout-sidebar { width: 350px; background: #faf9f6; padding: 2rem; border-radius: 8px; height: fit-content; border: 1px solid #eee; }
            
            .step-indicator { display: flex; justify-content: space-between; margin-bottom: 3rem; position: relative; }
            .step-indicator::before { content: ''; position: absolute; top: 15px; left: 10%; right: 10%; height: 2px; background: #eee; z-index: 1; }
            .step { position: relative; z-index: 2; text-align: center; background: white; padding: 0 10px; color: #999; }
            .step.active { color: #D4AF37; font-weight: bold; }
            .step-circle { width: 32px; height: 32px; border-radius: 50%; background: #eee; color: #999; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; font-weight: bold; }
            .step.active .step-circle { background: #D4AF37; color: #000; }
            .step.completed .step-circle { background: #800000; color: white; }
            
            .form-section { display: none; }
            .form-section.active { display: block; animation: fadeIn 0.5s; }
            @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            
            .input-group { margin-bottom: 1.5rem; }
            .input-group label { display: block; margin-bottom: 0.5rem; color: #555; font-size: 0.9rem; }
            .input-group input, .input-group select { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; outline: none; font-size: 1rem; transition: border 0.3s; }
            .input-group input:focus, .input-group select:focus { border-color: #D4AF37; }
            
            .row { display: flex; gap: 1rem; }
            .col { flex: 1; }
            
            .btn-checkout { background: #800000; color: white; padding: 15px; border: none; border-radius: 4px; font-weight: bold; width: 100%; cursor: pointer; font-size: 1.1rem; margin-top: 1rem; }
            
            @media (max-width: 800px) {
                .checkout-layout { flex-direction: column-reverse; }
                .checkout-sidebar { width: 100%; }
            }
        </style>
        
        <div style="background: #faf9f6; padding: 2rem 0; text-align: center; border-bottom: 1px solid #eee;">
            <h1 style="font-family: 'Playfair Display', serif; color: #800000; font-size: 2rem; margin: 0;">Secure Checkout <i class="fas fa-lock" style="font-size: 1.2rem; color: #D4AF37;"></i></h1>
        </div>
        
        <div class="checkout-layout">
            <div class="checkout-main">
                <div class="step-indicator">
                    <div class="step active" id="step1-ind">
                        <div class="step-circle">1</div>
                        <div>Shipping</div>
                    </div>
                    <div class="step" id="step2-ind">
                        <div class="step-circle">2</div>
                        <div>Payment</div>
                    </div>
                    <div class="step" id="step3-ind">
                        <div class="step-circle">3</div>
                        <div>Confirmation</div>
                    </div>
                </div>
                
                <form id="checkout-form">
                    <!-- STEP 1: SHIPPING -->
                    <div class="form-section active" id="step1">
                        <h2 style="font-family: 'Playfair Display', serif; margin-bottom: 1.5rem;">Shipping Details</h2>
                        <div class="input-group">
                            <label>Full Name</label>
                            <input type="text" id="name" required placeholder="Asha Sharma">
                        </div>
                        <div class="row">
                            <div class="col input-group">
                                <label>Email Address</label>
                                <input type="email" id="email" required placeholder="asha@example.com">
                            </div>
                            <div class="col input-group">
                                <label>Phone Number</label>
                                <input type="tel" id="phone" required placeholder="+91 XXXXX XXXXX">
                            </div>
                        </div>
                        <div class="input-group">
                            <label>Street Address</label>
                            <input type="text" id="address" required placeholder="House No, Street Name">
                        </div>
                        <div class="row">
                            <div class="col input-group">
                                <label>City</label>
                                <input type="text" id="city" required placeholder="Mumbai">
                            </div>
                            <div class="col input-group">
                                <label>State</label>
                                <select id="state" required>
                                    <option value="">Select State</option>
                                    <option value="MH">Maharashtra</option>
                                    <option value="DL">Delhi</option>
                                    <option value="KA">Karnataka</option>
                                </select>
                            </div>
                            <div class="col input-group">
                                <label>Pincode</label>
                                <input type="text" id="pincode" required placeholder="400001">
                            </div>
                        </div>
                        <button type="button" class="btn-checkout" id="btn-to-payment">Continue to Payment</button>
                    </div>
                    
                    <!-- STEP 2: PAYMENT -->
                    <div class="form-section" id="step2">
                        <h2 style="font-family: 'Playfair Display', serif; margin-bottom: 1.5rem;">Payment Method</h2>
                        <div style="background: #f8f9fa; border: 1px solid #ddd; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem;">
                            <div style="display: flex; gap: 10px; margin-bottom: 1rem;">
                                <i class="fab fa-cc-visa" style="font-size: 2rem; color: #1a1f71;"></i>
                                <i class="fab fa-cc-mastercard" style="font-size: 2rem; color: #eb001b;"></i>
                                <i class="fab fa-cc-amex" style="font-size: 2rem; color: #002663;"></i>
                            </div>
                            <div class="input-group">
                                <label>Card Number</label>
                                <input type="text" id="card-num" placeholder="XXXX XXXX XXXX XXXX">
                            </div>
                            <div class="input-group">
                                <label>Name on Card</label>
                                <input type="text" id="card-name" placeholder="Name">
                            </div>
                            <div class="row">
                                <div class="col input-group">
                                    <label>Expiry (MM/YY)</label>
                                    <input type="text" id="card-exp" placeholder="MM/YY">
                                </div>
                                <div class="col input-group">
                                    <label>CVV</label>
                                    <input type="password" id="card-cvv" placeholder="123">
                                </div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1rem;">
                            <button type="button" id="btn-back-shipping" style="background: transparent; border: 1px solid #ccc; padding: 15px; border-radius: 4px; cursor: pointer; flex: 1;">Back</button>
                            <button type="submit" class="btn-checkout" style="flex: 2; margin-top: 0; background: #D4AF37; color: #000;">Place Order: ${s(a)}</button>
                        </div>
                    </div>
                </form>
                
                <!-- STEP 3: CONFIRMATION -->
                <div class="form-section" id="step3" style="text-align: center; padding: 3rem 0;">
                    <div style="width: 80px; height: 80px; background: #4CAF50; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 2rem;">
                        <i class="fas fa-check"></i>
                    </div>
                    <h2 style="font-family: 'Playfair Display', serif; font-size: 2.5rem; color: #333; margin-bottom: 1rem;">Order Placed Successfully!</h2>
                    <p style="color: #666; font-size: 1.1rem; margin-bottom: 2rem;">Thank you for your purchase. Your handcrafted jewelry will be on its way soon.</p>
                    <div style="background: #faf9f6; padding: 1.5rem; border-radius: 8px; display: inline-block; margin-bottom: 2rem; border: 1px dashed #D4AF37;">
                        <p style="margin: 0; font-weight: bold; color: #800000;">Order Number: #ASHA${Math.floor(Math.random()*9e4)+1e4}</p>
                    </div>
                    <br>
                    <a href="#/" class="btn-checkout" style="display: inline-block; width: auto; padding: 12px 30px; text-decoration: none;">Return to Home</a>
                </div>
            </div>
            
            <div class="checkout-sidebar" id="order-summary-sidebar">
                <h3 style="font-family: 'Playfair Display', serif; margin-bottom: 1.5rem; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Order Summary</h3>
                <div style="max-height: 300px; overflow-y: auto; margin-bottom: 1.5rem;">
                    ${n.map(e=>{let t=e.product;return`
                            <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                                <div style="position: relative;">
                                    <img src="${t.image||`/AshaCreatesOn/images/earrings-jhumka.jpg`}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
                                    <span style="position: absolute; top: -5px; right: -5px; background: #800000; color: white; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem;">${e.quantity}</span>
                                </div>
                                <div style="flex: 1;">
                                    <p style="margin: 0; font-weight: bold; font-size: 0.9rem;">${t.name}</p>
                                    <p style="margin: 0; color: #666; font-size: 0.9rem;">${s(t.price*e.quantity)}</p>
                                </div>
                            </div>
                        `}).join(``)}
                </div>
                
                <div style="border-top: 1px solid #ddd; padding-top: 1rem; color: #555; font-size: 0.9rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>Subtotal</span>
                        <span>${s(r)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <span>Shipping</span>
                        <span>${i===0?`Free`:s(i)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem; color: #800000; border-top: 1px solid #ddd; padding-top: 1rem;">
                        <span>Total</span>
                        <span>${s(a)}</span>
                    </div>
                </div>
            </div>
        </div>
        <div id="footer-container"></div>
    `,e.querySelector(`#footer-container`).innerHTML=x();let o=e.querySelector(`#checkout-form`),c=e.querySelector(`#step1`),l=e.querySelector(`#step2`),u=e.querySelector(`#step3`),d=e.querySelector(`#step1-ind`),f=e.querySelector(`#step2-ind`),m=e.querySelector(`#step3-ind`);e.querySelector(`#btn-to-payment`).addEventListener(`click`,()=>{let e=c.querySelectorAll(`input[required], select[required]`),t=!0;e.forEach(e=>{e.value?e.style.borderColor=`#ddd`:(t=!1,e.style.borderColor=`red`)}),t?(c.classList.remove(`active`),l.classList.add(`active`),d.classList.remove(`active`),d.classList.add(`completed`),f.classList.add(`active`)):alert(`Please fill all required fields`)}),e.querySelector(`#btn-back-shipping`).addEventListener(`click`,()=>{l.classList.remove(`active`),c.classList.add(`active`),f.classList.remove(`active`),d.classList.add(`active`),d.classList.remove(`completed`)}),o.addEventListener(`submit`,t=>{t.preventDefault();let n=t.target.querySelector(`button[type="submit"]`);n.textContent=`Processing...`,n.disabled=!0,setTimeout(()=>{l.classList.remove(`active`),u.classList.add(`active`),f.classList.remove(`active`),f.classList.add(`completed`),m.classList.add(`active`),e.querySelector(`#order-summary-sidebar`).style.display=`none`,y()},1500)})}async function ae(e,t){let n=()=>{let t=D().map(e=>C(e)).filter(Boolean),r=e.querySelector(`#wishlist-content`);if(r){if(t.length===0){r.innerHTML=`
                <div style="min-height: 50vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
                    <i class="far fa-heart" style="font-size: 5rem; color: var(--border-warm); margin-bottom: 2rem;"></i>
                    <h2 style="font-family: var(--font-family-heading); font-size: 2rem; color: var(--color-text-dark); margin-bottom: 1rem;">Your wishlist is empty</h2>
                    <p style="color: var(--color-brown-soft); margin-bottom: 2rem;">Discover the perfect pieces and save them for later.</p>
                    <a href="#/shop" class="btn" style="background: var(--color-maroon); color: var(--color-ivory); padding: 12px 30px; text-decoration: none; border-radius: var(--border-radius-full); font-weight: 500;">Explore Collection</a>
                </div>
            `;return}r.innerHTML=`
            <div class="product-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 2rem;">
                ${t.map(e=>`
            <div data-reveal="fade-up">
                ${K(e)}
            </div>
        `).join(``)}
            </div>
        `,r.querySelectorAll(`.add-to-cart-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=C(e.dataset.id||e.closest(`[data-id]`)?.dataset.id);n&&m(n,1)})}),r.querySelectorAll(`.wishlist-btn`).forEach(e=>{e.addEventListener(`click`,e=>{e.preventDefault();let t=e.target.closest(`[data-id]`).dataset.id;O(t),n()})}),j()}};e.innerHTML=`
        <div class="page-header" style="text-align: center; padding: 100px 2rem 60px; background: var(--color-ivory);">
            <p class="eyebrow" style="margin-bottom: 20px;">YOUR SAVED PIECES</p>
            <h1 style="font-size: clamp(40px, 5vw, 58px); color: var(--color-text-dark); margin-bottom: 15px;"><em>Wishlist</em></h1>
        </div>
        
        <div id="wishlist-content" style="max-width: 1200px; margin: 4rem auto; padding: 0 2rem;">
            <!-- Content injected by renderWishlistGrid -->
        </div>
        
        <div id="footer-container"></div>
    `,e.querySelector(`#footer-container`).innerHTML=x(),n()}async function oe(e){e.innerHTML=`
        <div style="min-height: 70vh; padding: 120px 8%; max-width: 800px; margin: 0 auto; text-align: center;">
            <p class="eyebrow">OUR STORY</p>
            <h1 style="font-size: 48px; margin-bottom: 30px;">Tradition, with a little <em>twist.</em></h1>
            <img src="/AshaCreatesOn/images/custom-pendant.jpg" alt="AshaCreates Workshop" style="width: 100%; border-radius: 16px; margin-bottom: 40px; box-shadow: var(--shadow-soft);">
            <p style="font-size: 18px; line-height: 1.8; color: var(--color-text-dark); text-align: left; margin-bottom: 20px;">
                I've always believed that the things we wear should tell a story. AshaCreates was born from my love for the vibrant colors, intricate motifs, and joyous celebrations of India.
            </p>
            <p style="font-size: 18px; line-height: 1.8; color: var(--color-text-dark); text-align: left; margin-bottom: 20px;">
                I sit down every day to shape and assemble these pieces by hand, pouring my heart into every detail. Because they aren't mass-produced, each ornament carries its own unique little quirks. I think that's the true magic of handmade jewelry—it's wonderfully imperfect and completely yours.
            </p>
        </div>
        ${x()}
    `}async function $(e){e.innerHTML=`
        <div style="min-height: 70vh; padding: 120px 8%; max-width: 1000px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 60px;">
                <p class="eyebrow">THE JOURNAL</p>
                <h1 style="font-size: 48px;">Stories & <em>Inspirations</em></h1>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px;">
                <article>
                    <img src="/AshaCreatesOn/images/artisan-workspace.jpg" alt="Workspace" style="width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
                    <p class="eyebrow">BEHIND THE SCENES</p>
                    <h3 style="font-size: 24px; margin-bottom: 10px;">The Making of Our Festive Collection</h3>
                    <p style="color: var(--color-brown-soft); line-height: 1.6;">A look into the days of sketching, shaping, and painting that bring our most vibrant collection to life...</p>
                </article>
                <article>
                    <img src="/AshaCreatesOn/images/bracelet-bells.jpg" alt="Styling" style="width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
                    <p class="eyebrow">STYLING GUIDE</p>
                    <h3 style="font-size: 24px; margin-bottom: 10px;">How to Layer Heritage Pieces</h3>
                    <p style="color: var(--color-brown-soft); line-height: 1.6;">Tips on mixing modern outfits with traditional Kundan and oxidized silver jewelry for a balanced look...</p>
                </article>
            </div>
        </div>
        ${x()}
    `}async function se(e){e.innerHTML=`
        <div style="min-height: 70vh; padding: 120px 8%; max-width: 600px; margin: 0 auto; text-align: center;">
            <p class="eyebrow">GET IN TOUCH</p>
            <h1 style="font-size: 48px; margin-bottom: 20px;">We'd love to <em>hear from you.</em></h1>
            <p style="color: var(--color-brown-soft); margin-bottom: 40px;">Have a question about a piece, or want to inquire about custom orders? Send us a note below.</p>
            
            <form onsubmit="event.preventDefault(); alert('Message sent successfully! We will get back to you soon.');" style="display: flex; flex-direction: column; gap: 20px; text-align: left;">
                <div>
                    <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; text-transform: uppercase;">Name</label>
                    <input type="text" required style="width: 100%; padding: 15px; border: 1px solid var(--border-warm); border-radius: 8px; background: #fff; font-family: inherit;">
                </div>
                <div>
                    <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; text-transform: uppercase;">Email</label>
                    <input type="email" required style="width: 100%; padding: 15px; border: 1px solid var(--border-warm); border-radius: 8px; background: #fff; font-family: inherit;">
                </div>
                <div>
                    <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; text-transform: uppercase;">Message</label>
                    <textarea required rows="5" style="width: 100%; padding: 15px; border: 1px solid var(--border-warm); border-radius: 8px; background: #fff; font-family: inherit; resize: vertical;"></textarea>
                </div>
                <button type="submit" class="btn primary" style="width: 100%; padding: 15px; font-size: 16px; border-radius: 8px;">Send Message</button>
            </form>
        </div>
        ${x()}
    `}async function ce(e){e.innerHTML=`
        <div style="min-height: 70vh; padding: 120px 8%; max-width: 800px; margin: 0 auto;">
            <p class="eyebrow">LEGAL</p>
            <h1 style="font-size: 48px; margin-bottom: 40px;">Privacy Policy</h1>
            
            <div style="color: var(--color-text-dark); line-height: 1.8;">
                <p>Last updated: August 2026</p>
                <h3 style="margin: 30px 0 15px;">1. Information We Collect</h3>
                <p>We collect information you provide directly to us when you make a purchase, create an account, or contact us for support. This may include your name, email address, shipping address, and payment information.</p>
                
                <h3 style="margin: 30px 0 15px;">2. How We Use Your Information</h3>
                <p>We use the information we collect to process your orders, communicate with you about your purchases, and send you updates about our latest collections if you have opted in to our newsletter.</p>
                
                <h3 style="margin: 30px 0 15px;">3. Information Sharing</h3>
                <p>We do not sell or rent your personal information to third parties. We only share information with service providers who assist us in operating our website and fulfilling your orders (e.g., shipping partners).</p>
            </div>
        </div>
        ${x()}
    `}async function le(e){e.innerHTML=`
        <div style="min-height: 70vh; padding: 120px 8%; max-width: 800px; margin: 0 auto;">
            <p class="eyebrow">LEGAL</p>
            <h1 style="font-size: 48px; margin-bottom: 40px;">Terms of Service</h1>
            
            <div style="color: var(--color-text-dark); line-height: 1.8;">
                <p>Last updated: August 2026</p>
                <h3 style="margin: 30px 0 15px;">1. Agreement to Terms</h3>
                <p>By accessing or using AshaCreates, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>
                
                <h3 style="margin: 30px 0 15px;">2. Handmade Nature of Products</h3>
                <p>All our jewelry is handcrafted. As a result, slight variations in color, size, and finish may occur. These are not defects but rather the unique characteristics of handmade items.</p>
                
                <h3 style="margin: 30px 0 15px;">3. Returns and Exchanges</h3>
                <p>We accept returns within 14 days of delivery for unworn items in their original packaging. Custom orders are final sale and cannot be returned or exchanged.</p>
            </div>
        </div>
        ${x()}
    `}n(`/`,(e,t)=>G(e,t)),n(`/shop`,(e,t)=>te(e,t)),n(`/product/:id`,(e,t)=>ne(e,t)),n(`/cart`,(e,t)=>re(e,t)),n(`/checkout`,(e,t)=>ie(e,t)),n(`/wishlist`,(e,t)=>ae(e,t)),n(`/story`,(e,t)=>oe(e)),n(`/journal`,(e,t)=>$(e)),n(`/contact`,(e,t)=>se(e)),n(`/privacy`,(e,t)=>ce(e)),n(`/terms`,(e,t)=>le(e)),o(),b(),a();