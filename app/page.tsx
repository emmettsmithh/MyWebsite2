"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Phone, Mail, MapPin, Droplets, Sparkles, CheckCircle2, MessageSquare, X } from "lucide-react"
import Script from "next/script"
import { useEffect, useState } from "react"

declare global {
  interface Window {
    Calendly?: {
      initBadgeWidget: (options: {
        url: string
        text: string
        color: string
        textColor: string
        branding: boolean
      }) => void
    }
  }
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

export default function Home() {
  const [showTextDialog, setShowTextDialog] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.p 
              variants={fadeInUp}
              className="text-sm tracking-widest text-slate-400 uppercase mb-4"
            >
              Mobile Auto Detailing
            </motion.p>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-semibold text-slate-900 tracking-tight mb-6"
            >
              Emmett Smith
            </motion.h1>

            <motion.div 
              variants={fadeInUp}
              className="mb-6"
            >
              <img 
                src="/images/emmett-avatar.png" 
                alt="Emmett Smith"
                className="w-48 h-48 mx-auto rounded-full object-cover"
              />
            </motion.div>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-slate-500 mb-4"
            >
              Professional detailing that comes to you
            </motion.p>
            
            <motion.p 
              variants={fadeInUp}
              className="text-slate-400 mb-10"
            >
              Serving Putney, Vermont & nearby communities
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a 
                href="tel:802-689-2245"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <div className="relative">
                <button 
                  onClick={() => setShowTextDialog(!showTextDialog)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors w-full"
                >
                  <MessageSquare className="w-4 h-4" />
                  Text Now
                </button>
                <AnimatePresence>
                  {showTextDialog && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-50 min-w-[200px]"
                    >
                      <button 
                        onClick={() => setShowTextDialog(false)}
                        className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Text me at</p>
                      <a 
                        href="sms:802-689-2245"
                        className="text-lg font-medium text-slate-900 hover:text-slate-600 transition-colors"
                      >
                        802-689-2245
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <a 
                href="#book"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Book Online
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 py-20 bg-slate-50">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl font-semibold text-slate-900 mb-4"
            >
              Services
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-slate-500"
            >
              Quality detailing at competitive prices
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Full Detail Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white p-8 rounded-2xl border border-slate-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Sparkles className="w-5 h-5 text-slate-600" />
                </div>
                <h3 className="text-xl font-medium text-slate-900">Full Exterior & Interior</h3>
              </div>
              <p className="text-slate-500 mb-6">
                Complete transformation inside and out. Exterior wash, interior vacuum, wipe down, and protection.
              </p>
              <p className="text-3xl font-semibold text-slate-900">$170</p>
            </motion.div>

            {/* Interior Only Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white p-8 rounded-2xl border border-slate-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Droplets className="w-5 h-5 text-slate-600" />
                </div>
                <h3 className="text-xl font-medium text-slate-900">Interior Only</h3>
              </div>
              <p className="text-slate-500 mb-6">
                Deep interior cleaning. Vacuum, steam clean, wipe down all surfaces, and refresh.
              </p>
              <p className="text-3xl font-semibold text-slate-900">$130</p>
            </motion.div>
          </motion.div>

          {/* Discount Banner */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-8 p-6 bg-white rounded-2xl border border-slate-100 text-center"
          >
            <p className="text-slate-600">
              <span className="font-medium text-slate-900">10% off</span> for seniors and students
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl font-semibold text-slate-900 mb-4"
            >
              How It Works
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-slate-500"
            >
              Mobile service — I come to you
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-full mb-4">
                <span className="text-slate-600 font-medium">1</span>
              </div>
              <h3 className="font-medium text-slate-900 mb-2">Book Your Appointment</h3>
              <p className="text-slate-500 text-sm">
                Call, email, or use the calendar below to schedule
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-full mb-4">
                <span className="text-slate-600 font-medium">2</span>
              </div>
              <h3 className="font-medium text-slate-900 mb-2">I Come To You</h3>
              <p className="text-slate-500 text-sm">
                All I need is an outlet and hose spigot within 100 feet
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-full mb-4">
                <span className="text-slate-600 font-medium">3</span>
              </div>
              <h3 className="font-medium text-slate-900 mb-2">Enjoy Your Clean Car</h3>
              <p className="text-slate-500 text-sm">
                Sit back while I transform your vehicle
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-6 py-20 bg-slate-50">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            <motion.div variants={fadeInUp}>
              <p className="text-4xl font-semibold text-slate-900 mb-2">80+</p>
              <p className="text-slate-500">Satisfied Customers</p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-4xl font-semibold text-slate-900 mb-2">2+</p>
              <p className="text-slate-500">Years Experience</p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <CheckCircle2 className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-500">Student-Run Business</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl font-semibold text-slate-900 mb-4"
            >
              Recent Work
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-slate-500"
            >
              A few examples of my detailing
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {[
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-sh6T9kg7dcDaNg9hO9wC35p3YjLKJO.jpeg",
                alt: "Clean interior floor mats and seats"
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-Goy7S4BVQ74qTxLQLIF8gIBgblF5Ij.jpeg",
                alt: "Detailed wheel and tire shine"
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-sNNX7zik91Wy0UXL2doTKSFEnDjPJL.jpeg",
                alt: "Full exterior detail on SUV"
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-mVzeBpqnYpVbVmECVVqAwcq7hh2dJ8.jpeg",
                alt: "Clean door panel interior"
              }
            ].map((image, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="aspect-square overflow-hidden rounded-xl bg-slate-100"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="book" className="px-6 py-20 bg-slate-50">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl font-semibold text-slate-900 mb-4"
            >
              Book an Appointment
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-slate-500"
            >
              Check availability and schedule your detail
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/emmett-smithh" 
              style={{ minWidth: '320px', height: '950px' }}
            />
            <Script 
              src="https://assets.calendly.com/assets/external/widget.js" 
              strategy="lazyOnload"
            />
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-20 bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl font-semibold text-white mb-4"
            >
              Get In Touch
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-slate-400"
            >
              Questions? Reach out anytime
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.a 
              variants={fadeInUp}
              href="tel:802-689-2245"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Phone className="w-6 h-6 text-slate-400" />
              <span className="text-white font-medium">802-689-2245</span>
            </motion.a>

            <motion.a 
              variants={fadeInUp}
              href="mailto:Emmett.smithh@gmail.com"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Mail className="w-6 h-6 text-slate-400" />
              <span className="text-white font-medium text-sm">Emmett.smithh@gmail.com</span>
            </motion.a>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-800"
            >
              <MapPin className="w-6 h-6 text-slate-400" />
              <span className="text-white font-medium">Putney, VT & Area</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-slate-950">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Emmett Smith Auto Detailing. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
