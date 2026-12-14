import type { Motif, Theme, ThemeId } from './types';

/**
 * Creates motifs using the original Figma card exports.
 * @param folder - Theme asset directory.
 * @param entries - File names and accessible labels.
 * @returns The available motifs.
 */
function motifs(folder: ThemeId, entries: [string, string][]): Motif[] {
  return entries.map(([file, name]) => ({ name, symbol: '', image: `./assets/${folder}/${file}.svg` }));
}

export const themes: Record<ThemeId, Theme> = {
  code: {
    id: 'code', name: 'Code vibes theme', backImage: './assets/code/back.svg',
    motifs: motifs('code', [
      ['git', 'Git'],
      ['typescript', 'TypeScript'],
      ['javascript', 'JavaScript'],
      ['html', 'HTML5'],
      ['vscode', 'VS Code'],
      ['css', 'CSS3'],
      ['django', 'Django'],
      ['angular', 'Angular'],
      ['terminal', 'Terminal'],
      ['python', 'Python'],
      ['github', 'GitHub'],
      ['nodejs', 'Node.js'],
      ['bootstrap', 'Bootstrap'],
      ['vue', 'Vue.js'],
      ['react', 'React'],
      ['sass', 'Sass'],
      ['database', 'Database'],
      ['firebase', 'Firebase'],
    ]),
  },
  food: {
    id: 'food', name: 'Foods theme', backImage: './assets/food/back.svg',
    motifs: motifs('food', [
      ['fries', 'Fries'],
      ['pizza', 'Pizza'],
      ['sandwich', 'Sandwich'],
      ['donut', 'Donut'],
      ['sushi', 'Sushi'],
      ['corndog', 'Corn dog'],
      ['burger', 'Burger'],
      ['pretzel', 'Pretzel'],
      ['cupcake', 'Cupcake'],
      ['cake', 'Cake'],
      ['pudding', 'Pudding'],
      ['chocolate', 'Chocolate'],
      ['fried-chicken', 'Fried chicken'],
      ['wrap', 'Wrap'],
      ['taco', 'Taco'],
      ['icecream', 'Ice cream'],
      ['salad', 'Salad'],
      ['macarons', 'Macarons'],
    ]),
  },
};
