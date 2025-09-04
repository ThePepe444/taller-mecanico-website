'use client'

import { motion } from 'framer-motion'
import { Wrench, Car, Clock, Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Content Overlay */}
      <div className="container mx-auto px-4 text-center text-white relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-red-400 via-orange-300 to-red-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Taller Mecánico
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Expertos en mantenimiento y reparación automotriz con más de 15 años de experiencia. 
            Calidad, confianza y servicio profesional para tu vehículo.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button 
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-10 py-5 rounded-xl font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Agendar Cita
            </motion.button>
            <motion.button 
              className="border-2 border-white/30 text-white px-10 py-5 rounded-xl font-semibold text-xl transition-all duration-300 hover:bg-white hover:text-black backdrop-blur-sm"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Nuestros Servicios
            </motion.button>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="text-center group"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-br from-red-500 to-orange-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-red-500/50 transition-all duration-300">
                <Wrench className="w-10 h-10 text-white" />
              </div>
              <p className="text-lg font-semibold text-white">Mecánicos Expertos</p>
              <p className="text-sm text-gray-400 mt-2">Certificados y con años de experiencia</p>
            </motion.div>
            
            <motion.div 
              className="text-center group"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-br from-red-500 to-orange-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-red-500/50 transition-all duration-300">
                <Car className="w-10 h-10 text-white" />
              </div>
              <p className="text-lg font-semibold text-white">Todas las Marcas</p>
              <p className="text-sm text-gray-400 mt-2">Especialistas en cualquier vehículo</p>
            </motion.div>
            
            <motion.div 
              className="text-center group"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-br from-red-500 to-orange-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-red-500/50 transition-all duration-300">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <p className="text-lg font-semibold text-white">Servicio Rápido</p>
              <p className="text-sm text-gray-400 mt-2">Diagnóstico y reparación eficiente</p>
            </motion.div>
            
            <motion.div 
              className="text-center group"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-br from-red-500 to-orange-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-red-500/50 transition-all duration-300">
                <Phone className="w-10 h-10 text-white" />
              </div>
              <p className="text-lg font-semibold text-white">Atención 24/7</p>
              <p className="text-sm text-gray-400 mt-2">Soporte técnico siempre disponible</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
