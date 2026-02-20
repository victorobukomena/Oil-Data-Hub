import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Droplets, Wind, Heart } from "lucide-react";

export default function Sustainability() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Unsplash: Green energy, wind turbine and solar panels in field */}
      <PageHeader 
        title="Sustainability" 
        subtitle="Our commitment to the environment and the communities we serve is at the heart of everything we do."
        image="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=2070"
      />

      {/* ESG Framework */}
      <section className="py-24">
        <div className="container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">ESG Framework</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Responsible Energy
            </h3>
            <p className="text-muted-foreground mt-6 text-lg">
              We integrate environmental, social, and governance considerations into our decision-making to create long-term value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: Leaf, 
                color: "text-secondary",
                title: "Environment", 
                desc: "Reducing our carbon footprint and preserving biodiversity in our areas of operation." 
              },
              { 
                icon: Heart, 
                color: "text-red-500",
                title: "Social", 
                desc: "Investing in community development, education, and health initiatives." 
              },
              { 
                icon: Wind, 
                color: "text-blue-500",
                title: "Clean Energy", 
                desc: "Transitioning towards renewable energy sources including solar and wind." 
              },
              { 
                icon: Droplets, 
                color: "text-cyan-500",
                title: "Water Mgmt", 
                desc: "Responsible water usage and treatment across all our industrial processes." 
              },
            ].map((item, i) => (
              <Card key={i} className="border-t-4 border-t-transparent hover:border-t-secondary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <item.icon className={`h-10 w-10 mb-6 ${item.color}`} />
                  <h4 className="text-xl font-display font-bold mb-3">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary/10 py-20">
        <div className="container-padding">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div>
               <div className="text-5xl font-display font-bold text-secondary mb-2">30%</div>
               <div className="text-sm font-bold uppercase tracking-widest opacity-70">Reduction in Emissions</div>
             </div>
             <div>
               <div className="text-5xl font-display font-bold text-secondary mb-2">$50M</div>
               <div className="text-sm font-bold uppercase tracking-widest opacity-70">Community Investment</div>
             </div>
             <div>
               <div className="text-5xl font-display font-bold text-secondary mb-2">10k</div>
               <div className="text-sm font-bold uppercase tracking-widest opacity-70">Trees Planted</div>
             </div>
           </div>
        </div>
      </section>

      {/* Community Project */}
      <section className="py-24">
        <div className="container-padding">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Unsplash: Students learning, community education */}
            <div className="w-full lg:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1577896335477-2858506f9796?auto=format&fit=crop&q=80&w=1000" 
                alt="Community Education" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h3 className="text-3xl font-display font-bold mb-6">Empowering Communities</h3>
              <p className="text-muted-foreground text-lg mb-6">
                We believe that our success is linked to the prosperity of the communities where we operate. Through our "Energy for Education" initiative, we have built schools and provided scholarships for over 5,000 students.
              </p>
              <div className="flex flex-col gap-4">
                <div className="p-4 bg-muted rounded-lg border border-border">
                  <h4 className="font-bold text-foreground mb-1">Scholarship Program</h4>
                  <p className="text-sm text-muted-foreground">Supporting STEM education for underprivileged youth.</p>
                </div>
                <div className="p-4 bg-muted rounded-lg border border-border">
                  <h4 className="font-bold text-foreground mb-1">Health Clinics</h4>
                  <p className="text-sm text-muted-foreground">Providing essential medical services in remote operational areas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
