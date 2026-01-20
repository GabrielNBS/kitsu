"use client";

import { useTopAnime } from "@/hooks/useTopAnime";
import { ErrorState } from "@/ui/components/ErrorState";

export default function Home() {
  const { data: animeList, isLoading, error, refetch } = useTopAnime();

  if (isLoading) return <div className="p-8 text-kitsu-white">Loading Kitsu...</div>;
  if (error) return (
    <div className="p-8">
      <ErrorState 
        message={error.message} 
        onRetry={() => refetch()} 
      />
    </div>
  );

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-kitsu-red">Top Anime</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {animeList?.map((anime) => (
          <div key={anime.id} className="bg-kitsu-gray-1 p-4 rounded-[var(--radius-kitsu)] hover:ring-2 hover:ring-kitsu-purple transition-all">
            <div className="relative aspect-[2/3] mb-3 overflow-hidden rounded-md">
                <img 
                    src={anime.imageUrl} 
                    alt={anime.title} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" 
                />
            </div>
            <h2 className="font-bold text-sm truncate text-kitsu-white" title={anime.title}>{anime.title}</h2>
            <div className="flex items-center gap-2 mt-2 text-xs text-kitsu-gray-2">
                <span>{anime.year || "N/A"}</span>
                <span>•</span>
                <span className="text-kitsu-purple font-bold">{anime.score || "?"} ★</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
