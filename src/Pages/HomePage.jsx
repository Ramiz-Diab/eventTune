import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/Context'
import LoginModal from '../Forms/LoginModal'
import UserNavProfile from '../Components/Header/UserNavProfile'
import FadingVideo from '../components/shared/FadingVideo'
import BlurText from '../components/shared/BlurText'
import AnimatedSection from '../components/shared/AnimatedSection'

const fadeUp = (delay = 0) => ({
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay } },
})

export default function HomePage() {
  const navigate = useNavigate()
  const { logout, login, AuthUser } = useContext(AuthContext)
  const role = String(AuthUser?.role || '').toLowerCase()
  const isRegular = role === 'regular' || role === 'user'

  const stats = [
    { icon: 'M12 1C8.14 1 5 4.14 5 8c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-3.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z', value: '34.5 Min', label: 'Average Watch Time' },
    { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z', value: '2.8B+', label: 'Users Connected' },
  ]

  return (
    <div className="relative">
      {/* ───── HERO ───── */}
      <section className="relative h-screen w-full overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: '120%', height: '120%' }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex-1 flex flex-col items-center justify-center px-4 pt-24">
            <motion.div {...fadeUp(0.4)} className="liquid-glass rounded-full px-3 py-1.5 flex items-center gap-2 mb-8">
              <span className="bg-white text-black px-3 py-1 rounded-full text-xs font-semibold">New</span>
              <span className="text-sm text-white/90 pr-3 font-body font-light">Maiden Crewed Voyage to Mars Arrives 2026</span>
            </motion.div>

            <BlurText
              text="Venture Past Our Sky Across the Universe"
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl text-center tracking-[-4px]"
              delay={0.5}
            />

            <motion.p {...fadeUp(0.8)} className="mt-4 text-sm md:text-base text-white/70 max-w-2xl text-center font-body font-light leading-tight">
              Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach — secure and extraordinary.
            </motion.p>

            <motion.div {...fadeUp(1.1)} className="flex items-center gap-6 mt-8">
              <Link
                to="/services"
                className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2"
              >
                Start Your Voyage
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
              <Link to="/services" className="text-sm text-white/80 hover:text-white font-body flex items-center gap-2 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                View Liftoff
              </Link>
            </motion.div>

            <motion.div {...fadeUp(1.3)} className="flex items-stretch gap-4 mt-10">
              {stats.map((stat, i) => (
                <div key={i} className="liquid-glass p-5 w-[220px] rounded-[1.25rem]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="mb-3">
                    <path d={stat.icon} />
                  </svg>
                  <p className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">{stat.value}</p>
                  <p className="text-xs text-white/60 font-body font-light mt-2">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div {...fadeUp(1.4)} className="flex flex-col items-center gap-4 pb-8">
            <div className="liquid-glass rounded-full px-3.5 py-1">
              <span className="text-xs font-medium text-white/80 font-body">Collaborating with top aerospace pioneers globally</span>
            </div>
            <div className="flex items-center gap-12 md:gap-16 font-heading italic text-white text-2xl md:text-3xl tracking-tight">
              <span>Aeon</span>
              <span className="text-white/40">·</span>
              <span>Vela</span>
              <span className="text-white/40">·</span>
              <span>Apex</span>
              <span className="text-white/40">·</span>
              <span>Orbit</span>
              <span className="text-white/40">·</span>
              <span>Zeno</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── CAPABILITIES ───── */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
          <div className="mb-auto">
            <AnimatedSection delay={0.2}>
              <p className="text-sm font-body text-white/60 mb-6 tracking-widest uppercase">// Capabilities</p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <h2 className="font-heading italic text-white text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
                Production
                <br />
                evolved
              </h2>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 mb-10">
            {[
              {
                icon: 'M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z',
                tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe'],
                title: 'AI Scenery',
                desc: 'AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.',
              },
              {
                icon: 'M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z',
                tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post'],
                title: 'Batch Production',
                desc: 'Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.',
              },
              {
                icon: 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z',
                tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync'],
                title: 'Smart Lighting',
                desc: 'Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.',
              },
            ].map((card, i) => (
              <AnimatedSection key={i} delay={0.3 + i * 0.15} className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 liquid-glass rounded-[0.75rem] flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d={card.icon} />
                    </svg>
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                    {card.tags.map((tag, j) => (
                      <span key={j} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/80 font-body whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-1" />
                <div className="mt-6">
                  <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">{card.title}</h3>
                  <p className="mt-3 text-sm text-white/70 font-body font-light leading-snug max-w-[32ch]">{card.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
