import { albums, playlists } from "@/lib/data";
import AlbumArtwork from "@/components/album-artwork";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LibraryPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold font-headline">Your Library</h1>
      <Tabs defaultValue="playlists">
        <TabsList>
          <TabsTrigger value="playlists">Playlists</TabsTrigger>
          <TabsTrigger value="albums">Albums</TabsTrigger>
          <TabsTrigger value="artists">Artists</TabsTrigger>
        </TabsList>
        <TabsContent value="playlists" className="mt-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {playlists.map((playlist) => (
              <AlbumArtwork key={playlist.id} item={playlist} type="playlist" />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="albums" className="mt-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {albums.map((album) => (
              <AlbumArtwork key={album.id} item={album} type="album" />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="artists" className="mt-6">
          <p className="text-muted-foreground">Artists view is not implemented yet.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
