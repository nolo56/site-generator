export class LLMService {
  private apiKey: string = import.meta.env.VITE_OPENAI_API_KEY;
  private apiUrl = "https://api.openai.com/v1/chat/completions";

  async generateResponse(
    messages: { role: string; content: string }[]
  ): Promise<{ text: string; html?: string; css?: string }> {
    // Ajout d'un message système pour forcer le format HTML+CSS
    const systemPrompt = {
      role: "system",
      content:
        "Si besoin, commence par me poser des questions pour préciser le besoin. Réponds uniquement avec du code HTML complet, incluant le CSS dans une balise <style>. N’ajoute aucun texte explicatif.",
    };
    const fullMessages = [systemPrompt, ...messages];

    const response = await fetch(this.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: fullMessages,
        temperature: 0.7,
      }),
    });
    if (!response.ok) throw new Error("Erreur LLM");
    const data = await response.json();
    const text = data.choices[0].message.content;

    // Extraction naïve du HTML et CSS depuis la réponse du LLM
    const htmlMatch = text.match(/<html[\s\S]*<\/html>/i);
    const cssMatch = text.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    return {
      text: htmlMatch ? 'page générée' : text,
      html: htmlMatch ? htmlMatch[0] : "",
      css: cssMatch ? cssMatch[1] : "",
    };
  }
}