import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AvatarBuilder } from '@/components/avatar/AvatarBuilder'

export default async function OnboardingAvatarPage() {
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
        redirect('/onboarding/profile') // Needs to complete step 1 first
    }

    // If avatar_config exists, user is fully onboarded
    if (userData?.avatar_config) {
        redirect('/feed')
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
            <div className="w-full max-w-3xl space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Create Your Custom Avatar
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        Build your character from parts.
                    </p>
                </div>

                <AvatarBuilder />
            </div>
        </div>
    )
}
