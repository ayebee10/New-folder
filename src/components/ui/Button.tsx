import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default: 'bg-accent-600 text-white hover:bg-accent-700 shadow-lg hover:shadow-xl',
        outline: 'border-2 border-accent-600 text-accent-600 hover:bg-accent-50 hover:shadow-md',
        ghost: 'text-accent-600 hover:bg-accent-50',
        secondary: 'bg-dark-900 text-white hover:bg-dark-800 shadow-lg hover:shadow-xl',
        dark: 'bg-black text-white hover:bg-dark-800',
        glow: 'bg-accent-600 text-white hover:bg-accent-700 shadow-lg hover:shadow-xl glow-effect',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
)

Button.displayName = 'Button'

export { Button, buttonVariants }
