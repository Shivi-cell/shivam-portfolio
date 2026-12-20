import { ArrowUpRight, Layers, LockKeyhole } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function Projects() {
  return <section className="section-wrap section" id="projects">
    <SectionHeading eyebrow="SELECTED ENGINEERING WORK" title="Projects & contributions." description="A closer look at backend problems, integrations and systems I have worked on."/>
    <div className="projects-grid">{profile.projects.map((project, i)=><motion.article className="project-card" key={project.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
      <div className="project-topline"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
      <div className="project-icon"><Layers size={23}/></div>
      <h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
      <ul>{project.details.map(detail=><li key={detail}>{detail}</li>)}</ul>
      <div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
{/*       <div className="project-note"><LockKeyhole size={14}/><span>{project.note}</span></div> */}
    </motion.article>)}</div>
  </section>
}