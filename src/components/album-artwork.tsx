'use client';
import Image from "next/image";
import Link from "next/link";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import type { Album, Playlist } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/images";
import { Play } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AlbumArtworkProps {
  item: Album | Playlist;
  type: "album" | "playlist";
  size?: 'sm' | 'default';
  className?: string;
}

export default function AlbumArtwork({ item, type, size = 'default', className }: AlbumArtworkProps) {
  const { playSong } = useMusicPlayer();
  const image = getPlaceholderImage(item.coverArtUrl);

  function handlePlay(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (item.songs.length > 0) {
      playSong(item.songs[0]);
    }
  }

  if (size === 'sm') {
    return (
      <div className={cn(className)}>
        {image && (
          <Image
            src={image.imageUrl}
            alt={item.name}
            width={80}
            height={80}
            className="aspect-square object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
      </div>
    )
  }

  return (
    <div className={cn("group relative", className)}>
      <Card className="overflow-hidden transition-all hover:bg-accent/20">
        <Link href={`/dashboard/${type}/${item.id}`}>
          <CardContent className="p-0">
            {image && (
              <Image
                src={image.imageUrl}
                alt={item.name}
                width={300}
                height={300}
                className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            )}
          </CardContent>
        </Link>
        <CardFooter className="flex-col items-start p-4">
          <p className="font-semibold truncate w-full">{item.name}</p>
          <p className="text-sm text-muted-foreground truncate w-full">
            {type === 'album' ? (item as Album).artist : item.description}
          </p>
        </CardFooter>
      </Card>
      <button
        onClick={handlePlay}
        className="absolute bottom-24 right-4 z-10 flex h-12 w-12 items-center justify-center translate-y-2 rounded-full bg-primary text-primary-foreground shadow-lg opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"
        aria-label={`Play ${item.name}`}
      >
        <Play className="h-6 w-6 fill-current ml-0.5" />
      </button>
    </div>
  );
}
