import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
export default function Footer() {
  return <footer className="footer section-wrap"><span>© {new Date().getFullYear()} {profile.name}. Built with care.</span><span>Java · Spring Boot · Backend Engineering</span><a href="#home" aria-label="Back to top">Back to top <ArrowUp size={14}/></a></footer>
}