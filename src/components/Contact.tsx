'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    title: 'Teléfono',
    value: '+52 55 1234 5678',
    description: 'Línea directa 24/7'
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'contacto@tallermecano.mx',
    description: 'Respuesta en 2 horas'
  },
  {
    icon: MapPin,
    title: 'Dirección',
    value: 'Av. Insurgentes Sur 1234',
    description: 'Ciudad de México, México'
  },
  {
    icon: Clock,
    title: 'Horarios',
    value: 'Lunes a Domingo',
    description: '8:00 AM - 8:00 PM'
  }
]

export default function Contact() {
  return (
    <section id="contacto" className="py-20 relative">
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
            Ponte en <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">Contacto</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            ¿Tienes alguna pregunta o necesitas agendar un servicio? 
            Estamos aquí para ayudarte. Contáctanos de la forma que prefieras.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Síguenos en redes sociales</h3>
              
              <div className="space-y-6">
                <motion.a
                  href="#"
                  className="flex items-center space-x-4 p-4 bg-black/30 border border-white/20 rounded-xl hover:border-red-500 transition-all duration-300 group"
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                    <Facebook className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Facebook</h4>
                    <p className="text-gray-400">@ExpertosAutomotrices</p>
                  </div>
                </motion.a>

                <motion.a
                  href="#"
                  className="flex items-center space-x-4 p-4 bg-black/30 border border-white/20 rounded-xl hover:border-red-500 transition-all duration-300 group"
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Instagram</h4>
                    <p className="text-gray-400">@expertos_automotrices</p>
                  </div>
                </motion.a>

                <motion.a
                  href="#"
                  className="flex items-center space-x-4 p-4 bg-black/30 border border-white/20 rounded-xl hover:border-red-500 transition-all duration-300 group"
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                    <Twitter className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Twitter</h4>
                    <p className="text-gray-400">@ExpertosAuto</p>
                  </div>
                </motion.a>

                <motion.a
                  href="#"
                  className="flex items-center space-x-4 p-4 bg-black/30 border border-white/20 rounded-xl hover:border-red-500 transition-all duration-300 group"
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                    <Youtube className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">YouTube</h4>
                    <p className="text-gray-400">Expertos Automotrices</p>
                  </div>
                </motion.a>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-red-600/20 to-orange-500/20 border border-red-500/30 rounded-xl text-center">
                <h4 className="text-white font-semibold text-lg mb-2">¿Prefieres llamar?</h4>
                <p className="text-gray-300 mb-4">Nuestro equipo está disponible 24/7 para atenderte</p>
                <motion.button
                  className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Llamar Ahora
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-red-500/25 transition-all duration-300">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg mb-1">{info.title}</h4>
                      <p className="text-red-400 font-medium text-lg mb-1">{info.value}</p>
                      <p className="text-gray-400 text-sm">{info.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Emergency Contact */}
            <motion.div
              className="bg-gradient-to-r from-red-600/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-8 text-center backdrop-blur-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">¿Emergencia en la carretera?</h3>
              <p className="text-gray-300 mb-6">
                Si tu vehículo se avería en la carretera, llámanos inmediatamente. 
                Tenemos servicio de grúa y mecánicos disponibles 24/7.
              </p>
              <motion.button
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                Llamar Emergencia
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div 
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Ubicación</h3>
            <p className="text-gray-300 mb-6">
              Estamos ubicados en el corazón de la Ciudad de México, con fácil acceso desde cualquier parte de la ciudad.
            </p>
            <div className="bg-gradient-to-r from-red-600/20 to-orange-500/20 border border-red-500/30 rounded-xl p-6">
              <p className="text-white font-medium text-lg">Av. Insurgentes Sur 1234, Del Valle</p>
              <p className="text-gray-400">Ciudad de México, México</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
