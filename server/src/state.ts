import { hero as baseHero } from './data';
import { Hero } from './types';

let heroState: Hero = JSON.parse(JSON.stringify(baseHero));

export function getHero(): Hero {
  return heroState;
}

export function modifyHero(updater: (current: Hero) => Hero): Hero {
  heroState = updater(heroState);
  return heroState;
}

export function resetHero(): Hero {
  heroState = JSON.parse(JSON.stringify(baseHero));
  return heroState;
}
