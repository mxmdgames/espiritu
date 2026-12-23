// Training content for hired front-of-house staff.
// Menu data: fall/winter 2026 spec sheet, transcribed from Kim's photos
// 2026-12-20 (clams entry crossed out on the sheet — omitted).
// Components, allergies, and substitutions are exactly as transcribed;
// no prices appear on the spec sheet, so none are shown.
// Agave guidance comes from Kim's agave cocktail cheat sheet.

export type Dish = {
  id: string;
  name: string;
  components: string;
  allergies: string[];
  subs: string;
  note?: string;
};

export const DISHES: Dish[] = [
  { id: "queso", name: "Queso", components: "Oaxaca cheese, Aguachili verde, Papas Rayada, Cotija queso, Cilantro, Confit, Corn Tortilla", allergies: ["Dairy", "Avocado", "Garlic", "Onion"], subs: "Flour Tortillas, No Papas Rayada" },
  { id: "birria-wontons", name: "Birria Wontons", components: "Birria, Wonton Wrapper, Beef Consume, Wonton Salsa (Soy Sauce, Matcha, Lime, Honey, Black Vin, and Magi), Cabbage, Red Onion, Cilantro", allergies: ["Gluten", "Onion", "Beef", "Honey", "Garlic"], subs: "No Red Onion, No Cabbage, No Cilantro" },
  { id: "butternut-squash-salad", name: "Butternut Squash Salad", components: "Butternut Squash, Salad Vinaigrette (Harvest Vin, Maple Vin, Sherry Vin, Lemon, Cinnamon, Pilocillo, and Honey), Ricotta Chipotle whip (ricotta, Chipotle, Piloncillo, Honey, Lemon, Nutmeg, and salt), Proof Sourdough", allergies: ["Honey", "Gluten", "Dairy"], subs: "No Ricotta, No Bread" },
  { id: "mesto-pasta", name: "Mesto Pasta", components: "Mesto (Tomato, Tomatillos, Anaheim, Jalapenos, Garlic, Pepper, Salt, Parm, and Olive Oil), Mafaldine Pasta, Manchego Cheese, Egg Yolk, Chives, Option of Beef Cheek", allergies: ["Dairy", "Gluten", "Tomatoes", "Garlic"], subs: "None" },
  { id: "ceviche", name: "Ceviche", components: "Fish, Aguachili Verde, Matcha, Cucumber, Cilantro, Red Onion, Avocado", allergies: ["Onion", "Garlic", "Avocado"], subs: "No fish (vegan), No Red Onion, No Cucumber", note: "Handwritten note on the spec sheet: “aguachili rojo → shellfish.” Confirm with the kitchen before telling a shellfish-allergic guest the ceviche is safe." },
  { id: "aguachili", name: "Aguachili", components: "Shrimp, Aguachili verde or rojo, Avocado, Cilantro, Red Onion, Cucumber, Lime", allergies: ["Onion", "Garlic", "Shellfish", "Avocado"], subs: "No Avocado, No Red Onion" },
  { id: "shrimp-toastada", name: "Shrimp Toastada", components: "Shrimp, Chili Aioli (Chilt, Morita, Arbol, Guallijo, California, Lemon, Salt), Cucumber, Red Onion, Aguacate (Avocado, lime, salt), Radish, Magi Onion", allergies: ["Shellfish", "Onion", "Garlic", "Avocado"], subs: "No Avocado, No Shrimp, Gluten Free (no Magi Onion)" },
  { id: "fish-plater", name: "Fish Plater", components: "Oyster, Ceviche, Smoked Salmon Dip (Salmon, Sour Cream, Lemon, Salt), Tostadas", allergies: ["Shellfish", "Avocado", "Garlic", "Onion"], subs: "None" },
  { id: "papas-tacos", name: "Papas Tacos", components: "Chilliquiles Rojo (Morita, Guajillo, California, Garlic, Onion, Cumin, Chicken Stock, Salt, and Oregano), Potatoes, Queso Fresco, Lettuce, Red Onion, Cilantro, Lime Juice, Confit", allergies: ["Onion", "Garlic", "Dairy"], subs: "No Lettuce, No Cheese, No Red Onion (not onion free)" },
  { id: "trout", name: "Trout", components: "Trout, Mexican Chili Crisp (Onion, Guajillo, Arbol, Cascabel, Clove, Star Anise, Corn Tortilla, Garlic), Green sauce (cilantro, serrano, green onion, garlic, poblanos, chive), watercress, cilantro, white onion, Lime Juice", allergies: ["Onion", "Garlic"], subs: "No White/raw White Onion, No Watercress" },
  { id: "burger", name: "Burger", components: "Beef, Bacon, Carm Onion (Butter and Onion), Cheddar Cheese, Brioche Bun, Chipotle Aioli, Lettuce", allergies: ["Sesame Seed", "Dairy", "Garlic", "Onion", "Gluten"], subs: "Gluten Free (no Bun), No Onion, Dairy Free (no onion and no cheese), No Aioli, No Bacon, No Lettuce" },
  { id: "sticky-pork-belly", name: "Sticky Pork Belly", components: "Pork Belly, Pork Glaze (Rice Vin, Ponzu, Garlic, Ginger, Ketchup, Honey, Lime, Star Anise, Brown Sugar, Lemon Grass, Piloncillo), Pork Aioli (Chili Aioli, Aguachili Rojo), Water Cress, Orange, Fennel, Mint, Cilantro, Egg", allergies: ["Garlic", "Gluten"], subs: "No Egg, No Fennel, No Cilantro, No Mint, No Watercress" },
  { id: "pork-porterhouse", name: "Pork Porterhouse", components: "Pork Porterhouse, Garlic and Onion Marinate (Garlic, Onion, Habanero, lemon), Shishito peppers, Parm, Grapes, Red Onion, Rosemary Butter", allergies: ["Dairy", "Garlic", "Onion"], subs: "No Dairy, No Peppers, No Red Onion" },
  { id: "flat-iron", name: "Flat Iron", components: "Flat Iron, Papas, Cotija, Magi Onion, Cilantro, Flour Tortilla, Sonoran Style Beans, Chili Salsa", allergies: ["Garlic", "Onion", "Dairy", "Gluten"], subs: "Gluten Free, Dairy Free, Sub Beans" },
  { id: "cut-of-the-day", name: "Cut of the Day", components: "Meat, Papas, Beans, Salsa Trio, Flour Tortillas, Confit, Cotija, Cilantro, Queso Fresco", allergies: ["Dairy", "Gluten", "Onion", "Garlic"], subs: "Dairy Free, Gluten Free" },
  { id: "grilled-duck", name: "Grilled Duck", components: "Duck, Farro, Beef Demi (Butter, beef jus, roasted green chili), Green Romesco (Jalapenos, Anaheims, Hazelnuts, White Vin, Cilantro, Olive Oil), Manchego Cheese, Zucchini, Yellow Squash", allergies: ["Gluten", "Dairy", "Nut", "Squash"], subs: "No Squash, No Farro (Gluten and dairy), No Dairy, No Nuts (Romesco)" },
  { id: "korean-ribs", name: "Korean Ribs", components: "Korean style ribs, Marinate (Apples, Garlic, Onion, Soy Sauce, Brown Sugar, Rice Vin, White Sugar), Kimchi (cabbage, Chili Paste, Garlic, Cilantro), Flour Tortillas, Aguachili Verde", allergies: ["Gluten", "Avocado", "Onion", "Garlic"], subs: "Different Salsa" },
  { id: "red-drum", name: "Red Drum", components: "Drum, Bird Sauce (Tamari, Miso, Mirin, Jalapenos, Garlic, Shallot, Brown Sugar, Chicken Stock), Rice Butter, Poblanos, Chicken Stock, Cilantro, White Onion, Lime", allergies: ["Dairy", "Onion", "Garlic"], subs: "No rice (dairy free), No White Onion, No Cilantro" },
  { id: "oysters", name: "Oysters", components: "Oysters, Magi Onion, side of Matcha and Seasonal Salsa", allergies: ["Shellfish", "Gluten"], subs: "Gluten Free (no magi onion)" },
  { id: "caesar-salad", name: "Caesar Salad", components: "Radicchio, Butter Lettuce, Croutons, Dressing (egg yolk, parm, pepper, garlic, Worcestershire, lemon, dijon, anchovy paste, salt), radish, parm, chili, lemon zest", allergies: ["Dairy", "Fish", "Garlic"], subs: "Gluten Free (no Croutons), Dressing on Side" },
];

/* Every allergy named on the spec sheet, with dish counts derived live. */
export const ALLERGIES: string[] = Array.from(new Set(DISHES.flatMap((d) => d.allergies))).sort();

export type Flashcard = { id: string; deck: string; front: string; back: string; say?: string };

export const FLASHCARDS: Flashcard[] = [
  // Spirits, plain English
  { id: "blanco", deck: "Spirits", front: "Blanco tequila", back: "Unaged. Bright, peppery, citrusy — the margarita base. Say: “Clean and fresh.”" },
  { id: "reposado", deck: "Spirits", front: "Reposado", back: "Rested in oak 2–12 months. Softer, vanilla/caramel hints. Say: “Smooth, a little warmth.”", say: "reh-poh-SAH-doh" },
  { id: "anejo", deck: "Spirits", front: "Añejo", back: "Aged 1–3 years. Rich, oaky, sippable like whiskey. Say: “For old-fashioned drinkers.”", say: "ah-NYEH-hoh" },
  { id: "mezcal", deck: "Spirits", front: "Mezcal", back: "Roasted agave = smoke. Earthy, savory, varied agaves. Say: “Smoky — like the campfire version.”", say: "mez-KAHL" },
  { id: "cousins", deck: "Spirits", front: "Sotol · Raicilla · Bacanora", back: "Cousins of mezcal. Herbal, wild, funky. Say: “Adventurous — bartender's playground.”", say: "sotol = soh-TOHL" },
  // The 3 questions
  { id: "q1", deck: "Guide the guest", front: "Guest question 1 of 3", back: "“Bright and citrusy, or rich and spirit-forward?”" },
  { id: "q2", deck: "Guide the guest", front: "Guest question 2 of 3", back: "“Any smoke okay, or keep it clean?”" },
  { id: "q3", deck: "Guide the guest", front: "Guest question 3 of 3", back: "“Spicy, sweet, or neither?” Then repeat it back: “Bright, a little smoke, medium spice — I've got you.”" },
  { id: "translate-marg", deck: "Guide the guest", front: "“I usually drink margaritas”", back: "Translate to a bright blanco + citrus build." },
  { id: "translate-of", deck: "Guide the guest", front: "“Old fashioned / Manhattan, usually”", back: "Translate to añejo or reposado, stirred, spirit-forward." },
  { id: "translate-negroni", deck: "Guide the guest", front: "“Negroni — I like bitter”", back: "Translate to a mezcal + bitter/amaro build." },
  { id: "translate-mojito", deck: "Guide the guest", front: "“Mojito / something refreshing”", back: "Translate to blanco, cucumber/herb, soda-lengthened." },
  { id: "translate-spicy", deck: "Guide the guest", front: "“Spicy margarita”", back: "Ask heat 1–10. Warn before 7+." },
  { id: "translate-hate", deck: "Guide the guest", front: "“I don't like tequila”", back: "Usually bad college shots. Offer reposado, citrus-forward, not sweet — or pivot to a non-agave option. No arguing." },
  { id: "dry", deck: "Guide the guest", front: "Guest says “dry”", back: "Dry = not sweet — but guests often mean the opposite. Confirm: “Dry as in not sweet?”" },
  { id: "twosips", deck: "Guide the guest", front: "Two sips in…", back: "“How's that landing — bright enough?” Fix early, not at the end. Too strong/smoky/spicy: “Let me have them soften it” beats defending the drink." },
  { id: "splitbase", deck: "Guide the guest", front: "“A little smoke, not full campfire”", back: "Split base: half blanco, half mezcal. Smoke as seasoning, not the whole drink — they can go smokier round two." },
  // Flavor words
  { id: "bright", deck: "Flavor words", front: "Bright", back: "Citrus / acid pop." },
  { id: "spiritforward", deck: "Flavor words", front: "Spirit-forward", back: "You taste the agave first, not juice." },
  { id: "smoke", deck: "Flavor words", front: "Smoke", back: "Mezcal. Roasted agave." },
  { id: "saline", deck: "Flavor words", front: "Saline / savory", back: "Salt, olive, tomato, herbs." },
  { id: "funky", deck: "Flavor words", front: "Funky", back: "Wild / fermented edge." },
  { id: "silky", deck: "Flavor words", front: "Silky", back: "Texture from syrups / fat-washing." },
  // Pairings, on the new menu
  { id: "pair-raw", deck: "Pairings", front: "Oysters · ceviche · aguachili", back: "Bright blanco, high acid." },
  { id: "pair-fried", deck: "Pairings", front: "Rich — queso, birria wontons", back: "Acid + bubbles or spice to cut the fat." },
  { id: "pair-grill", deck: "Pairings", front: "Grilled meats — flat iron, Korean ribs", back: "Mezcal smoke or añejo richness." },
  { id: "pair-spicy", deck: "Pairings", front: "Spicy food", back: "A touch of sweetness calms heat. Avoid high-proof + high-heat together." },
  { id: "pair-dessert", deck: "Pairings", front: "Dessert", back: "Añejo neat, or a coffee/chocolate-leaning build." },
  // Menu spec — one card per dish, generated from the spec sheet itself
  ...DISHES.map((d): Flashcard => ({
    id: `dish-${d.id}`,
    deck: "Menu spec",
    front: `${d.name} — what's in it, allergies, subs?`,
    back: `${d.components}. Allergies: ${d.allergies.join(", ")}. Subs: ${d.subs}.${d.note ? ` ⚠ ${d.note}` : ""}`,
  })),
  // Allergy calls
  { id: "allergy-onion-garlic", deck: "Allergy calls", front: "Onion + garlic on this menu", back: "They're nearly everywhere — most dishes list both. Never promise “onion free” off a sub alone: Papas Tacos “No Red Onion” is explicitly not onion free (onion is in the Chilliquiles Rojo). Flag it and let the kitchen call it." },
  { id: "allergy-no-subs", deck: "Allergy calls", front: "Dishes with NO substitutions", back: "Mesto Pasta and Fish Plater — subs: None. Steer the guest to another dish instead of promising a modification." },
  { id: "allergy-ceviche-rojo", deck: "Allergy calls", front: "Ceviche + shellfish allergy", back: "Printed allergies are Onion, Garlic, Avocado — but the handwritten note says “aguachili rojo → shellfish.” Confirm with the kitchen which aguachili is on it before you say a word." },
  { id: "allergy-gluten-free", deck: "Allergy calls", front: "Gluten-free subs on the sheet", back: "Burger: no Bun · Flat Iron: Gluten Free · Cut of the Day: Gluten Free · Shrimp Toastada: no Magi Onion · Oysters: no magi onion · Caesar: no Croutons. Birria Wontons, Mesto Pasta, Butternut Squash Salad (no bread helps), Korean Ribs, Sticky Pork Belly, Grilled Duck (no farro) still need a kitchen confirm." },
  { id: "allergy-dairy-free", deck: "Allergy calls", front: "Dairy-free subs on the sheet", back: "Burger: no onion and no cheese · Pork Porterhouse: No Dairy · Flat Iron: Dairy Free · Cut of the Day: Dairy Free · Grilled Duck: No Dairy / No Farro · Red Drum: no rice (dairy free) · Papas Tacos: No Cheese · Butternut Squash Salad: No Ricotta." },
  { id: "allergy-hidden", deck: "Allergy calls", front: "Hidden allergens in cocktails", back: "Nuts, dairy (clarified milk punch), egg white, sesame, and gluten (beer/soy) all hide in agave drinks. Stop, confirm with the bartender, never guess." },
  { id: "allergy-vegan", deck: "Allergy calls", front: "“Anything vegan?”", back: "Ceviche has an explicit sub: No fish (vegan). Beyond that, don't improvise — honey (wontons, squash salad), dairy, and chicken stock (papas tacos, red drum) hide in places guests won't expect. Confirm with the kitchen." },
  // On the floor
  { id: "wave0", deck: "On the floor", front: "Wave 0 — first 5 minutes", back: "Greet, ask allergies, water down, cocktails fired. Drinks are the main event and take time — everything else paces off them." },
  { id: "secret", deck: "On the floor", front: "The cocktail menu is…", back: "Deliberately secret — curated annually, no online “spoilers,” drinks can be strong. Choose-your-own-adventure: guest describes likes, trusts the bartender." },
  { id: "phoenix", deck: "On the floor", front: "The Phoenix", back: "Semi-spicy margarita, set ablaze." },
  { id: "caidos", deck: "On the floor", front: "Los Caídos", back: "Skull vessel. Margarita / piña colada / mai tai hybrid." },
  { id: "cheechen", deck: "On the floor", front: "Chee-Chen Eet-Za", back: "Mayan-temple vessel." },
  { id: "fullhands", deck: "On the floor", front: "Full hands in / out", back: "Water, pre-bus, clear, reset, wipe. Call “behind / corner / hot.” Never stand idle — “What can I reset?” Phone away; questions saved for a lull." },
  { id: "secondcocktail", deck: "On the floor", front: "Offer the second cocktail…", back: "Just before the larges land, while drinks are low — not after the food is already in front of them." },
];

/* Allergy drill — FOH Test allergy questions only, answers taken solely from
 * the fall/winter 2026 spec sheet and the test's derived answer key.
 * House-specific questions with no answer in those materials are NOT given
 * cards with invented answers; they appear once, on the ask-at-work card. */
export type AllergyCard = { id: string; front: string; back: string; flag?: string };

export const ALLERGY_CARDS: AllergyCard[] = [
  { id: "allergy-gf-food", front: "Gluten, food menu — which dishes can be subbed to make them GF? (Test wants 2; know all 6)", back: "Burger — no bun · Flat Iron — GF · Cut of the Day — GF · Grilled Duck — no farro · Caesar — no croutons · Butternut Squash Salad — no bread." },
  { id: "allergy-gf-raw", front: "Gluten, raw bar — which 2 dishes can be subbed to make them GF?", back: "Shrimp Tostada — GF, no Maggi onion · Oysters — GF, no Maggi onion." },
  { id: "allergy-nut-duck", front: "A guest has a nut allergy. Which dish comes with nuts, and how is it modified?", back: "Grilled Duck — hazelnuts in the green romesco. Modify it with the no-nuts romesco." },
  { id: "allergy-no-dairy-free", front: "Which dishes cannot be made dairy free?", back: "Queso · Mesto Pasta · Fish Platter · Caesar Salad. None of them has a dairy-free sub on the spec sheet — steer the guest to another dish." },
  { id: "allergy-squash-salad", front: "Butternut Squash Salad — what are the allergies, and what are the subs?", back: "Allergies: Honey, Gluten, Dairy. Subs: No Ricotta, No Bread. Careful: the honey means it is not vegan, even without the ricotta." },
  { id: "allergy-clams", front: "Clams — what are the allergies, and what are the subs?", back: "Allergies: Shellfish, Onion, Garlic, Gluten, Pork. Subs: Gluten Free, Pork Free.", flag: "Clams are crossed out on the current spec sheet — confirm the dish is even on before the test." },
  { id: "allergy-papas-vegan", front: "Are the Papas Tacos vegan?", back: "No. The Chilliquiles Rojo is made with chicken stock, and the tacos carry queso fresco — not vegan, and not vegetarian either." },
  { id: "allergy-ceviche-vegan", front: "What is the vegan path on this menu, per the spec sheet?", back: "Ceviche with no fish — that is the explicit vegan sub printed on the spec. Anything beyond that gets confirmed with the kitchen, never improvised." },
  { id: "allergy-ask-at-work", front: "Which allergy questions are NOT answered by the spec sheet?", back: "Ask at work — these are house answers, so never guess them: (1) Which drinks should a guest with a gluten allergy avoid? (2) Which drinks should a guest with a nut allergy avoid? (3) Which drinks should a lactose-intolerant guest avoid? (4) Are the Sonoran beans vegan — why or why not?" },
];

export type Mcq = { id: string; topic: string; q: string; options: string[]; answer: number; why: string };

export const QUIZ: Mcq[] = [
  { id: "q-blanco", topic: "Spirits", q: "A guest wants “clean and fresh.” Which spirit do you steer toward?", options: ["Añejo", "Blanco tequila", "Mezcal", "Sotol"], answer: 1, why: "Blanco is unaged — bright, peppery, citrusy. The margarita base." },
  { id: "q-anejo", topic: "Spirits", q: "An old-fashioned drinker walks in. Your translate move?", options: ["Blanco + soda", "Mezcal + amaro", "Añejo or reposado, stirred, spirit-forward", "Spicy margarita, heat 8"], answer: 2, why: "Añejo is aged 1–3 years, rich and oaky — sippable like whiskey." },
  { id: "q-mezcal", topic: "Spirits", q: "Where does mezcal's smoke come from?", options: ["Charred barrels", "Roasted agave", "Smoked salt rim", "Peat, like Scotch"], answer: 1, why: "Roasted agave = smoke. Earthy, savory — “the campfire version.”" },
  { id: "q-reposado", topic: "Spirits", q: "Reposado rests in oak for how long?", options: ["It isn't aged", "2–12 months", "1–3 years", "5+ years"], answer: 1, why: "Reposado = rested 2–12 months. Softer, vanilla/caramel hints." },
  { id: "q-3q", topic: "Guide the guest", q: "Which is NOT one of the 3 questions?", options: ["Bright and citrusy, or rich and spirit-forward?", "Any smoke okay, or keep it clean?", "Spicy, sweet, or neither?", "Salt rim or sugar rim?"], answer: 3, why: "Bright/rich, smoke/clean, spicy/sweet/neither — then repeat it back." },
  { id: "q-repeat", topic: "Guide the guest", q: "After the 3 questions, you…", options: ["Run to the bar silently", "Repeat it back: “Bright, a little smoke, medium spice — I've got you.”", "Hand them the secret menu", "Ask their budget"], answer: 1, why: "Guests feel guided even before the drink lands." },
  { id: "q-hate", topic: "Guide the guest", q: "“I don't like tequila.” Best response?", options: ["Argue — ours is different", "Offer reposado, citrus-forward, not sweet — or pivot non-agave, no arguing", "Bring a blanco shot to prove it", "Skip drinks, push dessert"], answer: 1, why: "Usually bad college shots. Soften the entry or pivot — never argue." },
  { id: "q-spicy", topic: "Guide the guest", q: "Guest orders a spicy margarita. You ask…", options: ["Nothing — fire it hot", "Heat 1–10, and warn before 7+", "Whether they want it sweet", "For ID again"], answer: 1, why: "Heat scale first; 7+ gets a warning." },
  { id: "q-dry", topic: "Flavor words", q: "Guest says “make it dry.” You…", options: ["Add sugar — dry means sweet to guests", "Confirm: “Dry as in not sweet?”", "Make it spirit-forward automatically", "Add soda"], answer: 1, why: "Dry = not sweet, but guests often mean the opposite. Confirm." },
  { id: "q-split", topic: "Guide the guest", q: "Guest wants “a little smoke, not full campfire.” Your move?", options: ["Full mezcal base", "Split base: half blanco, half mezcal", "No smoke at all", "Mezcal float on a sweet drink"], answer: 1, why: "A split base seasons with smoke instead of leading with it. They can go smokier round two." },
  { id: "q-pair-raw", topic: "Pairings", q: "Oysters and ceviche just landed. Drink pairing?", options: ["Añejo neat", "Bright blanco, high acid", "Mezcal, spirit-forward", "Coffee-leaning build"], answer: 1, why: "Raw/ceviche/oysters → bright blanco, high acid." },
  { id: "q-pair-fried", topic: "Pairings", q: "Queso + birria wontons (rich). What cuts the fat?", options: ["More richness", "Acid + bubbles or spice", "A sweet dessert drink", "High-proof añejo"], answer: 1, why: "Rich → acid + bubbles or spice to cut fat." },
  { id: "q-pair-spicy", topic: "Pairings", q: "Very spicy food on the table. Drink rule?", options: ["High-proof + high-heat together", "A touch of sweetness calms heat; avoid high-proof + high-heat", "Only water", "Extra smoke"], answer: 1, why: "Sweetness calms heat; proof amplifies it." },
  { id: "q-secret", topic: "House", q: "Guest: “Where's the cocktail menu online?” Truth is…", options: ["It's on Instagram", "Deliberately secret — curated annually, no spoilers; describe your likes and trust the bartender", "There are no cocktails", "Only regulars get it"], answer: 1, why: "Choose-your-own-adventure is the house format. Drinks can be strong." },
  { id: "q-phoenix", topic: "House", q: "The Phoenix is…", options: ["A skull-vessel hybrid", "A semi-spicy margarita, set ablaze", "A Mayan-temple vessel", "A dessert"], answer: 1, why: "The Phoenix: semi-spicy margarita, set ablaze. Los Caídos is the skull; Chee-Chen Eet-Za is the temple." },
  { id: "q-wave0", topic: "Pacing", q: "Wave 0 — first 5 minutes at a table:", options: ["Fire the larges", "Greet, allergies, water, cocktails fired — they're the main event and take time", "Dessert menu", "Check back in 20 minutes"], answer: 1, why: "Drinks first; they take time and they're the main event." },
  { id: "q-wave2", topic: "Pacing", q: "When do hot smalls (queso, papas tacos, birria wontons) fire?", options: ["Immediately with drinks", "When Wave 1 (raw/light) is ~half gone", "After larges", "Only if asked"], answer: 1, why: "Pace in waves, not courses. Fire hot smalls at Wave 1 half-gone." },
  { id: "q-wave3", topic: "Pacing", q: "Large shared plates fire when…", options: ["Hot smalls are ½–⅔ gone, space clearing, guests not slowing", "The table sits down", "Dessert is ordered", "The kitchen feels like it"], answer: 0, why: "And offer the second cocktail just before larges land." },
  { id: "q-checkback", topic: "Pacing", q: "Check back after every drop at…", options: ["Ten minutes", "Two bites or two minutes", "Only if they wave", "At checkout"], answer: 1, why: "Two bites or two minutes. Pre-bus + mark share plates between waves." },
  // Menu spec: allergies & subs
  { id: "q-queso-allergy", topic: "Menu spec", q: "Queso — which allergies does the spec sheet list?", options: ["Shellfish, gluten", "Dairy, avocado, garlic, onion", "Honey, nut", "Sesame seed, fish"], answer: 1, why: "Queso: Oaxaca cheese, Aguachili verde, Papas Rayada, Cotija queso, Cilantro, Confit, Corn Tortilla. Allergies: Dairy, Avocado, Garlic, Onion. Subs: Flour Tortillas, No Papas Rayada." },
  { id: "q-wontons-honey", topic: "Menu spec", q: "Guest can't have honey. Birria Wontons?", options: ["Fine — no honey in them", "No — honey is in the Wonton Salsa, and there's no sub for it", "Fine if you hold the cabbage", "Fine, honey cooks off"], answer: 1, why: "Wonton Salsa is Soy Sauce, Matcha, Lime, Honey, Black Vin, and Magi. Allergies include Honey; subs are only No Red Onion, No Cabbage, No Cilantro." },
  { id: "q-mesto-subs", topic: "Menu spec", q: "Dairy-allergic guest wants the Mesto Pasta without cheese. Spec sheet says…", options: ["No Manchego, easy", "Substitutions: None — steer them elsewhere", "Swap in ricotta whip", "No Egg Yolk fixes it"], answer: 1, why: "Mesto Pasta subs: None. Allergies: Dairy, Gluten, Tomatoes, Garlic. Don't promise a modification the kitchen didn't offer." },
  { id: "q-ceviche-rojo", topic: "Menu spec", q: "Shellfish-allergic guest asks about the ceviche. Correct move?", options: ["“Safe — printed allergies are onion, garlic, avocado.”", "Confirm with the kitchen: the handwritten note says aguachili rojo → shellfish", "“Only the aguachili has shellfish.”", "Serve it with no red onion"], answer: 1, why: "The sheet's handwritten note flags rojo as shellfish. Which aguachili is on the ceviche tonight is a kitchen question, not a guess." },
  { id: "q-ceviche-vegan", topic: "Menu spec", q: "Vegan guest. Which dish has an explicit vegan sub on the sheet?", options: ["Papas Tacos, no cheese", "Ceviche, no fish (vegan)", "Caesar Salad, dressing on side", "Butternut Squash Salad, no ricotta"], answer: 1, why: "Ceviche subs: No fish (vegan), No Red Onion, No Cucumber. The others still hide honey, chicken stock, or egg — confirm before promising." },
  { id: "q-papas-onion", topic: "Menu spec", q: "Onion-allergic guest orders Papas Tacos, “no red onion.” You're thinking…", options: ["Problem solved", "The sheet says “not onion free” — onion is in the Chilliquiles Rojo; flag it with the kitchen", "Hold the cilantro too and it's fine", "Swap flour tortillas"], answer: 1, why: "Papas Tacos subs: No Lettuce, No Cheese, No Red Onion (not onion free). Garlic and onion are cooked into the Chilliquiles Rojo." },
  { id: "q-burger-gf", topic: "Menu spec", q: "Gluten-free guest wants the Burger. Sheet-approved sub?", options: ["No burger for them", "Gluten Free (no Bun)", "Lettuce wrap, chef's special", "Hold the aioli"], answer: 1, why: "Burger subs include Gluten Free (no Bun) — plus No Onion, Dairy Free (no onion and no cheese), No Aioli, No Bacon, No Lettuce. Allergies: Sesame Seed, Dairy, Garlic, Onion, Gluten." },
  { id: "q-burger-dairyfree", topic: "Menu spec", q: "Burger, dairy free — what comes off, per the sheet?", options: ["Just the cheddar", "No onion and no cheese", "Just the aioli", "Bun and cheese"], answer: 1, why: "The sheet spells it out: Dairy Free (no onion and no cheese) — the Carm Onion is butter and onion." },
  { id: "q-duck-nut", topic: "Menu spec", q: "Nut-allergic guest, Grilled Duck. Where's the nut, and what's the sub?", options: ["Hazelnuts in the Green Romesco — sub: No Nuts (Romesco)", "Peanuts in the farro — no sub", "Almonds in the demi — sub: No Dairy", "No nuts in the duck"], answer: 0, why: "Green Romesco: Jalapenos, Anaheims, Hazelnuts, White Vin, Cilantro, Olive Oil. Duck allergies: Gluten, Dairy, Nut, Squash." },
  { id: "q-caesar-fish", topic: "Menu spec", q: "Fish-allergic guest eyes the Caesar Salad. Trap?", options: ["No fish anywhere near it", "Anchovy paste in the dressing — Fish is a listed allergy", "Only the croutons are a problem", "Radicchio is a fish"], answer: 1, why: "Caesar dressing: egg yolk, parm, pepper, garlic, Worcestershire, lemon, dijon, anchovy paste, salt. Allergies: Dairy, Fish, Garlic. Subs: Gluten Free (no Croutons), Dressing on Side." },
  { id: "q-oysters-gf", topic: "Menu spec", q: "Oysters, gluten free — how?", options: ["No Matcha", "No magi onion", "No salsa", "Can't be done"], answer: 1, why: "Oysters: Magi Onion, side of Matcha and Seasonal Salsa. Allergies: Shellfish, Gluten. Subs: Gluten Free (no magi onion). Same trick on the Shrimp Toastada." },
  { id: "q-reddrum-dairy", topic: "Menu spec", q: "Red Drum, dairy free — the sheet's sub is…", options: ["No Bird Sauce", "No rice (dairy free)", "No poblanos", "No lime"], answer: 1, why: "The rice is Rice Butter. Red Drum allergies: Dairy, Onion, Garlic. Subs: No rice (dairy free), No White Onion, No Cilantro." },
  { id: "q-ribs-sub", topic: "Menu spec", q: "Korean Ribs — the only sub on the sheet?", options: ["No kimchi", "Different Salsa", "No tortillas", "No marinade"], answer: 1, why: "Korean Ribs subs: Different Salsa (the Aguachili Verde is why Avocado is a listed allergy, alongside Gluten, Onion, Garlic)." },
  { id: "q-fishplater", topic: "Menu spec", q: "Fish Plater for a shellfish-allergic guest?", options: ["Hold the oyster and it's fine", "Subs: None — it has oyster and ceviche; steer elsewhere", "No tostadas fixes it", "Swap the salmon dip"], answer: 1, why: "Fish Plater: Oyster, Ceviche, Smoked Salmon Dip, Tostadas. Allergies: Shellfish, Avocado, Garlic, Onion. Subs: None." },
  { id: "q-allergy-cocktail", topic: "Allergies", q: "Guest: “Is there dairy in this cocktail?” You don't know. You…", options: ["Guess — probably not", "Say “Great question — let me check with the bartender so I get it exactly right,” then actually go", "Ask the next table", "Say cocktails never have dairy"], answer: 1, why: "Never bluff. Agave drinks hide nuts, dairy (clarified milk punch), egg white, sesame, gluten." },
  { id: "q-hidden-allergens", topic: "Allergies", q: "Which of these can hide in an agave cocktail?", options: ["Only citrus", "Nuts, dairy, egg white, sesame, and gluten (beer/soy)", "Nothing — cocktails are allergen-free", "Only shellfish"], answer: 1, why: "Clarified milk punch means dairy; orgeat means nuts; aquafaba/egg white means foam. Stop and confirm — never guess." },
];

export type Scenario = { id: string; guest: string; line: string; options: string[]; answer: number; why: string };

export const SCENARIOS: Scenario[] = [
  { id: "s1", guest: "First-timers, a little overwhelmed", line: "“We don't really know agave. What should we get?”", options: ["“The Phoenix. Trust me.”", "Ask the 3 questions: “Bright and citrusy, or rich and spirit-forward? Any smoke okay? Spicy, sweet, or neither?”", "Hand them water and walk away", "“Whatever the bartender makes.” (and leave)"], answer: 1, why: "You don't need the menu — you need 3 questions and a repeat-back." },
  { id: "s2", guest: "Whiskey drinker, skeptical", line: "“I'm more of an old fashioned guy. Tequila's not my thing.”", options: ["“Then just get a beer.”", "“Then let's go añejo or reposado, stirred and spirit-forward — rich and oaky, sips like whiskey. Smoke okay, or keep it clean?”", "Push a frozen margarita", "Argue that tequila is better"], answer: 1, why: "Translate their usual drink; don't fight their taste." },
  { id: "s3", guest: "Nut allergy, eyeing a cocktail", line: "“This one sounds great — no nuts in it, right?”", options: ["“Right, no nuts.” (you're not sure)", "“Great question — let me check with the bartender so I get it exactly right.” Then actually go.", "“Probably fine.”", "“Cocktails don't have nuts.”"], answer: 1, why: "Allergy central: nuts, dairy, egg white, shellfish hide in cocktails too. Never guess." },
  { id: "s4", guest: "Heat seeker", line: "“Spicy margarita. Make it hurt.”", options: ["Fire max heat, no questions", "“Love it — heat 1 to 10? Fair warning, 7 and up is serious here.”", "Talk them out of it", "Make it sweet instead"], answer: 1, why: "Ask the scale, warn before 7+. Informed heat is fun heat." },
  { id: "s5", guest: "Two sips in, wincing", line: "“Oof — this is way smokier than I expected.”", options: ["“That's how mezcal is.” (defend it)", "“Let me have them soften it for you.” Fix early.", "Ignore it — they'll adjust", "Charge them for a second drink"], answer: 1, why: "“Let me have them soften it” beats defending the drink. Check at two sips." },
  { id: "s6", guest: "Ceviche + oysters ordered", line: "“What pairs with the raw stuff?”", options: ["“Añejo neat.”", "“Something bright — blanco and high acid keeps it fresh against the ceviche.”", "“A coffee-leaning dessert build.”", "“The strongest thing we have.”"], answer: 1, why: "Raw/ceviche/oysters → bright blanco, high acid." },
  { id: "s7", guest: "Table crowding up, larges coming", line: "Guest, eyeing the full table: “Where's all this going to fit?”", options: ["Stack plates and hope", "“I'll course everything in waves so you can enjoy it and the table doesn't get crowded — sound good?” Then pre-bus and mark share plates.", "Cancel the larges", "Move them to another table"], answer: 1, why: "Waves, not courses — and say so up front. Table never floods." },
  { id: "s8", guest: "Asks about a bottle you don't know", line: "“What's the story on that sotol?”", options: ["Invent a village and a family name", "“Great question — let me check with the bartender so I get it exactly right.”", "“It's… herbal?” and change the subject", "“Nobody orders that.”"], answer: 1, why: "Never bluff. “Let me confirm” beats guessing, every time." },
  { id: "s11", guest: "Sweet tooth, nut allergy", line: "“Something sweet and tropical — but I'm allergic to nuts.”", options: ["“Los Caídos, coming up.” (you haven't checked what's in it)", "“Sweet and tropical, got it — and I'll flag the nut allergy with the bartender before they build anything, since tropical builds are where nuts hide.”", "“Then no cocktails for you.”", "“Nuts are only in food, you're fine.”"], answer: 1, why: "Sweet/tropical is exactly where orgeat (almond) and dairy hide. Flag first, build second." },
  { id: "s12", guest: "Smoke-curious, first mezcal", line: "“I've never had mezcal. I don't want it to taste like an ashtray.”", options: ["“Full mezcal, neat. Go big.”", "“Then let's split it — half blanco, half mezcal, bright and citrusy. A whisper of smoke; if you love it, round two goes smokier.”", "“Skip agave entirely.”", "“Smoke is the whole point, trust me.”"], answer: 1, why: "Split base + bright citrus is the on-ramp. “Okay” to smoke usually means “a hint.”" },
  // Menu-spec guest calls
  { id: "s-dairy-queso", guest: "Dairy allergy, wants queso", line: "“The queso sounds amazing — can they make it without cheese?”", options: ["“Sure, no problem.”", "“The queso is built on Oaxaca and Cotija, so dairy-free isn't a sub the kitchen offers on it. Let me show you what works — and I'll flag the allergy either way.”", "“Just eat around the cheese.”", "“Dairy cooks out.”"], answer: 1, why: "Queso subs are Flour Tortillas, No Papas Rayada — no dairy-free version. Redirect, don't invent a mod." },
  { id: "s-shellfish-ceviche", guest: "Shellfish allergy, ceviche question", line: "“Ceviche's just fish, right? I'm allergic to shellfish.”", options: ["“Right, totally safe.”", "“Let me confirm with the kitchen first — our spec sheet flags the red aguachili as shellfish, so I want to check which one's on it tonight.”", "“Order the aguachili instead.”", "“Hold the avocado and you're fine.”"], answer: 1, why: "Handwritten note: aguachili rojo → shellfish. Confirm with the kitchen; never reassure off the printed line alone." },
  { id: "s-gluten-burger", guest: "Gluten-free, burger craving", line: "“I'd love the burger but I'm gluten free.”", options: ["“Sorry, can't do it.”", "“We can do it gluten free, no bun — that's a listed sub. Anything else I should flag?”", "“The brioche is low-gluten.”", "“Just take the top bun off.”"], answer: 1, why: "Burger subs: Gluten Free (no Bun). Say yes with confidence — it's on the sheet." },
  { id: "s-onion-papas", guest: "Onion allergy, papas tacos", line: "“Papas tacos, no onion, please — I'm allergic.”", options: ["“No red onion, done.”", "“I need to flag that with the kitchen — holding the red onion still isn't onion free, because onion's cooked into the sauce.”", "“No onion at all, promise.”", "“Try the trout instead, it's onion free.”"], answer: 1, why: "Sheet says it plainly: No Red Onion (not onion free). Trout also lists Onion. Kitchen makes the call." },
  { id: "s-vegan", guest: "Vegan guest scanning the menu", line: "“What can I actually eat here?”", options: ["“The papas tacos, no cheese.”", "“The ceviche can be made no-fish, vegan — that's a listed sub. For anything else let me confirm with the kitchen, since honey and stocks hide in a few dishes.”", "“The Caesar, dressing on the side.”", "“Everything's basically vegan.”"], answer: 1, why: "Only the ceviche carries an explicit vegan sub. Papas tacos have chicken stock; Caesar dressing has egg yolk and anchovy." },
  { id: "s-nut-duck", guest: "Nut allergy, duck curious", line: "“The grilled duck — any nuts I should worry about?”", options: ["“No nuts in duck.”", "“Good catch asking — the green romesco has hazelnuts, but ‘no nuts’ is a listed sub, so they can leave the romesco off. I'll flag the allergy on the ticket.”", "“Just a few, you'll be fine.”", "“Order it and pick around the sauce.”"], answer: 1, why: "Grilled Duck allergies: Gluten, Dairy, Nut, Squash. Subs include No Nuts (Romesco)." },
  { id: "s-honey-wontons", guest: "No honey, wants wontons", line: "“Birria wontons — there's no honey in those, is there?”", options: ["“None at all.”", "“There is, actually — honey's in the wonton salsa, and there's no sub for it. Want me to point you at something similar without it?”", "“A tiny bit, doesn't count.”", "“Hold the salsa and it's the same dish.”"], answer: 1, why: "Wonton Salsa: Soy Sauce, Matcha, Lime, Honey, Black Vin, and Magi. Honest redirect beats a quiet omission." },
  { id: "s-mesto-dairy", guest: "Dairy-free, mesto pasta", line: "“Mesto pasta, just leave the cheese off?”", options: ["“Easy.”", "“That one's a no-sub dish on our spec sheet, so I can't promise it dairy free. The red drum can go dairy free though — no rice. Want to hear about that one?”", "“Parm isn't really dairy.”", "“I'll ask them to try.”"], answer: 1, why: "Mesto Pasta subs: None. Red Drum has a listed dairy-free sub. Redirect to a yes you can stand behind." },
  { id: "s-describe-queso", guest: "“What's the queso like?”", line: "“Okay, describe the queso to me.”", options: ["“It's cheese dip.”", "“Oaxaca cheese with aguachili verde, crispy Papas Rayada, Cotija and cilantro, served with corn tortilla — rich and melty with a bright, spicy kick underneath.”", "“It's our secret recipe.”", "“Like nachos.”"], answer: 1, why: "Describe from the spec: Oaxaca cheese, Aguachili verde, Papas Rayada, Cotija queso, Cilantro, Confit, Corn Tortilla. Components first, then the feeling." },
  { id: "s-describe-duck", guest: "“What's on the duck?”", line: "“Talk me through the grilled duck.”", options: ["“Duck and some grains.”", "“Grilled duck over farro with a beef demi and a green romesco — jalapeño, Anaheim, hazelnut — plus Manchego, zucchini and yellow squash.”", "“It's like chicken.”", "“Chef's secret.”"], answer: 1, why: "Spec components, in order: Duck, Farro, Beef Demi, Green Romesco, Manchego Cheese, Zucchini, Yellow Squash. Naming the hazelnut also protects the nut-allergic guest." },
];

export type PacingStep = { id: string; prompt: string; options: string[]; answer: number; why: string };

export const PACING: PacingStep[] = [
  { id: "p1", prompt: "Table just sat. Clock starts. First 5 minutes you…", options: ["Fire hot smalls", "Greet, ask allergies, water down, cocktails fired", "Pitch dessert", "Fire the cut of the day"], answer: 1, why: "Wave 0 · Drinks: they're the main event and take time. Allergy ask happens here, before any food talk." },
  { id: "p2", prompt: "Drinks are in. They ordered oysters, ceviche, and the butternut squash salad. That's…", options: ["Wave 3 · Large shared", "Wave 1 · Raw / light — bright and fast", "Wave 4 · Dessert", "Hold everything"], answer: 1, why: "Wave 1 is raw/light: oysters, ceviche, aguachili, shrimp toastada, fish plater, salads." },
  { id: "p3", prompt: "Wave 1 is about half gone. Queso and birria wontons are on the ticket. You…", options: ["Wait until Wave 1 is fully cleared", "Fire the hot smalls", "Fire larges instead", "Offer dessert"], answer: 1, why: "Wave 2 · Hot smalls (queso, papas tacos, birria wontons) fire when Wave 1 is ~half gone." },
  { id: "p4", prompt: "Hot smalls are ⅔ gone, table clearing, guests not slowing. Flat iron + Korean ribs ordered. You…", options: ["Hold — too soon", "Fire the larges; check lead times on the big cuts", "Fire dessert", "Bring the check"], answer: 1, why: "Wave 3 · Large shared fires at ½–⅔ of hot smalls. Big cuts and whole plates need lead time — communicate with the kitchen." },
  { id: "p5", prompt: "Larges are about to land. Drinks are low. Perfect moment to…", options: ["Offer the second cocktail", "Clear everything including drinks", "Pitch the check", "Do nothing"], answer: 0, why: "Offer the second cocktail just before larges land." },
  { id: "p6", prompt: "A wave just dropped. When do you check back?", options: ["In 15 minutes", "Two bites or two minutes", "When they flag you", "At dessert"], answer: 1, why: "Two bites or two minutes after every drop." },
  { id: "p7", prompt: "Between waves, the table is filling with empties. You…", options: ["Leave it — bus later", "Pre-bus + mark share plates so the table never floods", "Stack plates on the table", "Move guests' drinks around"], answer: 1, why: "Pre-bus and mark between waves." },
  { id: "p8", prompt: "Larges mostly finished. Dessert move?", options: ["After checkout, mention it", "Offer dessert + another drink now, while larges finish", "Skip dessert entirely", "Bring dessert unasked"], answer: 1, why: "Wave 4 · Dessert lands while larges are mostly finished, not after checkout." },
];

export type Word = { id: string; word: string; say: string; note: string };

export const WORDS: Word[] = [
  { id: "w-mezcal", word: "mezcal", say: "mez-KAHL", note: "Smoky, roasted agave" },
  { id: "w-reposado", word: "reposado", say: "reh-poh-SAH-doh", note: "Oak-rested 2–12 months" },
  { id: "w-anejo", word: "añejo", say: "ah-NYEH-hoh", note: "Aged 1–3 years, sipping" },
  { id: "w-sotol", word: "sotol", say: "soh-TOHL", note: "Mezcal's herbal cousin" },
  { id: "w-aguachili", word: "aguachili", say: "ah-gwah-CHEE-lee", note: "Verde or rojo — rojo is flagged shellfish" },
  { id: "w-oaxaca", word: "Oaxaca", say: "wah-HAH-kah", note: "The cheese in the queso" },
  { id: "w-cotija", word: "cotija", say: "koh-TEE-hah", note: "On the queso, flat iron, cut of the day" },
  { id: "w-birria", word: "birria", say: "BEE-ree-ah", note: "In the wontons, with beef consume" },
  { id: "w-mafaldine", word: "mafaldine", say: "mah-fahl-DEE-neh", note: "The pasta in the mesto pasta" },
  { id: "w-manchego", word: "manchego", say: "mahn-CHEH-goh", note: "On the mesto pasta and grilled duck" },
  { id: "w-romesco", word: "romesco", say: "roh-MESS-koh", note: "Green romesco on the duck — hazelnuts!" },
  { id: "w-farro", word: "farro", say: "FAH-roh", note: "Under the grilled duck" },
  { id: "w-radicchio", word: "radicchio", say: "rah-DEE-kee-oh", note: "In the Caesar salad" },
  { id: "w-piloncillo", word: "piloncillo", say: "pee-lon-SEE-yo", note: "Unrefined cane sugar — squash salad, pork belly" },
  { id: "w-chiltepin", word: "chiltepin", say: "chil-teh-PEEN", note: "Tiny, fierce chile" },
];

export type PlanDay = { id: string; day: string; title: string; items: { id: string; label: string; detail: string }[] };

export const STUDY_PLAN: PlanDay[] = [
  {
    id: "menu", day: "Menu spec", title: "Know all 20 dishes cold",
    items: [
      { id: "menu-1", label: "Read the fall/winter 2026 spec sheet twice", detail: "Every dish: components, allergies, subs. Slow second pass." },
      { id: "menu-2", label: "Flashcards: Menu spec deck until clean", detail: "Say each dish's allergies and subs before you flip." },
      { id: "menu-3", label: "Describe 5 dishes out loud, guest-style", detail: "Components first, then the feeling. Queso, duck, wontons, trout, red drum." },
      { id: "menu-4", label: "Pronunciation drill", detail: "aguachili, Oaxaca, cotija, mafaldine, romesco, radicchio." },
    ],
  },
  {
    id: "allergy", day: "Allergies & subs", title: "The calls that keep guests safe",
    items: [
      { id: "allergy-1", label: "Run the allergy filter for every allergen", detail: "Menu tab: pick an allergy, see every dish that contains it and its subs." },
      { id: "allergy-2", label: "Memorize the no-sub dishes", detail: "Mesto Pasta and Fish Plater: subs None. Redirect, never invent a mod." },
      { id: "allergy-3", label: "Ceviche rojo = confirm with kitchen", detail: "Handwritten note: aguachili rojo → shellfish. Never reassure off the printed line." },
      { id: "allergy-4", label: "Quiz until 90%+", detail: "Retake until the menu-spec misses are gone." },
      { id: "allergy-5", label: "Guest scenarios: allergy calls", detail: "Dairy queso, gluten burger, onion papas tacos, nut duck." },
    ],
  },
  {
    id: "floor", day: "On the floor", title: "Guide, pace, confirm",
    items: [
      { id: "floor-1", label: "Say the 3 questions out loud 10×", detail: "Bright/rich · smoke/clean · spicy/sweet/neither + repeat-back." },
      { id: "floor-2", label: "Translator: every answer, every dish", detail: "Guide tab — what answers mean, and what drink each food order points to." },
      { id: "floor-3", label: "Pacing trainer, waves in order", detail: "Drinks → raw/light → hot smalls → larges → dessert." },
      { id: "floor-4", label: "Watch the carry + service videos", detail: "4 glasses no tray, 4 plates, stages of service. House way wins if it differs." },
      { id: "floor-5", label: "Ask in a lull", detail: "Seat numbering? Allergen flagging? Who runs cocktails? “What do your best servers do that others don't?”" },
    ],
  },
];
export type Video = {
  id: string; topic: string; title: string; channel: string; runtime: string;
  teaches: string; watchFor: string; url: string; embed: string;
};

// Verified via YouTube oEmbed (title/channel) + watch-page lengthSeconds:
// agave/margarita/mezcal 2026-12-16; glasses/plates/stages 2026-12-17;
// 4-plate carry (OtpZCpg7GBs, same Waiter, There's more! presenter) 2026-12-17;
// 4-glasses no-tray carry (5wp0lN1hD60, rocks glasses — not wine glasses,
// thumbnail-checked) 2026-12-18, replacing the stemware carry video.
export const VIDEOS: Video[] = [
  {
    id: "v-agave-basics", topic: "Agave spirits basics",
    title: "Mezcal vs Tequila — What You're Getting Wrong About These Spirits",
    channel: "Lui Fernandes", runtime: "9:44",
    teaches: "Tequila vs mezcal from zero: one agave vs many, oven vs earth pit, clean vs smoky.",
    watchFor: "The one-liner you'll reuse with guests: all tequila is mezcal, not all mezcal is tequila.",
    url: "https://www.youtube.com/watch?v=Ub0nPImpMlM",
    embed: "https://www.youtube-nocookie.com/embed/Ub0nPImpMlM",
  },
  {
    id: "v-mezcal-made", topic: "How mezcal is made",
    title: "Mezcal producers preserve traditional methods as demand for liquor grows",
    channel: "60 Minutes", runtime: "22:26",
    teaches: "Real palenques in Oaxaca: pit-roasting piñas for days, horse-drawn tahona, wooden-vat fermentation, copper stills.",
    watchFor: "Why smoke + “without hurry” is the story you tell at the table.",
    url: "https://www.youtube.com/watch?v=qWza4D8wXVg",
    embed: "https://www.youtube-nocookie.com/embed/qWza4D8wXVg",
  },
  {
    id: "v-margarita", topic: "Margarita fundamentals",
    title: "Classic Margarita Cocktail — How to Make the Perfect Margarita at Home",
    channel: "LVBartenders", runtime: "2:17",
    teaches: "The classic build with no sour mix: blanco, fresh lime, triple sec, agave, salted rim, shake 10–12 seconds.",
    watchFor: "Ratios and balance — so “bright blanco + citrus” means something concrete when you guide a guest.",
    url: "https://www.youtube.com/watch?v=iVrHsQ_e2ek",
    embed: "https://www.youtube-nocookie.com/embed/iVrHsQ_e2ek",
  },
  {
    id: "v-carry-glasses", topic: "Carry 4 glasses, no tray",
    title: "HOW TO CARRY 4 OR 5 DRINKS WITHOUT A TRAY",
    channel: "MrFredenza", runtime: "2:15",
    teaches: "Four rocks glasses, no tray and no stemware: three built up in one hand — two side by side low on the fingers and palm, the third resting on top of them — with the fourth glass in the free hand, and how the same build stretches to five.",
    watchFor: "Practice with empty glasses first and keep fingers low on the glass, off the rim. Full, icy cocktails are heavier and slicker than empties — if the house way is a tray for a full round, house way wins.",
    url: "https://www.youtube.com/watch?v=5wp0lN1hD60",
    embed: "https://www.youtube-nocookie.com/embed/5wp0lN1hD60",
  },
  {
    id: "v-carry-4plates", topic: "Carry 4 plates — 3 in one hand",
    title: "How To Carry 4 Plates At Once",
    channel: "Waiter, There's more!", runtime: "6:32",
    teaches: "Four plates in one trip from the same fine-dining waiter: three plates built up on one hand and forearm — first plate on index finger and thumb, second slid underneath, third resting on the forearm — with the fourth plate in the free hand.",
    watchFor: "Practice with empty, cool plates first, and build up to the full four. Stacked plates tilt, so sauced or piping-hot dishes are where this breaks down — if the house way is fewer plates or a tray, house way wins.",
    url: "https://www.youtube.com/watch?v=OtpZCpg7GBs",
    embed: "https://www.youtube-nocookie.com/embed/OtpZCpg7GBs",
  },
  {
    id: "v-carry-plates", topic: "Carry 3 plates, the standard way",
    title: "How to carry plates - restaurant server training",
    channel: "Real Server Training", runtime: "3:49",
    teaches: "The standard three-plate carry: two plates stacked safely in one hand and forearm, third plate in the free hand — plus remembering seat numbers before the table number.",
    watchFor: "Thumb and pinky hooked over the rim, middle three fingers and palm carrying the weight (no pinching, no thumb in the food). Second plate rests on thumb, pinky, and forearm so it never touches the food below.",
    url: "https://www.youtube.com/watch?v=qQKEnRA68i4",
    embed: "https://www.youtube-nocookie.com/embed/qQKEnRA68i4",
  },
  {
    id: "v-stages-service", topic: "Stages of service, fine dining",
    title: "How To Serve A 3 Course Dinner In A Fine Dining",
    channel: "Waiter, There's more!", runtime: "12:14",
    teaches: "A real fine-dining service filmed at Säröhus in Sweden: a full 3-course dinner for two guests, starter to dessert, covering serving technique, presentation, and guest interaction at each stage.",
    watchFor: "The sequence underneath the polish — greet, drinks, course, clear, next course, dessert — is your wave pacing in formal dress. Note how he approaches, presents, and clears without reaching across guests.",
    url: "https://www.youtube.com/watch?v=yCMSn3FftKs",
    embed: "https://www.youtube-nocookie.com/embed/yCMSn3FftKs",
  },
];

/* ---------------- Translator: what the answers mean ---------------- */

export type AnswerGuide = {
  id: string;
  label: string;
  means: string;      // plain-English translation
  spirit: string;     // what to steer toward
  build: string;      // how the drink is built
  tastesLike: string; // familiar reference points
  say: string;        // line to the guest
  avoid: string;
};

export const Q1_GUIDE: AnswerGuide[] = [
  {
    id: "bright", label: "Bright and citrusy",
    means: "They want refreshment first: tart, juicy, mouth-watering — acid doing the work, spirit in the background. Think lemonade energy, grown up. This is the easiest yes in the building.",
    spirit: "Blanco tequila — unaged, so it tastes like the agave plant itself: peppery, citrusy, clean. No oak to weigh it down.",
    build: "Shaken with fresh lime (or grapefruit/pineapple), a little orange liqueur or agave syrup for balance, served over ice, often salt on the rim. High acid = the “pop” they asked for.",
    tastesLike: "A margarita done right, a paloma (grapefruit + soda), a mojito drinker's next favorite.",
    say: "“Bright it is — clean blanco, lots of fresh citrus, super refreshing. Salt rim okay?”",
    avoid: "Añejo or anything stirred/neat — oak and warmth read as “heavy” to this guest. Go easy on smoke unless they asked for it in Q2.",
  },
  {
    id: "rich", label: "Rich and spirit-forward",
    means: "They want to taste the spirit itself, not juice. “Spirit-forward” = agave first, everything else is seasoning. Slower, warmer, sippable — the whiskey drinker's lane.",
    spirit: "Reposado (oak-rested 2–12 months, vanilla/caramel softness) or añejo (aged 1–3 years, rich and oaky like bourbon).",
    build: "Stirred, not shaken — spirit plus a touch of sweetener/bitters, big ice, minimal citrus. Think old fashioned structure, agave soul.",
    tastesLike: "An old fashioned or Manhattan, translated. Also the guest who'd happily sip a good añejo neat.",
    say: "“Then let's go rich — añejo or reposado, stirred and spirit-forward, sips like whiskey. Sound right?”",
    avoid: "Sour-mix margarita energy, soda-lengthened refreshers, anything frozen. Dilution and juice disappoint this guest.",
  },
];

export const Q2_GUIDE: AnswerGuide[] = [
  {
    id: "smoke", label: "Smoke is okay",
    means: "Permission to use mezcal — agave roasted in an earth pit, so the drink carries campfire/char flavor. A little goes a long way; it's a seasoning and a base at the same time.",
    spirit: "Mezcal (mez-KAHL) as the base, or a split base: half blanco, half mezcal for “a whisper of smoke.” Sotol/raicilla if they're adventurous.",
    build: "Works both ways: bright + smoky (mezcal margarita-style) or rich + smoky (stirred, bitter, Negroni-leaning). Ask “a little or a lot?” if unsure.",
    tastesLike: "Scotch drinkers and barbecue lovers usually get it instantly. Earthy, savory, a little wild.",
    say: "“A little smoke or full campfire? I can have them split it so it's there but not shouting.”",
    avoid: "Assuming max smoke. First-timers who said “okay” often mean “a hint.” Start split-base; they can go smokier round two.",
  },
  {
    id: "clean", label: "Keep it clean",
    means: "No smoke, no funk. They want the flavors they recognize: citrus, agave, fruit, herbs. This is not a lesser order — clean is a style, and blanco does it best.",
    spirit: "Blanco for bright, reposado for rich-but-clean. Zero mezcal, even as a rinse or float — they'd taste it.",
    build: "Whatever Q1 said, minus mezcal. Fresh citrus, herbs, cucumber, soda if refreshing; stirred reposado/añejo if rich.",
    tastesLike: "Margarita, paloma, ranch water (blanco + lime + soda) — familiar shapes, done well.",
    say: "“Clean and classic — no smoke anywhere near it. I've got you.”",
    avoid: "“Just a tiny bit of mezcal, you'll love it.” No. Clean means clean; trust is the product.",
  },
];

export const Q3_GUIDE: AnswerGuide[] = [
  {
    id: "spicy", label: "Spicy",
    means: "Chile heat in the drink — jalapeño, serrano, or chiltepin (tiny, fierce). Heat is personal, so the number matters more than the word. Always ask 1–10.",
    spirit: "Blanco is the classic spicy-marg base; mezcal + spice is the smoky-hot combo. The Phoenix (semi-spicy, set ablaze) lives here.",
    build: "Chile muddled or infused into the spirit/syrup, balanced with citrus and a touch of sweet so it's flavor, not just burn. Tajín-style rim possible.",
    tastesLike: "Heat scale: 1–3 gentle tingle · 4–6 proper kick, most people happy · 7+ warn them, it's serious · 9–10 dare territory.",
    say: "“Spicy — heat 1 to 10? Fair warning, 7 and up here is no joke.”",
    avoid: "Guessing the heat, and pairing max-heat drinks with max-heat food — proof + chile amplify each other.",
  },
  {
    id: "sweet", label: "Sweet",
    means: "They want the edges rounded: fruit, syrup, a dessert-leaning balance. Sweet ≠ sugary — a good sweet drink still has acid so it doesn't taste flat.",
    spirit: "Reposado's vanilla/caramel loves sweet builds; blanco works with tropical fruit (pineapple, passionfruit, mango). Los Caídos (piña colada / mai tai hybrid) is this lane.",
    build: "Fruit + agave syrup/honey, citrus kept in for balance. Creamy/tropical builds land here too — flag dairy/nut allergies before promising one.",
    tastesLike: "Piña colada drinkers, mai tai drinkers, “something fruity” — this is their home.",
    say: "“Sweet and fruity — think tropical, still fresh, not a sugar bomb. Any allergies I should flag?”",
    avoid: "Skipping the allergy ask: sweet/tropical builds are where dairy, nuts, and egg white hide.",
  },
  {
    id: "neither", label: "Neither",
    means: "Dry and balanced: not hot, not sweet. The agave and citrus carry it. This guest often says “not too sweet” — believe them the first time.",
    spirit: "Blanco for bright-dry, reposado/añejo for rich-dry. Soda-lengthened blanco (ranch water style) is the driest refresher.",
    build: "Minimal syrup, acid forward, salt to make flavors pop. If they said “dry,” confirm: “Dry as in not sweet?” — guests sometimes mean the opposite.",
    tastesLike: "Ranch water, a lean margarita, a stirred añejo with just bitters. Clean lines, no cushion.",
    say: "“Neither — dry and balanced, agave up front. Perfect.”",
    avoid: "Sneaking in sweetness “for balance” beyond a whisper. They'll taste it and feel unheard.",
  },
];

/* Combined profile builder for the interactive translator. */
export type Profile = { headline: string; spirit: string; build: string; say: string; ticket: string; avoid: string; why: string };

export function buildProfile(q1: string, q2: string, q3: string, heat: number): Profile {
  const bright = q1 === "bright";
  const smoke = q2 === "smoke";
  const base = bright
    ? smoke ? "Split base: blanco + mezcal (half and half)" : "Blanco tequila"
    : smoke ? "Mezcal, or añejo with a mezcal float" : "Reposado or añejo";
  const style = bright
    ? "Shaken, high-acid citrus, over ice" + (smoke ? ", salt rim" : ", salt rim optional")
    : "Stirred, spirit-forward, big ice, minimal citrus";
  const finish =
    q3 === "spicy" ? `Chile heat ${heat}/10${heat >= 7 ? " (warned them — it's serious)" : ""}, balanced with citrus` :
    q3 === "sweet" ? "Fruit-forward, rounded sweetness, acid kept in for balance" :
    "Dry and balanced — minimal syrup, agave up front";
  const headline = `${bright ? "Bright" : "Rich"}, ${smoke ? "a little smoke" : "clean"}, ${q3 === "spicy" ? `spice ${heat}/10` : q3}`;
  return {
    headline,
    spirit: base,
    build: `${style}. ${finish}.`,
    say: `“${headline} — I've got you. Let me have the bartender build exactly that.”`,
    ticket: `Tell the bartender: “${headline.toLowerCase()} — ${base.toLowerCase()}, ${bright ? "shaken citrus build" : "stirred spirit-forward"}${q3 === "spicy" ? `, heat ${heat}` : q3 === "sweet" ? ", sweet/fruity" : ", dry, not sweet"}.” Plus any allergies.`,
    avoid: bright
      ? "Don't let it drift rich or oaky — no añejo, nothing neat. Refreshment is the order."
      : "Don't let it drift juicy or diluted — no soda refreshers, no sour mix. The spirit is the order.",
    why: bright
      ? "Blanco is unaged, so citrus stays vivid instead of fighting oak. Acid is what makes it taste “bright” — that's the whole trick."
      : "Oak-rested agave brings vanilla/caramel warmth; stirring keeps it silky instead of frothy and diluted. That's the whiskey-drinker bridge.",
  };
}

/* ---------------- Food order → drink translator ---------------- */

export type FoodPairing = {
  id: string; dish: string; detail: string;
  direction: string; why: string; say: string; avoid: string;
};

export const FOOD_PAIRINGS: FoodPairing[] = [
  {
    id: "oysters", dish: "Oysters", detail: "Magi Onion, side of Matcha and Seasonal Salsa",
    direction: "Bright blanco, high acid — margarita/paloma lane, or blanco + soda (ranch water style).",
    why: "Oysters taste like the sea: briny and delicate. Acid acts like the lemon squeeze — it brightens without burying. Oak or smoke would steamroll them.",
    say: "“With oysters, something bright and citrusy keeps them tasting like the ocean. Blanco, lots of lime — sound good?”",
    avoid: "Añejo neat, heavy smoke, sweet tropical builds.",
  },
  {
    id: "ceviche", dish: "Ceviche / Aguachili", detail: "Aguachili verde (or rojo), matcha, cucumber, avocado",
    direction: "Bright blanco, high acid. If they like smoke, a split-base blanco/mezcal citrus build works too.",
    why: "Ceviche is already acid + heat + raw fish. A bright drink matches its energy instead of fighting it — same key, same song.",
    say: "“Ceviche loves bright — blanco and citrus keeps the whole thing fresh. Smoke okay, or keep it clean?”",
    avoid: "Rich stirred drinks; they'll taste muddy against the lime.",
  },
  {
    id: "queso", dish: "Queso", detail: "Oaxaca cheese, Aguachili verde, Papas Rayada, Cotija, corn tortilla",
    direction: "Acid + bubbles or a little spice: paloma-style, blanco + soda, or a spicy blanco build (heat 3–5).",
    why: "Melted cheese coats your mouth. Acid and carbonation scrub the palate clean between bites; a little chile heat cuts richness too.",
    say: "“Queso's rich, so something with acid and bubbles to cut through it — grapefruit and blanco, or a little spice?”",
    avoid: "Creamy/sweet drinks — rich on rich gets heavy fast. (Also: dairy — allergy check.)",
  },
  {
    id: "birria-wontons", dish: "Birria Wontons", detail: "Beef consume, wonton salsa (soy, matcha, lime, honey)",
    direction: "Reposado (oak-rested warmth) or mezcal smoke; bright-spicy blanco also cuts the fat.",
    why: "Slow-cooked beef + rich broth is deep and savory. Reposado's vanilla warmth and mezcal's smoke echo the braise; acid/spice is the other road — contrast instead of echo.",
    say: "“Birria's rich and savory — reposado warmth or a little mezcal smoke both love it. Which way do you lean?”",
    avoid: "Very sweet/fruity builds; they clash with the consume.",
  },
  {
    id: "trout-drum", dish: "Trout / Red Drum", detail: "Chili crisp + green sauce · bird sauce, poblanos, lime",
    direction: "Bright blanco citrus build; reposado if they want richer. Keep it clean unless they asked for smoke.",
    why: "Delicate fish with chile and herbs wants acid to lift it, not weight to bury it. Heavy oak or smoke would mask the fish.",
    say: "“For the fish, bright and citrusy — cuts the richness, lets it shine.”",
    avoid: "Max smoke, añejo neat, anything that out-shouts the fish.",
  },
  {
    id: "grilled-meats", dish: "Flat Iron / Korean Ribs / Porterhouse", detail: "Char, fat, salsa, kimchi, rosemary butter",
    direction: "Mezcal smoke or añejo richness — stirred, spirit-forward. Reposado is the middle road.",
    why: "Char and fat on the plate want a drink with backbone. Smoke echoes smoke; añejo's oak richness stands up to beef fat like a good red wine would.",
    say: "“Steak night — mezcal smoke or añejo richness, stirred and spirit-forward. Smoke okay?”",
    avoid: "Light soda refreshers as the main event; they'll vanish next to the meat. (Fine as a palate cleanser between.)",
  },
  {
    id: "spicy-dish", dish: "Something spicy", detail: "Aguachili heat, chili crisp, shishito + habanero marinade",
    direction: "A touch of sweetness: fruity blanco build, sweet-leaning margarita lane, lower proof feel.",
    why: "Sugar calms chile heat; alcohol proof amplifies it. Sweet + citrus is the fire extinguisher — that's why spicy food + a slightly sweet drink feels balanced.",
    say: "“That dish brings heat, so a touch of sweetness in the glass keeps it fun instead of fiery. Fruity and bright?”",
    avoid: "High-proof + high-heat together, and doubling down with a heat-9 drink unless they insist.",
  },
  {
    id: "dessert", dish: "Dessert", detail: "Wave 4, while larges finish",
    direction: "Añejo neat (sips like a digestif) or a coffee/chocolate-leaning build.",
    why: "Aged agave's vanilla/caramel is dessert's natural partner, and neat añejo closes a meal the way cognac does — warm, slow, final.",
    say: "“To finish: añejo neat sips like a digestif, or something coffee-and-chocolate leaning. Which sounds like you?”",
    avoid: "Bright sour builds after dessert — acid after sweet tastes harsh.",
  },
];

/* ---------------- Reference sheets, full text ---------------- */

export type CheatSheet = { id: string; title: string; subtitle: string; sections: { heading: string; lines: string[] }[] };

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: "menu-spec", title: "Fall/Winter 2026 Menu Spec",
    subtitle: "Every dish exactly as the spec sheet lists it — components, allergies, substitutions. Clams were crossed out; they're not on the menu.",
    sections: DISHES.map((d) => ({
      heading: d.name,
      lines: [
        d.components,
        `Allergies: ${d.allergies.join(", ")}`,
        `Substitutions: ${d.subs}`,
        ...(d.note ? [`⚠ ${d.note}`] : []),
      ],
    })),
  },
  {
    id: "agave", title: "Agave Cocktail Cheat Sheet",
    subtitle: "You don't need to know the menu. You need to ask 3 questions and translate.",
    sections: [
      { heading: "The 3 questions (ask every guest)", lines: [
        "1. “Bright and citrusy, or rich and spirit-forward?”",
        "2. “Any smoke okay, or keep it clean?”",
        "3. “Spicy, sweet, or neither?”",
        "Then repeat it back: “Bright, a little smoke, medium spice — I've got you.” Guests feel guided even before the drink lands.",
      ]},
      { heading: "The spirits, plain English", lines: [
        "Blanco tequila — unaged. Bright, peppery, citrusy. The margarita base. “Clean and fresh.”",
        "Reposado — rested in oak 2–12 months. Softer, vanilla/caramel hints. “Smooth, a little warmth.”",
        "Añejo — aged 1–3 years. Rich, oaky, sippable like whiskey. “For old-fashioned drinkers.”",
        "Mezcal — roasted agave = smoke. Earthy, savory. “Smoky — like the campfire version.”",
        "Sotol / raicilla / bacanora — cousins of mezcal. Herbal, wild, funky. “Adventurous — bartender's playground.”",
      ]},
      { heading: "Translate their usual drink", lines: [
        "Margarita lover → bright blanco + citrus build.",
        "Old fashioned / Manhattan → añejo or reposado, stirred, spirit-forward.",
        "Negroni / bitter → mezcal + bitter/amaro build.",
        "Mojito / refreshing → blanco, cucumber/herb, soda-lengthened.",
        "Spicy marg → ask heat 1–10, warn before 7+.",
        "“I don't like tequila” → usually bad college shots; offer reposado, citrus-forward, not sweet — or pivot to a non-agave option, no arguing.",
      ]},
      { heading: "Flavor words you can say with confidence", lines: [
        "Bright = citrus/acid pop. Spirit-forward = you taste the agave first, not juice. Smoke = mezcal.",
        "Saline/savory = salt, olive, tomato, herbs. Funky = wild/fermented edge. Silky = texture from syrups/fat-washing.",
        "Dry = not sweet (guests often mean the opposite — confirm: “dry as in not sweet?”).",
      ]},
      { heading: "Pairing shortcuts", lines: [
        "Raw/ceviche/oysters → bright blanco, high acid.",
        "Rich (queso, birria wontons) → acid + bubbles or spice to cut fat.",
        "Grilled meats (flat iron, Korean ribs) → mezcal smoke or añejo richness.",
        "Spicy food → a touch of sweetness calms heat; avoid high-proof + high-heat together.",
        "Dessert → añejo neat or coffee/chocolate-leaning build.",
      ]},
      { heading: "Cocktails — deliberately secret", lines: [
        "Curated annually, no online “spoilers,” drinks can be strong. Choose-your-own-adventure: guest describes likes, trusts the bartender.",
        "The Phoenix: semi-spicy margarita, set ablaze. Los Caídos: skull vessel, margarita/piña colada/mai tai hybrid. Chee-Chen Eet-Za: Mayan-temple vessel.",
      ]},
      { heading: "Pace in waves, not courses", lines: [
        "0 · Drinks — first 5 min: greet, allergies, water, cocktails fired. They're the main event and take time.",
        "1 · Raw / light — oysters, ceviche, aguachili, shrimp toastada, fish plater, salads. Bright and fast.",
        "2 · Hot smalls — queso, papas tacos, birria wontons. Fire when Wave 1 is ~half gone.",
        "3 · Large shared — flat iron, cut of the day, porterhouse, duck, ribs, red drum, trout, burger, pork belly, mesto pasta. Fire at ½–⅔ of hot smalls; check lead times on big cuts.",
        "4 · Dessert — dessert + another drink while larges are mostly finished, not after checkout.",
        "Check back two bites or two minutes after every drop. Pre-bus + mark share plates between waves — table never floods.",
        "Offer the second cocktail just before larges land.",
        "To guests: “I'll course everything in waves so you can enjoy it and the table doesn't get crowded — sound good?”",
      ]},
      { heading: "When you don't know (never bluff)", lines: [
        "“Great question — let me check with the bartender so I get it exactly right.” Then actually go.",
        "For allergies: stop, confirm with kitchen/bar, never guess — agave drinks hide nuts, dairy (clarified milk punch), egg white, sesame, gluten (beer/soy).",
        "Pronounce: mezcal = mez-KAHL, reposado = reh-poh-SAH-doh, añejo = ah-NYEH-hoh, sotol = soh-TOHL, aguachili = ah-gwah-CHEE-lee.",
      ]},
      { heading: "Closing the loop", lines: [
        "Two sips in: “How's that landing — bright enough?” Fix early, not at the end.",
        "Too strong/smoky/spicy → “Let me have them soften it” beats defending the drink.",
        "Your job isn't knowing every bottle; it's matching a person to a flavor and checking it worked.",
      ]},
    ],
  },
];
/* ---------------- FOH Test prep ----------------
   Exact questions from the FOH Test (15 food + 11 bar).
   `answer` = derived from the fall/winter 2026 spec sheet.
   `askTrainer` = house-specific, not on the spec sheet — fill in
   from your trainer; the page never invents these. */

export type ExamQuestion = {
  id: string;
  part: "Food" | "Bar";
  n: number;
  q: string;
  answer?: string;
  askTrainer?: string;
  flag?: string;
};

export const FOH_EXAM: ExamQuestion[] = [
  { id: "food-1", part: "Food", n: 1, q: "Please list 3 of our new food menu items:", answer: "Any three from the fall/winter 2026 spec sheet — e.g. Queso, Birria Wontons, Mesto Pasta. (Full list of 20 on the Menu tab.)" },
  { id: "food-2", part: "Food", n: 2, q: "What food item(s) cannot be taken to go?", askTrainer: "Not on the spec sheet. Ask your trainer which items can't go to-go, then write them here." },
  { id: "food-3", part: "Food", n: 3, q: "A customer comes in and lets you know they have celiac and asks which items they should stay away from. What food items can they not have even with modifications?", answer: "Gluten with no gluten-free sub listed: Birria Wontons, Mesto Pasta, Sticky Pork Belly, and Korean Ribs (flour tortillas; only sub is Different Salsa). Confirm Korean Ribs and Sticky Pork Belly with the kitchen — and remember celiac means cross-contact matters, so flag it on the ticket." },
  { id: "food-4", part: "Food", n: 4, q: "What food items with gluten can be subbed to make GF? Please list 2 off food menu and 2 off raw bar menu:", answer: "Food menu (pick 2): Burger (Gluten Free, no Bun), Flat Iron (Gluten Free), Cut of the Day (Gluten Free), Grilled Duck (No Farro), Caesar Salad (no Croutons), Butternut Squash Salad (No Bread). Raw bar (both): Shrimp Toastada (Gluten Free, no Magi Onion) and Oysters (Gluten Free, no magi onion)." },
  { id: "food-5", part: "Food", n: 5, q: "A customer comes in and tells you they have a nut allergy, what dish(es) come with nuts that would need to be modified?", answer: "Grilled Duck — hazelnuts in the Green Romesco (Jalapenos, Anaheims, Hazelnuts, White Vin, Cilantro, Olive Oil). Sub: No Nuts (Romesco). It's the only dish on the spec sheet that lists Nut as an allergy. Cocktails are a separate check — nuts hide there too." },
  { id: "food-6", part: "Food", n: 6, q: "What food item(s) cannot be made dairy free?", answer: "No dairy-free sub listed: Queso (Oaxaca + Cotija are the dish), Mesto Pasta (subs: None), Fish Plater (sour cream in the Smoked Salmon Dip; subs: None), and Caesar Salad (parm in the dressing — confirm with the kitchen). Everything else with dairy has a listed way out." },
  { id: "food-7", part: "Food", n: 7, q: "Are the Sonoran beans vegan? Why or why not?", askTrainer: "The spec sheet only lists “Sonoran Style Beans” on the Flat Iron — no ingredients. Ask your trainer what's in them (stock? fat?) and why, then write it here. Don't guess: beans are exactly where animal products hide." },
  { id: "food-8", part: "Food", n: 8, q: "Where does our meat come from? What makes it special?", askTrainer: "House sourcing story — not on the spec sheet. Ask your trainer for the source and the one-line story you'd tell a guest." },
  { id: "food-9", part: "Food", n: 9, q: "Where do we get most of our seafood from?", askTrainer: "House sourcing — not on the spec sheet. Ask your trainer and write the answer here." },
  { id: "food-10", part: "Food", n: 10, q: "What items get tostadas? Are our tostadas Gluten free?", answer: "From the spec sheet: the Fish Plater comes with Tostadas, and the Shrimp Toastada is built on one. Note the gluten on the Shrimp Toastada and Oysters is the Magi Onion (both go gluten free without it).", askTrainer: "Whether the tostadas themselves are gluten free isn't stated on the spec sheet — ask your trainer and write it here before you promise a celiac guest anything." },
  { id: "food-11", part: "Food", n: 11, q: "Please list one vegetarian option and one vegan option for a customer.", answer: "Vegetarian: Butternut Squash Salad, Mesto Pasta, or Queso. Vegan: Ceviche with the listed sub — No fish (vegan). Careful: Papas Tacos look vegetarian but aren't (chicken stock + queso fresco)." },
  { id: "food-12", part: "Food", n: 12, q: "Are the papas tacos vegan? Why or why not?", answer: "No. The Chilliquiles Rojo is made with Chicken Stock, and the tacos come with Queso Fresco. Not vegan — and not vegetarian either, because of the chicken stock. (No Cheese is a listed sub, but the stock stays.)" },
  { id: "food-13", part: "Food", n: 13, q: "Sell the squash salad as if we were a customer. What are the allergies? What are the substitutions?", answer: "Sell: “The butternut squash salad is our fall plate — roasted squash with a maple-and-sherry vinaigrette, a chipotle ricotta whip for a little heat and creaminess, and Proof sourdough to swipe through it.” Allergies: Honey, Gluten, Dairy. Substitutions: No Ricotta, No Bread. Note: honey is in both the vinaigrette and the whip, so it isn't vegan even without the ricotta." },
  { id: "food-14", part: "Food", n: 14, q: "Sell the clams as if we were a customer. What are the allergies? What are the substitutions?", flag: "⚠ Contradiction: the clams are crossed out on the fall/winter 2026 spec sheet, but this test still asks you to sell them. Ask your trainer whether they're on the menu before the real test.", answer: "From the crossed-out spec: 10 cockles, Green paste, Sourdough Proof Croutons, Porkbelly, Chives, White Wine Reduction. Allergies: Shellfish, Onion, Garlic, Gluten, Pork. Substitutions: Gluten Free, Pork Free. Sell line if they are on: “Ten cockles in a green paste with porkbelly and sourdough croutons, finished with a white wine reduction — briny, rich, made for the bread.”" },
  { id: "food-15", part: "Food", n: 15, q: "What are the ingredients in the mesto pasta? How can you upsell this dish?", answer: "Mesto (Tomato, Tomatillos, Anaheim, Jalapenos, Garlic, Pepper, Salt, Parm, and Olive Oil), Mafaldine Pasta, Manchego Cheese, Egg Yolk, Chives — with the option of Beef Cheek. Allergies: Dairy, Gluten, Tomatoes, Garlic; substitutions: None. Upsell: add the beef cheek — “Want to make it a meal? The beef cheek on top turns it rich and hearty.”" },
  { id: "bar-1", part: "Bar", n: 1, q: "What are the follow up questions for a martini order?", answer: "Spirit — gin or vodka, and which brand? Up or on the rocks? How dry/wet, and dirty or not (how much olive brine)? Garnish — olives or a twist? Shaken or stirred?" },
  { id: "bar-2", part: "Bar", n: 2, q: "What drinks should someone with a gluten allergy avoid?", answer: "General rule: beer and any build with beer or soy sauce in it — gluten hides in both. Steer to agave-spirit builds and confirm with the bartender.", askTrainer: "Which specific menu cocktails contain gluten is house knowledge — ask your trainer/bartender and list them here." },
  { id: "bar-3", part: "Bar", n: 3, q: "What drinks should someone with a nut allergy avoid?", answer: "General rule: anything with orgeat (almond) or nut liqueurs — sweet/tropical builds are where nuts hide. Flag the allergy before the bartender builds anything.", askTrainer: "Which specific menu cocktails contain nuts is house knowledge — ask your trainer/bartender and list them here." },
  { id: "bar-4", part: "Bar", n: 4, q: "What drinks should someone who is lactose intolerant avoid?", answer: "General rule: clarified milk punch and creamy/dairy builds — dairy hides in cocktails that look clear. Confirm with the bartender.", askTrainer: "Which specific menu cocktails contain dairy is house knowledge — ask your trainer/bartender and list them here." },
  { id: "bar-5", part: "Bar", n: 5, q: "Name 5 different agave or sotol spirits and one fact or reason for their designation.", answer: "Blanco tequila — unaged, bright and peppery, the margarita base. Reposado — rested in oak 2–12 months, softer with vanilla/caramel. Añejo — aged 1–3 years, rich and oaky, sips like whiskey. Mezcal — agave roasted in an earth pit, so it's smoky and earthy. Sotol — mezcal's cousin (not agave — desert spoon plant), herbal and wild. Bonus: raicilla and bacanora, other regional agave spirits." },
  { id: "bar-6", part: "Bar", n: 6, q: "What are our well spirits?", askTrainer: "House-specific — ask your trainer for the well lineup and write it here." },
  { id: "bar-7", part: "Bar", n: 7, q: "If I ask you for a spirit pour what follow up questions do you have?", answer: "Which spirit, and which brand? Neat or on the rocks? Single or double? Any garnish? A back/chaser with it?" },
  { id: "bar-8", part: "Bar", n: 8, q: "Name 3 of each of the following: Vodka / Whiskey / Tequila / Rum / Agave / Mezcal / Gin / Sotol / Brandy / Wine / Beer / Menu Cocktails (spirit included)", askTrainer: "The actual bottles, wines, beers, and menu cocktails are house knowledge. Walk the bar with your trainer and fill in 3 of each here — Vodka, Whiskey, Tequila, Rum, Agave, Mezcal, Gin, Sotol, Brandy, Wine, Beer, Menu Cocktails (with the spirit in each)." },
  { id: "bar-9", part: "Bar", n: 9, q: "What is special about our draft lines?", askTrainer: "House-specific — ask your trainer what's special about the draft lines and write it here." },
  { id: "bar-10", part: "Bar", n: 10, q: "What are the beer options for Cubana and Michelada?", askTrainer: "House-specific — ask your trainer which beers can go in the Cubana and the Michelada." },
  { id: "bar-11", part: "Bar", n: 11, q: "Fill out the following seating chart including seat numbers (below). Do we count ghost seats? What if a chair is missing from the table?", askTrainer: "The chart itself and the ghost-seat rule are house-specific. Practice the numbering with your trainer, then write the rules here: how seats are numbered, whether ghost seats count, and what happens when a chair is missing." },
];

/* Sell-the-dish drills: say it out loud or type it, then check the model. */
export type SellDrill = {
  id: string;
  title: string;
  prompt: string;
  model: string;
  mustMention: string[];
  flag?: string;
};

export const SELL_DRILLS: SellDrill[] = [
  {
    id: "sell-squash",
    title: "Sell the squash salad (Food Q13)",
    prompt: "I'm your customer. Sell me the butternut squash salad — then tell me its allergies and substitutions.",
    model: "“The butternut squash salad is our fall plate — roasted squash with a maple-and-sherry vinaigrette, a chipotle ricotta whip for a little heat and creaminess, and Proof sourdough to swipe through it.” Allergies: Honey, Gluten, Dairy. Substitutions: No Ricotta, No Bread. (Honey is in the vinaigrette and the whip — not vegan even without ricotta.)",
    mustMention: ["Butternut squash", "Vinaigrette (maple/sherry)", "Chipotle ricotta whip", "Proof sourdough", "Allergies: Honey, Gluten, Dairy", "Subs: No Ricotta, No Bread"],
  },
  {
    id: "sell-clams",
    title: "Sell the clams (Food Q14)",
    prompt: "I'm your customer. Sell me the clams — then tell me the allergies and substitutions.",
    flag: "⚠ The clams are crossed out on the fall/winter 2026 spec sheet but the test still asks for them. Confirm with your trainer whether they're actually on the menu.",
    model: "“Ten cockles in a green paste with porkbelly and sourdough croutons, finished with a white wine reduction — briny, rich, made for the bread.” Allergies: Shellfish, Onion, Garlic, Gluten, Pork. Substitutions: Gluten Free, Pork Free.",
    mustMention: ["10 cockles", "Green paste", "Porkbelly", "Sourdough Proof Croutons", "White Wine Reduction", "Allergies: Shellfish, Onion, Garlic, Gluten, Pork", "Subs: Gluten Free, Pork Free"],
  },
  {
    id: "sell-mesto",
    title: "Mesto pasta + upsell (Food Q15)",
    prompt: "I'm your customer. What are the ingredients in the mesto pasta — and upsell me.",
    model: "“Mafaldine pasta tossed in our mesto — tomato, tomatillo, Anaheim and jalapeño with garlic and Parm — finished with Manchego, an egg yolk, and chives. Want to make it a meal? Add the beef cheek on top; it turns it rich and hearty.” Allergies: Dairy, Gluten, Tomatoes, Garlic. Substitutions: None.",
    mustMention: ["Mesto: tomato, tomatillos, Anaheim, jalapeños, garlic, Parm", "Mafaldine pasta", "Manchego + egg yolk + chives", "Upsell: add beef cheek", "Allergies: Dairy, Gluten, Tomatoes, Garlic", "Subs: None"],
  },
];

/* True service-test simulation: timed guest scenarios, graded. */
export type ServiceScenario = {
  id: string;
  guest: string;
  line: string;
  options: string[];
  answer: number;
  why: string;
};

export const SERVICE_SIM: ServiceScenario[] = [
  { id: "sim-celiac", guest: "Celiac guest, first visit", line: "“I have celiac — what should I stay away from entirely?”", options: ["“Everything can be modified, don't worry.”", "“Birria wontons, mesto pasta, sticky pork belly, and Korean ribs can't be made gluten free. Plenty else can — the burger with no bun, flat iron, cut of the day, duck with no farro, Caesar with no croutons, and both raw-bar items without the Magi onion. I'll flag celiac on the ticket so the kitchen takes cross-contact seriously.”", "“Just avoid the bread dishes.”", "“The salads are your only option.”"], answer: 1, why: "Food Q3 + Q4 in live form: name the no-go list, name the GF-subbable list, flag cross-contact." },
  { id: "sim-nut", guest: "Nut allergy, duck curious", line: "“The grilled duck sounds great. Any nuts?”", options: ["“No nuts in duck.”", "“Good catch — the green romesco on it has hazelnuts, but ‘no nuts’ is a listed sub, so they can leave the romesco off. I'll flag the allergy on the ticket. And for drinks, I'll check with the bartender before anything sweet or tropical.”", "“Just a few hazelnuts, barely counts.”", "“Order it and eat around the sauce.”"], answer: 1, why: "Food Q5 + Bar Q3: duck/romesco/hazelnut, No Nuts sub, and nuts hide in cocktails too." },
  { id: "sim-dairy", guest: "Dairy-free guest", line: "“I'm dairy free. What can I have?”", options: ["“The queso without cheese.”", "“Queso, mesto pasta, fish plater, and the Caesar can't go dairy free. But the burger can (no onion, no cheese), porterhouse, flat iron, cut of the day, duck, red drum with no rice, papas tacos with no cheese, squash salad with no ricotta — lots of options. I'll flag it either way.”", "“Only salads, sorry.”", "“Dairy cooks out of most things.”"], answer: 1, why: "Food Q6: know the can't list cold, then sell from the can list with the exact subs." },
  { id: "sim-vegan", guest: "Vegan guest", line: "“What's vegan here? The papas tacos look good.”", options: ["“Papas tacos, no cheese — vegan.”", "“The papas tacos actually aren't — chicken stock in the sauce and queso fresco on top. What I can do vegan is the ceviche with no fish, that's a listed sub. Let me confirm anything else with the kitchen rather than guess.”", "“Everything's basically vegan.”", "“The Caesar, dressing on the side.”"], answer: 1, why: "Food Q11 + Q12: papas tacos fail on chicken stock; ceviche no-fish is the explicit vegan sub." },
  { id: "sim-martini", guest: "Martini order, no details", line: "“I'll have a martini.”", options: ["Fire a gin martini, up, olive.", "“Gin or vodka — and a brand you like? Up or on the rocks? How dry, and dirty or clean? Olives or a twist? Shaken or stirred?”", "“We don't do martinis, we're agave.”", "Ask only “gin or vodka?” and fire it."], answer: 1, why: "Bar Q1: spirit/brand, up/rocks, dry/wet/dirty, garnish, shaken/stirred. All five, every time." },
  { id: "sim-pour", guest: "Spirit pour, vague", line: "“Just a pour of mezcal, please.”", options: ["Pour the well, neat.", "“Which mezcal — want to see what we have? Neat or on the rocks? Single or double? Anything on the side — a back?”", "“Mezcal only comes in cocktails.”", "Bring a double on ice, it's the house way."], answer: 1, why: "Bar Q7: which spirit/brand, neat/rocks, single/double, garnish, back/chaser." },
  { id: "sim-shellfish", guest: "Shellfish allergy, ceviche", line: "“Ceviche's just fish, right? Shellfish allergy here.”", options: ["“Right, totally safe.”", "“Let me confirm with the kitchen first — our spec sheet flags the red aguachili as shellfish, so I want to check which one's on it tonight before I promise anything.”", "“Get the aguachili instead.”", "“Hold the avocado and you're fine.”"], answer: 1, why: "The handwritten note: aguachili rojo → shellfish. Confirm, never reassure off the printed line." },
  { id: "sim-sell-squash", guest: "Undecided, salad-curious", line: "“Sell me on the squash salad.”", options: ["“It's a salad with squash.”", "“It's our fall plate — roasted butternut squash, maple-and-sherry vinaigrette, a chipotle ricotta whip for heat and creaminess, Proof sourdough to swipe through it. Allergies are honey, gluten, and dairy; we can do no ricotta or no bread.”", "“It's vegan and gluten free.”", "“Chef's secret recipe, can't say.”"], answer: 1, why: "Food Q13 live: sell with components, then allergies (Honey, Gluten, Dairy) and subs (No Ricotta, No Bread) without being asked twice." },
];
