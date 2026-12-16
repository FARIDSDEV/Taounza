import '../utils/leafletIcon.js'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { FaMapMarkedAlt, FaUsers, FaHome, FaLandmark, FaMountain } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { SEO } from '../utils/seoText.js'
import { useSettings } from '../context/SettingsContext.jsx'
import { PagesService, DouarsService, InstitutionsService } from '../services/api.js'
import { useApi } from '../hooks/useApi.js'
import Async from '../components/ui/Async.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import ZelligeMark from '../components/ui/ZelligeMark.jsx'
import './Commune.css'
//zadt hadxi
/*import '../../utils/leafletIcon.js'
import ZelligeMark from '../ui/ZelligeMark.jsx'*/
import '../components/home/MapSection.css'

// Everything on this page is managed from the dashboard:
// text = page "commune", figures + map = Paramètres, douars/institutions = their own sections.
export default function Commune() {
  //zidto
  const { t, lang } = useLanguage()
  const center = [32.099022, -6.601195]
  //
  useSeo({ title: t.pages.communeTitle, description: SEO.commune })
  const p = t.pages
  const cfg = useSettings()
  const about = useApi(() => PagesService.bySlug('commune'), [])
  const douars = useApi(() => DouarsService.list(), [])
  const institutions = useApi(() => InstitutionsService.list(), [])
  const hasPosition = Number(cfg.map_lat) && Number(cfg.map_lng)
  const num = (v) => (v === null || v === undefined || v === '' ? '—' : Number(v).toLocaleString('fr-FR'))

  return (
    <div className="commune-page">
      <PageHeader title={p.communeTitle} subtitle={p.communeSubtitle} />

      <section className="section">
        <div className="container commune-about">
          <Async loading={about.loading} error={about.error} onRetry={about.reload}>
            {() => <p className="pre-wrap">{about.data.data[`content_${lang}`]}</p>}
          </Async>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head"><h2><ZelligeMark />{p.basicDataTitle}</h2></div>
          <div className="grid grid--4 commune-stats">
            <div className="commune-stat"><FaMountain /><strong>{num(cfg.stat_area_km2)} {lang === 'ar' ? 'كم²' : 'km²'}</strong><span>{p.area}</span></div>
            <div className="commune-stat"><FaUsers /><strong>{num(cfg.stat_population)}</strong><span>{p.population}</span></div>
            <div className="commune-stat"><FaHome /><strong>{num(cfg.douars_count)}</strong><span>{p.douarsCount}</span></div>
            <div className="commune-stat"><FaLandmark /><strong>{num(cfg.institutions_count)}</strong><span>{p.institutionsCount}</span></div>
          </div>
          <div className="commune-meta">
            {cfg[`province_${lang}`] && <span><strong>{p.province}:</strong> {cfg[`province_${lang}`]}</span>}
            {cfg[`region_${lang}`] && <span><strong>{p.region}:</strong> {cfg[`region_${lang}`]}</span>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2><ZelligeMark />{p.douarsTitle}</h2></div>
          <Async loading={douars.loading} error={douars.error} onRetry={douars.reload}>
            {() => (
              <div className="grid grid--3">
                {douars.data.data.map((d) => (
                  <div key={d.id} className="card douar-card">
                    <h3>{d[`name_${lang}`]}</h3>
                    {d.population !== null && <span>{num(d.population)} {p.inhabitants}</span>}
                  </div>
                ))}
              </div>
            )}
          </Async>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head"><h2><ZelligeMark />{p.facilitiesTitle}</h2></div>
          <Async loading={institutions.loading} error={institutions.error} onRetry={institutions.reload}>
            {() => (
              <ul className="institutions-list">
                {institutions.data.data.map((inst) => (
                  <li key={inst.id}>
                    {inst[`type_${lang}`] && <span className="institutions-list__badge">{inst[`type_${lang}`]}</span>}
                    {inst[`name_${lang}`]}
                  </li>
                ))}
              </ul>
            )}
          </Async>
        </div>
      </section>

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
    </div>
  )
}
