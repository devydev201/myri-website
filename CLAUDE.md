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
- Marketing and SEO skills in `.claude/skills` (coreyhaines31/marketingskills) for copy, SEO and offers.
