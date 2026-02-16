// ==========================================
// BLOG PAGE SPECIFIC FUNCTIONALITY
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeBlogPage();
});

function initializeBlogPage() {
    setupBlogFiltering();
    setupBlogInteractions();
    animateBlogCards();
    setupReadingProgress();
    setupLoadMorePosts();
    initializeFeaturedArticle();
    setupNewsletterSignup();
}

// ==========================================
// BLOG FILTERING SYSTEM
// ==========================================

function setupBlogFiltering() {
    const filterTags = document.querySelectorAll('.tag[data-filter]');
    const blogCards = document.querySelectorAll('.blog-card[data-category]');
    
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active class from all tags
            filterTags.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tag
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterBlogPosts(filter);
            
            // Add feedback animation
            gsap.fromTo(this, 
                { scale: 1 }, 
                { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }
            );
        });
    });
}

function filterBlogPosts(filter) {
    const blogCards = document.querySelectorAll('.blog-card[data-category]');
    
    blogCards.forEach((card, index) => {
        let shouldShow = true;
        
        if (filter !== 'all') {
            const category = card.getAttribute('data-category');
            shouldShow = category === filter;
        }
        
        if (shouldShow) {
            gsap.to(card, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: 'power3.out'
            });
            card.style.display = 'block';
        } else {
            gsap.to(card, {
                opacity: 0,
                scale: 0.8,
                y: -20,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    card.style.display = 'none';
                }
            });
        }
    });
    
    // Show notification
    const visibleCount = document.querySelectorAll('.blog-card[data-category][style*="display: block"], .blog-card[data-category]:not([style*="display: none"])').length;
    if (typeof showNotification === 'function') {
        const categoryName = filter === 'all' ? 'articles' : `${filter.replace(/([A-Z])/g, ' $1').toLowerCase()} articles`;
        showNotification(`Found ${visibleCount} ${categoryName}`, 'info');
    }
}

// ==========================================
// BLOG INTERACTIONS
// ==========================================

function setupBlogInteractions() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        // Click to read article
        card.addEventListener('click', function() {
            const title = this.querySelector('h2, h3').textContent;
            openArticleModal(title, this);
        });
        
        // Hover effects
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                gsap.to(img, {
                    scale: 1.05,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
            
            // Animate author avatar
            const authorImg = this.querySelector('.flex.items-center img');
            if (authorImg) {
                gsap.to(authorImg, {
                    scale: 1.1,
                    rotation: 5,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img && !img.classList.contains('author-img')) {
                gsap.to(img, {
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
            
            const authorImg = this.querySelector('.flex.items-center img');
            if (authorImg) {
                gsap.to(authorImg, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
        
        // Arrow button interactions
        const arrowBtn = card.querySelector('button');
        if (arrowBtn) {
            arrowBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Arrow animation
                const icon = this.querySelector('i');
                gsap.to(icon, {
                    x: 5,
                    duration: 0.3,
                    yoyo: true,
                    repeat: 1,
                    ease: 'power2.inOut'
                });
                
                // Open article
                const title = card.querySelector('h2, h3').textContent;
                openArticleModal(title, card);
            });
        }
    });
}

function openArticleModal(title, card) {
    const author = card.querySelector('.flex.items-center span').textContent;
    const category = card.querySelector('[class*="text-"][class*="400"]')?.textContent || 'General';
    const readTime = card.querySelector('span:contains("min read"), span')?.textContent.match(/\d+ min read/)?.[0] || '5 min read';
    const imgSrc = card.querySelector('img:not(.w-8)')?.src;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    
    modal.innerHTML = `
        <div class="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 m-4 relative animate-scaleIn">
            <button class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10">
                <i class="fas fa-times text-xl"></i>
            </button>
            
            <div class="mb-8">
                ${imgSrc ? `<img src="${imgSrc}" alt="${title}" class="w-full h-80 object-cover rounded-2xl mb-6">` : ''}
                
                <div class="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                    <span>${new Date().toLocaleDateString()}</span>
                    <span>•</span>
                    <span>${readTime}</span>
                    <span>•</span>
                    <span class="text-cyan-400">${category}</span>
                </div>
                
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-6">${title}</h1>
                
                <div class="flex items-center space-x-3 mb-8">
                    <div class="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-white font-bold">
                        ${author.charAt(0)}
                    </div>
                    <div>
                        <p class="font-semibold text-white">${author}</p>
                        <p class="text-sm text-gray-400">Senior Tech Writer</p>
                    </div>
                </div>
            </div>
            
            <div class="prose prose-lg prose-invert max-w-none">
                <p class="text-gray-300 text-lg leading-relaxed mb-6">
                    This is a comprehensive article that would normally contain the full content. In a real implementation, 
                    you would fetch the complete article content from your CMS or database.
                </p>
                
                <h2 class="text-2xl font-bold text-white mb-4">Introduction</h2>
                <p class="text-gray-300 leading-relaxed mb-6">
                    The technology industry is evolving at an unprecedented pace, and staying ahead of the curve requires 
                    continuous learning and adaptation. In this article, we'll explore the key trends and strategies that 
                    will define the future of tech careers.
                </p>
                
                <h2 class="text-2xl font-bold text-white mb-4">Key Takeaways</h2>
                <ul class="text-gray-300 space-y-2 mb-6">
                    <li>• Artificial Intelligence is reshaping how we approach problem-solving</li>
                    <li>• Remote work has become a permanent fixture in the tech landscape</li>
                    <li>• Continuous learning is more important than ever before</li>
                    <li>• Soft skills are becoming increasingly valuable alongside technical skills</li>
                </ul>
                
                <h2 class="text-2xl font-bold text-white mb-4">Conclusion</h2>
                <p class="text-gray-300 leading-relaxed mb-8">
                    The future belongs to those who can adapt, learn, and grow with the changing technological landscape. 
                    By embracing these changes and focusing on continuous improvement, you'll be well-positioned for success 
                    in your career journey.
                </p>
            </div>
            
            <div class="border-t border-white/10 pt-8 mt-8">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div class="flex items-center space-x-4">
                        <button class="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors">
                            <i class="fas fa-heart"></i>
                            <span>24 likes</span>
                        </button>
                        <button class="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors">
                            <i class="fas fa-share"></i>
                            <span>Share</span>
                        </button>
                        <button class="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors">
                            <i class="fas fa-bookmark"></i>
                            <span>Save</span>
                        </button>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="text-sm text-gray-400">Share this article:</span>
                        <button class="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-colors">
                            <i class="fab fa-twitter text-white text-sm"></i>
                        </button>
                        <button class="w-8 h-8 rounded-full bg-blue-800 hover:bg-blue-900 flex items-center justify-center transition-colors">
                            <i class="fab fa-linkedin text-white text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('button');
    closeBtn.addEventListener('click', () => {
        gsap.to(modal, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => modal.remove()
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            gsap.to(modal, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => modal.remove()
            });
        }
    });
    
    // Animate modal content
    const modalContent = modal.querySelector('.glass-card');
    gsap.fromTo(modalContent, 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );
}

// ==========================================
// READING PROGRESS INDICATOR
// ==========================================

function setupReadingProgress() {
    const progressBar = document.querySelector('.reading-progress');
    if (!progressBar) return;
    
    function updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = Math.min(scrollPercent, 100) + '%';
    }
    
    window.addEventListener('scroll', updateProgress);
    updateProgress(); // Initial call
}

// ==========================================
// BLOG CARD ANIMATIONS
// ==========================================

function animateBlogCards() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    // Stagger animation on load
    gsap.fromTo(blogCards, 
        { 
            opacity: 0, 
            y: 50, 
            scale: 0.9,
            rotationX: -10
        },
        { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            rotationX: 0,
            duration: 0.8, 
            stagger: 0.1, 
            ease: 'power3.out',
            delay: 0.3
        }
    );
    
    // Parallax effect on scroll
    blogCards.forEach(card => {
        gsap.to(card, {
            y: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
}

// ==========================================
// FEATURED ARTICLE INTERACTIONS
// ==========================================

function initializeFeaturedArticle() {
    const featuredArticle = document.querySelector('.featured-article');
    if (!featuredArticle) return;
    
    // Animated border effect
    const borderGradient = featuredArticle.querySelector('::after');
    
    // Hover interactions
    featuredArticle.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.02,
            duration: 0.4,
            ease: 'power2.out'
        });
        
        // Animate tags
        const tags = this.querySelectorAll('.tag');
        tags.forEach((tag, index) => {
            gsap.to(tag, {
                scale: 1.1,
                duration: 0.3,
                delay: index * 0.05,
                ease: 'back.out(1.7)'
            });
        });
    });
    
    featuredArticle.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.out'
        });
        
        const tags = this.querySelectorAll('.tag');
        tags.forEach(tag => {
            gsap.to(tag, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ==========================================
// LOAD MORE POSTS
// ==========================================

function setupLoadMorePosts() {
    const loadMoreBtn = document.getElementById('load-more-posts');
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function() {
        const blogGrid = document.getElementById('blog-grid');
        const currentPosts = blogGrid.querySelectorAll('.blog-card').length;
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
        this.disabled = true;
        
        // Simulate loading new posts
        setTimeout(() => {
            const newPosts = generateNewBlogPosts(3);
            newPosts.forEach(post => {
                blogGrid.appendChild(post);
            });
            
            // Animate new posts
            const newPostElements = Array.from(blogGrid.children).slice(-3);
            gsap.fromTo(newPostElements, 
                { opacity: 0, y: 50, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
            
            // Reset button
            this.innerHTML = originalText;
            this.disabled = false;
            
            // Show notification
            if (typeof showNotification === 'function') {
                showNotification(`Loaded 3 more articles! Total: ${currentPosts + 3}`, 'success');
            }
            
            // Re-setup interactions for new posts
            setupBlogInteractions();
            
        }, 1500);
    });
}

function generateNewBlogPosts(count) {
    const titles = [
        'The Rise of Serverless Architecture in 2024',
        'Building Scalable Applications with Microservices',
        'The Art of Technical Leadership',
        'Mastering Data Structures and Algorithms',
        'The Future of Web Development'
    ];
    
    const authors = ['John Smith', 'Jane Doe', 'Alex Kim', 'Maria Garcia', 'Chris Johnson'];
    const categories = ['ai', 'career', 'skills', 'trends', 'interview'];
    const categoryColors = {
        'ai': 'text-cyan-400',
        'career': 'text-purple-400', 
        'skills': 'text-yellow-400',
        'trends': 'text-pink-400',
        'interview': 'text-green-400'
    };
    const categoryNames = {
        'ai': 'AI & Technology',
        'career': 'Career Tips',
        'skills': 'Skill Development', 
        'trends': 'Industry Trends',
        'interview': 'Interview Prep'
    };
    
    const posts = [];
    
    for (let i = 0; i < count; i++) {
        const title = titles[Math.floor(Math.random() * titles.length)];
        const author = authors[Math.floor(Math.random() * authors.length)];
        const category = categories[Math.floor(Math.random() * categories.length)];
        const readTime = Math.floor(Math.random() * 8) + 3;
        
        const post = document.createElement('article');
        post.className = 'blog-card p-6';
        post.setAttribute('data-category', category);
        
        post.innerHTML = `
            <div class="relative z-10">
                <img src="https://images.unsplash.com/photo-${1500000000 + Math.floor(Math.random() * 100000000)}?w=400&h=250&fit=crop&auto=format" 
                     alt="${title}" class="rounded-xl w-full h-48 object-cover mb-4">
                <div class="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                    <span>${new Date().toLocaleDateString()}</span>
                    <span>•</span>
                    <span>${readTime} min read</span>
                    <span>•</span>
                    <span class="${categoryColors[category]}">${categoryNames[category]}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-3 hover:text-cyan-400 transition-colors">
                    ${title}
                </h3>
                <p class="text-gray-400 text-sm mb-4 leading-relaxed">
                    Discover the latest trends and best practices in modern software development. Learn from industry experts and stay ahead of the curve.
                </p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                        <img src="https://images.unsplash.com/photo-${1500000000 + Math.floor(Math.random() * 100000000)}?w=32&h=32&fit=crop&crop=face&auto=format" 
                             alt="Author" class="w-8 h-8 rounded-full">
                        <span class="text-sm text-gray-300">${author}</span>
                    </div>
                    <button class="text-cyan-400 hover:text-cyan-300 transition-colors">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        
        posts.push(post);
    }
    
    return posts;
}

// ==========================================
// NEWSLETTER SIGNUP
// ==========================================

function setupNewsletterSignup() {
    const newsletterForm = document.querySelector('.glass-card:has(input[type="email"])');
    if (!newsletterForm) return;
    
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const subscribeBtn = newsletterForm.querySelector('button');
    
    if (!emailInput || !subscribeBtn) return;
    
    subscribeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        if (!email) {
            emailInput.focus();
            gsap.to(emailInput, {
                x: -10,
                duration: 0.1,
                yoyo: true,
                repeat: 3,
                ease: 'power2.inOut'
            });
            return;
        }
        
        if (!isValidEmail(email)) {
            if (typeof showNotification === 'function') {
                showNotification('Please enter a valid email address', 'warning');
            }
            return;
        }
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Subscribing...';
        this.disabled = true;
        
        // Simulate subscription
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check mr-2"></i>Subscribed!';
            this.classList.remove('btn-primary');
            this.classList.add('bg-green-600');
            
            emailInput.value = '';
            
            if (typeof showNotification === 'function') {
                showNotification('🎉 Successfully subscribed! Welcome to our community!', 'success');
            }
            
            // Add celebration animation
            createSuccessParticles(this);
            
            // Reset after delay
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                this.classList.add('btn-primary');
                this.classList.remove('bg-green-600');
            }, 3000);
            
        }, 2000);
    });
    
    // Enter key handling
    emailInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            subscribeBtn.click();
        }
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function createSuccessParticles(element) {
    const rect = element.getBoundingClientRect();
    const particles = ['🎉', '✨', '🎊', '⭐', '💫'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'fixed pointer-events-none z-100';
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = (rect.left + rect.width/2) + 'px';
        particle.style.top = (rect.top + rect.height/2) + 'px';
        particle.style.fontSize = '20px';
        
        document.body.appendChild(particle);
        
        gsap.to(particle, {
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            rotation: Math.random() * 360,
            opacity: 0,
            scale: 0,
            duration: 1.5,
            ease: 'power2.out',
            onComplete: () => particle.remove()
        });
    }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function setupScrollAnimations() {
    // Animate elements on scroll
    const animateOnScroll = document.querySelectorAll('.glass-card, .tag, h1, h2, p');
    
    animateOnScroll.forEach(element => {
        gsap.fromTo(element, 
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function() {
    setupScrollAnimations();
});