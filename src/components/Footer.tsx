import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export default function Footer() {
  return (
    <footer className="bg-[#F7F9FC] border-t border-[#E2E8F0] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#64748B]">
          Designed &amp; built by{' '}
          <span className="font-medium text-[#14243A]">Reegan Ferdinand Kannan</span>
          {' '}· {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[#64748B] hover:text-[#14243A] transition-colors">
            <GithubIcon size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[#64748B] hover:text-[#2563EB] transition-colors">
            <LinkedinIcon size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-[#64748B] hover:text-[#2563EB] transition-colors">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
