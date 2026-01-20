import { NextRequest, NextResponse } from "next/server";
import { getTopAnime } from "@/core/use-cases/anime/getTopAnime";
import { animeRepo } from "@/lib/di/container";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");

  try {
    const data = await getTopAnime(animeRepo, page, limit);
    return NextResponse.json(data, {
      status: 200,
      headers: {
        // Cache for 10 minutes (600s), swr for 1 min
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=59",
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
  }
}
