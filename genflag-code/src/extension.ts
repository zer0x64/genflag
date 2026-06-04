import * as vscode from 'vscode';
import * as crypto from 'crypto';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('genflag.generateFlag', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const config = vscode.workspace.getConfiguration('genflag');
        const format = config.get<string>('format', 'flag{{:x}}');
        const length = config.get<number>('length', 16);
        const alphabet = config.get<string>('alphabet', 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');

        editor.edit((editBuilder) => {
            for (const selection of editor.selections) {
                const flag = generateFlag(format, length, alphabet);
                editBuilder.replace(selection, flag);
            }
        });
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}

function generateFlag(format: string, length: number, alphabet: string): string {
    const actualLength = Math.max(1, length);
    const randomBytes = crypto.randomBytes(actualLength);

    const hex = randomBytes.toString('hex');
    const b64 = randomBytes.toString('base64');
    const b64NoPadding = b64.replace(/=/g, '');
    const b64url = b64.replace(/\+/g, '-').replace(/\//g, '_');
    const b64urlNoPadding = b64url.replace(/=/g, '');
    const alphabetString = randomFromAlphabet(randomBytes, alphabet);

    return format
        .replace(/{:x}/g, hex)
        .replace(/{:X}/g, hex.toUpperCase())
        .replace(/{:b64}/g, b64)
        .replace(/{:b64-}/g, b64NoPadding)
        .replace(/{:b64url}/g, b64url)
        .replace(/{:b64url-}/g, b64urlNoPadding)
        .replace(/{:a}/g, alphabetString);
}

function randomFromAlphabet(bytes: Uint8Array, alphabet: string): string {
    if (!alphabet) {
        return '';
    }
    return Array.from(bytes)
        .map((y) => alphabet[Math.floor((y / 256) * alphabet.length)])
        .join('');
}
