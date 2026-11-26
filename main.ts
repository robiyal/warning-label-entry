import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WARNING_LABEL = 'WARNING: Will spend 45 minutes reading reviews for a $4 item, then make life-altering decisions on a whim.';

function validateLabel(line: string) {
  if (typeof line !== 'string' || line.length === 0 || line.length > 160) {
    throw new Error('Invalid warning label length (must be 1-160 characters).');
  }
  if (!line.trim()) {
    throw new Error('Warning label cannot be blank or only whitespace.');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('Warning label must be a single line.');
  }
}

validateLabel(WARNING_LABEL);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || 'output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), WARNING_LABEL, 'utf-8');
