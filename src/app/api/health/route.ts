export const dynamic = 'force-dynamic';

/**
 * Coolify sayt ishga tushganini shu yerdan biladi.
 * Baza ataylab tekshirilmaydi: u qisqa uzilsa, sayt trafikdan chiqarilmasin.
 */
export function GET() {
  return Response.json({ ok: true });
}
