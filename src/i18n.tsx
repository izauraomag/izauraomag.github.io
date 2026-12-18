import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as pt from './data.pt'
import * as en from './data.en'

export type Lang = 'pt' | 'en'

const ui = {
  pt: {
    nav: [['Sobre', '/#sobre'], ['Projetos', '/#projetos'], ['Experiência', '/#experiencia'], ['Contato', '/#contato']] as [string, string][],
    navLabel: 'Principal',
    available: 'disponível para São Paulo',
    contactCta: 'Entrar em contato',
    seeProjects: 'Ver projetos ↓',
    about: ['Sobre ', 'mim'],
    projects: ['Projetos em ', 'destaque'],
    experience: ['Experiência ', 'profissional'],
    skills: ['Compe', 'tências'],
    education: 'Formação',
    recognitions: 'Reconhecimentos',
    seeCase: 'Ver case:',
    linkedin: 'Ver LinkedIn ↗',
    resume: 'Baixar currículo (PDF) ↓',
    letsTalk: 'Vamos conversar?',
    email: 'E-mail',
    location: 'Localização',
    back: '← Todos os projetos',
    next: 'Próximo projeto',
    blocks: ['Contexto', 'Objetivo', 'Meu papel', 'Desafios', 'Execução', 'Resultados'],
    switchTo: 'English',
    switchLabel: 'Switch to English',
    metaTitle: 'Izaura Magalhães | Project Manager',
    metaDesc: 'Project Manager em produtos digitais e IA. Cases de Moises.ai, Amparo Maria, ReNTAI e VLibras. Disponível para São Paulo.',
  },
  en: {
    nav: [['About', '/#sobre'], ['Projects', '/#projetos'], ['Experience', '/#experiencia'], ['Contact', '/#contato']] as [string, string][],
    navLabel: 'Main',
    available: 'available for São Paulo',
    contactCta: 'Get in touch',
    seeProjects: 'See projects ↓',
    about: ['About ', 'me'],
    projects: ['Featured ', 'projects'],
    experience: ['Professional ', 'experience'],
    skills: ['Ski', 'lls'],
    education: 'Education',
    recognitions: 'Recognition',
    seeCase: 'See case:',
    linkedin: 'View LinkedIn ↗',
    resume: 'Download résumé (PDF, in Portuguese) ↓',
    letsTalk: 'Let’s talk?',
    email: 'Email',
    location: 'Location',
    back: '← All projects',
    next: 'Next project',
    blocks: ['Context', 'Objective', 'My role', 'Challenges', 'Execution', 'Results'],
    switchTo: 'PT',
    switchLabel: 'Mudar para português',
    metaTitle: 'Izaura Magalhães | Project Manager',
    metaDesc: 'Project Manager in digital products and AI. Case studies from Moises.ai, Amparo Maria, ReNTAI and VLibras. Available to relocate to São Paulo.',
  },
}

const data = { pt, en }

const initialLang = (): Lang => {
  const saved = localStorage.getItem('lang')
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

interface Ctx { lang: Lang; setLang: (l: Lang) => void; c: typeof pt; t: typeof ui.pt }
const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = ui[lang].metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].metaDesc)
  }, [lang])
  const value = useMemo(() => ({ lang, setLang, c: data[lang] as typeof pt, t: ui[lang] }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const v = useContext(LangContext)
  if (!v) throw new Error('useLang outside LangProvider')
  return v
}
