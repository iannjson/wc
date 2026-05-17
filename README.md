# wc
## Prerequisites
### Install Node.js v24 LTS (using `nvm`):
```bash
nvm install 24
nvm use 24
```

### Install Yarn v4 (using Corepack):
```bash
npm install -g corepack
corepack enable
corepack prepare yarn@4.0.0 --activate
yarn --version
```

### Install the [Code Runner](https://marketplace.visualstudio.com/items?itemName=formulahendry.code-runner) VS Code extension:

1. Open VS Code
2. Go to the Extensions view (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "Code Runner"
4. Click "Install" on the extension by Jun Han

## Usage
### Running `main.js` files
1. Open `main.js` in VS Code
2. You can run the file in any of the following ways:
   - **Quick Icon Button**: Click the "Run Code" play icon button in the top-right corner of the editor
   - **Right-click Menu**: Right-click in the editor and select "Run Code"
   - **Keyboard Shortcut**: Press Ctrl+Alt+N (Windows/Linux) or Cmd+Alt+N (Mac)
3. The output will appear in the Output panel at the bottom of VS Code
