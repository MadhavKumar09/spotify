'use client';
import Image from 'next/image';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { getPlaceholderImage } from '@/lib/images';
import { Skeleton } from './ui/skeleton';

export default function MusicPlayer() {
  const { currentSong, isPlaying, togglePlay } = useMusicPlayer();

  if (!currentSong) {
    return (
      <div className="h-24 border-t bg-background/95 p-4">
        <div className="grid h-full grid-cols-12 items-center gap-4">
          <div className="col-span-3 flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="col-span-6 flex flex-col items-center justify-center">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-2 w-full mt-2" />
          </div>
          <div className="col-span-3 flex justify-end">
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </div>
    )
  }
  
  const albumArt = getPlaceholderImage(currentSong.albumArtUrl);

  return (
    <div className="border-t bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid h-24 grid-cols-3 items-center gap-4">
          <div className="flex items-center gap-4">
            {albumArt && (
              <Image
                src={albumArt.imageUrl}
                alt={currentSong.album}
                width={56}
                height={56}
                className="rounded-md"
                data-ai-hint={albumArt.imageHint}
              />
            )}
            <div>
              <p className="font-semibold truncate">{currentSong.title}</p>
              <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <SkipBack className="h-5 w-5" />
              </Button>
              <Button variant="default" size="icon" className="h-12 w-12 rounded-full" onClick={togglePlay}>
                {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-0.5" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <SkipForward className="h-5 w-5" />
              </Button>
            </div>
            <div className="w-full max-w-md flex items-center gap-2 mt-1 text-xs text-muted-foreground">
              <span>0:33</span>
              <Progress value={33} className="h-1 w-full" />
              <span>{currentSong.duration}</span>
            </div>
          </div>

          <div className="flex justify-end items-center gap-2">
            <Volume2 className="h-5 w-5 text-muted-foreground" />
            <Progress value={70} className="h-1 w-24" />
          </div>
        </div>
      </div>
    </div>
  );
}
