export type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  albumArtUrl: string;
};

export type Playlist = {
  id: string;
  name: string;
  description: string;
  songs: Song[];
  coverArtUrl: string;
};

export type Album = {
  id: string;
  name: string;
  artist: string;
  songs: Song[];
  coverArtUrl: string;
};

export const allSongs: Song[] = [
  { id: 1, title: 'Cosmic Drift', artist: 'Galaxy Runners', album: 'Starlight', duration: '3:45', albumArtUrl: 'cosmic-drift' },
  { id: 2, title: 'Neon Pulse', artist: 'Galaxy Runners', album: 'Starlight', duration: '4:12', albumArtUrl: 'cosmic-drift' },
  { id: 3, title: 'Quantum Leap', artist: 'Galaxy Runners', album: 'Starlight', duration: '2:58', albumArtUrl: 'cosmic-drift' },
  { id: 4, title: 'City Lights', artist: 'Urban Groove', album: 'Metropolis', duration: '3:30', albumArtUrl: 'city-lights' },
  { id: 5, title: 'Midnight Drive', artist: 'Urban Groove', album: 'Metropolis', duration: '4:05', albumArtUrl: 'city-lights' },
  { id: 6, title: 'Ocean Whisper', artist: 'Deep Blue', album: 'Tides', duration: '5:10', albumArtUrl: 'ocean-whisper' },
  { id: 7, title: 'Coral Dreams', artist: 'Deep Blue', album: 'Tides', duration: '3:50', albumArtUrl: 'ocean-whisper' },
  { id: 8, title: 'Lost at Sea', artist: 'Deep Blue', album: 'Tides', duration: '4:20', albumArtUrl: 'ocean-whisper' },
  { id: 9, title: 'Forest Awakening', artist: 'Verdant', album: 'Echoes of Green', duration: '4:15', albumArtUrl: 'forest-awakening' },
  { id: 10, title: 'Sunken Temple', artist: 'Verdant', album: 'Echoes of Green', duration: '3:55', albumArtUrl: 'forest-awakening' },
  { id: 11, title: 'Solar Flare', artist: 'Sunbeam', album: 'Daybreak', duration: '3:21', albumArtUrl: 'solar-flare' },
  { id: 12, title: 'Morning Dew', artist: 'Sunbeam', album: 'Daybreak', duration: '2:54', albumArtUrl: 'solar-flare' },
];

export const albums: Album[] = [
  { id: 'starlight', name: 'Starlight', artist: 'Galaxy Runners', songs: allSongs.filter(s => s.album === 'Starlight'), coverArtUrl: 'cosmic-drift' },
  { id: 'metropolis', name: 'Metropolis', artist: 'Urban Groove', songs: allSongs.filter(s => s.album === 'Metropolis'), coverArtUrl: 'city-lights' },
  { id: 'tides', name: 'Tides', artist: 'Deep Blue', songs: allSongs.filter(s => s.album === 'Tides'), coverArtUrl: 'ocean-whisper' },
  { id: 'echoes-of-green', name: 'Echoes of Green', artist: 'Verdant', songs: allSongs.filter(s => s.album === 'Echoes of Green'), coverArtUrl: 'forest-awakening' },
  { id: 'daybreak', name: 'Daybreak', artist: 'Sunbeam', songs: allSongs.filter(s => s.album === 'Daybreak'), coverArtUrl: 'solar-flare' },
];

export const playlists: Playlist[] = [
  { id: 'chill-mix', name: 'Chill Mix', description: 'Relax and unwind with these mellow tracks.', songs: [allSongs[5], allSongs[6], allSongs[8], allSongs[11]], coverArtUrl: 'ocean-whisper' },
  { id: 'focus-flow', name: 'Focus Flow', description: 'Instrumental tracks to help you concentrate.', songs: [allSongs[0], allSongs[2], allSongs[4], allSongs[9]], coverArtUrl: 'forest-awakening' },
  { id: 'late-night-vibes', name: 'Late Night Vibes', description: 'Moody tracks for the night owls.', songs: [allSongs[1], allSongs[4], allSongs[7]], coverArtUrl: 'city-lights' },
];

export function getPlaylistById(id: string): Playlist | undefined {
  return playlists.find(p => p.id === id);
}

export function getAlbumById(id: string): Album | undefined {
  return albums.find(a => a.id === id);
}
