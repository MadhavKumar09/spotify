'use client';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import type { Song } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/images';
import { Clock, Play } from 'lucide-react';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface SongListProps {
  songs: Song[];
}

export default function SongList({ songs }: SongListProps) {
  const { playSong, currentSong } = useMusicPlayer();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12 text-center">#</TableHead>
          <TableHead>Title</TableHead>
          <TableHead className="hidden md:table-cell">Album</TableHead>
          <TableHead className="text-right"><Clock className="h-4 w-4 inline-block" /></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {songs.map((song, index) => {
          const image = getPlaceholderImage(song.albumArtUrl);
          const isActive = currentSong?.id === song.id;
          return (
            <TableRow 
              key={song.id} 
              className="group cursor-pointer"
              onClick={() => playSong(song)}
              data-state={isActive ? 'selected' : 'unselected'}
            >
              <TableCell className="text-center text-muted-foreground">
                <div className="relative h-10 flex items-center justify-center">
                  <span className={cn("group-hover:hidden", isActive && "text-primary")}>{index + 1}</span>
                  <Play className={cn("hidden group-hover:block h-5 w-5 fill-current", isActive ? "block text-primary" : "text-foreground")} />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={song.album}
                      width={40}
                      height={40}
                      className="rounded"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <p className={cn("font-medium", isActive && "text-primary")}>{song.title}</p>
                    <p className="text-sm text-muted-foreground">{song.artist}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">{song.album}</TableCell>
              <TableCell className="text-right text-muted-foreground">{song.duration}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
