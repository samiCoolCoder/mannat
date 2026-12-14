import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import Lightbox from '../components/Lightbox'
import CtaBand from '../components/sections/CtaBand'
import { galleryCategories, galleryImages } from '../data/site'

export default function Gallery() {
  usePageMeta(
    'Gallery — Mannat Insulation Engineering',
    'Project photographs of industrial insulation work — pipework, vessels, ducting and cold insulation on site.',
  )

  const [category, setCategory] = useState<string>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (category === 'All' ? galleryImages : galleryImages.filter((img) => img.category === category)),
    [category],
  )

  return (
    <>
      <PageHeader
        eyebrow="Project Gallery"
        crumb="Gallery"
        image="/images/proj_x156_1.jpg"
        title="Insulation in the field."
        intro="Photographs from Mannat Insulation Engineering project sites — stainless-clad pipework, insulated vessels, ducting and cold insulation systems."
      />

      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          {/* Filters */}
          <div className="mb-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-white/10 pb-6">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  category === cat ? 'text-orange' : 'text-metal hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filtered.map((img, i) => (
              <motion.button
                key={`${category}-${img.src}`}
                type="button"
                onClick={() => setLightboxIndex(i)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className="group relative mb-4 block w-full overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center border border-white/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Plus className="h-5 w-5" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange">{img.category}</span>
                  <p className="mt-1 text-sm text-white">{img.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      <CtaBand />
    </>
  )
}
