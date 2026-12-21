import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { services } from '../data/services'
export function runCommand(raw) {
  const command = raw.trim().toLowerCase().split(/\s+/)[0]
  const responses = {
    help: 'Available commands: help, about, projects, skills, services, contact, clear',
    about: `${profile.name} — ${profile.title}. ${profile.intro}`,
    projects: projects.map(p => `• ${p.name} — ${p.status}`).join('\n'),
    skills: skillGroups.map(g => `${g.name}: ${g.skills.map(s => s.name).join(', ')}`).join('\n'),
    services: services.map(s => `• ${s.title}`).join('\n'),
    contact: `Email: ${profile.email}\nOpen the Contact application for the inquiry form.`
  }
  if (command === 'clear') return { clear:true, output:'' }
  if (command === '') return { output:'' }
  return { output: responses[command] || `Command not found: ${command}. Type "help" to see available commands.` }
}