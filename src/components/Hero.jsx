import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div className="availability" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <span className="status-dot"/>{profile.availability}
        </motion.div>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }}>HELLO, I'M</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .6 }}>
          {profile.name.split(' ')[0]} <span>{profile.name.split(' ').slice(1).join(' ')}</span>
        </motion.h1>
        <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>{profile.role}</motion.h2>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>{profile.headline}</motion.p>
        <div className="hero-meta"><span><MapPin size={15}/>{profile.location}</span><span><Terminal size={15}/>Java · Spring Boot · MongoDB</span></div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16}/></a>
          <a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16}/></a>
        </div>
        <div className="social-row">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a>
        </div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .25, duration: .7 }}>
        <div className="visual-glow"/>
        <div className="code-window">
          <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>BackendEngineer.java</span><span className="window-lock">●</span></div>
          <div className="code-body">
            <div><span className="line-no">01</span><span className="code-purple">public class</span> <span className="code-yellow">BackendEngineer</span> {'{'}</div>
            <div><span className="line-no">02</span>&nbsp;</div>
            <div><span className="line-no">03</span>&nbsp;&nbsp;<span className="code-purple">private final</span> <span className="code-blue">Stack</span> stack =</div>
            <div><span className="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Java + Spring Boot"</span>;</div>
            <div><span className="line-no">05</span>&nbsp;</div>
            <div><span className="line-no">06</span>&nbsp;&nbsp;<span className="code-purple">public</span> <span className="code-blue">Solution</span> build() {'{'}</div>
            <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-purple">return</span> scalableSystems();</div>
            <div><span className="line-no">08</span>&nbsp;&nbsp;{'}'}</div>
            <div><span className="line-no">09</span>{'}'}</div>
          </div>
          <div className="window-footer"><span><i/> Available for opportunities</span><span>UTF-8</span></div>
        </div>
        <div className="floating-chip chip-top"><span className="chip-icon">☕</span> Java Developer</div>
        <div className="floating-chip chip-bottom"><span className="chip-icon">⌘</span> Backend Engineering</div>
      </motion.div>
    </section>
  )
}