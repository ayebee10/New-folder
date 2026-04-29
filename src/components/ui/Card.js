import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { cn } from '@/utils/cn';
const Card = React.forwardRef(({ className, variant = 'default', ...props }, ref) => (_jsx("div", { ref: ref, className: cn('rounded-xl border border-dark-200 transition-smooth', {
        'default': 'bg-white shadow-md hover:shadow-lg',
        'gradient': 'bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200',
        'glass': 'glassmorphism',
        'dark': 'bg-dark-900 border-dark-700 text-white',
    }[variant], className), ...props })));
Card.displayName = 'Card';
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { ref: ref, className: cn('flex flex-col space-y-1.5 p-6', className), ...props })));
CardHeader.displayName = 'CardHeader';
const CardTitle = React.forwardRef(({ className, ...props }, ref) => (_jsx("h2", { ref: ref, className: cn('text-2xl font-bold leading-none tracking-tight', className), ...props })));
CardTitle.displayName = 'CardTitle';
const CardDescription = React.forwardRef(({ className, ...props }, ref) => (_jsx("p", { ref: ref, className: cn('text-sm text-dark-500', className), ...props })));
CardDescription.displayName = 'CardDescription';
const CardContent = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { ref: ref, className: cn('p-6 pt-0', className), ...props })));
CardContent.displayName = 'CardContent';
const CardFooter = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { ref: ref, className: cn('flex items-center p-6 pt-0', className), ...props })));
CardFooter.displayName = 'CardFooter';
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
