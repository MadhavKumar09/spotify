import { albums, playlists } from "@/lib/data";
import AlbumArtwork from "@/components/album-artwork";
import Link from "next/link";

export default function DashboardPage() {
  // This could be dynamic based on time
  const greeting = "Good Afternoon"; 
  const featuredPlaylists = playlists.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">{greeting}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
          {featuredPlaylists.map((playlist) => (
            <Link key={playlist.id} href={`/dashboard/playlist/${playlist.id}`} className="group flex items-center bg-accent/30 hover:bg-accent/50 transition-colors rounded-md overflow-hidden">
                <AlbumArtwork item={playlist} type="playlist" size="sm" />
                <span className="font-semibold px-4">{playlist.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold font-headline">Made For You</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
          {albums.map((album) => (
            <AlbumArtwork key={album.id} item={album} type="album" />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold font-headline">Recently Played</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
          {playlists.slice().reverse().map((playlist) => (
             <AlbumArtwork key={playlist.id} item={playlist} type="playlist" />
          ))}
        </div>
      </div>
    </div>
  );
}
