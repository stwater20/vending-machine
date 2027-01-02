// Every machine on the corner. Only the one you are looking at is loaded.
import { HOME } from './i18n.js';
export const KINDS = ['drink', 'ice', 'udon', 'gacha', 'omikuji', 'tea', 'pudding', 'flowers'];
export const pathOf = (id) => HOME + (id === 'drink' ? '' : id + '/');
const load = { drink: () => import('./m-drink.js'), ice: () => import('./m-ice.js'), udon: () => import('./m-udon.js'), gacha: () => import('./m-gacha.js'), omikuji: () => import('./m-omikuji.js'), tea: () => import('./m-tea.js'), pudding: () => import('./m-pudding.js'), flowers: () => import('./m-flowers.js') };
export const kindOf = async (id) => (await (load[id] || load.drink)()).default;
