/* -------------------------------------------------------------
   CREXA - Modern Premium Business Consulting Interactions
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // 0. Trigger Repeatable Hero Animations on Viewport Intersection
    const heroContent = document.querySelector('.hero-content');
    const heroSection = document.getElementById('home');
    if (heroContent && heroSection) {
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        heroContent.classList.add('hero-loaded');
                    }, 50);
                } else {
                    heroContent.classList.remove('hero-loaded');
                }
            });
        }, {
            threshold: 0.1 // triggers when even 10% of the hero section is visible
        });
        heroObserver.observe(heroSection);
    }

    // 1. Shrink Header Navbar on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Scroll Reveal Animations (Fade-up)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Keep observing or unobserve? Unobserve to avoid repeating unless desired
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 4. Navbar Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    const activeLinkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3, // Highlight when section occupies 30% of viewport
        rootMargin: '-20% 0px -60% 0px'
    });

    sections.forEach(section => {
        activeLinkObserver.observe(section);
    });

    // 5. Stat Count Up Animation
    const metricNumbers = document.querySelectorAll('.metric-number');
    let hasCounted = false;

    const startCounting = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                
                metricNumbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-target'), 10);
                    const duration = 2000; // 2 seconds
                    const stepTime = Math.max(Math.floor(duration / target), 15);
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += 1;
                        num.textContent = current;
                        if (current >= target) {
                            num.textContent = target + (target === 98 ? '%' : '+');
                            clearInterval(timer);
                        }
                    }, stepTime);
                });
                
                observer.unobserve(entry.target);
            }
        });
    };

    const impactSection = document.getElementById('impact');
    if (impactSection) {
        const statsObserver = new IntersectionObserver(startCounting, {
            threshold: 0.2
        });
        statsObserver.observe(impactSection);
    }

    // 6. Testimonials Carousel (Removed: Replaced by a static grid card layout)

    // 7. Careers Accordion (Removed: Replaced by a static 2-card grid layout)

    // 8. Contact Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather inputs
            const firstName = document.getElementById('first-name').value.trim();
            const lastName = document.getElementById('last-name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!firstName || !lastName || !email || !message) {
                formStatus.textContent = 'Please fill out all required fields.';
                formStatus.className = 'form-status error';
                return;
            }

            // MOCK Submission Transition
            formStatus.textContent = 'Sending details...';
            formStatus.className = 'form-status';

            setTimeout(() => {
                // Success message
                formStatus.textContent = `Thank you, ${firstName}! Your message has been received. Our advisory team will reach out within 24 hours.`;
                formStatus.className = 'form-status success';
                
                // Clear Form inputs
                contactForm.reset();
            }, 1500);
        });
    }

    // 9. Blog Post Detail Page Interactions
    const copyLinkBtn = document.getElementById('copy-link-btn');
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const urlToCopy = copyLinkBtn.getAttribute('data-clipboard-text') || window.location.href;
            navigator.clipboard.writeText(urlToCopy)
                .then(() => {
                    const originalHTML = copyLinkBtn.innerHTML;
                    copyLinkBtn.innerHTML = `
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    `;
                    setTimeout(() => {
                        copyLinkBtn.innerHTML = originalHTML;
                    }, 2000);
                })
                .catch(err => {
                    console.error('Failed to copy text: ', err);
                });
        });
    }

    const likeBtn = document.querySelector('.like-btn');
    if (likeBtn) {
        let isLiked = false;
        likeBtn.addEventListener('click', () => {
            const countSpan = likeBtn.querySelector('span');
            let count = parseInt(countSpan.textContent, 10);
            if (!isLiked) {
                count += 1;
                likeBtn.classList.add('liked');
                likeBtn.style.color = '#ef4444';
                const heart = likeBtn.querySelector('.heart-icon');
                heart.setAttribute('fill', '#ef4444');
                heart.setAttribute('stroke', '#ef4444');
            } else {
                count -= 1;
                likeBtn.classList.remove('liked');
                likeBtn.style.color = 'var(--text-muted)';
                const heart = likeBtn.querySelector('.heart-icon');
                heart.setAttribute('fill', 'none');
                heart.setAttribute('stroke', 'currentColor');
            }
            countSpan.textContent = count;
            isLiked = !isLiked;
        });
    }

    // 10. Collapsible/Expandable Comment Editor Box
    const commentTextArea = document.querySelector('.comment-textarea');
    const commentEditorBox = document.querySelector('.comment-editor-box');
    const btnCommentCancel = document.querySelector('.btn-comment-cancel');
    const btnCommentPublish = document.querySelector('.btn-comment-publish');

    if (commentTextArea && commentEditorBox) {
        // Expand when focused
        commentTextArea.addEventListener('focus', () => {
            commentEditorBox.classList.add('expanded');
        });

        // Collapse and clear when Cancel is clicked
        if (btnCommentCancel) {
            btnCommentCancel.addEventListener('click', (e) => {
                e.preventDefault();
                commentTextArea.value = '';
                commentEditorBox.classList.remove('expanded');
            });
        }

        // Clear and collapse when Publish is clicked
        if (btnCommentPublish) {
            btnCommentPublish.addEventListener('click', (e) => {
                e.preventDefault();
                const text = commentTextArea.value.trim();
                if (text) {
                    commentTextArea.value = '';
                    commentEditorBox.classList.remove('expanded');
                }
            });
        }
    }

    // 11. About Section Custom Animations (Parallax & Staggered Reveal)
    const aboutBanner = document.querySelector('.about-banner');
    const aboutBannerImg = document.querySelector('.about-banner-img');
    const aboutSplit = document.querySelector('.about-split');
    const aboutImgCol = document.querySelector('.about-split-img-col');
    const aboutInfoCol = document.querySelector('.about-split-info-col');

    // Parallax scrolling effect (y-axis movement factor of 0.15)
    if (aboutBanner && aboutBannerImg) {
        const updateParallax = () => {
            const rect = aboutBanner.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                // Calculate scroll position relative to viewport center
                const scrolledAmount = window.innerHeight - rect.top;
                const range = window.innerHeight + rect.height;
                const percent = (scrolledAmount / range) - 0.5; // goes from -0.5 to 0.5
                // Movement factor of 0.15. Max translation distance is based on 0.15 of range
                const translateY = percent * (window.innerHeight + rect.height) * -0.15;
                aboutBannerImg.style.transform = `translate3d(0, ${translateY}px, 0)`;
            }
        };

        window.addEventListener('scroll', updateParallax, { passive: true });
        updateParallax(); // Initial run
    }

    // Reveal when 20% of section enters viewport (Bottom left & staggered Bottom right)
    if (aboutSplit && aboutImgCol && aboutInfoCol) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    aboutImgCol.classList.add('reveal-active');
                    aboutInfoCol.classList.add('reveal-active');
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.20 // 20% trigger threshold
        });
        aboutObserver.observe(aboutSplit);
    }

    // Services Section - Text-Only Scroll Reveal Animation
    const serviceRows = document.querySelectorAll('.service-row');
    if (serviceRows.length > 0) {
        const servicesObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const textCol = entry.target.querySelector('.service-text-col');
                    if (textCol) {
                        textCol.classList.add('reveal-active');
                    }
                    servicesObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '0px 0px -25% 0px' // triggers when the top of the section enters the bottom 75% of the viewport (25% from bottom)
        });
        serviceRows.forEach(row => {
            servicesObserver.observe(row);
        });
    }

    // 13. Testimonials 3D Card Stack Carousel
    const testimonialsCarousel = document.querySelector('.testimonials-carousel');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (testimonialsCarousel && testimonialCards.length > 0) {
        let activeIndex = 0;
        let autoRotateTimer = null;

        const updateCarousel = (newIndex) => {
            const oldIndex = activeIndex;
            activeIndex = (newIndex + testimonialCards.length) % testimonialCards.length;

            const frontIdx = activeIndex;
            const middleIdx = (activeIndex + 1) % testimonialCards.length;
            const backIdx = (activeIndex + 2) % testimonialCards.length;

            testimonialCards.forEach((card, idx) => {
                card.classList.remove('pos-front', 'pos-middle', 'pos-back', 'sweep-to-back');

                // Force reflow to ensure the keyframe animation restarts properly
                void card.offsetWidth;

                if (idx === frontIdx) {
                    card.classList.add('pos-front');
                } else if (idx === middleIdx) {
                    card.classList.add('pos-middle');
                } else if (idx === backIdx) {
                    // Check if this card was the active front card and is now moving to the back
                    if (idx === oldIndex) {
                        card.classList.add('pos-back', 'sweep-to-back');
                        
                        const handleAnimEnd = () => {
                            card.classList.remove('sweep-to-back');
                            card.removeEventListener('animationend', handleAnimEnd);
                        };
                        card.addEventListener('animationend', handleAnimEnd);
                    } else {
                        card.classList.add('pos-back');
                    }
                }
            });
        };

        const startAutoRotate = () => {
            stopAutoRotate();
            autoRotateTimer = setInterval(() => {
                updateCarousel(activeIndex + 1);
            }, 4000);
        };

        const stopAutoRotate = () => {
            if (autoRotateTimer) {
                clearInterval(autoRotateTimer);
                autoRotateTimer = null;
            }
        };

        const adjustCarouselHeight = () => {
            let maxHeight = 0;
            testimonialCards.forEach(card => {
                const cardHeight = card.scrollHeight;
                if (cardHeight > maxHeight) {
                    maxHeight = cardHeight;
                }
            });
            testimonialsCarousel.style.height = `${maxHeight + 20}px`;
        };

        // Event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateCarousel(activeIndex - 1);
                startAutoRotate();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateCarousel(activeIndex + 1);
                startAutoRotate();
            });
        }

        // Direct card clicks
        testimonialCards.forEach((card, index) => {
            card.addEventListener('click', () => {
                if (index !== activeIndex) {
                    updateCarousel(index);
                    startAutoRotate();
                }
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            const rect = testimonialsCarousel.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isInViewport) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    updateCarousel(activeIndex - 1);
                    startAutoRotate();
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    updateCarousel(activeIndex + 1);
                    startAutoRotate();
                }
            }
        });

        // Initial setup
        updateCarousel(0);
        adjustCarouselHeight();
        startAutoRotate();

        // Responsive height adjustment
        window.addEventListener('resize', adjustCarouselHeight);
    }

    // Careers Section - 3D Entry Flip Animation
    const careersGrid = document.querySelector('.careers-grid');
    const careersSection = document.getElementById('careers');
    if (careersGrid && careersSection) {
        const careersObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    careersGrid.classList.add('reveal-active');
                } else {
                    careersGrid.classList.remove('reveal-active');
                }
            });
        }, {
            rootMargin: '0px 0px -20% 0px' // trigger when section crosses 20% from viewport bottom
        });
        careersObserver.observe(careersSection);
    }
});
