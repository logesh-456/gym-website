import { motion } from "motion/react";
import { Dumbbell, Users, Zap, Trophy, ArrowRight, Instagram, Twitter, Facebook, Mail, Phone, MapPin, Check } from "lucide-react";
import { useState, useEffect } from "react";
import Image from './gym.webp';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#00FF00] flex items-center justify-center rounded-sm rotate-12">
            <Dumbbell className="text-black w-6 h-6 -rotate-12" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">flux fittness</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-white/70">
          <a href="#programs" className="hover:text-[#00FF00] transition-colors">Programs</a>
          <a href="#trainers" className="hover:text-[#00FF00] transition-colors">Trainers</a>
          <a href="#pricing" className="hover:text-[#00FF00] transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-[#00FF00] transition-colors">Contact</a>
        </div>

        <button className="bg-[#00FF00] text-black px-6 py-2 text-sm font-black uppercase tracking-tighter hover:scale-105 transition-transform">
          Join Now
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="inline-block bg-[#00FF00] text-black px-3 py-1 text-xs font-black uppercase tracking-[0.2em] mb-6">
            Push Your Limits
          </span>
          <h1 className="text-7xl md:text-9xl font-black text-white uppercase leading-[0.85] tracking-tighter italic mb-8">
            Forge Your <br />
            <span className="text-transparent border-t-2 border-b-2 border-white/20 py-2 inline-block" style={{ WebkitTextStroke: '2px white' }}>Legacy</span>
          </h1>
          <p className="text-xl text-white/60 max-w-xl mb-10 font-medium leading-relaxed">
            Experience the next evolution of fitness. Elite coaching, cutting-edge equipment, and a community built on grit.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-black px-10 py-5 text-lg font-black uppercase tracking-tighter flex items-center gap-3 hover:bg-[#00FF00] transition-colors group">
              Start Training <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="border-2 border-white/20 text-white px-10 py-5 text-lg font-black uppercase tracking-tighter hover:bg-white/10 transition-colors">
              View Schedule
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="flex flex-col gap-4 text-right">
          <div className="text-white">
            <div className="text-5xl font-black italic">500+</div>
            <div className="text-xs uppercase tracking-widest text-white/40">Active Members</div>
          </div>
          <div className="text-white">
            <div className="text-5xl font-black italic">20+</div>
            <div className="text-xs uppercase tracking-widest text-white/40">Elite Trainers</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Programs = () => {
  const programs = [
    { title: "Powerlifting", icon: <Dumbbell />, desc: "Master the big three and build raw strength with our specialized racks and coaching." },
    { title: "HIIT Circuit", icon: <Zap />, desc: "High-intensity intervals designed to torch fat and skyrocket your cardiovascular endurance." },
    { title: "Bodybuilding", icon: <Users />, desc: "Hypertrophy-focused training to sculpt your physique with precision and volume." },
    { title: "Athletic Performance", icon: <Trophy />, desc: "Functional movements and explosive drills to improve your game on the field." },
  ];

  return (
    <section id="programs" className="py-32 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none mb-6">
              Our <br /> Programs
            </h2>
            <p className="text-lg text-black/60 font-medium">
              We don't do generic. Our programs are engineered for results, whether you're a beginner or a seasoned athlete.
            </p>
          </div>
          <div className="text-sm font-black uppercase tracking-[0.2em] border-b-4 border-[#00FF00] pb-2">
            Explore All Disciplines
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
          {programs.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: "#000", color: "#fff" }}
              className="bg-white p-10 transition-colors duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 mb-8 group-hover:text-[#00FF00] transition-colors">
                {p.icon}
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 italic">{p.title}</h3>
              <p className="text-black/50 group-hover:text-white/60 transition-colors leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trainers = () => {
  const trainers = [
    { name: "Manikandan", role: "Head Coach", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61" },
    { name: "Sofia", role: "Nutrition Specialist", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop" },
    { name: "Annamalai", role: "Strength Coach", img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e" },
  ];

  return (
    <section id="trainers" className="py-32 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none mb-6">
            The <br /> Experts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {trainers.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                <div className="text-xs font-black uppercase tracking-widest text-[#00FF00] mb-2">{t.role}</div>
                <h3 className="text-3xl font-black uppercase tracking-tighter italic">{t.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: "Basic", price: "399", features: ["24/7 Gym Access", "Locker Room Access", "Basic Equipment", "Mobile App"] },
    { name: "Pro", price: "599", features: ["All Basic Features", "Group Classes", "1 PT Session/Month", "Nutrition Plan"], recommended: true },
    { name: "Elite", price: "999", features: ["All Pro Features", "Unlimited PT", "Recovery Zone", "Guest Passes"] },
  ];

  return (
    <section id="pricing" className="py-32 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none mb-6">
            Membership
          </h2>
          <p className="text-black/60 max-w-xl mx-auto font-medium">
            No hidden fees. No long-term contracts. Just pure commitment to your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div 
              key={i}
              className={`p-12 border-4 ${p.recommended ? "border-black bg-black text-white" : "border-black/5 bg-gray-50"} flex flex-col`}
            >
              <div className="text-sm font-black uppercase tracking-widest mb-4 opacity-60">{p.name}</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black italic">${p.price}</span>
                <span className="text-sm font-bold uppercase opacity-60">/ Month</span>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                {p.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-3 text-sm font-bold uppercase tracking-tight">
                    <Check className={`w-4 h-4 ${p.recommended ? "text-[#00FF00]" : "text-black"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 text-sm font-black uppercase tracking-widest transition-colors ${p.recommended ? "bg-[#00FF00] text-black hover:bg-white" : "bg-black text-white hover:bg-[#00FF00] hover:text-black"}`}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-black text-white pt-32 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.85] mb-10">
              Ready to <br /> <span className="text-[#00FF00]">Begin?</span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold">hello@Fluxfitness.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold">929302831</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold">789 amman Street, Arrakonam, Chennai</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-12 rounded-sm border border-white/10">
            <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="First Name" className="bg-transparent border-b-2 border-white/20 py-3 focus:border-[#00FF00] outline-none transition-colors font-bold uppercase text-xs tracking-widest" />
                <input type="text" placeholder="Last Name" className="bg-transparent border-b-2 border-white/20 py-3 focus:border-[#00FF00] outline-none transition-colors font-bold uppercase text-xs tracking-widest" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b-2 border-white/20 py-3 focus:border-[#00FF00] outline-none transition-colors font-bold uppercase text-xs tracking-widest" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-transparent border-b-2 border-white/20 py-3 focus:border-[#00FF00] outline-none transition-colors font-bold uppercase text-xs tracking-widest resize-none"></textarea>
              <button className="bg-[#00FF00] text-black px-10 py-4 text-sm font-black uppercase tracking-widest hover:bg-white transition-colors w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#00FF00] flex items-center justify-center rounded-sm rotate-12">
              <Dumbbell className="text-black w-4 h-4 -rotate-12" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase italic">Vanguard</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-[#00FF00] hover:text-black transition-all"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-[#00FF00] hover:text-black transition-all"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-[#00FF00] hover:text-black transition-all"><Facebook className="w-5 h-5" /></a>
          </div>

          <div className="text-xs font-bold uppercase tracking-widest text-white/40">
            © 2026 Flux Fitness. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-black font-sans selection:bg-[#00FF00] selection:text-black">
      <Navbar />
      <Hero />
      <Programs />
      <Trainers />
      <Pricing />
      <Footer />
    </div>
  );
}
