'use client'

import { motion } from 'framer-motion'
import { Droplets, CircleDot, Battery, Settings2, Car, Settings, Zap, Shield } from 'lucide-react'

const services = [
  {
    icon: Droplets,
    title: 'Cambio de Aceite',
    description: 'Cambio completo de aceite y filtros con productos de alta calidad',
    price: '$25.000',
    features: ['Aceite sintético premium', 'Filtro de aceite', 'Inspección general']
  },
  {
    icon: CircleDot,
    title: 'Sistema de Frenos',
    description: 'Revisión y reparación completa del sistema de frenos',
    price: '$45.000',
    features: ['Pastillas de freno', 'Discos de freno', 'Líquido de frenos']
  },
  {
    icon: Battery,
    title: 'Baterías',
    description: 'Instalación y diagnóstico de baterías automotrices',
    price: '$35.000',
    features: ['Batería nueva', 'Instalación', 'Prueba del sistema']
  },
  {
    icon: Settings2,
    title: 'Diagnóstico Computarizado',
    description: 'Análisis completo del sistema electrónico del vehículo',
    price: '$15.000',
    features: ['Escaneo completo', 'Reporte detallado', 'Recomendaciones']
  },
  {
    icon: Car,
    title: 'Mecánica General',
    description: 'Reparaciones y mantenimiento general del motor',
    price: 'Desde $30.000',
    features: ['Reparación de motor', 'Sistema de escape', 'Refrigeración']
  },
  {
    icon: Settings,
    title: 'Suspensión',
    description: 'Reparación y alineación del sistema de suspensión',
    price: '$55.000',
    features: ['Amortiguadores', 'Alineación', 'Balanceo']
  },
  {
    icon: Zap,
    title: 'Sistema Eléctrico',
    description: 'Reparación de problemas eléctricos y de iluminación',
    price: '$25.000',
    features: ['Luces y faros', 'Alternador', 'Arranque']
  },
  {
    icon: Shield,
    title: 'Inspección Técnica',
    description: 'Preparación para revisión técnica vehicular',
    price: '$20.000',
    features: ['Revisión completa', 'Ajustes necesarios', 'Certificado']
  }
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 relative">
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
            Nuestros <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios automotrices profesionales para mantener tu vehículo en perfectas condiciones
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-300 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Price */}
              <div className="text-2xl font-bold text-red-400 mb-4">
                {service.price}
              </div>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                    <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                className="w-full mt-6 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Agendar Servicio
              </motion.button>
            </motion.div>
          ))}
        </div>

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
              ¿No encuentras el servicio que necesitas?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Contáctanos directamente y te ayudaremos a encontrar la solución perfecta para tu vehículo
            </p>
            <motion.button
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Consultar Servicios
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
