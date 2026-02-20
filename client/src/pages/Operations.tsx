import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Operations() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Unsplash: Industrial refinery complex, complex pipes, engineering */}
      <PageHeader 
        title="Our Operations" 
        subtitle="From exploration to distribution, we manage the entire energy value chain."
        image="https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&q=80&w=2070"
      />

      <section className="py-24">
        <div className="container-padding">
          <Tabs defaultValue="upstream" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto h-14 bg-muted mb-16">
              <TabsTrigger value="upstream" className="h-10 data-[state=active]:bg-white data-[state=active]:text-primary font-bold uppercase tracking-wider text-xs">Upstream</TabsTrigger>
              <TabsTrigger value="midstream" className="h-10 data-[state=active]:bg-white data-[state=active]:text-primary font-bold uppercase tracking-wider text-xs">Midstream</TabsTrigger>
              <TabsTrigger value="downstream" className="h-10 data-[state=active]:bg-white data-[state=active]:text-primary font-bold uppercase tracking-wider text-xs">Downstream</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upstream" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-display font-bold mb-6">Exploration & Production</h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    Our upstream activities focus on the exploration, development, and production of crude oil and natural gas. We operate both onshore and offshore facilities with a commitment to efficiency and safety.
                  </p>
                  <ul className="space-y-4 mb-8">
                    {[
                      "Offshore deepwater drilling platforms",
                      "Advanced seismic imaging technology",
                      "Sustainable reservoir management",
                      "Natural gas liquefaction projects"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span className="font-medium text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Unsplash: Offshore platform */}
                <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                  <img 
                    src="https://images.unsplash.com/photo-1629814484439-cc8df528a49e?auto=format&fit=crop&q=80&w=1000" 
                    alt="Upstream Operations" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="midstream" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-display font-bold mb-6">Transport & Storage</h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    The midstream sector connects our production areas to our refining and processing facilities. We manage a vast network of pipelines, shipping fleets, and storage terminals.
                  </p>
                  <ul className="space-y-4 mb-8">
                    {[
                      "3,500km pipeline network",
                      "Strategic storage terminals",
                      "LNG shipping logistics",
                      "Pipeline integrity monitoring"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-secondary" />
                        <span className="font-medium text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Unsplash: Pipeline */}
                <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                  <img 
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000" 
                    alt="Midstream Operations" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="downstream" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-display font-bold mb-6">Refining & Marketing</h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    Our downstream division refines crude oil into high-quality petroleum products, including gasoline, diesel, and petrochemicals, distributing them to global markets.
                  </p>
                  <ul className="space-y-4 mb-8">
                    {[
                      "High-complexity refineries",
                      "Petrochemical manufacturing",
                      "Retail fuel station network",
                      "Industrial lubricant solutions"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                        <span className="font-medium text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Unsplash: Refinery at night */}
                <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                  <img 
                    src="https://images.unsplash.com/photo-1563287667-4e78550cb528?auto=format&fit=crop&q=80&w=1000" 
                    alt="Downstream Operations" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Global Presence */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="container-padding text-center">
          <h2 className="text-3xl font-display font-bold mb-12">Global Footprint</h2>
          <div className="relative h-[400px] w-full bg-slate-800 rounded-2xl overflow-hidden flex items-center justify-center">
             {/* Abstract world map representation */}
             <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center bg-no-repeat grayscale invert"></div>
             
             <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="bg-slate-900/80 backdrop-blur p-6 rounded-lg border border-white/10">
                  <div className="text-3xl font-bold text-primary mb-1">HQ</div>
                  <div className="text-sm">North America</div>
                </div>
                <div className="bg-slate-900/80 backdrop-blur p-6 rounded-lg border border-white/10">
                  <div className="text-3xl font-bold text-secondary mb-1">5</div>
                  <div className="text-sm">Refineries</div>
                </div>
                <div className="bg-slate-900/80 backdrop-blur p-6 rounded-lg border border-white/10">
                  <div className="text-3xl font-bold text-accent mb-1">12</div>
                  <div className="text-sm">Exploration Blocks</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
