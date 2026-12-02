/**
 * Fetch full git history before the build, if the checkout is shallow.
 *
 * Cloudflare Workers Builds clones shallow and has no setting to change it.
 * With only the newest commit visible, every file looks as if that commit
 * created it, so src/lib/git-dates.js would date every static page and
 * glossary term to the latest push. Copied from RigFloorHQ, where exactly
 * that stamped all 332 sitemap URLs with one date (fixed 2026-11-06).
 *
 * Never fails the build. If the fetch does not work, git-dates.js sees the
 * clone is still shallow and emits no date at all, which is the safe
 * direction to be wrong in.
 */
import { execSync } from 'node:child_process';

function run(cmd, timeout = 180000) {
  return execSync(cmd, { encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

try {
  if (run('git rev-parse --is-shallow-repository') !== 'true') {
    console.log('[unshallow] full history present, nothing to fetch');
  } else {
    run('git fetch --unshallow --quiet');
    const still = run('git rev-parse --is-shallow-repository') === 'true';
    const count = run('git rev-list --count HEAD');
    console.log(`[unshallow] fetched history: ${count} commits, shallow=${still}`);
  }
} catch (err) {
  console.warn(`[unshallow] could not fetch full history (${String(err.message).split('\n')[0]}); dates will be omitted where unknown`);
}
