// Статический ответ нужен для output: 'export' (GitHub Pages).
export const dynamic = "force-static";

// Healthcheck для проверки, что сайт отвечает.
// На GitHub Pages сервера и базы данных нет, поэтому проверка подключения
// к PostgreSQL здесь не выполняется — возвращается статичный ответ.
export async function GET() {
  return Response.json({ ok: true });
}
