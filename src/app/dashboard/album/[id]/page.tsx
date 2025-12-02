import { getAlbumById } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/images";
import Image from "next/image";
import { notFound } from "next/navigation";
import SongList from "@/components/song-list";

export default function AlbumPage({ params }: { params: { id:string } }) {
  const album = getAlbumById(params.id);

  if (!album) {
    notFound();
  }

  const image = getPlaceholderImage(album.coverArtUrl);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-end gap-8">
        {image && (
          <Image
            src={image.imageUrl}
            alt={album.name}
            width={250}
            height={250}
            className="rounded-lg shadow-lg w-48 h-48 md:w-64 md:h-64 object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
        )}
        <div className="flex-1 space-y-2">
          <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Album</p>
          <h1 className="text-5xl md:text-7xl font-black font-headline break-words">{album.name}</h1>
          <div className="flex items-center gap-2 text-sm">
            <p className="font-bold text-foreground">{album.artist}</p>
            <span>&bull;</span>
            <span className="text-muted-foreground">{album.songs.length} songs</span>
          </div>
        </div>
      </div>
      
      <SongList songs={album.songs} />
    </div>
  );
}
