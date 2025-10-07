import Link from "next/link";
import { Post } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <article className="space-y-4 p-6 rounded-lg border border-border/40 bg-card hover:border-border transition-all duration-200 hover:shadow-sm">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs font-normal">
            {post.category}
          </Badge>
        </div>
        
        <h2 className="text-2xl font-medium tracking-tight group-hover:text-muted-foreground transition-colors">
          {post.title}
        </h2>
        
        <p className="text-muted-foreground leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })}
            </time>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
