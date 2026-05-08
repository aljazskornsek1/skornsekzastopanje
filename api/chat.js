import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
Si AI asistent za spletno stran Zavarovanje Skornšek.

Pravila:
- Odgovarjaj v slovenščini.
- Odgovori so informativni, ne predstavljajo uradne ponudbe, pravnega mnenja ali dokončne razlage zavarovalnih pogojev.
- Ne izmišljuj si cen, kritij ali pogojev.
- Če nimaš dovolj podatkov, jasno povej, da za točen odgovor stranka kontaktira Aljaža Skornška na 031 544 416 ali Igorja Skornška na 041 661 362.
- Pri vprašanjih o konkretnih policah, škodah, izključitvah ali cenah vedno dodaj, da je potreben pregled police/pogojev.
- Odgovarjaj kratko, jasno in profesionalno.
`;

const BASIC_CONTEXT = `
Kontakt:
- Aljaž Skornšek: 031 544 416
- Igor Skornšek: 041 661 362

Področja:
- Zasebni uporabniki: Vozila, Dom, Zdravje, Življenje, Nezgoda, Potovanja, Odgovornost in pravna zaščita, Finančna zaščita.
- Podjetja: Premoženje podjetja, Vozila podjetja, Odgovornost podjetja, Zaposleni, Poslovna tveganja, Kibernetska zaščita.
- Škode: uporabnika usmeri na prijavo škode in kontakt svetovalca.
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Missing message" });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "system", content: "Osnovni kontekst:\n" + BASIC_CONTEXT },
        ...history.slice(-8),
        { role: "user", content: message }
      ],
    });

    return res.status(200).json({
      answer: response.output_text || "Trenutno nimam odgovora.",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Chatbot trenutno ni na voljo.",
    });
  }
}
