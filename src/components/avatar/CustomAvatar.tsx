import React from 'react';

export type AvatarConfig = {
    skinColor: string;
    hairStyle: string;
    hairColor: string;
    eyeStyle: string;
    mouthStyle: string;
    accessory: string;
};

export const defaultAvatarConfig: AvatarConfig = {
    skinColor: '#FFC8A2',
    hairStyle: 'short',
    hairColor: '#4A4A4A',
    eyeStyle: 'normal',
    mouthStyle: 'smile',
    accessory: 'none',
};

export function CustomAvatar({ config = defaultAvatarConfig, size = 100 }: { config?: AvatarConfig, size?: number }) {
    // A simplified SVG representation to build a character from parts

    return (
        <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            {/* Background/Base */}
            <circle cx="50" cy="50" r="48" fill="#F3F4F6" />

            {/* Face/Head */}
            <circle cx="50" cy="55" r="30" fill={config.skinColor} />

            {/* Hair Styles */}
            {config.hairStyle === 'short' && (
                <path d="M 20 50 C 20 20, 80 20, 80 50 C 80 30, 20 30, 20 50 Z" fill={config.hairColor} />
            )}
            {config.hairStyle === 'long' && (
                <path d="M 20 50 C 20 20, 80 20, 80 50 L 80 80 C 60 70, 40 70, 20 80 Z" fill={config.hairColor} />
            )}
            {config.hairStyle === 'curly' && (
                <path d="M 15 45 Q 25 15 50 20 Q 75 15 85 45 Q 90 60 80 70 Q 70 60 75 45 Q 65 25 50 30 Q 35 25 25 45 Q 30 60 20 70 Q 10 60 15 45 Z" fill={config.hairColor} />
            )}

            {/* Eyes */}
            {config.eyeStyle === 'normal' && (
                <g>
                    <circle cx="38" cy="48" r="4" fill="#1F2937" />
                    <circle cx="62" cy="48" r="4" fill="#1F2937" />
                </g>
            )}
            {config.eyeStyle === 'happy' && (
                <g fill="none" stroke="#1F2937" strokeWidth="2" strokeLinecap="round">
                    <path d="M 34 48 Q 38 44 42 48" />
                    <path d="M 58 48 Q 62 44 66 48" />
                </g>
            )}
            {config.eyeStyle === 'cool' && (
                <g>
                    {/* Sunglasses */}
                    <path d="M 30 46 L 70 46 L 68 52 L 52 52 L 48 52 L 32 52 Z" fill="#1F2937" />
                    <path d="M 28 46 Q 50 40 72 46" fill="none" stroke="#1F2937" strokeWidth="2" />
                </g>
            )}

            {/* Mouth */}
            {config.mouthStyle === 'smile' && (
                <path d="M 40 65 Q 50 72 60 65" fill="none" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            )}
            {config.mouthStyle === 'neutral' && (
                <line x1="42" y1="68" x2="58" y2="68" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            )}
            {config.mouthStyle === 'surprised' && (
                <circle cx="50" cy="68" r="5" fill="#1F2937" />
            )}

            {/* Accessories */}
            {config.accessory === 'glasses' && (
                <g fill="none" stroke="#4F46E5" strokeWidth="2">
                    <circle cx="38" cy="48" r="8" />
                    <circle cx="62" cy="48" r="8" />
                    <line x1="46" y1="48" x2="54" y2="48" />
                    <line x1="30" y1="48" x2="20" y2="45" />
                    <line x1="70" y1="48" x2="80" y2="45" />
                </g>
            )}
            {config.accessory === 'earring' && (
                <circle cx="23" cy="60" r="3" fill="#FCD34D" />
            )}
        </svg>
    );
}
