document.addEventListener('DOMContentLoaded', () => {
    renderHero();
    renderMangaGrid('trendingGrid', MOCK_DATA);
    renderMangaGrid('latestGrid', [...MOCK_DATA].reverse());
});

function renderHero() {
    const hero = document.getElementById('hero');
    const featured = MOCK_DATA[0];
    hero.innerHTML = `
        <div class="hero-slide" style="background-image: url('${featured.banner}')">
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <span class="manga-badge">#1 Trending</span>
                <h1>${featured.title}</h1>
                <p style="color: var(--text-dim); margin-bottom: 20px;">${featured.description.substring(0, 120)}...</p>
                <button class="glass" onclick="location.href='details.html?id=${featured.id}'" style="padding: 12px 30px; border-radius: 10px; color: white; cursor: pointer;">Read Now</button>
            </div>
        </div>
    `;
}

function renderMangaGrid(containerId, data) {
    const grid = document.getElementById(containerId);
    if(!grid) return;
    
    grid.innerHTML = data.map(manga => `
        <div class="manga-card" onclick="location.href='details.html?id=${manga.id}'">
            <div class="manga-cover">
                <img src="${manga.cover}" alt="${manga.title}" loading="lazy">
                <div class="manga-badge">${manga.rating} <i class="fas fa-star"></i></div>
            </div>
            <div class="manga-info">
                <div class="manga-title">${manga.title}</div>
                <div class="manga-chapter">Chapter ${manga.chapters.length} • ${manga.type}</div>
            </div>
        </div>
    `).join('');
}