// Entry for make.fun u-zeroxfive-funniest-autocorrect-fail-ddf82154 (Funniest Autocorrect Fail).
//
// Node 22, standard library only. The program writes the single entry
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line itself is the whole entry: one autocorrect swap turns a
// routine "on my way" into a small disaster. Output is deterministic:
// the same line, the same file, every run.
import { mkdirSync, writeFileSync } from 'node:fs';
const LINE = "Texted \"I'm on my way\" and autocorrect sent \"I'm on my grave.\" She didn't reply. Fair.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n", 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
