// Contact page specific functionality
class ContactPage {
    constructor() {
        this.chatMessages = [];
        this.isTyping = false;
        this.init();
    }

    init() {
        this.initParticles();
        this.initScrollAnimations();
        this.initFormHandling();
        this.initChatFunctionality();
        this.initInputAnimations();
        this.initContactMethodInteractions();
        this.setupResponsiveElements();
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 60,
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
                        value: 2,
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
                        distance: 120,
                        color: "#22d3ee",
                        opacity: 0.15,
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
                            distance: 100,
                            line_linked: {
                                opacity: 0.3
                            }
                        },
                        push: {
                            particles_nb: 3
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

            // Form animation
            gsap.fromTo('#contact-form', {
                opacity: 0,
                x: -100
            }, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: '#contact-form',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });

            // Chat container animation
            gsap.fromTo('.chat-container', {
                opacity: 0,
                x: 100
            }, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: '.chat-container',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });

            // Office cards stagger animation
            gsap.fromTo('.office-info-card', {
                opacity: 0,
                y: 80,
                scale: 0.9
            }, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.office-info-card',
                    start: 'top 90%',
                    end: 'bottom 10%',
                    toggleActions: 'play none none reverse'
                }
            });
        }
    }

    initFormHandling() {
        const form = document.getElementById('contact-form');
        const submitBtn = document.getElementById('submit-btn');
        const btnText = document.getElementById('btn-text');
        const successMessage = document.getElementById('success-message');

        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                // Show loading state
                submitBtn.disabled = true;
                btnText.textContent = 'Sending...';
                
                if (typeof gsap !== 'undefined') {
                    gsap.to(submitBtn, {
                        duration: 0.3,
                        scale: 0.95,
                        ease: "power2.out"
                    });
                }

                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 2000));

                // Show success
                this.showSuccessMessage(form, submitBtn, btnText, successMessage);
            });
        }

        // Form validation with animations
        const inputs = form.querySelectorAll('.futuristic-input');
        inputs.forEach(input => {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                this.shakeElement(input);
            });

            input.addEventListener('focus', () => {
                this.animateInputFocus(input);
            });

            input.addEventListener('blur', () => {
                this.animateInputBlur(input);
            });
        });

        // Privacy checkbox interaction
        const privacyCheckbox = document.getElementById('privacy');
        const checkboxContainer = privacyCheckbox?.parentElement;
        
        if (privacyCheckbox && checkboxContainer) {
            privacyCheckbox.addEventListener('change', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(checkboxContainer, {
                        duration: 0.2,
                        scale: 1.1,
                        ease: "power2.out",
                        yoyo: true,
                        repeat: 1
                    });
                }
            });
        }
    }

    initChatFunctionality() {
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-message');
        const chatMessages = document.getElementById('chat-messages');
        const quickSuggestions = document.querySelectorAll('.quick-suggestion');

        // Send message on button click
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                this.sendMessage();
            });
        }

        // Send message on Enter key
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });

            // Input focus animation
            chatInput.addEventListener('focus', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(chatInput.parentElement, {
                        duration: 0.3,
                        scale: 1.02,
                        ease: "power2.out"
                    });
                }
            });

            chatInput.addEventListener('blur', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(chatInput.parentElement, {
                        duration: 0.3,
                        scale: 1,
                        ease: "power2.out"
                    });
                }
            });
        }

        // Quick suggestions
        quickSuggestions.forEach(suggestion => {
            suggestion.addEventListener('click', () => {
                const text = suggestion.textContent.trim();
                if (chatInput) {
                    chatInput.value = text;
                }
                this.sendMessage();
            });
        });
    }

    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        const message = chatInput?.value.trim();
        
        if (!message) return;

        // Clear input
        chatInput.value = '';

        // Add user message
        this.addMessage(message, 'user');

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addMessage(response, 'ai');
        }, 1500 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = sender === 'ai' ? 
            '<i class="fas fa-robot text-white"></i>' : 
            '<i class="fas fa-user text-white"></i>';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = `<p>${text}</p>`;

        if (sender === 'user') {
            messageDiv.appendChild(contentDiv);
            messageDiv.appendChild(avatarDiv);
        } else {
            messageDiv.appendChild(avatarDiv);
            messageDiv.appendChild(contentDiv);
        }

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Animate message appearance
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(messageDiv, {
                opacity: 0,
                y: 20,
                scale: 0.9
            }, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
                ease: "power2.out"
            });
        }
    }

    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot text-white"></i>
            </div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;

        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        if (typeof gsap !== 'undefined') {
            gsap.fromTo(typingDiv, {
                opacity: 0,
                y: 20
            }, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    }

    hideTypingIndicator() {
        this.isTyping = false;
        const typingMessage = document.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('pricing') || message.includes('cost') || message.includes('price')) {
            return "Our pricing is flexible and scales with your needs! We offer a free tier for individuals, Pro plans starting at $29/month for professionals, and Enterprise solutions with custom pricing. Would you like me to connect you with our sales team for a personalized quote?";
        }
        
        if (message.includes('api') || message.includes('integration')) {
            return "Great question! Our API allows seamless integration with your existing systems. We provide RESTful endpoints, webhooks, and comprehensive documentation. Our API supports resume parsing, job matching, and candidate scoring. Would you like access to our developer portal?";
        }
        
        if (message.includes('how') && message.includes('work')) {
            return "Our AI matching works through advanced machine learning! We analyze resumes using NLP to extract skills, experience, and achievements. Then our neural networks compare this data with job requirements to calculate compatibility scores. The system learns from successful matches to improve accuracy over time.";
        }
        
        if (message.includes('support') || message.includes('help')) {
            return "We're here to help 24/7! You can reach our support team through live chat, email (support@airesumematcher.com), or our knowledge base. For technical issues, our engineering team typically responds within 2 hours. What specific area do you need assistance with?";
        }
        
        if (message.includes('demo') || message.includes('trial')) {
            return "Absolutely! We offer a free 14-day trial with full access to our platform. You can also schedule a personalized demo with our product team to see how our AI can transform your hiring process. Would you like me to set that up for you?";
        }
        
        if (message.includes('security') || message.includes('privacy')) {
            return "Security is our top priority! We're SOC 2 Type II certified, GDPR compliant, and use enterprise-grade encryption. All data is processed securely in our US-based data centers with strict access controls. We never share personal data without explicit consent.";
        }
        
        // Default responses
        const responses = [
            "That's a great question! I'd be happy to help you learn more about our platform. Can you tell me more about your specific needs?",
            "Thanks for reaching out! Our AI-powered platform can definitely help with that. Would you like to schedule a call with our team to discuss your requirements?",
            "I understand your interest! Our platform has helped thousands of companies streamline their hiring process. What's your biggest challenge in recruitment right now?",
            "Great to hear from you! Our AI technology is designed to solve exactly these kinds of challenges. Let me connect you with the right person on our team.",
            "That's something we can definitely help with! Our platform offers comprehensive solutions for modern recruitment. Would you like to see a demo?"
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    initInputAnimations() {
        const inputs = document.querySelectorAll('.futuristic-input');
        
        inputs.forEach(input => {
            // Add ripple effect on click
            input.addEventListener('click', (e) => {
                this.createRippleEffect(e.target, e);
            });

            // Floating label animation
            input.addEventListener('input', () => {
                const label = input.parentElement.querySelector('.floating-label');
                if (label) {
                    if (input.value) {
                        label.style.transform = 'translateY(-28px) scale(0.85)';
                        label.style.color = '#22d3ee';
                    } else {
                        label.style.transform = '';
                        label.style.color = '';
                    }
                }
            });
        });
    }

    initContactMethodInteractions() {
        const contactMethods = document.querySelectorAll('.contact-method');
        const socialLinks = document.querySelectorAll('.social-link');
        const officeCards = document.querySelectorAll('.office-info-card');

        // Contact method hover effects
        contactMethods.forEach(method => {
            method.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(method, {
                        duration: 0.3,
                        x: 15,
                        scale: 1.02,
                        ease: "power2.out"
                    });
                }
            });

            method.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(method, {
                        duration: 0.3,
                        x: 0,
                        scale: 1,
                        ease: "power2.out"
                    });
                }
            });

            // Click to copy email addresses
            const emailText = method.querySelector('p[class*="font-medium"]');
            if (emailText && emailText.textContent.includes('@')) {
                method.style.cursor = 'pointer';
                method.addEventListener('click', () => {
                    navigator.clipboard.writeText(emailText.textContent);
                    this.showCopyNotification(method);
                });
            }
        });

        // Social links animation
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(link, {
                        duration: 0.3,
                        y: -8,
                        scale: 1.15,
                        rotate: 5,
                        ease: "power2.out"
                    });
                }
            });

            link.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(link, {
                        duration: 0.3,
                        y: 0,
                        scale: 1,
                        rotate: 0,
                        ease: "power2.out"
                    });
                }
            });
        });

        // Office cards parallax effect
        officeCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                if (typeof gsap !== 'undefined') {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;
                    
                    gsap.to(card, {
                        duration: 0.3,
                        rotateX: rotateX,
                        rotateY: rotateY,
                        transformPerspective: 1000,
                        ease: "power1.out"
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        duration: 0.5,
                        rotateX: 0,
                        rotateY: 0,
                        ease: "power2.out"
                    });
                }
            });
        });
    }

    showSuccessMessage(form, submitBtn, btnText, successMessage) {
        // Hide form and show success message
        if (typeof gsap !== 'undefined') {
            gsap.to(form, {
                duration: 0.5,
                opacity: 0,
                y: -20,
                ease: "power2.out",
                onComplete: () => {
                    form.style.display = 'none';
                    successMessage.classList.remove('hidden');
                    
                    gsap.fromTo(successMessage, {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                    }, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                }
            });
        } else {
            form.style.display = 'none';
            successMessage.classList.remove('hidden');
        }

        // Reset form after delay
        setTimeout(() => {
            if (typeof gsap !== 'undefined') {
                gsap.to(successMessage, {
                    duration: 0.5,
                    opacity: 0,
                    y: -20,
                    ease: "power2.out",
                    onComplete: () => {
                        successMessage.classList.add('hidden');
                        form.style.display = 'block';
                        form.reset();
                        
                        gsap.fromTo(form, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.5,
                            ease: "power2.out"
                        });
                        
                        // Reset button
                        submitBtn.disabled = false;
                        btnText.textContent = 'Send Message';
                        gsap.to(submitBtn, {
                            duration: 0.3,
                            scale: 1,
                            ease: "power2.out"
                        });
                    }
                });
            }
        }, 5000);
    }

    showCopyNotification(element) {
        const notification = document.createElement('div');
        notification.textContent = 'Copied to clipboard!';
        notification.style.cssText = `
            position: absolute;
            top: -40px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #22d3ee, #a855f7);
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 12px;
            z-index: 1000;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(notification);
        
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(notification, {
                opacity: 0,
                y: 10
            }, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            setTimeout(() => {
                gsap.to(notification, {
                    opacity: 0,
                    y: -10,
                    duration: 0.3,
                    ease: "power2.out",
                    onComplete: () => {
                        notification.remove();
                    }
                });
            }, 2000);
        } else {
            setTimeout(() => {
                notification.remove();
            }, 2000);
        }
    }

    createRippleEffect(element, event) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(34, 211, 238, 0.3)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '100';
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(ripple, {
                scale: 0,
                opacity: 1
            }, {
                scale: 2,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
                onComplete: () => {
                    ripple.remove();
                }
            });
        } else {
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    }

    animateInputFocus(input) {
        if (typeof gsap !== 'undefined') {
            gsap.to(input, {
                duration: 0.3,
                scale: 1.02,
                ease: "power2.out"
            });
        }
    }

    animateInputBlur(input) {
        if (typeof gsap !== 'undefined') {
            gsap.to(input, {
                duration: 0.3,
                scale: 1,
                ease: "power2.out"
            });
        }
    }

    shakeElement(element) {
        if (typeof gsap !== 'undefined') {
            gsap.to(element, {
                duration: 0.1,
                x: -10,
                yoyo: true,
                repeat: 5,
                ease: "power2.inOut",
                onComplete: () => {
                    gsap.set(element, { x: 0 });
                }
            });
        }
    }

    setupResponsiveElements() {
        const handleResize = () => {
            const chatContainer = document.querySelector('.chat-container');
            if (chatContainer && window.innerWidth < 768) {
                chatContainer.style.height = '400px';
            } else if (chatContainer) {
                chatContainer.style.height = '500px';
            }
            
            // Adjust form layout on mobile
            const formGrid = document.querySelector('.grid.grid-cols-1.lg\\:grid-cols-2');
            if (formGrid && window.innerWidth < 1024) {
                formGrid.style.gap = '2rem';
            }
        };
        
        window.addEventListener('resize', handleResize);
        handleResize(); // Call once on load
    }
}

// Initialize Contact page functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContactPage;
}