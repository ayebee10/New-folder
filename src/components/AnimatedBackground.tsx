import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

type AnimatedBackgroundProps = {
  className?: string
  imageSrc?: string
  imagePosition?: string
  intensity?: 'soft' | 'medium'
}

export default function AnimatedBackground({
  className,
  imageSrc,
  imagePosition = 'center',
  intensity = 'soft',
}: AnimatedBackgroundProps) {
  const opacity = intensity === 'medium' ? 'opacity-100' : 'opacity-75'

  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {imageSrc && (
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-[0.14] saturate-[0.82]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(5,11,8,0.68), rgba(5,11,8,0.92)), url(${imageSrc})`,
            backgroundPosition: imagePosition,
          }}
          animate={{ scale: [1, 1.035, 1], x: ['0%', '-1.5%', '0%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <motion.div
        className={cn(
          'absolute inset-0',
          'bg-[linear-gradient(115deg,transparent_0%,rgba(14,165,233,0.08)_30%,transparent_58%),linear-gradient(180deg,rgba(5,11,8,0)_0%,rgba(5,11,8,1)_100%)]',
          opacity
        )}
        animate={{ backgroundPosition: ['0% 0%', '120% 0%', '0% 0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(125,211,252,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.14)_1px,transparent_1px)] [background-size:72px_72px]"
        animate={{ backgroundPosition: ['0px 0px', '72px 36px', '0px 0px'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,8,0.78)_0%,rgba(5,11,8,0.9)_42%,rgba(5,11,8,1)_100%)]" />
    </div>
  )
}
