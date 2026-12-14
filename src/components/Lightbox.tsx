import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryImage } from '../data/site'

type Props = {
  images: GalleryImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (i: number) => void
}

export default function Lightbox({ images, index, onClose, onIndexChange }: Props) {
  const isOpen = index !== null

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndexChange(((index as number) + 1) % images.length)
      if (e.key === 'ArrowLeft')
        onIndexChange(((index as number) - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, index, images.length, onClose, onIndexChange])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/95 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-orange hover:text-orange"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev */}
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              onIndexChange(((index as number) - 1 + images.length) % images.length)
            }}
            className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors hover:border-orange hover:text-orange sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Next */}
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              onIndexChange(((index as number) + 1) % images.length)
            }}
            className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors hover:border-orange hover:text-orange sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Image */}
          {isOpen && (
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mx-14 max-h-[85vh] max-w-5xl sm:mx-20"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[index as number].src}
                alt={images[index as number].caption}
                className="max-h-[78vh] w-auto border border-white/10 object-contain"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-4">
                <span className="text-sm text-white">{images[index as number].caption}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-orange">
                  {images[index as number].category}
                </span>
              </figcaption>
            </motion.figure>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
