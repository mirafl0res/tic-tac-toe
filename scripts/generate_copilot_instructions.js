const fs = require('fs');
const path = require('path');

// Simple generator: copies template to .github/copilot-instructions.md and replaces placeholders
const repoRoot = process.cwd();
const templatePath = path.join(repoRoot, '.github', 'copilot-instructions.template.md');
const outPath = path.join(repoRoot, '.github', 'copilot-instructions.md');

function generate() {
  if (!fs.existsSync(templatePath)) {
    console.error('Template not found:', templatePath);
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf8');

  // Minimal replacements - could be extended to read package.json or other files
  const replaced = template
    .replace(/Project purpose\n-.*\n/, `Project purpose\n- ${path.basename(repoRoot)}\n`);

  fs.writeFileSync(outPath, replaced, 'utf8');
  console.log('Generated', outPath);
}

if (require.main === module) generate();

module.exports = { generate };
