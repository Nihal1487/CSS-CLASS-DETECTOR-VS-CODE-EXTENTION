# CSS Class Duplicate Detector - Demo

## 🎯 Extension Features Demonstration

This extension provides real-time CSS class validation with the following capabilities:

### 1. **Duplicate Class Detection**
When the same CSS class is defined in multiple files, the extension shows an **information message**:

**Example:**
- `test/styles.css` has `.header { background: #333; }`
- `test/styles.css` also has `.header { font-size: 24px; }` (duplicate)
- `test/components.css` has `.button { background: #28a745; }`
- `test/styles.css` also has `.button { background: #007bff; }` (duplicate)

**Result in HTML:**
```html
<div class="header">  <!-- Shows: "CSS class 'header' is defined in multiple locations" -->
<button class="button">  <!-- Shows: "CSS class 'button' is defined in multiple locations" -->
```

### 2. **Missing Class Detection**
When HTML uses a CSS class that doesn't exist anywhere in the project, the extension shows a **warning message**:

**Example:**
```html
<div class="non-existent-class">  <!-- Shows: "CSS class 'non-existent-class' not found in project" -->
<div class="another-missing-class">  <!-- Shows: "CSS class 'another-missing-class' not found in project" -->
```

### 3. **Valid Classes**
Classes that exist and are unique show no warnings:

**Example:**
```html
<div class="container">  <!-- ✓ Valid - exists in styles.css -->
<div class="card">       <!-- ✓ Valid - exists in components.css -->
<div class="sidebar">    <!-- ✓ Valid - exists in components.css -->
```

## 🚀 How to Test

1. **Open VS Code in this directory**
2. **Press F5** to launch Extension Development Host
3. **Open the test folder** in the new window
4. **Open `test/index.html`** - you'll see warnings/info messages for:
   - Missing classes: `non-existent-class`, `another-missing-class`
   - Duplicate classes: `header`, `button`
5. **Try typing new class names** in HTML - get instant feedback!

## ⚙️ Configuration

Access via VS Code Settings (`Ctrl+,`) and search for "CSS Class Duplicate Detector":

- **Enable/Disable**: `cssClassDuplicateDetector.enabled`
- **Include Patterns**: `cssClassDuplicateDetector.includePatterns`
- **Exclude Patterns**: `cssClassDuplicateDetector.excludePatterns`

## 📋 Commands

- **Command Palette** (`Ctrl+Shift+P`):
  - "CSS Class Duplicate Detector: Scan Project" - Manual full scan

## 🎨 Visual Indicators

- **Yellow Squiggly Lines**: Missing CSS classes (warnings)
- **Blue Squiggly Lines**: Duplicate CSS classes (information)
- **Hover Messages**: Detailed information about the issue

## 🔧 Technical Details

- **Languages Supported**: HTML, CSS, SCSS, LESS
- **Real-time**: Updates as you type
- **Performance**: Efficient scanning with configurable patterns
- **Cross-platform**: Works on Windows, macOS, Linux

This extension helps maintain clean, efficient CSS by preventing duplicate class names and catching typos in HTML class attributes!
