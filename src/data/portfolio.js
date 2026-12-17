import portraitImg from '../assets/images/Portrait photograph.png';
import fullBodyImg from '../assets/images/Full-body photograph.png';
import fruitCatcherImg from '../assets/images/Fruit Catcher.jpg';
import mazeExplorerImg from '../assets/images/Maze Explore.JPG';
import planeShooterImg from '../assets/images/Plane Shooter.JPG';
import arrowMazeImg from '../assets/images/Arrow Maze.JPG';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About Me', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'projects', label: 'Projects', index: '05' },
  { id: 'interests', label: 'Interests', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

export const IDENTITY = {
  fullName: 'Muhammad Khawar Raza',
  brand: 'ZARVETH',
  descriptors: [
    'Junior Game Developer',
    'Unity 3D Developer',
    'Computer Science Student',
  ],
  tagline: 'Creating Games. Understanding Security. Shaping Technology.',
  education: {
    degree: 'BS Computer Science (BSCS) — Currently Enrolled',
    institution: 'COMSATS University Islamabad, Abbottabad Campus',
    status: 'First Semester',
  },
  aboutBio:
    "I'm Muhammad Khawar Raza, a first-semester Computer Science student with a strong interest in programming and game development. I enjoy turning ideas into interactive experiences and have built and published several small games. Alongside game development, I'm interested in understanding how technology and software systems work, and I hope to build a future career in cybersecurity.",
  media: {
    portrait: {
      src: portraitImg,
      width: 1024,
      height: 1536,
      alt: 'Portrait illustration of Muhammad Khawar Raza for ZARVETH',
    },
    fullBody: {
      src: fullBodyImg,
      width: 1024,
      height: 1536,
      alt: 'Full-body illustration of Muhammad Khawar Raza for ZARVETH',
    },
  },
};

export const EXPERIENCE_ENTRY = {
  role: 'Co-Founder & Chief Technology Officer (CTO)',
  organization: 'Roshni PK',
  period: 'Since July/August 2024',
  organizationContext:
    'Roshni PK is a transcription organization that produces books and reading materials for visually impaired people.',
  responsibility:
    "Oversees the organization's technology systems as CTO.",
};

export const SKILLS_DATA = {
  main: [
    {
      name: 'Unity 3D',
      level: 'Main Skill',
      summary: 'Core engine used to build 2D and 3D interactive games.',
    },
    {
      name: 'C#',
      level: null,
      summary: 'Primary scripting language for gameplay mechanics and systems.',
    },
  ],
  basic: [
    {
      name: 'Unity Animator',
      level: 'Basic',
      summary: 'Basic familiarity with animation states and rigging workflows.',
    },
    {
      name: 'Unity UI',
      level: 'Basic',
      summary: 'Basic familiarity with menus, HUD elements, and game screens.',
    },
    {
      name: 'Game Physics',
      level: 'Basic',
      summary: 'Basic familiarity with collisions, movement, and rigidbody interactions.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'fruit-catcher',
    index: '01',
    title: 'Fruit Catcher',
    type: '2D PC Game',
    technology: 'Unity and C#',
    description:
      'A 2D game in which fruits spawn from above and the player catches them. Features a fruit-spawning mechanic.',
    liveUrl: 'https://froot-catcher.vercel.app/',
    ctaLabel: 'Play Game',
    aspect: 'landscape',
    screenshot: {
      src: fruitCatcherImg,
      width: 1366,
      height: 768,
      alt: 'Fruit Catcher game start screen showing pixel clouds, Play and Quit buttons, and ZARVETH mark',
    },
  },
  {
    id: 'maze-explorer',
    index: '02',
    title: 'Maze Explorer',
    type: '3D PC Game',
    technology: 'Unity 3D',
    description:
      'A 3D maze exploration game featuring a monster that chases the player, incorporating monster AI and animation/rigging concepts.',
    liveUrl: 'https://maze-xplorer.vercel.app/',
    ctaLabel: 'Play Game',
    aspect: 'landscape',
    screenshot: {
      src: mazeExplorerImg,
      width: 864,
      height: 539,
      alt: 'Maze Explorer 3D horror game menu showing monster character, lantern, Play and Quit buttons',
    },
  },
  {
    id: 'plane-shooter',
    index: '03',
    title: 'Plane Shooter',
    type: '2D Mobile Game',
    technology: 'Unity and C#',
    description:
      'A 2D mobile shooter in which enemies spawn from above and the player shoots them, complete with a coin reward mechanic.',
    liveUrl: 'https://plane-shoooter.vercel.app/',
    ctaLabel: 'Play Game',
    aspect: 'portrait',
    screenshot: {
      src: planeShooterImg,
      width: 342,
      height: 661,
      alt: 'Plane Shooter 2D mobile game start screen with Start and Exit controls',
    },
  },
  {
    id: 'arrow-maze',
    index: '04',
    title: 'Arrow Maze',
    type: 'Puzzle Game',
    technology: 'Vibe-Coded / AI-Assisted Experimental Project',
    isExperimental: true,
    description:
      'An AI-assisted / vibe-coded experimental puzzle project exploring multi-level directional arrow mechanics and clean dark UI.',
    liveUrl: null,
    ctaLabel: null,
    aspect: 'landscape',
    screenshot: {
      src: arrowMazeImg,
      width: 1072,
      height: 608,
      alt: 'Arrow Maze puzzle game menu screen created as an AI-assisted experimental project by ZARVETH',
    },
  },
];

export const INTERESTS = [
  {
    id: 'game-development',
    index: '01',
    title: 'Game Development',
    tag: 'Interactive Systems',
    description:
      'Designing playable mechanics, 2D/3D spaces, and responsive player experiences in Unity.',
  },
  {
    id: 'software-development',
    index: '02',
    title: 'Programming / Software Development',
    tag: 'Core Engineering',
    description:
      'Building a strong Computer Science foundation in logic, software structure, and problem-solving.',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    tag: 'Future Career Direction',
    description:
      'A long-term career interest focused on understanding how software systems work and how they stay resilient and secure.',
  },
];

export const CONTACT = {
  email: 'khawarraza689@gmail.com',
  mailto: 'mailto:khawarraza689@gmail.com',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'muhammad-khawar-raza',
      url: 'https://www.linkedin.com/in/muhammad-khawar-raza/',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'zarveth698',
      url: 'https://github.com/zarveth698',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@the.khawarr',
      url: 'https://www.instagram.com/the.khawarr/',
    },
  ],
};
