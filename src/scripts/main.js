// Behaviour for the whole site: mobile menu, contact form, active nav,
// copyright year, header scroll state and the project lightbox.
// The stylesheet is imported by src/layouts/BaseLayout.astro, not here.

const init = () => {
    const mobileMenuOpen = document.getElementById('mobile-menu-open');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    let isMenuOpen = false;

    // aria-modal="true" only tells the truth when the rest of the document is
    // really unreachable. Overlays register here so the page behind them is
    // inert while open, without ever dropping an `inert` that markup set (the
    // closed mobile menu is inert from the start).
    const inertOwners = new Map();
    const setPageInert = (token, except, on) => {
        Array.from(document.body.children).forEach((el) => {
            if (except.includes(el)) return;
            const owners = inertOwners.get(el);
            if (on) {
                if (!owners && el.hasAttribute('inert')) return;
                const next = owners || new Set();
                next.add(token);
                inertOwners.set(el, next);
                el.setAttribute('inert', '');
            } else if (owners) {
                owners.delete(token);
                if (owners.size === 0) {
                    inertOwners.delete(el);
                    el.removeAttribute('inert');
                }
            }
        });
    };

    const focusableSelector = 'a[href]:not([inert]), button:not([disabled]):not([inert]), [tabindex]:not([tabindex="-1"]):not([inert])';

    const getMenuFocusables = () => {
        return Array.from(mobileMenu.querySelectorAll(focusableSelector));
    };

    const trapFocus = (e) => {
        if (!isMenuOpen || e.key !== 'Tab') return;
        const focusables = getMenuFocusables();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    };

    const handleEscape = (e) => {
        if (isMenuOpen && e.key === 'Escape') {
            toggleMenu(false);
        }
    };

    const onBackdropClick = (e) => {
        if (e.target === mobileMenu) {
            toggleMenu(false);
        }
    };

    // Toggle Mobile Menu with Accessibility (ARIA) support
    const toggleMenu = (isOpen) => {
        isMenuOpen = isOpen;
        if (isOpen) {
            mobileMenu.classList.remove('translate-x-full');
            mobileMenu.setAttribute('aria-hidden', 'false');
            mobileMenu.removeAttribute('inert');
            mobileMenuOpen.setAttribute('aria-expanded', 'true');
            document.body.classList.add('overflow-hidden');
            setPageInert('mobile-menu', [mobileMenu], true);

            setTimeout(() => mobileMenuClose.focus(), 60);
        } else {
            mobileMenu.classList.add('translate-x-full');
            mobileMenu.setAttribute('aria-hidden', 'true');
            mobileMenu.setAttribute('inert', '');
            mobileMenuOpen.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('overflow-hidden');
            setPageInert('mobile-menu', [], false);

            mobileMenuOpen.focus();
        }
    };

    if (mobileMenuOpen) {
        mobileMenuOpen.addEventListener('click', () => toggleMenu(true));
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => toggleMenu(false));
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', trapFocus);
    mobileMenu.addEventListener('click', onBackdropClick);

    // Netlify remains the default; the PHP form obtains a short-lived token.
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const formStatus = document.getElementById('form-status');
        const honeypot = document.getElementById('website');
        const phpForm = contactForm.getAttribute('action') === '/contact.php';
        const getToken = async () => {
            const response = await fetch('/contact.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: 'action=token'
            });
            if (!response.ok) throw new Error('Token unavailable');
            return (await response.json()).token;
        };
        let tokenPromise = phpForm ? getToken().catch(() => null) : null;

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (honeypot && honeypot.value.trim() !== '') {
                return;
            }

            if (!document.getElementById('full-name').value.trim() || !document.getElementById('email').value.trim() || !document.getElementById('message').value.trim()) {
                if (formStatus) {
                    formStatus.textContent = 'Please fill in all required fields.';
                    formStatus.className = 'form-status form-error';
                }
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;
            const originalBtnClasses = submitBtn.className;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            if (formStatus) formStatus.className = '';

            try {
                const formData = new FormData(contactForm);
                if (phpForm) {
                    const token = await tokenPromise;
                    if (!token) {
                        tokenPromise = getToken().catch(() => null);
                        throw new Error('Token unavailable');
                    }
                    formData.set('token', token);
                }
                const response = await fetch(phpForm ? '/contact.php' : '/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                });

                if (response.ok) {
                    contactForm.reset();
                    if (phpForm) tokenPromise = getToken().catch(() => null);
                    // Reset the button to its resting state; success is communicated
                    // by the aria-live status (green `form-success`), not by mutating
                    // the button colour outside the design system.
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                    submitBtn.className = originalBtnClasses;

                    if (formStatus) {
                        formStatus.textContent = 'Thank you! Your inquiry has been sent successfully.';
                        formStatus.className = 'form-status form-success';
                    }
                } else {
                    if (phpForm && response.status === 403) tokenPromise = getToken().catch(() => null);
                    throw new Error('Bad response');
                }
            } catch {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                if (formStatus) {
                    formStatus.textContent = 'A network error occurred. Please try again.';
                    formStatus.className = 'form-status form-error';
                }
            }
        });
    }

    // Clean URLs: '/', '/about/', '/projects/' … Normalise a path (and tolerate
    // a stray index.html or .html for old bookmarks) so '/' marks Home and
    // '/about/' marks About. No .html suffixes anywhere in the markup.
    const normalizePath = (value) => {
        const path = value.replace(/[?#].*$/, '');
        const withoutIndex = path.replace(/index\.html$/, '').replace(/\.html$/, '/');
        const rooted = withoutIndex.startsWith('/') ? withoutIndex : `/${withoutIndex}`;
        return rooted.replace(/\/+$/, '') || '/';
    };

    const setActiveNav = () => {
        const currentPath = normalizePath(window.location.pathname);
        const navLinks = document.querySelectorAll('.desktop-nav-link, .mobile-nav-link');
        navLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            if (!href || href.startsWith('http') || href.startsWith('#')) return;
            if (normalizePath(href) === currentPath) {
                link.classList.add('active-nav');
                link.setAttribute('aria-current', 'page');
            }
        });
    };
    setActiveNav();

    // Update Copyright Year
    const yearElement = document.getElementById('copyright-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Header: transparent over hero -> frosted paper after scroll (CSS-driven)
    const header = document.getElementById('main-header');

    let ticking = false;
    const updateHeader = () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    const onScroll = () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateHeader();
                ticking = false;
            });
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateHeader, { passive: true });
    updateHeader(); // Run on init

    // Lightbox: click any project image to enlarge it
    const lightboxImages = document.querySelectorAll('img[data-lightbox]');
    if (lightboxImages.length > 0) {
        const overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Image viewer');
        // The overlay stays in the layout and is only hidden with opacity, so it
        // has to be taken out of the accessibility tree and the tab order while
        // it is closed, or its close button is an invisible tab stop.
        overlay.setAttribute('aria-hidden', 'true');
        overlay.setAttribute('inert', '');
        overlay.innerHTML = `
            <div class="lightbox-figure">
                <img class="lightbox-img" src="" alt="">
                <button class="lightbox-close" aria-label="Close image viewer">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <p class="lightbox-caption"></p>
            </div>`;
        document.body.appendChild(overlay);

        const overlayImg = overlay.querySelector('.lightbox-img');
        const caption = overlay.querySelector('.lightbox-caption');
        const closeBtn = overlay.querySelector('.lightbox-close');
        let lastFocused = null;

        // aria-modal="true" claims the rest of the document is unreachable, so
        // make that true while the viewer is open.
        // Only the close button is focusable inside the viewer, so keep Tab on it.
        const trapLightboxFocus = (e) => {
            if (e.key !== 'Tab' || !overlay.classList.contains('open')) return;
            const focusables = Array.from(
                overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
            );
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (!overlay.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
            } else if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        const openLightbox = (imgEl) => {
            lastFocused = document.activeElement;
            overlayImg.src = imgEl.currentSrc || imgEl.src;
            overlayImg.alt = imgEl.alt;
            caption.textContent = imgEl.alt;
            overlay.removeAttribute('inert');
            overlay.setAttribute('aria-hidden', 'false');
            overlay.classList.add('open');
            document.body.classList.add('overflow-hidden');
            setPageInert('lightbox', [overlay], true);
            closeBtn.focus();
        };

        const closeLightbox = () => {
            overlay.classList.remove('open');
            document.body.classList.remove('overflow-hidden');
            overlay.setAttribute('aria-hidden', 'true');
            overlay.setAttribute('inert', '');
            setPageInert('lightbox', [], false);
            overlayImg.removeAttribute('src');
            if (lastFocused) lastFocused.focus();
        };

        lightboxImages.forEach((imgEl) => {
            imgEl.setAttribute('tabindex', '0');
            imgEl.setAttribute('role', 'button');
            imgEl.setAttribute('aria-haspopup', 'dialog');
            imgEl.addEventListener('click', () => openLightbox(imgEl));
            imgEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(imgEl);
                }
            });
        });

        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeLightbox();
        });
        document.addEventListener('keydown', trapLightboxFocus);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('open')) {
                closeLightbox();
            }
        });
    }
};

// Astro loads this as a deferred module, so DOMContentLoaded may already have
// fired; run immediately in that case instead of never running.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
