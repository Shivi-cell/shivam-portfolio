import { motion } from 'framer-motion'
import { Code2, Database, Layers3 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

const highlights = [
  { icon: Code2, title: 'Backend development', text: 'Designing APIs and service-layer capabilities with Java and Spring Boot.' },
  { icon: Database, title: 'Data engineering mindset', text: 'Working with MongoDB data models, query patterns and indexing.' },
  { icon: Layers3, title: 'Enterprise systems', text: 'Building integrations and workflows that support business operations.' }
]

export default function About() {
  return <section className="section-wrap section" id="about">
    <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering with purpose." description="A quick introduction to the way I approach software development."/>
    <div className="about-grid">
      <div className="about-copy">{profile.about.map((p, i) => <p key={i}>{p}</p>)}</div>
      <div className="highlight-list">{highlights.map(({icon: Icon, title, text}, i) => <motion.div className="highlight-card" key={title} initial={{opacity:0, y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="highlight-icon"><Icon size={20}/></div><div><h3>{title}</h3><p>{text}</p></div></motion.div>)}</div>
    </div>
  </section>
}