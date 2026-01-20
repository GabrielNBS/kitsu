import { NextRequest, NextResponse } from "next/server";
import { getAnimeDetails } from "@/core/use-cases/anime/getAnimeDetails";
import { animeRepo } from "@/lib/di/container";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // await params in Next.js 15+ (Next 15 is current stable, assuming project is current)
  // package.json showed next 16.1.1! So params must be awaited.
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);

  if (isNaN(id)) {
      return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  try {
    const data = await getAnimeDetails(animeRepo, id);
    return NextResponse.json(data, {
      status: 200,
      headers: {
        // Details cache longer (6 hours = 21600s)
        "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=300",
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
  }
}
