import googleUxBadge from '../assets/images/certificacion-google-ux-design-professional.png'
import ciscoAddressingBadge from '../assets/images/certificacion-addressing-and-basic.png'
import ciscoNetworkingDevicesBadge from '../assets/images/certificacion-devices-and-initial.png'
import inacapDataVisualizationBadge from '../assets/images/certificacion-inacap.png'
const certifications = [
  {
    id: 'google-ux-design',
    title: 'Google UX Design Professional Certificate',
    shortTitle: 'UX Design',
    issuer: 'Google',
    type: 'Certificación',
    badge: googleUxBadge,
    credentialUrl: null,
    featured: true,
  },
  {
  id: 'inacap-data-visualization',
  title: 'Introducción a Manejo de Datos y Visualización',
  shortTitle: 'Datos & Visualización',
  issuer: 'INACAP · Coursera',
  type: 'Certificación',
  year: '2026',
  badge: inacapDataVisualizationBadge,
  credentialUrl: null,
  featured: true,
  },
  {
    id: 'cisco-network-addressing',
    title: 'Cisco Network Addressing and Basic Troubleshooting',
    shortTitle: 'Addressing & Troubleshooting',
    issuer: 'Cisco Networking Academy',
    type: 'Insignia verificada',
    badge: ciscoAddressingBadge,
    credentialUrl: null,
    featured: false,
  },
  {
    id: 'cisco-networking-devices',
    title: 'Cisco Networking Devices and Initial Configuration',
    shortTitle: 'Networking Devices',
    issuer: 'Cisco Networking Academy',
    type: 'Insignia verificada',
    badge: ciscoNetworkingDevicesBadge,
    credentialUrl: null,
    featured: false,
  },

 
]

export default certifications
