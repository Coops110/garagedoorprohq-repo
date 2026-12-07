// Last-commit dates for sitemap <lastmod>, read from git at build time.
//
// Replaces the build date that static pages and glossary terms used to get:
// every deploy stamped those ~24 URLs as changed that day, the pattern a
// crawler learns to distrust (RigFloorHQ's CLAUDE.md, "Sitemap lastmod comes
// from git"). File mtime is no better, because the build host clones fresh and
// every file has the same checkout time.
//
// If the checkout is shallow (scripts/unshallow.mjs could not fetch history)
// the oldest visible commit would claim to have created every file, so this
// returns null for everything and the sitemap omits lastmod instead of lying.
import { execSync } from 'node:child_process';

let usable = null;
const cache = new Map();

function git(cmd) {
  return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

function gitUsable() {
  if (usable === null) {
    try {
      usable = git('git rev-parse --is-shallow-repository') === 'false';
    } catch {
      usable = false;
    }
  }
  return usable;
}

/** YYYY-MM-DD of the last commit touching `path` (repo-relative), or null. */
export function lastCommitDate(path) {
  if (!gitUsable()) return null;
  if (cache.has(path)) return cache.get(path);
  let date = null;
  try {
    // Commits marked [skip-lastmod] (a cosmetic sweep, e.g. punctuation in
    // comments) do not count as a change to the page.
    date = git(`git log -1 --format=%cs --invert-grep --fixed-strings --grep="[skip-lastmod]" -- "${path}"`) || null;
  } catch { /* not tracked, or git missing: no date rather than a guess */ }
  cache.set(path, date);
  return date;
}
