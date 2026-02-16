// Performance optimization and library integration script
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.checkLibraryLoading();
        this.optimizeAnimations();
        this.setupPreloaders();
        this.enableProgressiveEnhancement();
        this.setupErrorHandling();
        this.optimizeImages();
        this.setupIntersectionObservers();
        this.enableServiceWorker();
    }

    checkLibraryLoading() {
        const libraries = {
            'gsap': () => typeof gsap !== 'undefined',
            'ScrollTrigger': () => typeof ScrollTrigger !== 'undefined',
            'particlesJS': () => typeof particlesJS !== 'undefined',
            'Chart': () => typeof Chart !== 'undefined'
        };

        // Check if libraries are loaded
        Object.entries(libraries).forEach(([name, check]) => {
            if (!check()) {
                console.warn(`${name} library not loaded. Some animations may not work.`);
                this.loadLibraryFallback(name);
            }
        });

        // Initialize libraries when ready
        this.waitForLibraries().then(() => {
            this.initializeLibraries();
        });
    }

    async waitForLibraries() {
        const maxWaitTime = 10000; // 10 seconds
        const startTime = Date.now();
        
        while (Date.now() - startTime < maxWaitTime) {
            if (typeof gsap !== 'undefined' && typeof particlesJS !== 'undefined') {
                return true;
            }
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        console.warn('Some libraries failed to load within timeout period');
        return false;
    }

    loadLibraryFallback(libraryName) {
        const fallbackUrls = {
            'gsap': 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
            'ScrollTrigger': 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js',
            'particlesJS': 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js',
            'Chart': 'https://cdn.jsdelivr.net/npm/chart.js'
        };

        if (fallbackUrls[libraryName]) {
            const script = document.createElement('script');
            script.src = fallbackUrls[libraryName];
            script.async = true;
            document.head.appendChild(script);
        }
    }

    initializeLibraries() {
        // GSAP optimization
        if (typeof gsap !== 'undefined') {
            gsap.config({
                force3D: true,
                nullTargetWarn: false,
                trialWarn: false
            });

            // Register ScrollTrigger if available
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
                
                // Optimize ScrollTrigger performance
                ScrollTrigger.config({
                    limitCallbacks: true,
                    syncInterval: 150
                });
            }
        }

        // Chart.js optimization
        if (typeof Chart !== 'undefined') {
            Chart.defaults.animation.duration = 1000;
            Chart.defaults.responsive = true;
            Chart.defaults.maintainAspectRatio = false;
        }
    }

    optimizeAnimations() {
        // Reduce animations on low-end devices
        if (this.isLowEndDevice()) {
            document.documentElement.style.setProperty('--animation-duration', '0.2s');
            
            // Disable particles on mobile/low-end devices
            if (window.innerWidth < 768 || this.isLowEndDevice()) {
                const particlesContainer = document.getElementById('particles-js');
                if (particlesContainer) {
                    particlesContainer.style.display = 'none';
                }
            }
        }

        // Respect user preferences
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.disableAnimations();
        }

        // Pause animations when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimations();
            } else {
                this.resumeAnimations();
            }
        });
    }

    isLowEndDevice() {
        return (
            navigator.hardwareConcurrency <= 2 ||
            navigator.deviceMemory <= 2 ||
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        );
    }

    disableAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01s !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01s !important;
                scroll-behavior: auto !important;
            }
        `;
        document.head.appendChild(style);
    }

    pauseAnimations() {
        if (typeof gsap !== 'undefined') {
            gsap.globalTimeline.pause();
        }
        
        // Pause particle animations
        if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
            pJSDom[0].pJS.fn.vendors.start = function() {};
        }
    }

    resumeAnimations() {
        if (typeof gsap !== 'undefined') {
            gsap.globalTimeline.play();
        }
        
        // Resume particle animations
        if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
            pJSDom[0].pJS.fn.vendors.start();
        }
    }

    setupPreloaders() {
        // Preload critical images
        const criticalImages = [
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format',
            'https://images.unsplash.com/photo-1494790108755-2616b9ba4e42?w=150&h=150&fit=crop&crop=face&auto=format',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format'
        ];

        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });

        // Show loading indicator
        this.showLoadingIndicator();
        
        // Hide loading indicator when everything is ready
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hideLoadingIndicator();
            }, 1000);
        });
    }

    showLoadingIndicator() {
        const loader = document.createElement('div');
        loader.id = 'global-loader';
        loader.innerHTML = `
            <div class="fixed inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 z-[9999] flex items-center justify-center">
                <div class="text-center">
                    <div class="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p class="text-white font-medium">Loading AI Platform...</p>
                </div>
            </div>
        `;
        document.body.appendChild(loader);
    }

    hideLoadingIndicator() {
        const loader = document.getElementById('global-loader');
        if (loader) {
            if (typeof gsap !== 'undefined') {
                gsap.to(loader, {
                    duration: 0.5,
                    opacity: 0,
                    ease: "power2.out",
                    onComplete: () => {
                        loader.remove();
                    }
                });
            } else {
                loader.style.transition = 'opacity 0.5s ease';
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 500);
            }
        }
    }

    enableProgressiveEnhancement() {
        // Add CSS class to indicate JavaScript is available
        document.documentElement.classList.add('js-enabled');

        // Enhance forms with validation
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            this.enhanceForm(form);
        });

        // Add touch support for mobile devices
        if ('ontouchstart' in window) {
            document.documentElement.classList.add('touch-device');
        }

        // Add support for hover on non-touch devices
        if (!('ontouchstart' in window)) {
            document.documentElement.classList.add('hover-supported');
        }
    }

    enhanceForm(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add real-time validation
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            // Clear validation on input
            input.addEventListener('input', () => {
                this.clearFieldValidation(input);
            });
        });
    }

    validateField(field) {
        const isValid = field.checkValidity();
        const container = field.closest('.relative') || field.parentElement;
        
        if (!isValid) {
            container.classList.add('error');
            field.style.borderColor = '#ef4444';
        } else {
            container.classList.remove('error');
            field.style.borderColor = '';
        }
    }

    clearFieldValidation(field) {
        const container = field.closest('.relative') || field.parentElement;
        container.classList.remove('error');
        field.style.borderColor = '';
    }

    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.reportError('JavaScript Error', event.error.message, event.filename, event.lineno);
        });

        // Promise rejection handler
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.reportError('Promise Rejection', event.reason);
        });

        // Network error detection
        window.addEventListener('offline', () => {
            this.showNetworkError();
        });

        window.addEventListener('online', () => {
            this.hideNetworkError();
        });
    }

    reportError(type, message, filename = '', lineno = '') {
        // In a real application, you would send this to your error tracking service
        console.log('Error reported:', { type, message, filename, lineno, userAgent: navigator.userAgent });
    }

    showNetworkError() {
        const notification = document.createElement('div');
        notification.id = 'network-error';
        notification.innerHTML = `
            <div class="fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
                <div class="flex items-center space-x-2">
                    <i class="fas fa-wifi text-white"></i>
                    <span>Connection lost. Please check your internet.</span>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
    }

    hideNetworkError() {
        const notification = document.getElementById('network-error');
        if (notification) {
            notification.remove();
        }
    }

    optimizeImages() {
        // Lazy load images
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            }, { rootMargin: '50px' });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }

        // WebP support detection
        this.detectWebPSupport().then(supportsWebP => {
            if (supportsWebP) {
                document.documentElement.classList.add('webp-supported');
            }
        });
    }

    async detectWebPSupport() {
        return new Promise(resolve => {
            const webP = new Image();
            webP.onload = webP.onerror = () => {
                resolve(webP.height === 2);
            };
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }

    setupIntersectionObservers() {
        // Optimize animations to only run when elements are visible
        const animatedElements = document.querySelectorAll('[class*="animate"], [data-animate]');
        
        if ('IntersectionObserver' in window && animatedElements.length > 0) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in-view');
                    } else {
                        entry.target.classList.remove('animate-in-view');
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

            animatedElements.forEach(el => animationObserver.observe(el));
        }
    }

    enableServiceWorker() {
        // Register service worker for caching (if available)
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }

    // Performance monitoring
    measurePerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    console.log('Performance metrics:', {
                        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                        totalLoadTime: perfData.loadEventEnd - perfData.navigationStart
                    });
                }, 0);
            });
        }
    }

    // Cross-browser compatibility fixes
    addPolyfills() {
        // IntersectionObserver polyfill
        if (!('IntersectionObserver' in window)) {
            const script = document.createElement('script');
            script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
            document.head.appendChild(script);
        }

        // Smooth scroll polyfill
        if (!('scrollBehavior' in document.documentElement.style)) {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
            script.onload = () => {
                window.__forceSmoothScrollPolyfill__ = true;
                smoothscroll.polyfill();
            };
            document.head.appendChild(script);
        }
    }
}

// Initialize optimizer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const optimizer = new PerformanceOptimizer();
    optimizer.measurePerformance();
    optimizer.addPolyfills();
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}