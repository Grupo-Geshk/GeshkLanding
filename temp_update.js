const fs = require('fs');
let content = fs.readFileSync('src/components/home/Hero.jsx', 'utf8');

// Add import
content = content.replace(
  'import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";',
  'import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";\nimport { WHATSAPP_NUMBER } from "@/config/constants";'
);

// Replace hardcoded URL with template literal
content = content.replace(
  'href="https://wa.me/50763410049?text=Hola%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n"',
  'href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n`}'
);

fs.writeFileSync('src/components/home/Hero.jsx', content);
console.log('Updated Hero.jsx');
