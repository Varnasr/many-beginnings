# Canva pictures to add

Status: pictures 1 to 50 are in. Pictures 51 to 98, for the Confucian, Daoist, Shinto, Orthodox, Buddhism-abroad, Goddess-and-Tantra, science-and-statecraft, after-500-CE and Americas essays, are still to do; 67 to 98 still need to be generated in Canva.

Twenty-six essays added on Dec 15, 2026 show a typographic title card ("Illustration to come") in place of their picture. The pictures are already made in Canva. Each is a Canva media item (an image asset, not a design), so open it by the link below and download it.

## What the site expects

- Format: WebP, exactly 560 × 400 px, 100 KB or less (scripts/check-site.cjs fails above 100,000 bytes).
- The Canva images are 3:2. Crop to 7:5 (560 × 400) around the centre, then resize. For example: `python3 -c "from PIL import Image,ImageOps; ImageOps.fit(Image.open('IN.png').convert('RGB'),(560,400),Image.LANCZOS).save('OUT.webp','WEBP',quality=80)"`
- Overwrite the title card at the path given. The file name stays the same.

## For each picture

1. Save the WebP over the title card at the path in the table.
2. In `artwork.json`, copy the alt text for that slug from `pending` into `essays[slug][1]`, replacing the placeholder alt.
3. Delete that slug from `pending`. Once the slug leaves `pending`, the essay joins the rotating home gallery.
4. When all are done, `pending` should be `{}`.

Then run the full build from netlify.toml and the checks, and push to main:

```
node build.cjs && python -m pip install -r scripts/social-requirements.txt && python scripts/make-study-notes.py --deepened && python scripts/make-social-images.py && node scripts/check-site.cjs && node scripts/check-discovery.cjs
git checkout -- docs/notes   # the build regenerates old PDFs; don't commit those
git add artwork.json docs/art/*.webp && git commit -m "Add the Canva pictures for the Dec 15 essays" && git push origin main
```

Generated `docs/*.html` is not committed. A Trigger deploy on Netlify makes it live.

## The ninety-eight

| # | Essay slug | Canva media ID | Canva link | Image path (overwrite) | Size |
|---|---|---|---|---|---|
| 1 | `ptahhotep-and-maat` | `MAHd0AuBbAY` | https://www.canva.com/M/MAHd0AuBbAY | `docs/art/ptahhotep-and-maat.webp` | 560 × 400 WebP, ≤ 100 KB |
| 2 | `muziris-and-the-red-sea` | `MAHd0aaPbl4` | https://www.canva.com/M/MAHd0aaPbl4 | `docs/art/muziris-and-the-red-sea.webp` | 560 × 400 WebP, ≤ 100 KB |
| 3 | `zera-yacob-hatata` | `MAHd0TwEdP8` | https://www.canva.com/M/MAHd0TwEdP8 | `docs/art/zera-yacob-hatata.webp` | 560 × 400 WebP, ≤ 100 KB |
| 4 | `akan-person-and-community` | `MAHd0QSQkD8` | https://www.canva.com/M/MAHd0QSQkD8 | `docs/art/akan-person-and-community.webp` | 560 × 400 WebP, ≤ 100 KB |
| 5 | `yoruba-ori` | `MAHd0ZERtcQ` | https://www.canva.com/M/MAHd0ZERtcQ | `docs/art/yoruba-ori.webp` | 560 × 400 WebP, ≤ 100 KB |
| 6 | `malik-ambar-and-the-siddis` | `MAHd0SWZa70` | https://www.canva.com/M/MAHd0SWZa70 | `docs/art/malik-ambar-and-the-siddis.webp` | 560 × 400 WebP, ≤ 100 KB |
| 7 | `guardians-of-the-dead` | `MAHd0Wvck-k` | https://www.canva.com/M/MAHd0Wvck-k | `docs/art/guardians-of-the-dead.webp` | 560 × 400 WebP, ≤ 100 KB |
| 8 | `gargi-and-women-philosophers` | `MAHd0XPTIFE` | https://www.canva.com/M/MAHd0XPTIFE | `docs/art/gargi-and-women-philosophers.webp` | 560 × 400 WebP, ≤ 100 KB |
| 9 | `pyrrho-and-the-naked-sages` | `MAHd0WtUIsA` | https://www.canva.com/M/MAHd0WtUIsA | `docs/art/pyrrho-and-the-naked-sages.webp` | 560 × 400 WebP, ≤ 100 KB |
| 10 | `megasthenes-indica` | `MAHd0dpY_rE` | https://www.canva.com/M/MAHd0dpY_rE | `docs/art/megasthenes-indica.webp` | 560 × 400 WebP, ≤ 100 KB |
| 11 | `plato-myth-of-metals` | `MAHd0d4nTDg` | https://www.canva.com/M/MAHd0d4nTDg | `docs/art/plato-myth-of-metals.webp` | 560 × 400 WebP, ≤ 100 KB |
| 12 | `heliodorus-pillar` | `MAHd0Tr4ZnU` | https://www.canva.com/M/MAHd0Tr4ZnU | `docs/art/heliodorus-pillar.webp` | 560 × 400 WebP, ≤ 100 KB |
| 13 | `epictetus-and-the-gita` | `MAHd0Z-QuEA` | https://www.canva.com/M/MAHd0Z-QuEA | `docs/art/epictetus-and-the-gita.webp` | 560 × 400 WebP, ≤ 100 KB |
| 14 | `socrates-and-the-buddha` | `MAHd0XAQVwc` | https://www.canva.com/M/MAHd0XAQVwc | `docs/art/socrates-and-the-buddha.webp` | 560 × 400 WebP, ≤ 100 KB |
| 15 | `biruni-kitab-al-hind` | `MAHd0bo_TEk` | https://www.canva.com/M/MAHd0bo_TEk | `docs/art/biruni-kitab-al-hind.webp` | 560 × 400 WebP, ≤ 100 KB |
| 16 | `dara-shikoh-two-seas` | `MAHd0ZiV9PY` | https://www.canva.com/M/MAHd0ZiV9PY | `docs/art/dara-shikoh-two-seas.webp` | 560 × 400 WebP, ≤ 100 KB |
| 17 | `ibn-sina-floating-man` | `MAHd0RGYOGQ` | https://www.canva.com/M/MAHd0RGYOGQ | `docs/art/ibn-sina-floating-man.webp` | 560 × 400 WebP, ≤ 100 KB |
| 18 | `ghazali-and-ibn-rushd-on-cause` | `MAHd0VoJHfM` | https://www.canva.com/M/MAHd0VoJHfM | `docs/art/ghazali-and-ibn-rushd-on-cause.webp` | 560 × 400 WebP, ≤ 100 KB |
| 19 | `akbar-house-of-worship` | `MAHd0cALH4c` | https://www.canva.com/M/MAHd0cALH4c | `docs/art/akbar-house-of-worship.webp` | 560 × 400 WebP, ≤ 100 KB |
| 20 | `ibn-khaldun-muqaddimah` | `MAHd0RgbRfA` | https://www.canva.com/M/MAHd0RgbRfA | `docs/art/ibn-khaldun-muqaddimah.webp` | 560 × 400 WebP, ≤ 100 KB |
| 21 | `sangam-red-earth-and-rain` | `MAHd0pIn77o` | https://www.canva.com/M/MAHd0pIn77o | `docs/art/sangam-red-earth-and-rain.webp` | 560 × 400 WebP, ≤ 100 KB |
| 22 | `tirukkural-seven-words` | `MAHd0uNO8Fk` | https://www.canva.com/M/MAHd0uNO8Fk | `docs/art/tirukkural-seven-words.webp` | 560 × 400 WebP, ≤ 100 KB |
| 23 | `karaikkal-ammaiyar` | `MAHd0qIg9Ac` | https://www.canva.com/M/MAHd0qIg9Ac | `docs/art/karaikkal-ammaiyar.webp` | 560 × 400 WebP, ≤ 100 KB |
| 24 | `andal-worn-garland` | `MAHd0of6ufk` | https://www.canva.com/M/MAHd0of6ufk | `docs/art/andal-worn-garland.webp` | 560 × 400 WebP, ≤ 100 KB |
| 25 | `tukaram-river-and-road` | `MAHd0nKsNsc` | https://www.canva.com/M/MAHd0nKsNsc | `docs/art/tukaram-river-and-road.webp` | 560 × 400 WebP, ≤ 100 KB |
| 26 | `nammalvar-tamil-veda` | `MAHd0pNEsm8` | https://www.canva.com/M/MAHd0pNEsm8 | `docs/art/nammalvar-tamil-veda.webp` | 560 × 400 WebP, ≤ 100 KB |
| 27 | `rammohun-roy-and-sati` | `MAHd0gjjsr8` | https://www.canva.com/M/MAHd0gjjsr8 | `docs/art/rammohun-roy-and-sati.webp` | 560 × 400 WebP, ≤ 100 KB |
| 28 | `phule-gulamgiri` | `MAHd0izAzy8` | https://www.canva.com/M/MAHd0izAzy8 | `docs/art/phule-gulamgiri.webp` | 560 × 400 WebP, ≤ 100 KB |
| 29 | `pandita-ramabai` | `MAHd0iQy6zg` | https://www.canva.com/M/MAHd0iQy6zg | `docs/art/pandita-ramabai.webp` | 560 × 400 WebP, ≤ 100 KB |
| 30 | `narayana-guru-mirror` | `MAHd0t4Mr8A` | https://www.canva.com/M/MAHd0t4Mr8A | `docs/art/narayana-guru-mirror.webp` | 560 × 400 WebP, ≤ 100 KB |
| 31 | `tagore-and-gandhi` | `MAHd0l5oFhw` | https://www.canva.com/M/MAHd0l5oFhw | `docs/art/tagore-and-gandhi.webp` | 560 × 400 WebP, ≤ 100 KB |
| 32 | `iqbal-reconstruction` | `MAHd0sOibrg` | https://www.canva.com/M/MAHd0sOibrg | `docs/art/iqbal-reconstruction.webp` | 560 × 400 WebP, ≤ 100 KB |
| 33 | `asura-and-ahura` | `MAHd3k0P9E8` | https://www.canva.com/M/MAHd3k0P9E8 | `docs/art/asura-and-ahura.webp` | 560 × 400 WebP, ≤ 100 KB |
| 34 | `zarathustra-gathas` | `MAHd3ixeYmU` | https://www.canva.com/M/MAHd3ixeYmU | `docs/art/zarathustra-gathas.webp` | 560 × 400 WebP, ≤ 100 KB |
| 35 | `meluhha-ships-to-akkad` | `MAHd3ti7eM8` | https://www.canva.com/M/MAHd3ti7eM8 | `docs/art/meluhha-ships-to-akkad.webp` | 560 × 400 WebP, ≤ 100 KB |
| 36 | `gilgamesh-and-manus-flood` | `MAHd3uRNzGs` | https://www.canva.com/M/MAHd3uRNzGs | `docs/art/gilgamesh-and-manus-flood.webp` | 560 × 400 WebP, ≤ 100 KB |
| 37 | `hammurabi-stele` | `MAHd3iCiYzo` | https://www.canva.com/M/MAHd3iCiYzo | `docs/art/hammurabi-stele.webp` | 560 × 400 WebP, ≤ 100 KB |
| 38 | `enheduanna-first-author` | `MAHd3nfc9Gc` | https://www.canva.com/M/MAHd3nfc9Gc | `docs/art/enheduanna-first-author.webp` | 560 × 400 WebP, ≤ 100 KB |
| 39 | `jain-women-and-liberation` | `MAHd4MAS1U4` | https://www.canva.com/M/MAHd4MAS1U4 | `docs/art/jain-women-and-liberation.webp` | 560 × 400 WebP, ≤ 100 KB |
| 40 | `sallekhana-and-the-law` | `MAHd4CzVLAE` | https://www.canva.com/M/MAHd4CzVLAE | `docs/art/sallekhana-and-the-law.webp` | 560 × 400 WebP, ≤ 100 KB |
| 41 | `towers-of-silence` | `MAHd4PHWVb0` | https://www.canva.com/M/MAHd4PHWVb0 | `docs/art/towers-of-silence.webp` | 560 × 400 WebP, ≤ 100 KB |
| 42 | `who-is-a-parsi` | `MAHd4CZx5CA` | https://www.canva.com/M/MAHd4CZx5CA | `docs/art/who-is-a-parsi.webp` | 560 × 400 WebP, ≤ 100 KB |
| 43 | `bhagats-in-the-granth` | `MAHd4LI09iU` | https://www.canva.com/M/MAHd4LI09iU | `docs/art/bhagats-in-the-granth.webp` | 560 × 400 WebP, ≤ 100 KB |
| 44 | `gurdwara-reform-movement` | `MAHd4IVW5VI` | https://www.canva.com/M/MAHd4IVW5VI | `docs/art/gurdwara-reform-movement.webp` | 560 × 400 WebP, ≤ 100 KB |
| 45 | `anand-karaj-and-the-law` | `MAHd4JbghHU` | https://www.canva.com/M/MAHd4JbghHU | `docs/art/anand-karaj-and-the-law.webp` | 560 × 400 WebP, ≤ 100 KB |
| 46 | `bene-israel` | `MAHd4FzZZo8` | https://www.canva.com/M/MAHd4FzZZo8 | `docs/art/bene-israel.webp` | 560 × 400 WebP, ≤ 100 KB |
| 47 | `birsa-munda-ulgulan` | `MAHd4Od8K2A` | https://www.canva.com/M/MAHd4Od8K2A | `docs/art/birsa-munda-ulgulan.webp` | 560 × 400 WebP, ≤ 100 KB |
| 48 | `santal-hul-1855` | `MAHd4C7t-Cw` | https://www.canva.com/M/MAHd4C7t-Cw | `docs/art/santal-hul-1855.webp` | 560 × 400 WebP, ≤ 100 KB |
| 49 | `ludlul-righteous-sufferer` | `MAHd4LTElmc` | https://www.canva.com/M/MAHd4LTElmc | `docs/art/ludlul-righteous-sufferer.webp` | 560 × 400 WebP, ≤ 100 KB |
| 50 | `ennigaldi-museum` | `MAHd4Krxvkc` | https://www.canva.com/M/MAHd4Krxvkc | `docs/art/ennigaldi-museum.webp` | 560 × 400 WebP, ≤ 100 KB |
| 51 | `xunzi-human-nature` | `MAHd4Oolhro` | https://www.canva.com/M/MAHd4Oolhro | `docs/art/xunzi-human-nature.webp` | 560 × 400 WebP, ≤ 100 KB |
| 52 | `keju-and-the-ics` | `MAHd4MDXAdI` | https://www.canva.com/M/MAHd4MDXAdI | `docs/art/keju-and-the-ics.webp` | 560 × 400 WebP, ≤ 100 KB |
| 53 | `tagore-in-china-1924` | `MAHd4CO6dTQ` | https://www.canva.com/M/MAHd4CO6dTQ | `docs/art/tagore-in-china-1924.webp` | 560 × 400 WebP, ≤ 100 KB |
| 54 | `filial-piety-xiao` | `MAHd4BFDOyE` | https://www.canva.com/M/MAHd4BFDOyE | `docs/art/filial-piety-xiao.webp` | 560 × 400 WebP, ≤ 100 KB |
| 55 | `daodejing-in-sanskrit` | `MAHd4J3i2EU` | https://www.canva.com/M/MAHd4J3i2EU | `docs/art/daodejing-in-sanskrit.webp` | 560 × 400 WebP, ≤ 100 KB |
| 56 | `butterfly-dream` | `MAHd4B6GaYU` | https://www.canva.com/M/MAHd4B6GaYU | `docs/art/butterfly-dream.webp` | 560 × 400 WebP, ≤ 100 KB |
| 57 | `laozi-goes-west` | `MAHd4ErqnQo` | https://www.canva.com/M/MAHd4ErqnQo | `docs/art/laozi-goes-west.webp` | 560 × 400 WebP, ≤ 100 KB |
| 58 | `bogar-and-the-elixir` | `MAHd4J56TLU` | https://www.canva.com/M/MAHd4J56TLU | `docs/art/bogar-and-the-elixir.webp` | 560 × 400 WebP, ≤ 100 KB |
| 59 | `vastu-and-feng-shui` | `MAHd4JAAw-g` | https://www.canva.com/M/MAHd4JAAw-g | `docs/art/vastu-and-feng-shui.webp` | 560 × 400 WebP, ≤ 100 KB |
| 60 | `sarasvati-and-benten` | `MAHd4WEZIX8` | https://www.canva.com/M/MAHd4WEZIX8 | `docs/art/sarasvati-and-benten.webp` | 560 × 400 WebP, ≤ 100 KB |
| 61 | `bodhisena-and-the-great-buddha` | `MAHd4aghNHs` | https://www.canva.com/M/MAHd4aghNHs | `docs/art/bodhisena-and-the-great-buddha.webp` | 560 × 400 WebP, ≤ 100 KB |
| 62 | `ise-and-puri-renewal` | `MAHd4fedsF8` | https://www.canva.com/M/MAHd4fedsF8 | `docs/art/ise-and-puri-renewal.webp` | 560 × 400 WebP, ≤ 100 KB |
| 63 | `radhabinod-pal-and-yasukuni` | `MAHd4ZKff4E` | https://www.canva.com/M/MAHd4ZKff4E | `docs/art/radhabinod-pal-and-yasukuni.webp` | 560 × 400 WebP, ≤ 100 KB |
| 64 | `indian-gods-in-japan` | `MAHd4SC2qnk` | https://www.canva.com/M/MAHd4SC2qnk | `docs/art/indian-gods-in-japan.webp` | 560 × 400 WebP, ≤ 100 KB |
| 65 | `afanasy-nikitin` | `MAHd4dbiIQU` | https://www.canva.com/M/MAHd4dbiIQU | `docs/art/afanasy-nikitin.webp` | 560 × 400 WebP, ≤ 100 KB |
| 66 | `jesus-prayer-and-japa` | `MAHd4aSUKi8` | https://www.canva.com/M/MAHd4aSUKi8 | `docs/art/jesus-prayer-and-japa.webp` | 560 × 400 WebP, ≤ 100 KB |
| 67 | `cosmas-indicopleustes` | not made yet | Canva was cooling down; generate from the alt text below | `docs/art/cosmas-indicopleustes.webp` | 560 × 400 WebP, ≤ 100 KB |
| 68 | `malankara-church-dispute` | not made yet | Canva was cooling down; generate from the alt text below | `docs/art/malankara-church-dispute.webp` | 560 × 400 WebP, ≤ 100 KB |
| 69 | `samye-debate` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/samye-debate.webp` | 560 × 400 WebP, ≤ 100 KB |
| 70 | `atisha-goes-to-tibet` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/atisha-goes-to-tibet.webp` | 560 × 400 WebP, ≤ 100 KB |
| 71 | `rahul-sankrityayan-manuscripts` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/rahul-sankrityayan-manuscripts.webp` | 560 × 400 WebP, ≤ 100 KB |
| 72 | `bodhidharma` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/bodhidharma.webp` | 560 × 400 WebP, ≤ 100 KB |
| 73 | `nalanda-and-borobudur` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/nalanda-and-borobudur.webp` | 560 × 400 WebP, ≤ 100 KB |
| 74 | `dharamsala-1959` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/dharamsala-1959.webp` | 560 × 400 WebP, ≤ 100 KB |
| 75 | `devi-mahatmya` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/devi-mahatmya.webp` | 560 × 400 WebP, ≤ 100 KB |
| 76 | `kamakhya-and-ambubachi` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/kamakhya-and-ambubachi.webp` | 560 × 400 WebP, ≤ 100 KB |
| 77 | `chausath-yogini-temples` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/chausath-yogini-temples.webp` | 560 × 400 WebP, ≤ 100 KB |
| 78 | `ramprasad-sings-to-kali` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/ramprasad-sings-to-kali.webp` | 560 × 400 WebP, ≤ 100 KB |
| 79 | `arthur-avalon-and-tantra` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/arthur-avalon-and-tantra.webp` | 560 × 400 WebP, ≤ 100 KB |
| 80 | `durga-puja-in-kolkata` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/durga-puja-in-kolkata.webp` | 560 × 400 WebP, ≤ 100 KB |
| 81 | `arthashastra-rediscovered` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/arthashastra-rediscovered.webp` | 560 × 400 WebP, ≤ 100 KB |
| 82 | `sushruta-and-the-nose` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/sushruta-and-the-nose.webp` | 560 × 400 WebP, ≤ 100 KB |
| 83 | `jai-singh-and-jantar-mantar` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/jai-singh-and-jantar-mantar.webp` | 560 × 400 WebP, ≤ 100 KB |
| 84 | `kerala-school-infinite-series` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/kerala-school-infinite-series.webp` | 560 × 400 WebP, ≤ 100 KB |
| 85 | `radhanath-sikdar-and-everest` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/radhanath-sikdar-and-everest.webp` | 560 × 400 WebP, ≤ 100 KB |
| 86 | `todar-mal-measures-the-land` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/todar-mal-measures-the-land.webp` | 560 × 400 WebP, ≤ 100 KB |
| 87 | `kalhana-rajatarangini` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/kalhana-rajatarangini.webp` | 560 × 400 WebP, ≤ 100 KB |
| 88 | `rajendra-chola-and-srivijaya` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/rajendra-chola-and-srivijaya.webp` | 560 × 400 WebP, ≤ 100 KB |
| 89 | `somnath-many-voices` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/somnath-many-voices.webp` | 560 × 400 WebP, ≤ 100 KB |
| 90 | `ibn-battuta-in-delhi` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/ibn-battuta-in-delhi.webp` | 560 × 400 WebP, ≤ 100 KB |
| 91 | `rudramadevi-of-warangal` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/rudramadevi-of-warangal.webp` | 560 × 400 WebP, ≤ 100 KB |
| 92 | `vijayanagara-through-foreign-eyes` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/vijayanagara-through-foreign-eyes.webp` | 560 × 400 WebP, ≤ 100 KB |
| 93 | `two-zeros` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/two-zeros.webp` | 560 × 400 WebP, ≤ 100 KB |
| 94 | `popol-vuh` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/popol-vuh.webp` | 560 × 400 WebP, ≤ 100 KB |
| 95 | `nezahualcoyotl-flower-and-song` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/nezahualcoyotl-flower-and-song.webp` | 560 × 400 WebP, ≤ 100 KB |
| 96 | `haudenosaunee-great-law` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/haudenosaunee-great-law.webp` | 560 × 400 WebP, ≤ 100 KB |
| 97 | `why-they-were-called-indians` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/why-they-were-called-indians.webp` | 560 × 400 WebP, ≤ 100 KB |
| 98 | `thoreau-and-the-gita` | not made yet | waiting for Canva's pause to lift; generate from the alt text below | `docs/art/thoreau-and-the-gita.webp` | 560 × 400 WebP, ≤ 100 KB |

## Alt text to use

Also stored in `artwork.json` under `pending`.

- `ptahhotep-and-maat`: A partly unrolled papyrus scroll in hieratic script beside a scribe’s palette and reed pens.
- `muziris-and-the-red-sea`: A large storage jar spilling black peppercorns in a ruined courtyard by the Red Sea.
- `zera-yacob-hatata`: A book of Psalms and a clay pot on a stone ledge in a cave above a highland river valley.
- `akan-person-and-community`: Hand-stamped cloth with a crocodile symbol beside a carved stamp and a bowl of dye.
- `yoruba-ori`: A carved wooden divination tray dusted with powder, a divination chain and palm nuts on a mat.
- `malik-ambar-and-the-siddis`: Sunlight through a carved stone lattice window of intertwined trees in a mosque.
- `guardians-of-the-dead`: A dog sitting at the foot of stone steps by a misty river, an empty ferry boat at the bank.
- `gargi-and-women-philosophers`: An empty assembly ground under a large tree, with a mat, a brass pot and a bow with two arrows on a stone platform.
- `pyrrho-and-the-naked-sages`: A small pig eating calmly on the deck of an ancient ship in a storm.
- `megasthenes-indica`: A long timber palisade wall and gate tower beside a wide river, with a moat in front.
- `plato-myth-of-metals`: Three small ingots of gold, silver and iron on a marble table beside a scroll and a lamp.
- `heliodorus-pillar`: A lone weathered sandstone pillar stained with red paste in a field, a stūpa on the horizon.
- `epictetus-and-the-gita`: A broken clay jug on a stone floor beside a wooden walking stick, a window onto the sea.
- `socrates-and-the-buddha`: A bare stone prison cell with an empty clay cup on a wooden bench and evening light from a high window.
- `biruni-kitab-al-hind`: An astrolabe and an open palm-leaf manuscript on a low wooden desk beside an Arabic notebook, lit by an oil lamp.
- `dara-shikoh-two-seas`: Two rivers of different colours meeting below a riverside pavilion, with an open book on the steps.
- `ibn-sina-floating-man`: A figure floating in an empty pale sky, eyes closed, arms held away from the body.
- `ghazali-and-ibn-rushd-on-cause`: A tuft of raw cotton beside a small oil flame on a dark wooden table.
- `akbar-house-of-worship`: An empty octagonal red sandstone hall with a raised central platform and carpets laid on four sides.
- `ibn-khaldun-muqaddimah`: A rope hanging down the outside of a high stone city wall at dusk, with tents on the plain beyond.
- `sangam-red-earth-and-rain`: Purple kurinji flowers on a misty hillside of red earth, under low rain clouds.
- `tirukkural-seven-words`: A bundle of palm-leaf manuscripts tied with cord on a stone ledge beside a plough.
- `karaikkal-ammaiyar`: A ripe mango on a brass plate in an empty courtyard, with a small oil lamp at dusk.
- `andal-worn-garland`: A garland of tulasi leaves and flowers resting on a temple step beside a small bronze mirror.
- `tukaram-river-and-road`: Bundles of handwritten pages floating on a quiet river at dawn, with a stone ghat on the bank.
- `nammalvar-tamil-veda`: An old tamarind tree with a hollow in its trunk beside a south Indian temple tower.
- `rammohun-roy-and-sati`: An empty riverside ghat in Bengal at dusk, with an open palm-leaf manuscript resting on a stone step.
- `phule-gulamgiri`: A slate and chalk on a swept mud floor beside an open doorway, with a farmer’s plough leaning outside.
- `pandita-ramabai`: Rows of simple sleeping mats in a large airy room, with a stack of books on a wooden stool by the window.
- `narayana-guru-mirror`: A round mirror set in a plain stone shrine beside a river, with a single oil lamp burning before it.
- `tagore-and-gandhi`: A wooden spinning wheel beside a pile of handwritten letters on a veranda, with cracked earth beyond.
- `iqbal-reconstruction`: An open book and an oil lamp on a carpet by a window, a crescent moon over distant domes in the night sky.
- `asura-and-ahura`: A shallow bronze pan of water reflecting a figure in fine robes, set on a stone floor under a lamp.
- `zarathustra-gathas`: A small fire burning in a metal urn on a stone stand, with sandalwood sticks beside it in a dim room.
- `meluhha-ships-to-akkad`: Wooden sailing boats moored at a mud-brick quay on a wide river, with baskets of red stone beads on the bank.
- `gilgamesh-and-manus-flood`: A boat riding grey floodwater towards a mountain peak, with a large fish swimming ahead of it.
- `hammurabi-stele`: A tall black stone pillar with carved writing standing in an empty courtyard in warm evening light.
- `enheduanna-first-author`: A round white stone disk with carved figures lying on a reed mat beside clay tablets.
- `jain-women-and-liberation`: A woman in white robes seated in meditation in a stone temple hall, with a small feather broom beside her.
- `sallekhana-and-the-law`: A rocky granite hill with carved patterns on its surface under a pale evening sky, with a small shrine at the top.
- `towers-of-silence`: A low round stone tower among dense trees on a hillside, with a few birds circling high above it.
- `who-is-a-parsi`: A white muslin shirt and a woollen cord folded on a table beside an old leather-bound legal volume.
- `bhagats-in-the-granth`: A large handwritten book open on a cushion under a canopy, with a weaver’s shuttle and a pair of leather sandals nearby.
- `gurdwara-reform-movement`: A heavy iron key on a ring lying on a marble step beside a pool of water, a gilded dome reflected in it.
- `anand-karaj-and-the-law`: A long saffron scarf laid on a white sheet before a book open on a low wooden stand.
- `bene-israel`: A small whitewashed synagogue among coconut palms near a Konkan beach, with an oil press and a wooden boat on the sand.
- `birsa-munda-ulgulan`: A young man with a bow standing at the edge of a sal forest at dusk, villagers gathered behind him among the trees.
- `santal-hul-1855`: A leafy sal branch passed from hand to hand along a line of villagers walking across red earth toward low hills.
- `ludlul-righteous-sufferer`: A sick man lying on a reed mat in a mud-brick room while a priest with a bowl and a dream-like figure stand over him.
- `ennigaldi-museum`: A row of ancient carved stones and a broken statue on a mud-brick ledge, with a clay drum covered in wedge-shaped writing beside them.
- `xunzi-human-nature`: A craftsman bending a length of warped wood straight against a wooden frame, with scrolls on a low table behind him.
- `keju-and-the-ics`: Long rows of narrow open-fronted brick cells in a walled courtyard, each with a wooden board as a desk and a brush resting on it.
- `tagore-in-china-1924`: An old white-bearded poet in a long robe standing on the deck of a steamer as it approaches a crowded river quay lined with Chinese buildings.
- `filial-piety-xiao`: A young man helping an elderly woman across a courtyard toward a small household altar with incense and fruit.
- `daodejing-in-sanskrit`: A monk and two robed scholars at a low table covered with palm leaves and paper scrolls, one pointing at a single written character.
- `butterfly-dream`: A sleeping man in a loose robe under a tree, with a pale butterfly hovering above his face in soft morning light.
- `laozi-goes-west`: An old man riding an ox through a mountain gateway toward the west, watched by a gatekeeper holding a bundle of bamboo slips.
- `bogar-and-the-elixir`: A South Indian hilltop temple with a carved tower above a long flight of steps at dusk, with an alchemist’s clay vessels and a small furnace in the foreground.
- `vastu-and-feng-shui`: A house plan drawn as a square grid beside a round compass disc with rings, both laid on a table under a window.
- `sarasvati-and-benten`: A goddess in flowing robes playing a lute on a rock beside the sea, a red shrine gate standing in the water behind her.
- `bodhisena-and-the-great-buddha`: A monk on a high wooden scaffold painting the eyes of an enormous bronze Buddha, with a crowd of monks below holding a long cord.
- `ise-and-puri-renewal`: Two identical thatched wooden shrines side by side, one fresh and pale, one weathered grey, among tall cedar trees.
- `radhabinod-pal-and-yasukuni`: An elderly Indian judge in a dark suit seated at a long tribunal bench with stacks of papers, in a wood-panelled hall.
- `indian-gods-in-japan`: A small Japanese temple altar heaped with white daikon radishes and red bean buns, lit by lanterns.
- `afanasy-nikitin`: A weary merchant in a fur cap leading a horse along a dusty Deccan road, with a domed city on the horizon.
- `jesus-prayer-and-japa`: Two hands passing through prayer beads, one holding a knotted black woollen cord and the other a string of wooden beads, against a plain wall.
- `cosmas-indicopleustes`: A merchant ship with a square sail approaching a palm-lined coast where pepper vines climb tall trees.
- `malankara-church-dispute`: A crowd of people holding long ropes tied to a tall stone cross that leans before a whitewashed church.
- `samye-debate`: Two monks seated facing each other in a courtyard before a Tibetan temple, one in Indian robes and one in Chinese robes, with a king on a raised seat between them.
- `atisha-goes-to-tibet`: An elderly monk on a pony led by a small party up a stony Himalayan pass, prayer flags on a cairn behind him.
- `rahul-sankrityayan-manuscripts`: A man in a thick coat copying from a stack of long palm-leaf manuscripts by lamplight in a dim Tibetan monastery library.
- `bodhidharma`: A bearded monk in a red robe seated cross-legged facing a bare cave wall, seen from behind.
- `nalanda-and-borobudur`: A copper plate with a seal in the foreground, and behind it a stepped stone temple with bell-shaped stupas rising from green hills.
- `dharamsala-1959`: Prayer flags and a small temple on a forested Himalayan hillside, with snow peaks behind and a few monks in maroon robes on a path.
- `devi-mahatmya`: A ten-armed goddess on a lion striking a buffalo demon, painted in the style of a folk scroll in reds and ochres.
- `kamakhya-and-ambubachi`: A beehive-shaped temple dome on a green hill in monsoon rain, with pilgrims under umbrellas on the steps below.
- `chausath-yogini-temples`: A small round roofless stone temple seen from above, with dark goddess figures in niches around its inner wall.
- `ramprasad-sings-to-kali`: An open account book on a wooden desk, its pages filled with lines of handwritten verse, beside an oil lamp and a hibiscus flower.
- `arthur-avalon-and-tantra`: A judge’s wig and an open Sanskrit manuscript with a diagram of lotus centres along a spine, on a desk by a window.
- `durga-puja-in-kolkata`: A clay image of a ten-armed goddess being carried down river steps toward the water at dusk, with drummers and a crowd.
- `arthashastra-rediscovered`: A librarian’s hands untying a bundle of palm-leaf manuscripts on a wooden table in a high-ceilinged library.
- `sushruta-and-the-nose`: A tray of slender old surgical instruments of iron beside a palm leaf and a bowl of herbs.
- `jai-singh-and-jantar-mantar`: Giant geometric stone instruments in ochre and white under a blue sky, with the shadow of a tall triangular sundial.
- `kerala-school-infinite-series`: A palm-leaf manuscript with columns of numerals beside a drawing of a circle divided into many thin slices, on a veranda in the rain.
- `radhanath-sikdar-and-everest`: A brass theodolite on a tripod on a hill station ridge, with a distant line of snow peaks under a clear sky.
- `todar-mal-measures-the-land`: Men stretching a measuring line of bamboo rods joined by iron rings across a green wheat field, with a clerk writing on a board.
- `kalhana-rajatarangini`: An old Kashmiri scholar writing on birch bark by a window overlooking a lake and snowy mountains.
- `rajendra-chola-and-srivijaya`: A fleet of wooden sailing ships with square sails crossing a calm sea at dawn, a palm-lined coast far behind.
- `somnath-many-voices`: A stone temple on a seashore at sunset, its tall spire reflected in wet sand as waves come in.
- `ibn-battuta-in-delhi`: A traveller in a turban and robe on horseback arriving at a great walled city gate with a tall minaret beyond.
- `rudramadevi-of-warangal`: A great carved stone gateway standing alone in a green field under a cloudy sky.
- `vijayanagara-through-foreign-eyes`: Ruined stone temples and pillared halls among huge granite boulders beside a river, in warm evening light.
- `two-zeros`: A carved stone Maya stela with bar-and-dot numbers and a shell sign, beside a palm leaf showing a small circle for zero.
- `popol-vuh`: Young maize plants in a highland field at dawn, with a ball court of stone in the mist behind them.
- `nezahualcoyotl-flower-and-song`: Bright flowers floating on still lake water in front of distant volcanoes, with a drum resting on the bank.
- `haudenosaunee-great-law`: A tall white pine on a lakeshore under a clear sky, with a belt of purple and white shell beads laid on a log beneath it.
- `why-they-were-called-indians`: Three wooden sailing ships anchored off a white beach with palm trees, seen from the shore at morning.
- `thoreau-and-the-gita`: A small wooden cabin beside a frozen pond in winter, with blocks of cut ice stacked on the shore.
