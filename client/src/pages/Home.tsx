import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BarChart3, Leaf, Settings } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useNews } from "@/hooks/use-news";

export default function Home() {
  const { data: news } = useNews();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Unsplash: Oil rig in ocean at sunset, dramatic, industrial */}
          <img 
            src="https://images.unsplash.com/photo-1596238690947-a87f7e91d848?q=80&w=2070&auto=format&fit=crop" 
            alt="Offshore Platform" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent" />
        </div>

        <div className="container-padding relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-white"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-1 w-12 bg-primary" />
              <span className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Leading the Future</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display uppercase tracking-tight leading-none mb-6">
              Powering <br />
              <span className="text-primary">National</span> Growth
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg">
              We are committed to sustainable energy production, driving economic progress while protecting our environment for future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/operations">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[160px] h-14 text-lg">
                  Our Operations
                </Button>
              </Link>
              <Link href="/sustainability">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 min-w-[160px] h-14 text-lg bg-transparent">
                  Sustainability
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12">
        <div className="container-padding grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Daily Production", value: "2.5M", sub: "Barrels" },
            { label: "Global Reach", value: "14", sub: "Countries" },
            { label: "Employees", value: "12k+", sub: "Worldwide" },
            { label: "Experience", value: "45", sub: "Years" },
          ].map((stat, i) => (
            <div key={i} className="text-center text-white border-r last:border-0 border-white/20">
              <div className="text-4xl md:text-5xl font-display font-bold mb-1">{stat.value}</div>
              <div className="text-sm uppercase tracking-wider font-semibold opacity-80">{stat.sub}</div>
              <div className="text-xs mt-1 opacity-60">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted/30">
        <div className="container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">What We Do</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Integrated Energy Solutions</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Settings, 
                title: "Upstream", 
                desc: "Exploration and production of crude oil and natural gas using cutting-edge technologies.",
                img: "https://images.unsplash.com/photo-1516937941348-c09645f871cd?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: BarChart3, 
                title: "Midstream", 
                desc: "Efficient transportation, storage, and wholesale marketing of crude or refined petroleum products.",
                img: "https://images.unsplash.com/photo-1581093196277-9f608eeae152?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: Leaf, 
                title: "Downstream", 
                desc: "Refining crude oil into petroleum products and distributing them to retail and commercial markets.",
                img: "https://images.unsplash.com/photo-1555431690-25c2826c7102?auto=format&fit=crop&q=80&w=800"
              },
            ].map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl h-[400px]">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-90" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-white">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-white mb-2">{service.title}</h4>
                  <p className="text-white/70 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {service.desc}
                  </p>
                  <Link href="/operations">
                    <span className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-semibold uppercase text-sm cursor-pointer">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="py-24 bg-background">
        <div className="container-padding">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Latest Updates</h2>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Company News</h3>
            </div>
            <Link href="/news">
              <Button variant="outline">View All News</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news?.slice(0, 3).map((item) => (
              <Card key={item.id} className="border-border hover:shadow-lg transition-all duration-300 group">
                <div className="h-48 overflow-hidden bg-muted">
                   {/* Placeholder for news images, randomizing based on ID */}
                  <img 
                    src={`https://images.unsplash.com/photo-158${item.id % 2 === 0 ? '5829365295-ab7cd400c167' : '1091226825-a6a2a5aee158'}?auto=format&fit=crop&q=80&w=800`} 
                    alt="News thumbnail" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-sm text-primary font-semibold mb-2">
                    {new Date(item.date).toLocaleDateString()}
                  </div>
                  <h4 className="text-xl font-bold font-display text-foreground mb-3 line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground line-clamp-3 mb-4 text-sm">
                    {item.content}
                  </p>
                  <Link href={`/news`}>
                    <span className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all cursor-pointer">
                      Read Full Story <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                </CardContent>
              </Card>
            ))}
            
            {!news && [1, 2, 3].map((n) => (
              <div key={n} className="h-[400px] rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container-padding relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Partner With Excellence</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
            We are always looking for strategic partnerships to expand our operations and deliver value to our stakeholders.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[180px]">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
