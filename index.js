// ===========================
// ACTIVE NAV LINK
// ===========================
(function setActiveLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && currentPath.endsWith(href.replace('../', '').replace('./', ''))) {
            link.classList.add('active');
        }
    });
})();

// ===========================
// NAVBAR SCROLL SHADOW
// ===========================
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
        }
    });
}

// ===========================
// SEARCH FUNCTIONALITY
// ===========================
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

function doSearch() {
    const query = searchInput ? searchInput.value.trim() : '';
    if (!query) return;
    // Arboblar sahifasiga yo'naltirish
    window.location.href = 'arboblar/arboblar.html?q=' + encodeURIComponent(query);
}

if (searchBtn) {
    searchBtn.addEventListener('click', doSearch);
}
if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doSearch();
    });
}

// ===========================
// SMOOTH SCROLL REVEAL
// ===========================
const revealElements = document.querySelectorAll('.card, .news-card, .about-block, .stat-card, .birthday-box');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}
