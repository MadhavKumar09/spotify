import { getPlaylistById } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/images";
import Image from "next/image";
import { notFound } from "next/navigation";
import SongList from "@/components/song-list";

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = getPlaylistById(params.id);

  if (!playlist) {
    notFound();
  }

  const image = getPlaceholderImage(playlist.coverArtUrl);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-end gap-8">
        {image && (
          <Image
            src={image.imageUrl}
            alt={playlist.name}
            width={250}
            height={250}
            className="rounded-lg shadow-lg w-48 h-48 md:w-64 md:h-64 object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
        )}
        <div className="flex-1 space-y-2">
          <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Playlist</p>
          <h1 className="text-5xl md:text-7xl font-black font-headline break-words">{playlist.name}</h1>
          <p className="text-muted-foreground">{playlist.description}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-bold text-foreground">SoundWave User</span>
            <span>&bull;</span>
            <span>{playlist.songs.length} songs</span>
          </div>
        </div>
      </div>
      
      <SongList songs={playlist.songs} />
    </div>
  );
}
