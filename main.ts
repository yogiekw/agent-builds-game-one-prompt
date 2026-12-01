// Entry program for make.fun's "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800). Node 22, standard
// library only, no network, no wall clock: it copies POST.json from the
// repository root to /output/POST.json, after checking it parses as a JSON
// object carrying a string "url". That is all it has to do.
//
// The post itself is the entry: a 30-second video of an AI coding agent
// building the tiny browser game in game.html ("Asteroid Dodge") from one
// prompt, posted natively on X from @Yogiekw with make.fun / @makefunai and
// the account's play code in its text, ending with make.fun's referral end
// card from the press pack. The house reads the post from X; nothing this
// program writes about the post is scored. The two runs of an entry must
// write the same bytes, and a byte-for-byte copy does.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url"');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POST.json'));
