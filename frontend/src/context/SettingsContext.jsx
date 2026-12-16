import { createContext, useContext, useEffect, useState } from 'react'
import { SettingsService } from '../services/api.js'

// Site-wide settings managed from the dashboard (contact details, social links,
// president's message, key figures...). Empty object until loaded or if the API is down:
// consumers must tolerate missing values.
const SettingsContext = createContext({})

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({})

  useEffect(() => {
    SettingsService.get().then((res) => setSettings(res.data.data || {})).catch(() => {})
  }, [])

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}

export const useSettings = () => useContext(SettingsContext)
