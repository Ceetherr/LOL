export async function POST(request) {
  const { code } = await request.json();
  if (typeof code !== 'string' || code.length > 20000) {
    return Response.json({ Errors: 'invalid code' }, { status: 400 });
  }
  const res = await fetch('https://play.golang.org/compile', {
    method: 'POST',
    body: new URLSearchParams({ version: '2', body: code, withVet: 'true' }),
  });
  if (!res.ok) {
    return Response.json({ Errors: 'playground unavailable' }, { status: 502 });
  }
  return Response.json(await res.json());
}
