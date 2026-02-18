import { useState, useMemo } from "react";
import { books, Book } from "@/data/books";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GenreFilter from "@/components/GenreFilter";
import BookCard from "@/components/BookCard";
import BookDetailModal from "@/components/BookDetailModal";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [selectedGenre, searchQuery]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <HeroSection />

      <main id="books" className="container mx-auto flex-1 px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">Our Collection</h2>
          <p className="mt-2 text-muted-foreground">
            Hand-picked titles for every kind of reader
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <GenreFilter selected={selectedGenre} onChange={setSelectedGenre} />
        </div>

        {filteredBooks.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-xl text-muted-foreground">No books found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different search or genre</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
};

export default Index;
