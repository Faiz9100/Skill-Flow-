const fs = require('fs');
const path = require('path');

const cssPath = 'c:/Users/DMD/Desktop/Harsh/Skillflow AI Figma/SkillFlow_AI_inc back/src/index.css';

try {
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  const selectors = [
    '.career-page-container',
    '.career-header',
    '.career-badge',
    '.career-title',
    '.career-description',
    '.career-description-highlight'
  ];

  selectors.forEach(selector => {
    // Regex to find selector followed by opening brace
    // Escape dots for regex
    const regex = new RegExp(`${selector.replace('.', '\\.')}\\s*{`, 'g');
    const matches = cssContent.match(regex);
    if (matches && matches.length > 1) {
      console.log(`Duplicate found: ${selector} (Count: ${matches.length})`);
      // Find line numbers
      const lines = cssContent.split('\n');
      lines.forEach((line, index) => {
        if (line.includes(selector) && line.includes('{')) {
          console.log(`  at line ${index + 1}`);
        }
      });
    } else if (matches && matches.length === 1) {
       console.log(`No duplicate for: ${selector}`);
    } else {
       console.log(`Selector not found: ${selector}`);
    }
  });

} catch (err) {
  console.error('Error:', err);
}
