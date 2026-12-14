# Simran narration texts for the 65 unrecorded essays

Each `<slug>.txt` is the exact text Simran should read for that essay, made by `scripts/narrate.cjs` from the essay and `narration-pronunciation.json`. Blank lines separate the chunks sent to Sarvam (each under 2,300 characters, split at sentence ends).

## Settings
- Model: `bulbul:v4-flash`
- Speaker: `simran_en_narration` (female voice only for this round)
- Language code: `en-IN`
- Pace: 0.97
- Temperature: 0.69
- Sample rate 24000, mp3; use `SARVAM_DICT_ID` if it is set
- Cost: 643,762 characters, ₹1,287.52 before taxes at ₹2 per 1,000 characters. Varna has no money for re-recordings: run one short test and get her approval before the full run.

## Quality rules agreed with Varna
- Clear, warm and alive: never bored or flat.
- Indian words are written in their own script so they are said correctly: Sanskrit, Pali and Prakrit in Devanagari; Tamil names in Tamil; Lingayat names in Kannada; Guru Nanak's terms in Gurmukhi. Arabic, Japanese and Avestan words, and English words built on Indian roots (Upanishadic, Shaivism), stay in plain English spelling.
- Words of three or more syllables that end in a short "a" end on a long "aa" (Ramayana is written रामायणा, said "Ramayanaa"). Two-syllable words keep the normal Hindi ending, because an added "aa" would make another word (शिव, not शिवा; काल, not काला).
- Commas and full stops give the pauses. Headings end with a full stop. Do not add exclamation marks to factual sentences unless Varna approves after the test.
- Do not change the essay wording beyond what is here; the site text stays as it is.
- To record from the repo: `node scripts/narrate.cjs --all --missing --voice=female` with `SARVAM_API_KEY` and `SARVAM_MAX_INR` set. Check first with `--estimate`.
