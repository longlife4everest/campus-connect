// Basic TF-IDF and Cosine Similarity implementation for algorithmic feed ranking
// This avoids heavy ML models and keeps it explainable.

type Document = {
    id: string;
    text: string;
}

// 1. Tokenize and clean text
function tokenize(text: string): string[] {
    return text.toLowerCase()
        .replace(/[^\w\s]/g, '') // remove punctuation
        .split(/\s+/)
        .filter(word => word.length > 2) // avoid stop-words loosely
}

// 2. Count Term Frequency (TF)
function calculateTF(tokens: string[]): Record<string, number> {
    const tf: Record<string, number> = {}
    if (tokens.length === 0) return tf

    tokens.forEach(token => {
        tf[token] = (tf[token] || 0) + 1
    })

    // Normalize
    for (const token in tf) {
        tf[token] = tf[token] / tokens.length
    }
    return tf
}

// 3. Calculate Inverse Document Frequency (IDF)
function calculateIDF(documents: Document[]): Record<string, number> {
    const idf: Record<string, number> = {}
    const N = documents.length

    if (N === 0) return idf

    const df: Record<string, number> = {} // Document Frequency

    documents.forEach(doc => {
        const uniqueTokens = Array.from(new Set(tokenize(doc.text)))
        uniqueTokens.forEach(token => {
            df[token] = (df[token] || 0) + 1
        })
    })

    for (const token in df) {
        idf[token] = Math.log10(N / df[token])
    }

    return idf
}

// 4. Calculate Vector for a document given global IDF
function calculateVector(text: string, idf: Record<string, number>, vocabulary: string[]): number[] {
    const tokens = tokenize(text)
    const tf = calculateTF(tokens)

    return vocabulary.map(term => (tf[term] || 0) * (idf[term] || 0))
}

// 5. Cosine Similarity between two vectors
function cosineSimilarity(vecA: number[], vecB: number[]): number {
    let dotProduct = 0
    let normA = 0
    let normB = 0

    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i]
        normA += vecA[i] * vecA[i]
        normB += vecB[i] * vecB[i]
    }

    if (normA === 0 || normB === 0) return 0
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
}

export function rankPosts(
    userProfileText: string, // User bio + past liked posts aggregated
    posts: any[]
) {
    if (!userProfileText || posts.length === 0) return posts

    // Create document corpus from all posts
    const documents: Document[] = posts.map(p => ({
        id: p.id,
        text: p.content
    }))

    const idf = calculateIDF(documents)
    const vocabulary = Object.keys(idf)

    // Build User Preference Vector
    const userVector = calculateVector(userProfileText, idf, vocabulary)

    // Calculate similarity for each post
    const scoredPosts = posts.map(post => {
        const postVector = calculateVector(post.content, idf, vocabulary)
        const similarity = cosineSimilarity(userVector, postVector)

        // Combined score: Relevance (similarity) + Recency (decay)
        // For educational demo, we'll weigh them 70/30
        const ageHrs = (Date.now() - new Date(post.created_at).getTime()) / (1000 * 60 * 60)
        const recencyScore = Math.max(0, 1 - (ageHrs / 48)) // drops to 0 after 48h

        const finalScore = (similarity * 0.7) + (recencyScore * 0.3)

        return { ...post, _score: finalScore }
    })

    // Rank by score descending
    return scoredPosts.sort((a, b) => b._score - a._score)
}
