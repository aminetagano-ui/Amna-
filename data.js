/* Données Amna Douceur — reprises de la maquette Figma */
const SHARED_INGR_NOTE = ' Liste indicative, à confirmer avec la fiche finale du produit.';
const PRODUCTS = [
  { id:'karite', name:'Baume de karité', sub:'Nourrit & protège', size:'250 ml', price:3000, who:'femme', tag:'Karité naturel', type:'jar', tone:['#F3D9CB','#C98E6E'],
    needs:['secheresse','casse'], tex:['crepus','boucles'],
    desc:'Un cocon nourrissant pour les longueurs sèches et les pointes en manque de douceur.',
    benefits:['Nourrit les longueurs et les pointes','Aide à préserver la souplesse','Sublime les cheveux sans les alourdir'],
    gesture:'Chauffez une noisette entre les mains et appliquez sur les longueurs humides. Pour les enfants, application par un adulte.',
    ingr:'Beurre de karité, huile de baobab, extrait de néré, glycérine végétale.', rtip:'Sur cheveux humides, appliquez une petite noisette.' },
  { id:'baobab', name:'Huile de baobab', sub:'Scelle l’hydratation', size:'250 ml', price:3500, who:'femme', tag:'Huile naturelle', type:'dropper', tone:['#F6E3C4','#B97A3C'],
    needs:['secheresse','casse'], tex:['crepus','boucles','ondules'],
    desc:'Une huile légère pour sceller l’hydratation et apporter de la brillance aux longueurs.',
    benefits:['Aide à sceller l’hydratation','Apporte de la brillance','Se glisse dans une routine simple'],
    gesture:'Après le baume, déposez quelques gouttes sur les longueurs et les pointes. Évitez le cuir chevelu si vos cheveux sont gras.',
    ingr:'Huile de baobab, huile de ricin, vitamine E.', rtip:'Quelques gouttes sur les pointes suffisent.' },
  { id:'nere', name:'Shampooing au néré', sub:'Nettoie en douceur', size:'250 ml', price:2500, who:'femme', tag:'Nettoie en douceur', type:'pump', tone:['#F4D3DF','#A8475F'],
    needs:['cuir','demelage'], tex:['crepus','boucles','ondules'],
    desc:'Un shampooing doux qui nettoie sans assécher, pensé pour les cheveux crépus et bouclés.',
    benefits:['Nettoie sans agresser','Laisse les cheveux souples','Mousse légère'],
    gesture:'Massez sur le cuir chevelu humide, rincez abondamment, puis enchaînez avec votre soin hydratant.',
    ingr:'Extrait de néré, base lavante douce, glycérine végétale.', rtip:'Massez délicatement le cuir chevelu, puis rincez.' },
  { id:'serum', name:'Sérum naturel', sub:'30 ml · Formule naturelle', size:'30 ml', price:3500, who:'femme', tag:'Formule naturelle', type:'dropper', tone:['#EFD6E4','#8C2D5B'],
    needs:['pousse','cuir'], tex:['crepus','boucles','ondules'],
    desc:'Un sérum léger pour accompagner le cuir chevelu et les longueurs au quotidien.',
    benefits:['Texture légère, non collante','Accompagne le cuir chevelu','Utilisable en petite quantité'],
    gesture:'Déposez quelques gouttes sur le cuir chevelu propre, massez doucement du bout des doigts.',
    ingr:'Huiles végétales, extraits de plantes, vitamine E.', rtip:'Quelques gouttes sur le cuir chevelu propre, massez doucement.' },
  { id:'quotidien', name:'Soin quotidien', sub:'250 ml · Rituel douceur', size:'250 ml', price:4000, who:'femme', tag:'Rituel douceur', type:'pump', tone:['#F9E0E7','#D81B60'],
    needs:['secheresse','demelage','eclat'], tex:['boucles','ondules'],
    desc:'Un soin à utiliser chaque jour pour garder les boucles souples et définies.',
    benefits:['Hydrate au quotidien','Aide à définir les boucles','Sans rinçage'],
    gesture:'Sur cheveux légèrement humides, répartissez une noisette de la racine aux pointes.',
    ingr:'Beurre de karité, aloé vera, glycérine végétale.', rtip:'Une noisette sur cheveux légèrement humides, de la racine aux pointes.' },
  { id:'brume', name:'Brume douceur', sub:'250 ml · Geste fraîcheur', size:'250 ml', price:2000, who:'femme', tag:'Geste fraîcheur', type:'spray', tone:['#E4EEF3','#7FA9BD'],
    needs:['secheresse','demelage'], tex:['crepus','boucles','ondules'],
    desc:'Une brume légère pour rafraîchir et réhydrater les cheveux entre deux lavages.',
    benefits:['Rafraîchit les longueurs','Réhydrate entre deux lavages','Parfum discret'],
    gesture:'Vaporisez à 20 cm sur cheveux secs ou humides, puis lissez avec les mains.',
    ingr:'Eau florale, aloé vera, glycérine végétale.', rtip:'Vaporisez à 20 cm, puis lissez avec les mains.' },
  { id:'serumcuir', name:'Sérum cuir chevelu', sub:'Apaise & purifie · 50 ml', size:'50 ml', price:3000, who:'homme', tag:'Cuir chevelu', type:'dropper', tone:['#DCE7DF','#4F7A63'],
    needs:['cuir','pousse'], tex:['crepus','boucles','ondules'],
    desc:'Un sérum frais pour le cuir chevelu, adapté aux nattes, aux locks et aux coupes courtes.',
    benefits:['Sensation de fraîcheur','Texture légère','Convient aux coiffures protectrices'],
    gesture:'Appliquez sur le cuir chevelu entre les nattes ou les locks, puis massez doucement.',
    ingr:'Huile de jojoba, extrait de menthe, vitamine E.', rtip:'Appliquez sur le cuir chevelu, puis massez doucement.' },
  { id:'locks', name:'Brume fraîcheur locks', sub:'Rafraîchit · 200 ml', size:'200 ml', price:2500, who:'homme', tag:'Pour les locks', type:'spray', tone:['#DDE9E6','#5C8E85'],
    needs:['cuir','secheresse'], tex:['crepus','boucles'],
    desc:'Une brume légère qui rafraîchit les locks et les nattes sans les alourdir.',
    benefits:['Rafraîchit sans alourdir','Aide à garder les locks souples','Utilisable chaque jour'],
    gesture:'Vaporisez sur les locks ou les nattes, puis laissez sécher à l’air libre.',
    ingr:'Eau florale, glycérine végétale, extrait de menthe.', rtip:'Vaporisez sur les locks ou les nattes, laissez sécher à l’air libre.' },
  { id:'barbe', name:'Baume barbe & locks', sub:'Adoucit & nourrit · 250 ml', size:'250 ml', price:3000, who:'homme', tag:'Barbe et locks', type:'jar', tone:['#E9DCCB','#8A6A4A'],
    needs:['secheresse','casse'], tex:['crepus','boucles'],
    desc:'Un baume nourrissant pour adoucir la barbe et entretenir les locks.',
    benefits:['Adoucit la barbe','Nourrit les locks','Texture riche mais facile à étaler'],
    gesture:'Réchauffez une noisette entre les paumes, puis passez sur la barbe ou le long des locks.',
    ingr:'Beurre de karité, huile de ricin, cire d’abeille.', rtip:'Réchauffez une noisette entre les paumes, puis passez sur la barbe ou les locks.' },
  { id:'demelant', name:'Démêlant sans rinçage', sub:'Démêle en douceur · 200 ml', size:'200 ml', price:2500, who:'enfant', tag:'Pour les petits', type:'spray', tone:['#FBE5D0','#E39A5C'],
    needs:['demelage','casse'], tex:['crepus','boucles','ondules'],
    desc:'Un démêlant doux qui facilite le coiffage des enfants, sans rinçage.',
    benefits:['Démêle en douceur','Facilite le coiffage','Sans rinçage'],
    gesture:'Application par un adulte. Vaporisez sur cheveux humides, puis démêlez mèche par mèche.',
    ingr:'Aloé vera, glycérine végétale, extrait de karité.', rtip:'Application par un adulte : vaporisez, puis démêlez mèche par mèche.' },
  { id:'shampenfant', name:'Shampooing doux enfant', sub:'Nettoie en douceur · 250 ml', size:'250 ml', price:2500, who:'enfant', tag:'Pour les petits', type:'pump', tone:['#FCE8EF','#E27AA0'],
    needs:['cuir','demelage'], tex:['crepus','boucles','ondules'],
    desc:'Un shampooing très doux pour les cheveux et le cuir chevelu des enfants.',
    benefits:['Nettoie en douceur','Formule douce','Ne pique pas les yeux, selon la fiche finale'],
    gesture:'Application par un adulte. Massez doucement sur cheveux mouillés, puis rincez à l’eau tiède.',
    ingr:'Base lavante douce, aloé vera, glycérine végétale.', rtip:'Application par un adulte : massez doucement, puis rincez à l’eau tiède.' },
  { id:'lait', name:'Lait capillaire câlin', sub:'Hydrate & assouplit · 250 ml', size:'250 ml', price:3000, who:'enfant', tag:'Pour les petits', type:'pump', tone:['#F7EAD9','#C9906B'],
    needs:['secheresse','demelage'], tex:['crepus','boucles','ondules'],
    desc:'Un lait léger qui hydrate et assouplit les cheveux des enfants.',
    benefits:['Hydrate et assouplit','Texture légère','Parfum doux'],
    gesture:'Application par un adulte. Répartissez une petite quantité sur cheveux légèrement humides.',
    ingr:'Beurre de karité, aloé vera, glycérine végétale.', rtip:'Application par un adulte : une petite quantité sur cheveux légèrement humides.' },
];
const BY_ID = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const HOME_ESSENTIALS = ['karite', 'baobab'];
const HOME_DISCOVER = ['quotidien', 'brume'];

const NEEDS = [['all','Tous les besoins'],['secheresse','Sécheresse'],['casse','Casse'],['pousse','Pousse & chute'],['cuir','Cuir chevelu'],['demelage','Démêlage']];
const BUDGETS = [['all','Tous les budgets'],['b25','2 500 F et moins'],['b30','3 000 F'],['b35','3 500 F et plus']];
const TEXTURES = [['all','Toutes les textures'],['crepus','Crépus'],['boucles','Bouclés'],['ondules','Ondulés']];

const SEG_COPY = {
  all:    { count:n => `${n} soin${n>1?'s':''} · Pour toute la famille`, text:'Femmes, hommes et enfants : trouvez le geste adapté à vos cheveux.' },
  femme:  { count:n => `${n} soin${n>1?'s':''} pour elle`, text:'Sécheresse, casse, définition des boucles : des gestes simples pour vos cheveux crépus, bouclés ou ondulés.' },
  homme:  { count:n => `${n} soin${n>1?'s':''} pour lui`, text:'Cuir chevelu, sécheresse, casse : une routine courte et efficace, sans prise de tête.' },
  enfant: { count:n => `${n} soin${n>1?'s':''} pour les petits`, text:'Démêlage tout doux, lavage et hydratation : des soins pensés pour les cheveux des enfants.' },
};

/* Diagnostic */
const DIAG = {
  who:     { step:1, title:'Pour qui préparons-nous cette routine ?', sub:'Une attention différente, la même douceur.', opts:[['femme','Femme','tile-femme'],['homme','Homme','tile-homme'],['enfant','Enfant','tile-enfant']], note:'Pour un enfant, le diagnostic est rempli par un parent ou un adulte responsable.' },
  texture: { step:2, title:'Comment décririez-vous vos cheveux ?', sub:'Choisissez la texture la plus proche de la vôtre.', opts:[['crepus','Crépus','tex-crepus'],['boucles','Bouclés','tex-boucles'],['frises','Frisés','tex-frises'],['lisses','Lisses ou ondulés','tex-lisses']], note:'Toutes les textures sont belles. Ce repère nous aide à guider vos gestes.' },
  test:    { step:3, title:'Étirez un cheveu mouillé.<br>Que se passe-t-il ?', sub:'Un petit test de 30 secondes pour connaître la force de vos cheveux.', opts:[['casse','Il casse'],['revient','Il revient'],['etire','Il reste étiré'],['nsp','Je ne sais pas']], note:'' },
  need:    { step:4, title:'De quoi vos cheveux ont-ils le plus besoin ?', sub:'Sélectionnez votre priorité du moment.', opts:[['secheresse','Nutrition & sécheresse'],['casse','Casse & fragilité'],['demelage','Douceur & démêlage'],['eclat','Éclat & souplesse'],['pousse','Pousse & longueur']], note:'Une seule priorité pour commencer. Votre routine pourra évoluer avec vous.' },
  budget:  { step:5, title:'Quel est votre budget par soin ?', sub:'Choisissez la tranche qui vous convient.', opts:[['lt2000','2 000','F CFA ou moins'],['b2','2 000 – 3 000','F CFA'],['b3','3 000 – 4 000','F CFA'],['any','Peu importe','Selon mes besoins']], note:'Nos soins coûtent de 2 000 à 4 000 F CFA. Aucune obligation d’achat.' },
  rhythm:  { step:6, title:'Quel est votre rythme de lavage ?', sub:'Une routine douce s’adapte aussi à vos habitudes.', opts:[['w1','1 fois','par semaine'],['w2','2 fois','par semaine'],['w10','10 à 15','jours']], note:'Les bons gestes comptent autant que les produits. On vous accompagne pas à pas.' },
};
const COIFFURES = [['libres','Libres','coif-libres'],['tresses','Tresses','coif-tresses'],['chignon','Chignon','coif-chignon'],['perruque','Perruque','coif-perruque']];
const LABELS = {
  who:{femme:'Femme',homme:'Homme',enfant:'Enfant'},
  texture:{crepus:'Crépus',boucles:'Bouclés',frises:'Frisés',lisses:'Lisses ou ondulés'},
  need:{secheresse:'Nutrition & sécheresse',casse:'Casse & fragilité',demelage:'Douceur & démêlage',eclat:'Éclat & souplesse',pousse:'Pousse & longueur'},
  test:{casse:'Il casse',revient:'Il revient',etire:'Il reste étiré',nsp:'Je ne sais pas'},
  coif:{libres:'Libres',tresses:'Tresses',chignon:'Chignon',perruque:'Perruque'},
  rhythm:{w1:'Une fois par semaine',w2:'Deux fois par semaine',w10:'Tous les 10 à 15 jours'},
};
const FREQ = { w1:'1 fois par semaine', w2:'2 fois par semaine', w10:'1 fois tous les 10 à 15 jours' };
const BUDGET_CAP = { lt2000:2000, b2:3000, b3:4000, any:Infinity };
const BUDGET_TEXT = { lt2000:'Chaque soin à 2 000 F ou moins', b2:'Chaque soin à moins de 3 000 F', b3:'Chaque soin à moins de 4 000 F', any:'Budget libre' };

/* Routine : 3 gestes (nettoyer, nourrir, sceller) selon le profil */
const ROUTINE_POOLS = {
  femme:  { clean:['nere'], nourish:{ secheresse:'karite', casse:'karite', demelage:'quotidien', eclat:'quotidien', pousse:'serum', chute:'serum' }, seal:['baobab','brume'] },
  homme:  { clean:['nere'], nourish:{ secheresse:'barbe', casse:'barbe', demelage:'barbe', eclat:'barbe', pousse:'serumcuir', chute:'serumcuir' }, seal:['locks','brume'] },
  enfant: { clean:['shampenfant'], nourish:{ secheresse:'lait', casse:'lait', demelage:'lait', eclat:'lait', pousse:'lait', chute:'lait' }, seal:['demelant'] },
};
function buildRoutine(d, cheap){
  const who = d.who || 'femme', need = d.need || 'secheresse', pool = ROUTINE_POOLS[who];
  const cap = BUDGET_CAP[d.budget || 'any'];
  let clean = pool.clean[0], nourish = pool.nourish[need], seal = pool.seal[0];
  const alts = {
    nourish: who==='femme' ? ['karite','serum','quotidien'] : who==='homme' ? ['barbe','serumcuir'] : ['lait'],
    seal: pool.seal, clean: pool.clean,
  };
  const pick = (id, list) => {
    if (!cheap && BY_ID[id].price <= cap) return id;
    const sorted = list.slice().sort((a,b)=>BY_ID[a].price-BY_ID[b].price);
    const ok = sorted.filter(x=>BY_ID[x].price<=cap);
    if (cheap) return sorted[0];
    return ok.length ? ok[ok.length-1] : sorted[0];
  };
  clean = pick(clean, alts.clean); nourish = pick(nourish, alts.nourish); seal = pick(seal, alts.seal);
  return [
    { role:'01 · NETTOYER', id:clean }, { role:'02 · NOURRIR', id:nourish }, { role:'03 · SCELLER', id:seal },
  ];
}

/* Journal */
const ARTICLE = {
  kicker:'HYDRATATION · 4 MIN DE LECTURE', title:'Cheveux secs : 3 gestes qui changent tout.', by:'Le journal Amna Douceur',
  lead:'Les cheveux texturés peuvent avoir besoin d’une attention particulière pour garder leur souplesse. Commencez avec des gestes doux, sans multiplier les produits.',
  steps:[
    ['01 · Hydrater avant de nourrir','Sur des longueurs légèrement humides, répartissez l’eau du bout des doigts. Le karité nourrit et aide à retenir cette hydratation : il ne remplace pas l’eau.'],
    ['02 · Une noisette suffit','Chauffez une petite quantité de baume entre vos mains. Appliquez sur les longueurs, puis les pointes. Ajustez à la densité de vos cheveux pour éviter de les alourdir.'],
    ['03 · Protéger les longueurs','Démêlez doucement des pointes vers les racines. Le soir, une taie ou un foulard en satin aide à limiter les frottements.'],
  ],
  warn:['Écoutez votre cuir chevelu','Arrêtez un produit en cas d’irritation et demandez un avis professionnel. Pour un enfant, faites-vous accompagner.'],
};

/* Contact */
const CONTACT = { wa:'221766834799', waText:'+221 76 683 47 99', email:'Amnadouceur@gmail.com', addr:'Guédiawaye, arrêt Dial Mbaye' };
const DELIVERY_FEE = 1500;
const DEMO_CODE = '1234';
const SEED_REVIEWS = [
  { name:'Fatou', city:'Dakar', stars:5, text:'Mes pointes sont plus souples après deux semaines. Texture riche mais agréable.', demo:true },
  { name:'Awa', city:'Pikine', stars:5, text:'Parfait pour sceller l’hydratation. Je recommande pour les cheveux crépus.', demo:true },
];

/* ---------- Nouveautés (décembre) ---------- */
/* Bilan : textes selon la priorité */
const PRIO = { secheresse:'Hydratation', casse:'Anti-casse', demelage:'Démêlage', eclat:'Éclat', pousse:'Longueurs' };
const RESULT_TITLE = { secheresse:'Vos cheveux ont soif d’hydratation.', casse:'Vos cheveux ont besoin de force.', demelage:'Vos cheveux réclament de la douceur.', eclat:'Vos cheveux veulent retrouver leur éclat.', pousse:'Vos longueurs ont besoin de protection.' };
const LAVAGE = { w1:'1 fois / semaine', w2:'2 fois / semaine', w10:'Tous les 10 à 15 jours' };
const ASTUCES = {
  nuit: { img:'astuce-satin', short:'Protégez vos pointes la nuit avec du satin.', title:'Protégez vos pointes pendant la nuit.', why:'Vos pointes sont fragiles : le satin limite les frottements et garde l’hydratation plus longtemps.',
    steps:['Hydratez légèrement vos longueurs','Attachez en ananas ou en vanilles','Couvrez d’un foulard en satin'] },
  demel: { img:'astuce-peigne', short:'Démêlez sur cheveux humides, par sections.', title:'Démêlez en douceur, sans tirer.', why:'Sur cheveux secs, le peigne arrache les nœuds. Humides et nourris, ils glissent mieux.',
    steps:['Humidifiez et nourrissez vos longueurs','Séparez en 4 à 6 sections','Démêlez des pointes vers les racines'] },
  eclat: { img:'baobab', short:'Scellez l’hydratation avec 2 gouttes d’huile.', title:'Scellez l’hydratation pour plus d’éclat.', why:'Une huile légère sur cheveux hydratés garde l’eau à l’intérieur et apporte de la brillance.',
    steps:['Brumisez légèrement vos longueurs','Chauffez 2 gouttes d’huile dans vos mains','Lissez sur les longueurs et les pointes'] },
  pousse: { img:'serum', short:'Massez doucement le cuir chevelu 2 minutes.', title:'Prenez soin de vos racines.', why:'Un massage doux et des coiffures peu serrées ménagent les bords et le cuir chevelu.',
    steps:['Déposez quelques gouttes sur le cuir chevelu','Massez du bout des doigts, 2 minutes','Évitez les coiffures trop serrées'] },
};
const ASTUCE_OF = { secheresse:'nuit', casse:'nuit', demelage:'demel', eclat:'eclat', pousse:'pousse' };
const HOWTO = {
  clean:  ['Mouillez bien vos cheveux à l’eau tiède.','Massez une noisette sur le cuir chevelu, 1 à 2 minutes.','Rincez sans frotter les longueurs.'],
  nourish:['Sur cheveux humides, prenez une petite noisette.','Chauffez-la entre vos mains.','Appliquez mèche par mèche, des longueurs aux pointes.'],
  seal:   ['Versez 2 à 3 gouttes dans vos mains.','Lissez-les sur les pointes uniquement.','Couvrez avec votre foulard en satin.'],
};

/* Scanner : 3 zones et analyse par photo */
const ZONES = [
  { k:'ensemble', n:1, t:'L’ensemble', l:'Ensemble', hint:'Montrez toute votre chevelure, à 40 cm', img:'scan-ensemble',
    rows:[['Texture','Crépus'],['Hydratation','À renforcer'],['Conseil','Hydrater les longueurs']] },
  { k:'pointes', n:2, t:'Les pointes', l:'Pointes', hint:'Tenez une mèche dans le cadre, à 15 cm', img:'scan-pointes',
    rows:[['Pointes','Sèches, un peu abîmées'],['Casse','Possible'],['Conseil','Protéger la nuit avec du satin']] },
  { k:'bords', n:3, t:'Les bords', l:'Bords', hint:'Cadrez vos tempes et le bord du front', img:'scan-bords',
    rows:[['Bords','Normaux'],['Conseil','Éviter les coiffures serrées']] },
];
const GALLERY = [
  { t:'Mèche étirée', tex:'crepus', rows:[['Texture','Crépus (type 4)'],['Pointes','Fines, à surveiller'],['Conseil','Hydrater les longueurs']] },
  { t:'Volume', tex:'crepus', rows:[['Texture','Bouclés serrés (3C–4A)'],['Densité','Dense'],['Hydratation','Correcte']] },
  { t:'Boucles de près', tex:'boucles', rows:[['Texture','Bouclés (3B–3C)'],['Définition','Bonne'],['Brillance','Moyenne']] },
  { t:'Longueurs', tex:'boucles', rows:[['Texture','Bouclés (3C)'],['Pointes','Sèches'],['Conseil','Couper les pointes abîmées']] },
  { t:'Bords et tempes', tex:'crepus', rows:[['Texture','Crépus (4C)'],['Bords','Fragilisés'],['Conseil','Coiffures moins serrées']] },
  { t:'Arrière de la tête', tex:'crepus', rows:[['Densité','Clairsemée par endroits'],['Cuir chevelu','À observer'],['Conseil','Avis d’un professionnel si ça s’étend']] },
  { t:'Mèche étirée', tex:'crepus', rows:[['Texture','Crépus (4B)'],['Pointes','Amincies'],['Casse','Possible']] },
  { t:'Cheveux blancs', tex:'crepus', rows:[['Texture','Crépus'],['Sécheresse','Marquée'],['Conseil','Soin nourrissant chaque semaine']] },
  { t:'Une boucle', tex:'boucles', rows:[['Texture','Bouclés (3B)'],['Définition','Bonne'],['Hydratation','Correcte']] },
  { t:'Une boucle', tex:'lisses', rows:[['Texture','Ondulés à bouclés (3A)'],['Pointes','Fines'],['Conseil','Hydrater les longueurs']] },
  { t:'Cheveux sur la brosse', tex:'', rows:[['Casse','Importante'],['Démêlage','Trop brusque'],['Conseil','Démêler humide, par sections']] },
  { t:'Raie au milieu', tex:'lisses', rows:[['Texture','Lisses (défrisés ?)'],['Cuir chevelu','Normal'],['Conseil','Indiquez si vos cheveux sont défrisés']] },
];

/* Mes produits actuels (autres marques) */
const MINE = [
  { id:'mayo', name:'Hair Mayonnaise', brand:'Africa’s Best · 426 g', type:'Masque capillaire (à rincer)', role:'nourish', img:'p-mayo' },
  { id:'misich', name:'Huile de batana', brand:'Misich · 100 % brute', type:'Huile capillaire', role:'seal', img:'p-misich' },
  { id:'tcb', name:'Hair Food aux herbes', brand:'tcb Naturals · huile de ricin', type:'Pommade capillaire', role:'seal', img:'p-tcb' },
];
const SCAN_PRODUCTS = [
  { name:'Huile de batana', brand:'Eelhoe', type:'Masque capillaire (à rincer)', role:'nourish', img:'p-batana' },
  { name:'Hair Mayonnaise', brand:'Africa’s Best', type:'Masque capillaire (à rincer)', role:'nourish', img:'p-mayo' },
  { name:'Huile de batana', brand:'Misich', type:'Huile capillaire', role:'seal', img:'p-misich' },
  { name:'Hair Food aux herbes', brand:'tcb Naturals', type:'Pommade capillaire', role:'seal', img:'p-tcb' },
];
const PRODUCT_TYPES = [['Shampooing','clean'],['Masque capillaire (à rincer)','nourish'],['Crème ou lait sans rinçage','nourish'],['Huile capillaire','seal'],['Pommade capillaire','seal']];

/* Progression (mois de démonstration) */
const PROG_BASE = { laver:[4,5], hydrater:[8,10], sceller:[3,5] };
const GESTE_LABEL = { laver:'Laver', hydrater:'Hydrater', sceller:'Sceller' };
