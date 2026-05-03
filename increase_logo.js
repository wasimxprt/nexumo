const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Increase header logo size from 35px to 55px
    content = content.replace(/style="height: 35px;/g, 'style="height: 55px;');
    
    // Increase footer logo size from 40px to 65px
    content = content.replace(/style="height: 40px;/g, 'style="height: 65px;');
    
    fs.writeFileSync(file, content, 'utf8');
});
console.log('Done increasing logo sizes.');
