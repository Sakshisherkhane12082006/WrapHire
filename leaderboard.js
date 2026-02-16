// ==========================================
// LEADERBOARD PAGE SPECIFIC FUNCTIONALITY
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeLeaderboardPage();
});

function initializeLeaderboardPage() {
    setupLeaderboardFiltering();
    setupLeaderboardInteractions();
    animateLeaderboardItems();
    setupSkillBars();
    setupProgressRings();
    initializeAchievements();
    setupLoadMore();
    initializeConfettiSystem();
}

// ==========================================
// LEADERBOARD FILTERING SYSTEM
// ==========================================

function setupLeaderboardFiltering() {
    const filterButtons = document.querySelectorAll('.leaderboard-filter');
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    
    // Add CSS for filter buttons
    const filterStyles = `
        .leaderboard-filter {
            padding: 0.5rem 1rem;
            border-radius: 0.75rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
            color: #9ca3af;
            font-weight: 500;
            font-size: 0.8rem;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            cursor: pointer;
        }
        
        .leaderboard-filter:hover {
            border-color: rgba(245, 158, 11, 0.5);
            color: #f59e0b;
            background: rgba(245, 158, 11, 0.1);
        }
        
        .leaderboard-filter.active {
            border-color: rgba(245, 158, 11, 0.8);
            background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(251, 146, 60, 0.2));
            color: #ffffff;
            box-shadow: 0 0 20px rgba(245, 158, 11, 0.3);
        }
        
        .skill-tag {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            background: rgba(34, 211, 238, 0.1);
            color: #22d3ee;
            border: 1px solid rgba(34, 211, 238, 0.2);
            border-radius: 1rem;
            font-size: 0.75rem;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .skill-tag:hover {
            background: rgba(34, 211, 238, 0.2);
            border-color: rgba(34, 211, 238, 0.4);
            transform: scale(1.05);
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
            filterLeaderboard(filter);
            
            // Add feedback animation
            gsap.fromTo(this, 
                { scale: 1 }, 
                { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }
            );
        });
    });
}

function filterLeaderboard(filter) {
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    
    leaderboardItems.forEach((item, index) => {
        let shouldShow = true;
        
        if (filter !== 'all') {
            const category = item.getAttribute('data-category');
            shouldShow = category === filter;
        }
        
        if (shouldShow) {
            gsap.to(item, {
                opacity: 1,
                scale: 1,
                x: 0,
                duration: 0.5,
                delay: index * 0.05,
                ease: 'power2.out'
            });
            item.style.display = 'block';
        } else {
            gsap.to(item, {
                opacity: 0,
                scale: 0.8,
                x: -30,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    item.style.display = 'none';
                }
            });
        }
    });
    
    // Show notification
    const visibleCount = document.querySelectorAll('.leaderboard-item[style*="display: block"], .leaderboard-item:not([style*="display: none"])').length;
    if (typeof showNotification === 'function') {
        showNotification(`Showing ${visibleCount} ${filter === 'all' ? 'candidates' : filter + ' developers'}`, 'info');
    }
}

// ==========================================
// LEADERBOARD INTERACTIONS
// ==========================================

function setupLeaderboardInteractions() {
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    
    leaderboardItems.forEach(item => {
        // Click to expand details
        item.addEventListener('click', function() {
            if (!this.classList.contains('your-rank')) {
                showCandidateDetails(this);
            }
        });
        
        // Hover effects
        item.addEventListener('mouseenter', function() {
            const rankBadge = this.querySelector('.rank-badge');
            if (rankBadge) {
                gsap.to(rankBadge, {
                    scale: 1.1,
                    rotation: 5,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
            
            // Add hover glow to profile image
            const profileImg = this.querySelector('img');
            if (profileImg) {
                gsap.to(profileImg, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out'
                });
                profileImg.style.boxShadow = '0 0 20px rgba(34, 211, 238, 0.5)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const rankBadge = this.querySelector('.rank-badge');
            if (rankBadge) {
                gsap.to(rankBadge, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
            
            const profileImg = this.querySelector('img');
            if (profileImg) {
                gsap.to(profileImg, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
                profileImg.style.boxShadow = 'none';
            }
        });
    });
}

function showCandidateDetails(item) {
    const name = item.querySelector('h3').textContent;
    const title = item.querySelector('p').textContent;
    const points = item.querySelector('.text-2xl').textContent;
    const profileImg = item.querySelector('img').src;
    const skills = Array.from(item.querySelectorAll('.skill-tag')).map(tag => tag.textContent);
    
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    
    modal.innerHTML = `
        <div class="glass-card max-w-lg w-full p-8 m-4 relative animate-scaleIn">
            <button class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                <i class="fas fa-times text-xl"></i>
            </button>
            
            <div class="text-center mb-6">
                <img src="${profileImg}" alt="${name}" class="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-cyan-400">
                <h2 class="text-2xl font-bold text-white mb-1">${name}</h2>
                <p class="text-cyan-400 mb-4">${title}</p>
                <div class="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                    <i class="fas fa-star text-yellow-400 mr-2"></i>
                    <span class="text-yellow-300">${points} points</span>
                </div>
            </div>
            
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold text-white mb-3">Skills</h3>
                    <div class="flex flex-wrap gap-2">
                        ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-white mb-3">Recent Achievements</h3>
                    <div class="space-y-2">
                        <div class="flex items-center space-x-3 p-2 rounded-lg bg-green-500/10">
                            <i class="fas fa-trophy text-green-400"></i>
                            <span class="text-sm text-green-300">Completed 5 certifications this month</span>
                        </div>
                        <div class="flex items-center space-x-3 p-2 rounded-lg bg-blue-500/10">
                            <i class="fas fa-code text-blue-400"></i>
                            <span class="text-sm text-blue-300">Solved 127 coding challenges</span>
                        </div>
                        <div class="flex items-center space-x-3 p-2 rounded-lg bg-purple-500/10">
                            <i class="fas fa-users text-purple-400"></i>
                            <span class="text-sm text-purple-300">Mentored 8 junior developers</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="flex space-x-4 mt-8">
                <button class="flex-1 btn-primary">
                    <i class="fas fa-user-plus mr-2"></i>Connect
                </button>
                <button class="btn-secondary">
                    <i class="fas fa-message mr-2"></i>Message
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

function animateLeaderboardItems() {
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    
    // Stagger animation on load
    gsap.fromTo(leaderboardItems, 
        { 
            opacity: 0, 
            x: -50, 
            scale: 0.9
        },
        { 
            opacity: 1, 
            x: 0, 
            scale: 1,
            duration: 0.8, 
            stagger: 0.1, 
            ease: 'power3.out',
            delay: 0.3
        }
    );
    
    // Special animation for top 3
    const topThree = document.querySelectorAll('.rank-1, .rank-2, .rank-3');
    topThree.forEach((item, index) => {
        const rankBadge = item.querySelector('.rank-badge');
        if (rankBadge) {
            gsap.fromTo(rankBadge,
                { scale: 0, rotation: -180 },
                { 
                    scale: 1, 
                    rotation: 0,
                    duration: 1,
                    delay: 0.5 + (index * 0.2),
                    ease: 'back.out(1.7)'
                }
            );
        }
    });
    
    // Your rank special highlight
    const yourRank = document.querySelector('.your-rank');
    if (yourRank) {
        // Add pulsing glow effect
        gsap.to(yourRank, {
            boxShadow: '0 0 30px rgba(34, 211, 238, 0.4)',
            duration: 2,
            yoyo: true,
            repeat: -1,
            ease: 'power2.inOut'
        });
    }
}

function setupSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    
    // Animate skill bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.style.width;
                
                gsap.fromTo(bar, 
                    { width: '0%' },
                    { 
                        width: targetWidth,
                        duration: 1.5,
                        ease: 'power3.out'
                    }
                );
                
                observer.unobserve(bar);
            }
        });
    });
    
    skillBars.forEach(bar => observer.observe(bar));
}

function setupProgressRings() {
    const progressCircle = document.getElementById('progress-circle');
    if (progressCircle) {
        const circumference = 2 * Math.PI * 40;
        const progress = 70; // 70%
        const offset = circumference - (progress / 100) * circumference;
        
        // Animate progress ring
        gsap.fromTo(progressCircle,
            { strokeDashoffset: circumference },
            { 
                strokeDashoffset: offset,
                duration: 2,
                ease: 'power3.out',
                delay: 1
            }
        );
    }
}

// ==========================================
// ACHIEVEMENTS SYSTEM
// ==========================================

function initializeAchievements() {
    const achievements = document.querySelectorAll('.glass-card:has(.fa-medal) .space-y-4 > div');
    
    achievements.forEach((achievement, index) => {
        // Animate achievements on scroll
        gsap.fromTo(achievement,
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.6,
                delay: index * 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: achievement,
                    start: 'top 80%'
                }
            }
        );
        
        // Add hover interactions
        achievement.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
            
            // Animate icon
            const icon = this.querySelector('i');
            if (icon) {
                gsap.to(icon, {
                    rotation: 360,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            }
        });
        
        achievement.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ==========================================
// CONFETTI SYSTEM
// ==========================================

function initializeConfettiSystem() {
    // Trigger confetti when user rank improves
    const yourRankCard = document.querySelector('.glass-card:has(.rank-badge.gold)');
    
    if (yourRankCard) {
        yourRankCard.addEventListener('click', function() {
            triggerConfetti();
            triggerRankUpAnimation();
        });
    }
}

function triggerConfetti() {
    const colors = ['#22d3ee', '#a855f7', '#f59e0b', '#ec4899', '#10b981'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
    }
}

function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece fixed pointer-events-none z-100';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-20px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    
    document.body.appendChild(confetti);
    
    gsap.to(confetti, {
        y: window.innerHeight + 100,
        x: (Math.random() - 0.5) * 200,
        rotation: Math.random() * 720,
        duration: 3 + Math.random() * 2,
        ease: 'power2.out',
        onComplete: () => confetti.remove()
    });
}

function triggerRankUpAnimation() {
    // Show rank up notification
    if (typeof showNotification === 'function') {
        showNotification('🎉 Congratulations! You\'ve climbed to rank #6!', 'success');
    }
    
    // Update rank display
    const rankDisplay = document.querySelector('.text-3xl.font-bold');
    if (rankDisplay && rankDisplay.textContent === '#7') {
        gsap.to(rankDisplay, {
            scale: 1.2,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
            onComplete: () => {
                rankDisplay.textContent = '#6';
            }
        });
    }
}

// ==========================================
// LOAD MORE FUNCTIONALITY
// ==========================================

function setupLoadMore() {
    const loadMoreBtn = document.getElementById('load-more-ranks');
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function() {
        const leaderboardList = document.getElementById('leaderboard-list');
        const currentItems = leaderboardList.querySelectorAll('.leaderboard-item').length;
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
        this.disabled = true;
        
        // Simulate loading new candidates
        setTimeout(() => {
            const newCandidates = generateNewCandidates(5);
            newCandidates.forEach(candidate => {
                leaderboardList.insertBefore(candidate, leaderboardList.lastElementChild);
            });
            
            // Animate new items
            const newItems = Array.from(leaderboardList.children).slice(-6, -1);
            gsap.fromTo(newItems, 
                { opacity: 0, x: -50, scale: 0.9 },
                { opacity: 1, x: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
            
            // Reset button
            this.innerHTML = originalText;
            this.disabled = false;
            
            // Show notification
            if (typeof showNotification === 'function') {
                showNotification(`Loaded 5 more candidates! Total: ${currentItems + 5}`, 'success');
            }
            
            // Re-setup interactions for new items
            setupLeaderboardInteractions();
            
        }, 1500);
    });
}

function generateNewCandidates(count) {
    const names = ['Jordan Smith', 'Taylor Brown', 'Casey Johnson', 'Riley Davis', 'Morgan Wilson'];
    const titles = ['Software Engineer @ Tesla', 'Frontend Dev @ Figma', 'Backend Engineer @ Discord', 'DevOps @ Shopify'];
    const companies = ['Tesla', 'Figma', 'Discord', 'Shopify', 'Notion'];
    const skillSets = [
        ['React', 'TypeScript', 'GraphQL'],
        ['Vue.js', 'Python', 'Docker'],
        ['Angular', 'Java', 'AWS'],
        ['React Native', 'Swift', 'Kotlin']
    ];
    
    const candidates = [];
    
    for (let i = 0; i < count; i++) {
        const name = names[Math.floor(Math.random() * names.length)];
        const title = titles[Math.floor(Math.random() * titles.length)];
        const skillSet = skillSets[Math.floor(Math.random() * skillSets.length)];
        const points = Math.floor(Math.random() * 500) + 2000;
        const rank = 8 + candidates.length;
        
        const candidate = document.createElement('div');
        candidate.className = 'leaderboard-item p-6';
        candidate.setAttribute('data-category', Math.random() > 0.5 ? 'frontend' : 'backend');
        
        candidate.innerHTML = `
            <div class="flex items-center space-x-4">
                <div class="rank-badge">${rank}</div>
                <div class="flex-1">
                    <div class="flex items-center space-x-3 mb-2">
                        <img src="https://images.unsplash.com/photo-${1500000000 + Math.floor(Math.random() * 100000000)}?w=60&h=60&fit=crop&crop=face&auto=format" 
                             alt="Profile" class="w-12 h-12 rounded-full">
                        <div>
                            <h3 class="font-bold text-lg text-white">${name}</h3>
                            <p class="text-sm text-gray-400">${title}</p>
                        </div>
                    </div>
                    <div class="flex flex-wrap gap-2 mb-3">
                        ${skillSet.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                <div class="text-right">
                    <div class="text-2xl font-bold text-cyan-400">${points.toLocaleString()}</div>
                    <div class="text-sm text-gray-400">points</div>
                    <div class="text-xs ${Math.random() > 0.3 ? 'text-green-400">+' : 'text-red-400">-'}${Math.floor(Math.random() * 50) + 5} this week</div>
                </div>
            </div>
        `;
        
        candidates.push(candidate);
    }
    
    return candidates;
}