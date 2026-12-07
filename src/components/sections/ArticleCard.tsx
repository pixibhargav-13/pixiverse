import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Article } from "@/lib/insights";
import { cn } from "@/lib/utils";
import { ArticleCover } from "./ArticleCover";

export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <Link href={`/insights/${article.slug}`} className={cn("group flex h-full flex-col rounded-[22px] border border-line bg-surface p-3 transition-colors duration-300 hover:border-ink", className)}>
      <div className="relative">
        <ArticleCover article={article} className="aspect-[16/9] rounded-[16px]" />
        <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[0.7rem] tracking-[0.12em] text-muted uppercase">
          <time dateTime={article.date}>{formatDate(article.date)}</time> <span className="text-faint">/ {article.readTime}</span>
        </p>
        <h3 className="mt-3 text-xl leading-snug font-medium tracking-tight">{article.title}</h3>
        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-muted">{article.excerpt}</p>
      </div>
    </Link>
  );
}
