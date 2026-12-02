import { AccessToken } from 'livekit-server-sdk';

// Next.js App Router route scaffold. It must be mounted behind the existing
// session middleware before issuing a token in production.
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!process.env.LIVEKIT_URL || !process.env.LIVEKIT_API_KEY || !process.env.LIVEKIT_API_SECRET) {
    return Response.json({ error: 'LiveKit setup required' }, { status: 503 });
  }
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const identity = String(body.identity || 'authenticated-user');
  const token = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, { identity });
  token.addGrant({ roomJoin: true, room: `private-call-${id}`, canPublish: true, canSubscribe: true });
  return Response.json({ url: process.env.LIVEKIT_URL, token: await token.toJwt() });
}
