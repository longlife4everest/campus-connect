import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileOnboardingForm } from '@/components/auth/ProfileOnboardingForm'

export default async function OnboardingProfilePage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Check if user already has a username
    const { data: userData } = await supabase
        .from('users')
        .select('username')
        .eq('id', user.id)
        .single()

    if (userData?.username) {
        redirect('/onboarding/avatar') // Already completed this step
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
            <div className="w-full max-w-md space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Welcome to Campus Connect!
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        Let's set up your profile to start connecting with others.
                    </p>
                </div>

                <ProfileOnboardingForm />
            </div>
        </div>
    )
}
