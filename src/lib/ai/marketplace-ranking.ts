// Similarity scoring logic for marketplace
// Prioritizes similar categories and matching price ranges

export function recommendListings(
    userViewedCategories: string[],
    userPriceRange: { min: number, max: number } | null,
    listings: any[]
) {
    if (!listings || listings.length === 0) return []

    // If user hasn't viewed anything, just return as-is (chronological default)
    if (!userViewedCategories || userViewedCategories.length === 0) {
        return listings
    }

    // Calculate scores
    const scoredListings = listings.map(listing => {
        let score = 0

        // 1. Category Similarity (High weight)
        if (userViewedCategories.includes(listing.category)) {
            score += 50
        }

        // 2. Price Range Similarity (Medium weight)
        if (userPriceRange) {
            const price = parseFloat(listing.price)
            // If price is within a 20% margin of their typical viewed range, give points
            const margin = (userPriceRange.max - userPriceRange.min) * 0.2
            if (price >= (userPriceRange.min - margin) && price <= (userPriceRange.max + margin)) {
                score += 30
            } else if (price < userPriceRange.min) {
                // Cheaper is usually still okay, but less tailored
                score += 15
            }
        }

        // 3. Recency (Low weight to break ties and keep things fresh)
        const ageHrs = (Date.now() - new Date(listing.created_at).getTime()) / (1000 * 60 * 60)
        const recencyScore = Math.max(0, 20 * (1 - (ageHrs / 168))) // drops to 0 after 1 week (168h)

        score += recencyScore

        return { ...listing, _score: score }
    })

    // Sort by score descending
    return scoredListings.sort((a, b) => b._score - a._score)
}
