// Menu audiobook chapters, aligned from word-level timestamps of the
// cleaned 12:02 recording (dead air tightened; intro trimmed so the
// narration never names the restaurant). Each start lands right on the
// dish name — no "Dish N" lead-in — and each end stops just before the
// next lead-in, so loop-one-dish repeats only that dish. "Names only"
// starts right at "Queso".
export type Chapter = { label: string; at: number; end: number; text: string };

export const AUDIOBOOK_CHAPTERS: Chapter[] = [
  {
    "label": "Intro",
    "at": 0,
    "end": 14.3,
    "text": "Menu audiobook. Fall and winter twenty twenty-six. Twenty dishes. For each dish: the name, what is in it, the allergies, the substitutions, and one line to remember it by. Listen on repeat. Dish one."
  },
  {
    "label": "1 · Queso",
    "at": 14.3,
    "end": 40.75,
    "text": "Queso. KEH-soh. Oaxaca cheese, wah-HAH-kah, green ah-gwah-HEE-leh, papas rayada, koh-TEE-hah cheese, cilantro, confit, and corn tortilla. Allergies: dairy, avocado, garlic, and onion. Substitutions: flour tortillas, or no papas rayada. Remember: melted Oaxaca, green heat, crispy potato. That was Queso."
  },
  {
    "label": "2 · Birria Wontons",
    "at": 41.78,
    "end": 74.41,
    "text": "Dish two. Birria Wontons. BEE-ree-ah wontons. Birria beef, wonton wrapper, beef consommé, and wonton salsa made with soy sauce, matcha, lime, honey, black vinegar, and Maggi. Plus cabbage, red onion, and cilantro. Allergies: gluten, onion, beef, honey, and garlic. Substitutions: no red onion, no cabbage, no cilantro. No gluten-free version. Remember: birria in a wonton, dipped in consommé. That was Birria Wontons."
  },
  {
    "label": "3 · Butternut Squash Salad",
    "at": 75.66,
    "end": 114.13,
    "text": "Dish three. Butternut Squash Salad. Butternut squash, salad vinaigrette with harvest vinegar, maple vinegar, sherry vinegar, lemon, cinnamon, pee-lon-SEE-yoh, and honey. Chipotle ricotta whip: ricotta, chipotle, pee-lon-SEE-yoh, honey, lemon, nutmeg, and salt. Served with Proof sourdough. Allergies: honey, gluten, and dairy. Substitutions: no ricotta, no bread. Remember: honey means it is not vegan, even without the ricotta. Sweet squash, warm spice, whipped ricotta. That was Butternut Squash Salad."
  },
  {
    "label": "4 · Mesto Pasta",
    "at": 115.26,
    "end": 151.1,
    "text": "Dish four. Mesto Pasta. MEH-stoh pasta. Mesto sauce: tomato, tomatillos, Anaheim pepper, jalapeños, garlic, pepper, salt, Parmesan, and olive oil. Mah-fahl-DEE-neh pasta, mahn-CHEH-goh cheese, egg yolk, and chives. Optional beef cheek, and that is your upsell: always offer the beef cheek. Allergies: dairy, gluten, tomatoes, and garlic. Substitutions: none. Remember: green-red mesto, ribbon pasta, add beef cheek. That was Mesto Pasta."
  },
  {
    "label": "5 · Ceviche",
    "at": 152.18,
    "end": 184.52,
    "text": "Dish five. Ceviche. seh-VEE-cheh. Fish, green ah-gwah-HEE-leh, matcha, cucumber, cilantro, red onion, and avocado. Allergies: onion, garlic, and avocado. A handwritten note says the red ah-gwah-HEE-leh version involves shellfish. Confirm that with the kitchen. Substitutions: no fish, which makes it vegan, no red onion, no cucumber. Remember: ceviche, no fish, is your vegan option. That was Ceviche."
  },
  {
    "label": "6 · Aguachile",
    "at": 185.72,
    "end": 211.16,
    "text": "Dish six. Aguachile. ah-gwah-HEE-leh. Shrimp, green or red ah-gwah-HEE-leh, avocado, cilantro, red onion, cucumber, and lime. Allergies: onion, garlic, shellfish, and avocado. Substitutions: no avocado, no red onion. Remember: shrimp, chile-lime broth, cool cucumber. That was Aguachile."
  },
  {
    "label": "7 · Shrimp Tostada",
    "at": 212.21,
    "end": 245.69,
    "text": "Dish seven. Shrimp Tostada. toh-STAH-dah. Shrimp, chile aioli with morita, árbol, gwah-HEE-yoh, and California chiles, plus lemon and salt. Cucumber, red onion, avocado with lime and salt, radish, and Maggi onion. Allergies: shellfish, onion, garlic, and avocado. Substitutions: no avocado, no shrimp, and gluten free with no Maggi onion. Remember: the Maggi onion carries the gluten. That was Shrimp Tostada."
  },
  {
    "label": "8 · Fish Platter",
    "at": 246.73,
    "end": 268.64,
    "text": "Dish eight. Fish Platter. Oyster, ceviche, smoked salmon dip made with salmon, sour cream, lemon, and salt, plus tostadas. Allergies: shellfish, avocado, garlic, and onion. Substitutions: none. Remember: the whole raw bar on one platter, and nothing can be changed. That was the Fish Platter."
  },
  {
    "label": "9 · Papas Tacos",
    "at": 269.6,
    "end": 309.13,
    "text": "Dish nine. Papas Tacos. PAH-pahs tacos. Chilaquiles rojo sauce: morita, gwah-HEE-yoh, and California chiles, garlic, onion, cumin, chicken stock, salt, and oregano. Potatoes, queso fresco, lettuce, red onion, cilantro, lime juice, and confit. Allergies: onion, garlic, and dairy. Substitutions: no lettuce, no cheese, no red onion, but it is still not onion free. Remember: papas tacos are not vegan and not vegetarian, because of the chicken stock and the queso fresco. That was Papas Tacos."
  },
  {
    "label": "10 · Trout",
    "at": 310.13,
    "end": 341.28,
    "text": "Dish ten. Trout. Trout, Mexican chile crisp with onion, gwah-HEE-yoh, árbol, cascabel, clove, star anise, corn tortilla, and garlic. Green sauce: cilantro, serrano, green onion, garlic, poblanos, and chive. Plus watercress, cilantro, white onion, and lime juice. Allergies: onion and garlic. Substitutions: no raw white onion, no watercress. Remember: crisp chile heat over green sauce. That was Trout."
  },
  {
    "label": "11 · Burger",
    "at": 342.46,
    "end": 370.85,
    "text": "Dish eleven. Burger. Beef, bacon, caramelized onion in butter, cheddar cheese, brioche bun, chipotle aioli, and lettuce. Allergies: sesame seed, dairy, garlic, onion, and gluten. Substitutions: gluten free with no bun, no onion, dairy free with no onion and no cheese, no aioli, no bacon, no lettuce. Remember: dairy free means no cheese and no caramelized onion. That was the Burger."
  },
  {
    "label": "12 · Sticky Pork Belly",
    "at": 372.09,
    "end": 408.57,
    "text": "Dish twelve. Sticky Pork Belly. Pork belly, pork glaze with rice vinegar, ponzu, garlic, ginger, ketchup, honey, lime, star anise, brown sugar, lemongrass, and pee-lon-SEE-yoh. Pork aioli with chile aioli and red ah-gwah-HEE-leh. Watercress, orange, fennel, mint, cilantro, and egg. Allergies: garlic and gluten. Substitutions: no egg, no fennel, no cilantro, no mint, no watercress. Remember: sticky, sweet, citrus, herbs. That was Sticky Pork Belly."
  },
  {
    "label": "13 · Pork Porterhouse",
    "at": 409.83,
    "end": 433.24,
    "text": "Dish thirteen. Pork Porterhouse. Pork porterhouse, garlic and onion marinade with habanero and lemon, shishito peppers, Parmesan, grapes, red onion, and rosemary butter. Allergies: dairy, garlic, and onion. Substitutions: no dairy, no peppers, no red onion. Remember: rosemary butter and grapes. That was Pork Porterhouse."
  },
  {
    "label": "14 · Flat Iron",
    "at": 434.32,
    "end": 457.24,
    "text": "Dish fourteen. Flat Iron. Flat iron steak, papas, koh-TEE-hah, Maggi onion, cilantro, flour tortilla, Sonoran style beans, and chile salsa. Allergies: garlic, onion, dairy, and gluten. Substitutions: gluten free, dairy free, or substitute the beans. Remember: steak, potatoes, beans, tortilla. That was Flat Iron."
  },
  {
    "label": "15 · Cut of the Day",
    "at": 458.4,
    "end": 482.13,
    "text": "Dish fifteen. Cut of the Day. The day's meat, papas, beans, salsa trio, flour tortillas, confit, koh-TEE-hah, cilantro, and queso fresco. Allergies: dairy, gluten, onion, and garlic. Substitutions: dairy free, gluten free. Remember: ask what the cut is today, every shift. That was Cut of the Day."
  },
  {
    "label": "16 · Grilled Duck",
    "at": 483.31,
    "end": 518.95,
    "text": "Dish sixteen. Grilled Duck. Duck, farro, beef demi with butter, beef jus, and roasted green chile. Green romesco: jalapeños, Anaheims, hazelnuts, white vinegar, cilantro, and olive oil. Mahn-CHEH-goh cheese, zucchini, and yellow squash. Allergies: gluten, dairy, nut, and squash. Substitutions: no squash, no farro for gluten and dairy, no dairy, no nuts means no romesco. Remember: duck is the nut dish. Hazelnut romesco. That was Grilled Duck."
  },
  {
    "label": "17 · Korean Ribs",
    "at": 520.23,
    "end": 550.76,
    "text": "Dish seventeen. Korean Ribs. Korean style ribs, marinade with apples, garlic, onion, soy sauce, brown sugar, rice vinegar, and white sugar. Kimchi with cabbage, chile paste, garlic, and cilantro. Flour tortillas and green ah-gwah-HEE-leh. Allergies: gluten, avocado, onion, and garlic. Substitution: a different salsa. Remember: sweet soy ribs, kimchi bite. That was Korean Ribs."
  },
  {
    "label": "18 · Red Drum",
    "at": 551.86,
    "end": 580.93,
    "text": "Dish eighteen. Red Drum. Red drum fish, bird sauce with tamari, miso, mirin, jalapeños, garlic, shallot, brown sugar, and chicken stock. Rice butter, poblanos, chicken stock, cilantro, white onion, and lime. Allergies: dairy, onion, and garlic. Substitutions: no rice makes it dairy free, no white onion, no cilantro. Remember: miso bird sauce, poblanos, lime. That was Red Drum."
  },
  {
    "label": "19 · Oysters",
    "at": 582.24,
    "end": 599.02,
    "text": "Dish nineteen. Oysters. Oysters, Maggi onion, with a side of matcha and seasonal salsa. Allergies: shellfish and gluten. Substitution: gluten free with no Maggi onion. Remember: again, Maggi onion is the gluten. That was Oysters."
  },
  {
    "label": "20 · Caesar Salad",
    "at": 600.06,
    "end": 628.88,
    "text": "Dish twenty. Caesar Salad. Radicchio, butter lettuce, croutons, dressing with egg yolk, Parmesan, pepper, garlic, Worcestershire, lemon, Dijon, anchovy paste, and salt. Radish, Parmesan, chile, and lemon zest. Allergies: dairy, fish, and garlic. Substitutions: gluten free with no croutons, dressing on the side. Remember: anchovy in the dressing means fish allergy matters here. That was Caesar Salad."
  },
  {
    "label": "Allergy rapid-fire",
    "at": 628.78,
    "end": 693.59,
    "text": "Allergy rapid-fire. Celiac, cannot have even with modifications: Birria Wontons, Mesto Pasta, Sticky Pork Belly, and Korean Ribs. Confirm sticky pork and Korean ribs with the kitchen. Gluten free with a substitution: Burger with no bun, Flat Iron, Cut of the Day, Grilled Duck with no farro, Caesar with no croutons, Butternut Squash Salad with no bread. Raw bar gluten free: Shrimp Tostada and Oysters, both with no Maggi onion. Nut allergy: Grilled Duck, hazelnuts in the green romesco. No nuts means no romesco. Cannot be made dairy free: Queso, Mesto Pasta, Fish Platter, and Caesar Salad. Confirm the Caesar. Vegetarian: Butternut Squash Salad, Mesto Pasta, Queso. Vegan: Ceviche with no fish. Papas tacos are neither, chicken stock and queso fresco. Shellfish: Aguachile, Shrimp Tostada, Fish Platter, Oysters, and possibly the red ceviche. Confirm that one."
  },
  {
    "label": "Names only — final pass",
    "at": 695.25,
    "end": 721.51,
    "text": "One more pass, names only. Queso. Birria Wontons. Butternut Squash Salad. Mesto Pasta. Ceviche. Aguachile. Shrimp Tostada. Fish Platter. Papas Tacos. Trout. Burger. Sticky Pork Belly. Pork Porterhouse. Flat Iron. Cut of the Day. Grilled Duck. Korean Ribs. Red Drum. Oysters. Caesar Salad. End of the loop. Start again from Queso."
  }
];
