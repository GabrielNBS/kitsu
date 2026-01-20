import { NextRequest, NextResponse } from "next/server";
import { getAnimeCharacters } from "@/core/use-cases/anime/getAnimeCharacters";
import { animeRepo } from "@/lib/di/container";

export async function GET(
  request: NextRequest,
   { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);

  if (isNaN(id)) {
      return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  try {
    const data = await getAnimeCharacters(animeRepo, id);
    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=300",
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
  }
}
