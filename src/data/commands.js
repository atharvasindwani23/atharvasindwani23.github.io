import projects from './projects';
import experience from './experience';

export const contacts = [
  { name: 'github', label: 'GitHub', url: 'https://github.com/atharvasindwani23' },
  { name: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/atharva-sindwani-686b292a7/' },
  { name: 'x', label: 'X', url: 'https://x.com/atharwows' },
  { name: 'email', label: 'Email', url: 'mailto:atharva.sindwani@gmail.com' },
];

export const commands = {
  about: 'Trainer profile',
  projects: 'Browse projects',
  experience: 'Work history',
  skills: 'Skill stats',
  resume: 'Résumé summary',
  contact: 'Get in touch',
  arena: 'Game arena',
  battle: 'Bolt Battle',
  pairs: 'Pixel Pairs',
  caught: 'Collection',
  sound: 'Toggle all sound',
  clear: 'Clear screen',
  help: 'All commands',
};

// Buttons, the D-pad and typed commands all open the same views.
export function executeCommand(input) {
  const [name, ...args] = input.trim().toLowerCase().replace(/^-/, '').split(/\s+/);
  if (name === 'catch' || name === 'games') return { name: 'arena' };
  if (name === 'music') return { name: 'sound' };
  if (Object.hasOwn(commands, name)) return { name };
  if (name === 'project') {
    const target = args.join(' ');
    const index = projects.findIndex(p =>
      [p.id, p.name.toLowerCase(), p.number, '#' + p.number].includes(target)
    );
    if (index !== -1) return { name, index };
    return { name: 'error', message: 'Try -project abode or select an entry from -projects.' };
  }
  if (name === 'exp') {
    const index = Number(args[0]);
    if (Number.isInteger(index) && experience[index]) return { name, index };
    return { name: 'error', message: 'Choose a role from -experience.' };
  }
  return { name: 'error', message: 'Unknown command. Type -help to see available commands.' };
}
