import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function Skills() {
  return <section className="section-wrap section" id="skills">
    <SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with." description="A practical toolkit for designing, building and maintaining backend applications."/>
    <div className="skills-grid">{profile.skills.map((group, i) => <motion.div className="skill-card" key={group.title} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></motion.div>)}</div>
  </section>
}