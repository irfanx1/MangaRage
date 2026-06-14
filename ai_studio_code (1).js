const MOCK_DATA = [
    {
        id: 1,
        title: "Solo Leveling",
        type: "Manhwa",
        status: "Completed",
        rating: 4.9,
        genre: ["Action", "Fantasy", "Adventure"],
        cover: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=1000&auto=format&fit=crop",
        banner: "https://images.unsplash.com/photo-1614850523296-e8c0d1f8d6ce?q=80&w=2000&auto=format&fit=crop",
        description: "In a world where hunters must battle deadly monsters to protect mankind, Sung Jin-Woo, the weakest hunter of all mankind, finds himself in a struggle for survival.",
        chapters: [
            { id: 101, title: "Chapter 1", date: "2 days ago", pages: ["https://picsum.photos/800/1200?random=1", "https://picsum.photos/800/1200?random=2"] },
            { id: 102, title: "Chapter 2", date: "1 day ago", pages: ["https://picsum.photos/800/1200?random=3"] }
        ]
    },
    {
        id: 2,
        title: "The Beginning After The End",
        type: "Manhwa",
        status: "Ongoing",
        rating: 4.8,
        genre: ["Isekai", "Magic", "Action"],
        cover: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=1000&auto=format&fit=crop",
        banner: "https://images.unsplash.com/photo-1541512416146-3cf58d6b27cc?q=80&w=2000&auto=format&fit=crop",
        description: "King Grey has unrivaled strength, wealth, and prestige in a world governed by martial ability. However, solitude lingers closely behind.",
        chapters: [{ id: 201, title: "Chapter 1", date: "5 days ago", pages: ["https://picsum.photos/800/1200?random=4"] }]
    }
];

// LocalStorage Helper
const DB = {
    saveHistory: (mangaId, chapterId) => {
        let history = JSON.parse(localStorage.getItem('reading_history') || '[]');
        history = history.filter(item => item.mangaId !== mangaId);
        history.unshift({ mangaId, chapterId, timestamp: Date.now() });
        localStorage.setItem('reading_history', JSON.stringify(history.slice(0, 10)));
    },
    getHistory: () => JSON.parse(localStorage.getItem('reading_history') || '[]'),
    toggleFavorite: (mangaId) => {
        let favs = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (favs.includes(mangaId)) favs = favs.filter(id => id !== mangaId);
        else favs.push(mangaId);
        localStorage.setItem('favorites', JSON.stringify(favs));
    }
};