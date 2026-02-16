// ==========================================
// JOBS PAGE SPECIFIC FUNCTIONALITY
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeJobsPage();
});

function initializeJobsPage() {
    setupJobFiltering();
    setupJobSearch();
    setupJobInteractions();
    animateJobCards();
    setupLoadMore();
    initializeFilterStyles();
}

// ==========================================
// JOB FILTERING SYSTEM
// ==========================================

function setupJobFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    // Add CSS for filter buttons
    const filterStyles = `
        .filter-btn {
            padding: 0.75rem 1.5rem;
            border-radius: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
            color: #9ca3af;
            font-weight: 500;
            font-size: 0.875rem;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            cursor: pointer;
        }
        
        .filter-btn:hover {
            border-color: rgba(34, 211, 238, 0.5);
            color: #22d3ee;
            background: rgba(34, 211, 238, 0.1);
        }
        
        .filter-btn.active {
            border-color: rgba(34, 211, 238, 0.8);
            background: linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(168, 85, 247, 0.2));
            color: #ffffff;
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.3);
        }
    `;
    
    // Add styles to document
    const styleSheet = document.createElement('style');
    styleSheet.textContent = filterStyles;
    document.head.appendChild(styleSheet);
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterJobs(filter);
            
            // Add feedback animation
            gsap.fromTo(this, 
                { scale: 1 }, 
                { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }
            );
        });
    });
}

function filterJobs(filter) {
    const jobCards = document.querySelectorAll('.job-card');
    
    jobCards.forEach((card, index) => {
        let shouldShow = true;
        
        if (filter === 'remote') {
            const location = card.querySelector('p').textContent.toLowerCase();
            shouldShow = location.includes('remote') || location.includes('anywhere');
        } else if (filter === 'senior') {
            const title = card.querySelector('h4').textContent.toLowerCase();
            shouldShow = title.includes('senior') || title.includes('lead') || title.includes('principal');
        } else if (filter === 'startup') {
            const company = card.querySelector('h3').textContent;
            const startupCompanies = ['Stripe', 'Airbnb', 'Figma', 'Notion'];
            shouldShow = startupCompanies.includes(company);
        }
        
        if (shouldShow) {
            gsap.to(card, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                delay: index * 0.1,
                ease: 'power2.out'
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
    const visibleCount = document.querySelectorAll('.job-card[style*="display: block"], .job-card:not([style*="display: none"])').length;
    if (typeof showNotification === 'function') {
        showNotification(`Found ${visibleCount} matching jobs`, 'info');
    }
}

// ==========================================
// JOB SEARCH FUNCTIONALITY
// ==========================================

function setupJobSearch() {
    const searchInput = document.getElementById('job-search');
    const magicButton = searchInput?.parentElement.querySelector('button');
    
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value);
        }, 300);
    });
    
    // Magic AI search button
    magicButton?.addEventListener('click', function() {
        const currentValue = searchInput.value.trim();
        if (!currentValue) {
            // Auto-fill with AI suggestion
            const suggestions = [
                'React developer with 3+ years experience',
                'Senior frontend engineer at tech companies',
                'Full stack developer remote positions',
                'UI/UX designer with Figma experience'
            ];
            const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
            
            // Typewriter effect
            typewriterEffect(searchInput, randomSuggestion);
        } else {
            // Enhance current search with AI
            enhanceSearch(currentValue);
        }
        
        // Add magic sparkle animation
        createSparkleEffect(this);
    });
    
    // Enter key handling
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch(this.value);
        }
    });
}

function performSearch(query) {
    if (!query.trim()) {
        // Reset all cards to visible
        const jobCards = document.querySelectorAll('.job-card');
        jobCards.forEach(card => {
            card.style.display = 'block';
            gsap.to(card, { opacity: 1, scale: 1, duration: 0.3 });
        });
        return;
    }
    
    const jobCards = document.querySelectorAll('.job-card');
    let matchCount = 0;
    
    jobCards.forEach((card, index) => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        const company = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const skills = Array.from(card.querySelectorAll('span')).map(span => span.textContent.toLowerCase());
        
        const searchTerm = query.toLowerCase();
        const matches = title.includes(searchTerm) || 
                       company.includes(searchTerm) || 
                       description.includes(searchTerm) ||
                       skills.some(skill => skill.includes(searchTerm));
        
        if (matches) {
            matchCount++;
            card.style.display = 'block';
            gsap.fromTo(card, 
                { opacity: 0, y: 20, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, delay: index * 0.05, ease: 'power2.out' }
            );
            
            // Highlight matching terms
            highlightSearchTerms(card, searchTerm);
        } else {
            gsap.to(card, {
                opacity: 0,
                scale: 0.8,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    card.style.display = 'none';
                }
            });
        }
    });
    
    // Show search results notification
    if (typeof showNotification === 'function') {
        showNotification(`Found ${matchCount} jobs matching "${query}"`, matchCount > 0 ? 'success' : 'warning');
    }
}

function highlightSearchTerms(card, searchTerm) {
    // Remove previous highlights
    const existingHighlights = card.querySelectorAll('.search-highlight');
    existingHighlights.forEach(el => {
        el.replaceWith(document.createTextNode(el.textContent));
    });
    
    // Add new highlights
    const textElements = card.querySelectorAll('h4, p');
    textElements.forEach(element => {
        const text = element.textContent;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        if (regex.test(text)) {
            element.innerHTML = text.replace(regex, '<span class="search-highlight" style="background: rgba(34, 211, 238, 0.3); padding: 2px 4px; border-radius: 4px; color: #22d3ee;">$1</span>');
        }
    });
}

function typewriterEffect(input, text) {
    let index = 0;
    input.value = '';
    input.focus();
    
    const typeInterval = setInterval(() => {
        input.value += text[index];
        index++;
        
        if (index >= text.length) {
            clearInterval(typeInterval);
            // Trigger search after typing completes
            setTimeout(() => performSearch(text), 500);
        }
    }, 50);
}

function enhanceSearch(query) {
    // AI-powered search enhancement suggestions
    const enhancements = {
        'react': 'React developer with TypeScript and Node.js experience',
        'frontend': 'Frontend engineer with modern JavaScript frameworks',
        'backend': 'Backend developer with cloud experience',
        'full stack': 'Full stack developer with DevOps knowledge',
        'senior': 'Senior level position with leadership opportunities'
    };
    
    const lowerQuery = query.toLowerCase();
    for (const [key, enhancement] of Object.entries(enhancements)) {
        if (lowerQuery.includes(key)) {
            const searchInput = document.getElementById('job-search');
            typewriterEffect(searchInput, enhancement);
            break;
        }
    }
}

// ==========================================
// JOB CARD INTERACTIONS
// ==========================================

function setupJobInteractions() {
    const jobCards = document.querySelectorAll('.job-card');
    
    jobCards.forEach(card => {
        // Apply button interactions
        const applyButton = card.querySelector('button:first-of-type');
        const favoriteButton = card.querySelector('button:last-of-type');
        
        if (applyButton) {
            applyButton.addEventListener('click', function(e) {
                e.stopPropagation();
                handleJobApplication(card);
            });
        }
        
        if (favoriteButton) {
            favoriteButton.addEventListener('click', function(e) {
                e.stopPropagation();
                handleJobFavorite(card, this);
            });
        }
        
        // Card click for details
        card.addEventListener('click', function() {
            showJobDetails(card);
        });
        
        // Card hover effects
        card.addEventListener('mouseenter', function() {
            const matchRing = this.querySelector('.match-ring svg circle:last-child');
            if (matchRing) {
                gsap.to(matchRing, {
                    strokeWidth: 6,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const matchRing = this.querySelector('.match-ring svg circle:last-child');
            if (matchRing) {
                gsap.to(matchRing, {
                    strokeWidth: 4,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });
}

function handleJobApplication(card) {
    const companyName = card.querySelector('h3').textContent;
    const jobTitle = card.querySelector('h4').textContent;
    
    // Application animation
    const applyButton = card.querySelector('button:first-of-type');
    const originalText = applyButton.innerHTML;
    
    // Change button state
    applyButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Applying...';
    applyButton.disabled = true;
    
    // Simulate application process
    setTimeout(() => {
        applyButton.innerHTML = '<i class="fas fa-check mr-2"></i>Applied!';
        applyButton.classList.remove('bg-gradient-to-r');
        applyButton.classList.add('bg-green-600');
        
        // Show success notification
        if (typeof showNotification === 'function') {
            showNotification(`Successfully applied to ${jobTitle} at ${companyName}!`, 'success');
        }
        
        // Add applied badge
        const badge = document.createElement('div');
        badge.className = 'absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full';
        badge.textContent = 'Applied';
        card.style.position = 'relative';
        card.appendChild(badge);
        
        // Animate badge
        gsap.fromTo(badge, 
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
        );
        
    }, 2000);
}

function handleJobFavorite(card, button) {
    const heartIcon = button.querySelector('i');
    const isFavorited = heartIcon.classList.contains('fas');
    
    if (isFavorited) {
        // Remove from favorites
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
        button.classList.remove('text-red-400', 'border-red-400');
        button.classList.add('text-gray-400', 'border-gray-600');
        
        if (typeof showNotification === 'function') {
            showNotification('Removed from favorites', 'info');
        }
    } else {
        // Add to favorites
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
        button.classList.remove('text-gray-400', 'border-gray-600');
        button.classList.add('text-red-400', 'border-red-400');
        
        if (typeof showNotification === 'function') {
            showNotification('Added to favorites', 'success');
        }
        
        // Heart animation
        gsap.fromTo(heartIcon, 
            { scale: 1 },
            { scale: 1.5, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.inOut' }
        );
        
        // Create floating hearts
        createFloatingHearts(button);
    }
}

function showJobDetails(card) {
    const companyName = card.querySelector('h3').textContent;
    const jobTitle = card.querySelector('h4').textContent;
    const matchScore = card.getAttribute('data-match');
    
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    
    modal.innerHTML = `
        <div class="glass-card max-w-2xl w-full p-8 m-4 relative animate-scaleIn">
            <button class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                <i class="fas fa-times text-xl"></i>
            </button>
            
            <div class="text-center mb-6">
                <h2 class="text-3xl font-bold text-white mb-2">${jobTitle}</h2>
                <p class="text-xl text-cyan-400">${companyName}</p>
                <div class="inline-flex items-center mt-4 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
                    <span class="text-2xl font-bold text-white mr-2">${matchScore}%</span>
                    <span class="text-cyan-300">Match Score</span>
                </div>
            </div>
            
            <div class="space-y-6 text-gray-300">
                <div>
                    <h3 class="text-lg font-semibold text-white mb-3">Job Description</h3>
                    <p class="leading-relaxed">We're looking for a talented engineer to join our team and help build the next generation of web applications. You'll work with cutting-edge technologies and collaborate with world-class engineers to solve complex problems at scale.</p>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-white mb-3">Requirements</h3>
                    <ul class="list-disc list-inside space-y-1">
                        <li>5+ years of software development experience</li>
                        <li>Strong proficiency in JavaScript and React</li>
                        <li>Experience with modern frontend tools and practices</li>
                        <li>Excellent problem-solving and communication skills</li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-white mb-3">What We Offer</h3>
                    <ul class="list-disc list-inside space-y-1">
                        <li>Competitive salary and equity package</li>
                        <li>Comprehensive health, dental, and vision insurance</li>
                        <li>Flexible work arrangements and unlimited PTO</li>
                        <li>Professional development opportunities</li>
                    </ul>
                </div>
            </div>
            
            <div class="flex space-x-4 mt-8">
                <button class="flex-1 btn-primary">
                    <i class="fas fa-paper-plane mr-2"></i>Apply Now
                </button>
                <button class="btn-secondary">
                    <i class="fas fa-share mr-2"></i>Share Job
                </button>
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
}

// ==========================================
// ANIMATION EFFECTS
// ==========================================

function animateJobCards() {
    const jobCards = document.querySelectorAll('.job-card');
    
    // Stagger animation on load
    gsap.fromTo(jobCards, 
        { 
            opacity: 0, 
            y: 50, 
            scale: 0.9,
            rotationX: -15
        },
        { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            rotationX: 0,
            duration: 0.8, 
            stagger: 0.1, 
            ease: 'power3.out',
            delay: 0.5
        }
    );
    
    // Animate match rings
    jobCards.forEach((card, index) => {
        const matchRing = card.querySelector('.match-ring svg circle:last-child');
        if (matchRing) {
            const matchScore = parseInt(card.getAttribute('data-match'));
            const circumference = 2 * Math.PI * 35;
            const offset = circumference - (matchScore / 100) * circumference;
            
            gsap.fromTo(matchRing, 
                { strokeDashoffset: circumference },
                { 
                    strokeDashoffset: offset,
                    duration: 1.5,
                    delay: 0.8 + (index * 0.1),
                    ease: 'power3.out'
                }
            );
        }
    });
}

function createSparkleEffect(element) {
    const sparkles = [];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'fixed pointer-events-none z-50';
        sparkle.innerHTML = '✨';
        sparkle.style.left = (rect.left + rect.width/2) + 'px';
        sparkle.style.top = (rect.top + rect.height/2) + 'px';
        sparkle.style.fontSize = '12px';
        
        document.body.appendChild(sparkle);
        sparkles.push(sparkle);
        
        gsap.to(sparkle, {
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
            opacity: 0,
            scale: 0,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => sparkle.remove()
        });
    }
}

function createFloatingHearts(element) {
    const hearts = ['❤️', '💖', '💝'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.className = 'fixed pointer-events-none z-50';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = rect.left + 'px';
        heart.style.top = rect.top + 'px';
        heart.style.fontSize = '14px';
        
        document.body.appendChild(heart);
        
        gsap.to(heart, {
            x: (Math.random() - 0.5) * 60,
            y: -50 - Math.random() * 30,
            opacity: 0,
            duration: 1,
            delay: i * 0.1,
            ease: 'power2.out',
            onComplete: () => heart.remove()
        });
    }
}

// ==========================================
// LOAD MORE FUNCTIONALITY
// ==========================================

function setupLoadMore() {
    const loadMoreBtn = document.getElementById('load-more');
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function() {
        const jobsContainer = document.getElementById('jobs-container');
        const currentCards = jobsContainer.querySelectorAll('.job-card').length;
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
        this.disabled = true;
        
        // Simulate loading new jobs
        setTimeout(() => {
            const newJobs = generateNewJobCards(3);
            newJobs.forEach(job => {
                jobsContainer.appendChild(job);
            });
            
            // Animate new cards
            const newCards = Array.from(jobsContainer.children).slice(-3);
            gsap.fromTo(newCards, 
                { opacity: 0, y: 50, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
            
            // Reset button
            this.innerHTML = originalText;
            this.disabled = false;
            
            // Show notification
            if (typeof showNotification === 'function') {
                showNotification(`Loaded 3 more jobs! Total: ${currentCards + 3}`, 'success');
            }
            
            // Re-setup interactions for new cards
            setupJobInteractions();
            
        }, 1500);
    });
}

function generateNewJobCards(count) {
    const companies = ['Spotify', 'Uber', 'Airbnb', 'Shopify', 'Discord', 'Figma'];
    const positions = ['Software Engineer', 'Product Manager', 'Design Lead', 'Data Scientist'];
    const locations = ['San Francisco, CA', 'New York, NY', 'Remote', 'Seattle, WA'];
    const skills = [
        ['Python', 'Django', 'AWS', 'Docker'],
        ['React', 'Node.js', 'MongoDB', 'GraphQL'],
        ['Vue.js', 'TypeScript', 'Azure', 'Redis'],
        ['Angular', 'Java', 'Kubernetes', 'MySQL']
    ];
    
    const cards = [];
    
    for (let i = 0; i < count; i++) {
        const company = companies[Math.floor(Math.random() * companies.length)];
        const position = positions[Math.floor(Math.random() * positions.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];
        const skillSet = skills[Math.floor(Math.random() * skills.length)];
        const matchScore = Math.floor(Math.random() * 30) + 70; // 70-99%
        const salary = `$${Math.floor(Math.random() * 100 + 120)}k - $${Math.floor(Math.random() * 100 + 160)}k`;
        
        const card = document.createElement('div');
        card.className = 'job-card glass-card p-6 group hover:scale-105 transition-all duration-500';
        card.setAttribute('data-match', matchScore);
        
        card.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <div class="flex items-center space-x-3">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-400 flex items-center justify-center text-white font-bold text-lg">
                        ${company[0]}
                    </div>
                    <div>
                        <h3 class="font-semibold text-lg text-white">${company}</h3>
                        <p class="text-sm text-gray-400">${location}</p>
                    </div>
                </div>
                <div class="match-ring">
                    <svg class="w-full h-full">
                        <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="4"/>
                        <circle cx="40" cy="40" r="35" fill="none" stroke="url(#gradient-${matchScore})" stroke-width="4" 
                                stroke-dasharray="219.9" stroke-dashoffset="${219.9 - (matchScore/100) * 219.9}" stroke-linecap="round"/>
                    </svg>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <span class="text-sm font-bold text-white">${matchScore}%</span>
                    </div>
                </div>
            </div>
            
            <div class="mb-4">
                <h4 class="text-xl font-bold text-white mb-2">${position}</h4>
                <p class="text-gray-400 text-sm mb-4">Join our team and help build innovative products that millions of users love. Work with cutting-edge technologies in a fast-paced environment.</p>
                
                <div class="flex flex-wrap gap-2 mb-4">
                    ${skillSet.map(skill => `<span class="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300">${skill}</span>`).join('')}
                </div>
                
                <div class="space-y-3">
                    <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-400">Salary Range</span>
                        <span class="text-green-400 font-semibold">${salary}</span>
                    </div>
                    <div class="salary-bar" style="width: ${Math.floor(Math.random() * 30) + 70}%"></div>
                    
                    <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-400">Experience</span>
                        <span class="text-white">${Math.floor(Math.random() * 3) + 2}+ years</span>
                    </div>
                    
                    <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-400">Type</span>
                        <span class="text-cyan-400">Full-time</span>
                    </div>
                </div>
            </div>
            
            <div class="flex space-x-3">
                <button class="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white font-semibold hover:scale-105 transition-all duration-300 ripple">
                    <i class="fas fa-paper-plane mr-2"></i>Apply Now
                </button>
                <button class="w-12 h-10 rounded-xl border border-gray-600 flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:border-indigo-400 transition-colors">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        `;
        
        cards.push(card);
    }
    
    return cards;
}

// ==========================================
// FILTER STYLES INITIALIZATION
// ==========================================

function initializeFilterStyles() {
    // Add additional dynamic styles for advanced filtering
    const dynamicStyles = `
        .job-card[data-match="95"], .job-card[data-match="92"] {
            border: 1px solid rgba(34, 211, 238, 0.3);
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.1);
        }
        
        .salary-bar {
            animation: shimmer 3s infinite;
        }
        
        .match-ring:hover {
            filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.5));
        }
        
        .job-card:hover .match-ring span {
            transform: scale(1.1);
            transition: transform 0.3s ease;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = dynamicStyles;
    document.head.appendChild(styleSheet);
}