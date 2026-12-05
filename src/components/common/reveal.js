/** Props that make an element fade up as it scrolls into view (see src/clientModules/reveal.js). */
export const reveal = (delayMs = 0) => ({
  'data-reveal': '',
  style: delayMs ? { '--reveal-delay': `${delayMs}ms` } : undefined,
});
