"use client";

import { useSearchParams } from "next/navigation";
import { searchPosts } from "@/lib/posts";
import { PostCard } from "@/components/post-card";
import { Search } from "lucide-react";
import { Suspense } from "react";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = query ? searchPosts(query) : [];

  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Search className="h-6 w-6 text-muted-foreground" />
              <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">
                Search Results
              </h1>
            </div>
            <p className="text-muted-foreground">
              {query ? (
                <>
                  Found {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
                </>
              ) : (
                "Enter a search query to find posts"
              )}
            </p>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {results.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : query ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                No posts found matching your search. Try different keywords.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    }>
      <SearchResults />
    </Suspense>
  );
}
