import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Store } from 'lucide-react'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { recommendListings } from '@/lib/ai/marketplace-ranking'

export const revalidate = 0 // Disable cache for marketplace to keep it fresh

export default async function MarketplacePage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Fetch listings with user information
    const { data: listings, error } = await supabase
        .from('listings')
        .select(`
      *,
      users:user_id (
        username,
        nickname,
        whatsapp_number
      )
    `)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching listings:', error)
    }

    // AI Recommendation Logic
    let displayListings = listings || []

    if (user && displayListings.length > 0) {
        // 1. Fetch user's active marketplace preferences
        const { data: interactions } = await supabase
            .from('user_interactions')
            .select('content_id')
            .eq('user_id', user.id)
            .eq('content_type', 'listing')
            .eq('interaction_type', 'view')

        if (interactions && interactions.length > 0) {
            const viewedIds = interactions.map(i => i.content_id)
            const { data: viewedListings } = await supabase
                .from('listings')
                .select('category, price')
                .in('id', viewedIds)

            if (viewedListings) {
                const categories = Array.from(new Set(viewedListings.map(l => l.category)))
                const prices = viewedListings.map(l => parseFloat(l.price))
                const priceRange = prices.length > 0 ? {
                    min: Math.min(...prices),
                    max: Math.max(...prices)
                } : null

                displayListings = recommendListings(categories, priceRange, displayListings)
            }
        }
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Marketplace</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Discover items from your campus</p>
                </div>
                <Link
                    href="/marketplace/create"
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                >
                    <Plus className="w-4 h-4" />
                    Sell Item
                </Link>
            </div>

            {listings?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((listing) => (
                        <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-[#09090b] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
                    <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                        <Store className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No items listed yet</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm">Be the first to sell textbooks, electronics, or dorm essentials to your campus.</p>
                    <Link
                        href="/marketplace/create"
                        className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full font-semibold text-sm shadow-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all"
                    >
                        Create Your First Listing
                    </Link>
                </div>
            )}
        </div>
    )
}
