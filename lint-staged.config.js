module.exports = {
  // Type check TypeScript files
  '**/*.(ts|tsx)': () => 'bun tsc --noEmit',

  // Lint & format TypeScript and JavaScript files
  '**/*.(ts|tsx|js|jsx)': (filenames) => [
    `bun eslint --fix ${filenames.join(' ')}`,
    `bun prettier --write ${filenames.join(' ')}`
  ],

  // Format MarkDown and JSON
  '**/*.(md|json)': (filenames) =>
    `bun prettier --write ${filenames.join(' ')}`,
};