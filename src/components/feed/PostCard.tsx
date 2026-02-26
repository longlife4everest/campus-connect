'use client'

import { formatDistanceToNow } from 'date-fns'
import { MoreHorizontal, MessageSquare, ThumbsUp, Share } from 'lucide-react'

export function PostCard({ post }: { post: any }) {
    return (
        <div className="group bg-white dark:bg-[#09090b] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-5 sm:p-6 hover:shadow-md dark:hover:border-gray-700 transition-all duration-300">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold shadow-sm">
                        {post.users?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <div className="font-semibold text-gray-900 dark:text-white text-base">
                            {post.users?.nickname || post.users?.username}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400 flex items-center gap-1.5 text-sm mt-0.5">
                            <span>@{post.users?.username}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
                            <span>{formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}</span>
                        </div>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-900 dark:hover:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            {/* Content */}
            <div className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap text-[16px] leading-relaxed mb-6 -ml-1">
                {post.content}
            </div>

            {/* Action Bar */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 font-medium text-sm transition-all duration-200">
                    <ThumbsUp className="w-4 h-4" />
                    <span>Like</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 font-medium text-sm transition-all duration-200">
                    <MessageSquare className="w-4 h-4" />
                    <span>Comment</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-500/10 font-medium text-sm transition-all duration-200">
                    <Share className="w-4 h-4" />
                    <span>Share</span>
                </button>
            </div>
        </div>
    )
}
