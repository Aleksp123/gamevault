import { createContext } from 'react'

// Context omogoča, da podatke bere katera koli komponenta,
// ne da bi jih prek props podajali skozi vse vmesne komponente.
export const PodatkiContext = createContext(null)
