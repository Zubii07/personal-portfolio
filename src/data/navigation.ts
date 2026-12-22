export const HOME_SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'contact'] as const;

export const navItems = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
] as const;
