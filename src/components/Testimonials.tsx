'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Carlos Mendoza',
    role: 'Conductor Profesional',
    content: 'Excelente servicio. Repararon mi camión en tiempo récord y con la mejor calidad. Definitivamente los recomiendo para cualquier trabajo automotriz.',
    rating: 5,
    image: '/api/placeholder/60/60'
  },
  {
    name: 'María González',
    role: 'Propietaria de Flota',
    content: 'Llevo más de 5 años trabajando con este taller. Su profesionalismo y atención al detalle son incomparables. Siempre confío en ellos.',
    rating: 5,
    image: '/api/placeholder/60/60'
  },
  {
    name: 'Roberto Silva',
    role: 'Taxista',
    content: 'El mejor taller que he conocido. Precios justos, trabajo rápido y garantía real. Mi taxi nunca ha funcionado mejor.',
    rating: 5,
    image: '/api/placeholder/60/60'
  },
  {
    name: 'Ana Torres',
    role: 'Conductora Particular',
    content: 'Como mujer, me siento muy cómoda en este taller. Me explican todo claramente y nunca me han cobrado de más. 100% recomendados.',
    rating: 5,
    image: '/api/placeholder/60/60'
  },
  {
    name: 'Luis Herrera',
    role: 'Empresario',
    content: 'Para mi empresa es fundamental tener un taller de confianza. Este taller ha superado todas mis expectativas en calidad y servicio.',
    rating: 5,
    image: '/api/placeholder/60/60'
  },
  {
    name: 'Patricia Ruiz',
    role: 'Conductora de Uber',
    content: 'Trabajo con mi auto todo el día, por eso necesito un taller confiable. Aquí siempre me dan un servicio excepcional y rápido.',
    rating: 5,
    image: '/api/placeholder/60/60'
  }
]

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Lo que dicen <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">nuestros clientes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mayor recompensa. 
            Descubre por qué miles de conductores confían en nosotros.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-400 mb-2">98%</div>
            <div className="text-gray-400">Clientes Satisfechos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-orange-400 mb-2">5000+</div>
            <div className="text-gray-400">Servicios Completados</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-400 mb-2">15+</div>
            <div className="text-gray-400">Años de Experiencia</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-orange-400 mb-2">24/7</div>
            <div className="text-gray-400">Atención Disponible</div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-red-600/20 to-orange-500/20 backdrop-blur-md border border-red-500/30 rounded-2xl p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Listo para unirte a nuestros clientes satisfechos?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Agenda tu cita hoy mismo y descubre por qué somos el taller más confiable de la Ciudad de México
            </p>
            <motion.button
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Agendar Cita Ahora
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
