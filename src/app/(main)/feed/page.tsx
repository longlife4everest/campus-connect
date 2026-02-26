import { createClient } from '@/lib/supabase/server'
import { CreatePost } from '@/components/feed/CreatePost'
import { PostCard } from '@/components/feed/PostCard'
import { rankPosts } from '@/lib/ai/ranking'

export const revalidate = 0 // Disable cache for feed to keep it fresh

export default async function FeedPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Fetch posts with user information
    const { data: posts, error } = await supabase
        .from('posts')
        .select(`
      *,
      users:user_id (
        username,
        nickname
      )
    `)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching posts:', error)
    }

    // AI Feed Ranking Logic
    let displayPosts = posts || []

    if (user && displayPosts.length > 0) {
        // 1. Fetch user's active preferences (e.g. posts they liked)
        const { data: interactions } = await supabase
            .from('user_interactions')
            .select('content_id')
            .eq('user_id', user.id)
            .eq('content_type', 'post')
            .eq('interaction_type', 'like')

        // 2. Build a "profile document" from keywords of those liked posts
        if (interactions && interactions.length > 0) {
            const likedPostIds = interactions.map(i => i.content_id)
            const { data: likedPosts } = await supabase
                .from('posts')
                .select('content')
                .in('id', likedPostIds)

            const userPreferenceProfile = likedPosts?.map(p => p.content).join(' ') || ''

            // 3. Rank posts based on TF-IDF + Cosine Similarity matching their literal preferences
            // Note: for new users (Cold Start), userPreferenceProfile is empty and it will fallback to chronological
            displayPosts = rankPosts(userPreferenceProfile, displayPosts)
        }
    }

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <CreatePost />

            <div className="space-y-4">
                {posts?.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}

                {!posts?.length && (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                        No posts yet. Be the first to start the conversation!
                    </div>
                )}
            </div>
        </div>
    )
}
