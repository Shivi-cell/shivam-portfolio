import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function Contact() {
  return <section className="section-wrap section contact-section" id="contact">
    <SectionHeading eyebrow="LET'S CONNECT" title="Have a backend challenge in mind?" description="I'm interested in opportunities where I can contribute to building reliable, scalable software."/>
    <div className="contact-panel"><div><span className="eyebrow">GET IN TOUCH</span><h3>Let's build something<br/><span>meaningful.</span></h3><a className="button button-primary" href={`mailto:${profile.email}`}><Send size={16}/> Send me an email <ArrowUpRight size={16}/></a></div><div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><b>LinkedIn</b><small>Connect professionally</small></span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><b>GitHub</b><small>Explore my repositories</small></span><ArrowUpRight/></a><a href={`mailto:${profile.email}`}><Mail/><span><b>Email</b><small>{profile.email}</small></span><ArrowUpRight/></a></div></div>
  </section>
}