import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { cn } from '@/utils/cn';
const Badge = React.forwardRef(({ className, variant = 'default', ...props }, ref) => (_jsx("div", { ref: ref, className: cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-smooth', {
        'default': 'bg-accent-100 text-accent-800',
        'secondary': 'bg-dark-200 text-dark-800',
        'accent': 'bg-accent-600 text-white',
        'outline': 'border border-accent-300 text-accent-700 bg-transparent',
    }[variant], className), ...props })));
Badge.displayName = 'Badge';
export { Badge };
