import { NextRequest, NextResponse } from "next/server";
import { searchAnime } from "@/core/use-cases/anime/searchAnime";
import { animeRepo } from "@/lib/di/container";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");

  if (!q) {
      return NextResponse.json([], { status: 200 });
  }

  try {
    const data = await searchAnime(animeRepo, q, page, limit);
    return NextResponse.json(data, {
      status: 200,
      headers: {
        // Search results cache shorter (1 min)
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
  }
}
