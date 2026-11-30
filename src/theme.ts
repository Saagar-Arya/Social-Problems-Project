import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const sans = 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const serif = '"Source Serif 4", Georgia, "Times New Roman", serif';

/**
 * Editorial palette: warm paper background, near-black ink, one brick-red accent
 * for emphasis, and a muted green reserved for "got a callback" moments.
 */
const config = defineConfig({
  globalCss: {
    body: { bg: 'paper', color: 'ink' },
  },
  theme: {
    tokens: {
      colors: {
        ink: { value: '#1c1917' },
        paper: { value: '#faf7f2' },
        card: { value: '#ffffff' },
        muted: { value: '#6b625a' },
        line: { value: '#e5ddd1' },
        accent: { value: '#b4432b' },
        accentSoft: { value: '#f6e3dc' },
        good: { value: '#2f7d5b' },
        goodSoft: { value: '#dcefe5' },
      },
      fonts: {
        heading: { value: serif },
        body: { value: sans },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
