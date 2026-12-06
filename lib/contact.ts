export const TELEGRAM_HANDLE = "@Chevvyxd";
export const TELEGRAM_URL = "https://t.me/Chevvyxd";

export const CONTACT_EMAIL = "paveldounar@gmail.com";

export const GITHUB_USER = "ChevvyOkK";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
export const SITE_CI_URL = `${GITHUB_URL}/portfolio-site/actions/workflows/ci.yml`;

export function repoUrl(repo: string): string {
  return `${GITHUB_URL}/${repo}`;
}
