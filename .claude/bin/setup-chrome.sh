#!/usr/bin/env bash
# Run once per new Codespace: installs a headless Chrome (Chrome for Testing) and the system
# libraries it needs, for the Chrome DevTools MCP. Takes a minute or two.
set -euo pipefail
DIR="$HOME/.cache/chrome-devtools-mcp"
echo "==> Downloading Chrome for Testing into $DIR"
npx -y @puppeteer/browsers install chrome@stable --path "$DIR"
echo "==> Installing the system libraries Chrome needs"
npx -y playwright install-deps chromium
CHROME=$(ls -d "$DIR"/chrome/linux-*/chrome-linux64/chrome | sort -V | tail -1)
"$CHROME" --headless --no-sandbox --disable-gpu --dump-dom 'data:text/html,<p>chrome-ok</p>' | grep -q chrome-ok \
  && echo "==> Chrome works. Restart Claude (type /exit, then claude) to load the Chrome DevTools tools."
