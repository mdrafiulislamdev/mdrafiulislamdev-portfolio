// Edit your text, links and images here.
const old = 'https://rafidev37.netlify.app/';
const shot = (f: string) => old + 'asset/Project/' + encodeURI(f);
const web = ['HTML', 'Tailwind CSS', 'JavaScript'];

export const me = {
  name: 'MD. Rafiul Islam', brand: 'rafidev37',
  roles: ['Frontend Developer', 'Web Developer', 'UI Developer', 'CST Student', 'Future Full-Stack AI Engineer'],
  tagline: 'I build clean, responsive and user-friendly websites with creativity and precision.',
  photo: '/rafi-portrait.webp',
  location: 'Mashkanda, Mymensingh, Bangladesh', email: 'rafi70226@gmail.com', phone: '01927062705',
  education: 'Diploma in Computer Science & Technology (6th semester), Mymensingh Government Polytechnic Institute',
  focus: 'Frontend web development',
  about: "Hi, I'm MD. Rafiul Islam — a web developer crafting clean, responsive, and user-friendly websites with creativity and precision. I am a 6th-semester Computer Science & Technology student at Mymensingh Government Polytechnic Institute, Bangladesh. I learned frontend development first — HTML, CSS, Tailwind CSS and JavaScript — and I love turning design ideas into real, interactive websites. Right now I am enrolled in Programming Hero's FDE-Minded Full Stack Engineering Batch 01, learning React, TypeScript, Next.js, Python/FastAPI, PostgreSQL and applied AI, with the goal of becoming a full-stack / AI software engineer. Outside coding, I run AIKO MOTION, a YouTube and Facebook content brand, and I enjoy building small games and creative web projects.",
};
export const socials = {
  github: '#', // TODO: paste your GitHub profile URL
  linkedin: '#', // TODO: paste your LinkedIn profile URL
  youtube: 'https://www.youtube.com/@aikomotion',
  oldSite: old,
};
export const stats = [
  { value: 1, suffix: '+', label: 'year of web development experience' },
  { value: 50, suffix: '+', label: 'projects built' },
  { value: 6, suffix: 'th', label: 'semester CST student' },
  { value: 100, suffix: '%', label: 'responsive design focus' },
];
export const services = [
  ['Web Development', 'I build clean, modern and functional websites using HTML, CSS, Tailwind CSS and JavaScript — from simple landing pages to multi-section websites — with clean code and a smooth user experience.'],
  ['Responsive Design', 'Your website will work perfectly on mobile, tablet and desktop, with flexible layouts and a seamless experience on every screen size.'],
  ['UI/UX Implementation', 'I turn Figma or design ideas into real, interactive websites, focusing on colour harmony, spacing, typography and usability.'],
  ['Clean & Semantic Code', 'Readable, reusable and well-structured code following best practices, so future edits and team collaboration stay easy.'],
  ['Fast Performance', 'I optimise websites by removing unnecessary code and following best practices, so pages load quickly and users stay.'],
  ['Freelance & Collaboration', 'I am open to freelance opportunities and love collaborating. If you have an idea or need a website, I am here to help bring it to life.'],
];
export const skills: Record<string, string[]> = {
  Frontend: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Figma (basic)', 'Netlify'],
  'Currently Learning': ['React', 'TypeScript', 'Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'AI tools'],
};
type Project = { title: string; type: 'Web' | 'Creative'; text: string; tech: string[]; image?: string; link?: string };
export const projects: Project[] = [
  { title: 'DevBoard', type: 'Web', tech: web, image: shot('Dev Board.jpg'), link: 'https://devboard37.netlify.app/', text: 'A clean, user-friendly task management platform to organise and track projects efficiently, focused on productivity, simplicity and effective daily planning.' },
  { title: 'Infra Academy', type: 'Web', tech: web, image: shot('infra.jpg'), link: 'https://infraacademy.netlify.app/', text: 'A modern online learning platform for skill-based courses, with structured course listings, clear pricing, engaging visuals and easy navigation.' },
  { title: 'PH Tube', type: 'Web', tech: web, image: shot('ph tube.jpg'), link: 'https://phtube37.netlify.app/', text: 'A video browsing platform inspired by popular streaming interfaces, with category filtering, dynamic content display and view-based sorting.' },
  { title: 'Cat Meal', type: 'Web', tech: web, image: shot('catmeal.png'), link: 'https://catmeals.netlify.app/', text: 'A premium pet food website focused on healthy, balanced and tasty nutrition for cats of all ages.' },
  { title: 'Tech Verse MPI Club', type: 'Web', tech: web, image: shot('mpi.jpg'), link: 'https://techversempi.netlify.app/', text: 'Website for the Mymensingh Polytechnic Institute Computer Club (TVMPI), a student-led, non-profit, non-political organisation under the Computer Technology Department promoting programming skills, innovation and leadership.' },
  { title: 'Aiko Chatbot', type: 'Web', tech: ['HTML', 'CSS', 'JavaScript'], image: shot('ai Chatbot.jpg'), link: 'https://aiko37.netlify.app/', text: 'A web-based chatbot project with a clean design and interactive messaging interface built with JavaScript, with future plans for smart AI-powered replies.' },
  { title: 'Gravity Flip Runner', type: 'Creative', tech: ['JavaScript', 'HTML5 Canvas'], text: 'A browser game I built where the player flips gravity to dodge obstacles and collect gems, playable with keyboard and touch.' },
  { title: 'AIKO MOTION', type: 'Creative', tech: ['Remotion', 'React', 'AI voice tools'], link: socials.youtube, text: 'My content brand on YouTube and Facebook publishing animated anime-story and documentary-style videos, produced with a script, AI voice and code-based 2D animation workflow.' },
];
export const journey = [
  ['Started learning web development', 'HTML, CSS, Tailwind and JavaScript.'],
  ['Diploma in Computer Science & Technology', 'Currently in 6th semester at Mymensingh Government Polytechnic Institute.'],
  ['Built AIKO MOTION', 'A content brand on YouTube and Facebook.'],
  ['December 2026', "Enrolled in Programming Hero's FDE-Minded Full Stack Engineering Batch 01 to become a full-stack / AI software engineer."],
  ['My goal', 'Finish the course, build real full-stack AI products, and get a software engineer job.'],
];
