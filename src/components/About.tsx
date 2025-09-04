'use client'

import { motion } from 'framer-motion'
import { Award, Users, Clock, MapPin, CheckCircle } from 'lucide-react'

const stats = [
  { icon: Award, value: '15+', label: 'Años de Experiencia' },
  { icon: Users, value: '5000+', label: 'Clientes Satisfechos' },
  { icon: Clock, value: '24/7', label: 'Atención Disponible' },
  { icon: MapPin, value: 'Santiago', label: 'Ubicación Central' }
]

const features = [
  'Mecánicos certificados y especializados',
  'Tecnología de diagnóstico de última generación',
  'Garantía en todos nuestros servicios',
  'Precios competitivos y transparentes',
  'Atención personalizada y profesional',
  'Repuestos originales y de calidad'
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Sobre <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">Nosotros</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Somos un taller mecánico con más de 15 años de experiencia en el mercado automotriz mexicano. 
              Nuestro compromiso es brindar servicios de la más alta calidad, utilizando tecnología 
              de punta y personal altamente capacitado.
            </p>

            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Nos especializamos en todas las marcas de vehículos, desde autos compactos hasta 
              camiones pesados. Nuestra misión es mantener tu vehículo funcionando de manera 
              óptima y segura en las calles de México.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Conoce Nuestra Historia
            </motion.button>
          </motion.div>

          {/* Stats & Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-red-500/50 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Image Placeholder */}
            <motion.div
              className="bg-gradient-to-br from-red-600/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-8 text-center backdrop-blur-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Taller Certificado</h3>
              <p className="text-gray-300">
                Contamos con todas las certificaciones necesarias para brindar servicios 
                automotrices de la más alta calidad y seguridad.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
