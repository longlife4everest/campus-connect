'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CustomAvatar, AvatarConfig, defaultAvatarConfig } from '@/components/avatar/CustomAvatar'

const OPTIONS = {
    skinColor: [
        { label: 'Light', value: '#FFC8A2' },
        { label: 'Medium', value: '#E0AC69' },
        { label: 'Tan', value: '#C68642' },
        { label: 'Dark', value: '#8D5524' },
    ],
    hairStyle: [
        { label: 'Short', value: 'short' },
        { label: 'Long', value: 'long' },
        { label: 'Curly', value: 'curly' },
    ],
    hairColor: [
        { label: 'Black', value: '#1A1A1A' },
        { label: 'Brown', value: '#4A3018' },
        { label: 'Blonde', value: '#E6C57A' },
        { label: 'Red', value: '#A52A2A' },
    ],
    eyeStyle: [
        { label: 'Normal', value: 'normal' },
        { label: 'Happy', value: 'happy' },
        { label: 'Cool', value: 'cool' },
    ],
    mouthStyle: [
        { label: 'Smile', value: 'smile' },
        { label: 'Neutral', value: 'neutral' },
        { label: 'Surprised', value: 'surprised' },
    ],
    accessory: [
        { label: 'None', value: 'none' },
        { label: 'Glasses', value: 'glasses' },
        { label: 'Earring', value: 'earring' },
    ]
}

export function AvatarBuilder() {
    const [config, setConfig] = useState<AvatarConfig>(defaultAvatarConfig)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    async function handleSave() {
        setIsLoading(true)
        setError(null)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const { error: updateError } = await supabase
                .from('users')
                .update({
                    avatar_config: config,
                })
                .eq('id', user.id)

            if (updateError) throw updateError

            router.push('/feed')
        } catch (err: any) {
            setError(err.message || 'An error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-8">
            {/* Preview Area */}
            <div className="flex justify-center p-8 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                <CustomAvatar config={config} size={200} />
            </div>

            {error && (
                <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/50">
                    <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
                </div>
            )}

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(OPTIONS).map(([key, options]) => (
                    <div key={key}>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {options.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => setConfig({ ...config, [key]: opt.value })}
                                    className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${config[key as keyof AvatarConfig] === opt.value
                                            ? 'bg-indigo-600 border-indigo-600 text-white'
                                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-indigo-500'
                                        }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="w-full flex justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Save & Continue to App'}
                </button>
            </div>
        </div>
    )
}
