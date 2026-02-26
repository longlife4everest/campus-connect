'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function ProfileOnboardingForm() {
    const [username, setUsername] = useState('')
    const [nickname, setNickname] = useState('')
    const [bio, setBio] = useState('')
    const [whatsapp, setWhatsapp] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                throw new Error('No user found')
            }

            // Check if username is taken
            const { data: existingUser } = await supabase
                .from('users')
                .select('id')
                .eq('username', username)
                .single()

            if (existingUser && existingUser.id !== user.id) {
                throw new Error('Username is already taken')
            }

            const { error: updateError } = await supabase
                .from('users')
                .update({
                    username,
                    nickname,
                    bio,
                    whatsapp_number: whatsapp,
                })
                .eq('id', user.id)

            if (updateError) throw updateError

            router.push('/onboarding/avatar')
        } catch (err: any) {
            setError(err.message || 'An error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/50">
                    <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
                </div>
            )}

            <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                    Username
                </label>
                <div className="mt-2">
                    <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        pattern="[a-zA-Z0-9_]+"
                        title="Only letters, numbers, and underscores allowed"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toLowerCase())}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500 px-3"
                        placeholder="johndoe"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="nickname" className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                    Nickname (Display Name)
                </label>
                <div className="mt-2">
                    <input
                        id="nickname"
                        name="nickname"
                        type="text"
                        required
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500 px-3"
                        placeholder="John D."
                    />
                </div>
            </div>

            <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                    Bio <span className="text-gray-400">(Optional)</span>
                </label>
                <div className="mt-2">
                    <textarea
                        id="bio"
                        name="bio"
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500 px-3"
                        placeholder="Tell us about yourself..."
                    />
                </div>
            </div>

            <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                    WhatsApp Number for Marketplace <span className="text-gray-400">(Optional)</span>
                </label>
                <div className="mt-2">
                    <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500 px-3"
                        placeholder="+1234567890"
                    />
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Include country code. This will only be shown to buyers in the marketplace.</p>
            </div>

            <div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Continue to Avatar Customization'}
                </button>
            </div>
        </form>
    )
}
