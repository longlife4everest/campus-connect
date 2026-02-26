import { SignUpForm } from '@/components/auth/SignUpForm'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function SignUpPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
        redirect('/feed')
    }

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-[#030712] selection:bg-indigo-500/30">
            {/* Left Panel - Brand/Minimalist Design */}
            <div className="hidden lg:flex w-1/2 relative bg-gray-900 flex-col justify-between p-12 overflow-hidden items-start">
                <div className="absolute inset-0 z-0 opacity-30">
                    <div className="absolute top-1/4 -right-1/4 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-500/40 via-blue-500/10 to-transparent blur-3xl mix-blend-screen" />
                    <div className="absolute -top-1/4 left-0 w-[100%] h-[100%] bg-gradient-to-br from-indigo-500/40 to-transparent blur-3xl mix-blend-screen" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
                            <div className="w-5 h-5 bg-gray-900 rounded-sm transform rotate-45" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">Campus Connect</span>
                    </div>
                </div>

                <div className="relative z-10 max-w-lg">
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                        Start your <br className="hidden lg:block" />campus journey.
                    </h1>
                    <p className="text-lg text-gray-400">
                        Create an account to discover events, buy and sell textbooks, and connect with your classmates in a dedicated, secure environment.
                    </p>
                </div>

                <div className="relative z-10 text-sm py-4 text-gray-500">
                    © {new Date().getFullYear()} Campus Connect. All rights reserved.
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12 lg:px-12 xl:px-24">
                <div className="w-full max-w-sm lg:hidden mb-12 flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg">
                        <div className="w-5 h-5 bg-white dark:bg-gray-900 rounded-sm transform rotate-45" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Campus Connect</span>
                </div>

                <div className="w-full max-w-sm flex flex-col">
                    <div className="mb-10 lg:text-left text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
                            Create an account
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Enter your details to get started.
                        </p>
                    </div>

                    <SignUpForm />
                </div>
            </div>
        </div>
    )
}
