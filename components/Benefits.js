class Benefits extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <section class="relative py-24 bg-brand-bg overflow-hidden">
            <div class="max-w-7xl mx-auto px-6 text-center">
                <h2 class="text-[12vw] md:text-[8vw] font-serif font-bold text-brand-dark leading-none mb-12">Benefit.</h2>
                
                <div class="relative max-w-4xl mx-auto h-[600px] flex items-center justify-center">
                    <div class="absolute w-[500px] h-[500px] bg-brand-green/10 rounded-full blur-3xl"></div>
                    <div class="absolute w-[400px] h-[400px] border border-brand-green/20 rounded-full animate-spin-slow"></div>

                    <div class="relative z-10 w-full h-full flex items-center justify-center">
                         <div class="relative z-20 transform rotate-[-5deg]">
                             <img 
                                src="./public/images/leaves.jpg" 
                                class="w-[300px] md:w-[500px] rounded-full object-cover mask-image-circle"
                                alt="Benefits visual"
                             />
                             <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 scale-75 md:scale-90 shadow-2xl rounded-[3rem] overflow-hidden">
                                <div class="w-40 h-52 bg-brand-green flex flex-col items-center justify-center border-t-4 border-white/20">
                                    <h3 class="text-3xl font-serif text-brand-dark mix-blend-overlay">ramaiah's</h3>
                                    <p class="text-[8px] text-white/70 mt-2 text-center px-4">Pure oils for better health</p>
                                </div>
                             </div>
                         </div>
                    </div>

                    <!-- Benefit Pills -->
                    <div class="reveal absolute top-[20%] left-0 md:left-10 bg-gray-200/80 backdrop-blur-sm pr-6 pl-2 py-2 rounded-full flex items-center gap-3 shadow-sm border border-white" style="transition-delay: 200ms;">
                        <span class="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-brand-dark">
                            <i data-lucide="heart" class="w-4.5 h-4.5"></i>
                        </span>
                        <div class="text-left">
                            <p class="text-[10px] text-gray-500">Rich in healthy fats</p>
                            <p class="text-sm font-bold text-brand-dark">Supports Heart Health</p>
                        </div>
                    </div>
                    <div class="reveal absolute top-[25%] right-0 md:right-10 bg-gray-200/80 backdrop-blur-sm pr-6 pl-2 py-2 rounded-full flex items-center gap-3 shadow-sm border border-white" style="transition-delay: 300ms;">
                        <span class="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-brand-dark">
                            <i data-lucide="sparkles" class="w-4.5 h-4.5"></i>
                        </span>
                        <div class="text-left">
                            <p class="text-[10px] text-gray-500">Vitamin E & Sesamol</p>
                            <p class="text-sm font-bold text-brand-dark">Natural Antioxidants</p>
                        </div>
                    </div>
                    <div class="reveal absolute bottom-[20%] left-4 md:left-20 bg-gray-200/80 backdrop-blur-sm pr-6 pl-2 py-2 rounded-full flex items-center gap-3 shadow-sm border border-white" style="transition-delay: 400ms;">
                        <span class="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-brand-dark">
                            <i data-lucide="leaf" class="w-4.5 h-4.5"></i>
                        </span>
                        <div class="text-left">
                            <p class="text-[10px] text-gray-500">100% cold-pressed & pure</p>
                            <p class="text-sm font-bold text-brand-dark">Straight From Nature</p>
                        </div>
                    </div>
                    <div class="reveal absolute bottom-[15%] right-4 md:right-20 bg-gray-200/80 backdrop-blur-sm pr-6 pl-2 py-2 rounded-full flex items-center gap-3 shadow-sm border border-white" style="transition-delay: 500ms;">
                        <span class="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-brand-dark">
                            <i data-lucide="zap" class="w-4.5 h-4.5"></i>
                        </span>
                        <div class="text-left">
                            <p class="text-[10px] text-gray-500">Medium-chain fatty acids</p>
                            <p class="text-sm font-bold text-brand-dark">Quick Energy Boost</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        `;
        
        if (window.lucide) window.lucide.createIcons();
    }
}
customElements.define('app-benefits', Benefits);
