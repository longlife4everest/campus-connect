import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { signOut } from '@/app/actions'
import { Home, Store, MessageCircle, User, LogOut } from 'lucide-react'

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: userData } = await supabase
        .from('users')
        .select('username, avatar_config')
        .eq('id', user.id)
        .single()

    if (!userData?.username) {
        redirect('/onboarding/profile')
    }

    if (!userData?.avatar_config) {
        redirect('/onboarding/avatar')
    }

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#030712] flex flex-col selection:bg-indigo-500/30">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 dark:border-gray-800/50 bg-white/70 dark:bg-[#09090b]/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link href="/feed" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
                                <div className="w-3.5 h-3.5 bg-white rounded-sm transform rotate-45" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                CampusConnect
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            <Link href="/feed" className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50 transition-colors">
                                <Home className="w-4 h-4" /> Feed
                            </Link>
                            <Link href="/marketplace" className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50 transition-colors">
                                <Store className="w-4 h-4" /> Market
                            </Link>
                            <Link href="/chat" className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50 transition-colors">
                                <MessageCircle className="w-4 h-4" /> Chat
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href={`/profile/${user.id}`} className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 hover:ring-2 hover:ring-indigo-500 transition-all">
                            <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
                                {userData.username.charAt(0).toUpperCase()}
                            </span>
                        </Link>
                        <form action={signOut}>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-gray-600 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-950/30 transition-colors">
                                <LogOut className="w-4 h-4" />
                                <span className="hidden md:inline">Sign out</span>
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
                {children}
            </main>

            {/* Bottom Navigation for Mobile */}
            <nav className="fixed bottom-6 left-4 right-4 z-50 rounded-2xl border border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-[#09090b]/80 backdrop-blur-xl shadow-2xl md:hidden supports-[backdrop-filter]:bg-white/60">
                <div className="flex h-16 items-center justify-around px-2">
                    <Link href="/feed" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                        <Home className="h-5 w-5" />
                        <span className="text-[10px] font-medium">Feed</span>
                    </Link>
                    <Link href="/marketplace" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                        <Store className="h-5 w-5" />
                        <span className="text-[10px] font-medium">Market</span>
                    </Link>
                    <Link href="/chat" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                        <MessageCircle className="h-5 w-5" />
                        <span className="text-[10px] font-medium">Chat</span>
                    </Link>
                    <Link href={`/profile/${user.id}`} className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                        <User className="h-5 w-5" />
                        <span className="text-[10px] font-medium">Profile</span>
                    </Link>
                </div>
            </nav>
        </div>
    )
}
