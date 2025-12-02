import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import Image from "next/image";

const categories = [
  { name: "Music", color: "bg-chart-1", image: "https://picsum.photos/seed/music/100/100", hint: "music stage" },
  { name: "Podcasts", color: "bg-chart-2", image: "https://picsum.photos/seed/podcast/100/100", hint: "microphone audio" },
  { name: "Live Events", color: "bg-chart-3", image: "https://picsum.photos/seed/live/100/100", hint: "concert crowd" },
  { name: "Made For You", color: "bg-chart-4", image: "https://picsum.photos/seed/foryou/100/100", hint: "abstract art" },
  { name: "New Releases", color: "bg-chart-5", image: "https://picsum.photos/seed/new/100/100", hint: "vinyl record" },
  { name: "Charts", color: "bg-primary", image: "https://picsum.photos/seed/charts/100/100", hint: "graph chart" },
];

export default function SearchPage() {
  return (
    <div className="space-y-8">
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="What do you want to listen to?"
          className="pl-12 text-lg h-14"
        />
      </div>
      <div>
        <h2 className="text-2xl font-bold font-headline">Browse all</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
          {categories.map((category) => (
            <div key={category.name} className={`relative aspect-square rounded-lg p-4 font-bold text-xl overflow-hidden ${category.color}`}>
              <span className="relative z-10">{category.name}</span>
              <Image 
                src={category.image} 
                alt={category.name} 
                width={100}
                height={100}
                data-ai-hint={category.hint}
                className="absolute right-0 bottom-0 h-24 w-24 -rotate-[30deg] translate-x-4 translate-y-2 object-cover" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
