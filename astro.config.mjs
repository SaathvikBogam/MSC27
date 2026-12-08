// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo".
// A project site is served at https://<owner>.github.io/<repo>/.
// A repository named <owner>.github.io is served from the domain root.
const [owner, repoFromEnv] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const repo = repoFromEnv || 'msc-2027';
const onGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const userOrOrgSite = repo.endsWith('.github.io');

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: onGitHubActions && !userOrOrgSite ? `/${repo}` : '/',
  trailingSlash: 'always',
});
