document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Inject Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        fetch('footer.html')
            .then(res => res.text())
            .then(data => {
                footerContainer.innerHTML = data;
            })
            .catch(err => console.error('Error loading footer:', err));
    }

    // 2. Inject Social Overlays & WhatsApp
    injectOverlays();

    // 3. Scroll Animations (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 4. Product Recommendation Logic (Simple Cookie/Local Storage)
    trackProductView();
    renderRecommendations();
});

function injectOverlays() {
    const body = document.body;

    // Social Sidebar
    const socialHTML = `
        <div class="social-overlay hidden md:flex">
            <a href="#" class="social-icon" title="LinkedIn"><i data-lucide="linkedin"></i></a>
            <a href="#" class="social-icon" title="Twitter"><i data-lucide="twitter"></i></a>
            <a href="#" class="social-icon" title="Facebook"><i data-lucide="facebook"></i></a>
        </div>
    `;
    
    // WhatsApp Button
    const waHTML = `
        <a href="https://wa.me/917990042066" target="_blank" class="whatsapp-float">
            <i data-lucide="message-circle" width="30" height="30"></i>
        </a>
    `;

    body.insertAdjacentHTML('beforeend', socialHTML);
    body.insertAdjacentHTML('beforeend', waHTML);
    
    // Initialize Icons
    if (window.lucide) lucide.createIcons();
}

// Basic ML-style Recommendation Logic
function trackProductView() {
    const pageTitle = document.title;
    // Store last viewed category in localStorage
    if(pageTitle.includes("Probe") || pageTitle.includes("Furnace")) {
        localStorage.setItem('sats_interest', 'hardware');
    } else if (pageTitle.includes("AI") || pageTitle.includes("Web")) {
        localStorage.setItem('sats_interest', 'software');
    }
}

function renderRecommendations() {
    const recContainer = document.getElementById('recommendation-engine');
    if (!recContainer) return;

    const interest = localStorage.getItem('sats_interest') || 'hardware';
    
    let recommendations = [];
    
    if (interest === 'hardware') {
        recommendations = [
            { name: "Cryogenic Probe Station", link: "cryogenic-probe.html", desc: "Low temp characterization." },
            { name: "Vibration-less Table", link: "#", desc: "Ultimate stability." }
        ];
    } else {
        recommendations = [
            { name: "AI-ML Solutions", link: "ai-ml-solutions.html", desc: "Predictive analysis." },
            { name: "Website Development", link: "#", desc: "Digital vision." }
        ];
    }

    let html = `<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">`;
    recommendations.forEach(rec => {
        html += `
            <a href="${rec.link}" class="glass-panel p-6 rounded-xl hover:bg-white/5 transition group">
                <h4 class="text-xl font-bold text-white group-hover:text-cyan-400">${rec.name}</h4>
                <p class="text-gray-400 text-sm mt-2">${rec.desc}</p>
            </a>
        `;
    });
    html += `</div>`;
    
    recContainer.innerHTML = html;
}