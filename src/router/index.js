import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ProjectDetailsView from '../views/ProjectDetailsView.vue'
import SkillsView from '../views/SkillsView.vue'
import ServicesView from '../views/ServicesView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'
const routes = [
  { path: '/', component: HomeView, meta: { title: 'Home' } },
  { path: '/about', component: AboutView, meta: { title: 'About' } },
  { path: '/projects', component: ProjectsView, meta: { title: 'Projects' } },
  { path: '/projects/:slug', component: ProjectDetailsView, meta: { title: 'Project details' } },
  { path: '/skills', component: SkillsView, meta: { title: 'Skills' } },
  { path: '/services', component: ServicesView, meta: { title: 'Services' } },
  { path: '/contact', component: ContactView, meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', component: NotFoundView, meta: { title: 'Not found' } }
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
router.afterEach((to) => { document.title = `${to.meta.title || 'Workspace'} — GEMAR OS` })
export default router