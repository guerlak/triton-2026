import Link from "next/link";
import { ArrowRight, Calendar, FileText } from "lucide-react";
import { BlogPost } from "@/services/blogService";
import { getHomeDict, isPortuguese } from "@/dictionaries";

interface BlogSectionProps {
  posts: BlogPost[];
  language?: string;
}

export default function BlogSection({
  posts,
  language = "en",
}: BlogSectionProps) {
  if (!posts || posts.length === 0) return null;
  const t = getHomeDict(language).blog;

  return (
    <section id="blog" className="py-10 sm:py-16 md:py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 sm:mb-14 md:mb-16 gap-4 sm:gap-6">
          <div>
            <h2 className="text-triton-red font-bold tracking-widest uppercase mb-1 sm:mb-2 text-xs sm:text-sm">
              {t.eyebrow}
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase text-white">
              {t.title}
            </h3>
          </div>
          <div className="md:text-right">
            <p className="text-gray-400 text-xs sm:text-sm mb-2">
              {t.subtitle}
            </p>
            <Link
              href="/blog"
              className="text-triton-red text-sm sm:text-base font-bold uppercase hover:opacity-75 inline-flex items-center gap-1"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => {
            const formattedDate = post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString(
                  isPortuguese(language) ? "pt-BR" : "en-US",
                  {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  },
                )
              : "";

            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group bg-neutral-900/80 border border-white/10 hover:border-triton-red/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative h-52 w-full bg-neutral-950 overflow-hidden">
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700">
                      <FileText className="w-10 h-10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-triton-red text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div>
                    {formattedDate && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-triton-red" />
                        <span>{formattedDate}</span>
                      </div>
                    )}
                    <h4 className="text-lg sm:text-xl font-black text-white uppercase leading-snug group-hover:text-triton-red transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    {post.excerpt && (
                      <p className="text-gray-400 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-300 group-hover:text-triton-red transition-colors">
                    <span>{t.readArticle}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
