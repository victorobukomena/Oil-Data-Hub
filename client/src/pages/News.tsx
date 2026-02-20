import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/PageHeader";
import { useNews } from "@/hooks/use-news";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { Link } from "wouter";

export default function News() {
  const { data: news, isLoading } = useNews();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Unsplash: Newspaper or digital tablet with news */}
      <PageHeader 
        title="News & Media" 
        subtitle="Latest updates, press releases, and insights from National Oil Company."
        image="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=2070"
      />

      <section className="py-24">
        <div className="container-padding max-w-5xl mx-auto">
          {isLoading ? (
            <div className="space-y-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex flex-col md:flex-row gap-8 bg-card rounded-xl p-6 shadow-sm border border-border">
                  <div className="w-full md:w-1/3 h-48 bg-muted rounded-lg animate-pulse" />
                  <div className="w-full md:w-2/3 space-y-4">
                    <div className="h-8 bg-muted rounded w-3/4 animate-pulse" />
                    <div className="h-4 bg-muted rounded w-full animate-pulse" />
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {news?.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border group">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-1/3 h-64 md:h-auto relative overflow-hidden">
                       <img 
                        src={`https://images.unsplash.com/photo-158${item.id % 2 === 0 ? '5829365295-ab7cd400c167' : '1091226825-a6a2a5aee158'}?auto=format&fit=crop&q=80&w=800`} 
                        alt="News thumbnail" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="w-full md:w-2/3 p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-sm text-primary font-bold mb-3 uppercase tracking-wider">
                        <Calendar className="h-4 w-4" />
                        {new Date(item.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <h2 className="text-2xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                        <Link href={`/news`}>{item.title}</Link>
                      </h2>
                      <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                        {item.content}
                      </p>
                      <Link href={`/news`}>
                        <span className="inline-block px-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-bold text-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer">
                          Read Full Article
                        </span>
                      </Link>
                    </CardContent>
                  </div>
                </Card>
              ))}
              
              {news?.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <p>No news articles found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
