import { forwardRef, type ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'glass'
type ButtonSize = 'large' | 'compact' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize
  variant?: ButtonVariant
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'border border-[#c95848] bg-gradient-to-b from-[#b43b2e] to-[#9f2d23] text-[#fffaf4] shadow-[0_12px_28px_rgba(157,47,35,0.22)] hover:-translate-y-0.5 hover:from-[#c24738] hover:to-[#a83328] hover:shadow-[0_16px_34px_rgba(157,47,35,0.28)] active:translate-y-0',
  glass:
    'border border-white/75 bg-white/35 text-[#40332e] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_24px_rgba(109,68,51,0.08)] backdrop-blur-xl hover:bg-white/55',
}

const sizes: Record<ButtonSize, string> = {
  large: 'min-h-[4.25rem] px-7 text-lg sm:min-h-[4.75rem] sm:text-xl',
  compact: 'min-h-11 px-5 text-sm sm:min-h-12 sm:text-base',
  icon: 'size-11',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className = '',
    disabled,
    size = 'large',
    type = 'button',
    variant = 'primary',
    ...props
  },
  ref,
) {
  return (
    <button
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8f281f] disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      ref={ref}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
})

export default Button
