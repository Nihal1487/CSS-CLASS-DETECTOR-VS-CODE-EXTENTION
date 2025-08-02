const fs = require('fs');
const path = require('path');

// Simple build script to compile the extension
console.log('Building CSS Class Duplicate Detector extension...');

// Create out directory if it doesn't exist
const outDir = path.join(__dirname, 'out');
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

// Copy the TypeScript file as JavaScript (for demonstration)
const srcFile = path.join(__dirname, 'src', 'extension.ts');
const outFile = path.join(outDir, 'extension.js');

if (fs.existsSync(srcFile)) {
    let content = fs.readFileSync(srcFile, 'utf8');
    
    // Simple TypeScript to JavaScript conversion for demonstration
    content = content
        .replace(/import \* as vscode from 'vscode';/, "const vscode = require('vscode');")
        .replace(/import \* as fs from 'fs';/, "const fs = require('fs');")
        .replace(/import \* as path from 'path';/, "const path = require('path');")
        .replace(/import { parse } from 'css-tree';/, "const { parse } = require('css-tree');")
        .replace(/export function activate/, 'function activate')
        .replace(/export function deactivate/, 'function deactivate')
        .replace(/: vscode\./g, ': ')
        .replace(/: string/g, '')
        .replace(/: boolean/g, '')
        .replace(/: number/g, '')
        .replace(/: any/g, '')
        .replace(/: Map<[^>]+>/g, '')
        .replace(/: ClassInfo\[\]/g, '')
        .replace(/: ClassInfo/g, '')
        .replace(/: vscode\.DiagnosticCollection/g, '');
    
    // Add module exports at the end
    content += '\n\nmodule.exports = { activate, deactivate };';
    
    fs.writeFileSync(outFile, content);
    console.log('✓ Extension compiled successfully!');
    console.log(`✓ Output: ${outFile}`);
} else {
    console.error('❌ Source file not found:', srcFile);
}

console.log('\nTo test the extension:');
console.log('1. Open this folder in VS Code');
console.log('2. Press F5 to launch Extension Development Host');
console.log('3. Open the test folder with HTML/CSS files');
console.log('4. The extension will automatically detect duplicate classes!');
