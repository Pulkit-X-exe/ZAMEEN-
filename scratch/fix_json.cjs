const fs = require('fs');

function fixJson(filePath) {
    let content = fs.readFileSync(filePath, 'utf8').trim();
    
    // 1. Remove all opening and closing array brackets that are at the start/end of "chunks"
    content = content.replace(/\]\s*,\s*\[/g, ',');
    content = content.replace(/\[\s*\{/g, '{');
    content = content.replace(/\}\s*\]/g, '}');
    
    // 2. Ensure it's wrapped in a single array
    if (!content.startsWith('[')) {
        content = '[' + content;
    }
    if (!content.endsWith(']')) {
        content = content + ']';
    }
    
    // 3. Clean up double commas if any
    content = content.replace(/,\s*,/g, ',');

    fs.writeFileSync(filePath, content);
}

try {
    fixJson('public/api/properties.json');
    fixJson('src/data/properties.json');
    console.log('Fixed JSON files successfully');
} catch (e) {
    console.error('Error fixing JSON:', e);
}
