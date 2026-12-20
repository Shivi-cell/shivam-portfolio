import { Award } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function Achievements() {
  return <section className="section-wrap section" id="achievements">
    <SectionHeading eyebrow="RECOGNITION" title="Milestones along the way."/>
    <div className="achievement-list">{profile.achievements.map(a=><div className="achievement-card" key={a.title}><div className="achievement-icon"><Award/></div><div><h3>{a.title}</h3><p>{a.detail}</p></div></div>)}</div>
  </section>
}