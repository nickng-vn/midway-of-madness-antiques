
const U="https://esports.ru/wp-content/uploads/";
const X={"Vambrace":"2026/04/vambrace.jpg","Quickening Charm":"2026/04/quickening-charm.jpg","Reaver":"2026/09/reaver.jpg","Phase Boots":"2023/03/phase-boots.jpg","Mask of Madness":"2023/06/mask-of-madness.jpg","Vampire Fangs":"2026/04/vampire-fangs.jpg","Fairy's Trinket":"2026/04/fairys-trinket.jpg","Chasm Stone":"2026/03/imgi_468_chasm_stone.jpg","Kaya and Sange":"2023/06/kaya-and-sange.jpg","Sange and Yasha":"2023/05/sange-and-yasha.jpg","Boots of Speed":"2023/07/boots-of-speed.jpg","Force Staff":"2023/05/force-staff.jpg","Aether Lens":"2023/05/aether-lens.jpg","Vanguard":"2025/09/vanguard.jpg","Wind Lace":"2023/06/wind-lace.jpg","Broom Handle":"2026/04/broom-handle.jpg","Pelt of the Old Wolf":"2026/12/imgi_82_pelt-of-the-old-wolf-88.jpg","Keen Optic":"2026/04/keen-optic.jpg","Glimmer Cape":"2023/05/glimmer-cape.jpg","Necronomicon III":"2025/02/necronomicon_1.jpg","Enchanted Quiver":"2026/04/enchanted-quiver.jpg","Dagon V":"2025/02/dagon_itemicon_dota2_gameasset.jpg","Recipe":"2025/02/latest-2.jpg"};
const SUB=["Vambrace","Enchanted Quiver","Pelt of the Old Wolf","Broom Handle","Vampire Fangs","Fairy's Trinket","Quickening Charm","Keen Optic"];
const src=n=>U+(X[n]||"2025/02/"+n.toLowerCase().replace(/'/g,"").replace(/ /g,"_")+"_itemicon_dota2_gameasset.jpg");
// name, icon, cost, pool, recipe (| = alternative builds, R = recipe scroll cost), stats, abilities
const A=[
["Treads of Ermacor","2026/12/imgi_33_treads-of-ermacor-88.jpg",5400,19,"Power Treads+Vambrace+R2000","+70 move speed; +30 attack speed; +12 all attributes; +30 chosen attribute","Active, Switch Attribute: changes the chosen attribute. Strength gives +275 HP and +5 HP regen, agility +8 armor and +40 attack speed, intelligence +12% max mana and +5 mana regen. Move speed from several boots doesn't stack."],
["Spell Prism","2026/12/imgi_37_spell-prism-88.jpg",5400,29,"Quickening Charm+Ultimate Orb+R600","+15 all attributes; +20% cooldown reduction; +8 HP regen; +4 mana regen","Passive: 20% cooldown reduction that stacks with Octarine Core. Available to every hero."],
["Watcher's Gaze","2026/12/imgi_40_watchers-gaze-88.jpg",5975,10,"Desolator+Helm of Iron Will+R1500","+80 damage; +8 armor; +8 HP regen","Active, Stone Gaze: turns enemies in a cone to stone for 4s (+25% physical damage taken). 45s cooldown, 75 mana. Passive, Corruption: attacks cut armor by 8 for 7s. Soul Stealer: +2 damage per kill on a corrupted hero, up to +35."],
["Giant's Ring","2026/04/giants-ring.jpg",5700,14,"Ring of Health+Reaver+Ogre Axe+R1200","+40 strength; +5 HP regen","Passive, Giant's Foot: you grow, walk through creeps, and enemies underfoot take magic damage each second equal to 100% of your strength."],
["Slippers of the Abyss","2026/12/imgi_50_slippers-of-the-abyss-88.jpg",5800,16,"Phase Boots+Mask of Madness+Talisman of Evasion+R1150","+65 move speed; +50 damage melee (+25 ranged); +6 armor; +25% lifesteal; +20% evasion","Active, Aqueous Rush: 4s of walking through creeps, +30% move speed, +110 attack speed and 30% slow resistance (ranged heroes get half the speed and slow bonuses). 8s cooldown, 20 mana."],
["Paladin Sword","2026/04/paladin-sword.jpg",4950,26,"Sange+Vampire Fangs+R1000","+45 damage; +20 strength; +30% slow resistance; +15% heal amplification; +20% lifesteal; +10% spell lifesteal","Stats only, no active or passive."],
["Timeless Relic","2024/11/timeless_relic_icon.png",4650,23,"Fairy's Trinket+Mystic Staff+R1000","+225 HP; +35 intelligence; +15% spell amplification; +15% debuff duration; −5% mana costs","Stats only, no active or passive."],
["Havoc Hammer","2026/04/havoc-hammer.jpg",5300,10,"Reaver+Chasm Stone+Mithril Hammer","+35 damage; +35 strength; +60 spell radius","Active, Havoc: pulls enemies within 400 units, deals 195 + 165% of your strength as magic damage and slows 55% for 3s. 10s cooldown. No recipe scroll needed."],
["Wand of the Brine","2026/12/imgi_63_wand-of-the-brine-88.jpg",5500,13,"Mystic Staff+Kaya+R600","+50 intelligence; +10% spell amplification; +20% mana regen amplification","Active, Brinefoam: bubbles an ally for 3s. They are invulnerable and heal 130 HP per second. 20s cooldown, 150 mana."],
["Trident","2026/12/imgi_65_trident-88.jpg",7000,11,"Kaya+Sange+Yasha+R1000|Kaya and Sange+Yasha+R1000|Sange and Yasha+Kaya+R1000|Yasha and Kaya+Sange+R1000","+30 all attributes; +30 damage; +30% status resistance; +30% slow resistance; +30% heal amplification; +30 attack speed; +15% move speed; +15% spell amplification; +30% mana regen amplification; +30% cast speed","Stats only. Does not count toward the achievement for building every antique (that is why it is 21, not 22)."],
["Force Boots","2026/12/imgi_70_force-boots-88.jpg",4800,15,"Boots of Speed+Force Staff+Aether Lens","+115 move speed; +30 HP regen; +175 HP; +10 intelligence; +300 mana; +2.5 mana regen","Active, Force: pushes the target 750 units the way it faces and dispels allies. Passive, Aether: +200 cast range. No recipe scroll needed."],
["Minotaur Horn","2025/02/minotaur_horn.jpg",3925,8,"Sange+Vanguard+Wind Lace","+20 strength; +25% slow resistance; +350 HP; +6 HP regen; +25 move speed","Active, Stampede: charge an enemy at +900 move speed and stun for 1.5s. Enemies in your path are knocked aside for magic damage equal to 25% of your move speed. Debuff immunity during the charge and 3s after. No recipe scroll needed."],
["Penta-Edged Sword","2026/04/penta-edged-sword.jpg",6500,8,"Broom Handle+Broadsword+Sacred Relic+R1500","+87 damage; +7 armor; +100 melee attack range","Passive, Maiming Strike: every 5s the next attack crits for 185%, slows move speed 40% and attack speed by 60 for 3s."],
["Elven Tunic","2026/04/elven-tunic.jpg",5500,13,"Pelt of the Old Wolf+Hyperstone+Talisman of Evasion+R500","+6 armor; +30 move speed; +30% evasion; +60 attack speed","Needs two Talisman of Evasion in total, because the Pelt of the Old Wolf contains one."],
["Telescope","2026/04/telescope.jpg",5675,13,"Keen Optic+Aether Lens+Ultimate Orb","+325 mana; +4 mana regen; +20 intelligence; +15 agility; +15 strength; +150 spell range","Passive, Prescient Aura: allies within 1200 units get +150 cast range, and ranged allies +150 attack range. No recipe scroll needed."],
["Trickster Cloak","2026/04/trickster-cloak.jpg",5925,14,"Solar Crest+Glimmer Cape+R1200","+10 armor; +35 move speed; +25% magic resistance; +225 HP; +225 mana","Active, Glimmering Crest: you and an ally get +5.5 armor, +60 attack speed, +25% move speed and a 550 damage barrier for 7s. After 0.5s you turn invisible and gain +20 move speed while unseen."],
["Devil's Will","2026/12/imgi_92_devils-will-88.jpg",8500,8,"Dagon V+R1100","+11 all attributes; +250 HP; +475 mana; +210 cast range","Active, Energy Burst: 900 magic damage. 12s cooldown, 220 mana. Passive, Profane Power: killing captains with Energy Burst permanently upgrades it (+100 damage, +30 range per level; 1 captain for the first level, one more each time). Needs Dagon level 5."],
["Book of the Dead","2025/02/demonicon.png",6450,16,"Necronomicon III+R1250","+35 strength; +45 intelligence","Active, Greater Demonic Summoning: summons 2 demon warriors and 2 archers for 65s. Warriors burn mana, archers dispel and slow and give a move speed aura. 30s cooldown, 150 mana. Needs Necronomicon level 3."],
["Prince's Knife","2026/12/imgi_96_princes-knife-88.jpg",4700,9,"Falcon Blade+Mage Slayer+R750","+200 HP; +18% magic resistance; +5.5 HP regen; +4.3 mana regen; +26 damage","Passive, Hex: every 10s the next attack turns enemies into critters for 1.5s (control-immune targets take 200 magic damage instead). Passive, Mage Slayer: attacks deal 35 magic damage per second for 3s."],
["Khanda","2024/06/khanda.jpg",4600,6,"Phylactery+Crystalys","+6 all attributes; +5.5 HP regen; +2.25 mana regen; +32 damage","Passive, Empower Spell: every 8s a targeted damaging spell adds 150 + 60% of attack damage as magic damage, and that attack part has a 30% chance to crit for 200%. No recipe scroll needed."],
["Ballista","2026/12/imgi_47_ballista-88.jpg",6500,12,"Enchanted Quiver+Dragon Lance+R1800","+15 damage; +15 agility; +10 strength; +10 intelligence; +400 ranged attack range","Passive, Certain Strike: every 4s an attack can't miss and adds 250 magic damage. Passive, Siege Shot: attacks knock enemies back 50 units and deal 65 magic damage."],
["Apex","2026/12/apex-88.jpg",7800,0,"Vambrace+Reaver+R3000|Vambrace+Mystic Staff+R3000|Vambrace+Eaglesong+R3000","+75 primary attribute (+40 to all attributes for Universal heroes); +15 chosen attribute; +10 to the other two","Passive, Apex: grants +75 to your primary attribute (+40 to all attributes for Universal heroes)."],
["Arcanist's Armor","2026/12/arcanists-armor-88.jpg",8250,0,"Consecrated Wraps+Pipe of Insight+Buckler+R1500","+250 health; +5 all attributes; +5 armor; +15 health regeneration; +30% magic resistance","Active, Mega Shield: nearby allies (1200 radius) gain a pure damage barrier that absorbs 425 damage for 8 seconds. Passive, Shield & Consecrated: aura of +5 armor and +10% magic resistance."],
["Vermillion Robe","2026/12/vermillion-robe-88.jpg",9425,0,"Radiance+Crimson Guard+R1000","+300 health; +10 health regeneration; +6 armor; +60 attack damage; +25% evasion","Active, True Flame: lasts 7 seconds and erupts for 200 + 10% max HP magical damage. Passive, Burn, Damage Block & Buckler Aura: 75 magic damage per second (650 radius) and a 60% chance to block damage."],
["Vindicator's Axe","2026/12/vindicators-axe-88.jpg",6250,0,"Mask of Madness+Demon Edge+Yasha+R250","+60 attack damage; +30 attack speed; +20 agility; +9% movement speed; +22% lifesteal","Active, Berserk: +100 attack speed for 6 seconds while silencing you. Passive, Vengeance & Lifesteal: +30 attack damage while silenced and +20 armor while stunned."],
];
const C=[
["Vambrace",2000,"Apex",31,"Bracer+Bracer+R990|Null Talisman+Null Talisman+R990|Wraith Band+Wraith Band+R990","+15 chosen attribute; +10 to the other two","Active, Switch Attributes: strength gives +175 HP and +3 regen, agility +6 armor and +20 attack speed, intelligence +10% max mana and +3 mana regen. Also a required part of Apex and Treads of Ermacor. Since patch 7.42b every hero can build Vambrace: heroes who cannot build Treads of Ermacor still upgrade it into Apex."],
["Enchanted Quiver",2700,"Ballista",12,"Broadsword+Staff of Wizardry+R700","+16 damage; +12 intelligence; +85 ranged attack range","Passive, Certain Strike: every 4s an attack can't miss, +275 magic damage and +385 range for ranged heroes."],
["Pelt of the Old Wolf",1700,"Elven Tunic",13,"Wind Lace+Ring of Protection+Talisman of Evasion","+4 armor; +25 move speed; +16% evasion",""],
["Broom Handle",600,"Penta-Edged Sword",8,"Ring of Protection+Quelling Blade+R325","+50 melee attack range; +10 damage; +4 armor",""],
["Vampire Fangs",1850,"Paladin Sword",26,"Morbid Mask+Voodoo Mask+R300","+16% lifesteal; +12% spell lifesteal",""],
["Fairy's Trinket",850,"Timeless Relic",23,"Fluffy Hat+Mantle of Intelligence+R460","+175 HP; +5 intelligence; +5% spell amplification; −5% mana costs",""],
["Quickening Charm",2000,"Spell Prism",29,"Perseverance+R600","+12% cooldown reduction; +7.5 HP regen; +2.75 mana regen","Passive: cooldown reduction on abilities and items."],
["Keen Optic",600,"Telescope",13,"Sage's Mask+Mantle of Intelligence+R200","+85 spell range; +5 intelligence; +1.4 mana regen",""]
];
const B={"Sange":"Ogre Axe+Belt of Strength+Recipe","Yasha":"Blade of Alacrity+Band of Elvenskin+Recipe","Kaya":"Staff of Wizardry+Robe of the Magi+Recipe","Kaya and Sange":"Kaya+Sange","Sange and Yasha":"Sange+Yasha","Yasha and Kaya":"Yasha+Kaya","Phase Boots":"Boots of Speed+Chainmail+Blades of Attack","Force Staff":"Staff of Wizardry+Fluffy Hat+Recipe","Aether Lens":"Energy Booster+Void Stone+Recipe","Bracer":"Circlet+Gauntlets of Strength+Recipe","Wraith Band":"Circlet+Slippers of Agility+Recipe","Null Talisman":"Circlet+Mantle of Intelligence+Recipe","Power Treads":"Boots of Speed+Gloves of Haste+Belt of Strength","Glimmer Cape":"Shadow Amulet+Shawl+R800","Necronomicon III":"Necronomicon II+R1250","Dagon V":"Dagon IV+R1100","Mask of Madness":"Morbid Mask+Quarterstaff","Perseverance":"Ring of Health+Void Stone","Dragon Lance":"Blade of Alacrity+Belt of Strength+R550","Falcon Blade":"Blades of Attack+Fluffy Hat+Sage's Mask+R250","Mage Slayer":"Perseverance+Cloak+Blades of Attack+Orb of Venom","Desolator":"Mithril Hammer+Mithril Hammer+Orb of Blight","Vanguard":"Vitality Booster+Ring of Health","Crystalys":"Claymore+Blades of Attack+R200","Phylactery":"Perseverance+Diadem+R200","Solar Crest":"Pavise+Chainmail+Wind Lace+R600","Pavise":"Wizard Hat+Fluffy Hat+Ring of Protection+R575","Necronomicon":"Staff of Wizardry+Belt of Strength+R1250","Necronomicon II":"Necronomicon+R1250","Dagon":"Point Booster+Crown+Wizard Hat+R1100","Dagon II":"Dagon+R1100","Dagon III":"Dagon II+R1100","Dagon IV":"Dagon III+R1100","Consecrated Wraps":"Vitality Booster+Shawl+Crown+R700","Pipe of Insight":"Ring of Tarrasque+Cloak+Shawl+R675","Buckler":"Ring of Protection+R250","Radiance":"Sacred Relic+Talisman of Evasion","Crimson Guard":"Vanguard+Buckler+Helm of Iron Will+R625"};
const LOOK={...B};
C.forEach(c=>LOOK[c[0]]=c[4]);
const POOLS={
 "Book of the Dead":"Arc Warden, Crystal Maiden, Dark Seer, Dazzle, Hoodwink, Invoker, Keeper of the Light, Largo, Lina, Muerta, Oracle, Snapfire, Techies, Timbersaw, Venomancer, Void Spirit",
 "Devil's Will":"Crystal Maiden, Invoker, Keeper of the Light, Lina, Oracle, Techies, Timbersaw, Void Spirit",
 "Spell Prism":"Arc Warden, Axe, Crystal Maiden, Dark Seer, Dazzle, Gyrocopter, Hoodwink, Invoker, Keeper of the Light, Kez, Kunkka, Largo, Legion Commander, Lina, Marci, Mars, Mirana, Muerta, Oracle, Snapfire, Sniper, Spirit Breaker, Techies, Timbersaw, Troll Warlord, Ursa, Venomancer, Void Spirit, Windranger",
 "Timeless Relic":"Arc Warden, Axe, Crystal Maiden, Dark Seer, Dazzle, Gyrocopter, Hoodwink, Invoker, Keeper of the Light, Kunkka, Largo, Lina, Mars, Mirana, Muerta, Oracle, Snapfire, Sniper, Spirit Breaker, Techies, Timbersaw, Venomancer, Void Spirit",
 "Telescope":"Crystal Maiden, Dazzle, Hoodwink, Invoker, Keeper of the Light, Largo, Lina, Muerta, Oracle, Snapfire, Sniper, Techies, Venomancer",
 "Wand of the Brine":"Crystal Maiden, Dark Seer, Dazzle, Hoodwink, Keeper of the Light, Largo, Lina, Muerta, Oracle, Snapfire, Techies, Venomancer, Void Spirit",
 "Force Boots":"Arc Warden, Crystal Maiden, Dark Seer, Dazzle, Hoodwink, Invoker, Keeper of the Light, Largo, Lina, Mirana, Oracle, Snapfire, Techies, Timbersaw, Venomancer",
 "Trickster Cloak":"Crystal Maiden, Dark Seer, Dazzle, Hoodwink, Keeper of the Light, Largo, Mirana, Oracle, Snapfire, Spirit Breaker, Techies, Timbersaw, Venomancer, Windranger",
 "Elven Tunic":"Axe, Gyrocopter, Kez, Legion Commander, Lina, Marci, Mars, Mirana, Sniper, Spirit Breaker, Troll Warlord, Ursa, Void Spirit",
 "Giant's Ring":"Axe, Dark Seer, Kunkka, Largo, Legion Commander, Marci, Mars, Snapfire, Spirit Breaker, Techies, Timbersaw, Troll Warlord, Ursa, Venomancer",
 "Minotaur Horn":"Axe, Dark Seer, Kunkka, Legion Commander, Marci, Mars, Spirit Breaker, Timbersaw",
 "Treads of Ermacor":"Arc Warden, Axe, Gyrocopter, Hoodwink, Invoker, Kez, Kunkka, Legion Commander, Lina, Marci, Mars, Mirana, Muerta, Snapfire, Sniper, Troll Warlord, Ursa, Void Spirit, Windranger",
 "Trident":"Arc Warden, Invoker, Keeper of the Light, Kez, Mirana, Oracle, Spirit Breaker, Techies, Venomancer, Void Spirit, Windranger",
 "Ballista":"Arc Warden, Gyrocopter, Hoodwink, Invoker, Lina, Mirana, Muerta, Snapfire, Sniper, Troll Warlord, Venomancer, Windranger",
 "Khanda":"Arc Warden, Hoodwink, Largo, Lina, Oracle, Sniper",
 "Paladin Sword":"Arc Warden, Axe, Crystal Maiden, Dark Seer, Gyrocopter, Invoker, Keeper of the Light, Kez, Kunkka, Largo, Legion Commander, Lina, Marci, Mars, Mirana, Muerta, Oracle, Snapfire, Sniper, Spirit Breaker, Timbersaw, Troll Warlord, Ursa, Venomancer, Void Spirit, Windranger",
 "Penta-Edged Sword":"Axe, Kez, Kunkka, Legion Commander, Marci, Mars, Troll Warlord, Ursa",
 "Prince's Knife":"Arc Warden, Gyrocopter, Hoodwink, Kez, Marci, Muerta, Spirit Breaker, Void Spirit, Windranger",
 "Slippers of the Abyss":"Gyrocopter, Kez, Kunkka, Legion Commander, Lina, Marci, Mirana, Muerta, Snapfire, Sniper, Spirit Breaker, Troll Warlord, Ursa, Venomancer, Void Spirit, Windranger",
 "Arcanist's Armor":"Axe, Crystal Maiden, Dark Seer, Dazzle, Keeper of the Light, Largo, Legion Commander, Marci, Mars, Oracle, Spirit Breaker, Techies, Timbersaw",
 "Vermillion Robe":"Axe, Kunkka, Largo, Legion Commander, Marci, Mars, Spirit Breaker, Timbersaw, Venomancer",
 "Vindicator's Axe":"Gyrocopter, Kez, Legion Commander, Lina, Marci, Mirana, Muerta, Snapfire, Sniper, Spirit Breaker, Troll Warlord, Ursa, Venomancer, Void Spirit, Windranger",
 "Watcher's Gaze":"Arc Warden, Hoodwink, Kez, Kunkka, Legion Commander, Snapfire, Sniper, Troll Warlord, Ursa, Windranger",
 "Havoc Hammer":"Axe, Dark Seer, Kunkka, Largo, Legion Commander, Mars, Snapfire, Spirit Breaker, Techies, Timbersaw",
};
// hero -> antiques: which heroes can build which antique (pool data; sub-recipes follow the antique they upgrade into)
const POOL={};Object.entries(POOLS).forEach(([a,hs])=>POOL[a]=new Set(hs.split(", ")));
// ---- Patch 7.42b (10 Dec 2026): two new heroes. Their full pools ("Shop Antique Pool", 13 antiques each) come from their
// hero pages on midwaymadness.org. Every other pool above is unchanged.
const NEWPOOL={
 "Dawnbreaker":["Apex","Vindicator's Axe","Vermillion Robe","Arcanist's Armor","Paladin Sword","Penta-Edged Sword","Elven Tunic","Giant's Ring","Havoc Hammer","Minotaur Horn","Spell Prism","Timeless Relic","Treads of Ermacor"],
 "Bex & Bogg":["Apex","Arcanist's Armor","Timeless Relic","Spell Prism","Wand of the Brine","Book of the Dead","Devil's Will","Trident","Trickster Cloak","Force Boots","Havoc Hammer","Paladin Sword","Treads of Ermacor"]
};
Object.entries(NEWPOOL).forEach(([h,l])=>l.forEach(a=>POOL[a]&&POOL[a].add(h)));
const HEROES=[...new Set([...Object.values(POOLS).flatMap(v=>v.split(", ")),...Object.keys(NEWPOOL)])].sort();
POOL.Apex=new Set(HEROES);      // Apex: every hero
POOL.Vambrace=new Set(HEROES);  // every hero can build Vambrace (Apex needs it)
const UNKNOWN=new Set();        // heroes whose pool is not published yet (none right now)
const KNOWN=HEROES.filter(h=>!UNKNOWN.has(h));   // used for "All N heroes"
A.forEach(a=>a[3]=POOL[a[0]].size);C.forEach(c=>c[3]=POOL[c[2]].size);   // pool sizes follow the pools
const heroCount=h=>A.filter(a=>POOL[a[0]].has(h)).length;
const heroesFor=n=>{const c=C.find(x=>x[0]==n),k=c?c[2]:n;return POOL[k]?[...POOL[k]].sort():[]};
// Who can build n, split into labelled groups (Vambrace has two: with / without the Treads upgrade)
const heroGroups=n=>{
  const all=heroesFor(n);
  if(n!="Vambrace")return [{label:"",heroes:all}];
  const up=heroesFor("Treads of Ermacor");
  return [{label:"Can build Vambrace and upgrade it into Apex or Treads of Ermacor",heroes:all.filter(h=>up.includes(h))},
          {label:"Can build Vambrace and upgrade it into Apex only (cannot upgrade it to Treads of Ermacor)",heroes:all.filter(h=>!up.includes(h))}];
};
const canMake=(h,n)=>{if(!h||UNKNOWN.has(h))return true;const c=C.find(x=>x[0]==n),k=c?c[2]:n;return !POOL[k]||POOL[k].has(h)};
const g=n=>n.toLocaleString("en-US");
const ph=n=>`<span class=ph>${n[0]}</span>`;
const loc=s=>"images/"+s.slice(U.length).replace(/\//g,"_");
function img(s,n){return `<img src="${loc(s)}" data-r="${s}" alt="${n}" loading="lazy" referrerpolicy="no-referrer" onerror="fb(this)">`}
function fb(i){if(i.dataset.r&&!i.dataset.t){i.dataset.t=1;i.src=i.dataset.r}else i.replaceWith(Object.assign(document.createElement("span"),{className:"ph",textContent:i.alt[0]}))}

const AR={};A.forEach(a=>AR[a[0]]=a[4]);
const ALTS=n=>(AR[n]||LOOK[n]||"").split("|").filter(Boolean);
const REC=(n,o=0)=>{const a=ALTS(n);return a[o]||a[0]||""};
const isScroll=p=>p=="Recipe"||/^R\d+$/.test(p);
const COST={};A.forEach(a=>COST[a[0]]=a[2]);C.forEach(c=>COST[c[0]]=c[1]);
let S={plan:[],qty:{},opt:{},owned:{},open:{},hero:"",hl:{},mode:"full"};
try{S={...S,...JSON.parse(localStorage.getItem("mom-plan")||"{}")};S.plan=S.plan.filter(n=>COST[n])}catch(e){}
const saveS=()=>{try{localStorage.setItem("mom-plan",JSON.stringify(S))}catch(e){}};
