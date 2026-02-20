import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Target, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Unsplash: Corporate boardroom, refined, professional */}
      <PageHeader 
        title="About Us" 
        subtitle="We are the driving force behind the nation's energy independence and economic growth."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069"
      />

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Our Identity</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                More Than Just an Oil Company
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                Founded in 1978, National Oil Company has grown from a local operation to a global energy player. We manage the nation's hydrocarbon resources with a focus on maximizing value while adhering to strict environmental standards.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our workforce of over 12,000 employees works tirelessly across three continents to ensure energy security and drive innovation in the energy sector.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-primary text-white border-none shadow-xl">
                <CardContent className="p-8">
                  <Target className="h-10 w-10 mb-4 opacity-80" />
                  <h4 className="text-xl font-display font-bold mb-3">Our Mission</h4>
                  <p className="text-white/80 leading-relaxed text-sm">
                    To responsibly explore, produce, and supply energy that fuels economic growth while safeguarding our environment for future generations.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 text-white border-none shadow-xl">
                <CardContent className="p-8">
                  <Zap className="h-10 w-10 mb-4 text-primary" />
                  <h4 className="text-xl font-display font-bold mb-3">Our Vision</h4>
                  <p className="text-white/80 leading-relaxed text-sm">
                    To be a world-class energy company recognized for excellence, innovation, and sustainable development practices.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Core Values</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">Guided by Excellence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Integrity", desc: "We conduct our business with transparency and honesty." },
              { icon: Award, title: "Excellence", desc: "We strive for highest quality in every operation." },
              { icon: Leaf, title: "Sustainability", desc: "We are committed to environmental stewardship." }, // Custom icon defined below
              { icon: Zap, title: "Innovation", desc: "We embrace new technologies to solve energy challenges." },
            ].map((value, i) => (
              <div key={i} className="bg-background p-8 rounded-xl shadow-sm border border-border text-center hover:shadow-md transition-shadow">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                  <value.icon className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-display font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="container-padding">
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-12 text-center">Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Sarah Mitchell", role: "Chief Executive Officer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" },
              { name: "James Carter", role: "Chief Operating Officer", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" },
              { name: "Elena Rodriguez", role: "Director of Sustainability", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800" },
            ].map((leader, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-xl mb-6 bg-muted relative">
                  <img 
                    src={leader.img} 
                    alt={leader.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 saturate-0 group-hover:saturate-100"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-xl font-display font-bold">{leader.name}</h4>
                <p className="text-primary font-medium">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Leaf(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}
