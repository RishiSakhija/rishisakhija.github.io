import fs from 'node:fs';
import path from 'node:path';

export function hasResume() {
  const filePath = path.join(process.cwd(), 'public', 'Rishi_Sakhija_Resume.pdf');
  return fs.existsSync(filePath);
}