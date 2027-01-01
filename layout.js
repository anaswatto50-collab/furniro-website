// ==================== PART 1: NAVBAR ====================
const navbarHTML = `
  <header class="w-full bg-white sticky top-0 z-40 border-b border-gray-100">
    <div class="max-w-[1440px] mx-auto h-[80px] md:h-[100px] px-4 sm:px-8 lg:px-[54px] flex items-center justify-between">
      <a href="home.html" class="flex items-center gap-[5px] shrink-0">
        <img src="images/logo-forniro.png" alt="Furniro Logo" class="w-[40px] sm:w-[50px] h-auto object-contain" />
        <span class="font-montserrat font-bold text-[26px] sm:text-[34px] leading-none text-black">Furniro</span>
      </a>

      <nav class="hidden md:flex items-center gap-8 lg:gap-[75px] text-[16px] font-medium text-black">
        <a href="home.html" class="nav-link hover:text-[#B88E2F] transition">Home</a>
        <a href="shop.html" class="nav-link hover:text-[#B88E2F] transition">Shop</a>
        <a href="#" class="nav-link hover:text-[#B88E2F] transition">About</a>
        <a href="#" class="nav-link hover:text-[#B88E2F] transition">Contact</a>
      </nav>

      <div class="flex items-center gap-4 sm:gap-6 lg:gap-[45px]">
        <button aria-label="Account" class="hover:opacity-75 transition">
          <img src="images/account-icon.png" alt="Account" class="w-[22px] sm:w-[28px] h-[22px] sm:h-[28px] object-contain" />
        </button>
        <button aria-label="Search" class="hover:opacity-75 transition">
          <img src="images/search-icon.png" alt="Search" class="w-[22px] sm:w-[28px] h-[22px] sm:h-[28px] object-contain" />
        </button>
        <button aria-label="Wishlist" class="hidden sm:block hover:opacity-75 transition">
          <img src="images/heart-icon.png" alt="Wishlist" class="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px] object-contain" />
        </button>
       ${window.location.pathname.includes('product-comparison.html') 
  ? `<a href="cart.html" aria-label="Cart" class="hover:opacity-75 transition cursor-pointer">
       <img src="images/cart-icon.png" alt="Cart" class="w-[22px] sm:w-[28px] h-[22px] sm:h-[28px] object-contain" />
     </a>`
  : `<button onclick="openCartSidebar()" aria-label="Cart" class="hover:opacity-75 transition cursor-pointer">
       <img src="images/cart-icon.png" alt="Cart" class="w-[22px] sm:w-[28px] h-[22px] sm:h-[28px] object-contain" />
     </button>`
}
        <button id="menu-btn" aria-label="Open Menu" class="md:hidden p-1 focus:outline-none">
          <svg class="w-7 h-7 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3 text-[16px] font-medium">
      <a href="home.html" class="block hover:text-[#B88E2F]">Home</a>
      <a href="shop.html" class="block hover:text-[#B88E2F]">Shop</a>
      <a href="#" class="block hover:text-[#B88E2F]">About</a>
      <a href="#" class="block hover:text-[#B88E2F]">Contact</a>
    </div>
  </header>
`;
// ==================== PART 2: FOOTER ====================
const footerHTML = `
  <footer class="w-full bg-white border-t border-black/[0.17] pt-10 lg:pt-[48px] pb-8 lg:pb-[38px]">
    <div class="max-w-[1240px] mx-auto px-4 xl:px-0">
      <div class="flex flex-col lg:flex-row justify-between gap-10 lg:gap-8 pb-10 lg:pb-[48px]">
        
        <div class="w-full lg:w-[285px] shrink-0">
          <a href="home.html" class="inline-block font-bold text-[24px] leading-none text-black mb-6 lg:mb-[50px]">Funiro.</a>
          <p class="font-normal text-[15px] sm:text-[16px] leading-[1.5] text-[#9F9F9F]">
            400 University Drive Suite 200 Coral Gables,<br>FL 33134 USA
          </p>
        </div>

        <div>
          <h4 class="font-medium text-[16px] leading-none text-[#9F9F9F] mb-6 lg:mb-[55px]">Links</h4>
          <ul class="space-y-4 lg:space-y-[46px] font-medium text-[16px] leading-none text-black">
            <li><a href="home.html" class="hover:text-[#B88E2F] transition">Home</a></li>
            <li><a href="shop.html" class="hover:text-[#B88E2F] transition">Shop</a></li>
            <li><a href="#" class="hover:text-[#B88E2F] transition">About</a></li>
            <li><a href="#" class="hover:text-[#B88E2F] transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-medium text-[16px] leading-none text-[#9F9F9F] mb-6 lg:mb-[55px]">Help</h4>
          <ul class="space-y-4 lg:space-y-[46px] font-medium text-[16px] leading-none text-black">
            <li><a href="#" class="hover:text-[#B88E2F] transition">Payment Options</a></li>
            <li><a href="#" class="hover:text-[#B88E2F] transition">Returns</a></li>
            <li><a href="#" class="hover:text-[#B88E2F] transition">Privacy Policies</a></li>
          </ul>
        </div>

        <div class="w-full sm:w-auto lg:w-[286px] shrink-0">
          <h4 class="font-medium text-[16px] leading-none text-[#9F9F9F] mb-6 lg:mb-[53px]">Newsletter</h4>
          <form class="flex items-center gap-[11px]">
            <input type="email" placeholder="Enter Your Email Address" class="w-full sm:w-[200px] min-w-0 border-b border-black pb-1 text-[14px] font-normal text-black placeholder-[#9F9F9F] focus:outline-none focus:border-[#B88E2F]" />
            <button type="submit" class="shrink-0 border-b border-black pb-1 text-[14px] font-medium text-black uppercase hover:text-[#B88E2F] hover:border-[#B88E2F] transition">SUBSCRIBE</button>
          </form>
        </div>

      </div>

      <div class="border-t border-[#D9D9D9] pt-6 lg:pt-[35px]">
        <p class="font-normal text-[14px] sm:text-[16px] leading-none text-black">2023 furino. All rights reserved</p>
      </div>
    </div>
  </footer>
`;
// ==================== PART 3: CART SIDEBAR & LOGIC ====================
const cartSidebarHTML = `
  <div id="cart-backdrop" onclick="closeCartSidebar()" class="fixed inset-0 bg-black/25 z-50 hidden"></div>

  <aside id="cart-sidebar" class="fixed top-0 right-0 w-full max-w-[417px] h-full sm:h-[746px] max-h-screen bg-white z-50 shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col justify-between p-5 sm:p-[28px]">
    <div>
      <div class="flex items-center justify-between pb-[26px] border-b border-[#D9D9D9] sm:mr-[40px]">
        <h2 class="text-[22px] sm:text-[24px] font-semibold leading-none text-black">Shopping Cart</h2>
        <button onclick="closeCartSidebar()" aria-label="Close Cart" class="text-[#9F9F9F] hover:text-black transition cursor-pointer text-[20px]">✕</button>
      </div>

      <div class="mt-[32px] sm:mt-[42px] space-y-[20px] max-h-[380px] overflow-y-auto pr-1">
        <div class="flex items-center justify-between gap-3">
          <div class="w-[90px] h-[90px] sm:w-[108px] sm:h-[105px] rounded-[10px] bg-[#F9F1E7] shrink-0 flex items-center justify-center p-2">
            <img src="images/cart-sofa-1.png" alt="Asgaard sofa" class="w-full h-full object-contain" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-[15px] sm:text-[16px] font-normal text-black truncate">Asgaard sofa</h3>
            <div class="mt-[8px] flex items-center gap-[15px] text-[12px]">
              <span class="text-[16px] font-light text-black">1</span>
              <span class="font-light text-black">X</span>
              <span class="font-medium text-[#B88E2F]">Rs. 250,000.00</span>
            </div>
          </div>
          <button onclick="this.parentElement.remove()" class="w-[20px] h-[20px] rounded-full bg-[#9F9F9F] text-white flex items-center justify-center text-[11px] hover:bg-black shrink-0">✕</button>
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="w-[90px] h-[90px] sm:w-[108px] sm:h-[105px] rounded-[10px] bg-[#F9F1E7] shrink-0 flex items-center justify-center p-2">
            <img src="images/cart-sofa-2.png" alt="Casalliving Wood" class="w-full h-full object-contain" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-[15px] sm:text-[16px] font-normal text-black truncate">Casalliving Wood</h3>
            <div class="mt-[8px] flex items-center gap-[15px] text-[12px]">
              <span class="text-[16px] font-light text-black">1</span>
              <span class="font-light text-black">X</span>
              <span class="font-medium text-[#B88E2F]">Rs. 270,000.00</span>
            </div>
          </div>
          <button onclick="this.parentElement.remove()" class="w-[20px] h-[20px] rounded-full bg-[#9F9F9F] text-white flex items-center justify-center text-[11px] hover:bg-black shrink-0">✕</button>
        </div>
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between pb-[23px] sm:pr-[35px]">
        <span class="text-[16px] font-normal text-black">Subtotal</span>
        <span class="text-[16px] font-semibold text-[#B88E2F]">Rs. 520,000.00</span>
      </div>
      <hr class="border-[#D9D9D9] mb-[26px]" />
      <div class="flex flex-wrap items-center gap-[10px] sm:gap-[14px]">
        <a href="#" class="px-[26px] sm:px-[30px] py-[6px] rounded-[50px] border border-black text-[12px] text-black hover:bg-black hover:text-white transition">Cart</a>
        <a href="#" class="px-[26px] sm:px-[30px] py-[6px] rounded-[50px] border border-black text-[12px] text-black hover:bg-black hover:text-white transition">Checkout</a>
        <a href="#" class="px-[26px] sm:px-[30px] py-[6px] rounded-[50px] border border-black text-[12px] text-black hover:bg-black hover:text-white transition">Comparison</a>
      </div>
    </div>
  </aside>
`;

document.addEventListener('DOMContentLoaded', () => {
  const navBox = document.getElementById('navbar');
  const footerBox = document.getElementById('footer');
  if (navBox) navBox.innerHTML = navbarHTML;
  if (footerBox) footerBox.innerHTML = footerHTML;
  if (!window.location.pathname.includes('product-comparison.html')) {
  document.body.insertAdjacentHTML('beforeend', cartSidebarHTML);
}

  const currentPage = window.location.pathname.split('/').pop() || 'home.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('text-[#B88E2F]', 'font-semibold');
    }
  });

  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }
});

function openCartSidebar() {
  document.getElementById('cart-backdrop').classList.remove('hidden');
  document.getElementById('cart-sidebar').classList.remove('translate-x-full');
}

function closeCartSidebar() {
  document.getElementById('cart-backdrop').classList.add('hidden');
  document.getElementById('cart-sidebar').classList.add('translate-x-full');
}
