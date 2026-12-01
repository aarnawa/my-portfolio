import { connection } from "next/server";
import { getAdventCalendar, resolveNow } from "@/lib/advent";

// GET /api/advent: the calendar as JSON. Locked doors only say when they open.
export async function GET(request: Request) {
  await connection();
  const asOf = new URL(request.url).searchParams.get("asOf") ?? undefined;
  const calendar = getAdventCalendar(resolveNow(asOf));
  return Response.json(calendar, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
  });
}
