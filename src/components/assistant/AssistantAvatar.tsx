import type { AssistantMood } from '../../data/assistantMessages'

interface AssistantAvatarProps {
  mood: AssistantMood
  size?: 'sm' | 'md'
}

export function AssistantAvatar({ mood, size = 'md' }: AssistantAvatarProps) {
  const dim = size === 'sm' ? 40 : 52
  const earColor = mood === 'alert' ? '#e8b84a' : '#c4a882'
  const bodyColor = mood === 'alert' ? '#fef3c7' : '#f5ebe0'
  const cheekColor = mood === 'congrats' ? '#fca5a5' : 'transparent'

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Ears */}
      <ellipse cx="12" cy="18" rx="9" ry="12" fill={earColor} />
      <ellipse cx="40" cy="18" rx="9" ry="12" fill={earColor} />
      <ellipse cx="12" cy="18" rx="5" ry="7" fill="#fde68a" opacity="0.5" />
      <ellipse cx="40" cy="18" rx="5" ry="7" fill="#fde68a" opacity="0.5" />
      {/* Body */}
      <circle cx="26" cy="30" r="18" fill={bodyColor} stroke="#d6c4a8" strokeWidth="1.5" />
      {/* Cheeks */}
      <circle cx="16" cy="32" r="4" fill={cheekColor} opacity="0.6" />
      <circle cx="36" cy="32" r="4" fill={cheekColor} opacity="0.6" />
      {/* Eyes */}
      <circle cx="19" cy="28" r="2.5" fill="#44403c" />
      <circle cx="33" cy="28" r="2.5" fill="#44403c" />
      {mood === 'greeting' && (
        <>
          <path d="M17 26 Q19 24 21 26" stroke="#44403c" strokeWidth="1" fill="none" />
          <path d="M31 26 Q33 24 35 26" stroke="#44403c" strokeWidth="1" fill="none" />
        </>
      )}
      {/* Nose */}
      <ellipse cx="26" cy="33" rx="3" ry="2" fill="#d6c4a8" />
      {/* Mouth */}
      {mood === 'alert' ? (
        <ellipse cx="26" cy="38" rx="3" ry="2" fill="none" stroke="#78716c" strokeWidth="1" />
      ) : mood === 'congrats' ? (
        <path d="M21 37 Q26 42 31 37" stroke="#78716c" strokeWidth="1.5" fill="none" />
      ) : (
        <path d="M22 38 Q26 40 30 38" stroke="#78716c" strokeWidth="1" fill="none" />
      )}
      {/* Wave hand for greeting */}
      {mood === 'greeting' && (
        <circle cx="44" cy="36" r="5" fill={bodyColor} stroke="#d6c4a8" strokeWidth="1" />
      )}
    </svg>
  )
}
