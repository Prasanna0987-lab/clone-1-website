/* ==========================================================================
   Lumi Landing Page Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize FAQ Accordions
    initFaqAccordion();

    // 2. Initialize Mobile Navigation Menu
    initMobileNav();

    // 3. Initialize Interactive Dialogue Demo
    initDialogueDemo();

    // 4. Initialize Scroll Reveal Animations
    initScrollReveal();

    // 5. Initialize Smooth Scrolling for local anchors
    initSmoothScroll();
});

/**
 * FAQ Accordion Handler
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const answer = item.querySelector('.faq-answer');
        
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            
            // Close other items
            faqItems.forEach(otherItem => {
                const otherTrigger = otherItem.querySelector('.faq-trigger');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherItem !== item) {
                    otherTrigger.setAttribute('aria-expanded', 'false');
                    otherAnswer.classList.remove('show');
                    otherAnswer.style.maxHeight = null;
                    otherAnswer.setAttribute('hidden', '');
                }
            });
            
            // Toggle current item
            if (isExpanded) {
                trigger.setAttribute('aria-expanded', 'false');
                answer.classList.remove('show');
                answer.style.maxHeight = null;
                answer.setAttribute('hidden', '');
            } else {
                trigger.setAttribute('aria-expanded', 'true');
                answer.removeAttribute('hidden');
                answer.classList.add('show');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-navigation');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    function toggleMenu() {
        menuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}

/**
 * Interactive Dialog Demo Simulation
 */
function initDialogueDemo() {
    const chatMessages = document.getElementById('chat-messages');
    const restartBtn = document.getElementById('demo-restart-btn');
    
    // Conversation script
    const scriptSteps = [
        {
            sender: 'kid',
            text: 'How do I solve 3x + 7 = 16?',
            meta: 'Kid • Voice Input',
            delay: 1000
        },
        {
            sender: 'lumi',
            text: 'Let\'s break it down! First, we want to isolate the term with x. How can we get rid of the +7 on the left?',
            meta: 'Lumi • Explaining',
            delay: 2000
        },
        {
            sender: 'kid',
            text: 'Subtract 7 from both sides?',
            meta: 'Kid • Voice Input',
            delay: 1500
        },
        {
            sender: 'lumi',
            text: 'Spot on! And if we subtract 7 from 16, what number is left?',
            meta: 'Lumi • Explaining',
            delay: 1800
        },
        {
            sender: 'kid',
            text: '9!',
            meta: 'Kid • Voice Input',
            delay: 1000
        },
        {
            sender: 'lumi',
            text: 'Exactly! Now we have 3x = 9. If 3 times x equals 9, what must x be?',
            meta: 'Lumi • Explaining',
            delay: 2200
        },
        {
            sender: 'kid',
            text: 'x is 3!',
            meta: 'Kid • Voice Input',
            delay: 1200
        },
        {
            sender: 'lumi',
            text: 'Perfect! You solved it all by yourself. High five! ✋',
            meta: 'Lumi • Explaining',
            delay: 1800
        }
    ];

    let currentStep = 0;
    let timeoutId = null;

    function renderMessage(step) {
        // Create bubble element
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${step.sender}`;
        
        const p = document.createElement('p');
        p.textContent = step.text;
        
        const span = document.createElement('span');
        span.className = 'bubble-meta';
        span.textContent = step.meta;
        
        bubble.appendChild(p);
        bubble.appendChild(span);
        
        chatMessages.appendChild(bubble);
        
        // Auto scroll to bottom of chat
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function renderTypingIndicator() {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble lumi typing-temp';
        
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        
        const span = document.createElement('span');
        span.className = 'bubble-meta';
        span.textContent = 'Lumi is thinking...';
        
        bubble.appendChild(typing);
        bubble.appendChild(span);
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = chatMessages.querySelector('.typing-temp');
        if (indicator) {
            indicator.remove();
        }
    }

    function runConversation() {
        if (currentStep >= scriptSteps.length) {
            return;
        }

        const step = scriptSteps[currentStep];

        if (step.sender === 'lumi') {
            renderTypingIndicator();
            timeoutId = setTimeout(() => {
                removeTypingIndicator();
                renderMessage(step);
                currentStep++;
                timeoutId = setTimeout(runConversation, 1500);
            }, step.delay);
        } else {
            timeoutId = setTimeout(() => {
                renderMessage(step);
                currentStep++;
                runConversation();
            }, step.delay);
        }
    }

    function restartConversation() {
        // Clear all previous timeouts
        clearTimeout(timeoutId);
        chatMessages.innerHTML = '';
        currentStep = 0;
        
        // Start conversation
        runConversation();
    }

    restartBtn.addEventListener('click', restartConversation);

    // Start on viewport entry or simple delay
    setTimeout(runConversation, 2000);
}

/**
 * Scroll Reveal Animations (Intersection Observer)
 */
function initScrollReveal() {
    const animatedElements = document.querySelectorAll('.animate-up');
    
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Add scroll reveal classes to main section components dynamically for clean code
    const sectionContainers = document.querySelectorAll('section > .container, section');
    sectionContainers.forEach(container => {
        if (!container.classList.contains('hero-container') && !container.classList.contains('hero-section')) {
            container.classList.add('animate-up');
            observer.observe(container);
        }
    });
}

/**
 * Smooth Scrolling for Menu Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
