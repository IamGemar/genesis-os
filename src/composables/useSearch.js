import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { services } from '../data/services'
export function getSearchItems() {
  return [
    { title:'Home', type:'Application', description:'Portfolio overview', to:'/' },
    { title:'About', type:'Application', description:'Background and development journey', to:'/about' },
    { title:'Projects', type:'Application', description:'Explore project work', to:'/projects' },
    { title:'Skills', type:'Application', description:'Technical capabilities', to:'/skills' },
    { title:'Services', type:'Application', description:'Development services', to:'/services' },
    { title:'Contact', type:'Application', description:'Start a conversation', to:'/contact' },
    ...projects.map(p => ({ title:p.name, type:'Project', description:p.summary, to:`/projects/${p.slug}` })),
    ...skillGroups.flatMap(g => g.skills.map(s => ({ title:s.name, type:'Skill', description:g.name, to:'/skills' }))),
    ...services.map(s => ({ title:s.title, type:'Service', description:s.description, to:`/contact?service=${s.id}` })),
    { title:profile.title, type:'Profile', description:profile.intro, to:'/about' }
  ]
}