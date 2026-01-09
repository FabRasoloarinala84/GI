// Générateur d'avatars personnalisés pour les personnages Genshin Impact
class AvatarGenerator {
    static generateAvatar(character) {
        const colors = this.getCharacterColors(character.name);
        const elementColor = this.getElementColor(character.element);
        
        return `
            <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <!-- Fond avec dégradé selon l'élément -->
                <defs>
                    <linearGradient id="bg-${character.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${elementColor};stop-opacity:0.8" />
                        <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:0.6" />
                    </linearGradient>
                    <radialGradient id="glow-${character.id}">
                        <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:0.3" />
                        <stop offset="100%" style="stop-color:${colors.primary};stop-opacity:0" />
                    </radialGradient>
                </defs>
                
                <!-- Fond circulaire -->
                <circle cx="40" cy="40" r="38" fill="url(#bg-${character.id})" stroke="${colors.primary}" stroke-width="2"/>
                
                <!-- Effet de brillance -->
                <circle cx="40" cy="40" r="35" fill="url(#glow-${character.id})"/>
                
                <!-- Icône de l'élément -->
                <text x="40" y="25" font-family="Arial" font-size="20" text-anchor="middle" fill="white" opacity="0.9">${character.icon}</text>
                
                <!-- Initiale du personnage -->
                <text x="40" y="50" font-family="Arial, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="white">
                    ${character.name.charAt(0).toUpperCase()}
                </text>
                
                <!-- Étoiles de rareté -->
                ${this.generateStars(character.rarity, character.id)}
                
                <!-- Symbole d'arme -->
                <text x="40" y="70" font-family="Arial" font-size="12" text-anchor="middle" fill="${colors.primary}" opacity="0.8">
                    ${this.getWeaponIcon(character.weapon)}
                </text>
            </svg>
        `;
    }
    
    static getCharacterColors(name) {
        const colorSchemes = {
            // 5 étoiles
            'Diluc': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Jean': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Mona': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Keqing': { primary: '#ffc107', secondary: '#ffd43b' },
            'Qiqi': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Zhongli': { primary: '#6c757d', secondary: '#adb5bd' },
            'Venti': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Albedo': { primary: '#6c757d', secondary: '#adb5bd' },
            'Ganyu': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Xiao': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Klee': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Eula': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Raiden Shogun': { primary: '#ffc107', secondary: '#ffd43b' },
            'Kamisato Ayaka': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Hu Tao': { primary: '#dc3545', secondary: '#ff6b6b' },
            
            // Personnages récents
            'Alhaitham': { primary: '#198754', secondary: '#51cf66' },
            'Nilou': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Cyno': { primary: '#ffc107', secondary: '#ffd43b' },
            'Wanderer': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Lyney': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Wriothesley': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Neuvillette': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Furina': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Navia': { primary: '#6c757d', secondary: '#adb5bd' },
            'Arlecchino': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Clorinde': { primary: '#ffc107', secondary: '#ffd43b' },
            'Mualani': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Kinich': { primary: '#198754', secondary: '#51cf66' },
            'Chasca': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Xilonen': { primary: '#6c757d', secondary: '#adb5bd' },
            'Citlali': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Mavuika': { primary: '#dc3545', secondary: '#ff6b6b' },
            
            // 4 étoiles
            'Bennett': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Fischl': { primary: '#ffc107', secondary: '#ffd43b' },
            'Xingqiu': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Sucrose': { primary: '#0d6efd', secondary: '#74c0fc' },
            'Chongyun': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Noelle': { primary: '#6c757d', secondary: '#adb5bd' },
            'Barbara': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Razor': { primary: '#ffc107', secondary: '#ffd43b' },
            'Amber': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Lisa': { primary: '#ffc107', secondary: '#ffd43b' },
            'Kaeya': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Diona': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Rosaria': { primary: '#17a2b8', secondary: '#66d9e8' },
            'Yelan': { primary: '#0dcaf0', secondary: '#66d9e8' },
            'Kuki Shinobu': { primary: '#ffc107', secondary: '#ffd43b' },
            'Gorou': { primary: '#6c757d', secondary: '#adb5bd' },
            'Yanfei': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Thoma': { primary: '#dc3545', secondary: '#ff6b6b' },
            'Kujou Sara': { primary: '#ffc107', secondary: '#ffd43b' },
            
            // Par défaut
            'default': { primary: '#6c757d', secondary: '#adb5bd' }
        };
        
        return colorSchemes[name] || colorSchemes['default'];
    }
    
    static getElementColor(element) {
        const colors = {
            pyro: '#dc3545',
            hydro: '#0dcaf0',
            electro: '#ffc107',
            dendro: '#198754',
            anemo: '#0d6efd',
            geo: '#6c757d',
            cryo: '#17a2b8'
        };
        return colors[element] || '#6c757d';
    }
    
    static generateStars(rarity, characterId) {
        const stars = rarity === 5 ? 5 : 4;
        let starsSvg = '';
        const startY = 58;
        const spacing = 8;
        const totalWidth = (stars - 1) * spacing;
        const startX = 40 - totalWidth / 2;
        
        for (let i = 0; i < stars; i++) {
            const x = startX + (i * spacing);
            starsSvg += `<text x="${x}" y="${startY}" font-family="Arial" font-size="8" text-anchor="middle" fill="#ffc107">★</text>`;
        }
        
        return starsSvg;
    }
    
    static getWeaponIcon(weapon) {
        const icons = {
            sword: '⚔️',
            claymore: '🗡️',
            polearm: '🔱',
            bow: '🏹',
            catalyst: '🔮'
        };
        return icons[weapon] || '⚔️';
    }
    
    static generateAvatarUrl(character) {
        // Génère un data URL pour l'avatar SVG
        const svg = this.generateAvatar(character);
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
}
