export type Lang = 'pt' | 'en';

export type RouteKey = 'home' | 'blogPost' | 'about'| 'documents' | 'courses' | 'contact' | 'education' | 'experience' | 'projects' | 'blog' | 'skills' | 'languages' ;

export const ROUTE_SLUGS: Record<RouteKey, Record<Lang, string>> = {
  home: { pt: '', en: '' },
  about: { pt: '', en: '' },
  documents: { pt: 'documentos', en: 'documents' },
  courses: { pt: 'cursos-e-certificados', en: 'courses-and-certificates' },
  contact: { pt: 'contato', en: 'contact' },
  education: { pt: 'educacao', en: 'education' },
  experience: {pt: 'experiencias', en: 'experiences'},
  projects: { pt: 'projetos', en: 'projects' },
  blog: { pt: 'blog', en: 'blog' },
  skills: { pt: 'competencias', en: 'skills' },
  languages: { pt: 'idiomas', en: 'languages' },
  blogPost: { pt: 'blog', en: 'blog' },
};