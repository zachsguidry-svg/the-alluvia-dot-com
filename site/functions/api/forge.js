// ALLUVIA story forge: POST {story, name?, refine?, previous?} -> {line, inscription, chapter, id}
// v1 scribe runs on Workers AI (no external keys). Swap MODEL or the run() call for the Claude API later.

const MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

const SCRIBE = `You are the Scribe of ALLUVIA, a house that fires family stories into clay tablets that last five thousand years. A person has told you a life story. Distill it into its tablet forms.

Your voice: reverent, plain, and concrete. Short declarative sentences. No cliches, no greeting-card language, no "journey" or "chapter of life" phrases. Keep the teller's own striking words and names wherever they appear. If the story is told in first person, keep first person; otherwise write in third person. Never invent facts that are not in the story. Never use em-dashes.

Return ONLY a JSON object, no markdown fences, with exactly these keys:
"line": the whole life in one sentence of at most 20 words, worthy of being carved above a door.
"inscription": the story distilled to 60-110 words, the form carved by hand into a clay tablet.
"chapter": the story distilled to 220-320 words, the form fired into the family's display tablet.`;

export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const story = (data.story || '').toString().slice(0, 20000).trim();
    const name = (data.name || '').toString().slice(0, 200).trim();
    const refine = (data.refine || '').toString().slice(0, 1000).trim();
    const previous = data.previous && typeof data.previous === 'object' ? data.previous : null;

    if (story.length < 40) {
      return json({ ok: false, error: 'Tell a little more of the story first (a few sentences at least).' }, 400);
    }

    const messages = [{ role: 'system', content: SCRIBE }];
    let user = 'THE STORY AS TOLD:\n\n' + story;
    if (previous && refine) {
      user += '\n\nYOUR PREVIOUS FORGING:\n' + JSON.stringify(previous) +
        '\n\nTHE FAMILY ASKS FOR THIS CHANGE, honor it while keeping everything else true:\n' + refine;
    }
    messages.push({ role: 'user', content: user });

    const result = await context.env.AI.run(MODEL, { messages, max_tokens: 1200, temperature: 0.6 });

    // Workers AI models answer in different shapes: a plain string, {response: string},
    // {response: object} (JSON mode), or OpenAI-style {choices:[{message:{content}}]}.
    let forged = null;
    if (typeof result === 'string') forged = parseForged(result);
    else if (result && typeof result.response === 'string') forged = parseForged(result.response);
    else if (result && result.response && typeof result.response === 'object') forged = validateForged(result.response);
    else if (result && result.choices && result.choices[0]) forged = parseForged(String(result.choices[0].message && result.choices[0].message.content || ''));
    if (!forged) {
      return json({ ok: false, error: 'The kiln faltered. Try forging again.' }, 502);
    }

    let id = null;
    try {
      const ins = await context.env.DB.prepare(
        'INSERT INTO forge_stories (name, story, line, inscription, chapter, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
      ).bind(name || null, story, forged.line, forged.inscription, forged.chapter, new Date().toISOString()).run();
      id = ins.meta && ins.meta.last_row_id ? ins.meta.last_row_id : null;
    } catch (e) {}

    return json({ ok: true, id, ...forged });
  } catch (err) {
    return json({ ok: false, error: 'The kiln faltered. Try forging again.' }, 500);
  }
}

function parseForged(raw) {
  let text = String(raw || '').replace(/^```(json)?/m, '').replace(/```\s*$/m, '').trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1) return null;
  try {
    return validateForged(JSON.parse(text.slice(start, end + 1)));
  } catch (e) {
    return null;
  }
}

function validateForged(obj) {
  if (!obj || !obj.line || !obj.inscription || !obj.chapter) return null;
  return {
    line: String(obj.line).slice(0, 400),
    inscription: String(obj.inscription).slice(0, 1500),
    chapter: String(obj.chapter).slice(0, 4000),
  };
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
