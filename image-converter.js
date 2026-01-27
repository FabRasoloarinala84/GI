// Script pour convertir une image en base64
const fs = require('fs');
const path = require('path');

console.log('Conversion des images en base64...');

const imgDir = './assets/img';
const outputFile = './image-data.js';

try {
    const files = fs.readdirSync(imgDir);
    const imageData = {};
    
    files.forEach(file => {
        if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
            const filePath = path.join(imgDir, file);
            const imageBuffer = fs.readFileSync(filePath);
            const base64 = imageBuffer.toString('base64');
            const mimeType = file.endsWith('.png') ? 'image/png' : 'image/jpeg';
            
            // Extraire le nom du fichier sans extension
            const nameWithoutExt = path.basename(file, path.extname(file));
            imageData[nameWithoutExt] = `data:${mimeType};base64,${base64}`;
            
            console.log(`✅ Converti: ${file}`);
        }
    });
    
    // Créer le fichier JavaScript
    const jsContent = `// Images en base64 pour contourner les problèmes de chemin
const imageData = ${JSON.stringify(imageData, null, 2)};

function getBase64Image(name) {
    return imageData[name] || null;
}`;
    
    fs.writeFileSync(outputFile, jsContent);
    console.log(`✅ Fichier créé: ${outputFile}`);
    console.log(`📊 ${Object.keys(imageData).length} images converties`);
    
} catch (error) {
    console.error('❌ Erreur:', error);
}
