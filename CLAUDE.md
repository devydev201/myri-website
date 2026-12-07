# MYRI site: working notes for Claude

Next.js 14 (App Router) site for myrimedicalbilling.com, hosted on Netlify. Charles is not a
programmer: explain what you're doing in plain words. Follow "Staging and releases" in README.md:
changes go to `staging` through a pull request, and nothing reaches `main` (live) except a release
Charles asks for.

## Tools set up for this repo

- **react-best-practices** (`.claude/skills/react-best-practices`, from vercel-labs/agent-skills, MIT):
  Vercel's performance rules for React and Next.js. Use it when writing or reviewing pages and
  components, so pages stay fast (it helps Google rankings and Core Web Vitals).
- **Context7 MCP** (`.mcp.json`): current documentation for Next.js 14, React, Framer Motion,
  Recharts, Netlify and the rest. Check it before writing code against a library's API, and ask for
  the Next.js 14 docs specifically, since newer versions changed things.
- **frontend-design** (`.claude/skills/frontend-design`, from anthropics/skills, Apache 2.0): for new pages
  and redesigns, so the site looks intentionally designed rather than generic. Keep MYRI's existing
  colors, logo and tone unless Charles asks for a change.
- **Chrome DevTools MCP** (`.mcp.json` → `.claude/bin/chrome-devtools-mcp.sh`): a hidden Chrome inside the
  Codespace, never Charles's own browser. Use it on the local dev server or a Netlify preview to check
  console errors, page speed (performance traces), forms and mobile layout before a change goes to
  `staging`. If its tools are missing, run `bash .claude/bin/setup-chrome.sh` once, then restart Claude.
- **skill-creator** (`.claude/skills/skill-creator`, from anthropics/skills, Apache 2.0): when Charles
  repeats the same task (blog posts, cold-email drafts, page updates), offer to turn it into a skill.
- Marketing and SEO skills in `.claude/skills` (coreyhaines31/marketingskills) for copy, SEO and offers.
