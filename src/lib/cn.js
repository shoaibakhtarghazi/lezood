// Join class names, skipping anything falsy: cn('btn', isBig && 'btn--lg', className)
export const cn = (...parts) => parts.filter(Boolean).join(' ');