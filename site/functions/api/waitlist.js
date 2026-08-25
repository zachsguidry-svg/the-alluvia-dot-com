// ALLUVIA waitlist endpoint: POST stores an entry in D1.
export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const name = (data.name || '').toString().slice(0, 200).trim();
    const email = (data.email || '').toString().slice(0, 254).trim();
    const who = (data.who || '').toString().slice(0, 500).trim();
    const thoughts = (data.thoughts || '').toString().slice(0, 5000).trim();

    if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return json({ ok: false, error: 'A name and a valid email are required.' }, 400);
    }

    await context.env.DB.prepare(
      'INSERT INTO entries (name, email, who, thoughts, created_at) VALUES (?1, ?2, ?3, ?4, ?5)'
    ).bind(name, email, who, thoughts, new Date().toISOString()).run();

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: 'Could not save your entry.' }, 500);
  }
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
