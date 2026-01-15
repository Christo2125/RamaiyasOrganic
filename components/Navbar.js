class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-6">
            <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <!-- Logo -->
                <div class="flex items-center gap-2">
                    <div class="h-10 w-auto text-brand-green flex items-center justify-center">
                                            <img src="./public/images/logo.jpg" alt="Ramaiah Organic Logo" class="h-40 w-auto object-contain rounded-lg pt-4">

                    </div>
                </div>

                <!-- Links -->
                <div class="hidden md:flex items-center gap-8">
                    <a href="index.html" class="text-gray-600 hover:text-brand-green font-medium transition-colors text-sm uppercase tracking-wide">Home</a>
                    <a href="about.html" class="text-gray-600 hover:text-brand-green font-medium transition-colors text-sm uppercase tracking-wide">About Us</a>
                    <a href="index.html#product-section" class="text-gray-600 hover:text-brand-green font-medium transition-colors text-sm uppercase tracking-wide">Products</a>
                </div>

                <!-- Actions -->
                <div class="flex items-center gap-6">
                    
                    <a href="contact.html">
                        <button class="bg-brand-yellow px-6 py-3 rounded-full font-semibold text-brand-dark hover:bg-yellow-300 transition-colors shadow-sm">
                            Contact Us
                        </button>
                    </a>
                </div>
            </div>
        </nav>
        `;

    // Re-initialize icons for this component
    if (window.lucide) window.lucide.createIcons();

    // Navbar Scroll Effect
    const navEl = this.querySelector("#navbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navEl.classList.add(
          "bg-brand-bg/90",
          "backdrop-blur-md",
          "py-4",
          "shadow-sm"
        );
        navEl.classList.remove("bg-transparent", "py-6");
      } else {
        navEl.classList.remove(
          "bg-brand-bg/90",
          "backdrop-blur-md",
          "py-4",
          "shadow-sm"
        );
        navEl.classList.add("bg-transparent", "py-6");
      }
    });
  }
}
customElements.define("app-navbar", Navbar);
