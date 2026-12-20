import { BriefcaseBusiness, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function Experience() {
  return <section className="section-wrap section" id="experience">
    <SectionHeading eyebrow="WHERE I'VE CONTRIBUTED" title="Professional experience." description="The teams, products and engineering work that have shaped my experience."/>
    <div className="timeline">{profile.experience.map((job, i)=><article className="experience-card" key={job.company}><div className="timeline-mark"><BriefcaseBusiness size={18}/></div><div className="experience-top"><div><h3>{job.role}</h3><h4>{job.company}</h4></div><span className="period">{job.period}</span></div><p className="experience-location"><MapPin size={14}/>{job.location}</p><ul>{job.points.map(point=><li key={point}>{point}</li>)}</ul></article>)}</div>
  </section>
}