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
            document.getElementById('character-atk').value = character.baseAtk;
            document.getElementById('crit-rate').value = character.critRate;
            document.getElementById('crit-dmg').value = character.critDmg;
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

// Fonctions pour le calculateur de dégâts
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
    const characterId = document.getElementById('damage-character').value;
    if (!characterId) {
        alert('Veuillez sélectionner un personnage!');
        return;
    }
    
    const character = characters.find(c => c.id == characterId);
    const level = parseInt(document.getElementById('character-level').value);
    const atk = parseFloat(document.getElementById('character-atk').value);
    const critRate = parseFloat(document.getElementById('crit-rate').value) / 100;
    const critDmg = parseFloat(document.getElementById('crit-dmg').value) / 100;
    const skillType = document.getElementById('skill-type').value;
    const damageMultiplier = parseFloat(document.getElementById('damage-multiplier').value) / 100;
    const elementalBonus = parseFloat(document.getElementById('elemental-bonus').value) / 100;
    const enemyResistance = parseFloat(document.getElementById('enemy-resistance').value) / 100;
    const enemyDefense = parseFloat(document.getElementById('enemy-defense').value) / 100;
    
    // Calcul détaillé
    let baseDamage = atk * damageMultiplier;
    let damageAfterBonus = baseDamage * (1 + elementalBonus);
    
    // Calcul de la résistance
    let resistanceMultiplier = 1 - enemyResistance;
    let resistanceText = `${(enemyResistance * 100).toFixed(1)}%`;
    if (enemyResistance < 0) {
        resistanceMultiplier = 1 - enemyResistance / 2;
        resistanceText = `${(enemyResistance * 100).toFixed(1)}% (vulnérabilité)`;
    } else if (enemyResistance > 0.75) {
        resistanceMultiplier = 1 / (1 + 4 * enemyResistance);
        resistanceText = `${(enemyResistance * 100).toFixed(1)}% (cap de résistance)`;
    }
    let damageAfterResistance = damageAfterBonus * resistanceMultiplier;
    
    // Calcul de la défense
    const levelMultiplier = (level + 100) / (level + 100 + (100 * (1 - enemyDefense)));
    let defenseReduction = ((1 - levelMultiplier) * 100).toFixed(1);
    let finalBaseDamage = damageAfterResistance * levelMultiplier;
    
    // Calcul des dégâts finaux
    const normalDamage = Math.round(finalBaseDamage);
    const criticalDamage = Math.round(finalBaseDamage * (1 + critDmg));
    const averageDamage = Math.round(normalDamage * (1 - critRate) + criticalDamage * critRate);
    
    // Affichage des résultats détaillés
    displayDetailedDamageCalculation({
        character,
        level,
        atk,
        critRate,
        critDmg,
        skillType,
        damageMultiplier,
        elementalBonus,
        enemyResistance,
        resistanceText,
        enemyDefense,
        defenseReduction,
        baseDamage,
        damageAfterBonus,
        damageAfterResistance,
        finalBaseDamage,
        normalDamage,
        criticalDamage,
        averageDamage
    });
}

function displayDetailedDamageCalculation(calc) {
    // Affichage des dégâts finaux
    document.getElementById('normal-damage').textContent = calc.normalDamage.toLocaleString();
    document.getElementById('crit-damage').textContent = calc.criticalDamage.toLocaleString();
    document.getElementById('avg-damage').textContent = calc.averageDamage.toLocaleString();
    
    // Création du panneau de détails
    const detailsHtml = `
        <div class="card bg-dark mt-3">
            <div class="card-header">
                <h6 class="mb-0"><i class="fas fa-calculator"></i> Détails du calcul</h6>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-6">
                        <h6 class="text-info">Personnage & Stats</h6>
                        <ul class="list-unstyled">
                            <li><strong>${calc.character.name}</strong> (${calc.character.element})</li>
                            <li>Niveau: ${calc.level}</li>
                            <li>ATK: ${calc.atk.toLocaleString()}</li>
                            <li>Taux Crit: ${(calc.critRate * 100).toFixed(1)}%</li>
                            <li>DGT Crit: ${(calc.critDmg * 100).toFixed(1)}%</li>
                        </ul>
                    </div>
                    <div class="col-md-6">
                        <h6 class="text-warning">Paramètres de combat</h6>
                        <ul class="list-unstyled">
                            <li>Compétence: ${getSkillTypeName(calc.skillType)}</li>
                            <li>Multiplicateur: ${(calc.damageMultiplier * 100).toFixed(1)}%</li>
                            <li>Bonus élémentaire: ${(calc.elementalBonus * 100).toFixed(1)}%</li>
                            <li>Résistance ennemi: ${calc.resistanceText}</li>
                            <li>Défense ennemi: ${(calc.enemyDefense * 100).toFixed(1)}% (réduction: ${calc.defenseReduction}%)</li>
                        </ul>
                    </div>
                </div>
                
                <hr class="my-3">
                
                <h6 class="text-success">Étapes du calcul</h6>
                <div class="calculation-steps">
                    <div class="step mb-2">
                        <strong>Étape 1 - Dégâts de base:</strong> ${calc.atk} × ${(calc.damageMultiplier * 100).toFixed(1)}% = <span class="text-info">${Math.round(calc.baseDamage).toLocaleString()}</span>
                    </div>
                    <div class="step mb-2">
                        <strong>Étape 2 - Bonus élémentaire:</strong> ${Math.round(calc.baseDamage).toLocaleString()} × (1 + ${(calc.elementalBonus * 100).toFixed(1)}%) = <span class="text-info">${Math.round(calc.damageAfterBonus).toLocaleString()}</span>
                    </div>
                    <div class="step mb-2">
                        <strong>Étape 3 - Résistance:</strong> ${Math.round(calc.damageAfterBonus).toLocaleString()} × ${(calc.resistanceMultiplier * 100).toFixed(1)}% = <span class="text-info">${Math.round(calc.damageAfterResistance).toLocaleString()}</span>
                    </div>
                    <div class="step mb-2">
                        <strong>Étape 4 - Défense:</strong> ${Math.round(calc.damageAfterResistance).toLocaleString()} × ${(calc.levelMultiplier * 100).toFixed(1)}% = <span class="text-info">${Math.round(calc.finalBaseDamage).toLocaleString()}</span>
                    </div>
                    <div class="step mb-2">
                        <strong>Étape 5 - Dégâts finaux:</strong>
                        <ul class="mb-0 mt-1">
                            <li>Normal: <span class="text-info">${calc.normalDamage.toLocaleString()}</span></li>
                            <li>Critique: <span class="text-warning">${calc.criticalDamage.toLocaleString()}</span> (${calc.normalDamage.toLocaleString()} × (1 + ${(calc.critDmg * 100).toFixed(1)}%))</li>
                            <li>Moyen: <span class="text-success">${calc.averageDamage.toLocaleString()}</span> (${calc.normalDamage.toLocaleString()} × ${(1 - calc.critRate * 100).toFixed(1)}% + ${calc.criticalDamage.toLocaleString()} × ${(calc.critRate * 100).toFixed(1)}%)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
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
