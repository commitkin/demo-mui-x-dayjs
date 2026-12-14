import { createHash } from 'node:crypto';
import { readFileSync, writeSync } from 'node:fs';
import { createRequire } from 'node:module';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

const require = createRequire(import.meta.url);
const log = (line: string) => writeSync(1, line + '\n');
log(`Node ${process.version} ${process.platform} ${process.arch} ICU ${process.versions.icu} tzdata ${process.versions.tz} TZ=${process.env.TZ}`);
log(`dayjs ${require('dayjs/package.json').version}, Vitest ${require('vitest/package.json').version}`);
for (const [name, loaded] of Object.entries({ dayjs, 'dayjs/plugin/timezone.js': timezone, 'dayjs/plugin/utc.js': utc })) {
  const file = require.resolve(name);
  if (require.cache[file]?.exports !== loaded) throw new Error('Unexpected module ' + file);
  log(`SHA256 ${createHash('sha256').update(readFileSync(file)).digest('hex')} ${file}`);
}
