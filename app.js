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
}

function initializeEventListeners() {
    // Bouton tourniquet
    document.getElementById('spin-btn').addEventListener('click', spinRoulette);
    
    // Filtres d'éléments
    document.querySelectorAll('[data-element]').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-element]').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterCharacters(this.dataset.element);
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
    const grid = document.getElementById('character-grid');
    grid.innerHTML = '';
    
    const filtered = filterCharactersByElement(element);
    filtered.forEach(character => {
        const charCard = createCharacterCard(character, false, true);
        grid.appendChild(charCard);
    });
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
    updateCharacterSelection();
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
    
    card.innerHTML = `
        <div class="card-body text-center">
            <div class="character-avatar mb-2">
                ${AvatarGenerator.generateAvatar(character)}
            </div>
            <h6 class="card-title mb-1">${character.name}</h6>
            <div class="character-details">
                <span class="badge" style="background-color: ${elementColor}">${character.element}</span>
                <span class="badge ms-1" style="background-color: ${rarityColor}">⭐ ${character.rarity}</span>
            </div>
            <small class="text-muted">${character.weapon}</small>
            ${showRemove ? `<button class="btn btn-sm btn-danger mt-2" onclick="removeFromCustomTeam(${character.id})"><i class="fas fa-times"></i></button>` : ''}
        </div>
    `;
    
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
`;
document.head.appendChild(style);
