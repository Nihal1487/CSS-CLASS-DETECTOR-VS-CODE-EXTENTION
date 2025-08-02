// Simple test script to validate the CSS class extraction logic
const fs = require('fs');
const path = require('path');

// Simulate the CSS class extraction logic from the extension
function extractClassNames(filePath, content) {
    const cssClasses = new Map();
    
    // Regex to match CSS class selectors (.classname)
    const classRegex = /\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g;
    let match;
    
    while ((match = classRegex.exec(content)) !== null) {
        const className = match[1];
        const matchIndex = match.index;
        
        // Find line and column number
        const beforeMatch = content.substring(0, matchIndex);
        const line = beforeMatch.split('\n').length - 1;
        const column = beforeMatch.length - beforeMatch.lastIndexOf('\n') - 1;
        
        const classInfo = {
            name: className,
            file: filePath,
            line,
            column
        };

        if (!cssClasses.has(className)) {
            cssClasses.set(className, []);
        }
        cssClasses.get(className).push(classInfo);
    }
    
    return cssClasses;
}

// Test with the CSS files
console.log('🧪 Testing CSS Class Duplicate Detector Extension Logic...\n');

// Test styles.css
const stylesPath = path.join(__dirname, 'test', 'styles.css');
const stylesContent = fs.readFileSync(stylesPath, 'utf8');
const stylesClasses = extractClassNames(stylesPath, stylesContent);

console.log('📄 Found classes in styles.css:');
stylesClasses.forEach((infos, className) => {
    console.log(`  .${className} (${infos.length} occurrence${infos.length > 1 ? 's' : ''})`);
    infos.forEach(info => {
        console.log(`    - Line ${info.line + 1}, Column ${info.column + 1}`);
    });
});

// Test components.css
const componentsPath = path.join(__dirname, 'test', 'components.css');
const componentsContent = fs.readFileSync(componentsPath, 'utf8');
const componentsClasses = extractClassNames(componentsPath, componentsContent);

console.log('\n📄 Found classes in components.css:');
componentsClasses.forEach((infos, className) => {
    console.log(`  .${className} (${infos.length} occurrence${infos.length > 1 ? 's' : ''})`);
    infos.forEach(info => {
        console.log(`    - Line ${info.line + 1}, Column ${info.column + 1}`);
    });
});

// Combine and check for duplicates
const allClasses = new Map();

// Add styles.css classes
stylesClasses.forEach((infos, className) => {
    if (!allClasses.has(className)) {
        allClasses.set(className, []);
    }
    allClasses.get(className).push(...infos);
});

// Add components.css classes
componentsClasses.forEach((infos, className) => {
    if (!allClasses.has(className)) {
        allClasses.set(className, []);
    }
    allClasses.get(className).push(...infos);
});

console.log('\n🔍 Duplicate Analysis:');
let duplicatesFound = false;
allClasses.forEach((infos, className) => {
    if (infos.length > 1) {
        duplicatesFound = true;
        console.log(`  ⚠️  .${className} is defined ${infos.length} times:`);
        infos.forEach(info => {
            console.log(`    - ${path.basename(info.file)}:${info.line + 1}`);
        });
    }
});

if (!duplicatesFound) {
    console.log('  ✅ No duplicate classes found!');
}

// Test HTML class validation
const htmlPath = path.join(__dirname, 'test', 'index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

console.log('\n🔍 HTML Class Validation:');
const classRegex = /class\s*=\s*["']([^"']+)["']/gi;
let match;

const usedClasses = new Set();
while ((match = classRegex.exec(htmlContent)) !== null) {
    const classAttribute = match[1];
    const classNames = classAttribute.split(/\s+/).filter(name => name.trim());
    classNames.forEach(className => usedClasses.add(className));
}

console.log('  Classes used in HTML:');
usedClasses.forEach(className => {
    const exists = allClasses.has(className);
    const status = exists ? '✅' : '❌';
    const duplicateInfo = exists && allClasses.get(className).length > 1 ? ' (DUPLICATE)' : '';
    console.log(`    ${status} .${className}${duplicateInfo}`);
});

console.log('\n🎉 Extension logic test completed!');
