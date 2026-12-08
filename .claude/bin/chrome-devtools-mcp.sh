#!/usr/bin/env bash
# Starts the Chrome DevTools MCP with a hidden (headless) Chrome inside this Codespace.
# Never connects to Charles's own Chrome. Usage stats and CrUX lookups (which send page URLs to Google) are off.
CHROME=$(ls -d "$HOME"/.cache/chrome-devtools-mcp/chrome/linux-*/chrome-linux64/chrome 2>/dev/null | sort -V | tail -1)
if [ -z "$CHROME" ]; then
  echo "Chrome isn't installed in this Codespace yet. Run: bash .claude/bin/setup-chrome.sh" >&2
  exit 1
fi
exec npx -y chrome-devtools-mcp@latest --headless --isolated --executablePath="$CHROME" \
  --chrome-arg=--no-sandbox --no-usage-statistics --no-performance-crux
