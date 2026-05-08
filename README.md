# Zavarovanje Skornšek — Vercel verzija

## Kaj je vključeno
- `index.html` — spletna stran
- `api/chat.js` — backend za AI asistenta
- `package.json` — odvisnosti za Vercel
- `data/pogoji-links.json` — seznam PDF pogojev
- `scripts/build-knowledge.js` — priprava za kasnejšo bazo znanja

## Kako objaviš
1. Odzipaj mapo.
2. Vse datoteke naloži v GitHub repozitorij.
3. Vercel naj importira ta repozitorij.
4. V Vercel Settings → Environment Variables dodaj:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` = `gpt-4.1-mini`
5. Redeploy.

Pomembno: API ključa nikoli ne daj v HTML.
