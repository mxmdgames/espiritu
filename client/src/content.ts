// All training content is drawn from Kim's two cheat sheets:
// the Espíritu stage sheet and the agave cocktail sheet.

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
  // Flavor words
  { id: "bright", deck: "Flavor words", front: "Bright", back: "Citrus / acid pop." },
  { id: "spiritforward", deck: "Flavor words", front: "Spirit-forward", back: "You taste the agave first, not juice." },
  { id: "smoke", deck: "Flavor words", front: "Smoke", back: "Mezcal. Roasted agave." },
  { id: "saline", deck: "Flavor words", front: "Saline / savory", back: "Salt, olive, tomato, herbs." },
  { id: "funky", deck: "Flavor words", front: "Funky", back: "Wild / fermented edge." },
  { id: "silky", deck: "Flavor words", front: "Silky", back: "Texture from syrups / fat-washing." },
  // Pairings
  { id: "pair-raw", deck: "Pairings", front: "Oysters · ceviche · raw", back: "Bright blanco, high acid." },
  { id: "pair-fried", deck: "Pairings", front: "Fried / rich — queso, birria", back: "Acid + bubbles or spice to cut the fat." },
  { id: "pair-grill", deck: "Pairings", front: "Grilled meats — steak, costilla", back: "Mezcal smoke or añejo richness." },
  { id: "pair-spicy", deck: "Pairings", front: "Spicy food", back: "A touch of sweetness calms heat. Avoid high-proof + high-heat together." },
  { id: "pair-dessert", deck: "Pairings", front: "Dessert", back: "Añejo neat, or a coffee/chocolate-leaning build." },
  // Espíritu stage
  { id: "wave0", deck: "Espíritu stage", front: "Wave 0 — first 5 minutes", back: "Greet, ask allergies, water down, cocktails fired. Drinks are the main event and take time — everything else paces off them." },
  { id: "arrival", deck: "Espíritu stage", front: "Say on arrival (5:10–5:15, all black)", back: "“Hi, I'm here for my 5:30 stage. Who would you like me to shadow, and where should I stand so I'm helpful but not in the way?”" },
  { id: "askfirst", deck: "Espíritu stage", front: "Ask first thing", back: "“Tonight's market prices, seasonal ceviche/tostada/cut — and how do you want allergies communicated?”" },
  { id: "secret", deck: "Espíritu stage", front: "The cocktail menu is…", back: "Deliberately secret — curated annually, no online “spoilers,” drinks can be strong. Choose-your-own-adventure: guest describes likes, trusts the bartender." },
  { id: "phoenix", deck: "Espíritu stage", front: "The Phoenix", back: "Semi-spicy margarita, set ablaze." },
  { id: "caidos", deck: "Espíritu stage", front: "Los Caídos", back: "Skull vessel. Margarita / piña colada / mai tai hybrid." },
  { id: "cheechen", deck: "Espíritu stage", front: "Chee-Chen Eet-Za", back: "Mayan-temple vessel." },
  { id: "allergy", deck: "Espíritu stage", front: "Allergy central", back: "Nuts, dairy, egg whites, shellfish — across food AND cocktails. Agave drinks also hide sesame and gluten (beer/soy). Ask how allergies are flagged. Never guess an ingredient." },
  { id: "neverfire", deck: "Espíritu stage", front: "On stage, you never…", back: "Fire anything, take orders, run POS/food, or take solo tables unless told. Call the read instead: “Table 12's smalls are two-thirds done and drinks are low — ready for me to ask about firing the larges?”" },
  { id: "fullhands", deck: "Espíritu stage", front: "Full hands in / out", back: "Water, pre-bus, clear, reset, wipe. Call “behind / corner / hot.” Never stand idle — “What can I reset?” Phone away; questions saved for a lull." },
  { id: "hidden-allergens", deck: "Espíritu stage", front: "Hidden allergens in cocktails", back: "Nuts, dairy (clarified milk punch), egg white, sesame, and gluten (beer/soy) all hide in agave drinks. Stop, confirm with the bartender, never guess." },
  { id: "before-leave", deck: "Espíritu stage", front: "Before you leave, write down…", back: "Tonight's MP prices + seasonal items, how allergies get flagged, who runs cocktails, seat numbering, and every name you learned. Notes beat memory by morning." },
  { id: "bring", deck: "Espíritu stage", front: "Bring Friday", back: "Pen + notebook · Title 4 + food handler (photo/copy) · all black, nice, comfortable closed-toe shoes." },
  { id: "splitbase", deck: "Guide the guest", front: "“A little smoke, not full campfire”", back: "Split base: half blanco, half mezcal. Smoke as seasoning, not the whole drink — they can go smokier round two." },
  { id: "mpitems", deck: "Espíritu stage", front: "“MP” on the menu means…", back: "Market price — it moves. Confirm tonight's price for ceviche, tostada, oysters, pescado, and cut of the day before you quote anything." },
  { id: "secondcocktail", deck: "Espíritu stage", front: "Offer the second cocktail…", back: "Just before the larges land, while drinks are low — not after the food is already in front of them." },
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
  { id: "q-pair-raw", topic: "Pairings", q: "Oysters and ceviche just landed. Drink pairing?", options: ["Añejo neat", "Bright blanco, high acid", "Mezcal, spirit-forward", "Coffee-leaning build"], answer: 1, why: "Raw/ceviche/oysters → bright blanco, high acid." },
  { id: "q-pair-fried", topic: "Pairings", q: "Queso fundido + birria dumplings (rich, fried). What cuts the fat?", options: ["More richness", "Acid + bubbles or spice", "A sweet dessert drink", "High-proof añejo"], answer: 1, why: "Fried/rich → acid + bubbles or spice to cut fat." },
  { id: "q-pair-spicy", topic: "Pairings", q: "Very spicy food on the table. Drink rule?", options: ["High-proof + high-heat together", "A touch of sweetness calms heat; avoid high-proof + high-heat", "Only water", "Extra smoke"], answer: 1, why: "Sweetness calms heat; proof amplifies it." },
  { id: "q-allergy", topic: "Allergies", q: "Guest: “Is there dairy in this cocktail?” You don't know. You…", options: ["Guess — probably not", "Say “Great question — let me check with the bartender so I get it exactly right,” then actually go", "Ask the next table", "Say cocktails never have dairy"], answer: 1, why: "Never bluff. Agave drinks hide nuts, dairy (clarified milk punch), egg white, sesame, gluten." },
  { id: "q-secret", topic: "Espíritu", q: "Guest: “Where's the cocktail menu online?” Truth is…", options: ["It's on Instagram", "Deliberately secret — curated annually, no spoilers; describe your likes and trust the bartender", "There are no cocktails", "Only regulars get it"], answer: 1, why: "Choose-your-own-adventure is the house format. Drinks can be strong." },
  { id: "q-phoenix", topic: "Espíritu", q: "The Phoenix is…", options: ["A skull-vessel hybrid", "A semi-spicy margarita, set ablaze", "A Mayan-temple vessel", "A dessert"], answer: 1, why: "The Phoenix: semi-spicy margarita, set ablaze. Los Caídos is the skull; Chee-Chen Eet-Za is the temple." },
  { id: "q-wave0", topic: "Pacing", q: "Wave 0 — first 5 minutes at a table:", options: ["Fire the larges", "Greet, allergies, water, cocktails fired — they're the main event and take time", "Dessert menu", "Check back in 20 minutes"], answer: 1, why: "Drinks first; they take time and they're the main event." },
  { id: "q-wave2", topic: "Pacing", q: "When do hot smalls (queso, papas tacos, birria dumplings) fire?", options: ["Immediately with drinks", "When Wave 1 (raw/light) is ~half gone", "After larges", "Only if asked"], answer: 1, why: "Pace in waves, not courses. Fire hot smalls at Wave 1 half-gone." },
  { id: "q-wave3", topic: "Pacing", q: "Large shared plates fire when…", options: ["Hot smalls are ½–⅔ gone, space clearing, guests not slowing", "The table sits down", "Dessert is ordered", "The kitchen feels like it"], answer: 0, why: "And offer the second cocktail just before larges land." },
  { id: "q-checkback", topic: "Pacing", q: "Check back after every drop at…", options: ["Ten minutes", "Two bites or two minutes", "Only if they wave", "At checkout"], answer: 1, why: "Two bites or two minutes. Pre-bus + mark share plates between waves." },
  { id: "q-stage", topic: "Espíritu", q: "On stage, the larges look ready to fire. You…", options: ["Fire them yourself", "Call the read to your trainer and ask", "Tell the kitchen directly", "Wait silently"], answer: 1, why: "On stage you don't fire anything — you call the read: “ready for me to ask about firing the larges?”" },
  { id: "q-arrive", topic: "Espíritu", q: "Friday arrival plan:", options: ["5:30 sharp, jeans fine", "5:10–5:15, all black nice, closed-toe shoes, pen + notebook, Title 4 + food handler", "6:00, after rush", "Whenever — it's casual"], answer: 1, why: "Arrive early, dressed, documented. Ask who to shadow and where to stand." },
  { id: "q-hidden-allergens", topic: "Allergies", q: "Which of these can hide in an agave cocktail?", options: ["Only citrus", "Nuts, dairy, egg white, sesame, and gluten (beer/soy)", "Nothing — cocktails are allergen-free", "Only shellfish"], answer: 1, why: "Clarified milk punch means dairy; orgeat means nuts; aquafaba/egg white means foam. Stop and confirm — never guess." },
  { id: "q-split", topic: "Guide the guest", q: "Guest wants “a little smoke, not full campfire.” Your move?", options: ["Full mezcal base", "Split base: half blanco, half mezcal", "No smoke at all", "Mezcal float on a sweet drink"], answer: 1, why: "A split base seasons with smoke instead of leading with it. They can go smokier round two." },
  { id: "q-mp", topic: "Espíritu", q: "Guest asks the price of the whole pescado (MP). You…", options: ["Quote last week's price", "Confirm tonight's market price first — MP moves", "Say “it's reasonable”", "Skip it and pitch the burger"], answer: 1, why: "MP = market price. Ceviche, tostada, oysters, pescado, and cut of the day all need tonight's number." },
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
  { id: "s9", guest: "Dessert time, larges nearly done", line: "“We might be too full for dessert…”", options: ["Bring the check immediately", "Offer Carlotta + another drink while larges are mostly finished — not after checkout", "Push the whole dessert menu hard", "Say nothing"], answer: 1, why: "Dessert wave lands while larges finish, not after checkout." },
  { id: "s10", guest: "Trainer is slammed, you're idle", line: "(No guest — your trainer just got triple-sat.)", options: ["Check your phone by the pass", "Full hands: water, pre-bus, clear, reset — “What can I reset?”", "Take a solo table without asking", "Stand where you can watch"], answer: 1, why: "Never stand idle. Full hands in/out; call “behind / corner / hot.”" },
  { id: "s11", guest: "Sweet tooth, nut allergy", line: "“Something sweet and tropical — but I'm allergic to nuts.”", options: ["“Los Caídos, coming up.” (you haven't checked what's in it)", "“Sweet and tropical, got it — and I'll flag the nut allergy with the bartender before they build anything, since tropical builds are where nuts hide.”", "“Then no cocktails for you.”", "“Nuts are only in food, you're fine.”"], answer: 1, why: "Sweet/tropical is exactly where orgeat (almond) and dairy hide. Flag first, build second." },
  { id: "s12", guest: "Smoke-curious, first mezcal", line: "“I've never had mezcal. I don't want it to taste like an ashtray.”", options: ["“Full mezcal, neat. Go big.”", "“Then let's split it — half blanco, half mezcal, bright and citrusy. A whisper of smoke; if you love it, round two goes smokier.”", "“Skip agave entirely.”", "“Smoke is the whole point, trust me.”"], answer: 1, why: "Split base + bright citrus is the on-ramp. “Okay” to smoke usually means “a hint.”" },
];

export type PacingStep = { id: string; prompt: string; options: string[]; answer: number; why: string };

export const PACING: PacingStep[] = [
  { id: "p1", prompt: "Table just sat. Clock starts. First 5 minutes you…", options: ["Fire hot smalls", "Greet, ask allergies, water down, cocktails fired", "Pitch dessert", "Fire the whole pescado"], answer: 1, why: "Wave 0 · Drinks: they're the main event and take time." },
  { id: "p2", prompt: "Drinks are in. They ordered oysters, ceviche, chayote salad. That's…", options: ["Wave 3 · Large shared", "Wave 1 · Raw / light — bright and fast", "Wave 4 · Dessert", "Hold everything"], answer: 1, why: "Wave 1 is raw/light: oysters, ceviche, tostada, chayote salad." },
  { id: "p3", prompt: "Wave 1 is about half gone. Queso fundido and birria dumplings are on the ticket. You…", options: ["Wait until Wave 1 is fully cleared", "Call the read: ready to fire hot smalls", "Fire larges instead", "Offer dessert"], answer: 1, why: "Wave 2 · Hot smalls fire when Wave 1 is ~half gone. On stage, call it — don't fire it." },
  { id: "p4", prompt: "Hot smalls are ⅔ gone, table clearing, guests not slowing. Steak + costilla ordered. You…", options: ["Hold — too soon", "Call the read on firing larges; ask lead on whole fish/steak times", "Fire dessert", "Bring the check"], answer: 1, why: "Wave 3 · Large shared fires at ½–⅔ of hot smalls. Whole fish and steak need lead times." },
  { id: "p5", prompt: "Larges are about to land. Drinks are low. Perfect moment to…", options: ["Offer the second cocktail", "Clear everything including drinks", "Pitch the check", "Do nothing"], answer: 0, why: "Offer the second cocktail just before larges land." },
  { id: "p6", prompt: "A wave just dropped. When do you check back?", options: ["In 15 minutes", "Two bites or two minutes", "When they flag you", "At dessert"], answer: 1, why: "Two bites or two minutes after every drop." },
  { id: "p7", prompt: "Between waves, the table is filling with empties. You…", options: ["Leave it — bus later", "Pre-bus + mark share plates so the table never floods", "Stack plates on the table", "Move guests' drinks around"], answer: 1, why: "Pre-bus and mark between waves." },
  { id: "p8", prompt: "Larges mostly finished. Dessert move?", options: ["After checkout, mention it", "Offer Carlotta + another drink now, while larges finish", "Skip dessert entirely", "Bring dessert unasked"], answer: 1, why: "Wave 4 · Dessert lands while larges are mostly finished, not after checkout." },
];

export type Word = { id: string; word: string; say: string; note: string };

export const WORDS: Word[] = [
  { id: "w-mezcal", word: "mezcal", say: "mez-KAHL", note: "Smoky, roasted agave" },
  { id: "w-reposado", word: "reposado", say: "reh-poh-SAH-doh", note: "Oak-rested 2–12 months" },
  { id: "w-anejo", word: "añejo", say: "ah-NYEH-hoh", note: "Aged 1–3 years, sipping" },
  { id: "w-sotol", word: "sotol", say: "soh-TOHL", note: "Mezcal's herbal cousin" },
  { id: "w-aguachile", word: "aguachile", say: "ah-gwah-CHEE-leh", note: "In the queso fundido" },
  { id: "w-chiltepin", word: "chiltepin", say: "chil-teh-PEEN", note: "Tiny, fierce chile" },
  { id: "w-costilla", word: "costilla", say: "kos-TEE-yah", note: "Braised short rib, $36" },
  { id: "w-chayote", word: "chayote", say: "chy-OH-teh", note: "Chayote salad, $12" },
  { id: "w-jicama", word: "jicama", say: "HEE-kah-mah", note: "Crisp, apple-like root" },
  { id: "w-requeson", word: "requesón", say: "reh-keh-SOHN", note: "Soft fresh cheese" },
  { id: "w-piloncillo", word: "piloncillo", say: "pee-lon-SEE-yo", note: "Unrefined cane sugar" },
  { id: "w-espiritu", word: "Espíritu", say: "es-PEE-ree-too", note: "The house. Say it with pride." },
];

export type PlanDay = { id: string; day: string; title: string; items: { id: string; label: string; detail: string }[] };

export const STUDY_PLAN: PlanDay[] = [
  {
    id: "wed", day: "Wed Dec 16", title: "Learn the language",
    items: [
      { id: "wed-1", label: "Read both cheat sheets twice", detail: "Espíritu stage sheet + agave sheet. Slow second pass." },
      { id: "wed-2", label: "Say the 3 questions out loud 10×", detail: "Bright/rich · smoke/clean · spicy/sweet/neither + repeat-back." },
      { id: "wed-3", label: "Flashcards: Spirits deck", detail: "Blanco, reposado, añejo, mezcal, cousins — plain English." },
      { id: "wed-4", label: "Pronunciation drill, first pass", detail: "mezcal, reposado, añejo, sotol out loud." },
    ],
  },
  {
    id: "thu", day: "Thu Dec 17", title: "Menu + mock service",
    items: [
      { id: "thu-1", label: "Menu anchors + allergy list", detail: "Pequeños, grandes, prices, MP items. Nuts/dairy/egg/shellfish." },
      { id: "thu-2", label: "Translate 5 usual drinks", detail: "Margarita, old fashioned, Negroni, mojito, “I don't like tequila.”" },
      { id: "thu-3", label: "Quiz until 90%+", detail: "Retake until the misses are gone." },
      { id: "thu-4", label: "Guest scenarios + pacing trainer", detail: "Pick the best response; run the waves in order." },
      { id: "thu-5", label: "20-min mock: guide an imaginary guest", detail: "Out loud, start to finish: greet → 3 questions → waves → dessert." },
      { id: "thu-6", label: "Allergy drill: hidden ingredients", detail: "Nuts, dairy, egg white, sesame, gluten — where each hides in cocktails, and the “let me check” line." },
    ],
  },
  {
    id: "fri", day: "Fri Dec 18", title: "Stage day — 5:30 PM",
    items: [
      { id: "fri-1", label: "One read-through, then stop studying", detail: "Trust the reps: 3 questions, waves, allergy ask, never guess." },
      { id: "fri-2", label: "Lay out all black, nice + closed-toe shoes", detail: "Comfortable. You'll be on your feet." },
      { id: "fri-3", label: "Pack pen + notebook, Title 4, food handler", detail: "Photo/copy is fine." },
      { id: "fri-4", label: "Arrive 5:10–5:15", detail: "Ask who to shadow and where to stand so you're helpful, not in the way." },
      { id: "fri-5", label: "Run the waves", detail: "Wave 0 drinks first, check back at two bites/two minutes, full hands in and out." },
    ],
  },
];

export const MENU_SMALL = [
  { name: "Seasonal ceviche", price: "MP" },
  { name: "Seasonal tostada", price: "MP" },
  { name: "Oysters ×4 (grilled = chili butter)", price: "MP" },
  { name: "Queso fundido — aguachile verde, Oaxaca, crispy potato", price: "$14" },
  { name: "Frijole con tomate", price: "$16" },
  { name: "Birria dumplings — Wagyu cheek, consommé", price: "$25" },
  { name: "Papas tacos (+$3 broth)", price: "$15" },
  { name: "Chayote salad", price: "$12" },
];

export const MENU_LARGE = [
  { name: "Whole fried pescado (red snapper)", price: "MP" },
  { name: "Cut of the day", price: "MP" },
  { name: "Dry-aged burger", price: "$20" },
  { name: "Mesquite skirt steak", price: "$34" },
  { name: "Braised costilla (short rib)", price: "$36" },
  { name: "Sticky pork belly", price: "$23" },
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
    watchFor: "Why smoke + “without hurry” is the story you tell at the table. Best Thu-night watch.",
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
    watchFor: "Practice with empty glasses first and keep fingers low on the glass, off the rim. Full, icy cocktails are heavier and slicker than empties — if Espíritu's house way is a tray for a full round, house way wins.",
    url: "https://www.youtube.com/watch?v=5wp0lN1hD60",
    embed: "https://www.youtube-nocookie.com/embed/5wp0lN1hD60",
  },
  {
    id: "v-carry-4plates", topic: "Carry 4 plates — 3 in one hand",
    title: "How To Carry 4 Plates At Once",
    channel: "Waiter, There's more!", runtime: "6:32",
    teaches: "Four plates in one trip from the same fine-dining waiter: three plates built up on one hand and forearm — first plate on index finger and thumb, second slid underneath, third resting on the forearm — with the fourth plate in the free hand.",
    watchFor: "Practice with empty, cool plates first, and build up to the full four. Stacked plates tilt, so sauced or piping-hot dishes are where this breaks down — if Espíritu's house way is fewer plates or a tray, house way wins.",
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
    id: "oysters", dish: "Oysters", detail: "×4, MP · grilled = chili butter",
    direction: "Bright blanco, high acid — margarita/paloma lane, or blanco + soda (ranch water style).",
    why: "Oysters taste like the sea: briny and delicate. Acid acts like the lemon squeeze — it brightens without burying. Oak or smoke would steamroll them.",
    say: "“With oysters, something bright and citrusy keeps them tasting like the ocean. Blanco, lots of lime — sound good?”",
    avoid: "Añejo neat, heavy smoke, sweet tropical builds.",
  },
  {
    id: "ceviche", dish: "Ceviche / tostada", detail: "Seasonal, MP · raw, lime-cured",
    direction: "Bright blanco, high acid. If they like smoke, a split-base blanco/mezcal citrus build works too.",
    why: "Ceviche is already acid + heat + raw fish. A bright drink matches its energy instead of fighting it — same key, same song.",
    say: "“Ceviche loves bright — blanco and citrus keeps the whole thing fresh. Smoke okay, or keep it clean?”",
    avoid: "Rich stirred drinks; they'll taste muddy against the lime.",
  },
  {
    id: "queso", dish: "Queso fundido", detail: "$14 · aguachile verde, Oaxaca, crispy potato",
    direction: "Acid + bubbles or a little spice: paloma-style, blanco + soda, or a spicy blanco build (heat 3–5).",
    why: "Melted cheese coats your mouth. Acid and carbonation scrub the palate clean between bites; a little chile heat cuts richness too.",
    say: "“Queso's rich, so something with acid and bubbles to cut through it — grapefruit and blanco, or a little spice?”",
    avoid: "Creamy/sweet drinks — rich on rich gets heavy fast. (Also: dairy bomb — allergy check.)",
  },
  {
    id: "birria", dish: "Birria dumplings", detail: "$25 · Wagyu cheek, consommé",
    direction: "Reposado (oak-rested warmth) or mezcal smoke; bright-spicy blanco also cuts the fat.",
    why: "Slow-cooked beef + rich broth is deep and savory. Reposado's vanilla warmth and mezcal's smoke echo the braise; acid/spice is the other road — contrast instead of echo.",
    say: "“Birria's rich and savory — reposado warmth or a little mezcal smoke both love it. Which way do you lean?”",
    avoid: "Very sweet/fruity builds; they clash with the consommé.",
  },
  {
    id: "pescado", dish: "Whole fried pescado", detail: "MP · red snapper, shared",
    direction: "Bright blanco citrus build; reposado if they want richer. Keep it clean unless they asked for smoke.",
    why: "Fried fish = crisp skin, delicate flesh. Acid cuts the fry oil and lifts the fish; heavy oak or smoke would mask the snapper they paid MP for.",
    say: "“For the pescado, bright and citrusy — cuts the richness, lets the fish shine.”",
    avoid: "Max smoke, añejo neat, anything that out-shouts the fish.",
  },
  {
    id: "steak", dish: "Steak / costilla / pork belly", detail: "Skirt steak $34 · costilla $36 · pork belly $23",
    direction: "Mezcal smoke or añejo richness — stirred, spirit-forward. Reposado is the middle road.",
    why: "Char, fat, and mesquite smoke on the plate want a drink with backbone. Smoke echoes smoke; añejo's oak richness stands up to beef fat like a good red wine would.",
    say: "“Steak night — mezcal smoke or añejo richness, stirred and spirit-forward. Smoke okay?”",
    avoid: "Light soda refreshers as the main event; they'll vanish next to the meat. (Fine as a palate cleanser between.)",
  },
  {
    id: "spicy-dish", dish: "Something spicy", detail: "Chiltepin heat, aguachile, chili butter",
    direction: "A touch of sweetness: fruity blanco build, sweet-leaning margarita lane, lower proof feel.",
    why: "Sugar calms chile heat; alcohol proof amplifies it. Sweet + citrus is the fire extinguisher — that's why spicy food + a slightly sweet drink feels balanced.",
    say: "“That dish brings heat, so a touch of sweetness in the glass keeps it fun instead of fiery. Fruity and bright?”",
    avoid: "High-proof + high-heat together, and doubling down with a heat-9 drink unless they insist.",
  },
  {
    id: "dessert", dish: "Dessert — Carlotta", detail: "Wave 4, while larges finish",
    direction: "Añejo neat (sips like a digestif) or a coffee/chocolate-leaning build.",
    why: "Aged agave's vanilla/caramel is dessert's natural partner, and neat añejo closes a meal the way cognac does — warm, slow, final.",
    say: "“To finish: añejo neat sips like a digestif, or something coffee-and-chocolate leaning. Which sounds like you?”",
    avoid: "Bright sour builds after dessert — acid after sweet tastes harsh.",
  },
];

/* ---------------- Cheat sheets, full text ---------------- */

export type CheatSheet = { id: string; title: string; subtitle: string; sections: { heading: string; lines: string[] }[] };

export const CHEAT_SHEETS: CheatSheet[] = [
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
        "Fried/rich (queso, birria) → acid + bubbles or spice to cut fat.",
        "Grilled meats → mezcal smoke or añejo richness.",
        "Spicy food → a touch of sweetness calms heat; avoid high-proof + high-heat together.",
        "Dessert → añejo neat or coffee/chocolate-leaning build.",
      ]},
      { heading: "When you don't know (never bluff)", lines: [
        "“Great question — let me check with the bartender so I get it exactly right.” Then actually go.",
        "For allergies: stop, confirm with kitchen/bar, never guess — agave drinks hide nuts, dairy (clarified milk punch), egg white, sesame, gluten (beer/soy).",
        "Pronounce: mezcal = mez-KAHL, reposado = reh-poh-SAH-doh, añejo = ah-NYEH-hoh, sotol = soh-TOHL.",
      ]},
      { heading: "Closing the loop", lines: [
        "Two sips in: “How's that landing — bright enough?” Fix early, not at the end.",
        "Too strong/smoky/spicy → “Let me have them soften it” beats defending the drink.",
        "Your job isn't knowing every bottle; it's matching a person to a flavor and checking it worked.",
      ]},
    ],
  },
  {
    id: "stage", title: "Espíritu Stage Cheat Sheet",
    subtitle: "Fri Dec 18 · 5:30 PM stage · arrive 5:10–5:15 · all black, nice · comfortable closed-toe shoes",
    sections: [
      { heading: "Start of shift: shadow, stand, ask", lines: [
        "Shadow your trainer; don't take orders, POS, food-running, or solo tables unless told.",
        "Ask where to stand so you're helpful but not in the way — and where water, share plates, and resets live.",
        "Ask first thing: tonight's market prices, seasonal ceviche/tostada/cut, and how allergies are communicated.",
        "Say on arrival: “Hi, I'm here for my 5:30 stage. Who would you like me to shadow, and where should I stand so I'm helpful but not in the way?”",
      ]},
      { heading: "Pace in waves, not courses", lines: [
        "0 · Drinks — first 5 min: greet, allergies, water, cocktails fired. They're the main event and take time.",
        "1 · Raw / light — oysters, ceviche, tostada, chayote salad. Bright and fast.",
        "2 · Hot smalls — queso fundido, papas tacos, birria dumplings. Fire when Wave 1 is ~half gone.",
        "3 · Large shared — whole pescado, steak, costilla, pork belly, burger. Fire at ½–⅔ of hot smalls, space clearing, guests not slowing. Ask lead times — whole fish & steak esp.",
        "4 · Dessert — Carlotta + another drink while larges are mostly finished, not after checkout.",
        "Check back two bites or two minutes after every drop. Pre-bus + mark share plates between waves — table never floods.",
        "Offer the second cocktail just before larges land.",
        "To guests: “I'll course everything in waves so you can enjoy it and the table doesn't get crowded — sound good?”",
        "On stage, don't fire anything. Call the read: “Table 12's smalls are two-thirds done and drinks are low — ready for me to ask about firing the larges?”",
      ]},
      { heading: "The menu (espiritumesa.com)", lines: [
        "Pequeños bocados (small): seasonal ceviche MP · seasonal tostada MP · oysters ×4 MP (grilled = chili butter) · queso fundido $14 (aguachile verde, Oaxaca, crispy potato) · frijole con tomate $16 · birria dumplings $25 (Wagyu cheek, consommé) · papas tacos $15 (+$3 broth) · chayote salad $12.",
        "Bocados grandes (large/shared): whole fried pescado MP (red snapper) · cut of the day MP · dry-aged burger $20 · mesquite skirt steak $34 · braised costilla $36 (short rib) · sticky pork belly $23.",
        "Published menu images are July 2025 — latest public version, not guaranteed Friday. Seafood/raw rotates daily; larges are built for sharing. Confirm market prices + seasonal items that night.",
      ]},
      { heading: "Cocktails — deliberately secret", lines: [
        "Curated annually, no online “spoilers,” drinks can be strong.",
        "The Phoenix: semi-spicy margarita, set ablaze. Los Caídos: skull vessel, margarita/piña colada/mai tai hybrid. Chee-Chen Eet-Za: Mayan-temple vessel.",
        "Choose-your-own-adventure: guest describes likes, trusts the bartender.",
      ]},
      { heading: "Allergy central", lines: [
        "Nuts, dairy, egg whites, shellfish — across food and cocktails. Ask how allergies are flagged to kitchen/bar. Never guess an ingredient.",
      ]},
      { heading: "Say it right", lines: [
        "aguachile ah-gwah-CHEE-leh · chiltepin chil-teh-PEEN · costilla kos-TEE-yah · chayote chy-OH-teh · jicama HEE-kah-mah · requesón reh-keh-SOHN · piloncillo pee-lon-SEE-yo",
      ]},
      { heading: "Agave in one breath", lines: [
        "Blanco bright/clean · reposado oak-rested, vanilla · añejo aged, rich, sipping · mezcal varied agaves, smoky/earthy.",
        "Guide: “Bright or smoky? Refreshing or spirit-forward? Spice tolerance?”",
        "Bright/citrus → oysters, ceviche. Smoke/reposado → birria, steak.",
      ]},
      { heading: "On the floor", lines: [
        "Follow your trainer. No orders, POS, food-running, solo tables unless told.",
        "Full hands in/out: water, pre-bus, clear, reset, wipe. Call “behind / corner / hot.”",
        "Learn names fast, thank by name. Phone away; questions saved for a lull.",
      ]},
      { heading: "Never / ask in a lull", lines: [
        "Never guess ingredients, allergens, agave. Never stand idle — “What can I reset?”",
        "Ask: seat numbering? Allergen flagging? Who runs cocktails? Fire-garnish safety? “What do your best servers do that others don't?”",
      ]},
      { heading: "Guide the guest in 30 seconds", lines: [
        "“Bright and citrusy, or rich and spirit-forward? Any smoke okay, or keep it clean? Spicy, sweet, or neither?”",
        "Repeat it back, tell the bartender the profile plus any allergies, then check at two sips: “How's that landing?”",
        "“A little smoke” = split base (half blanco, half mezcal). Heat gets a number 1–10; warn before 7+.",
      ]},
      { heading: "Bring · ask first · before you leave", lines: [
        "Bring: pen + notebook · Title 4 + food handler (photo/copy).",
        "Ask first thing: “Tonight's market prices, seasonal ceviche/tostada/cut — and how do you want allergies communicated?”",
        "Before you leave, write down MP prices, seasonal items, allergy flagging, seat numbering, and names — while it's fresh.",
      ]},
    ],
  },
];
