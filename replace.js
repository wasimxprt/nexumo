const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace font
    content = content.replace(/family=Inter:/g, 'family=Outfit:');
    
    // Replace header logo (class="logo" without style)
    content = content.replace(
        /<a href="index\.html" class="logo">\s*<i class="fa-solid fa-code logo-icon"><\/i>\s*NEXUMO\s*<\/a>/g,
        '<a href="index.html" class="logo"><img src="images/logo.png" alt="Nexumo Logo" style="height: 35px; border-radius: 4px;"></a>'
    );
    
    // Replace footer logo (class="logo" with style)
    content = content.replace(
        /<a href="index\.html" class="logo" style="margin-bottom: 20px;">\s*<i class="fa-solid fa-code logo-icon"><\/i>\s*NEXUMO\s*<\/a>/g,
        '<a href="index.html" class="logo" style="margin-bottom: 20px;"><img src="images/logo.png" alt="Nexumo Logo" style="height: 40px; border-radius: 4px;"></a>'
    );
    
    fs.writeFileSync(file, content, 'utf8');
});
console.log('Done replacing logos and fonts in HTML files.');
