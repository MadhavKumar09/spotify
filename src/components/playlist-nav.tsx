'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Playlist } from '@/lib/data';
import { ListMusic, PlusCircle } from 'lucide-react';
import { 
  SidebarGroup, 
  SidebarGroupLabel, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarGroupAction,
  SidebarSeparator
} from '@/components/ui/sidebar';

interface PlaylistNavProps {
  playlists: Playlist[];
}

export default function PlaylistNav({ playlists }: PlaylistNavProps) {
  const pathname = usePathname();

  return (
    <>
      <SidebarSeparator />
      <SidebarGroup>
        <SidebarGroupLabel className="flex items-center">
          <ListMusic className="mr-2" />
          <span>Playlists</span>
        </SidebarGroupLabel>
        <SidebarGroupAction>
          <PlusCircle />
          <span className="sr-only">New Playlist</span>
        </SidebarGroupAction>
        <SidebarGroupContent>
          <SidebarMenu>
            {playlists.map((playlist) => (
              <SidebarMenuItem key={playlist.id}>
                <SidebarMenuButton asChild isActive={pathname === `/dashboard/playlist/${playlist.id}`} size="sm" variant="default" className="w-full justify-start">
                  <Link href={`/dashboard/playlist/${playlist.id}`}>
                    <span className="truncate">{playlist.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );
}
