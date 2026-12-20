import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'],
  ['Projects', '#projects'], ['Contact', '#contact']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark">SC</span><span>{profile.name}</span></a>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    </header>
  )
}