'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { ImagePlus, Send, Loader2 } from 'lucide-react'

export function CreatePost() {
    const [content, setContent] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const supabase = createClient()
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!content.trim()) return

        setIsLoading(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const { error } = await supabase
                .from('posts')
                .insert({
                    user_id: user.id,
                    content: content.trim(),
                })

            if (error) throw error

            setContent('')
            router.refresh()
        } catch (error) {
            console.error('Error creating post:', error)
            alert('Failed to create post')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className={`transition-all duration-300 bg-white dark:bg-[#09090b] rounded-3xl shadow-sm border ${isFocused ? 'border-indigo-500 shadow-indigo-500/10' : 'border-gray-100 dark:border-gray-800'} p-5`}>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="What's happening on campus?"
                    className="w-full bg-transparent border-none resize-none outline-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 text-lg sm:text-lg sm:leading-7 px-2"
                    rows={content.length > 50 || isFocused ? 4 : 2}
                    maxLength={500}
                />

                <div className={`mt-4 flex items-center justify-between transition-all duration-300 ${isFocused || content.length > 0 ? 'border-t border-gray-100 dark:border-gray-800 pt-4' : 'pt-0 h-0 overflow-hidden'}`}>
                    <div className="flex gap-2">
                        <button type="button" className="p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-gray-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-500/10 rounded-xl transition-all" title="Image upload coming soon">
                            <ImagePlus className="w-5 h-5" />
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={!content.trim() || isLoading}
                        className="group relative flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-2.5 rounded-full font-semibold text-sm disabled:opacity-50 hover:bg-gray-800 dark:hover:bg-gray-100 transition-all overflow-hidden"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Posting</span>
                            </>
                        ) : (
                            <>
                                <span>Post</span>
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}
