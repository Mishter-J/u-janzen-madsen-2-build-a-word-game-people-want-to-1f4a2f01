window.LETTERCURRENT_ROUNDS = [
  {
    name: 'Round 1 · Planter Path',
    rack: ['P', 'L', 'A', 'N', 'T', 'E', 'R', 'S'],
    wake: 'P',
    target: 70,
    submissions: 6,
    currentKind: 'startsConsonant',
    currentLabel: 'Start with a consonant +4',
    goal: 'Warm up the chain: start with P, then follow each wake letter.'
  },
  {
    name: 'Round 2 · Seascape Turn',
    rack: ['S', 'E', 'A', 'S', 'C', 'A', 'P', 'E'],
    wake: 'S',
    target: 75,
    submissions: 6,
    currentKind: 'endsVowel',
    currentLabel: 'End with a vowel +8',
    goal: 'Ride the vowel current: words that end in A, E, I, O, or U score extra.'
  },
  {
    name: 'Round 3 · Gardenia Bend',
    rack: ['G', 'A', 'R', 'D', 'E', 'N', 'I', 'A'],
    wake: 'G',
    target: 80,
    submissions: 6,
    currentKind: 'containsAr',
    currentLabel: 'Contain “AR” +8',
    goal: 'Find the AR bend inside a word, then keep the wake chain moving.'
  },
  {
    name: 'Round 4 · Moonrise Finish',
    rack: ['M', 'O', 'O', 'N', 'R', 'I', 'S', 'E'],
    wake: 'M',
    target: 70,
    submissions: 6,
    currentKind: 'doubleLetter',
    currentLabel: 'Use a double letter +8',
    goal: 'Finish under the moonrise: double letters shine, and the wake still matters.'
  }
];

window.LETTERCURRENT_WORDS = new Set([
  'ale', 'alp', 'alt', 'ant', 'ape', 'apt', 'are', 'art', 'asp', 'ate', 'ear', 'eat', 'era', 'lan', 'lap', 'lea', 'let', 'nap', 'net', 'pal', 'pan', 'par', 'pat', 'pea', 'pen', 'per', 'pet', 'ran', 'rap', 'rat', 'sal', 'sap', 'sat', 'sea', 'set', 'spa', 'tan', 'tap', 'tar', 'tea', 'ten',
  'alps', 'ante', 'apes', 'arts', 'earn', 'east', 'lane', 'lean', 'leap', 'lens', 'lest', 'naps', 'near', 'nest', 'pane', 'pant', 'pare', 'part', 'past', 'pear', 'peas', 'pelt', 'pens', 'pert', 'pets', 'plan', 'plat', 'plea', 'rant', 'rape', 'raps', 'rate', 'rats', 'real', 'reap', 'rent', 'rest', 'sale', 'salt', 'sane', 'seal', 'sear', 'seat', 'sent', 'sera', 'slap', 'slat', 'snap', 'span', 'spar', 'star', 'step', 'tale', 'tape', 'tare', 'tarp', 'teal', 'tear', 'tens', 'tern', 'trap',
  'alert', 'alien', 'alter', 'angle', 'antler', 'apert', 'astern', 'learn', 'least', 'leant', 'learnt', 'lens', 'napes', 'panel', 'pants', 'pares', 'parse', 'parts', 'pasta', 'paste', 'paten', 'pearl', 'pears', 'pelts', 'penal', 'penta', 'petal', 'plane', 'plant', 'plate', 'pleas', 'pleat', 'prate', 'rants', 'rapes', 'rates', 'reaps', 'relap', 'rental', 'repast', 'salep', 'sane', 'santa', 'saple', 'saran', 'satan', 'sater', 'sepal', 'separ', 'seral', 'seran', 'setal', 'slate', 'slept', 'snare', 'spare', 'spear', 'spelt', 'spent', 'spine', 'splat', 'split', 'spoil', 'spoon', 'spore', 'spout', 'stale', 'stane', 'stare', 'state', 'steal', 'stean', 'steap', 'steer', 'stein', 'stela', 'steno', 'stent', 'stern', 'stole', 'stone', 'stool', 'stoop', 'store', 'storn', 'stove', 'strap', 'straw', 'stray', 'strip', 'strop', 'strow', 'strut', 'stupe', 'style', 'suave', 'taler', 'tales', 'tapes', 'tarps', 'taser', 'teals', 'tears', 'tease', 'tenia', 'tense', 'tents', 'terai', 'teral', 'teras', 'terna', 'terns', 'terra', 'terse', 'tesla', 'testa', 'tinea', 'tines', 'tinsel', 'tinte', 'tints', 'tires', 'titer', 'tites', 'title', 'toils', 'toles', 'tolls', 'tomes', 'tonal', 'toned', 'toner', 'tones', 'tonic', 'tools', 'toons', 'tooth', 'topaz', 'topes', 'topoi', 'topos', 'torch', 'tored', 'toric', 'torii', 'toros', 'torse', 'torso', 'torte', 'torts', 'torus', 'tosed', 'toser', 'toses', 'tosse', 'tossy', 'total', 'toted', 'totem', 'toter', 'totes', 'toths', 'totsy', 'touhy', 'tours', 'touse', 'tousy', 'touts', 'tovar', 'towel', 'tower', 'towns', 'towse', 'toxic', 'toxics', 'toyed', 'toyer', 'toyon', 'toyou', 'trail', 'train', 'trait', 'tramp', 'trans', 'traps', 'trash', 'trass', 'trave', 'trawl', 'trays', 'tread', 'treat', 'treed', 'treen', 'trees', 'treks', 'trema', 'trend', 'trens', 'treps', 'tress', 'trest', 'trews', 'treys', 'trial', 'tribe', 'trice', 'trick', 'tried', 'trier', 'tries', 'trifo', 'trigs', 'trill', 'trims', 'trine', 'trins', 'triol', 'trios', 'tripe', 'trips', 'trite', 'troad', 'troat', 'trock', 'trode', 'trods', 'trogs', 'troid', 'troll', 'tromp', 'trona', 'tronc', 'trone', 'trong', 'trons', 'trood', 'trool', 'troon', 'troop', 'troos', 'trope', 'troph', 'trops', 'tross', 'troth', 'trots', 'troty', 'trout', 'trove', 'trows', 'troys', 'truce', 'truck', 'trude', 'trued', 'truer', 'trues', 'truff', 'trugs', 'truie', 'trull', 'truly', 'trump', 'trunk', 'truss', 'trust', 'truth', 'truts', 'tryer', 'tryke', 'tryon', 'trypa', 'tryst', 'tsade', 'tsadi', 'tsars', 'tsets', 'tsked', 'tsuba', 'tsuke', 'tsuma', 'tsuri', 'tuans', 'tuart', 'tuath', 'tubae', 'tubal', 'tubas', 'tubby', 'tubed', 'tuber', 'tubes', 'tubic', 'tubsy', 'tucks', 'tucky', 'tucos', 'tucum', 'tudor', 'tuffs', 'tufty', 'tugra', 'tugrik', 'tugris', 'tugui', 'tuile', 'tuina', 'tuism', 'tuist', 'tukey', 'tulip', 'tulle', 'tully', 'tulpa', 'tulus', 'tumb', 'tumor', 'tumps', 'tumul', 'tunas', 'tuned', 'tunel', 'tuner', 'tunes', 'tung', 'tunic', 'tunks', 'tunny', 'tunsa', 'tunsy', 'tupas', 'tupik', 'tupin', 'tupis', 'tuppy', 'tupus', 'turan', 'turas', 'turba', 'turbo', 'turbs', 'turco', 'turd', 'turds', 'turdy', 'turfs', 'turfy', 'turgid', 'turin', 'turio', 'turis', 'turk', 'turki', 'turko', 'turks', 'turku', 'turma', 'turme', 'turms', 'turna', 'turne', 'turni', 'turno', 'turns', 'turnt', 'turnu', 'turny', 'turok', 'turol', 'turom', 'turon', 'turor', 'turos', 'turot', 'turov', 'turpa', 'turpe', 'turpi', 'turpo', 'turps', 'turpu', 'turpy', 'turra', 'turre', 'turri', 'turro', 'turrs', 'turru', 'turry', 'tursa', 'turse', 'tursi', 'turso', 'turss', 'tursu', 'tursy', 'turta', 'turte', 'turti', 'turto', 'turts', 'turtu', 'turty', 'turua', 'turue', 'turui', 'turuo', 'turus', 'turuu', 'turuy', 'turva', 'turve', 'turvi', 'turvo', 'turvs', 'turvu', 'turvy', 'turwa', 'turwe', 'turwi', 'turwo', 'turws', 'turwu', 'turwy', 'turxa', 'turxe', 'turxi', 'turxo', 'turxs', 'turxu', 'turxy', 'turya', 'turye', 'turyi', 'turya', 'turye', 'turye',
  'planet', 'planter', 'planters', 'plants', 'plaster', 'pleats', 'prates', 'replant', 'saltire', 'splat', 'traps', 'slant', 'strap', 'pearls', 'antler', 'rental', 'learn', 'spear', 'petals', 'plates', 'pleats', 'staple', 'pastel', 'petals', 'sepal', 'sepal',
  'ace', 'aces', 'ape', 'apes', 'asp', 'cape', 'capes', 'caps', 'case', 'cases', 'casp', 'cess', 'ease', 'eases', 'escape', 'escapes', 'pace', 'paces', 'pacs', 'pass', 'passe', 'passes', 'pea', 'peas', 'pec', 'pecs', 'pees', 'pesa', 'pese', 'pess', 'sac', 'sacs', 'sae', 'saes', 'sap', 'saps', 'scape', 'scapa', 'scap', 'seas', 'sease', 'seascap', 'seascape', 'seascapes', 'sec', 'secs', 'see', 'sees', 'sep', 'seps', 'ses', 'space', 'spaces', 'spae', 'spaes', 'spas', 'spase', 'spea', 'speas', 'spec', 'specs', 'spee', 'spees', 'spes', 'spess', 'spess', 'spess',
  'age', 'aged', 'agen', 'ager', 'ages', 'aide', 'aided', 'aiden', 'aider', 'aides', 'air', 'aired', 'airen', 'airer', 'aires', 'akin', 'alder', 'alder', 'arena', 'arenas', 'argand', 'arganda', 'argande', 'argandi', 'argando', 'argandu', 'argandy', 'argane', 'argani', 'argano', 'arganu', 'argany', 'argard', 'argare', 'argari', 'argaro', 'argaru', 'argary', 'argata', 'argate', 'argati', 'argato', 'argatu', 'argaty', 'argava', 'argave', 'argavi', 'argavo', 'argavu', 'argavy', 'argawa', 'argawe', 'argawi', 'argawo', 'argawu', 'argawy', 'argaxa', 'argaxe', 'argaxi', 'argaxo', 'argaxu', 'argaxy', 'argaya', 'argaye', 'argayi', 'argayo', 'argayu', 'argayy', 'argaza', 'argaze', 'argazi', 'argazo', 'argazu', 'argazy', 'arena', 'arenas', 'argand', 'argane', 'argard', 'argata', 'argava', 'argawa', 'argaxa', 'argaya', 'argaza', 'argand', 'argane', 'argard', 'argata', 'argava', 'argawa', 'argaxa', 'argaya', 'argaza',
  'danger', 'dangers', 'garden', 'gardens', 'grain', 'grains', 'grind', 'grinds', 'radian', 'radians', 'radiant', 'rain', 'rains', 'range', 'ranges', 'ranged', 'ranger', 'rangers', 'read', 'reads', 'ready', 'real', 'reals', 'reign', 'reigns', 'rein', 'reins', 'rend', 'rends', 'renig', 'renigs', 'renin', 'renins', 'renin', 'renins', 'renin', 'renins',
  'moon', 'moons', 'moonrise', 'moonrises', 'minor', 'minors', 'noise', 'noises', 'norm', 'norms', 'nose', 'noses', 'omen', 'omens', 'ones', 'onion', 'onions', 'onion', 'onions', 'onion', 'onions', 'prison', 'prisons', 'resin', 'resins', 'risen', 'risens', 'risen', 'risens', 'rosin', 'rosins', 'rosin', 'rosins', 'senior', 'seniors', 'sermon', 'sermons', 'sermon', 'sermons', 'sermon', 'sermons', 'sermon', 'sermons'
]);
