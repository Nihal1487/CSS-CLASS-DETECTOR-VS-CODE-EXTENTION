import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

interface ClassInfo {
    name: string;
    file: string;
    line: number;
    column: number;
}

export function activate(context: vscode.ExtensionContext) {
    console.log('CSS Class Duplicate Detector is now active!');

    const cssClassManager = new CSSClassManager();
    
    // Register commands
    const scanCommand = vscode.commands.registerCommand('cssClassDuplicateDetector.scanProject', () => {
        cssClassManager.scanProject();
    });

    // Register document change listeners
    const onDidChangeTextDocument = vscode.workspace.onDidChangeTextDocument((event) => {
        if (isRelevantFile(event.document.fileName)) {
            cssClassManager.updateDocument(event.document);
        }
    });

    // Register document open listeners
    const onDidOpenTextDocument = vscode.workspace.onDidOpenTextDocument((document) => {
        if (isRelevantFile(document.fileName)) {
            cssClassManager.updateDocument(document);
        }
    });

    // Initial scan when extension activates
    cssClassManager.scanProject();

    context.subscriptions.push(scanCommand, onDidChangeTextDocument, onDidOpenTextDocument);
}

class CSSClassManager {
    private cssClasses: Map<string, ClassInfo[]> = new Map();
    private diagnosticCollection: vscode.DiagnosticCollection;

    constructor() {
        this.diagnosticCollection = vscode.languages.createDiagnosticCollection('cssClassDuplicateDetector');
    }

    async scanProject() {
        const config = vscode.workspace.getConfiguration('cssClassDuplicateDetector');
        const includePatterns = config.get<string[]>('includePatterns', ['**/*.css', '**/*.scss', '**/*.less']);
        const excludePatterns = config.get<string[]>('excludePatterns', ['**/node_modules/**', '**/dist/**', '**/build/**']);

        this.cssClasses.clear();

        // Find all CSS files
        for (const pattern of includePatterns) {
            const files = await vscode.workspace.findFiles(pattern, `{${excludePatterns.join(',')}}`);
            
            for (const file of files) {
                await this.parseCSSFile(file);
            }
        }

        // Check all open HTML documents
        vscode.workspace.textDocuments.forEach(doc => {
            if (doc.languageId === 'html') {
                this.checkHTMLDocument(doc);
            }
        });

        vscode.window.showInformationMessage(`Scanned ${this.cssClasses.size} unique CSS classes across the project.`);
    }

    async parseCSSFile(fileUri: vscode.Uri) {
        try {
            const content = await vscode.workspace.fs.readFile(fileUri);
            const cssContent = Buffer.from(content).toString('utf8');
            
            this.extractClassNames(fileUri.fsPath, cssContent);
        } catch (error) {
            console.error(`Error parsing CSS file ${fileUri.fsPath}:`, error);
        }
    }

    private extractClassNames(filePath: string, content: string) {
        const lines = content.split('\n');
        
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
            
            const classInfo: ClassInfo = {
                name: className,
                file: filePath,
                line,
                column
            };

            if (!this.cssClasses.has(className)) {
                this.cssClasses.set(className, []);
            }
            this.cssClasses.get(className)!.push(classInfo);
        }
    }

    updateDocument(document: vscode.TextDocument) {
        if (document.languageId === 'html') {
            this.checkHTMLDocument(document);
        } else if (isCSSFile(document.fileName)) {
            this.parseCSSFile(document.uri);
        }
    }

    private checkHTMLDocument(document: vscode.TextDocument) {
        const diagnostics: vscode.Diagnostic[] = [];
        const content = document.getText();
        
        // Regex to find class attributes
        const classRegex = /class\s*=\s*["']([^"']+)["']/gi;
        let match;

        while ((match = classRegex.exec(content)) !== null) {
            const classAttribute = match[1];
            const classNames = classAttribute.split(/\s+/).filter(name => name.trim());
            
            const startPos = document.positionAt(match.index + match[0].indexOf(classAttribute));
            
            let currentOffset = 0;
            for (const className of classNames) {
                const classStart = classAttribute.indexOf(className, currentOffset);
                const classStartPos = document.positionAt(match.index + match[0].indexOf(classAttribute) + classStart);
                const classEndPos = document.positionAt(match.index + match[0].indexOf(classAttribute) + classStart + className.length);
                
                const range = new vscode.Range(classStartPos, classEndPos);
                
                // Check if class exists in CSS
                if (!this.cssClasses.has(className)) {
                    const diagnostic = new vscode.Diagnostic(
                        range,
                        `CSS class '${className}' not found in project`,
                        vscode.DiagnosticSeverity.Warning
                    );
                    diagnostic.code = 'css-class-not-found';
                    diagnostics.push(diagnostic);
                } else {
                    // Check for duplicates
                    const classInfos = this.cssClasses.get(className)!;
                    if (classInfos.length > 1) {
                        const locations = classInfos.map(info => `${path.basename(info.file)}:${info.line + 1}`).join(', ');
                        const diagnostic = new vscode.Diagnostic(
                            range,
                            `CSS class '${className}' is defined in multiple locations: ${locations}`,
                            vscode.DiagnosticSeverity.Information
                        );
                        diagnostic.code = 'css-class-duplicate';
                        diagnostics.push(diagnostic);
                    }
                }
                
                currentOffset = classStart + className.length;
            }
        }

        this.diagnosticCollection.set(document.uri, diagnostics);
    }
}

function isRelevantFile(fileName: string): boolean {
    return isCSSFile(fileName) || isHTMLFile(fileName);
}

function isCSSFile(fileName: string): boolean {
    const ext = path.extname(fileName).toLowerCase();
    return ['.css', '.scss', '.less'].includes(ext);
}

function isHTMLFile(fileName: string): boolean {
    const ext = path.extname(fileName).toLowerCase();
    return ext === '.html';
}

export function deactivate() {
    console.log('CSS Class Duplicate Detector is now deactivated!');
}
