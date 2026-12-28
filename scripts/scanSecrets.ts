import fs from 'fs';
import { execSync } from 'child_process';

const SECRET_PATTERNS: Array<[name: string, pattern: RegExp]> = [
  ['service role key', /service_role[_-]key\s*[:=]\s*['"][\w\-.]{20,}['"]/i],
  ['Supabase secret key', /sb_secret_[\w-]{16,}/],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['database address with a password', /postgres(?:ql)?:\/\/[^:\s]+:[^@\s]+@/i],
  ['signed token', /eyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/],
  ['password', /(?:password|passwd|pwd)\s*[:=]\s*['"][^'"]{6,}['"]/i],
  ['API key', /(?:api_key|apikey|secret_key|private_key)\s*[:=]\s*['"][\w-]{20,}['"]/i],
];

/** Looks for credentials in every file that git would publish. Ignored files, such as .env, are left out. */
export function findSecrets(): { filesChecked: number; leaks: string[] } {
  const files = execSync('git ls-files --cached --others --exclude-standard', { encoding: 'utf8' })
    .split('\n')
    .filter((file) => file && fs.existsSync(file) && !file.endsWith('package-lock.json'));

  const leaks = files.flatMap((file) => {
    const content = fs.readFileSync(file, 'utf8');
    return SECRET_PATTERNS.filter(([, pattern]) => pattern.test(content)).map(([name]) => `${name} in ${file}`);
  });
  return { filesChecked: files.length, leaks };
}
