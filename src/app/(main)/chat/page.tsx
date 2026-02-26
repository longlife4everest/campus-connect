import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export const revalidate = 0

export default async function ChatListPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    // Fetch all conversations where current user is user1 or user2
    const { data: conversations, error } = await supabase
        .from('conversations')
        .select(`
      id,
      user1:user1_id (id, username, nickname),
      user2:user2_id (id, username, nickname)
    `)
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching conversations:', error)
    }

    // Also get list of all users to start new chats
    const { data: users } = await supabase
        .from('users')
        .select('id, username, nickname')
        .neq('id', user.id)
        .limit(20)

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Messages</h1>
                    <p className="mt-1 text-gray-500 dark:text-gray-400">
                        Connect with your campus network
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Conversation List */}
                <div className="md:col-span-2 flex flex-col gap-4">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        Recent Chats
                        {conversations?.length ? <span className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 py-0.5 px-2.5 rounded-full text-xs">{conversations.length}</span> : null}
                    </h2>

                    <div className="flex flex-col gap-3">
                        {conversations?.length ? (
                            conversations.map((conv: any) => {
                                // Determine who the *other* user is
                                const isUser1 = conv.user1.id === user.id
                                const otherUser = isUser1 ? conv.user2 : conv.user1

                                return (
                                    <Link
                                        key={conv.id}
                                        href={`/chat/${conv.id}`}
                                        className="group flex items-center gap-4 p-4 lg:p-5 bg-white dark:bg-[#09090b] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md dark:hover:border-gray-700 transition-all duration-300"
                                    >
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/40 dark:to-purple-900/40 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-300 text-xl shadow-inner group-hover:scale-105 transition-transform duration-300">
                                            {otherUser.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{otherUser.nickname}</h3>
                                            <p className="text-sm text-gray-500 truncate mt-0.5">@{otherUser.username}</p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800/50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:group-hover:bg-indigo-500/10 dark:group-hover:text-indigo-400 transition-colors">
                                            <MessageCircle className="w-5 h-5" />
                                        </div>
                                    </Link>
                                )
                            })
                        ) : (
                            <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-[#09090b] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center h-full">
                                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                                    <MessageCircle className="w-8 h-8" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No active conversations</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">Start a chat with a campus member from the sidebar to connect.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Start New Chat Sidebar */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Campus Members</h2>
                    <div className="bg-white dark:bg-[#09090b] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <div className="divide-y divide-gray-50 dark:divide-gray-800/50">
                            {users?.map(u => (
                                <form key={u.id} action={async () => {
                                    'use server'
                                    const supabase = await createClient()
                                    const { data: { user: currentUser } } = await supabase.auth.getUser()
                                    if (!currentUser) return

                                    // Check if conversation exists (order doesn't matter)
                                    const { data: existing } = await supabase
                                        .from('conversations')
                                        .select('id')
                                        .or(`and(user1_id.eq.${currentUser.id},user2_id.eq.${u.id}),and(user1_id.eq.${u.id},user2_id.eq.${currentUser.id})`)
                                        .single()

                                    if (existing) {
                                        return // Redirect to existing chat, handled on client normally but for this simple version we skip
                                    }

                                    // Create new conversation
                                    const { data: newConv } = await supabase
                                        .from('conversations')
                                        .insert({ user1_id: currentUser.id, user2_id: u.id })
                                        .select()
                                        .single()

                                }} className="group p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors flex items-center justify-between cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 text-sm group-hover:bg-white dark:group-hover:bg-gray-700 shadow-sm transition-colors">
                                            {u.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{u.nickname}</span>
                                            <span className="text-[10px] text-gray-500">@{u.username}</span>
                                        </div>
                                    </div>
                                    <button type="submit" className="text-gray-400 hover:text-indigo-600 bg-white dark:bg-gray-900 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-400 p-2 rounded-full shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-200">
                                        <MessageCircle className="w-4 h-4" />
                                    </button>
                                </form>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
