/**
 * SearchEngine utility for filtering songs based on text input and categories.
 */
const SearchEngine = {
  /**
   * Search songs by term.
   * @param {string} query - The search query
   * @param {Array} songList - The database of songs to search from
   * @returns {Array} List of matching song objects
   */
  search(query, songList) {
    if (!query || typeof query !== "string") {
      return songList;
    }
    const cleanQuery = query.trim().toLowerCase();
    if (cleanQuery === "") {
      return songList;
    }

    return songList.filter(song => {
      const titleMatch = song.title.toLowerCase().includes(cleanQuery);
      const artistMatch = song.artist.toLowerCase().includes(cleanQuery);
      const descriptionMatch = song.description ? song.description.toLowerCase().includes(cleanQuery) : false;
      
      // Also match individual categories
      const categoryMatch = song.category.some(cat => cat.toLowerCase() === cleanQuery);

      return titleMatch || artistMatch || descriptionMatch || categoryMatch;
    });
  },

  /**
   * Filter songs by category.
   * @param {string} category - The category to filter by (e.g. "Lo-Fi", "Trending", "All")
   * @param {Array} songList - The database of songs
   * @returns {Array} List of song objects matching the category
   */
  filterByCategory(category, songList) {
    if (!category || category.toLowerCase() === "all") {
      return songList;
    }
    const cleanCategory = category.toLowerCase();
    return songList.filter(song => 
      song.category.some(cat => cat.toLowerCase() === cleanCategory)
    );
  }
};

// Export SearchEngine globally
window.SearchEngine = SearchEngine;
