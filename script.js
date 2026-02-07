// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Loading Screen Simulation
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');
    const loadingProgress = document.querySelector('.loading-progress');
    const loadingVideo = document.getElementById('loadingVideo');
    
    // Simulate loading process
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        loadingProgress.style.width = `${progress}%`;
        
        if (progress >= 100) {
            clearInterval(loadingInterval);
            
            // Wait a bit more for video to play
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.transition = 'opacity 0.5s ease';
                
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    mainContent.classList.remove('hidden');
                    
                    // Pause video to save resources
                    if (loadingVideo) {
                        loadingVideo.pause();
                    }
                }, 500);
            }, 500);
        }
    }, 100);
    
    // Product Button Animation
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            
            // Reset animation after click
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Optional: Track clicks (for analytics)
            console.log('Product clicked:', this.parentElement.querySelector('h4').textContent);
        });
    });
    
    // Contact Button Animation
    const contactButtons = document.querySelectorAll('.contact-btn, .cs-btn');
    contactButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Parallax Effect for Background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const background = document.body;
        const rate = scrolled * -0.5;
        
        background.style.backgroundPosition = `center ${rate}px`;
    });
    
    // Category Section Highlight on Hover
    const categorySections = document.querySelectorAll('.category-section');
    categorySections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.7)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        });
    });
    
    // Auto-Update Year in Footer
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // WhatsApp Pre-filled Message Enhancement
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        // Add target="_blank" to open in new tab
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });
    
    // Add Confirmation Dialog for Orders (Optional)
    const orderButtons = document.querySelectorAll('.buy-btn');
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // You can enable confirmation dialog if needed
            /*
            const productName = this.parentElement.querySelector('h4').textContent;
            const confirmOrder = confirm(`Apakah anda yakin ingin membeli:\n${productName}?`);
            
            if (!confirmOrder) {
                e.preventDefault();
            }
            */
        });
    });
    
    // Initialize Tooltips for Payment Methods
    const paymentIcons = document.querySelectorAll('.payment-icon');
    paymentIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Mobile Menu Toggle (if needed in future)
    function initMobileMenu() {
        // This can be expanded if you add a hamburger menu
        console.log('Mobile menu ready for expansion');
    }
    
    // Initialize everything
    initMobileMenu();
    
    // Add console branding
    console.log('%c𝗞𝗔𝗜𝗭𝗬𝗘 𝗦𝗧𝗢𝗥𝗘 𝙍𝙀𝘼𝙇', 'color: #00ff88; font-size: 24px; font-weight: bold;');
    console.log('%cPremium Gaming Files Store', 'color: #00ccff; font-size: 16px;');
    console.log('%cOfficial Store Terpercaya', 'color: #ffffff; font-size: 14px;');
});