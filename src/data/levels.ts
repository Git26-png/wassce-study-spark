import type { Question } from "./questions";

export type LevelId = "warmup" | "medium" | "hard" | "genius";
export type Level = { id: LevelId; name: string; tag: string; emoji: string; secondsPerQuestion: number };

// Difficulty tiers. "warmup" uses each subject's original `questions` array.
export const levels: Level[] = [
  { id: "warmup", name: "Warm-Up", tag: "Easy", emoji: "🌱", secondsPerQuestion: 60 },
  { id: "medium", name: "Credit Chaser", tag: "Medium", emoji: "📈", secondsPerQuestion: 75 },
  { id: "hard", name: "A1 Hunter", tag: "Hard", emoji: "🎯", secondsPerQuestion: 90 },
  { id: "genius", name: "Valedictorian", tag: "Genius", emoji: "👑", secondsPerQuestion: 120 },
];

type Extra = Record<Exclude<LevelId, "warmup">, Question[]>;

// Add more questions to any level's array — the app picks them up automatically.
export const extraLevels: Record<string, Extra> = {
  "core-maths": {
    medium: [
      { q: "Solve: 3(x − 2) = 2x + 5", options: ["7", "9", "11", "13"], answer: 2, explanation: "3x − 6 = 2x + 5, so x = 11." },
      { q: "Simplify: log₁₀ 8 + log₁₀ 125", options: ["2", "3", "4", "133"], answer: 1, explanation: "log 8 + log 125 = log 1000 = 3." },
      { q: "A trader buys an item for GH₵80 and sells it for GH₵100. Find the profit percent.", options: ["20%", "25%", "80%", "125%"], answer: 1, explanation: "Profit = 20; 20 ÷ 80 × 100 = 25%." },
      { q: "Find the gradient of the line through (1, 2) and (3, 8).", options: ["2", "3", "4", "6"], answer: 1, explanation: "Gradient = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3." },
      { q: "Simplify: (x² − 4) ÷ (x − 2)", options: ["x − 2", "x + 2", "x² − 2", "2"], answer: 1, explanation: "x² − 4 = (x − 2)(x + 2); cancel (x − 2) to get x + 2." },
    ],
    hard: [
      { q: "Solve: 2x² − 7x + 3 = 0", options: ["x = ½ or 3", "x = −½ or −3", "x = 1 or 3", "x = ⅓ or 2"], answer: 0, explanation: "(2x − 1)(x − 3) = 0, so x = ½ or x = 3." },
      { q: "Find the compound interest on GH₵2,000 at 5% per annum for 3 years.", options: ["GH₵300.00", "GH₵315.25", "GH₵2,315.25", "GH₵330.00"], answer: 1, explanation: "Amount = 2000 × 1.05³ = 2315.25; interest = 2315.25 − 2000 = 315.25." },
      { q: "Two fair dice are thrown. What is the probability that the sum is 7?", options: ["1/12", "1/9", "1/6", "7/36"], answer: 2, explanation: "6 of the 36 outcomes sum to 7: 6/36 = 1/6." },
      { q: "Evaluate: 27^(−2/3)", options: ["−9", "−18", "1/9", "1/18"], answer: 2, explanation: "27^(2/3) = (∛27)² = 9, so 27^(−2/3) = 1/9." },
      { q: "If sin θ = 3/5 and θ is acute, find tan θ.", options: ["3/4", "4/3", "4/5", "5/3"], answer: 0, explanation: "Use a 3-4-5 triangle: cos θ = 4/5, so tan θ = 3/4." },
    ],
    genius: [
      { q: "Find the sum of the first 20 terms of the AP 3, 7, 11, …", options: ["780", "800", "820", "860"], answer: 2, explanation: "S = n/2 [2a + (n − 1)d] = 10 × (6 + 76) = 820." },
      { q: "If x + y = 7 and x² + y² = 25, find xy.", options: ["10", "12", "14", "24"], answer: 1, explanation: "(x + y)² = x² + y² + 2xy → 49 = 25 + 2xy → xy = 12." },
      { q: "An arc subtends 140° at the centre of a circle. What angle does it subtend at the circumference?", options: ["35°", "70°", "140°", "220°"], answer: 1, explanation: "The angle at the centre is twice the angle at the circumference: 140 ÷ 2 = 70°." },
      { q: "In how many ways can the letters of the word GHANA be arranged?", options: ["120", "60", "30", "24"], answer: 1, explanation: "5 letters with A repeated twice: 5! ÷ 2! = 120 ÷ 2 = 60." },
      { q: "Find the remainder when x³ − 2x² + 3x − 5 is divided by (x − 2).", options: ["−1", "1", "3", "5"], answer: 1, explanation: "Remainder theorem: f(2) = 8 − 8 + 6 − 5 = 1." },
    ],
  },
  "integrated-science": {
    medium: [
      { q: "Which part of a flower develops into a fruit?", options: ["Ovule", "Ovary", "Stigma", "Anther"], answer: 1, explanation: "After fertilisation the ovary becomes the fruit; ovules become seeds." },
      { q: "The atomic number of carbon is:", options: ["4", "6", "12", "14"], answer: 1, explanation: "Carbon has 6 protons, so its atomic number is 6." },
      { q: "A 5 kg body accelerates at 2 m/s². What force acts on it?", options: ["2.5 N", "7 N", "10 N", "25 N"], answer: 2, explanation: "F = ma = 5 × 2 = 10 N." },
      { q: "Which blood vessel carries blood away from the heart?", options: ["Vein", "Capillary", "Artery", "Venule"], answer: 2, explanation: "Arteries carry blood away from the heart; veins return it." },
      { q: "The change of water vapour into liquid water is called:", options: ["Evaporation", "Condensation", "Sublimation", "Melting"], answer: 1, explanation: "Condensation is gas turning into liquid." },
    ],
    hard: [
      { q: "How many neutrons are in ²³₁₁Na?", options: ["11", "12", "23", "34"], answer: 1, explanation: "Neutrons = mass number − atomic number = 23 − 11 = 12." },
      { q: "Find the combined resistance of 2 Ω and 3 Ω resistors in parallel.", options: ["0.83 Ω", "1.2 Ω", "5 Ω", "6 Ω"], answer: 1, explanation: "R = (2 × 3) ÷ (2 + 3) = 6 ÷ 5 = 1.2 Ω." },
      { q: "The enzyme in saliva that begins starch digestion is:", options: ["Pepsin", "Ptyalin", "Lipase", "Trypsin"], answer: 1, explanation: "Ptyalin (salivary amylase) breaks starch into maltose." },
      { q: "Which of these is a chemical change?", options: ["Melting of ice", "Dissolving sugar", "Rusting of iron", "Boiling water"], answer: 2, explanation: "Rusting forms a new substance (iron oxide) and cannot be easily reversed." },
      { q: "In the food chain grass → grasshopper → frog → snake, the frog is a:", options: ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"], answer: 2, explanation: "The frog eats the primary consumer (grasshopper), so it is a secondary consumer." },
    ],
    genius: [
      { q: "A car moving at 20 m/s brakes uniformly to rest in 4 s. How far does it travel while braking?", options: ["20 m", "40 m", "80 m", "160 m"], answer: 1, explanation: "Distance = average speed × time = (20 + 0)/2 × 4 = 40 m." },
      { q: "How many moles are in 4.4 g of CO₂? (C = 12, O = 16)", options: ["0.01 mol", "0.1 mol", "1 mol", "10 mol"], answer: 1, explanation: "Molar mass of CO₂ = 44 g/mol; 4.4 ÷ 44 = 0.1 mol." },
      { q: "Two heterozygous tall plants (Tt × Tt) are crossed. What fraction of offspring will be tall?", options: ["1/4", "1/2", "3/4", "All"], answer: 2, explanation: "Offspring: TT, Tt, Tt, tt — 3 out of 4 carry dominant T and are tall." },
      { q: "A 2000 W kettle is used for 30 minutes daily for 30 days. How much energy is used?", options: ["15 kWh", "30 kWh", "60 kWh", "1800 kWh"], answer: 1, explanation: "E = 2 kW × 0.5 h × 30 = 30 kWh." },
      { q: "A radioactive isotope has a half-life of 5 days. What fraction remains after 15 days?", options: ["1/3", "1/4", "1/8", "1/16"], answer: 2, explanation: "15 days = 3 half-lives: ½ × ½ × ½ = 1/8." },
    ],
  },
  english: {
    medium: [
      { q: "Choose the word nearest in meaning to 'candid': The manager was very candid about the problems.", options: ["secretive", "frank", "angry", "careless"], answer: 1, explanation: "Candid means open and honest — frank." },
      { q: "If I ___ you, I would apologise.", options: ["am", "was", "were", "be"], answer: 2, explanation: "Hypothetical conditionals use the subjunctive 'were' for all persons." },
      { q: "Change to passive: 'The teacher punished the boy.'", options: ["The boy punished the teacher.", "The boy was punished by the teacher.", "The boy is punished by the teacher.", "The teacher was punished by the boy."], answer: 1, explanation: "Object becomes subject + was + past participle + by + doer." },
      { q: "You are coming, ___?", options: ["isn't it", "aren't you", "are you", "don't you"], answer: 1, explanation: "A positive statement with 'are' takes the negative tag 'aren't you'." },
      { q: "Kofi has lived here ___ 2015.", options: ["for", "since", "from", "by"], answer: 1, explanation: "Use 'since' with a point in time, 'for' with a length of time." },
    ],
    hard: [
      { q: "Choose the word opposite in meaning to 'ephemeral':", options: ["brief", "permanent", "fragile", "beautiful"], answer: 1, explanation: "Ephemeral means short-lived; its opposite is permanent." },
      { q: "The committee ___ divided in their opinions.", options: ["is", "was", "were", "has been"], answer: 2, explanation: "When a collective noun's members act individually ('their opinions'), use a plural verb." },
      { q: "Identify the figure of speech: 'The wind whispered through the trees.'", options: ["Simile", "Metaphor", "Personification", "Hyperbole"], answer: 2, explanation: "Giving the wind a human action (whispering) is personification." },
      { q: "'He was on the horns of a dilemma' means he was:", options: ["being chased by a bull", "faced with two difficult choices", "very happy", "in serious debt"], answer: 1, explanation: "The idiom means facing a choice between two unpleasant options." },
      { q: "Choose the correctly punctuated sentence:", options: ["Its time for the dog to eat it's food.", "It's time for the dog to eat its food.", "Its' time for the dog to eat its food.", "It's time for the dog to eat it's food."], answer: 1, explanation: "It's = it is; its = belonging to it." },
    ],
    genius: [
      { q: "Hardly had he arrived ___ the meeting started.", options: ["than", "when", "then", "as"], answer: 1, explanation: "'Hardly/Scarcely … when' and 'No sooner … than' are fixed pairs." },
      { q: "Which word has the same vowel sound as 'key'?", options: ["kit", "seize", "bread", "fur"], answer: 1, explanation: "'Seize' has the long /iː/ sound, like 'key'." },
      { q: "'The lawyer's argument was specious' means it was:", options: ["clearly wrong", "seemingly correct but actually false", "very detailed", "easy to understand"], answer: 1, explanation: "Specious means plausible on the surface but actually wrong." },
      { q: "I look forward to ___ from you.", options: ["hear", "hearing", "have heard", "be hearing"], answer: 1, explanation: "In 'look forward to', 'to' is a preposition, so it takes the -ing form." },
      { q: "Identify the clause in italics: '*Whatever you decide* will be accepted.'", options: ["Adjectival clause", "Adverbial clause", "Noun clause", "Main clause"], answer: 2, explanation: "It acts as the subject of the sentence, so it is a noun clause." },
    ],
  },
  "social-studies": {
    medium: [
      { q: "The 1992 Constitution ushered Ghana into its:", options: ["First Republic", "Second Republic", "Third Republic", "Fourth Republic"], answer: 3, explanation: "The Fourth Republic began on 7 January 1993 under the 1992 Constitution." },
      { q: "Which body conducts public elections in Ghana?", options: ["NCCE", "Electoral Commission", "CHRAJ", "Parliament"], answer: 1, explanation: "The Electoral Commission organises and supervises elections." },
      { q: "Adolescence is mainly characterised by:", options: ["Retirement from work", "Rapid physical and emotional changes", "Loss of teeth", "Slowing growth"], answer: 1, explanation: "Puberty brings rapid physical, emotional and social changes." },
      { q: "A key benefit of the National Health Insurance Scheme (NHIS) is:", options: ["Free school uniforms", "Access to affordable healthcare", "Higher salaries", "Free housing"], answer: 1, explanation: "NHIS reduces the cost of healthcare for registered members." },
      { q: "'Brain drain' refers to:", options: ["Memory loss in old age", "Emigration of skilled professionals", "Poor examination results", "Closing of schools"], answer: 1, explanation: "It is the loss of skilled people who move abroad for better opportunities." },
    ],
    hard: [
      { q: "The principle that no one is above the law is called:", options: ["Separation of powers", "Rule of law", "Checks and balances", "Federalism"], answer: 1, explanation: "Rule of law means everyone, including leaders, is subject to the law." },
      { q: "Which institution investigates human rights abuses and corruption in Ghana?", options: ["NCCE", "CHRAJ", "Electoral Commission", "Ghana Police Service"], answer: 1, explanation: "The Commission on Human Rights and Administrative Justice (CHRAJ) handles these." },
      { q: "Which of these is NOT a function of the NCCE?", options: ["Educating citizens on the Constitution", "Conducting elections", "Promoting civic responsibility", "Creating awareness of rights"], answer: 1, explanation: "Elections are conducted by the Electoral Commission, not the NCCE." },
      { q: "Which leadership style allows group members to make most decisions with little guidance?", options: ["Autocratic", "Democratic", "Laissez-faire", "Dictatorial"], answer: 2, explanation: "Laissez-faire leaders give members freedom to decide." },
      { q: "A balance of payments deficit means a country:", options: ["Receives more from abroad than it pays", "Pays more to other countries than it receives", "Has no foreign trade", "Has a budget surplus"], answer: 1, explanation: "Payments abroad exceed receipts from abroad." },
    ],
    genius: [
      { q: "Under the 1992 Constitution, a President of Ghana may serve a maximum of:", options: ["One five-year term", "Two four-year terms", "Three four-year terms", "Unlimited terms"], answer: 1, explanation: "Article 66 limits the President to two terms of four years each." },
      { q: "The Bond of 1844 was signed between the British and the:", options: ["Asante chiefs", "Fante chiefs", "Ga chiefs", "Ewe chiefs"], answer: 1, explanation: "Fante chiefs signed the Bond, recognising British jurisdiction in some matters." },
      { q: "Producing goods with the lowest opportunity cost and trading for the rest is based on:", options: ["Absolute advantage", "Comparative advantage", "Protectionism", "Devaluation"], answer: 1, explanation: "Comparative advantage is about lower opportunity cost, not just efficiency." },
      { q: "The dependency ratio compares:", options: ["Imports to exports", "Dependants (under 15 and over 64) to the working-age population", "Urban to rural population", "Males to females"], answer: 1, explanation: "It shows how many dependants each working-age person supports." },
      { q: "Which statement best describes sustainable development?", options: ["Using all resources quickly to grow the economy", "Meeting present needs without harming future generations' ability to meet theirs", "Stopping all industrial activity", "Depending fully on foreign aid"], answer: 1, explanation: "Sustainable development balances today's needs with the needs of the future." },
    ],
  },
};
