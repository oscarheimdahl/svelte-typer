import { cubicOut } from 'svelte/easing';

export function spin(_node: HTMLElement, { duration = 200 }) {
  return {
    duration,
    css: (t: number, u: number) => {
      const eased = cubicOut(t);

      return `
					transform: rotate(${eased * -180 + 180}deg);
					opacity: ${t};`;
    },
  };
}
