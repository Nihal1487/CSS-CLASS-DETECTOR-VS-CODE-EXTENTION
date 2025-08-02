# Installation and Usage Guide

## Prerequisites

- Node.js (version 16 or higher)
- VS Code (version 1.74.0 or higher)
- npm or yarn package manager

## Development Setup

1. **Clone or download the extension files**
2. **Install dependencies:**
   ```bash
   cd css-class-duplicate-detector
   npm install
   ```

3. **Compile the TypeScript code:**
   ```bash
   npm run compile
   ```

4. **Test the extension:**
   - Open the project in VS Code
   - Press `F5` to launch a new Extension Development Host window
   - Open the test folder or any HTML/CSS project
   - The extension will automatically start detecting duplicate classes

## How to Install as a VS Code Extension

### Method 1: Package and Install Locally

1. **Install the VS Code Extension Manager CLI:**
   ```bash
   npm install -g vsce
   ```

2. **Package the extension:**
   ```bash
   vsce package
   ```

3. **Install the generated .vsix file:**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Click the "..." menu and select "Install from VSIX..."
   - Select the generated .vsix file

### Method 2: Development Mode

1. **Copy the extension to VS Code extensions folder:**
   - Windows: `%USERPROFILE%\.vscode\extensions\`
   - macOS: `~/.vscode/extensions/`
   - Linux: `~/.vscode/extensions/`

2. **Restart VS Code**

## Features in Action

### 1. Duplicate Class Detection
When you have the same CSS class defined in multiple files:

**styles.css:**
```css
.header { background: blue; }
```

**components.css:**
```css
.header { background: red; }
```

**HTML usage:**
```html
<div class="header">Content</div>
```
*Shows: "CSS class 'header' is defined in multiple locations: styles.css:1, components.css:1"*

### 2. Missing Class Detection
When you use a class that doesn't exist:

```html
<div class="non-existent-class">Content</div>
```
*Shows: "CSS class 'non-existent-class' not found in project"*

### 3. Real-time Updates
- The extension automatically scans your project when you open it
- Updates warnings as you type in HTML files
- Rescans CSS files when they're modified

## Configuration

Access settings via `File > Preferences > Settings` and search for "CSS Class Duplicate Detector":

- **Enable/Disable**: Toggle the extension on/off
- **Include Patterns**: File patterns to scan for CSS classes (default: `**/*.css`, `**/*.scss`, `**/*.less`)
- **Exclude Patterns**: File patterns to ignore (default: `**/node_modules/**`, `**/dist/**`, `**/build/**`)

## Commands

- **Command Palette** (`Ctrl+Shift+P`):
  - Type "CSS Class Duplicate Detector: Scan Project" to manually trigger a full scan

## Troubleshooting

### Extension Not Working
1. Check that the extension is enabled in VS Code Extensions panel
2. Ensure you have HTML or CSS files open
3. Check the Output panel for any error messages

### Classes Not Being Detected
1. Verify your CSS files match the include patterns in settings
2. Check that CSS files aren't being excluded by exclude patterns
3. Ensure CSS syntax is valid (the extension uses a CSS parser)

### Performance Issues
1. Add more specific exclude patterns to avoid scanning unnecessary files
2. Limit include patterns to only the CSS file types you use
3. Close unused workspace folders

## File Structure

```
css-class-duplicate-detector/
├── src/
│   └── extension.ts          # Main extension logic
├── test/                     # Test files for demonstration
│   ├── styles.css
│   ├── components.css
│   └── index.html
├── .vscode/                  # VS Code configuration
│   ├── launch.json
│   └── tasks.json
├── package.json              # Extension manifest
├── tsconfig.json            # TypeScript configuration
└── README.md                # Documentation
```

## Contributing

1. Fork the repository
2. Make your changes
3. Test thoroughly with the test files provided
4. Submit a pull request

## License

MIT License - feel free to modify and distribute as needed.
