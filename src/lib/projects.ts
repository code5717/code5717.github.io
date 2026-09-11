import { profile, type ProjectEntry, type ProjectGroup } from '../data/profile';

export type ProjectImage = {
  webp: string;
  webpSrcSet: string;
  fallback: string;
  width: number;
  height: number;
};

export type ProjectVisual = 'screenshot' | 'illustration';

export type DisplayProject = ProjectEntry & {
  image?: ProjectImage;
  imageAlt?: string;
  visual: ProjectVisual;
  tags: string[];
};

const PROJECT_IMAGE_SIZE = { width: 960, height: 600 } as const;

const tagKeywords: [string, RegExp][] = [
  ['Computer Vision', /yolo|vision|opencv|debris/i],
  ['Embedded', /embedded|raspberry|esp32|cubesat|gyroscope|adcs/i],
  ['AI Agents', /agent|autonomous/i],
  ['Compilers', /compiler|lexer|parser|tokeniz|ast|language/i],
  ['Systems', /c\+\+|c11|c17|header-only|arraylist/i],
  ['RAG', /rag|retrieval|embedding/i],
  ['HPC', /cuda|hpc|mb\/s/i],
  ['WASM', /wasm|webassembly|arcade/i]
];

type ThumbId = 'cubesat' | 'vibecoding' | 'compiler' | 'arraylist' | 'arcade';

function thumbIdFor(name: string): ThumbId {
  const n = name.toLowerCase();
  if (n.includes('cubesat') || n.includes('debris')) return 'cubesat';
  if (n.includes('programming language') || n.includes('from scratch')) return 'vibecoding';
  if (n.includes('rotate') || n.includes('high performance')) return 'compiler';
  if (n.includes('arraylist')) return 'arraylist';
  if (n.includes('arcade')) return 'arcade';
  throw new Error(`Missing project image for ${name}`);
}

function visualFor(id: ThumbId): ProjectVisual {
  if (id === 'cubesat') return 'illustration';
  if (id === 'arcade') return 'illustration';
  return 'screenshot';
}

export function thumbFor(name: string): ProjectImage {
  const id = thumbIdFor(name);
  return {
    webp: `/imgs/proj-${id}.webp`,
    webpSrcSet: `/imgs/proj-${id}-480.webp 480w, /imgs/proj-${id}.webp 960w`,
    fallback: `/imgs/proj-${id}.jpg`,
    ...PROJECT_IMAGE_SIZE
  };
}

export function tagsFor(project: ProjectEntry): string[] {
  const joined = `${project.summary} ${project.bullets.join(' ')}`;
  const out: string[] = [];
  for (const [label, re] of tagKeywords) {
    if (re.test(joined)) out.push(label);
    if (out.length >= 2) break;
  }
  return out;
}

export function displayPeriod(period: string): string {
  return period.replace(/(\d{4})-(\d{4}|Present)/, '$1–$2');
}

function imageAltFor(id: ThumbId): string {
  switch (id) {
    case 'vibecoding':
      return 'A7 programming language documentation homepage.';
    case 'compiler':
      return 'Rotate programming language documentation table of contents.';
    case 'arraylist':
      return 'Arraylist documentation homepage with quickstart and API reference links.';
    case 'cubesat':
      return 'Illustration of a CubeSat above Earth.';
    case 'arcade':
      return 'Illustration of a bartop arcade console with illuminated controls.';
    default:
      return '';
  }
}

export function toDisplayProject(project: ProjectEntry): DisplayProject {
  const id = thumbIdFor(project.name);
  const visual = visualFor(id);
  return {
    ...project,
    image: thumbFor(project.name),
    imageAlt: imageAltFor(id),
    visual,
    tags: tagsFor(project)
  };
}

export const displayProjects = profile.projects.map(toDisplayProject);

export function projectsIn(group: ProjectGroup): DisplayProject[] {
  return displayProjects.filter((project) => project.group === group);
}
