// Base de données des personnages Genshin Impact
const characters = [
    // Personnages 5 étoiles
    { id: 1, name: "Diluc", element: "pyro", rarity: 5, weapon: "claymore", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "diluc" },
    { id: 2, name: "Jean", element: "anemo", rarity: 5, weapon: "sword", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "jean" },
    { id: 3, name: "Mona", element: "hydro", rarity: 5, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "mona" },
    { id: 4, name: "Keqing", element: "electro", rarity: 5, weapon: "sword", icon: "⚡", baseAtk: 323, critRate: 24.2, critDmg: 38.4, avatar: "keqing" },
    { id: 5, name: "Qiqi", element: "cryo", rarity: 5, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "qiqi" },
    { id: 6, name: "Zhongli", element: "geo", rarity: 5, weapon: "polearm", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "zhongli" },
    { id: 7, name: "Venti", element: "anemo", rarity: 5, weapon: "bow", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "venti" },
    { id: 8, name: "Albedo", element: "geo", rarity: 5, weapon: "sword", icon: "🪨", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "albedo" },
    { id: 9, name: "Ganyu", element: "cryo", rarity: 5, weapon: "bow", icon: "❄️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "ganyu" },
    { id: 10, name: "Xiao", element: "anemo", rarity: 5, weapon: "polearm", icon: "🌪️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "xiao" },
    { id: 11, name: "Klee", element: "pyro", rarity: 5, weapon: "catalyst", icon: "🔥", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "klee" },
    { id: 12, name: "Eula", element: "cryo", rarity: 5, weapon: "claymore", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "eula" },
    { id: 13, name: "Raiden Shogun", element: "electro", rarity: 5, weapon: "polearm", icon: "⚡", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "raiden" },
    { id: 14, name: "Kamisato Ayaka", element: "cryo", rarity: 5, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "ayaka" },
    { id: 15, name: "Hu Tao", element: "pyro", rarity: 5, weapon: "polearm", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "hutao" },
    
    // Personnages 4 étoiles
    { id: 16, name: "Fischl", element: "electro", rarity: 4, weapon: "bow", icon: "⚡", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "fischl" },
    { id: 17, name: "Bennett", element: "pyro", rarity: 4, weapon: "sword", icon: "🔥", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "bennett" },
    { id: 18, name: "Xingqiu", element: "hydro", rarity: 4, weapon: "sword", icon: "💧", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "xingqiu" },
    { id: 19, name: "Chongyun", element: "cryo", rarity: 4, weapon: "claymore", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "chongyun" },
    { id: 20, name: "Ningguang", element: "geo", rarity: 4, weapon: "catalyst", icon: "🪨", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "ningguang" },
    { id: 21, name: "Beidou", element: "electro", rarity: 4, weapon: "claymore", icon: "⚡", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "beidou" },
    { id: 22, name: "Xinyan", element: "pyro", rarity: 4, weapon: "claymore", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "xinyan" },
    { id: 23, name: "Diona", element: "cryo", rarity: 4, weapon: "bow", icon: "❄️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "diona" },
    { id: 24, name: "Sucrose", element: "anemo", rarity: 4, weapon: "catalyst", icon: "🌪️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "sucrose" },
    { id: 25, name: "Rosaria", element: "cryo", rarity: 4, weapon: "polearm", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "rosaria" },
    { id: 26, name: "Yanfei", element: "pyro", rarity: 4, weapon: "catalyst", icon: "🔥", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "yanfei" },
    { id: 27, name: "Noelle", element: "geo", rarity: 4, weapon: "claymore", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "noelle" },
    { id: 28, name: "Kujou Sara", element: "electro", rarity: 4, weapon: "bow", icon: "⚡", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "kujou_sara" },
    { id: 29, name: "Gorou", element: "geo", rarity: 4, weapon: "bow", icon: "🪨", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "gorou" },
    { id: 31, name: "Kuki Shinobu", element: "electro", rarity: 4, weapon: "sword", icon: "⚡", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "kuki_shinobu" },
    { id: 32, name: "Shikanoin Heizou", element: "anemo", rarity: 4, weapon: "catalyst", icon: "🌪️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "shikanoin_heizou" },
    { id: 33, name: "Collei", element: "dendro", rarity: 4, weapon: "bow", icon: "🌿", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "collei" },
    { id: 34, name: "Tighnari", element: "dendro", rarity: 5, weapon: "bow", icon: "🌿", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "tighnari" },
    { id: 35, name: "Nahida", element: "dendro", rarity: 5, weapon: "catalyst", icon: "🌿", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "nahida" },
    { id: 36, name: "Layla", element: "cryo", rarity: 4, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "layla" },
    { id: 37, name: "Wanderer", element: "anemo", rarity: 5, weapon: "catalyst", icon: "🌪️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "wanderer" },
    { id: 38, name: "Faruzan", element: "anemo", rarity: 4, weapon: "bow", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "faruzan" },
    { id: 39, name: "Dehya", element: "pyro", rarity: 5, weapon: "claymore", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "dehya" },
    { id: 40, name: "Mika", element: "cryo", rarity: 4, weapon: "polearm", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "mika" },
    
    // Personnages Version 3.0-3.8 (Sumeru)
    { id: 41, name: "Alhaitham", element: "dendro", rarity: 5, weapon: "sword", icon: "🌿", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "alhaitham" },
    { id: 42, name: "Yaoyao", element: "dendro", rarity: 4, weapon: "polearm", icon: "🌿", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "yaoyao" },
    { id: 43, name: "Candace", element: "hydro", rarity: 4, weapon: "polearm", icon: "💧", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "candace" },
    { id: 44, name: "Nilou", element: "hydro", rarity: 5, weapon: "sword", icon: "💧", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "nilou" },
    { id: 45, name: "Cyno", element: "electro", rarity: 5, weapon: "polearm", icon: "⚡", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "cyno" },
    { id: 46, name: "Layla", element: "cryo", rarity: 4, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "layla" },
    { id: 47, name: "Wanderer", element: "anemo", rarity: 5, weapon: "catalyst", icon: "🌪️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "wanderer" },
    { id: 48, name: "Faruzan", element: "anemo", rarity: 4, weapon: "bow", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "faruzan" },
    { id: 50, name: "Mika", element: "cryo", rarity: 4, weapon: "polearm", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "mika" },
    
    // Personnages Version 4.0-4.8 (Fontaine)
    { id: 51, name: "Lyney", element: "pyro", rarity: 5, weapon: "bow", icon: "🔥", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "lyney" },
    { id: 52, name: "Yelan", element: "hydro", rarity: 5, weapon: "bow", icon: "💧", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "yelan" },
    { id: 53, name: "Freminet", element: "cryo", rarity: 4, weapon: "claymore", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "freminet" },
    { id: 54, name: "Lynette", element: "anemo", rarity: 4, weapon: "sword", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "lynette" },
    { id: 55, name: "Wriothesley", element: "cryo", rarity: 5, weapon: "catalyst", icon: "❄️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "wriothesley" },
    { id: 56, name: "Neuvillette", element: "hydro", rarity: 5, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "neuvillette" },
    { id: 57, name: "Furina", element: "hydro", rarity: 5, weapon: "sword", icon: "💧", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "furina" },
    { id: 58, name: "Charlotte", element: "cryo", rarity: 4, weapon: "catalyst", icon: "❄️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "charlotte" },
    { id: 59, name: "Navia", element: "geo", rarity: 5, weapon: "claymore", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "navia" },
    { id: 60, name: "Chevreuse", element: "pyro", rarity: 4, weapon: "polearm", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "chevreuse" },
    
    // Personnages Version 5.0-5.8 (Natlan)
    { id: 61, name: "Arlecchino", element: "pyro", rarity: 5, weapon: "polearm", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "arlecchino" },
    { id: 62, name: "Clorinde", element: "electro", rarity: 5, weapon: "sword", icon: "⚡", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "clorinde" },
    { id: 63, name: "Sigewinne", element: "hydro", rarity: 4, weapon: "bow", icon: "💧", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "sigewinne" },
    { id: 64, name: "Sethos", element: "electro", rarity: 4, weapon: "bow", icon: "⚡", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "sethos" },
    { id: 65, name: "Emilie", element: "dendro", rarity: 4, weapon: "polearm", icon: "🌿", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "emilie" },
    { id: 66, name: "Mualani", element: "hydro", rarity: 5, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "mualani" },
    { id: 67, name: "Kachina", element: "geo", rarity: 4, weapon: "polearm", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "kachina" },
    { id: 68, name: "Kinich", element: "dendro", rarity: 5, weapon: "claymore", icon: "🌿", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "kinich" },
    { id: 69, name: "Chasca", element: "anemo", rarity: 5, weapon: "bow", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "chasca" },
    { id: 70, name: "Iansan", element: "electro", rarity: 4, weapon: "catalyst", icon: "⚡", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "iansan" },
    { id: 81, name: "Xilonen", element: "geo", rarity: 5, weapon: "sword", icon: "🪨", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "xilonen" },
    { id: 82, name: "Ororon", element: "electro", rarity: 4, weapon: "bow", icon: "⚡", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "ororon" },
    { id: 83, name: "Citlali", element: "cryo", rarity: 5, weapon: "catalyst", icon: "❄️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "citlali" },
    { id: 84, name: "Lan Yan", element: "anemo", rarity: 4, weapon: "catalyst", icon: "🌪️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "lan_yan" },
    { id: 85, name: "Varesa", element: "anemo", rarity: 5, weapon: "sword", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "varesa" },
    { id: 86, name: "Mavuika", element: "pyro", rarity: 5, weapon: "claymore", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "mavuika" },
    { id: 87, name: "Chasca", element: "anemo", rarity: 5, weapon: "bow", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "chasca" },
    { id: 88, name: "Iansan", element: "electro", rarity: 4, weapon: "catalyst", icon: "⚡", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "iasan" },
    { id: 68, name: "Amber", element: "pyro", rarity: 4, weapon: "bow", icon: "🔥", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "amber" },
    { id: 69, name: "Kaeya", element: "cryo", rarity: 4, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "kaeya" },
    { id: 70, name: "Lisa", element: "electro", rarity: 4, weapon: "catalyst", icon: "⚡", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "lisa" },
    { id: 71, name: "Razor", element: "electro", rarity: 4, weapon: "claymore", icon: "⚡", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "razor" },
    { id: 72, name: "Barbara", element: "hydro", rarity: 4, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "barbara" },
    { id: 73, name: "Xiangling", element: "pyro", rarity: 4, weapon: "polearm", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "xiangling" },
    { id: 74, name: "Aloy", element: "cryo", rarity: 4, weapon: "bow", icon: "❄️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "aloy" },
    { id: 79, name: "Tartaglia", element: "hydro", rarity: 5, weapon: "bow", icon: "💧", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "tartaglia" },
    { id: 80, name: "Zhongli", element: "geo", rarity: 5, weapon: "polearm", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "zhongli" },
    { id: 81, name: "Yoimiya", element: "pyro", rarity: 5, weapon: "bow", icon: "🔥", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "yoimiya" },
    { id: 82, name: "Arataki Itto", element: "geo", rarity: 5, weapon: "claymore", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "arataki_itto" },
    { id: 83, name: "Kaedehara Kazuha", element: "anemo", rarity: 5, weapon: "sword", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "kaedehara_kazuha" },
    { id: 84, name: "Kamisato Ayato", element: "hydro", rarity: 5, weapon: "sword", icon: "💧", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "kamisato_ayato" },
    { id: 85, name: "Sangonomiya Kokomi", element: "hydro", rarity: 5, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "sangonomiya_kokomi" },
    { id: 86, name: "Thoma", element: "pyro", rarity: 4, weapon: "polearm", icon: "🔥", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "thoma" },
    { id: 87, name: "Sayu", element: "anemo", rarity: 4, weapon: "claymore", icon: "🌪️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "sayu" },
    { id: 88, name: "Shenhe", element: "cryo", rarity: 5, weapon: "polearm", icon: "❄️", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "shenhe" },
    { id: 89, name: "Yae Miko", element: "electro", rarity: 5, weapon: "catalyst", icon: "⚡", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "yae_miko" },
    { id: 90, name: "Yun Jin", element: "geo", rarity: 4, weapon: "polearm", icon: "🪨", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "yun_jin" },
    { id: 91, name: "Kaveh", element: "dendro", rarity: 4, weapon: "claymore", icon: "🌿", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "kaveh" },
    { id: 92, name: "Kirara", element: "dendro", rarity: 4, weapon: "sword", icon: "🌿", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "kirara" },
    { id: 93, name: "Baizhu", element: "dendro", rarity: 5, weapon: "catalyst", icon: "🌿", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "baizhu" },
    { id: 94, name: "Dori", element: "electro", rarity: 4, weapon: "claymore", icon: "⚡", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "dori" },

    { id: 95, name: "Columbina", element: "hydro", rarity: 5, weapon: "catalyst", icon: "💧", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "columbina" },
    { id: 96, name: "Escoffier", element: "cryo", rarity: 5, weapon: "catalyst", icon: "❄️", baseAtk: 306, critRate: 24.2, critDmg: 38.4, avatar: "escoffier" },
    { id: 97, name: "Nefer", element: "dendro", rarity: 5, weapon: "sword", icon: "🌿", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "nefer" },
    { id: 98, name: "Ifa", element: "anemo", rarity: 4, weapon: "bow", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "ifa" },
    { id: 100, name: "Jahoda", element: "anemo", rarity: 4, weapon: "polearm", icon: "🌪️", baseAtk: 274, critRate: 24.2, critDmg: 38.4, avatar: "jahoda" },
    { id: 101, name: "Aino", element: "hydro", rarity: 4, weapon: "claymore", icon: "💧", baseAtk: 334, critRate: 24.2, critDmg: 38.4, avatar: "aino" },
    { id: 102, name: "Voyager Pyro", element: "pyro", rarity: 5, weapon: "sword", icon: "🔥", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_pyro" },
    { id: 103, name: "Voyager Hydro", element: "hydro", rarity: 5, weapon: "sword", icon: "💧", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_hydro" },
    { id: 104, name: "Voyager Anemo", element: "anemo", rarity: 5, weapon: "sword", icon: "🌪️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_anemo" },
    { id: 105, name: "Voyager Electro", element: "electro", rarity: 5, weapon: "sword", icon: "⚡", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_electro" },
    { id: 106, name: "Voyager Dendro", element: "dendro", rarity: 5, weapon: "sword", icon: "🌿", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_dendro" },
    { id: 107, name: "Voyager Geo", element: "geo", rarity: 5, weapon: "sword", icon: "🪨", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_geo" },
    { id: 108, name: "Voyager Cryo", element: "cryo", rarity: 5, weapon: "sword", icon: "❄️", baseAtk: 301, critRate: 24.2, critDmg: 38.4, avatar: "voyager_cryo" }

    // Nouveaux personnages
];

// Multiplicateurs de dégâts par type de compétence
const damageMultipliers = {
    normal: {
        sword: [0.44, 0.43, 0.54, 0.56, 0.68],
        claymore: [0.63, 0.62, 0.77, 0.81, 0.98],
        polearm: [0.49, 0.48, 0.60, 0.63, 0.76],
        bow: [0.41, 0.40, 0.50, 0.52, 0.63],
        catalyst: [0.85, 0.84, 1.05, 1.10, 1.33]
    },
    charged: {
        sword: [1.24, 1.55],
        claymore: [0.88, 1.10],
        polearm: [0.87, 1.09],
        bow: [0.43, 1.24],
        catalyst: [1.28]
    },
    skill: {
        sword: 2.00,
        claymore: 2.50,
        polearm: 2.20,
        bow: 1.80,
        catalyst: 2.40
    },
    burst: {
        sword: 4.50,
        claymore: 5.20,
        polearm: 4.80,
        bow: 4.00,
        catalyst: 5.60
    }
};

// Fonctions utilitaires
function getElementColor(element) {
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
}

function getRarityColor(rarity) {
    return rarity === 5 ? '#ffc107' : '#6c757d';
}

function getRandomCharacters(count) {
    const shuffled = [...characters].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function filterCharactersByElement(element) {
    if (element === 'all') return characters;
    return characters.filter(char => char.element === element);
}
