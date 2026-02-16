// ==========================================
// GLOBAL VARIABLES & CONFIGURATION
// ==========================================

let charts = {};
let isUploading = false;
let currentUser = {
    name: 'Alex Johnson',
    title: 'Senior Full Stack Developer',
    matchScore: 87,
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
    resumeUploaded: false
};

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeGSAP();
    initializeCharts();
    initializeInteractions();
    initializeCounterAnimations();
    setupUploadZone();
    setupChatBot();
    initializeFloatingButton();
});

// ==========================================
// PARTICLE SYSTEM INITIALIZATION
// ==========================================

function initializeParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 120,
                density: {
                    enable: true,
                    value_area: 1000
                }
            },
            color: {
                value: ['#22d3ee', '#a855f7', '#ec4899', '#06b6d4']
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.3,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.5,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#22d3ee',
                opacity: 0.1,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: true,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.3
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
}

// ==========================================
// GSAP ANIMATIONS SETUP
// ==========================================

function initializeGSAP() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animations
    gsap.timeline()
        .from('.text-center > *', {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

    // Card entrance animations
    gsap.from('.glass-card', {
        scrollTrigger: {
            trigger: '.glass-card',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Statistics counter animation
    gsap.from('[data-counter]', {
        scrollTrigger: {
            trigger: '[data-counter]',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        textContent: 0,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        stagger: 0.2,
        onUpdate: function() {
            this.targets().forEach(target => {
                const val = Math.ceil(target.textContent);
                target.textContent = val.toLocaleString();
            });
        }
    });

    // Floating animation for suggestion cards
    gsap.to('.suggestion-card', {
        y: -10,
        duration: 3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.5
    });

    // AI assistant button pulse
    gsap.to('#ai-assistant-btn button', {
        scale: 1.1,
        duration: 1.5,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
    });
}

// ==========================================
// CHART INITIALIZATION
// ==========================================

function initializeCharts() {
    // AI Match Score Circular Chart
    const matchScoreCtx = document.getElementById('match-score-chart');
    if (matchScoreCtx) {
        charts.matchScore = new Chart(matchScoreCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [87, 13],
                    backgroundColor: [
                        'rgba(34, 211, 238, 0.8)',
                        'rgba(255, 255, 255, 0.1)'
                    ],
                    borderWidth: 0,
                    cutout: '80%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                animation: {
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });
    }

    // Skill Radar Chart
    const skillRadarCtx = document.getElementById('skill-radar-chart');
    if (skillRadarCtx) {
        charts.skillRadar = new Chart(skillRadarCtx, {
            type: 'radar',
            data: {
                labels: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker'],
                datasets: [{
                    label: 'Your Skills',
                    data: [90, 85, 80, 75, 70, 65],
                    borderColor: 'rgba(34, 211, 238, 1)',
                    backgroundColor: 'rgba(34, 211, 238, 0.2)',
                    pointBackgroundColor: 'rgba(168, 85, 247, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            display: false
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: '#e5e7eb',
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });
    }

    // Job Compatibility Bar Chart
    const compatibilityCtx = document.getElementById('compatibility-chart');
    if (compatibilityCtx) {
        charts.compatibility = new Chart(compatibilityCtx, {
            type: 'bar',
            data: {
                labels: ['Frontend Dev', 'Full Stack', 'Backend Dev', 'DevOps', 'Mobile Dev', 'Data Science'],
                datasets: [{
                    label: 'Match %',
                    data: [92, 87, 78, 65, 45, 38],
                    backgroundColor: [
                        'rgba(34, 211, 238, 0.8)',
                        'rgba(168, 85, 247, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)'
                    ],
                    borderColor: [
                        'rgba(34, 211, 238, 1)',
                        'rgba(168, 85, 247, 1)',
                        'rgba(236, 72, 153, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(245, 158, 11, 1)'
                    ],
                    borderWidth: 1,
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: '#9ca3af',
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#9ca3af'
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });
    }
}

// ==========================================
// INTERACTIVE FEATURES
// ==========================================

function initializeInteractions() {
    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Glass card hover effects
    const glassCards = document.querySelectorAll('.glass-card');
    glassCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Button ripple effects
    const buttons = document.querySelectorAll('button, .suggestion-card');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Suggestion card interactions
    const suggestionCards = document.querySelectorAll('.suggestion-card');
    suggestionCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            showNotification(`Exploring: ${title}`, 'info');
            
            // Add interactive pulse effect
            gsap.fromTo(this, 
                { scale: 1 }, 
                { 
                    scale: 1.05, 
                    duration: 0.1, 
                    yoyo: true, 
                    repeat: 1,
                    ease: 'power2.inOut'
                }
            );
        });
    });
}

// ==========================================
// UPLOAD ZONE FUNCTIONALITY
// ==========================================

function setupUploadZone() {
    const uploadZone = document.getElementById('upload-zone');
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const scanningAnimation = document.getElementById('scanning-animation');

    if (!uploadZone) return;

    // Drag and drop events
    uploadZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('drag-over');
        gsap.to(this, { scale: 1.02, duration: 0.3 });
    });

    uploadZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');
        gsap.to(this, { scale: 1, duration: 0.3 });
    });

    uploadZone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });

    uploadZone.addEventListener('click', function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.pdf,.doc,.docx,.txt';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                handleFileUpload(file);
            }
        };
        input.click();
    });

    function handleFileUpload(file) {
        if (isUploading) return;
        
        isUploading = true;
        progressContainer.classList.remove('hidden');
        scanningAnimation.classList.remove('hidden');

        // Simulate file upload and analysis
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                completeUpload();
            }

            progressBar.style.width = progress + '%';
            progressText.textContent = Math.round(progress) + '%';
        }, 200);

        showNotification(`Analyzing ${file.name}...`, 'info');
    }

    function completeUpload() {
        setTimeout(() => {
            isUploading = false;
            scanningAnimation.classList.add('hidden');
            showNotification('Resume analysis complete!', 'success');
            
            // Update match score with animation
            updateMatchScore(87);
            
            // Add chat message
            addChatMessage('AI', 'Great! I\'ve analyzed your resume. You have a strong profile for frontend development roles. Check out the personalized recommendations below!');
            
            currentUser.resumeUploaded = true;
        }, 1000);
    }
}

// ==========================================
// CHAT BOT FUNCTIONALITY
// ==========================================

function setupChatBot() {
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');

    if (!chatInput || !sendButton) return;

    const aiResponses = [
        "I've analyzed your profile and found some great opportunities!",
        "Your skills align well with current market trends. Consider adding cloud technologies to boost your score.",
        "Based on your experience, I recommend focusing on senior-level positions.",
        "Your JavaScript skills are excellent! React experience would make you even more competitive.",
        "I notice gaps in your backend skills. Node.js certification could increase your match rate by 15%.",
        "The job market is hot for profiles like yours. I found 23 new matches today!",
        "Your portfolio projects demonstrate strong technical ability. Well done!",
        "Consider adding Docker and Kubernetes to stay competitive in the DevOps space."
    ];

    sendButton.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        addChatMessage('user', message);
        chatInput.value = '';

        // Simulate AI typing
        setTimeout(() => {
            const response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
            addChatMessage('AI', response);
        }, 1500);
    }
}

function addChatMessage(sender, message) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    
    if (sender === 'user') {
        messageDiv.className = 'flex items-start space-x-3 justify-end';
        messageDiv.innerHTML = `
            <div class="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl rounded-tr-none p-3 backdrop-blur-sm max-w-xs">
                <p class="text-sm">${message}</p>
            </div>
            <div class="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-user text-white text-xs"></i>
            </div>
        `;
    } else {
        messageDiv.className = 'flex items-start space-x-3';
        messageDiv.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-robot text-white text-xs"></i>
            </div>
            <div class="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl rounded-tl-none p-3 backdrop-blur-sm max-w-xs">
                <p class="text-sm">${message}</p>
            </div>
        `;
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Animate new message
    gsap.fromTo(messageDiv, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
}

// ==========================================
// FLOATING AI ASSISTANT
// ==========================================

function initializeFloatingButton() {
    const floatingBtn = document.getElementById('ai-assistant-btn');
    if (!floatingBtn) return;

    floatingBtn.addEventListener('click', function() {
        // Toggle chat visibility or scroll to chat section
        const chatSection = document.querySelector('.glass-card:has(#chat-messages)');
        if (chatSection) {
            chatSection.scrollIntoView({ behavior: 'smooth' });
            
            // Add attention animation
            gsap.fromTo(chatSection,
                { scale: 1 },
                { 
                    scale: 1.02, 
                    duration: 0.3, 
                    yoyo: true, 
                    repeat: 1,
                    ease: 'power2.inOut'
                }
            );
        }

        // Add click feedback
        gsap.fromTo(this,
            { scale: 1 },
            { scale: 1.2, duration: 0.1, yoyo: true, repeat: 1 }
        );
    });
}

// ==========================================
// COUNTER ANIMATIONS
// ==========================================

function initializeCounterAnimations() {
    const counters = document.querySelectorAll('[data-counter]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-counter'));
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(counter, 0, target, 2000);
                    observer.unobserve(counter);
                }
            });
        });
        
        observer.observe(counter);
    });
}

function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current).toLocaleString();
    }, 16);
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 px-6 py-4 rounded-2xl backdrop-blur-lg border border-white/10 transform translate-x-full transition-transform duration-500`;
    
    const colors = {
        info: 'bg-blue-500/20 border-blue-500/30 text-blue-100',
        success: 'bg-green-500/20 border-green-500/30 text-green-100',
        warning: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-100',
        error: 'bg-red-500/20 border-red-500/30 text-red-100'
    };
    
    notification.classList.add(...colors[type].split(' '));
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <div class="w-2 h-2 rounded-full bg-current animate-pulse"></div>
            <span class="font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}

function updateMatchScore(newScore) {
    if (charts.matchScore) {
        charts.matchScore.data.datasets[0].data = [newScore, 100 - newScore];
        charts.matchScore.update('active');
        
        // Update the text
        const scoreText = document.querySelector('.text-4xl.font-bold');
        if (scoreText) {
            gsap.to({ value: currentUser.matchScore }, {
                value: newScore,
                duration: 2,
                ease: 'power2.out',
                onUpdate: function() {
                    scoreText.textContent = Math.round(this.targets()[0].value) + '%';
                }
            });
        }
        
        currentUser.matchScore = newScore;
    }
}

function addRippleEffect(element, event) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.className = 'absolute rounded-full pointer-events-none';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.transition = 'transform 0.6s ease';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.style.transform = 'scale(1)';
        ripple.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ==========================================
// PAGE TRANSITION EFFECTS
// ==========================================

function initPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Fade out animation
            gsap.to('body', {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    window.location.href = href;
                }
            });
        });
    });
}

// ==========================================
// RESPONSIVE HANDLERS
// ==========================================

function handleResize() {
    // Responsive chart adjustments
    Object.values(charts).forEach(chart => {
        if (chart) {
            chart.resize();
        }
    });
    
    // Responsive particle adjustments
    if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
        const particleCount = window.innerWidth < 768 ? 60 : 120;
        window.pJSDom[0].pJS.particles.number.value = particleCount;
        window.pJSDom[0].pJS.fn.particlesRefresh();
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================

window.addEventListener('resize', debounce(handleResize, 250));

// Performance optimization utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// PERFORMANCE MONITORING
// ==========================================

function initPerformanceMonitoring() {
    // Monitor frame rate
    let fps = 0;
    let lastTime = performance.now();
    
    function countFPS() {
        const now = performance.now();
        fps = Math.round(1000 / (now - lastTime));
        lastTime = now;
        
        // Log performance warnings
        if (fps < 30) {
            console.warn('Low FPS detected:', fps);
        }
        
        requestAnimationFrame(countFPS);
    }
    
    requestAnimationFrame(countFPS);
}

// ==========================================
// CSS ANIMATIONS FALLBACK
// ==========================================

// Check for reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users who prefer reduced motion
    gsap.globalTimeline.timeScale(0);
    
    // Add a class to disable CSS animations
    document.documentElement.classList.add('reduce-motion');
    
    // Provide static alternatives
    document.querySelectorAll('[data-counter]').forEach(counter => {
        const target = counter.getAttribute('data-counter');
        counter.textContent = parseInt(target).toLocaleString();
    });
}

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

function enhanceAccessibility() {
    // Add focus indicators for keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add ARIA labels to interactive elements
    const interactiveElements = document.querySelectorAll('button, .suggestion-card, .nav-link');
    interactiveElements.forEach(element => {
        if (!element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby')) {
            const text = element.textContent.trim() || element.getAttribute('title') || 'Interactive element';
            element.setAttribute('aria-label', text);
        }
    });
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', enhanceAccessibility);

// ==========================================
// EXPORT FOR TESTING
// ==========================================

// Load optimization script
const optimizeScript = document.createElement('script');
optimizeScript.src = 'optimize.js';
optimizeScript.async = true;
document.head.appendChild(optimizeScript);

// Make functions available globally for testing
window.AIResumeApp = {
    showNotification,
    updateMatchScore,
    addChatMessage,
    currentUser,
    charts
};
