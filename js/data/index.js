import start from './start.js';
import numbers from './numbers.js';
import basics from './basics.js';
import life from './life.js';
import real from './real.js';

export const UNITS = [
  { id: 'start', title: 'Start Here', lessons: start },
  { id: 'numbers', title: 'Numbers', lessons: numbers },
  { id: 'basics', title: 'Building Blocks', lessons: basics },
  { id: 'life', title: 'Everyday Life', lessons: life },
  { id: 'real', title: 'Real-Life French', lessons: real },
];

export const LESSONS = [];
export const ITEMS = []; // every vocab item, with id + lessonId
const byId = new Map();

for (const unit of UNITS) {
  for (const lesson of unit.lessons) {
    lesson.unit = unit.title;
    lesson.items = [];
    const seen = new Set();
    for (const section of lesson.sections) {
      for (const item of section.items || []) {
        let id = `${lesson.id}:${item.fr}`;
        while (seen.has(id)) id += '+';
        seen.add(id);
        item.id = id;
        item.lessonId = lesson.id;
        lesson.items.push(item);
        ITEMS.push(item);
        byId.set(id, item);
      }
    }
    LESSONS.push(lesson);
  }
}

export const getLesson = (id) => LESSONS.find((l) => l.id === id);
export const getItem = (id) => byId.get(id);
export const cardItems = (items) => items.filter((it) => !it.nocard);
