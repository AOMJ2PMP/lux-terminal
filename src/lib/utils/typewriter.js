/**
 * Types characters into a reactive setter one by one.
 * @param {(fn: (prev: string) => string) => void} setter - Svelte $state updater
 * @param {string} text
 * @param {number} speed - ms per character
 */
export async function typeInto(setter, text, speed = 45) {
  for (const char of text) {
    setter(prev => prev + char);
    await delay(speed);
  }
}

/**
 * Types a full string into a setter, replacing content.
 */
export async function typeFull(setter, text, speed = 45) {
  setter('');
  await typeInto(setter, text, speed);
}

export const delay = ms => new Promise(r => setTimeout(r, ms));
