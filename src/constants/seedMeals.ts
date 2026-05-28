import type { Meal } from '../types';

const now = Date.now();

function ing(raw: string) {
  const m = raw.match(/^(.+?)\s+(\d[\d./]*)\s*(g|kg|ml|l|cups?|tbsp|tsp|pcs?)?$/i);
  if (m) return { raw, name: m[1].trim(), qty: m[2], unit: m[3] };
  return { raw, name: raw.trim() };
}

function meal(
  id: string,
  name: string,
  category: Meal['category'],
  protein: Meal['protein'],
  proteinGrams: number,
  prepMins: number,
  difficulty: Meal['difficulty'],
  bestFor: Meal['bestFor'],
  rawIngredients: string[],
): Meal {
  return {
    id,
    name,
    category,
    protein,
    proteinGrams,
    prepMins,
    difficulty,
    bestFor,
    ingredients: rawIngredients.map(ing),
    recipeLinks: [],
    createdAt: now,
    updatedAt: now,
  };
}

export const SEED_MEALS: Meal[] = [
  meal('m_01', 'Jasmine rice + chicken starter', 'lunchBox', 'chicken', 38, 30, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['chicken breast 500g', 'jasmine rice 2 cups', 'garlic', 'ginger', 'green chillies', 'soy sauce', 'coriander leaves']),

  meal('m_02', 'Paneer paratha', 'dinner', 'paneer', 28, 25, 'easy',
    ['strength', 'yoga'],
    ['paneer 250g', 'whole wheat flour', 'green chillies', 'coriander leaves', 'cumin seeds', 'ghee']),

  meal('m_03', 'Daal + bhindi', 'lunchBox', 'lentils', 22, 30, 'easy',
    ['yoga', 'rest', 'cardio'],
    ['toor dal 1 cup', 'okra/bhindi 250g', 'tomatoes', 'onions', 'green chillies', 'turmeric', 'ghee']),

  meal('m_04', 'Mapo tofu (Rishi style)', 'dinner', 'tofu', 30, 25, 'medium',
    ['strength', 'yoga'],
    ['firm tofu 400g', 'doubanjiang/chilli bean paste', 'sichuan peppercorns', 'spring onions', 'garlic', 'ginger', 'soy sauce', 'sesame oil']),

  meal('m_05', 'Butter paneer + paratha', 'dinner', 'paneer', 32, 35, 'medium',
    ['strength', 'hiit'],
    ['paneer 250g', 'tomatoes 4', 'cashews', 'cream', 'butter', 'kasuri methi', 'whole wheat flour']),

  meal('m_06', 'Tandoori chicken bites + corn salad + yogurt dip', 'lunchBox', 'chicken', 40, 30, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['chicken thigh 500g', 'tandoori masala', 'yogurt', 'lemon', 'sweetcorn 1 cup', 'red bell pepper', 'red onion', 'coriander', 'lime']),

  meal('m_07', 'Rice dumplings', 'dinner', 'mixed', 18, 35, 'medium',
    ['cardio', 'rest'],
    ['rice flour', 'chicken mince or mixed veg filling', 'spring onions', 'soy sauce', 'sesame oil', 'ginger']),

  meal('m_08', 'Menon-style masala chicken curry + chapati', 'lunchBox', 'chicken', 36, 40, 'medium',
    ['strength', 'cardio'],
    ['bone-in chicken 750g', 'shallots', 'curry leaves', 'mustard seeds', 'coriander seeds', 'red chilli powder', 'coconut', 'chapati flour']),

  meal('m_09', 'White chicken marinade', 'dinner', 'chicken', 38, 30, 'easy',
    ['strength', 'hiit'],
    ['chicken breast 500g', 'yogurt', 'cashew paste', 'green chillies', 'cream', 'cardamom', 'white pepper']),

  meal('m_10', 'Egg bhurji + multigrain paratha', 'lunchBox', 'egg', 28, 15, 'easy',
    ['strength', 'hiit', 'rest'],
    ['eggs 4', 'onions', 'tomatoes', 'green chillies', 'multigrain flour', 'butter']),

  meal('m_11', 'Chicken kathi roll', 'lunchBox', 'chicken', 35, 25, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['boneless chicken 400g', 'whole-wheat tortillas', 'onion', 'mint', 'yogurt', 'lemon', 'chaat masala']),

  meal('m_12', 'Rajma chawal (brown rice)', 'lunchBox', 'lentils', 24, 35, 'easy',
    ['cardio', 'yoga'],
    ['rajma/kidney beans 1 cup', 'brown rice 1 cup', 'tomatoes', 'onions', 'ginger-garlic paste', 'rajma masala']),

  meal('m_13', 'Chana masala + jeera rice', 'lunchBox', 'lentils', 22, 30, 'easy',
    ['cardio', 'yoga', 'rest'],
    ['chickpeas 1 cup', 'basmati rice 1 cup', 'cumin seeds', 'tomatoes', 'onions', 'chana masala', 'green chillies']),

  meal('m_14', 'Soya keema-matar + chapati', 'dinner', 'mixed', 30, 25, 'easy',
    ['strength', 'yoga'],
    ['soya granules 1 cup', 'green peas 1 cup', 'onions', 'tomatoes', 'garam masala', 'chapati flour']),

  meal('m_15', 'Grilled fish tikka + cucumber raita', 'lunchBox', 'fish', 36, 25, 'easy',
    ['strength', 'hiit', 'rest'],
    ['firm white fish 400g', 'yogurt', 'tandoori masala', 'cucumber', 'mint', 'lemon']),

  meal('m_16', 'Paneer bhurji + multigrain roti', 'lunchBox', 'paneer', 30, 20, 'easy',
    ['strength', 'yoga'],
    ['paneer 250g', 'tomatoes', 'onions', 'bell pepper', 'green chillies', 'multigrain flour']),

  meal('m_17', 'Kerala chicken stew + appam', 'dinner', 'chicken', 34, 40, 'medium',
    ['cardio', 'strength'],
    ['chicken 600g', 'coconut milk', 'potatoes', 'carrots', 'curry leaves', 'black pepper', 'appam batter']),

  meal('m_18', 'Moong dal cheela stuffed with paneer', 'lunchBox', 'mixed', 26, 20, 'easy',
    ['strength', 'rest', 'yoga'],
    ['yellow moong dal 1 cup', 'paneer 150g', 'green chillies', 'coriander', 'ginger']),

  meal('m_19', 'Tofu-broccoli stir-fry + brown rice', 'dinner', 'tofu', 28, 20, 'easy',
    ['yoga', 'rest', 'cardio'],
    ['firm tofu 400g', 'broccoli 1 head', 'garlic', 'soy sauce', 'sesame oil', 'brown rice']),

  meal('m_20', 'Quinoa pulao with chicken keema', 'lunchBox', 'chicken', 38, 35, 'medium',
    ['strength', 'hiit'],
    ['quinoa 1 cup', 'chicken mince 400g', 'onions', 'green peas', 'bay leaf', 'cinnamon', 'cloves']),

  meal('m_21', 'Sprouts salad + boiled eggs + chapati', 'lunchBox', 'egg', 24, 15, 'easy',
    ['rest', 'yoga', 'cardio'],
    ['mixed sprouts 2 cups', 'eggs 4', 'cucumber', 'tomato', 'onion', 'lemon', 'chapati flour']),

  meal('m_22', 'Palak paneer + jowar roti', 'dinner', 'paneer', 30, 30, 'medium',
    ['strength', 'yoga'],
    ['spinach 500g', 'paneer 250g', 'tomatoes', 'cream', 'garlic', 'jowar flour']),

  meal('m_23', 'Hara bhara kabab + green chutney + roti', 'dinner', 'mixed', 18, 25, 'easy',
    ['rest', 'yoga'],
    ['spinach', 'green peas 1 cup', 'potatoes', 'paneer 100g', 'mint', 'coriander', 'whole wheat flour']),

  meal('m_24', 'Anda (egg) curry + paratha', 'lunchBox', 'egg', 30, 25, 'easy',
    ['strength', 'hiit'],
    ['eggs 6', 'onions', 'tomatoes', 'garam masala', 'whole wheat flour', 'ghee']),

  meal('m_25', 'Baked tandoori salmon + sautéed greens', 'dinner', 'fish', 40, 25, 'easy',
    ['strength', 'hiit', 'rest'],
    ['salmon fillet 400g', 'tandoori masala', 'lemon', 'kale or spinach', 'garlic', 'olive oil']),

  meal('m_26', 'Mushroom-paneer tikka + jeera rice', 'lunchBox', 'paneer', 28, 30, 'easy',
    ['strength', 'yoga', 'cardio'],
    ['button mushrooms 250g', 'paneer 200g', 'bell peppers', 'yogurt', 'tandoori masala', 'basmati rice', 'cumin seeds']),

  meal('m_27', 'Moong dal khichdi + papad + curd', 'lunchBox', 'lentils', 18, 25, 'easy',
    ['rest', 'yoga'],
    ['moong dal 1/2 cup', 'rice 1/2 cup', 'ghee', 'cumin seeds', 'papad', 'curd']),

  // ── Snacks (10 new) ──────────────────────────────────────────
  meal('s_01', 'Peanut butter banana toast', 'snack', 'mixed', 12, 5, 'easy',
    ['rest', 'cardio'],
    ['whole wheat bread 2 slices', 'peanut butter 2 tbsp', 'banana 1', 'honey 1 tsp']),

  meal('s_02', 'Roasted chana + jaggery', 'snack', 'lentils', 10, 5, 'easy',
    ['rest', 'cardio', 'yoga'],
    ['roasted chana 1/2 cup', 'jaggery 1 tbsp', 'lemon squeeze', 'chaat masala pinch']),

  meal('s_03', 'Greek yogurt + seeds + honey', 'snack', 'mixed', 15, 3, 'easy',
    ['rest', 'yoga', 'strength'],
    ['greek yogurt 200g', 'mixed seeds 1 tbsp', 'honey 1 tsp', 'berries or banana optional']),

  meal('s_04', 'Boiled egg chaat', 'snack', 'egg', 14, 8, 'easy',
    ['strength', 'hiit', 'rest'],
    ['eggs 2', 'chaat masala pinch', 'red chilli powder pinch', 'lemon juice', 'coriander leaves']),

  meal('s_05', 'Hung curd dip + veggie sticks + crackers', 'snack', 'mixed', 12, 10, 'easy',
    ['rest', 'yoga'],
    ['hung curd 150g', 'cucumber 1', 'carrot 1', 'whole grain crackers', 'black pepper', 'chives']),

  meal('s_06', 'Spiced paneer cubes', 'snack', 'paneer', 18, 5, 'easy',
    ['strength', 'hiit'],
    ['paneer 150g', 'chilli flakes 1/2 tsp', 'chaat masala 1/2 tsp', 'lemon squeeze', 'olive oil 1 tsp']),

  meal('s_07', 'Makhana stir-fry', 'snack', 'mixed', 8, 8, 'easy',
    ['rest', 'yoga', 'cardio'],
    ['makhana/fox nuts 2 cups', 'ghee 1 tsp', 'turmeric pinch', 'rock salt', 'black pepper']),

  meal('s_08', 'Protein shake', 'snack', 'mixed', 25, 5, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['milk 250ml', 'banana 1', 'cocoa powder 1 tbsp', 'soya protein 1 scoop', 'honey 1 tsp']),

  meal('s_09', 'Moong dal toast', 'snack', 'lentils', 11, 12, 'easy',
    ['rest', 'yoga'],
    ['yellow moong dal 1/2 cup', 'whole wheat bread 2 slices', 'ginger', 'green chilli', 'coriander', 'lemon']),

  meal('s_10', 'Edamame with rock salt + lemon', 'snack', 'mixed', 13, 10, 'easy',
    ['rest', 'yoga', 'cardio'],
    ['frozen edamame 200g', 'rock salt pinch', 'lemon juice', 'chilli flakes optional']),

  // ── Breakfast (10 new) ──────────────────────────────────────────
  meal('b_01', 'Masala oats with vegetables', 'breakfast', 'mixed', 10, 10, 'easy',
    ['rest', 'cardio', 'yoga'],
    ['rolled oats 1 cup', 'onion', 'tomato', 'green chilli', 'mustard seeds', 'curry leaves', 'turmeric pinch', 'coriander leaves']),

  meal('b_02', 'Moong dal cheela (savoury pancakes)', 'breakfast', 'lentils', 18, 15, 'easy',
    ['strength', 'hiit', 'yoga'],
    ['yellow moong dal 1 cup', 'ginger', 'green chilli', 'coriander leaves', 'cumin seeds', 'oil 1 tsp']),

  meal('b_03', 'Egg white omelette with spinach', 'breakfast', 'egg', 22, 10, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['egg whites 4', 'spinach handful', 'onion', 'tomato', 'green chilli', 'butter 1 tsp', 'pepper']),

  meal('b_04', 'Poha (flattened rice) with peanuts', 'breakfast', 'mixed', 9, 15, 'easy',
    ['rest', 'cardio', 'yoga'],
    ['thick poha 2 cups', 'roasted peanuts 3 tbsp', 'onion', 'green chilli', 'mustard seeds', 'turmeric', 'curry leaves', 'lemon juice']),

  meal('b_05', 'Upma with mixed vegetables', 'breakfast', 'mixed', 8, 15, 'easy',
    ['rest', 'yoga', 'cardio'],
    ['rava/semolina 1 cup', 'mixed vegetables 1 cup', 'mustard seeds', 'curry leaves', 'green chillies', 'ghee 1 tsp', 'cashews']),

  meal('b_06', 'Whole egg scramble with multigrain toast', 'breakfast', 'egg', 26, 10, 'easy',
    ['strength', 'hiit', 'cardio'],
    ['eggs 3', 'multigrain bread 2 slices', 'butter 1 tsp', 'onion', 'capsicum', 'pepper', 'salt']),

  meal('b_07', 'Idli with sambar + coconut chutney', 'breakfast', 'lentils', 12, 20, 'medium',
    ['rest', 'yoga', 'cardio'],
    ['idli batter 2 cups', 'toor dal 1/2 cup', 'tamarind', 'drumstick', 'tomatoes', 'coconut chutney', 'mustard seeds']),

  meal('b_08', 'Greek yogurt parfait with granola + fruit', 'breakfast', 'mixed', 16, 5, 'easy',
    ['rest', 'yoga', 'strength'],
    ['greek yogurt 200g', 'granola 4 tbsp', 'banana 1', 'mixed berries handful', 'honey 1 tsp', 'chia seeds 1 tsp']),

  meal('b_09', 'Besan (chickpea) chilla with green chutney', 'breakfast', 'lentils', 14, 12, 'easy',
    ['strength', 'yoga', 'rest'],
    ['chickpea flour 1 cup', 'onion', 'tomato', 'green chilli', 'coriander leaves', 'ajwain pinch', 'oil 1 tsp', 'green chutney']),

  meal('b_10', 'Banana + peanut butter smoothie', 'breakfast', 'mixed', 15, 5, 'easy',
    ['rest', 'cardio', 'hiit'],
    ['banana 2', 'peanut butter 2 tbsp', 'milk 250ml', 'honey 1 tsp', 'cinnamon pinch', 'ice cubes']),
];
