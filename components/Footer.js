class Footer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <footer class="bg-brand-bg pt-20 pb-10 px-6 border-t border-gray-200">
            <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
                <div class="w-full md:w-1/3">
                    <div class="bg-gray-200 rounded-3xl p-8 relative overflow-hidden">
                        <h3 class="text-2xl font-bold mb-6 relative z-10">Subscribe for our newsletter</h3>
                        <form action="https://formspree.io/f/mjggkjpz" method="POST" class="flex gap-2 relative z-10">
                            <input type="email" name="email" required placeholder="Enter your email" class="w-full px-4 py-3 rounded-full bg-white/50 border-none outline-none focus:ring-2 focus:ring-brand-green/20">
                            <button type="submit" class="bg-brand-yellow px-6 py-3 rounded-full font-bold text-brand-dark hover:bg-yellow-300 transition-colors">Submit</button>
                        </form>
                        <div class="mt-8 relative z-10 flex justify-center">
                        </div>
                    </div>
                </div>

                <div class="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8">
                    <div>
                        <h4 class="text-gray-400 text-sm font-medium mb-4">Main Pages</h4>
                        <ul class="space-y-3">
                            <li><a href="index.html" class="text-brand-dark hover:text-brand-green transition-colors">Home</a></li>
                            <li><a href="about.html" class="text-brand-dark hover:text-brand-green transition-colors">About us</a></li>
                            <li><a href="contact.html" class="text-brand-dark hover:text-brand-green transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-gray-400 text-sm font-medium mb-4">Company</h4>
                        <ul class="space-y-3">
                            <li><a href="#" text-gray-400 title="Page under construction" color="gray" class="text-brand-dark hover:text-brand-green transition-colors">Shop</a></li>
                            <li><a href="#" title="Page under construction" color="gray" class="text-brand-dark hover:text-brand-green transition-colors">Product detail</a></li>
                            <li><a href="#" title="Page under construction" color="gray" class="text-brand-dark hover:text-brand-green transition-colors">Blog</a></li>
                            <li><a href="#" title="Page under construction" color="gray" class="text-brand-dark hover:text-brand-green transition-colors">Single blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-gray-400 text-sm font-medium mb-4">Utilities</h4>
                        <ul class="space-y-3">
                            <li><a href="#" title="Page under construction" class="text-brand-dark hover:text-brand-green transition-colors">404</a></li>
                            <li><a href="#" title="Page under construction" class="text-brand-dark hover:text-brand-green transition-colors">Protected</a></li>
                            <li><a href="#" title="Page under construction" class="text-brand-dark hover:text-brand-green transition-colors">Style Guide</a></li>
                            <li><a href="#" title="Page under construction" class="text-brand-dark hover:text-brand-green transition-colors">License</a></li>
                            <li><a href="#" title="Page under construction" class="text-brand-dark hover:text-brand-green transition-colors">Changelog</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex gap-4">
                    <a href="https://www.instagram.com/ramaiah_organic_udangudi?igsh=MXR2ZDZmM2pyZjRzNA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
                        <i data-lucide="instagram" class="w-5 h-5 text-gray-400 hover:text-brand-dark cursor-pointer"></i>
                    </a>
                </div>
            </div>
        </footer>
        `;

    if (window.lucide) window.lucide.createIcons();

    const form = this.querySelector("form");
    const input = form.querySelector("input");
    const btn = form.querySelector("button");
    const btnText = btn.innerHTML;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      btn.disabled = true;
      btn.innerHTML = `
        <svg class="animate-spin h-5 w-5 text-brand-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="fill-current opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>`;

      const formData = new FormData(form);
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          form.parentElement.innerHTML = `
            <div class="text-center py-4 bg-brand-green/10 rounded-2xl">
                <i data-lucide="party-popper" class="w-8 h-8 text-brand-green mx-auto mb-2"></i>
                <h4 class="font-bold text-brand-dark">You're Subscribed!</h4>
                <p class="text-sm text-gray-600">Thanks for joining us!</p>
            </div>`;
          if (window.lucide) window.lucide.createIcons();
        } else {
          throw new Error();
        }
      } catch (error) {
        alert("Submission failed. Please try again.");
        btn.disabled = false;
        btn.innerHTML = btnText;
      }
    });
  }
}
customElements.define("app-footer", Footer);
