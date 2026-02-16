// About page specific functionality
class AboutPage {
    constructor() {
        this.statsAnimated = false;
        this.init();
    }

    init() {
        this.initParticles();
        this.initScrollAnimations();
        this.initStatsCounters();
        this.initTeamCardInteractions();
        this.initNeuralNetworkAnimations();
        this.initTimelineAnimations();
        this.setupResponsiveElements();
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 80,
                        density: {
                            enable: true,
                            value_area: 1000
                        }
                    },
                    color: {
                        value: ["#22d3ee", "#a855f7", "#ec4899"]
                    },
                    shape: {
                        type: "circle",
                        stroke: {
                            width: 0,
                            color: "#000000"
                        }
                    },
                    opacity: {
                        value: 0.4,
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
                            size_min: 0.1,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#a855f7",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: "none",
                        random: false,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: {
                            enable: true,
                            mode: "grab"
                        },
                        onclick: {
                            enable: true,
                            mode: "push"
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: 140,
                            line_linked: {
                                opacity: 0.5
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
    }

    initScrollAnimations() {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            // Hero section animation
            gsap.fromTo('.mission-text', {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: '.mission-text',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });

            // AI Architecture section animation
            gsap.fromTo('.neural-network', {
                opacity: 0,
                scale: 0.8
            }, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: '.neural-network',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });

            // Team cards stagger animation
            gsap.fromTo('.team-card', {
                opacity: 0,
                y: 100,
                rotateX: -15
            }, {
                opacity: 1,
                y: 0,
                rotateX: 0,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.team-card',
                    start: 'top 90%',
                    end: 'bottom 10%',
                    toggleActions: 'play none none reverse'
                }
            });

            // Timeline items animation
            gsap.fromTo('.timeline-item', {
                opacity: 0,
                x: -100
            }, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                stagger: 0.3,
                scrollTrigger: {
                    trigger: '.timeline-item',
                    start: 'top 85%',
                    end: 'bottom 15%',
                    toggleActions: 'play none none reverse'
                }
            });
        }
    }

    initStatsCounters() {
        const counters = document.querySelectorAll('.stats-counter');
        
        const animateCounter = (counter) => {
            const target = counter.getAttribute('data-counter');
            const isDecimal = target.includes('.');
            const hasLetter = /[A-Za-z]/.test(target);
            
            let numericTarget;
            let suffix = '';
            
            if (hasLetter) {
                numericTarget = parseFloat(target);
                suffix = target.replace(numericTarget.toString(), '');
            } else {
                numericTarget = parseFloat(target);
            }
            
            let current = 0;
            const increment = numericTarget / 100;
            const duration = 2000; // 2 seconds
            const interval = duration / 100;
            
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= numericTarget) {
                    current = numericTarget;
                    clearInterval(timer);
                }
                
                let displayValue;
                if (isDecimal) {
                    displayValue = current.toFixed(1);
                } else {
                    displayValue = Math.floor(current).toLocaleString();
                }
                
                counter.textContent = displayValue + suffix;
            }, interval);
        };
        
        // Intersection Observer for stats
        if ('IntersectionObserver' in window) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.statsAnimated) {
                        this.statsAnimated = true;
                        counters.forEach(counter => {
                            setTimeout(() => animateCounter(counter), 
                                Math.random() * 500); // Random delay for stagger effect
                        });
                    }
                });
            }, { threshold: 0.5 });
            
            const statsSection = document.querySelector('.stats-counter').closest('.grid');
            if (statsSection) {
                statsObserver.observe(statsSection);
            }
        } else {
            // Fallback for browsers without IntersectionObserver
            counters.forEach(counter => animateCounter(counter));
        }
    }

    initTeamCardInteractions() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            let tiltAnimation;
            
            card.addEventListener('mouseenter', (e) => {
                if (typeof gsap !== 'undefined') {
                    // Cancel any existing animation
                    if (tiltAnimation) tiltAnimation.kill();
                    
                    tiltAnimation = gsap.to(card, {
                        duration: 0.4,
                        transformPerspective: 1000,
                        transformOrigin: "center center",
                        rotateX: 5,
                        rotateY: 0,
                        y: -20,
                        scale: 1.05,
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 50px rgba(34, 211, 238, 0.2)",
                        ease: "power2.out"
                    });
                }
                
                // Add glow effect
                card.style.borderColor = 'rgba(34, 211, 238, 0.3)';
            });
            
            card.addEventListener('mouseleave', (e) => {
                if (typeof gsap !== 'undefined') {
                    if (tiltAnimation) tiltAnimation.kill();
                    
                    tiltAnimation = gsap.to(card, {
                        duration: 0.4,
                        rotateX: 0,
                        rotateY: 0,
                        y: 0,
                        scale: 1,
                        boxShadow: "none",
                        ease: "power2.out"
                    });
                }
                
                // Remove glow effect
                card.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            });
            
            card.addEventListener('mousemove', (e) => {
                if (typeof gsap !== 'undefined') {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;
                    
                    if (tiltAnimation) tiltAnimation.kill();
                    
                    tiltAnimation = gsap.to(card, {
                        duration: 0.2,
                        transformPerspective: 1000,
                        transformOrigin: "center center",
                        rotateX: rotateX,
                        rotateY: rotateY,
                        ease: "power1.out"
                    });
                }
            });

            // Social links interaction
            const socialLinks = card.querySelectorAll('a[href="#"]');
            socialLinks.forEach(link => {
                link.addEventListener('mouseenter', (e) => {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(link, {
                            duration: 0.2,
                            scale: 1.2,
                            rotate: 5,
                            ease: "power2.out"
                        });
                    }
                });
                
                link.addEventListener('mouseleave', (e) => {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(link, {
                            duration: 0.2,
                            scale: 1,
                            rotate: 0,
                            ease: "power2.out"
                        });
                    }
                });
            });
        });
    }

    initNeuralNetworkAnimations() {
        const neuralNodes = document.querySelectorAll('.neural-node');
        const neuralConnections = document.querySelectorAll('.neural-connection');
        
        // Randomize animation delays for neural nodes
        neuralNodes.forEach((node, index) => {
            const delay = Math.random() * 2;
            node.style.animationDelay = `${delay}s`;
            
            // Add click interaction
            node.addEventListener('click', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(node, {
                        duration: 0.3,
                        scale: 1.5,
                        ease: "power2.out",
                        yoyo: true,
                        repeat: 1
                    });
                }
                
                // Create ripple effect
                this.createRippleEffect(node);
            });
        });
        
        // Animate connections with random delays
        neuralConnections.forEach((connection, index) => {
            const delay = Math.random() * 3;
            connection.style.animationDelay = `${delay}s`;
        });
        
        // Add periodic pulse animation to the entire network
        setInterval(() => {
            if (typeof gsap !== 'undefined') {
                const randomNode = neuralNodes[Math.floor(Math.random() * neuralNodes.length)];
                gsap.to(randomNode, {
                    duration: 0.5,
                    scale: 1.3,
                    opacity: 1,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1
                });
            }
        }, 3000);
    }

    initTimelineAnimations() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            // Add hover effects
            item.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(item.querySelector('.glass-card'), {
                        duration: 0.3,
                        scale: 1.02,
                        borderColor: 'rgba(34, 211, 238, 0.3)',
                        boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.3), 0 0 30px rgba(34, 211, 238, 0.1)',
                        ease: "power2.out"
                    });
                }
            });
            
            item.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(item.querySelector('.glass-card'), {
                        duration: 0.3,
                        scale: 1,
                        borderColor: 'rgba(255, 255, 255, 0.08)',
                        boxShadow: 'none',
                        ease: "power2.out"
                    });
                }
            });
        });
        
        // Animate timeline dots on scroll
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            timelineItems.forEach((item, index) => {
                ScrollTrigger.create({
                    trigger: item,
                    start: 'top 80%',
                    onEnter: () => {
                        // Animate the timeline dot
                        const dot = item;
                        gsap.to(dot, {
                            duration: 0.5,
                            scale: 1.1,
                            ease: "power2.out",
                            yoyo: true,
                            repeat: 1
                        });
                    }
                });
            });
        }
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = rect.left + window.scrollX - size / 2 + 'px';
        ripple.style.top = rect.top + window.scrollY - size / 2 + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(34, 211, 238, 0.3)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';
        
        document.body.appendChild(ripple);
        
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(ripple, {
                scale: 0,
                opacity: 1
            }, {
                scale: 2,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => {
                    document.body.removeChild(ripple);
                }
            });
        } else {
            // Fallback CSS animation
            ripple.style.transform = 'scale(0)';
            ripple.style.transition = 'transform 0.8s ease-out, opacity 0.8s ease-out';
            
            setTimeout(() => {
                ripple.style.transform = 'scale(2)';
                ripple.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                if (document.body.contains(ripple)) {
                    document.body.removeChild(ripple);
                }
            }, 800);
        }
    }

    setupResponsiveElements() {
        const handleResize = () => {
            // Adjust neural network layout on mobile
            const neuralNetwork = document.querySelector('.neural-network');
            if (neuralNetwork && window.innerWidth < 768) {
                neuralNetwork.style.height = '300px';
            } else if (neuralNetwork) {
                neuralNetwork.style.height = '400px';
            }
            
            // Adjust team card grid on very small screens
            const teamGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3');
            if (teamGrid && window.innerWidth < 480) {
                teamGrid.classList.remove('md:grid-cols-2', 'lg:grid-cols-3');
                teamGrid.classList.add('grid-cols-1');
            }
        };
        
        window.addEventListener('resize', handleResize);
        handleResize(); // Call once on load
    }
}

// Initialize About page functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AboutPage();
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AboutPage;
}