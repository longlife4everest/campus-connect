'use client'

import { format } from 'date-fns'

export function ChatMessage({ message, isOwn }: { message: any, isOwn: boolean }) {
    return (
        <div className={`flex w-full ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`flex flex-col max-w-[75%] ${isOwn ? 'items-end' : 'items-start'}`}>
                <div
                    className={`px-4 py-2 rounded-2xl ${isOwn
                            ? 'bg-indigo-600 text-white rounded-tr-sm'
                            : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-tl-sm'
                        }`}
                >
                    <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                <span className="text-[10px] text-gray-500 mt-1 px-1">
                    {format(new Date(message.created_at), 'h:mm a')}
                </span>
            </div>
        </div>
    )
}
