// API Configuration
const API_CONFIG = {
    OMDB_API_KEY: '88b5ac41',
    OMDB_BASE_URL: 'https://www.omdbapi.com/',
    DEFAULT_POSTER: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiB2aWV3Qm94PSIwIDAgMzAwIDQ1MCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzFhMWUyYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0Ij5ObyBQb3N0ZXI8L3RleHQ+PC9zdmc+',
    DEFAULT_BACKDROP: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAwIiBoZWlnaHQ9IjkwMCIgdmlld0JveD0iMCAwIDE2MDAgOTAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExZTJjIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IndoaXRlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiPk5vIEJhY2tkcm9wIEltYWdlPC90ZXh0Pjwvc3ZnPg==',
    CACHE_DURATION: 1000 * 60 * 60 * 24, // 24 hours
};

// Cache for storing API responses
const cache = {
    trending: {
        data: [],
        timestamp: null
    },
    popular: {
        data: [],
        timestamp: null
    },
    search: {}
};

// DOM Elements
const elements = {
    // Header
    header: document.querySelector('.header'),
    mobileMenuBtn: document.querySelector('.mobile-menu-btn'),
    mobileMenuOverlay: document.querySelector('.mobile-menu-overlay'),
    mobileMenuLinks: document.querySelectorAll('.mobile-nav-links a'),
    
    // Hero
    searchForm: document.querySelector('.search-container'),
    searchInput: document.querySelector('.search-bar input'),
    searchBtn: document.querySelector('.search-btn'),
    filterTags: document.querySelectorAll('.tag'),
    
    // Sections
    trendingGrid: document.getElementById('trendingAnime'),
    popularGrid: document.getElementById('popularAnime'),
    newReleasesGrid: document.getElementById('newReleasesAnime'),
    
    // UI Elements
    backToTopBtn: document.getElementById('backToTop'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    skeletonCards: document.querySelectorAll('.skeleton-card')
};

// Sample anime data (fallback in case API fails)
const SAMPLE_ANIME = [
    {
        imdbID: 'tt5311514',
        Title: 'Your Name',
        Year: '2016',
        imdbRating: '8.4',
        Poster: 'https://m.media-amazon.com/images/M/MV5BODRmZDVmNzUtZDA4ZC00NjhkLWI2M2UtN2M0ZDIzNDcxYThjL2ltYWdlXkEyXkFqcGdeQXVyNTk0MzMzODA@._V1_SX300.jpg',
        Type: 'movie',
        Genre: 'Animation, Drama, Fantasy',
        Plot: 'Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?'
    },
    {
        imdbID: 'tt0245429',
        Title: 'Spirited Away',
        Year: '2001',
        imdbRating: '8.6',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
        Type: 'movie',
        Genre: 'Animation, Adventure, Family',
        Plot: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.'
    },
    {
        imdbID: 'tt0876563',
        Title: 'Howl\'s Moving Castle',
        Year: '2004',
        imdbRating: '8.2',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTQzYjk3MzA2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
        Type: 'movie',
        Genre: 'Animation, Adventure, Family',
        Plot: 'When an unconfident young woman is cursed with an old body by a spiteful witch, her only chance of breaking the spell lies with a self-indulgent yet insecure young wizard and his companions in his legged, walking castle.'
    },
    {
        imdbID: 'tt0097814',
        Title: 'Kiki\'s Delivery Service',
        Year: '1989',
        imdbRating: '7.9',
        Poster: 'https://m.media-amazon.com/images/M/MV5BOTc0ODM1Njk1NF5BMl5BanBnXkFtZTcwMDI5OTEyNw@@._V1_SX300.jpg',
        Type: 'movie',
        Genre: 'Animation, Adventure, Comedy',
        Plot: 'A young witch, on her mandatory year of independent life, finds fitting into a new community difficult while she supports herself by running an air courier service.'
    },
    {
        imdbID: 'tt0119698',
        Title: 'Princess Mononoke',
        Year: '1997',
        imdbRating: '8.4',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNGIzY2IzODQtNThmMi00ZDE4LWI5YzAtNzNlZTM1ZjYyYjUyXkEyXkFqcGdeQXVyODEzNjM5OTQ@._V1_SX300.jpg',
        Type: 'movie',
        Genre: 'Animation, Action, Adventure',
        Plot: 'On a journey to find the cure for a Tatarigami\'s curse, Ashitaka finds himself in the middle of a war between the forest gods and Tatara, a mining colony. In this quest he also meets San, the Mononoke Hime.'
    }
];

// DOM Elements
const trendingAnimeGrid = document.getElementById('trendingAnime');
const popularAnimeGrid = document.getElementById('popularAnime');
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-btn');
const filterTags = document.querySelectorAll('.tag');

// Initialize the application
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Set up event listeners first for better perceived performance
        setupEventListeners();
        
        // Show loading overlay
        showLoading();
        
        // Load initial data sequentially to avoid rate limiting
        await loadTrending();
        await new Promise(resolve => setTimeout(resolve, 1000)); // Small delay between loads
        
        await loadPopular();
        await new Promise(resolve => setTimeout(resolve, 1000)); // Small delay between loads
        
        await loadNewReleases();
        
    } catch (error) {
        console.error('Error initializing application:', error);
        showNotification('Error loading content. Please try again later.', 'error');
    } finally {
        // Hide loading overlay after all data is loaded or if there's an error
        hideLoading();
        
        // Check scroll position for header and back-to-top button
        checkScrollPosition();
        
        // Initialize tooltips if any
        initTooltips();
    }
});

// Display anime cards in the specified container
function displayAnimeCards(animeList, containerId, isSearchResults = false) {
    let container;
    
    if (typeof containerId === 'string') {
        container = document.getElementById(containerId);
    } else if (containerId instanceof HTMLElement) {
        container = containerId;
    } else {
        console.error('Invalid container specified');
        return;
    }
    
    if (!container) {
        console.error(`Container with ID '${containerId}' not found`);
        return;
    }
    
    // If no anime data, show a message specific to the section
    if (!animeList || animeList.length === 0) {
        let sectionName = 'anime';
        if (containerId === 'trendingAnime') {
            sectionName = 'trending anime';
        } else if (containerId === 'popularAnime') {
            sectionName = 'popular anime';
        } else if (containerId === 'newReleasesAnime') {
            sectionName = 'new anime releases';
        }
        
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-film"></i>
                <h3>No ${sectionName} found</h3>
                <p>We couldn't find any ${sectionName} at the moment. Please check back later or try a different search term.</p>
                <button class="btn btn-primary" onclick="location.reload()">
                    <i class="fas fa-sync-alt"></i> Refresh Page
                </button>
            </div>
        `;
        return;
    }
    
    // Clear existing content
    container.innerHTML = '';
    
    // Create and append anime cards
    animeList.forEach((anime, index) => {
        // Skip if anime data is incomplete
        if (!anime || (!anime.Title && !anime.title)) return;
        
        const card = createAnimeCard(anime);
        if (card) {
            // Add animation delay for staggered effect
            card.style.animationDelay = `${index * 0.05}s`;
            container.appendChild(card);
            
            // Add hover effect for desktop
            if (window.innerWidth > 768) {
                card.addEventListener('mouseenter', () => {
                    card.classList.add('hover');
                });
                
                card.addEventListener('mouseleave', () => {
                    card.classList.remove('hover');
                });
            }
        }
    });
    
    // If this is for search results, scroll to results
    if (isSearchResults) {
        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Create an anime card element
function createAnimeCard(anime) {
    if (!anime) return null;
    
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.setAttribute('data-id', anime.imdbID || anime.id || '');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View details for ${anime.Title || anime.title || 'anime'}`);
    
    // Handle poster image with better error handling and proxy fallback
    const getValidPosterUrl = (url) => {
        if (!url || url === 'N/A') return API_CONFIG.DEFAULT_POSTER;
        
        // If it's already a data URL, return as is
        if (url.startsWith('data:')) return url;
        
        // Try to extract the IMDB ID to build a more reliable URL
        const imdbId = anime.imdbID || (anime.id && anime.id.startsWith('tt') ? anime.id : null);
        
        // If we have an IMDB ID, try to use the official poster API
        if (imdbId) {
            return `https://img.omdbapi.com/?apikey=${API_CONFIG.OMDB_API_KEY}&i=${imdbId}`;
        }
        
        // If no IMDB ID, try to clean up the URL
        try {
            const urlObj = new URL(url);
            // Convert to HTTPS if it's HTTP
            if (urlObj.protocol === 'http:') {
                urlObj.protocol = 'https:';
            }
            return urlObj.toString();
        } catch (e) {
            // If URL parsing fails, return the default poster
            return API_CONFIG.DEFAULT_POSTER;
        }
    };
    
    const poster = getValidPosterUrl(anime.Poster || anime.poster || '');
    
    // Extract data from API response or fallback to direct properties
    const title = anime.Title || anime.title || 'Unknown Title';
    const year = anime.Year || anime.year || 'N/A';
    const rating = anime.imdbRating || anime.rating || 'N/A';
    const type = (anime.Type || anime.type || 'movie').toLowerCase();
    const genre = anime.Genre || anime.genre || 'N/A';
    const plot = anime.Plot || anime.plot || 'No description available.';
    
    // Truncate long titles
    const truncateTitle = (text, maxLength = 30) => {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };
    
    // Format the rating
    const formatRating = (rating) => {
        if (rating === 'N/A') return 'N/A';
        const num = parseFloat(rating);
        return !isNaN(num) ? num.toFixed(1) : 'N/A';
    };
    
    // Determine type icon
    const typeIcon = type.includes('series') ? 'tv' : 'film';
    
    card.innerHTML = `
        <div class="anime-card-inner">
            <div class="anime-poster">
                <div class="anime-poster-overlay">
                    <button class="btn-play" aria-label="Play ${title}">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="btn-watchlist" aria-label="Add ${title} to watchlist">
                        <i class="far fa-bookmark"></i>
                    </button>
                </div>
                <div class="anime-poster-img-container">
                    <img 
                        src="${poster}" 
                        alt="${title}" 
                        loading="lazy"
                        onerror="handleImageError(this, '${anime.imdbID || ''}')"
                        data-fallback-src="${API_CONFIG.DEFAULT_POSTER}"
                    >
                    <div class="image-loading">Loading...</div>
                </div>
                <div class="anime-rating">
                    <i class="fas fa-star"></i>
                    <span>${formatRating(rating)}</span>
                </div>
                <div class="anime-type" title="${type}">
                    <i class="fas fa-${typeIcon}"></i>
                </div>
            </div>
            <div class="anime-info">
                <h3 class="anime-title" title="${title}">${truncateTitle(title, 25)}</h3>
                <div class="anime-meta">
                    <span class="anime-year">${year}</span>
                    <span class="anime-genre">${genre.split(',')[0].trim()}</span>
                </div>
            </div>
            
            <!-- Hidden details for hover effect -->
            <div class="anime-details">
                <h4>${title}</h4>
                <div class="anime-meta-details">
                    <span>${year}</span>
                    <span>•</span>
                    <span>${genre.split(',').slice(0, 2).join(', ')}</span>
                    <span>•</span>
                    <span><i class="fas fa-star"></i> ${formatRating(rating)}</span>
                </div>
                <p class="anime-plot">${plot.length > 120 ? plot.substring(0, 120) + '...' : plot}</p>
                <div class="anime-actions">
                    <a href="https://www.imdb.com/title/${anime.imdbID || anime.id}" target="_blank" class="btn btn-sm btn-primary" onclick="event.stopPropagation();">
                        <i class="fas fa-play"></i> Watch Now
                    </a>
                    <button class="btn btn-sm btn-outline" onclick="event.stopPropagation(); viewAnimeDetails('${anime.imdbID || anime.id}');">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add click event to view details (on the card itself and the details button)
    const viewDetails = (e) => {
        // Don't trigger if clicking on links or buttons inside the card
        if (e.target.closest('button') || e.target.closest('a')) return;
        
        const animeId = anime.imdbID || anime.id;
        if (animeId) {
            viewAnimeDetails(animeId);
        }
    };
    
    card.addEventListener('click', viewDetails);
    
    // Add keyboard navigation
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            viewDetails(e);
        }
    });
    
    // Add hover effect for desktop
    if (window.innerWidth > 768) {
        card.addEventListener('mouseenter', () => {
            card.classList.add('hover');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hover');
        });
    }
    
    return card;
}

// Set up event listeners
function setupEventListeners() {
    // Search form submission
    if (elements.searchForm) {
        elements.searchForm.addEventListener('submit', handleSearch);
    }
    
    // Search button click
    if (elements.searchBtn) {
        elements.searchBtn.addEventListener('click', handleSearch);
    }
    
    // Handle Enter key in search input
    if (elements.searchInput) {
        elements.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch(e);
            }
        });
        
        // Clear search when input is empty and Escape is pressed
        elements.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !elements.searchInput.value.trim()) {
                clearSearch();
            }
        });
    }
    
    // Filter tags click
    elements.filterTags.forEach(tag => {
        tag.addEventListener('click', handleFilterClick);
    });
    
    // Mobile menu toggle
    if (elements.mobileMenuBtn) {
        elements.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Set up all menu-related event listeners
    setupMenuEventListeners();
    
    // Close mobile menu when clicking on links (legacy support)
    if (elements.mobileMenuLinks) {
        elements.mobileMenuLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (elements.mobileMenuOverlay && elements.mobileMenuBtn) {
            const isClickInside = elements.mobileMenuOverlay.contains(e.target) || 
                                elements.mobileMenuBtn.contains(e.target);
            
            if (!isClickInside && elements.mobileMenuOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        }
    });
    
    // Back to top button
    if (elements.backToTopBtn) {
        elements.backToTopBtn.addEventListener('click', scrollToTop);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip if it's a filter tag
        if (anchor.classList.contains('tag')) return;
        
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            // Don't prevent default for empty hashes or external links
            if (targetId === '#' || targetId.startsWith('http')) return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                closeMobileMenu();
                
                // Calculate header offset
                const headerOffset = elements.header ? elements.header.offsetHeight : 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    window.location.hash = targetId;
                }
            }
        });
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', throttle(checkScrollPosition, 100));
        
    // Handle window resize
    window.addEventListener('resize', throttle(handleResize, 200));
}

// Handle filter tag clicks
function handleFilterClick(e) {
    e.preventDefault();
    
    // Remove active class from all tags
    elements.filterTags.forEach(tag => {
        tag.classList.remove('active');
    });
    
    // Add active class to clicked tag
    this.classList.add('active');
    
    // Get the filter value from the tag's text content or data attribute
    const filterValue = this.textContent.trim() || this.dataset.filter;
    
    // Show loading state
    showLoading();
    
    // Simulate API call with a small delay
    setTimeout(() => {
        // Here you would typically filter your anime list based on the selected tag
        // For now, we'll just log the selected filter and reload the trending anime
        console.log('Filtering by:', filterValue);
        
        // Reload content based on the filter
        if (this.closest('.filter-tags').id === 'trending-filters') {
            loadTrending();
        } else if (this.closest('.filter-tags').id === 'popular-filters') {
            loadPopular();
        } else if (this.closest('.filter-tags').id === 'new-releases-filters') {
            loadNewReleases();
        }
        
        // Hide loading state
        hideLoading();
    }, 500);
}

// Handle search form submission
async function handleSearch(e) {
    if (e) e.preventDefault();
    
    const query = elements.searchInput ? elements.searchInput.value.trim() : '';
    
    if (!query) {
        showNotification('Please enter a search term', 'warning');
        elements.searchInput?.focus();
        return;
    }
    
    // Show loading state
    const originalBtnHTML = elements.searchBtn?.innerHTML;
    if (elements.searchBtn) {
        elements.searchBtn.disabled = true;
        elements.searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    }
    
    try {
        showLoading();
        const results = await searchAnime(query);
        
        if (results && results.length > 0) {
            // Display search results in a modal or dedicated section
            displaySearchResults(results);
            
            // Update URL with search query
            if (history.pushState) {
                const searchParams = new URLSearchParams(window.location.search);
                searchParams.set('q', query);
                const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
                history.pushState({ path: newUrl }, '', newUrl);
            }
            
            // Show success message
            showNotification(`Found ${results.length} results for "${query}"`, 'success');
        } else {
            showNotification('No results found. Try a different search term.', 'info');
        }
    } catch (error) {
        console.error('Search error:', error);
        showNotification('Error performing search. Please try again.', 'error');
    } finally {
        // Reset button state
        if (elements.searchBtn) {
            elements.searchBtn.disabled = false;
            elements.searchBtn.innerHTML = originalBtnHTML || '<i class="fas fa-search"></i>';
        }
        hideLoading();
    }
}

// Search for anime
async function searchAnime(query) {
    if (!query) return [];
    
    const cacheKey = `search_${query.toLowerCase().trim()}`;
    const now = Date.now();
    
    // Check cache first
    if (cache.search[cacheKey] && now - cache.search[cacheKey].timestamp < API_CONFIG.CACHE_DURATION) {
        return cache.search[cacheKey].data;
    }
    
    try {
        // Try with the original query first
        let response = await fetch(`${API_CONFIG.OMDB_BASE_URL}?s=${encodeURIComponent(query)}&type=movie&apikey=${API_CONFIG.OMDB_API_KEY}&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let data = await response.json();
        
        // If no results, try with "anime" appended to the query
        if (data.Response !== 'True' || !data.Search || data.Search.length === 0) {
            const animeQuery = `${query} anime`;
            response = await fetch(`${API_CONFIG.OMDB_BASE_URL}?s=${encodeURIComponent(animeQuery)}&type=movie&apikey=${API_CONFIG.OMDB_API_KEY}&page=1`);
            
            if (response.ok) {
                data = await response.json();
            }
        }
        
        if (data.Response === 'True' && data.Search && data.Search.length > 0) {
            // Get detailed information for each result to better filter anime
            const detailedResults = [];
            
            // Process in batches to avoid rate limiting
            const batchSize = 3;
            const allResults = [...data.Search];
            
            for (let i = 0; i < allResults.length; i += batchSize) {
                const batch = allResults.slice(i, i + batchSize);
                const detailPromises = batch.map(async (item) => {
                    try {
                        const detailResponse = await fetch(`${API_CONFIG.OMDB_BASE_URL}?i=${item.imdbID}&apikey=${API_CONFIG.OMDB_API_KEY}`);
                        if (detailResponse.ok) {
                            const details = await detailResponse.json();
                            return details.Response === 'True' ? details : null;
                        }
                    } catch (e) {
                        console.error(`Error fetching details for ${item.imdbID}:`, e);
                    }
                    return null;
                });
                
                const batchResults = await Promise.all(detailPromises);
                detailedResults.push(...batchResults.filter(Boolean));
                
                // Add delay between batches
                if (i + batchSize < allResults.length) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
            }
            
            // Filter for anime content
            const animeResults = detailedResults.filter(item => {
                if (!item) return false;
                
                const title = item.Title?.toLowerCase() || '';
                const genre = item.Genre?.toLowerCase() || '';
                const plot = item.Plot?.toLowerCase() || '';
                const country = item.Country?.toLowerCase() || '';
                
                // Common anime indicators
                const isAnime = genre.includes('animation') || 
                              genre.includes('anime') ||
                              title.includes('anime') ||
                              plot.includes('anime') ||
                              country.includes('japan') ||
                              (genre.includes('japan') && genre.includes('animation')) ||
                              (plot.includes('japan') && plot.includes('animation'));
                
                // Exclude non-anime content
                const isLiveAction = genre.includes('live action') || 
                                   title.includes('live action') ||
                                   plot.includes('live action');
                
                return isAnime && !isLiveAction;
            });
            
            // If no anime found, use the original results but mark them
            const resultsToCache = animeResults.length > 0 ? animeResults : detailedResults;
            
            // Cache the results
            cache.search[cacheKey] = {
                data: resultsToCache,
                timestamp: now
            };
            
            return cache.search[cacheKey].data;
        } else {
            // Cache empty results to avoid repeated API calls
            cache.search[cacheKey] = {
                data: [],
                timestamp: now
            };
            return [];
        }
    } catch (error) {
        console.error('Error searching anime:', error);
        
        // If offline, try to get from cache even if expired
        if (error.message.includes('Failed to fetch') && cache.search[cacheKey]) {
            showNotification('You are offline. Showing cached results.', 'warning');
            return cache.search[cacheKey].data || [];
        }
        
        throw error;
    }
}

// Load trending anime movies
async function loadTrending() {
    // Check cache first
    const now = Date.now();
    if (cache.trending && cache.trending.data && now - cache.trending.timestamp < API_CONFIG.CACHE_DURATION) {
        displayAnimeCards(cache.trending.data, 'trendingAnime');
        return;
    }
    
    try {
        // Show skeleton loaders
        showSkeletons('trendingAnime', 5);
        
        // List of popular anime movies to search for
        const popularAnimeTitles = [
            'Spirited Away', 'Your Name', 'My Neighbor Totoro', 'Howl\'s Moving Castle',
            'Princess Mononoke', 'A Silent Voice', 'Weathering With You', 'The Wind Rises',
            'Grave of the Fireflies', 'Kiki\'s Delivery Service', 'Ponyo', 'Arrietty',
            'The Tale of the Princess Kaguya', 'When Marnie Was There', 'The Secret World of Arrietty'
        ];
        
        // Function to search for a specific title
        const searchByTitle = async (title) => {
            try {
                const response = await fetch(`${API_CONFIG.OMDB_BASE_URL}?t=${encodeURIComponent(title)}&type=movie&apikey=${API_CONFIG.OMDB_API_KEY}`);
                if (!response.ok) return null;
                const data = await response.json();
                return data.Response === 'True' ? data : null;
            } catch (e) {
                console.error(`Error searching for ${title}:`, e);
                return null;
            }
        };
        
        // Search for each title
        const searchPromises = popularAnimeTitles.map(title => searchByTitle(title));
        const results = await Promise.all(searchPromises);
        
        // Filter out null results and ensure they're anime
        let animeMovies = results.filter(movie => {
            if (!movie) return false;
            const genre = (movie.Genre || '').toLowerCase();
            return genre.includes('animation') || genre.includes('anime') || 
                   (movie.Country && movie.Country.toLowerCase().includes('japan'));
        });
        
        // If we don't have enough results, fall back to search
        if (animeMovies.length < 5) {
            const fallbackResponse = await fetch(`${API_CONFIG.OMDB_BASE_URL}?s=anime&type=movie&apikey=${API_CONFIG.OMDB_API_KEY}&page=1`);
            if (fallbackResponse.ok) {
                const data = await fallbackResponse.json();
                if (data.Response === 'True' && data.Search) {
                    // Get details for each result
                    const detailsPromises = data.Search.map(movie => 
                        fetch(`${API_CONFIG.OMDB_BASE_URL}?i=${movie.imdbID}&apikey=${API_CONFIG.OMDB_API_KEY}`)
                            .then(res => res.ok ? res.json() : null)
                            .catch(() => null)
                    );
                    
                    const details = await Promise.all(detailsPromises);
                    const additionalMovies = details.filter(movie => {
                        if (!movie) return false;
                        const genre = (movie.Genre || '').toLowerCase();
                        return genre.includes('animation') || genre.includes('anime');
                    });
                    
                    // Combine with existing results and remove duplicates
                    const existingIds = new Set(animeMovies.map(m => m.imdbID));
                    additionalMovies.forEach(movie => {
                        if (movie && !existingIds.has(movie.imdbID)) {
                            animeMovies.push(movie);
                            existingIds.add(movie.imdbID);
                        }
                    });
                }
            }
        }
        
        // If still no results, use sample data
        if (animeMovies.length === 0) {
            throw new Error('No anime movies found');
        }
        
        // Sort by year (newest first) and limit to 20 items
        animeMovies.sort((a, b) => (parseInt(b.Year) || 0) - (parseInt(a.Year) || 0));
        const finalResults = animeMovies.slice(0, 20);
        
        // Cache the results
        cache.trending = {
            data: finalResults,
            timestamp: now
        };
        
        // Display the results
        displayAnimeCards(finalResults, 'trendingAnime');
        
    } catch (error) {
        console.error('Error loading trending anime:', error);
        // Fallback to sample anime data
        const animeOnly = SAMPLE_ANIME.filter(anime => 
            anime.genre.toLowerCase().includes('animation')
        );
        displayAnimeCards(animeOnly, 'trendingAnime');
        showNotification('Error loading trending anime. Showing sample data.', 'error');
    }
}

// Load popular anime movies
async function loadPopular() {
    // Check cache first
    const now = Date.now();
    if (cache.popular && cache.popular.data && now - cache.popular.timestamp < API_CONFIG.CACHE_DURATION) {
        displayAnimeCards(cache.popular.data, 'popularAnime');
        return;
    }
    
    try {
        // Show skeleton loaders
        showSkeletons('popularAnime', 5);
        
        // List of popular anime movies with their IMDB IDs for direct lookup
        const popularAnimeIds = [
            'tt0245429', // Spirited Away
            'tt5311514', // Your Name
            'tt0097814', // Kiki's Delivery Service
            'tt0347149', // Howl's Moving Castle
            'tt0119698', // Princess Mononoke
            'tt9426210', // Weathering With You
            'tt2016834', // The Wind Rises
            'tt0095327', // Grave of the Fireflies
            'tt1568921', // The Secret World of Arrietty
            'tt2061702', // The Tale of the Princess Kaguya
            'tt3398268'  // When Marnie Was There
        ];
        
        // Function to get movie by ID
        const getMovieById = async (id) => {
            try {
                const response = await fetch(`${API_CONFIG.OMDB_BASE_URL}?i=${id}&apikey=${API_CONFIG.OMDB_API_KEY}`);
                if (!response.ok) return null;
                const data = await response.json();
                return data.Response === 'True' ? data : null;
            } catch (e) {
                console.error(`Error fetching movie ${id}:`, e);
                return null;
            }
        };
        
        // Fetch all movies by ID
        const moviePromises = popularAnimeIds.map(id => getMovieById(id));
        let animeMovies = (await Promise.all(moviePromises)).filter(Boolean);
        
        // If we don't have enough results, try searching by title as fallback
        if (animeMovies.length < 5) {
            const searchTerms = ['anime', 'japanese animation', 'studio ghibli'];
            const searchPromises = searchTerms.map(term => 
                fetch(`${API_CONFIG.OMDB_BASE_URL}?s=${encodeURIComponent(term)}&type=movie&apikey=${API_CONFIG.OMDB_API_KEY}&page=1`)
                    .then(res => res.ok ? res.json() : null)
                    .catch(() => null)
            );
            
            const searchResults = await Promise.all(searchPromises);
            const additionalIds = new Set();
            
            // Process search results
            for (const result of searchResults) {
                if (result && result.Search) {
                    for (const movie of result.Search) {
                        if (movie.imdbID && !popularAnimeIds.includes(movie.imdbID)) {
                            additionalIds.add(movie.imdbID);
                        }
                    }
                }
            }
            
            // Fetch additional movies
            const additionalPromises = Array.from(additionalIds).map(id => getMovieById(id));
            const additionalMovies = (await Promise.all(additionalPromises)).filter(Boolean);
            
            // Combine with existing results, ensuring no duplicates
            const existingIds = new Set(animeMovies.map(m => m.imdbID));
            for (const movie of additionalMovies) {
                if (movie && !existingIds.has(movie.imdbID)) {
                    const genre = (movie.Genre || '').toLowerCase();
                    if (genre.includes('animation') || genre.includes('anime')) {
                        animeMovies.push(movie);
                        existingIds.add(movie.imdbID);
                    }
                }
            }
        }
        
        // If still no results, use sample data
        if (animeMovies.length === 0) {
            throw new Error('No anime movies found');
        }
        
        // Sort by rating (highest first) and limit to 20 items
        animeMovies.sort((a, b) => (parseFloat(b.imdbRating) || 0) - (parseFloat(a.imdbRating) || 0));
        const finalResults = animeMovies.slice(0, 20);
        
        // Cache the results
        cache.popular = {
            data: finalResults,
            timestamp: now
        };
        
        // Display the results
        displayAnimeCards(finalResults, 'popularAnime');
        
    } catch (error) {
        console.error('Error loading popular anime:', error);
        // Fallback to sample anime data
        displayAnimeCards(SAMPLE_ANIME, 'popularAnime');
        showNotification('Error loading popular anime. Showing sample data.', 'error');
    }
}

// Load new anime movie releases
async function loadNewReleases() {
    // Check cache first
    const now = Date.now();
    if (cache.newReleases && cache.newReleases.data && now - cache.newReleases.timestamp < API_CONFIG.CACHE_DURATION) {
        displayAnimeCards(cache.newReleases.data, 'newReleasesAnime');
        return;
    }
    
    try {
        // Show skeleton loaders
        showSkeletons('newReleasesAnime', 5);
        
        // List of recent anime movies with their IMDB IDs
        const recentAnimeIds = [
            'tt14084312', // Suzume
            'tt5311514',  // Your Name
            'tt9426210',  // Weathering With You
            'tt8097030',  // The Boy and the Heron
            'tt8847712',  // The First Slam Dunk
            'tt11145118', // Belle
            'tt13640696', // Jujutsu Kaisen 0
            'tt11858890', // Demon Slayer: Mugen Train
            'tt14039582', // Jujutsu Kaisen 0 (alternative ID)
            'tt13186264'  // Demon Slayer: Mugen Train (alternative ID)
        ];
        
        // Get current year and previous year for fallback search
        const currentYear = new Date().getFullYear();
        const previousYear = currentYear - 1;
        
        // Function to get movie by ID
        const getMovieById = async (id) => {
            try {
                const response = await fetch(`${API_CONFIG.OMDB_BASE_URL}?i=${id}&apikey=${API_CONFIG.OMDB_API_KEY}`);
                if (!response.ok) return null;
                const data = await response.json();
                return data.Response === 'True' ? data : null;
            } catch (e) {
                console.error(`Error fetching movie ${id}:`, e);
                return null;
            }
        };
        
        // Fetch all recent movies by ID
        const moviePromises = recentAnimeIds.map(id => getMovieById(id));
        let animeMovies = (await Promise.all(moviePromises)).filter(Boolean);
        
        // Filter for recent years and anime content
        animeMovies = animeMovies.filter(movie => {
            if (!movie) return false;
            
            // Check if movie is from recent years
            const movieYear = parseInt(movie.Year) || 0;
            const isRecent = movieYear >= previousYear;
            
            // Check if it's an anime
            const genre = (movie.Genre || '').toLowerCase();
            const isAnime = genre.includes('animation') || 
                          genre.includes('anime') || 
                          (movie.Country && movie.Country.toLowerCase().includes('japan'));
            
            return isRecent && isAnime;
        });
        
        // If we don't have enough results, try searching by year
        if (animeMovies.length < 5) {
            const searchTerms = ['anime', 'japanese animation', 'studio ghibli'];
            const searchPromises = searchTerms.map(term => 
                fetch(`${API_CONFIG.OMDB_BASE_URL}?s=${encodeURIComponent(term)}&type=movie&y=${currentYear}&apikey=${API_CONFIG.OMDB_API_KEY}&page=1`)
                    .then(res => res.ok ? res.json() : null)
                    .catch(() => null)
            );
            
            const searchResults = await Promise.all(searchPromises);
            const additionalIds = new Set();
            
            // Process search results
            for (const result of searchResults) {
                if (result && result.Search) {
                    for (const movie of result.Search) {
                        if (movie.imdbID && !recentAnimeIds.includes(movie.imdbID)) {
                            additionalIds.add(movie.imdbID);
                        }
                    }
                }
            }
            
            // Fetch additional movies
            const additionalPromises = Array.from(additionalIds).map(id => getMovieById(id));
            const additionalMovies = (await Promise.all(additionalPromises))
                .filter(Boolean)
                .filter(movie => {
                    const genre = (movie.Genre || '').toLowerCase();
                    return genre.includes('animation') || genre.includes('anime');
                });
            
            // Combine with existing results, ensuring no duplicates
            const existingIds = new Set(animeMovies.map(m => m.imdbID));
            for (const movie of additionalMovies) {
                if (movie && !existingIds.has(movie.imdbID)) {
                    animeMovies.push(movie);
                    existingIds.add(movie.imdbID);
                }
            }
        }
        
        // Sort by year (newest first) and then by rating (highest first)
        animeMovies.sort((a, b) => {
            const yearA = parseInt(a.Year) || 0;
            const yearB = parseInt(b.Year) || 0;
            if (yearB !== yearA) return yearB - yearA;
            
            const ratingA = parseFloat(a.imdbRating) || 0;
            const ratingB = parseFloat(b.imdbRating) || 0;
            return ratingB - ratingA;
        });
        
        // If still no results, use sample data but filter for recent years
        if (animeMovies.length === 0) {
            const currentYear = new Date().getFullYear();
            const recentSample = SAMPLE_ANIME.filter(anime => {
                const year = parseInt(anime.Year) || 0;
                return year >= currentYear - 2; // Only include movies from the last 2 years
            });
            
            if (recentSample.length > 0) {
                displayAnimeCards(recentSample, 'newReleasesAnime');
                return;
            }
            
            // If no recent sample data, just show the full sample
            displayAnimeCards(SAMPLE_ANIME, 'newReleasesAnime');
            showNotification('No recent anime releases found. Showing sample data.', 'info');
            return;
        }
        
        // Cache the results
        cache.newReleases = {
            data: animeMovies,
            timestamp: now
        };
        
        // If still no results, use sample data but filter for recent years
        if (animeMovies.length === 0) {
            const currentYear = new Date().getFullYear();
            const recentSample = SAMPLE_ANIME.filter(anime => {
                const year = parseInt(anime.Year) || 0;
                return year >= currentYear - 2; // Only include movies from the last 2 years
            });
            
            if (recentSample.length > 0) {
                displayAnimeCards(recentSample, 'newReleasesAnime');
                return;
            }
            
            // If no recent sample data, just show the full sample
            displayAnimeCards(SAMPLE_ANIME, 'newReleasesAnime');
            showNotification('No recent anime releases found. Showing sample data.', 'info');
            return;
        }
        
        // Cache the results
        cache.newReleases = {
            data: animeMovies,
            timestamp: now
        };
        
        // Display the results (limit to 20 items)
        displayAnimeCards(animeMovies.slice(0, 20), 'newReleasesAnime');
        
    } catch (error) {
        console.error('Error loading new anime releases:', error);
        // Fallback to sample anime data
        displayAnimeCards(SAMPLE_ANIME, 'newReleasesAnime');
        showNotification('Error loading new anime releases. Showing sample data.', 'error');
    }
}

// Show loading state
function showLoading() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Hide loading state
function hideLoading() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Show skeleton loaders
function showSkeletons(containerId, count = 5) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-card';
        container.appendChild(skeleton);
    }
}

// Throttle function for scroll/resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Handle window resize
function handleResize() {
    // Update any responsive elements here
    const header = document.querySelector('.header');
    if (header) {
        if (window.innerWidth <= 992) {
            header.classList.add('mobile-view');
        } else {
            header.classList.remove('mobile-view');
            // Close mobile menu if open
            if (elements.mobileMenuOverlay && elements.mobileMenuOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        }
    }
}

// Initialize tooltips
function initTooltips() {
    // This would initialize any tooltip libraries or custom tooltips
    // For example, using tippy.js or similar
    if (typeof tippy === 'function') {
        tippy('[data-tippy-content]');
    }
}

// Toggle mobile menu
function toggleMobileMenu() {
    if (!elements.mobileMenuOverlay || !elements.mobileMenuBtn) return;
    
    const isOpen = elements.mobileMenuOverlay.classList.contains('active');
    const backdrop = document.querySelector('.mobile-menu-backdrop');
    
    // Toggle menu state
    elements.mobileMenuOverlay.classList.toggle('active');
    elements.mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
    elements.mobileMenuOverlay.setAttribute('aria-hidden', isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
    
    // Toggle backdrop
    if (backdrop) {
        backdrop.classList.toggle('active');
    }
    
    // Toggle menu icon between bars and times
    const icon = elements.mobileMenuBtn.querySelector('i');
    if (icon) {
        icon.className = isOpen ? 'fas fa-bars' : 'fas fa-times';
    }
    
    // Focus management
    if (!isOpen) {
        // When opening, focus the first menu item
        const firstMenuItem = elements.mobileMenuOverlay.querySelector('a');
        if (firstMenuItem) {
            setTimeout(() => firstMenuItem.focus(), 100);
        }
    } else {
        // When closing, return focus to menu button
        elements.mobileMenuBtn.focus();
    }
}

// Close mobile menu
function closeMobileMenu() {
    if (!elements.mobileMenuOverlay) return;
    
    const backdrop = document.querySelector('.mobile-menu-backdrop');
    
    elements.mobileMenuOverlay.classList.remove('active');
    elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    elements.mobileMenuOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    // Hide backdrop
    if (backdrop) {
        backdrop.classList.remove('active');
    }
    
    // Reset menu icon to bars
    const icon = elements.mobileMenuBtn?.querySelector('i');
    if (icon) {
        icon.className = 'fas fa-bars';
    }
}

// Close menu when clicking outside or pressing Escape
function setupMenuEventListeners() {
    const backdrop = document.querySelector('.mobile-menu-backdrop');
    
    // Close when clicking on backdrop
    if (backdrop) {
        backdrop.addEventListener('click', closeMobileMenu);
    }
    
    // Close when pressing Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.mobileMenuOverlay?.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close when clicking on a menu link
    const menuLinks = document.querySelectorAll('.mobile-nav-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // If it's a valid hash link (not just '#'), close the menu and scroll to section
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {  // Check if it's a valid hash link
                e.preventDefault();
                closeMobileMenu();
                
                // Small delay to allow menu to close before scrolling
                setTimeout(() => {
                    try {
                        const targetElement = document.querySelector(href);
                        if (targetElement) {
                            targetElement.scrollIntoView({ behavior: 'smooth' });
                        }
                    } catch (error) {
                        console.error('Error scrolling to target:', error);
                    }
                }, 300);
            }
        });
    });
}

// Smooth scroll to top of the page
function scrollToTop(e) {
    if (e) e.preventDefault();
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    // Update URL to remove hash if present
    if (window.location.hash) {
        history.pushState('', document.title, window.location.pathname + window.location.search);
    }
}

// Check scroll position and update UI elements
function checkScrollPosition() {
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    const header = elements.header;
    const backToTopBtn = elements.backToTopBtn;
    
    // Update header style on scroll
    if (header) {
        if (scrollPosition > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Show/hide back to top button
    if (backToTopBtn) {
        if (scrollPosition > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove notification after 5 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    });
}

// Display search results
function displaySearchResults(results, containerId = 'searchResults') {
    // Hide the trending section
    const trendingSection = document.getElementById('trending');
    const trendingGrid = document.getElementById('trendingAnime');
    
    if (!trendingSection || !trendingGrid) return;
    
    // Store the original content if it's the first search
    if (!trendingSection.hasAttribute('data-original-title')) {
        trendingSection.setAttribute('data-original-title', trendingSection.querySelector('h2').textContent);
    }
    
    // Update the section title
    const searchQuery = elements.searchInput ? elements.searchInput.value.trim() : '';
    const titleElement = trendingSection.querySelector('h2');
    titleElement.innerHTML = `Search Results for "${searchQuery}" <button id="clearSearch" class="clear-search-btn" aria-label="Clear search"><i class="fas fa-times"></i></button>`;
    
    // Add event listener to clear search button
    const clearBtn = document.getElementById('clearSearch');
    if (clearBtn) {
        clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            clearSearch();
        });
    }
    
    // Clear previous results
    trendingGrid.innerHTML = '';
    
    if (!results || results.length === 0) {
        trendingGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No results found</h3>
                <p>We couldn't find any matches for "${searchQuery}"</p>
                <button class="btn btn-primary" id="clearSearchBtn">Clear Search</button>
            </div>
        `;
        
        // Add event listener to clear search button
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', clearSearch);
        }
        return;
    }
    
    // Create and append result cards
    results.forEach(anime => {
        const card = createAnimeCard(anime);
        if (card) {
            trendingGrid.appendChild(card);
        }
    });
    
    // Show the section if it was hidden
    trendingSection.style.display = 'block';
    
    // Scroll to the section
    trendingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Clear search and show trending content
function clearSearch() {
    const trendingSection = document.getElementById('trending');
    const trendingGrid = document.getElementById('trendingAnime');
    
    if (!trendingSection || !trendingGrid) return;
    
    // Restore original title if it exists
    const originalTitle = trendingSection.getAttribute('data-original-title');
    if (originalTitle) {
        const titleElement = trendingSection.querySelector('h2');
        if (titleElement) {
            titleElement.textContent = originalTitle;
        }
    }
    
    // Clear the search input
    if (elements.searchInput) {
        elements.searchInput.value = '';
    }
    
    // Clear the URL search params
    if (history.pushState) {
        const url = new URL(window.location);
        url.searchParams.delete('q');
        window.history.pushState({}, '', url);
    }
    
    // Reload trending content
    loadTrending();
}

// Handle image loading errors and loading states
function handleImageError(img, imdbId) {
    const container = img.closest('.anime-poster-img-container');
    if (!container) return;
    
    // Show loading state
    container.classList.add('loading');
    container.classList.remove('loaded');
    
    // Get the loading indicator
    const loadingIndicator = container.querySelector('.image-loading');
    
    // Try to use the fallback source
    const fallbackSrc = img.dataset.fallbackSrc || API_CONFIG.DEFAULT_POSTER;
    
    // If we have an IMDB ID and haven't tried the OMDb API yet
    if (imdbId && !img.src.includes('omdbapi.com')) {
        const newSrc = `https://img.omdbapi.com/?apikey=${API_CONFIG.OMDB_API_KEY}&i=${imdbId}`;
        
        // Create a new image to test the URL
        const testImg = new Image();
        testImg.onload = function() {
            // If the image loads successfully, update the source
            img.onerror = null;
            img.src = newSrc;
            container.classList.remove('loading');
            container.classList.add('loaded');
        };
        
        testImg.onerror = function() {
            // If the OMDb API fails, try the fallback
            if (img.src !== fallbackSrc) {
                img.onerror = null;
                img.src = fallbackSrc;
            }
            container.classList.remove('loading');
            container.classList.add('loaded');
        };
        
        testImg.src = newSrc;
        return;
    }
    
    // If we get here, use the fallback image
    if (img.src !== fallbackSrc) {
        img.onerror = null; // Prevent infinite loop
        img.src = fallbackSrc;
    } else {
        container.classList.remove('loading');
        container.classList.add('loaded');
    }
}

// Call this function when the page loads
initTooltips();

// Initial check in case the page is loaded with a scroll position
window.addEventListener('load', () => {
    checkScrollPosition();
    // Load initial data
    loadTrending();
    loadPopular();
    loadNewReleases();
    
    // Check for search query in URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q');
    if (searchQuery) {
        elements.searchInput.value = searchQuery;
        handleSearch(new Event('submit'));
    }
});
