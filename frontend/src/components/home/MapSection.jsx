/*import '../../utils/leafletIcon.js'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './MapSection.css'

export default function MapSection() {
  const { t, lang } = useLanguage()
  const cfg = useSettings()
  const hasPosition = Number(cfg.map_lat) && Number(cfg.map_lng)
  const center = [Number(cfg.map_lat), Number(cfg.map_lng)]
  if (!hasPosition) return null // set the exact position in the dashboard (Paramètres)

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2><ZelligeMark />{t.mapTitle}</h2>
        </div>
        <div className="map-frame">
          <MapContainer center={center} key={center.join(',')} zoom={11} scrollWheelZoom={false} className="leaflet-map">
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={center}>
              <Popup>{lang === 'ar' ? 'مقر جماعة تاونزة' : 'Siège de la commune de Taounza'}</Popup>
            </Marker>
          </MapContainer>
          
        </div>
      </div>
    </section>
  )
}*/
import '../../utils/leafletIcon.js'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import ZelligeMark from '../ui/ZelligeMark.jsx'
import './MapSection.css'

export default function MapSection() {
  const { t, lang } = useLanguage()
  const cfg = useSettings()

  // الإحداثيات الموجودة في رابط OpenStreetMap الأول
  const center = [32.099022, -6.601195]

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>
            <ZelligeMark />
            {t.mapTitle}
          </h2>
        </div>

        <div className="map-frame">
          <MapContainer
            center={center}
            zoom={17}
            scrollWheelZoom={false}
            className="leaflet-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright"> </a> '
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={center}>
              <Popup>
                {lang === 'ar'
                  ? 'جماعة تاونزة'
                  : 'Commune de Taounza'}
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* زر فتح الموقع على OpenStreetMap */}
        <div className="map-link">
          <a
            href="https://www.google.com/maps/place/Taounza/@32.0965987,-6.6080168,2449m/data=!3m1!1e3!4m6!3m5!1s0xda488cb21d34cff:0xb97eea2c9140695d!8m2!3d32.0948805!4d-6.6037016!16s%2Fm%2F0k0wvh4?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            {lang === 'ar'
              ? 'فتح الموقع على google maps'
              : 'Ouvrir localisation sur google maps'}
          </a>
        </div>
      </div>
    </section>
  )
}