import { genres } from "@/data/books";

interface GenreFilterProps {
  selected: string;
  onChange: (genre: string) => void;
}

export default function GenreFilter({ selected, onChange }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onChange(genre)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selected === genre
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
