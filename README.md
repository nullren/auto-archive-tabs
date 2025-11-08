# Auto Archive Tabs

A minimal Firefox extension that automatically closes tabs that haven't been accessed in 24 hours.

## How it works

- Tracks when you last accessed each tab
- Every 5 minutes, checks for tabs older than 24 hours
- Automatically closes old tabs (except pinned tabs)
- Closed tabs remain in Firefox history (Ctrl+H or Ctrl+Shift+T to restore)

## Development

```bash
# Install dependencies
npm install

# Run in Firefox for testing
npm start

# Build extension package
npm build

# Lint extension
npm run lint
```

## Installation

1. Run `npm run build`
2. In Firefox, go to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Select the generated `.zip` file from `web-ext-artifacts/`

## Features

- Ultra-minimal: ~50 lines of code
- No UI needed (uses Firefox's built-in history)
- Hardcoded 24-hour threshold
- Respects pinned tabs