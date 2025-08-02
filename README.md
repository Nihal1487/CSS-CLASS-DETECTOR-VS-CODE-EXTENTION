# CSS Class Duplicate Detector

A VS Code extension that helps you maintain clean and efficient CSS by detecting duplicate class names and warning when you use non-existent classes in HTML.

## Features

- **Duplicate Detection**: Warns when CSS classes are defined in multiple locations
- **Missing Class Detection**: Alerts when HTML uses CSS classes that don't exist in the project
- **Real-time Scanning**: Automatically scans your project and updates warnings as you type
- **Configurable**: Customize which files to include/exclude from scanning

## How It Works

1. **Project Scanning**: The extension scans all CSS, SCSS, and LESS files in your project
2. **HTML Validation**: When you write HTML with class attributes, it checks if those classes exist
3. **Duplicate Warnings**: Shows information messages when classes are defined multiple times
4. **Missing Class Warnings**: Shows warning messages when classes are used but not defined

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "CSS Class Duplicate Detector"
4. Click Install

## Configuration

You can configure the extension through VS Code settings:

```json
{
  "cssClassDuplicateDetector.enabled": true,
  "cssClassDuplicateDetector.includePatterns": ["**/*.css", "**/*.scss", "**/*.less"],
  "cssClassDuplicateDetector.excludePatterns": ["**/node_modules/**", "**/dist/**", "**/build/**"]
}
```

## Commands

- `CSS Class Duplicate Detector: Scan Project` - Manually trigger a full project scan

## Example Warnings

### Duplicate Class Warning
```html
<div class="header">Content</div>
```
*Information: CSS class 'header' is defined in multiple locations: styles.css:10, components.css:25*

### Missing Class Warning
```html
<div class="non-existent-class">Content</div>
```
*Warning: CSS class 'non-existent-class' not found in project*

## Development

To set up the development environment:

1. Clone this repository
2. Run `npm install`
3. Open in VS Code
4. Press F5 to run the extension in a new Extension Development Host window

## License

MIT License
