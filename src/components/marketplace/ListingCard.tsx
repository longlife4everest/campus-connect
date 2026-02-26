'use client'

import { formatDistanceToNow } from 'date-fns'
import { Store, MessageCircle } from 'lucide-react'

export function ListingCard({ listing }: { listing: any }) {
    const handleWhatsAppClick = () => {
        if (!listing.users?.whatsapp_number) return

        // Format number: remove +, spaces, dashes
        const cleanNumber = listing.users.whatsapp_number.replace(/[\+\s\-]/g, '')
        const message = encodeURIComponent(`Hi ${listing.users.nickname}, I'm interested in your listing: ${listing.title} on CampusConnect.`)
        window.open(`https://wa.me/${cleanNumber}?text=${message}`, '_blank')
    }

    return (
        <div className="group bg-white dark:bg-[#09090b] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col h-full hover:shadow-xl dark:hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300">
            {/* Placeholder Image Area */}
            <div className="h-56 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                <Store className="w-16 h-16 text-indigo-200 dark:text-indigo-800/50 transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 px-3 py-1.5 rounded-xl shadow-lg text-sm font-bold text-gray-900 dark:text-white backdrop-blur-md border border-white/20 dark:border-gray-800/50">
                    ${parseFloat(listing.price).toFixed(2)}
                </div>
                <div className="absolute top-4 left-4 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-indigo-500/10">
                    {listing.category}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1 relative bg-white dark:bg-[#09090b]">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {listing.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-6 flex-1 leading-relaxed">
                    {listing.description}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-5 mt-auto">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center text-sm font-bold text-gray-700 dark:text-gray-300">
                            {listing.users?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">{listing.users?.nickname}</span>
                            <span className="text-xs text-gray-400 dark:text-gray-500">{formatDistanceToNow(new Date(listing.created_at))} ago</span>
                        </div>
                    </div>

                    {listing.users?.whatsapp_number ? (
                        <button
                            onClick={handleWhatsAppClick}
                            className="flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
                        >
                            <MessageCircle className="w-4 h-4" />
                            <span>Contact</span>
                        </button>
                    ) : (
                        <button className="flex items-center gap-2 bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300">
                            <span>Chat</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
