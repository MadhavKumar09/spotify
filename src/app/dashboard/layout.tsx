import React from 'react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarTrigger } from '@/components/ui/sidebar';
import { Music2 } from 'lucide-react';
import MainNav from '@/components/main-nav';
import UserNav from '@/components/user-nav';
import MusicPlayer from '@/components/music-player';
import { MusicPlayerProvider } from '@/context/MusicPlayerContext';
import { playlists } from '@/lib/data';
import PlaylistNav from '@/components/playlist-nav';

export default function DashboardLayout({ children }: { children: React.ReactNode; }) {
  return (
    <MusicPlayerProvider>
      <SidebarProvider>
        <div className="grid h-screen w-full" style={{ gridTemplateRows: '1fr auto' }}>
          <div className="flex overflow-hidden">
            <Sidebar className="border-r" collapsible="icon">
              <SidebarHeader>
                <div className="flex h-16 items-center gap-2 px-4">
                  <Music2 className="h-6 w-6 text-primary" />
                  <span className="text-xl font-semibold group-data-[collapsible=icon]:hidden">SoundWave</span>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <MainNav />
                <PlaylistNav playlists={playlists} />
              </SidebarContent>
            </Sidebar>
            <div className="flex flex-1 flex-col overflow-hidden">
              <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background/80 px-6 backdrop-blur-sm md:justify-end">
                <SidebarTrigger className="md:hidden" />
                <UserNav />
              </header>
              <main className="flex-1 overflow-y-auto p-6">{children}</main>
            </div>
          </div>
          <MusicPlayer />
        </div>
      </SidebarProvider>
    </MusicPlayerProvider>
  );
}
