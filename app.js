// Mapping des images de personnages
const imageMap = {
    'Diluc': 'Diluc_Icon.png',
    'Jean': 'Jean_Icon.png',
    'Mona': 'Mona_Icon.png',
    'Keqing': 'Keqing_Icon.png',
    'Qiqi': 'Qiqi_Icon.png',
    'Zhongli': 'Zhongli_Icon.png',
    'Venti': 'Venti_Icon.png',
    'Albedo': 'Albedo_Icon.png',
    'Ganyu': 'Ganyu_Icon.png',
    'Xiao': 'Xiao_Icon.png',
    'Klee': 'Klee_Icon.png',
    'Eula': 'Eula_Icon.png',
    'Raiden Shogun': 'Raiden_Shogun_Icon.png',
    'Kamisato Ayaka': 'Kamisato_Ayaka_Icon.png',
    'Hu Tao': 'Hu_Tao_Icon.png',
    'Fischl': 'Fischl_Icon.png',
    'Bennett': 'Bennett_Icon.png',
    'Xingqiu': 'Xingqiu_Icon.png',
    'Chongyun': 'Chongyun_Icon.png',
    'Ningguang': 'Ningguang_Icon.png',
    'Beidou': 'Beidou_Icon.png',
    'Xinyan': 'Xinyan_Icon.png',
    'Diona': 'Diona_Icon.png',
    'Sucrose': 'Sucrose_Icon.png',
    'Rosaria': 'Rosaria_Icon.png',
    'Yanfei': 'Yanfei_Icon.png',
    'Noelle': 'Noelle_Icon.png',
    'Kujou Sara': 'Kujou_Sara_Icon.png',
    'Gorou': 'Gorou_Icon.png',
    'Yelan': 'Yelan_Icon.png',
    'Kuki Shinobu': 'Kuki_Shinobu_Icon.png',
    'Shikanoin Heizou': 'Shikanoin_Heizou_Icon.png',
    'Collei': 'Collei_Icon.png',
    'Tighnari': 'Tighnari_Icon.png',
    'Nahida': 'Nahida_Icon.png',
    'Layla': 'Layla_Icon.png',
    'Wanderer': 'Wanderer_Icon.png',
    'Faruzan': 'Faruzan_Icon.png',
    'Dehya': 'Dehya_Icon.png',
    'Mika': 'Mika_Icon.png',
    'Alhaitham': 'Alhaitham_Icon.png',
    'Yaoyao': 'Yaoyao_Icon.png',
    'Candace': 'Candace_Icon.png',
    'Nilou': 'Nilou_Icon.png',
    'Cyno': 'Cyno_Icon.png',
    'Lyney': 'Lyney_Icon.png',
    'Freminet': 'Freminet_Icon.png',
    'Lynette': 'Lynette_Icon.png',
    'Wriothesley': 'Wriothesley_Icon.png',
    'Neuvillette': 'Neuvillette_Icon.png',
    'Tartaglia': 'Tartaglia_Icon.png',
    'Yoimiya': 'Yoimiya_Icon.png',
    'Arataki Itto': 'Arataki_Itto_Icon.png',
    'Kaedehara Kazuha': 'Kaedehara_Kazuha_Icon.png',
    'Kamisato Ayato': 'Kamisato_Ayato_Icon.png',
    'Sangonomiya Kokomi': 'Sangonomiya_Kokomi_Icon.png',
    'Thoma': 'Thoma_Icon.png',
    'Sayu': 'Sayu_Icon.png',
    'Shenhe': 'Shenhe_Icon.png',
    'Yae Miko': 'Yae_Miko_Icon.png',
    'Yun Jin': 'Yun_Jin_Icon.png',
    'Kaveh': 'Kaveh_Icon.png',
    'Kirara': 'Kirara_Icon.png',
    'Baizhu': 'Baizhu_Icon.png',
    'Dori': 'Dori_Icon.png',
    'Amber': 'Amber_Icon.png',
    'Kaeya': 'Kaeya_Icon.png',
    'Lisa': 'Lisa_Icon.png',
    'Razor': 'Razor_Icon.png',
    'Barbara': 'Barbara_Icon.png',
    'Xiangling': 'Xiangling_Icon.png',
    'Aloy': 'Aloy_Icon.png',
    'Voyager': 'Traveler_Icon.png',
    'Voyager Pyro': 'Traveler_Icon.png',
    'Voyager Hydro': 'Traveler_Icon.png',
    'Voyager Anemo': 'Traveler_Icon.png',
    'Voyager Electro': 'Traveler_Icon.png',
    'Voyager Dendro': 'Traveler_Icon.png',
    'Voyager Geo': 'Traveler_Icon.png',
    'Voyager Cryo': 'Traveler_Icon.png',
    // Personnages avec images PNG existantes
    'Furina': 'Furina_Icon.png',
    'Charlotte': 'Charlotte_Icon.png', // Utiliser PNG si SVG non trouvé
    'Navia': 'Navia_Icon.png', // Utiliser PNG si SVG non trouvé
    'Chevreuse': 'Chevreuse_Icon.png',
    'Arlecchino': 'Arlecchino_Icon.png',
    'Clorinde': 'Clorinde_Icon.png', // Utiliser PNG si SVG non trouvé
    'Sigewinne': 'Sigewinne_Icon.png', // Utiliser PNG si SVG non trouvé
    'Sethos': 'Sethos_Icon.png', // Utiliser PNG si SVG non trouvé
    'Emilie': 'Emilie_Icon.png', // Utiliser PNG si SVG non trouvé
    'Mualani': 'Mualani_Icon.png', // Utiliser PNG si SVG non trouvé
    'Kachina': 'Kachina_Icon.png', // Utiliser PNG si SVG non trouvé
    'Kinich': 'Kinich_Icon.png', // Utiliser PNG si SVG non trouvé
    'Chasca': 'Chasca_Icon.png', // Utiliser PNG si SVG non trouvé
    'Xilonen': 'Xilonen_Icon.png',
    'Ororon': 'Ororon_Icon.png', // Utiliser PNG si SVG non trouvé
    'Citlali': 'Citlali_Icon.png', // Utiliser PNG si SVG non trouvé
    'Lan Yan': 'Lan_Yan_Icon.png', // Utiliser PNG si SVG non trouvé
    'Varesa': 'Varessa_Icon.png',
    'Mavuika': 'Mavuika_Icon.png',
    'Columbina': 'Columbina_Icon.png',
    // Nouveaux personnages
    'Escoffier': 'Escoffier_Icon.png',
    'Nefer': 'Nefer_Icon.png',
    'Ifa': 'Ifa_Icon.png',
    'Iansan': 'Iasan_Icon.png',
    'Jahoda': 'Jahoda_Icon.png',
    'Aino': 'Aino_Icon.png',
    // Personnages manquants
    'Amber Skin 100': 'Amber_Skin_100__Outrider_Icon.png',
    'Barbara Skin Summertime': 'Barbara_Skin_Summertime_Sparkle_Icon.png',
    'Diluc Skin Red Dead': 'Diluc_Skin_Red_Dead_of_Night_Icon.png',
    'Fischl Skin Ein': 'Fischl_Skin_Ein_Immernachtstraum_Icon.png',
    'Jean Skin Gunnhildr': 'Jean_Skin_Gunnhildr_s_Legacy_Icon.png',
    'Jean Skin Sea Breeze': 'Jean_Skin_Sea_Breeze_Dandelion_Icon.png',
    'Kaeya Skin Sailwind': 'Kaeya_Skin_Sailwind_Shadow_Icon.png',
    'Kamisato Ayaka Skin Springbloom': 'Kamisato_Ayaka_Skin_Springbloom_Missive_Icon.png',
    'Keqing Skin Opulent': 'Keqing_Skin_Opulent_Splendor_Icon.png',
    'Klee Skin Blossoming': 'Klee_Skin_Blossoming_Starlight_Icon.png',
    'Lisa Skin Sobriquet': 'Lisa_Skin_A_Sobriquet_Under_Shade_Icon.png',
    'Mona Skin Pact': 'Mona_Skin_Pact_of_Stars_and_Moon_Icon.png',
    'Ningguang Skin Orchid': 'Ningguang_Skin_Orchid_s_Evening_Gown_Icon.png',
    'Rosaria Skin Church': 'Rosaria_Skin_To_the_Church_s_Free_Spirit_Icon.png'
};

// Mapping des images pour les armes
const weaponImageMap = {
    'Aquila Favonia': 'Aquila_Favonia_Icon.png',
    'Skyward Blade': 'Skyward_Blade_Icon.png',
    'Mistsplitter Reforged': 'Mistsplitter_Reforged_Icon.png',
    'Skyward Pride': 'Skyward_Pride_Icon.png',
    'Wolf\'s Gravestone': 'Wolfs_Gravestone_Icon.png',
    'The Unforged': 'The_Unforged_Icon.png',
    'Skyward Harp': 'Skyward_Harp_Icon.png',
    'Amos\' Bow': 'Amos_Bow_Icon.png',
    'Elegy for the End': 'Elegy_for_the_End_Icon.png',
    'Skyward Atlas': 'Skyward_Atlas_Icon.png',
    'Lost Prayer to the Sacred Winds': 'Lost_Prayer_to_the_Sacred_Winds_Icon.png',
    'Memory of Dust': 'Memory_of_Dust_Icon.png',
    'Skyward Spine': 'Skyward_Spine_Icon.png',
    'Primordial Jade Winged-Spear': 'Primordial_Jade_Winged_Spear_Icon.png',
    'Staff of Homa': 'Staff_of_Homa_Icon.png'
};

// Fonction pour obtenir l'image d'un personnage ou d'une arme
function getCharacterImage(item) {
    // Si c'est une arme (pas d'élément mais a un nom d'arme spécifique)
    if (!item.element && weaponImageMap[item.name]) {
        return weaponImageMap[item.name];
    }
    // Sinon, c'est un personnage
    return imageMap[item.name] || null;
}

// Variables globales
let currentRandomTeam = [];
let customTeam = [];
let isSpinning = false;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeCharacterGrid();
    initializeDamageCalculator();
    initializeEventListeners();
    startRoulette();
    initializeWishSimulator();
}

function initializeEventListeners() {
    // Bouton tourniquet
    document.getElementById('spin-btn').addEventListener('click', spinRoulette);
    
    // Recherche de personnages
    document.getElementById('character-search').addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeElement = document.querySelector('[data-element].active').dataset.element;
        filterCharactersWithSearch(activeElement, searchTerm);
    });
    
    // Filtres d'éléments
    document.querySelectorAll('[data-element]').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-element]').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const searchTerm = document.getElementById('character-search').value.toLowerCase();
            filterCharactersWithSearch(this.dataset.element, searchTerm);
        });
    });
    
    // Calculateur de dégâts
    document.getElementById('calculate-damage').addEventListener('click', calculateDamage);
    
    // Changement de personnage dans le calculateur
    document.getElementById('damage-character').addEventListener('change', function() {
        const character = characters.find(c => c.id == this.value);
        if (character) {
            // Réinitialiser les valeurs par défaut selon le personnage
            document.getElementById('base-damage').value = character.baseAtk || 1000;
            document.getElementById('base-damage-multiplier').value = 100;
            
            // Appliquer le bonus de dégâts élémentaires selon l'élément du personnage
            const elementBonuses = {
                'pyro': 'pyro-damage-bonus',
                'hydro': 'hydro-damage-bonus', 
                'dendro': 'dendro-damage-bonus',
                'electro': 'electro-damage-bonus',
                'anemo': 'anemo-damage-bonus',
                'cryo': 'cryo-damage-bonus',
                'geo': 'geo-damage-bonus'
            };
            
            // Mettre à jour le bonus élémentaire correspondant
            const elementBonusId = elementBonuses[character.element];
            if (elementBonusId) {
                document.getElementById('elemental-damage-bonus').value = 0; // Réinitialiser l'ancien champ
            }
            
            // Stats de base selon la rareté
            if (character.rarity === 5) {
                document.getElementById('crit-rate').value = 5;
                document.getElementById('crit-dmg').value = 50;
            } else {
                document.getElementById('crit-rate').value = 5;
                document.getElementById('crit-dmg').value = 50;
            }
        }
    });
}

// Fonctions pour le tourniquet
function startRoulette() {
    const container = document.getElementById('random-characters');
    container.innerHTML = '';
    currentRandomTeam = [];
    
    for (let i = 0; i < 4; i++) {
        const randomChar = getRandomCharacters(1)[0];
        currentRandomTeam.push(randomChar);
        
        const charCard = createCharacterCard(randomChar, true);
        container.appendChild(charCard);
    }
}

function spinRoulette() {
    if (isSpinning) return;
    
    isSpinning = true;
    const spinBtn = document.getElementById('spin-btn');
    spinBtn.disabled = true;
    spinBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> En cours...';
    
    const container = document.getElementById('random-characters');
    
    // Animation de rotation
    let spins = 0;
    const maxSpins = 20;
    
    const spinInterval = setInterval(() => {
        container.innerHTML = '';
        for (let i = 0; i < 4; i++) {
            const randomChar = getRandomCharacters(1)[0];
            const charCard = createCharacterCard(randomChar, true);
            container.appendChild(charCard);
        }
        
        spins++;
        if (spins >= maxSpins) {
            clearInterval(spinInterval);
            finalizeRoulette();
        }
    }, 100);
}

function finalizeRoulette() {
    currentRandomTeam = getRandomCharacters(4);
    const container = document.getElementById('random-characters');
    container.innerHTML = '';
    
    currentRandomTeam.forEach(char => {
        const charCard = createCharacterCard(char, false);
        container.appendChild(charCard);
    });
    
    // Afficher le résultat final
    const resultDiv = document.getElementById('random-result');
    const finalTeamDiv = document.getElementById('final-team');
    finalTeamDiv.innerHTML = '';
    
    currentRandomTeam.forEach(char => {
        const charCard = createCharacterCard(char, false);
        finalTeamDiv.appendChild(charCard);
    });
    
    // Tirer un boss aléatoire selon le type sélectionné
    const bossType = document.getElementById('boss-type').value;
    let randomBoss;
    
    if (bossType === 'world') {
        randomBoss = getRandomBossByType('world');
    } else if (bossType === 'weekly') {
        randomBoss = getRandomBossByType('weekly');
    } else {
        randomBoss = getRandomBoss(); // Tous les boss
    }
    const bossDiv = document.createElement('div');
    bossDiv.className = 'col-12 text-center mt-3';
    bossDiv.innerHTML = `
        <div class="card bg-dark text-white border-danger">
            <div class="card-header bg-danger">
                <h5 class="mb-0">
                    <i class="fas fa-dragon"></i> Boss Aléatoire
                </h5>
            </div>
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <h4 class="text-warning">${randomBoss.name}</h4>
                        <p class="mb-1">
                            <span class="badge bg-primary">Région: ${randomBoss.region}</span>
                            <span class="badge bg-${getElementColor(randomBoss.element)}">Élément: ${randomBoss.element}</span>
                            <span class="badge bg-${randomBoss.difficulty === 'Weekly' ? 'warning' : 'info'}">Difficulté: ${randomBoss.difficulty}</span>
                        </p>
                    </div>
                    <div class="col-md-4">
                        <div class="boss-avatar">
                            <i class="fas fa-dragon fa-3x text-${getElementColor(randomBoss.element)}"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    finalTeamDiv.appendChild(bossDiv);
    
    resultDiv.style.display = 'block';
    
    const spinBtn = document.getElementById('spin-btn');
    spinBtn.disabled = false;
    spinBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Lancer le Tourniquet';
    isSpinning = false;
}

// Fonctions pour la création de team personnalisé
function initializeCharacterGrid() {
    const grid = document.getElementById('character-grid');
    grid.innerHTML = '';
    
    characters.forEach(character => {
        const charCard = createCharacterCard(character, false, true);
        grid.appendChild(charCard);
    });
}

function filterCharacters(element) {
    const searchTerm = document.getElementById('character-search').value.toLowerCase();
    filterCharactersWithSearch(element, searchTerm);
}

function filterCharactersWithSearch(element, searchTerm) {
    const grid = document.getElementById('character-grid');
    grid.innerHTML = '';
    
    let filtered = filterCharactersByElement(element);
    
    // Appliquer le filtre de recherche
    if (searchTerm) {
        filtered = filtered.filter(character => 
            character.name.toLowerCase().includes(searchTerm) ||
            character.element.toLowerCase().includes(searchTerm) ||
            character.weapon.toLowerCase().includes(searchTerm)
        );
    }
    
    filtered.forEach(character => {
        const charCard = createCharacterCard(character, false, true);
        grid.appendChild(charCard);
    });
    
    // Afficher un message si aucun résultat
    if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted">Aucun personnage trouvé pour cette recherche.</div>';
    }
}

function toggleCharacterSelection(characterId) {
    const character = characters.find(c => c.id === characterId);
    const index = customTeam.findIndex(c => c.id === characterId);
    
    if (index > -1) {
        customTeam.splice(index, 1);
    } else if (customTeam.length < 4) {
        customTeam.push(character);
    } else {
        alert('Vous ne pouvez sélectionner que 4 personnages maximum!');
        return;
    }
    
    updateCustomTeamDisplay();
    displayTeamRecommendations(); // Mettre à jour les recommandations
}

function updateCharacterSelection() {
    document.querySelectorAll('.character-card').forEach(card => {
        const charId = parseInt(card.dataset.characterId);
        const isSelected = customTeam.some(c => c.id === charId);
        
        if (isSelected) {
            card.classList.add('selected');
            card.style.border = '3px solid #ffc107';
        } else {
            card.classList.remove('selected');
            card.style.border = '';
        }
    });
}

function updateCustomTeamDisplay() {
    const display = document.getElementById('custom-team-display');
    display.innerHTML = '';
    
    customTeam.forEach(character => {
        const charCard = createCharacterCard(character, false, false, true);
        display.appendChild(charCard);
    });
    
    if (customTeam.length === 0) {
        display.innerHTML = '<p class="text-muted">Aucun personnage sélectionné</p>';
    }
}

// Fonctions pour le calculateur de dégâts avec formules officielles Genshin Impact
function initializeDamageCalculator() {
    const select = document.getElementById('damage-character');
    select.innerHTML = '<option value="">Choisir un personnage</option>';
    
    characters.forEach(character => {
        const option = document.createElement('option');
        option.value = character.id;
        option.textContent = `${character.icon} ${character.name} (${character.element})`;
        select.appendChild(option);
    });
}

function calculateDamage() {
    console.log("Début de calculateDamage");
    
    // Vérification que tous les éléments existent
    const requiredElements = [
        'damage-character', 'character-level', 'enemy-level', 'base-damage',
        'base-damage-multiplier', 'base-damage-bonus', 'crit-rate', 'crit-dmg',
        'enemy-defense-reduction', 'enemy-defense-ignore',
        'general-damage-bonus', 'ability-damage-bonus',
        'damage-taken-multiplier', 'reaction-type', 'elemental-mastery',
        'mastery-bonus', 'reaction-bonus',
        // Éléments élémentaires
        'pyro-damage-bonus', 'pyro-resistance',
        'hydro-damage-bonus', 'hydro-resistance',
        'dendro-damage-bonus', 'dendro-resistance',
        'electro-damage-bonus', 'electro-resistance',
        'anemo-damage-bonus', 'anemo-resistance',
        'cryo-damage-bonus', 'cryo-resistance',
        'geo-damage-bonus', 'geo-resistance',
        'physical-damage-bonus', 'physical-resistance'
    ];
    
    console.log("Vérification des éléments...");
    for (const elementId of requiredElements) {
        const element = document.getElementById(elementId);
        console.log(`Vérification de: ${elementId}`, element ? "✓" : "✗");
        if (!element) {
            console.error(`Élément manquant: ${elementId}`);
            alert(`Erreur: Élément ${elementId} introuvable dans la page`);
            return;
        }
    }
    
    console.log("Récupération du personnage...");
    const characterId = document.getElementById('damage-character').value;
    console.log("characterId:", characterId);
    if (!characterId) {
        alert('Veuillez sélectionner un personnage!');
        return;
    }
    
    const character = characters.find(c => c.id == characterId);
    console.log("character:", character);
    
    // Récupération des valeurs du formulaire avec valeurs par défaut
    console.log("Récupération des valeurs...");
    const charLevel = parseInt(document.getElementById('character-level').value) || 80;
    const enemyLevel = parseInt(document.getElementById('enemy-level').value) || 85;
    const baseDamage = parseFloat(document.getElementById('base-damage').value) || 1000;
    const baseDamageMultiplier = parseFloat(document.getElementById('base-damage-multiplier').value) / 100 || 1;
    const baseDamageBonus = parseFloat(document.getElementById('base-damage-bonus').value) || 0;
    const critRate = parseFloat(document.getElementById('crit-rate').value) / 100 || 0.5;
    const critDmg = parseFloat(document.getElementById('crit-dmg').value) / 100 || 1;
    
    const enemyDefenseReduction = parseFloat(document.getElementById('enemy-defense-reduction').value) / 100 || 0;
    const enemyDefenseIgnore = parseFloat(document.getElementById('enemy-defense-ignore').value) / 100 || 0;
    
    // Récupérer les bonus et résistances élémentaires spécifiques
    const elementalBonuses = {
        pyro: parseFloat(document.getElementById('pyro-damage-bonus').value) / 100 || 0,
        hydro: parseFloat(document.getElementById('hydro-damage-bonus').value) / 100 || 0,
        dendro: parseFloat(document.getElementById('dendro-damage-bonus').value) / 100 || 0,
        electro: parseFloat(document.getElementById('electro-damage-bonus').value) / 100 || 0,
        anemo: parseFloat(document.getElementById('anemo-damage-bonus').value) / 100 || 0,
        cryo: parseFloat(document.getElementById('cryo-damage-bonus').value) / 100 || 0,
        geo: parseFloat(document.getElementById('geo-damage-bonus').value) / 100 || 0,
        physical: parseFloat(document.getElementById('physical-damage-bonus').value) / 100 || 0
    };
    
    const elementalResistances = {
        pyro: parseFloat(document.getElementById('pyro-resistance').value) / 100 || 0,
        hydro: parseFloat(document.getElementById('hydro-resistance').value) / 100 || 0,
        dendro: parseFloat(document.getElementById('dendro-resistance').value) / 100 || 0,
        electro: parseFloat(document.getElementById('electro-resistance').value) / 100 || 0,
        anemo: parseFloat(document.getElementById('anemo-resistance').value) / 100 || 0,
        cryo: parseFloat(document.getElementById('cryo-resistance').value) / 100 || 0,
        geo: parseFloat(document.getElementById('geo-resistance').value) / 100 || 0,
        physical: parseFloat(document.getElementById('physical-resistance').value) / 100 || 0
    };
    
    // Utiliser le bonus élémentaire du personnage sélectionné
    const characterElementalBonus = elementalBonuses[character.element] || 0;
    const characterElementalResistance = elementalResistances[character.element] || 0;
    
    const generalDamageBonus = parseFloat(document.getElementById('general-damage-bonus').value) / 100 || 0;
    const abilityDamageBonus = parseFloat(document.getElementById('ability-damage-bonus').value) / 100 || 0;
    const damageTakenMultiplier = parseFloat(document.getElementById('damage-taken-multiplier').value) / 100 || 0;
    
    const reactionType = document.getElementById('reaction-type').value || 'none';
    const elementalMastery = parseFloat(document.getElementById('elemental-mastery').value) || 0;
    const masteryBonus = parseFloat(document.getElementById('mastery-bonus').value) / 100 || 0;
    const reactionBonus = parseFloat(document.getElementById('reaction-bonus').value) / 100 || 0;
    
    console.log("Toutes les valeurs récupérées, début du calcul...");
    
    // FORMULE 1: DGT de base
    const baseAttackDamage = (baseDamage * baseDamageMultiplier) + baseDamageBonus;
    
    // FORMULE 4: Multiplicateur DÉF ennemi
    const defenseMultiplier = (charLevel + 100) / [
        (charLevel + 100) + 
        (enemyLevel + 100) * 
        (1 - enemyDefenseReduction) * 
        (1 - enemyDefenseIgnore)
    ];
    
    // FORMULE 3: Bonus ME
    const masteryBonusValue = (elementalMastery * 5) / (elementalMastery + 1200);
    
    // FORMULE 2: Bonus DGT de Réaction d'addition
    let reactionAdditiveBonus = 0;
    let reactionMultiplier = 1;
    let reactionName = "Aucune";
    
    if (reactionType === 'spread' || reactionType === 'aggravate') {
        reactionName = reactionType === 'spread' ? 'Propagation' : 'Suractivation';
        reactionAdditiveBonus = charLevel * getReactionMultiplier(reactionType) * 
            (1 + masteryBonusValue + masteryBonus + reactionBonus);
    }
    
    // Réactions d'amplification
    if (reactionType === 'vaporize' || reactionType === 'melt') {
        reactionName = reactionType === 'vaporize' ? 'Évaporation' : 'Fonte';
        reactionMultiplier = getAmplificationMultiplier(reactionType, character.element);
    }
    
    // FORMULE 5: Multiplicateur DGT Bonus (utilise le bonus élémentaire du personnage)
    const damageBonusMultiplier = [
        (1 + generalDamageBonus + characterElementalBonus + abilityDamageBonus + damageTakenMultiplier)
    ] * reactionMultiplier;
    
    // FORMULE 6: Multiplicateur CRIT
    const critMultiplier = 1 + critDmg;
    
    // Calcul du multiplicateur final
    const finalMultiplier = damageBonusMultiplier * critMultiplier;
    
    // FORMULE 7: Multiplicateur Bonus ME (pour certaines réactions)
    let masteryBonusMultiplier = 1;
    if (reactionType === 'bloom' || reactionType === 'hyperbloom' || reactionType === 'burgeon') {
        masteryBonusMultiplier = 1 + ((elementalMastery * 16) / (elementalMastery + 2000));
    }
    
    // Calcul de la résistance (utilise la résistance élémentaire du personnage)
    let resistanceMultiplier = 1 - characterElementalResistance;
    if (characterElementalResistance < 0) {
        resistanceMultiplier = 1 - characterElementalResistance / 2;
    } else if (characterElementalResistance > 0.75) {
        resistanceMultiplier = 1 / (1 + 4 * characterElementalResistance);
    }
    
    // Calcul final des dégâts
    const damageWithReaction = baseAttackDamage + reactionAdditiveBonus;
    const damageAfterDefense = damageWithReaction * defenseMultiplier;
    const damageAfterResistance = damageAfterDefense * resistanceMultiplier;
    const damageAfterBonus = damageAfterResistance * damageBonusMultiplier * masteryBonusMultiplier;
    
    const normalDamage = Math.round(damageAfterBonus);
    const criticalDamage = Math.round(damageAfterBonus * critMultiplier);
    const averageDamage = Math.round(normalDamage * (1 - critRate) + criticalDamage * critRate);
    
    // Génération de recommandations d'artefacts
    const recommendations = generateArtifactRecommendations({
        character,
        currentStats: {
            critRate: critRate * 100,
            critDmg: critDmg * 100,
            elementalMastery,
            elementalDamageBonus: characterElementalBonus * 100
        },
        reactionType
    });
    
    // Affichage des résultats détaillés
    displayDetailedDamageCalculation({
        character,
        charLevel,
        enemyLevel,
        baseDamage,
        baseDamageMultiplier,
        baseDamageBonus,
        critRate,
        critDmg,
        enemyDefenseReduction,
        enemyDefenseIgnore,
        enemyResistance: characterElementalResistance,
        generalDamageBonus,
        elementalDamageBonus: characterElementalBonus,
        abilityDamageBonus,
        damageTakenMultiplier,
        reactionType,
        reactionName,
        elementalMastery,
        masteryBonus,
        reactionBonus,
        elementalBonuses,
        elementalResistances,
        baseAttackDamage,
        defenseMultiplier,
        masteryBonusValue,
        reactionAdditiveBonus,
        reactionMultiplier,
        damageBonusMultiplier,
        critMultiplier,
        resistanceMultiplier,
        masteryBonusMultiplier,
        normalDamage,
        criticalDamage,
        averageDamage,
        recommendations
    });
}

function getReactionMultiplier(reactionType) {
    const multipliers = {
        spread: 1.25,
        aggravate: 1.25
    };
    return multipliers[reactionType] || 1;
}

function getAmplificationMultiplier(reactionType, characterElement) {
    // Évaporation: Hydro sur Pyro = 2.0, Pyro sur Hydro = 1.5
    // Fonte: Pyro sur Cryo = 2.0, Cryo sur Pyro = 1.5
    if (reactionType === 'vaporize') {
        return characterElement === 'hydro' ? 2.0 : 1.5;
    } else if (reactionType === 'melt') {
        return characterElement === 'pyro' ? 2.0 : 1.5;
    }
    return 1;
}

function generateArtifactRecommendations(data) {
    const recommendations = [];
    const { critRate, critDmg, elementalMastery, elementalDamageBonus } = data.currentStats;
    
    // Recommandations CRIT Rate/CRIT DMG
    if (critRate < 70) {
        recommendations.push({
            type: 'crit-rate',
            priority: 'high',
            message: `Augmenter le Taux CRIT à 70%+ (actuel: ${critRate.toFixed(1)}%)`,
            suggestion: 'Viser 4-5 sous-stats CRIT Rate sur les artéfacts'
        });
    }
    
    if (critDmg < 150) {
        recommendations.push({
            type: 'crit-dmg',
            priority: critDmg < 120 ? 'high' : 'medium',
            message: `Augmenter les DGT CRIT à 150%+ (actuel: ${critDmg.toFixed(1)}%)`,
            suggestion: 'Viser 4-5 sous-stats DGT CRIT sur les artéfacts'
        });
    }
    
    // Recommandations ME
    if (data.reactionType !== 'none' && elementalMastery < 200) {
        recommendations.push({
            type: 'mastery',
            priority: 'medium',
            message: `Augmenter la Maîtrise Élémentaire à 200+ (actuel: ${elementalMastery})`,
            suggestion: 'Cupule ME ou 2-4 sous-stats ME recommandées'
        });
    }
    
    // Recommandations Bonus DGT Élémentaires
    if (elementalDamageBonus < 40) {
        recommendations.push({
            type: 'elemental-bonus',
            priority: 'medium',
            message: `Augmenter le Bonus DGT Élémentaires à 40%+ (actuel: ${elementalDamageBonus.toFixed(1)}%)`,
            suggestion: 'Cupule élémentaire + 2 pièces set élémentaires'
        });
    }
    
    // Ratio CRIT Rate/CRIT DMG
    const ratio = critDmg / critRate;
    if (ratio < 2) {
        recommendations.push({
            type: 'ratio',
            priority: 'low',
            message: `Ratio CRIT Rate/CRIT DMG déséquilibré (${ratio.toFixed(2)})`,
            suggestion: 'Viser un ratio de 1:2 (70% CRIT Rate / 140% CRIT DMG)'
        });
    }
    
    return recommendations.sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
}

function displayDetailedDamageCalculation(calc) {
    // Affichage des dégâts finaux
    document.getElementById('normal-damage').textContent = calc.normalDamage.toLocaleString();
    document.getElementById('crit-damage').textContent = calc.criticalDamage.toLocaleString();
    document.getElementById('avg-damage').textContent = calc.averageDamage.toLocaleString();
    
    // Création du panneau de détails avec formules officielles
    const detailsHtml = `
        <div class="card bg-dark mt-3">
            <div class="card-header">
                <h6 class="mb-0"><i class="fas fa-calculator"></i> Calcul de Dégâts Officiel Genshin Impact</h6>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-6">
                        <h6 class="text-info">Personnage & Stats</h6>
                        <ul class="list-unstyled">
                            <li><strong>${calc.character.name}</strong> (${calc.character.element})</li>
                            <li>Niveau: ${calc.charLevel}</li>
                            <li>DGT de base: ${calc.baseDamage.toLocaleString()}</li>
                            <li>Taux CRIT: ${(calc.critRate * 100).toFixed(1)}%</li>
                            <li>DGT CRIT: ${(calc.critDmg * 100).toFixed(1)}%</li>
                            <li>Maîtrise Élémentaire: ${calc.elementalMastery}</li>
                        </ul>
                    </div>
                    <div class="col-md-6">
                        <h6 class="text-warning">Ennemi & Combat</h6>
                        <ul class="list-unstyled">
                            <li>Niveau ennemi: ${calc.enemyLevel}</li>
                            <li>RÉS ${calc.character.element}: ${(calc.enemyResistance * 100).toFixed(1)}%</li>
                            <li>DÉF réduite: ${(calc.enemyDefenseReduction * 100).toFixed(1)}%</li>
                            <li>DÉF ignorée: ${(calc.enemyDefenseIgnore * 100).toFixed(1)}%</li>
                            <li>Réaction: ${calc.reactionName}</li>
                        </ul>
                    </div>
                </div>
                
                <hr class="my-3">
                
                <h6 class="text-success">📊 Bonus Élémentaires Utilisés</h6>
                <div class="row">
                    ${Object.entries(calc.elementalBonuses).map(([element, bonus]) => `
                        <div class="col-md-3 col-6 mb-2">
                            <div class="card bg-dark border-secondary">
                                <div class="card-body py-2 px-2">
                                    <small class="text-muted">${element.toUpperCase()}</small>
                                    <div class="fw-bold ${(bonus > 0 ? 'text-success' : 'text-muted')}">${(bonus * 100).toFixed(1)}%</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <hr class="my-3">
                
                <h6 class="text-success">📋 Formules de Calcul Officielles</h6>
                <div class="calculation-steps">
                    <div class="step mb-3">
                        <strong>FORMULE 1 - DGT de base:</strong><br>
                        <code>[DGT de base × Multiplicateur] + Bonus additifs</code><br>
                        <span class="text-info">[${calc.baseDamage} × ${(calc.baseDamageMultiplier * 100).toFixed(1)}%] + ${calc.baseDamageBonus} = ${calc.baseAttackDamage.toLocaleString()}</span>
                    </div>
                    
                    <div class="step mb-3">
                        <strong>FORMULE 4 - Multiplicateur DÉF ennemi:</strong><br>
                        <code>[NIV perso + 100] / ([NIV perso + 100] + [NIV ennemi + 100] × (100% - DÉF réduite) × (100% - DÉF ignorée))</code><br>
                        <span class="text-info">[${calc.charLevel + 100}] / ([${calc.charLevel + 100}] + [${calc.enemyLevel + 100}] × ${(1 - calc.enemyDefenseReduction) * 100}% × ${(1 - calc.enemyDefenseIgnore) * 100}%) = ${(calc.defenseMultiplier * 100).toFixed(2)}%</span>
                    </div>
                    
                    <div class="step mb-3">
                        <strong>FORMULE 3 - Bonus ME:</strong><br>
                        <code>(ME × 5) / (ME + 1200)</code><br>
                        <span class="text-info">(${calc.elementalMastery} × 5) / (${calc.elementalMastery} + 1200) = ${(calc.masteryBonusValue * 100).toFixed(2)}%</span>
                    </div>
                    
                    ${calc.reactionAdditiveBonus > 0 ? `
                    <div class="step mb-3">
                        <strong>FORMULE 2 - Bonus DGT Réaction d'addition:</strong><br>
                        <code>NIV perso × Multiplicateur Réaction × (100% + Bonus ME + Bonus Réaction)</code><br>
                        <span class="text-warning">${calc.charLevel} × ${getReactionMultiplier(calc.reactionType)} × (100% + ${(calc.masteryBonusValue * 100).toFixed(2)}% + ${(calc.masteryBonus * 100).toFixed(1)}% + ${(calc.reactionBonus * 100).toFixed(1)}%) = ${calc.reactionAdditiveBonus.toLocaleString()}</span>
                    </div>
                    ` : ''}
                    
                    <div class="step mb-3">
                        <strong>FORMULE 5 - Multiplicateur DGT Bonus:</strong><br>
                        <code>(100% + Bonus généraux + Bonus élémentaires ${calc.character.element} + Bonus capacité + Multiplicateur DGT subis) × Bonus Réaction amplification</code><br>
                        <span class="text-info">(100% + ${(calc.generalDamageBonus * 100).toFixed(1)}% + ${(calc.elementalDamageBonus * 100).toFixed(1)}% + ${(calc.abilityDamageBonus * 100).toFixed(1)}% + ${(calc.damageTakenMultiplier * 100).toFixed(1)}%) × ${calc.reactionMultiplier.toFixed(2)} = ${(calc.damageBonusMultiplier * 100).toFixed(2)}%</span>
                    </div>
                    
                    <div class="step mb-3">
                        <strong>FORMULE 6 - Multiplicateur CRIT:</strong><br>
                        <code>100% + DGT CRIT</code><br>
                        <span class="text-warning">100% + ${(calc.critDmg * 100).toFixed(1)}% = ${(calc.critMultiplier * 100).toFixed(1)}%</span>
                    </div>
                    
                    ${calc.masteryBonusMultiplier > 1 ? `
                    <div class="step mb-3">
                        <strong>FORMULE 7 - Multiplicateur Bonus ME:</strong><br>
                        <code>1 + (ME × 16) / (ME + 2000)</code><br>
                        <span class="text-info">1 + (${calc.elementalMastery} × 16) / (${calc.elementalMastery} + 2000) = ${(calc.masteryBonusMultiplier * 100).toFixed(2)}%</span>
                    </div>
                    ` : ''}
                    
                    <div class="step mb-3">
                        <strong>🎯 CALCUL FINAL:</strong><br>
                        <code>DGT = [DGT base + Bonus réaction] × Multiplicateur DÉF × Multiplicateur RÉS ${calc.character.element} × Multiplicateur DGT Bonus × Multiplicateur CRIT</code><br>
                        <span class="text-success">[${calc.baseAttackDamage.toLocaleString()} + ${calc.reactionAdditiveBonus.toLocaleString()}] × ${(calc.defenseMultiplier * 100).toFixed(2)}% × ${(calc.resistanceMultiplier * 100).toFixed(2)}% × ${(calc.damageBonusMultiplier * 100).toFixed(2)}% × ${calc.critMultiplier.toFixed(2)}</span>
                    </div>
                </div>
                
                <hr class="my-3">
                
                <div class="row text-center">
                    <div class="col-md-4">
                        <h6 class="text-info">Dégâts Normaux</h6>
                        <h4>${calc.normalDamage.toLocaleString()}</h4>
                    </div>
                    <div class="col-md-4">
                        <h6 class="text-warning">Dégâts Critiques</h6>
                        <h4>${calc.criticalDamage.toLocaleString()}</h4>
                    </div>
                    <div class="col-md-4">
                        <h6 class="text-success">Dégâts Moyens</h6>
                        <h4>${calc.averageDamage.toLocaleString()}</h4>
                    </div>
                </div>
            </div>
        </div>
        
        ${generateRecommendationsHTML(calc.recommendations)}
    `;
    
    // Mettre à jour le conteneur de détails
    let detailsContainer = document.getElementById('damage-details');
    if (!detailsContainer) {
        detailsContainer = document.createElement('div');
        detailsContainer.id = 'damage-details';
        document.getElementById('damage-result').appendChild(detailsContainer);
    }
    detailsContainer.innerHTML = detailsHtml;
    
    document.getElementById('damage-result').style.display = 'block';
}

function generateRecommendationsHTML(recommendations) {
    if (recommendations.length === 0) {
        return `
        <div class="card bg-dark mt-3">
            <div class="card-header">
                <h6 class="mb-0"><i class="fas fa-gem"></i> Recommandations d'Artefacts</h6>
            </div>
            <div class="card-body text-center">
                <p class="text-success mb-0">🎉 Vos stats sont bien optimisées!</p>
            </div>
        </div>
        `;
    }
    
    const recommendationsHTML = recommendations.map(rec => {
        const priorityColor = {
            high: 'danger',
            medium: 'warning', 
            low: 'info'
        }[rec.priority];
        
        const priorityIcon = {
            high: '🔴',
            medium: '🟡',
            low: '🔵'
        }[rec.priority];
        
        return `
        <div class="alert alert-${priorityColor} alert-sm mb-2">
            <strong>${priorityIcon} ${rec.message}</strong><br>
            <small>${rec.suggestion}</small>
        </div>
        `;
    }).join('');
    
    return `
    <div class="card bg-dark mt-3">
        <div class="card-header">
            <h6 class="mb-0"><i class="fas fa-gem"></i> Recommandations d'Artefacts</h6>
        </div>
        <div class="card-body">
            ${recommendationsHTML}
        </div>
    </div>
    `;
}

function getSkillTypeName(skillType) {
    const names = {
        normal: 'Attaque normale',
        charged: 'Attaque chargée',
        skill: 'Compétence élémentaire',
        burst: 'Déchaînement élémentaire'
    };
    return names[skillType] || skillType;
}

// Fonctions utilitaires pour créer des cartes de personnages
function createCharacterCard(character, isSpinning = false, isSelectable = false, showRemove = false) {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-3';
    
    const card = document.createElement('div');
    card.className = 'character-card card bg-dark text-white h-100';
    card.dataset.characterId = character.id;
    
    if (isSpinning) {
        card.style.animation = 'spin 0.1s linear';
    }
    
    // Fonctions inline pour éviter les problèmes de scope
    const getElementColor = (element) => {
        const colors = {
            pyro: '#dc3545',
            hydro: '#0dcaf0',
            electro: '#ffc107',
            dendro: '#198754',
            anemo: '#0d6efd',
            geo: '#6c757d',
            cryo: '#17a2b8'
        };
        return colors[element] || '#ffffff';
    };
    
    const getRarityColor = (rarity) => {
        return rarity === 5 ? '#ffc107' : '#6c757d';
    };
    
    const elementColor = getElementColor(character.element);
    const rarityColor = getRarityColor(character.rarity);
    const characterImage = getCharacterImage(character);
    
    
    // Créer l'élément image directement
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'character-avatar mb-2';
    avatarDiv.style.width = '80px';
    avatarDiv.style.height = '80px';
    avatarDiv.style.borderRadius = '50%';
    avatarDiv.style.overflow = 'hidden';
    avatarDiv.style.margin = '0 auto';
    avatarDiv.style.border = `2px solid ${rarityColor}`;
    avatarDiv.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
    
    if (characterImage) {
        const img = document.createElement('img');
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.src = `./assets/img/${characterImage}`;
        img.alt = character.name;
        
        img.onload = () => {
            avatarDiv.appendChild(img);
        };
        
        img.onerror = () => {
            console.log(`❌ Erreur image: ${character.name} - ${characterImage}`);
            avatarDiv.innerHTML = `<span style="font-size: 24px; font-weight: bold; color: white;">${character.name.charAt(0).toUpperCase()}</span>`;
        };
    } else {
        avatarDiv.innerHTML = `<span style="font-size: 24px; font-weight: bold; color: white;">${character.name.charAt(0).toUpperCase()}</span>`;
    }
    
    // Construire la carte avec DOM manipulation
    const cardBody = document.createElement('div');
    cardBody.className = 'card-body text-center';
    
    const title = document.createElement('h6');
    title.className = 'card-title mb-1';
    title.textContent = character.name;
    
    const details = document.createElement('div');
    details.className = 'character-details';
    details.innerHTML = `
        <span class="badge" style="background-color: ${elementColor}">${character.element}</span>
        <span class="badge ms-1" style="background-color: ${rarityColor}">⭐ ${character.rarity}</span>
    `;
    
    const weapon = document.createElement('small');
    weapon.className = 'text-muted';
    weapon.textContent = character.weapon;
    
    cardBody.appendChild(avatarDiv);
    cardBody.appendChild(title);
    cardBody.appendChild(details);
    cardBody.appendChild(weapon);
    
    if (showRemove) {
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-sm btn-danger mt-2';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.onclick = () => removeFromCustomTeam(character.id);
        cardBody.appendChild(removeBtn);
    }
    
    card.appendChild(cardBody);
    
    if (isSelectable) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => toggleCharacterSelection(character.id));
    }
    
    col.appendChild(card);
    return col;
}

function removeFromCustomTeam(characterId) {
    const index = customTeam.findIndex(c => c.id === characterId);
    if (index > -1) {
        customTeam.splice(index, 1);
        updateCustomTeamDisplay();
        updateCharacterSelection();
    }
}

// Styles CSS additionnels
const style = document.createElement('style');
style.textContent = `
    .bg-gradient {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .character-card {
        transition: transform 0.2s, box-shadow 0.2s;
        border: 2px solid transparent;
    }
    
    .character-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    
    .character-card.selected {
        border-color: #ffc107 !important;
        box-shadow: 0 0 15px rgba(255, 193, 7, 0.5);
    }
    
    @keyframes spin {
        0% { transform: rotateY(0deg); }
        100% { transform: rotateY(360deg); }
    }
    
    .roulette-container {
        min-height: 200px;
    }
    
    .nav-pills .nav-link.active {
        background-color: #764ba2;
    }
    
    .card {
        border: 1px solid rgba(255,255,255,0.1);
    }
    
    .btn-outline-light:hover {
        background-color: rgba(255,255,255,0.1);
    }
    
    .form-control, .form-select {
        background-color: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.2);
        color: white;
    }
    
    .form-control:focus, .form-select:focus {
        background-color: rgba(255,255,255,0.15);
        border-color: #764ba2;
        color: white;
        box-shadow: 0 0 0 0.25rem rgba(118, 75, 162, 0.25);
    }
    
    .form-control::placeholder {
        color: rgba(255,255,255,0.5);
    }
    
    .text-info {
        color: #0dcaf0 !important;
    }
    
    .text-warning {
        color: #ffc107 !important;
    }
    
    .text-success {
        color: #198754 !important;
    }
    
    /* Styles pour le simulateur d'invocation */
    #wish-simulator {
        color: #ffffff !important;
    }
    
    #wish-simulator .card {
        background-color: #1a1a1a !important;
        border: 2px solid rgba(255,255,255,0.3) !important;
        color: #ffffff !important;
    }
    
    #wish-simulator .card-body {
        color: #ffffff !important;
        background-color: #1a1a1a !important;
    }
    
    #wish-simulator * {
        color: #ffffff !important;
    }
    
    #wish-simulator .form-label {
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
        background-color: rgba(0,0,0,0.3) !important;
        padding: 2px 4px !important;
        border-radius: 3px !important;
    }
    
    #wish-simulator .text-muted {
        color: #e0e0e0 !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator .h1, #wish-simulator .h2, #wish-simulator .h3, #wish-simulator .h4, #wish-simulator .h5, #wish-simulator .h6 {
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #wish-simulator .badge {
        font-size: 0.75rem !important;
        font-weight: 700 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.9) !important;
        border: 1px solid rgba(255,255,255,0.2) !important;
    }
    
    #wish-simulator .card-title {
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #wish-simulator .small, #wish-simulator small {
        color: #e0e0e0 !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator .list-unstyled li {
        color: #ffffff !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
        background-color: rgba(0,0,0,0.2) !important;
        padding: 2px 0 !important;
        margin: 2px 0 !important;
    }
    
    #wish-simulator .form-check-label {
        color: #ffffff !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator p {
        color: #e0e0e0 !important;
        font-weight: 500 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator ul {
        color: #ffffff !important;
    }
    
    #wish-simulator li {
        color: #ffffff !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator .mb-1 {
        color: #ffffff !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #wish-simulator ul li {
        color: #ffffff !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
        background-color: rgba(0,0,0,0.2) !important;
        padding: 2px 4px !important;
        margin: 2px 0 !important;
        border-radius: 3px !important;
    }
    
    #wish-simulator ul li span {
        color: inherit !important;
    }
    
    #wish-simulator ul li .text-warning {
        color: #ffc107 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #wish-simulator ul li .text-info {
        color: #17a2b8 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #fifty-fifty-stats .card {
        background-color: #2a2a2a !important;
        border: 2px solid rgba(255,255,255,0.4) !important;
        color: #ffffff !important;
    }
    
    #fifty-fifty-stats .card-body {
        color: #ffffff !important;
        background-color: #2a2a2a !important;
    }
    
    #fifty-fifty-stats * {
        color: #ffffff !important;
    }
    
    #fifty-fifty-stats .text-muted {
        color: #e0e0e0 !important;
        font-weight: 600 !important;
        text-shadow: 1px 1px 3px rgba(0,0,0,0.8) !important;
    }
    
    #fifty-fifty-stats .text-warning {
        color: #ffc107 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #fifty-fifty-stats .text-success {
        color: #28a745 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #fifty-fifty-stats .text-danger {
        color: #dc3545 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #fifty-fifty-stats .text-primary {
        color: #007bff !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    #fifty-fifty-stats .text-info {
        color: #17a2b8 !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
    }
    
    /* Style ultra-spécifique pour les formules */
    #wish-simulator .card-body ul li.mb-1 {
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.9) !important;
        background-color: rgba(0,0,0,0.3) !important;
        padding: 4px 8px !important;
        margin: 4px 0 !important;
        border-radius: 4px !important;
        border-left: 3px solid #ffc107 !important;
    }
    
    #wish-simulator .card-body ul li.mb-1 span {
        color: inherit !important;
    }
`;
document.head.appendChild(style);

// Variables des bannières
let currentBannerType = 'character';
let softPityEnabled = true;
let targetCharacter = null;
let fiftyFiftyStats = {
    won: 0,
    lost: 0,
    guaranteed: 0,
    targetHits: 0,
    total5Star: 0
};

// Liste d'armes pour remplacer Diluc
const weapons = [
    { id: 1001, name: "Aquila Favonia", rarity: 5, weapon: "sword", element: "anemo", icon: "⚔️" },
    { id: 1002, name: "Skyward Blade", rarity: 5, weapon: "sword", element: "anemo", icon: "⚔️" },
    { id: 1003, name: "Mistsplitter Reforged", rarity: 5, weapon: "sword", element: "electro", icon: "⚔️" },
    { id: 1004, name: "Harbinger of Dawn", rarity: 4, weapon: "sword", element: "electro", icon: "⚔️" },
    { id: 1005, name: "Sacrificial Sword", rarity: 4, weapon: "sword", element: "electro", icon: "⚔️" },
    { id: 1006, name: "The Flute", rarity: 4, weapon: "sword", element: "anemo", icon: "⚔️" },
    { id: 1007, name: "Favonius Sword", rarity: 4, weapon: "sword", element: "anemo", icon: "⚔️" },
    { id: 1008, name: "Skyward Pride", rarity: 5, weapon: "claymore", element: "anemo", icon: "⚔️" },
    { id: 1009, name: "Wolf's Gravestone", rarity: 5, weapon: "claymore", element: "geo", icon: "⚔️" },
    { id: 1010, name: "The Unforged", rarity: 5, weapon: "claymore", element: "geo", icon: "⚔️" },
    { id: 1011, name: "Sacrificial Greatsword", rarity: 4, weapon: "claymore", element: "geo", icon: "⚔️" },
    { id: 1012, name: "The Bell", rarity: 4, weapon: "claymore", element: "geo", icon: "⚔️" },
    { id: 1013, name: "Skyward Harp", rarity: 5, weapon: "bow", element: "anemo", icon: "🏹" },
    { id: 1014, name: "Amos' Bow", rarity: 5, weapon: "bow", element: "anemo", icon: "🏹" },
    { id: 1015, name: "Elegy for the End", rarity: 5, weapon: "bow", element: "anemo", icon: "🏹" },
    { id: 1016, name: "Sacrificial Bow", rarity: 4, weapon: "bow", element: "anemo", icon: "🏹" },
    { id: 1017, name: "Favonius Warbow", rarity: 4, weapon: "bow", element: "anemo", icon: "🏹" },
    { id: 1018, name: "Skyward Atlas", rarity: 5, weapon: "catalyst", element: "anemo", icon: "📖" },
    { id: 1019, name: "Lost Prayer to the Sacred Winds", rarity: 5, weapon: "catalyst", element: "anemo", icon: "📖" },
    { id: 1020, name: "Memory of Dust", rarity: 5, weapon: "catalyst", element: "geo", icon: "📖" },
    { id: 1021, name: "Sacrificial Fragments", rarity: 4, weapon: "catalyst", element: "geo", icon: "📖" },
    { id: 1022, name: "Favonius Codex", rarity: 4, weapon: "catalyst", element: "anemo", icon: "📖" },
    { id: 1023, name: "Skyward Spine", rarity: 5, weapon: "polearm", element: "anemo", icon: "🔱" },
    { id: 1024, name: "Primordial Jade Winged-Spear", rarity: 5, weapon: "polearm", element: "anemo", icon: "🔱" },
    { id: 1025, name: "Staff of Homa", rarity: 5, weapon: "polearm", element: "pyro", icon: "🔱" },
    { id: 1026, name: "Dragon's Bane", rarity: 4, weapon: "polearm", element: "pyro", icon: "🔱" },
    { id: 1027, name: "Favonius Lance", rarity: 4, weapon: "polearm", element: "anemo", icon: "🔱" },
    { id: 1028, name: "The Catch", rarity: 4, weapon: "polearm", element: "electro", icon: "🔱" }
];
let bannerStats = {
    character: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, guaranteed5Star: false },
    weapon: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, guaranteed5Star: false, epitomizedPath: null, fatePoints: 0 },
    standard: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0 },
    chronicled: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, guaranteed5Star: false, chronicledPath: null, fatePoints: 0 },
    beginner: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, maxWishes: 20 }
};

// Charger les statistiques sauvegardées
function loadWishStats() {
    const saved = localStorage.getItem('bannerStats');
    if (saved) {
        bannerStats = JSON.parse(saved);
    }
    
    const savedFiftyFifty = localStorage.getItem('fiftyFiftyStats');
    if (savedFiftyFifty) {
        fiftyFiftyStats = JSON.parse(savedFiftyFifty);
    }
    
    updateWishDisplay();
    updateFiftyFiftyDisplay();
}

// Sauvegarder les statistiques
function saveWishStats() {
    localStorage.setItem('bannerStats', JSON.stringify(bannerStats));
    localStorage.setItem('fiftyFiftyStats', JSON.stringify(fiftyFiftyStats));
}

// Mettre à jour l'affichage des compteurs pity
function updateWishDisplay() {
    const banner = bannerStats[currentBannerType];
    const hardPity5Star = currentBannerType === 'weapon' ? 80 : 90;
    
    document.getElementById('pity-5star').textContent = banner.pity5Star;
    document.getElementById('pity-4star').textContent = banner.pity4Star;
    document.getElementById('total-5star').textContent = banner.total5Star;
    document.getElementById('total-4star').textContent = banner.total4Star;
    document.getElementById('total-3star').textContent = banner.total3Star;
    document.getElementById('total-wishes').textContent = banner.totalWishes;
    
    // Mettre à jour les barres de progression
    document.getElementById('pity-5star-bar').style.width = (banner.pity5Star / hardPity5Star * 100) + '%';
    document.getElementById('pity-4star-bar').style.width = (banner.pity4Star / 10 * 100) + '%';
}

// Effectuer une invocation
function performWish() {
    const result = calculateWishResult();
    displayWishResult(result);
    updateWishDisplay();
    saveWishStats();
}

// Calculer le résultat d'une invocation
function calculateWishResult() {
    const banner = bannerStats[currentBannerType];
    banner.totalWishes++;
    banner.pity5Star++;
    banner.pity4Star++;
    
    const hardPity5Star = currentBannerType === 'weapon' ? 80 : 90;
    
    // Vérifications spécifiques pour la bannière Débutant
    if (currentBannerType === 'beginner') {
        if (banner.totalWishes >= banner.maxWishes) {
            return { rarity: 3, method: 'Banner Débutant terminé', bannerType: currentBannerType };
        }
        // Garanti Noelle à 10 wishes
        if (banner.totalWishes === 10) {
            const noelle = characters.find(c => c.name === 'Noelle');
            return { rarity: 4, character: noelle, method: 'Garanti Noelle (10 wishes)', bannerType: currentBannerType };
        }
        // Garanti 5★ à 20 wishes
        if (banner.totalWishes === 20) {
            const beginner5Stars = ['Diluc', 'Jean', 'Keqing', 'Mona', 'Qiqi'];
            const randomChar = characters.find(c => beginner5Stars.includes(c.name));
            return { rarity: 5, character: randomChar, method: 'Garanti 5★ Débutant (20 wishes)', bannerType: currentBannerType };
        }
    }
    
    if (banner.pity5Star >= hardPity5Star) {
        banner.pity5Star = 0;
        banner.pity4Star = 0;
        banner.total5Star++;
        banner.guaranteed5Star = false;
        return { rarity: 5, guaranteed: true, method: 'Hard Pity ' + hardPity5Star, bannerType: currentBannerType };
    }
    
    let fiveStarRate = getBaseRate(currentBannerType);
    let fourStarRate = 0.051;
    
    if (softPityEnabled) {
        if (currentBannerType === 'character' && banner.pity5Star >= 74) {
            const progress = (banner.pity5Star - 73) / 17;
            fiveStarRate = 0.006 + (0.594 * Math.pow(progress, 2.5));
        } else if (currentBannerType === 'weapon' && banner.pity5Star >= 63) {
            const progress = (banner.pity5Star - 62) / 17;
            fiveStarRate = 0.007 + (0.593 * Math.pow(progress, 2.5));
        }
        
        if (banner.pity4Star >= 9) {
            const progress = (banner.pity4Star - 8) / 2;
            fourStarRate = 0.051 + (0.449 * Math.pow(progress, 1.5));
        }
    }
    
    if (banner.pity4Star >= 10 && banner.pity5Star < hardPity5Star) {
        banner.pity4Star = 0;
        
        if (currentBannerType === 'character') {
            if (Math.random() < 0.5 || banner.guaranteed5Star) {
                banner.pity5Star = 0;
                banner.total5Star++;
                
                if (banner.guaranteed5Star) {
                    banner.guaranteed5Star = false;
                    return { rarity: 5, guaranteed: true, method: 'Guaranteed 5⭐', bannerType: currentBannerType };
                } else {
                    if (Math.random() < 0.5) {
                        banner.guaranteed5Star = false;
                        return { rarity: 5, featured: true, method: '50/50 Won', bannerType: currentBannerType };
                    } else {
                        banner.guaranteed5Star = true;
                        return { rarity: 5, featured: false, method: '50/50 Lost', bannerType: currentBannerType };
                    }
                }
            } else {
                banner.total4Star++;
                return { rarity: 4, method: '4⭐ Pity', bannerType: currentBannerType };
            }
        } else if (currentBannerType === 'weapon') {
            if (Math.random() < 0.75 || banner.guaranteed5Star) {
                banner.pity5Star = 0;
                banner.total5Star++;
                banner.guaranteed5Star = false;
                return { rarity: 5, method: '75/25 Won', bannerType: currentBannerType };
            } else {
                banner.guaranteed5Star = true;
                return { rarity: 5, method: '75/25 Lost', bannerType: currentBannerType };
            }
        } else {
            banner.total4Star++;
            return { rarity: 4, method: '4⭐ Pity', bannerType: currentBannerType };
        }
    }
    
    const rand = Math.random();
    
    if (rand < fiveStarRate) {
        banner.pity5Star = 0;
        banner.pity4Star = 0;
        banner.total5Star++;
        
        if (currentBannerType === 'character') {
            fiftyFiftyStats.total5Star++;
            
            if (!banner.guaranteed5Star) {
                const isTarget = targetCharacter && Math.random() < 0.5;
                const wonFiftyFifty = Math.random() < 0.5;
                
                if (isTarget) {
                    if (wonFiftyFifty) {
                        fiftyFiftyStats.won++;
                        fiftyFiftyStats.targetHits++;
                        banner.guaranteed5Star = false;
                        return { rarity: 5, character: targetCharacter, featured: true, method: 'Target Hit!', bannerType: currentBannerType, isTarget: true };
                    } else {
                        fiftyFiftyStats.lost++;
                        banner.guaranteed5Star = true;
                        return { rarity: 5, featured: false, method: 'Target Lost - 50/50', bannerType: currentBannerType, isTarget: false };
                    }
                } else {
                    if (wonFiftyFifty) {
                        fiftyFiftyStats.won++;
                        banner.guaranteed5Star = false;
                        return { rarity: 5, featured: true, method: '50/50 Won', bannerType: currentBannerType, isTarget: false };
                    } else {
                        fiftyFiftyStats.lost++;
                        banner.guaranteed5Star = true;
                        const standardChar = getRandomStandard5Star();
                        return { rarity: 5, character: standardChar, featured: false, method: '50/50 Lost - ' + standardChar.name, bannerType: currentBannerType, isTarget: false };
                    }
                }
            } else {
                fiftyFiftyStats.guaranteed++;
                banner.guaranteed5Star = false;
                const isTarget = targetCharacter && Math.random() < 0.5;
                if (isTarget) {
                    fiftyFiftyStats.targetHits++;
                    return { rarity: 5, character: targetCharacter, featured: true, method: 'Guaranteed Target!', bannerType: currentBannerType, isTarget: true };
                } else {
                    return { rarity: 5, character: getRandomStandard5Star(), method: 'Guaranteed 5⭐', bannerType: currentBannerType, isTarget: false };
                }
            }
        } else if (currentBannerType === 'weapon') {
            if (Math.random() < 0.75) {
                return { rarity: 5, featured: true, method: '75/25 Won', bannerType: currentBannerType };
            } else {
                return { rarity: 5, featured: false, method: '75/25 Lost', bannerType: currentBannerType };
            }
        } else if (currentBannerType === 'chronicled') {
            // Système 50/50 avec Fate Points pour Chronicled Wish
            if (!banner.guaranteed5Star) {
                const wonFiftyFifty = Math.random() < 0.5;
                if (wonFiftyFifty) {
                    banner.guaranteed5Star = false;
                    banner.fatePoints = 0;
                    return { rarity: 5, featured: true, method: 'Chronicled 50/50 Won', bannerType: currentBannerType };
                } else {
                    banner.guaranteed5Star = true;
                    banner.fatePoints++;
                    return { rarity: 5, featured: false, method: 'Chronicled 50/50 Lost - Fate Point +1', bannerType: currentBannerType };
                }
            } else {
                // Garanti avec Fate Point
                banner.guaranteed5Star = false;
                banner.fatePoints = 0;
                return { rarity: 5, featured: true, method: 'Chronicled Guaranteed (Fate Point)', bannerType: currentBannerType };
            }
        } else if (currentBannerType === 'beginner') {
            // Pas de 50/50 pour la bannière Débutant
            const beginner5Stars = ['Diluc', 'Jean', 'Keqing', 'Mona', 'Qiqi'];
            const randomChar = characters.find(c => beginner5Stars.includes(c.name));
            return { rarity: 5, character: randomChar, method: 'Beginner 5★', bannerType: currentBannerType };
        } else {
            return { rarity: 5, method: 'Standard 5⭐', bannerType: currentBannerType };
        }
    }
    
    if (rand < fiveStarRate + fourStarRate) {
        banner.pity4Star = 0;
        banner.total4Star++;
        return { rarity: 4, method: 'Standard 4⭐', bannerType: currentBannerType };
    }
    
    banner.total3Star++;
    return { rarity: 3, method: 'Standard 3⭐', bannerType: currentBannerType };
}

function getBaseRate(type) {
    switch(type) {
        case 'character': return 0.006;
        case 'weapon': return 0.007;
        case 'standard': return 0.006;
        case 'chronicled': return 0.006;
        case 'beginner': return 0.006;
        default: return 0.006;
    }
}

// Liste des boss de Genshin Impact
const bosses = {
    worldBosses: [
        { name: "Anemo Hypostasis", region: "Mondstadt", element: "anemo", difficulty: "Normal" },
        { name: "Cryo Hypostasis", region: "Mondstadt", element: "cryo", difficulty: "Normal" },
        { name: "Electro Hypostasis", region: "Mondstadt", element: "electro", difficulty: "Normal" },
        { name: "Geo Hypostasis", region: "Liyue", element: "geo", difficulty: "Normal" },
        { name: "Hydro Hypostasis", region: "Inazuma", element: "hydro", difficulty: "Normal" },
        { name: "Pyro Hypostasis", region: "Inazuma", element: "pyro", difficulty: "Normal" },
        { name: "Dendro Hypostasis", region: "Sumeru", element: "dendro", difficulty: "Normal" },
        { name: "Cryo Regisvine", region: "Mondstadt", element: "cryo", difficulty: "Normal" },
        { name: "Pyro Regisvine", region: "Liyue", element: "pyro", difficulty: "Normal" },
        { name: "Electro Regisvine", region: "Sumeru", element: "electro", difficulty: "Normal" },
        { name: "Oceanid", region: "Liyue", element: "hydro", difficulty: "Normal" },
        { name: "Primo Geovishap", region: "Liyue", element: "geo", difficulty: "Hard" },
        { name: "Ruin Serpent", region: "Liyue", element: "electro", difficulty: "Hard" },
        { name: "Solitary Suanni", region: "Liyue", element: "geo", difficulty: "Normal" },
        { name: "Bathysmal Vishap Herd", region: "Inazuma", element: "hydro", difficulty: "Hard" },
        { name: "Golden Wolflord", region: "Inazuma", element: "geo", difficulty: "Hard" },
        { name: "Maguu Kenki", region: "Inazuma", element: "electro", difficulty: "Normal" },
        { name: "Perpetual Mechanical Array", region: "Inazuma", element: "electro", difficulty: "Hard" },
        { name: "Thunder Manifestation", region: "Inazuma", element: "electro", difficulty: "Hard" },
        { name: "Jadeplume Terrorshroom", region: "Sumeru", element: "dendro", difficulty: "Normal" },
        { name: "Aeonblight Drake", region: "Sumeru", element: "electro", difficulty: "Hard" },
        { name: "Algorithm of Semi-Intransient Matrix", region: "Sumeru", element: "electro", difficulty: "Hard" },
        { name: "Setekh Wenut", region: "Sumeru", element: "anemo", difficulty: "Hard" },
        { name: "Iniquitous Baptist", region: "Sumeru", element: "hydro", difficulty: "Hard" }
    ],
    weeklyBosses: [
        { name: "Stormterror Dvalin", region: "Mondstadt", element: "anemo", difficulty: "Weekly" },
        { name: "Lupus Boreas", region: "Mondstadt", element: "cryo", difficulty: "Weekly" },
        { name: "Childe (Tartaglia)", region: "Liyue", element: "hydro", difficulty: "Weekly" },
        { name: "Azhdaha", region: "Liyue", element: "geo", difficulty: "Weekly" },
        { name: "La Signora", region: "Inazuma", element: "cryo", difficulty: "Weekly" },
        { name: "Raiden Shogun", region: "Inazuma", element: "electro", difficulty: "Weekly" },
        { name: "Scaramouche", region: "Sumeru", element: "electro", difficulty: "Weekly" },
        { name: "Guardian of Apep's Oasis", region: "Sumeru", element: "dendro", difficulty: "Weekly" },
        { name: "All-Devouring Narwhal", region: "Fontaine", element: "hydro", difficulty: "Weekly" },
        { name: "Arlecchino (The Knave)", region: "Fontaine", element: "pyro", difficulty: "Weekly" },
        { name: "Lord of Eroded Primal Fire", region: "Natlan", element: "pyro", difficulty: "Weekly" },
        { name: "The Game Before the Gate", region: "Natlan", element: "electro", difficulty: "Weekly" },
        { name: "Dottore (The Doctor)", region: "Natlan", element: "electro", difficulty: "Weekly" }
    ]
};

// Fonction pour obtenir un boss aléatoire
function getRandomBoss() {
    const allBosses = [...bosses.worldBosses, ...bosses.weeklyBosses];
    return allBosses[Math.floor(Math.random() * allBosses.length)];
}

// Fonction pour obtenir un boss aléatoire par type
function getRandomBossByType(type) {
    const bossList = type === 'weekly' ? bosses.weeklyBosses : bosses.worldBosses;
    return bossList[Math.floor(Math.random() * bossList.length)];
}
const standard5StarCharacters = ['Diluc', 'Jean', 'Mona', 'Qiqi', 'Keqing', 'Tighnari', 'Dehya'];

// Personnages événementiels limités 5 étoiles (tous les autres 5 étoiles)
function getLimitedEventCharacters() {
    return characters.filter(c => 
        c.rarity === 5 && 
        !standard5StarCharacters.includes(c.name) &&
        !c.name.includes('Voyager')
    );
}

// Fonction pour obtenir un personnage standard 5 étoiles aléatoire
function getRandomStandard5Star() {
    const randomIndex = Math.floor(Math.random() * standard5StarCharacters.length);
    return characters.find(c => c.name === standard5StarCharacters[randomIndex]);
}

// Meilleures compositions d'équipe de Genshin Impact
const bestTeamCompositions = {
    // Teams 5 étoiles
    "Neuvillette": ["Furina", "Xilonen", "Kazuha"],
    "Hu Tao": ["Yelan", "Xingqiu", "Zhongli"],
    "Raiden Shogun": ["Yelan", "Xiangling", "Bennett"],
    "Ganyu": ["Mona", "Diona", "Venti"],
    "Childe": ["Xiangling", "Bennett", "Kazuha"],
    "Arlecchino": ["Yelan", "Zhongli", "Bennett"],
    "Navia": ["Furina", "Xilonen", "Bennett"],
    "Lyney": ["Furina", "Fischl", "Zhongli"],
    "Wriothesley": ["Furina", "Xilonen", "Bennett"],
    "Alhaitham": ["Nahida", "Yae Miko", "Kuki Shinobu"],
    "Wanderer": ["Furina", "Faruzan", "Bennett"],
    "Nilou": ["Nahida", "Yaoyao", "Kuki Shinobu"],
    "Cyno": ["Nahida", "Yae Miko", "Kuki Shinobu"],
    "Tighnari": ["Yae Miko", "Zhongli", "Nahida"],
    "Yelan": ["Xingqiu", "Xiangling", "Bennett"],
    "Kamisato Ayato": ["Yelan", "Xingqiu", "Kazuha"],
    "Yae Miko": ["Nahida", "Kuki Shinobu", "Furina"],
    "Arataki Itto": ["Gorou", "Albedo", "Zhongli"],
    "Sangonomiya Kokomi": ["Yelan", "Furina", "Mona"],
    "Kamisato Ayaka": ["Yelan", "Kazuha", "Mona"],
    "Eula": ["Bennett", "Mika", "Zhongli"],
    "Xiao": ["Furina", "Faruzan", "Bennett"],
    "Furina": ["Neuvillette", "Xilonen", "Kazuha"],
    "Venti": ["Ganyu", "Mona", "Diona"],
    "Zhongli": ["Hu Tao", "Yelan", "Xingqiu"],
    
    // Teams 4 étoiles
    "Bennett": ["Xiangling", "Xingqiu", "Childe"],
    "Xingqiu": ["Childe", "Bennett", "Kazuha"],
    "Xiangling": ["Bennett", "Xingqiu", "Childe"],
    "Fischl": ["Beidou", "Razor", "Bennett"],
    "Gorou": ["Arataki Itto", "Albedo", "Zhongli"],
    "Noelle": ["Ningguang", "Bennett", "Zhongli"],
    "Kuki Shinobu": ["Nahida", "Yae Miko", "Furina"],
    "Yaoyao": ["Nilou", "Nahida", "Kuki Shinobu"],
    "Faruzan": ["Wanderer", "Furina", "Bennett"],
    "Layla": ["Ganyu", "Mona", "Diona"],
    
    // Teams F2P
    "F2P": ["Xiangling", "Xingqiu", "Bennett", "Noelle"]
};

// Fonction pour afficher les recommandations d'équipe
function displayTeamRecommendations() {
    const recommendationsDiv = document.getElementById('team-recommendations');
    const recommendationsDisplay = document.getElementById('recommendations-display');
    
    // Vider les recommandations précédentes
    recommendationsDisplay.innerHTML = '';
    
    // Obtenir les personnages sélectionnés
    const selectedCharacters = customTeam;
    
    if (selectedCharacters.length === 0) {
        recommendationsDiv.style.display = 'none';
        return;
    }
    
    // Obtenir les recommandations pour chaque personnage sélectionné
    let allRecommendations = [];
    
    selectedCharacters.forEach(character => {
        const recommendations = getTeamRecommendations(character);
        allRecommendations = allRecommendations.concat(recommendations);
    });
    
    // Supprimer les doublons et limiter
    const uniqueRecommendations = allRecommendations.filter((rec, index, self) => 
        index === self.findIndex(r => r.name === rec.name)
    ).slice(0, 3);
    
    if (uniqueRecommendations.length === 0) {
        recommendationsDiv.style.display = 'none';
        return;
    }
    
    // Afficher les recommandations
    recommendationsDiv.style.display = 'block';
    
    uniqueRecommendations.forEach(recommendation => {
        const recommendationCard = document.createElement('div');
        recommendationCard.className = 'col-md-4';
        
        const typeClass = recommendation.type === 'meta' ? 'success' : 'info';
        const typeIcon = recommendation.type === 'meta' ? 'crown' : 'users';
        
        recommendationCard.innerHTML = `
            <div class="card bg-dark text-white border-${typeClass}">
                <div class="card-header bg-${typeClass}">
                    <h6 class="mb-0">
                        <i class="fas fa-${typeIcon}"></i> ${recommendation.name}
                    </h6>
                </div>
                <div class="card-body p-2">
                    <p class="small text-muted mb-2">${recommendation.description}</p>
                    <div class="row g-1">
                        ${recommendation.characters.map(char => `
                            <div class="col-3">
                                <div class="text-center">
                                    <div class="character-avatar-small mb-1">
                                        ${getCharacterImage(char) ? 
                                            `<img src="./assets/img/${getCharacterImage(char)}" alt="${char.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">` :
                                            `<div style="width: 40px; height: 40px; border-radius: 50%; background: #555; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">${char.name.charAt(0).toUpperCase()}</div>`
                                        }
                                    </div>
                                    <small class="d-block text-truncate" style="font-size: 10px;">${char.name}</small>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        recommendationsDisplay.appendChild(recommendationCard);
    });
}
function getTeamRecommendations(selectedCharacter) {
    const characterName = selectedCharacter.name;
    const recommendations = [];
    
    // Vérifier si le personnage est dans les compositions
    if (bestTeamCompositions[characterName]) {
        const team = bestTeamCompositions[characterName];
        const fullTeam = [characterName, ...team];
        
        recommendations.push({
            name: `Team ${characterName}`,
            characters: fullTeam.map(name => characters.find(c => c.name === name)).filter(Boolean),
            description: "Composition méta optimisée",
            type: "meta"
        });
    }
    
    // Vérifier si le personnage apparaît dans d'autres équipes
    Object.entries(bestTeamCompositions).forEach(([mainChar, team]) => {
        if (team.includes(characterName) && mainChar !== characterName) {
            const fullTeam = [mainChar, ...team];
            recommendations.push({
                name: `Team ${mainChar}`,
                characters: fullTeam.map(name => characters.find(c => c.name === name)).filter(Boolean),
                description: `Support dans la team de ${mainChar}`,
                type: "support"
            });
        }
    });
    
    return recommendations.slice(0, 3); // Limiter à 3 recommandations
}

function initializeTargetCharacter() {
    const select = document.getElementById('target-character');
    select.innerHTML = '<option value="">Aucun (Aléatoire)</option>';
    
    // Déterminer la liste de personnages selon le type de bannière
    let availableCharacters = [];
    
    if (currentBannerType === 'character') {
        // Personnage Limité (Event) : personnages événementiels uniquement
        availableCharacters = getLimitedEventCharacters();
    } else if (currentBannerType === 'standard') {
        // Standard : personnages standards uniquement
        availableCharacters = characters.filter(c => standard5StarCharacters.includes(c.name));
    } else if (currentBannerType === 'chronicled') {
        // Intertemporelle : tous les personnages 5 étoiles
        availableCharacters = characters.filter(c => c.rarity === 5 && !c.name.includes('Voyager'));
    } else if (currentBannerType === 'beginner') {
        // Débutant : personnages débutants spécifiques
        availableCharacters = characters.filter(c => ['Diluc', 'Jean', 'Keqing', 'Mona', 'Qiqi'].includes(c.name));
    } else {
        // Weapon et autres : pas de personnage cible
        select.innerHTML = '<option value="">Non disponible pour cette bannière</option>';
        return;
    }
    
    // Ajouter les personnages disponibles
    availableCharacters.forEach(character => {
        const option = document.createElement('option');
        option.value = character.id;
        option.textContent = `${character.name} (${character.element})`;
        select.appendChild(option);
    });
    
    select.addEventListener('change', function() {
        targetCharacter = this.value ? characters.find(c => c.id == this.value) : null;
        updateFiftyFiftyDisplay();
    });
}

function updateFiftyFiftyDisplay() {
    const statsDiv = document.getElementById('fifty-fifty-stats');
    const targetStatus = document.getElementById('target-status');
    
    if (currentBannerType === 'character') {
        statsDiv.style.display = 'block';
        
        document.getElementById('fifty-fifty-won').textContent = fiftyFiftyStats.won;
        document.getElementById('fifty-fifty-lost').textContent = fiftyFiftyStats.lost;
        document.getElementById('fifty-fifty-guaranteed').textContent = fiftyFiftyStats.guaranteed;
        
        const rate = fiftyFiftyStats.total5Star > 0 ? 
            ((fiftyFiftyStats.won / fiftyFiftyStats.total5Star) * 100).toFixed(1) : 0;
        document.getElementById('fifty-fifty-rate').textContent = rate + '%';
        
        if (targetCharacter) {
            const targetRate = fiftyFiftyStats.total5Star > 0 ? 
                ((fiftyFiftyStats.targetHits / fiftyFiftyStats.total5Star) * 100).toFixed(1) : 0;
            targetStatus.textContent = `Cible: ${targetCharacter.name} - Taux: ${targetRate}% (${fiftyFiftyStats.targetHits}/${fiftyFiftyStats.total5Star})`;
            targetStatus.className = 'text-warning';
        } else {
            targetStatus.textContent = 'Aucun personnage cible sélectionné';
            targetStatus.className = 'text-muted';
        }
    } else {
        statsDiv.style.display = 'none';
    }
}

// Afficher le résultat d'une invocation
function displayWishResult(result) {
    let character;
    
    if (result.character) {
        character = result.character;
    } else if (result.weapon) {
        character = result.weapon;
    } else if (result.item) {
        character = result.item;
    } else {
        character = getRandomCharacterByRarity(result.rarity);
    }
    
    const historyDiv = document.getElementById('wish-history');
    
    const wishCard = createWishCard(character, result);
    historyDiv.insertBefore(wishCard, historyDiv.firstChild);
    
    // Limiter l'historique à 20 invocations
    while (historyDiv.children.length > 20) {
        historyDiv.removeChild(historyDiv.lastChild);
    }
    
    // Animation de l'invocation
    wishCard.style.animation = 'fadeIn 0.5s ease-in';
    
    // Mettre à jour les statistiques 50/50
    updateFiftyFiftyDisplay();
}

// Créer une carte d'invocation
function createWishCard(character, result) {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-3 col-lg-2';
    
    const rarityClass = result.rarity === 5 ? 'border-warning' : result.rarity === 4 ? 'border-info' : 'border-secondary';
    const bgClass = result.rarity === 5 ? 'bg-warning' : result.rarity === 4 ? 'bg-info' : 'bg-secondary';
    
    const imageHtml = getCharacterImage(character) ? 
        '<img src="./assets/img/' + getCharacterImage(character) + '" alt="' + character.name + '" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover;">' : 
        '<div style="width: 60px; height: 60px; border-radius: 50%; background: #555; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">' + character.name.charAt(0).toUpperCase() + '</div>';
    
    const featuredHtml = result.featured ? '<div class="badge bg-success mt-1">En vedette</div>' : '';
    const guaranteedHtml = result.guaranteed ? '<div class="badge bg-danger mt-1">Garanti</div>' : '';
    const bannerTypeHtml = '<div class="badge bg-primary mt-1">' + result.bannerType + '</div>';
    
    // Badges spéciaux pour personnage cible
    let targetHtml = '';
    if (result.isTarget !== undefined) {
        if (result.isTarget) {
            targetHtml = '<div class="badge bg-warning mt-1">🎯 CIBLE!</div>';
        } else {
            targetHtml = '<div class="badge bg-secondary mt-1">❌ Manqué</div>';
        }
    }
    
    col.innerHTML = 
        '<div class="card bg-dark text-white ' + rarityClass + '" style="border-width: 3px;">' +
            '<div class="card-body text-center p-2">' +
                '<div class="character-avatar mb-2">' +
                    imageHtml +
                '</div>' +
                '<h6 class="card-title mb-1 small">' + character.name + '</h6>' +
                '<div class="badge ' + bgClass + '">' + result.rarity + '⭐</div>' +
                featuredHtml +
                guaranteedHtml +
                bannerTypeHtml +
                targetHtml +
            '</div>' +
        '</div>';
    
    return col;
}

// Obtenir un personnage ou arme aléatoire par rareté
function getRandomCharacterByRarity(rarity) {
    // Exclure Diluc et mélanger personnages et armes
    const filteredCharacters = characters.filter(char => char.rarity === rarity && char.name !== 'Diluc');
    const filteredWeapons = weapons.filter(weapon => weapon.rarity === rarity);
    
    // Combiner personnages et armes
    const allItems = [...filteredCharacters, ...filteredWeapons];
    
    if (allItems.length === 0) {
        // Si aucun item trouvé, retourner une arme par défaut
        console.warn('Aucun item trouvé pour la rareté', rarity);
        return weapons[0]; // Arme par défaut
    }
    
    return allItems[Math.floor(Math.random() * allItems.length)];
}

// Effectuer 10 invocations
function performTenWishes() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => performWish(), i * 100);
    }
}

// Réinitialiser les statistiques
function resetWishStats() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes vos statistiques d\'invocation?')) {
        bannerStats = {
            character: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, guaranteed5Star: false },
            weapon: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, guaranteed5Star: false },
            standard: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0 },
            epitomized: { pity5Star: 0, pity4Star: 0, total5Star: 0, total4Star: 0, total3Star: 0, totalWishes: 0, selectedWeapon: null, progress: 0 }
        };
        
        fiftyFiftyStats = {
            won: 0,
            lost: 0,
            guaranteed: 0,
            targetHits: 0,
            total5Star: 0
        };
        
        updateWishDisplay();
        updateFiftyFiftyDisplay();
        saveWishStats();
        document.getElementById('wish-history').innerHTML = '';
    }
}

// Initialiser le simulateur d'invocation
function initializeWishSimulator() {
    loadWishStats();
    initializeTargetCharacter();
    updateFiftyFiftyDisplay();
    
    // Écouteur pour le changement de type de bannière
    document.getElementById('banner-type').addEventListener('change', function() {
        currentBannerType = this.value;
        updateWishDisplay();
        updateFiftyFiftyDisplay();
        initializeTargetCharacter(); // Mettre à jour la liste des personnages cibles
    });
    
    // Écouteur pour le soft pity
    document.getElementById('soft-pity-toggle').addEventListener('change', function() {
        softPityEnabled = this.checked;
        updateWishDisplay();
    });
    
    // Ajouter les écouteurs d'événements
    document.getElementById('wish-single').addEventListener('click', performWish);
    document.getElementById('wish-ten').addEventListener('click', performTenWishes);
    
    // Ajouter un bouton de réinitialisation
    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn btn-danger btn-sm mt-2';
    resetBtn.innerHTML = '<i class="fas fa-trash"></i> Réinitialiser';
    resetBtn.onclick = resetWishStats;
    document.querySelector('#wish-simulator .card-body').appendChild(resetBtn);
}

// Ajouter l'animation CSS
const wishStyles = `
@keyframes fadeIn {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = wishStyles;
document.head.appendChild(styleSheet);
