import { motion } from 'motion/react';
import { Users, Lightbulb, Trophy, Cpu, Globe, BrainCircuit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-background-dark overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #135bec 1px, transparent 0)', backgroundSize: '40px 40px' }}>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
            ● Registration Open
          </span>
          
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight">
            Hackathon <span className="text-primary">San Alberto</span> <br />
            <span className="text-primary/80">2024</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10">
            48 hours of pure innovation. Join the brightest minds at IES San Alberto Magno to build, code, and solve the challenges of tomorrow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/20">
              Register Your Team
            </Link>
            <Link to="/schedule" className="bg-slate-800/50 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all">
              View Schedule
            </Link>
          </div>
          
          {/* Countdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Days', value: '08' },
              { label: 'Hours', value: '14' },
              { label: 'Minutes', value: '22' },
              { label: 'Seconds', value: '45' }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{item.value}</div>
                <div className="text-slate-500 text-xs uppercase tracking-widest font-bold">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 md:px-20 container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">What is the Hackathon?</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 leading-relaxed">
              The San Alberto Hackathon is the flagship technology event for students in Sabiñánigo. It's a collaborative marathon where creativity meets engineering.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: Users, title: 'Collaborate', desc: 'Work with peers from different levels to build something meaningful.' },
                { icon: Lightbulb, title: 'Innovate', desc: 'Solve local problems using AI, Web technologies, and Hardware.' },
                { icon: Trophy, title: 'Win Big', desc: 'Prizes include tech gear, professional courses, and internship opportunities.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0 h-fit">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50"></div>
            <img 
              src="https://picsum.photos/seed/hackathon/800/600" 
              alt="Hackathon collaboration" 
              className="relative rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto max-w-7xl text-center">
          <h2 className="text-4xl font-bold mb-4">Event Themes</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            Choose a track that excites you and build a project that makes a difference.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Cpu, 
                title: 'Robotics & IoT', 
                desc: 'Build physical devices that interact with the world around them using Arduino and Raspberry Pi.',
                tags: ['Hardware', 'Sensors']
              },
              { 
                icon: Globe, 
                title: 'Web & App Dev', 
                desc: 'Create stunning digital experiences that solve user needs across desktop and mobile platforms.',
                tags: ['UI/UX', 'Cloud']
              },
              { 
                icon: BrainCircuit, 
                title: 'AI & Big Data', 
                desc: 'Leverage machine learning models to analyze data and create intelligent automations.',
                tags: ['Python', 'ML Models']
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-primary/50 transition-all group">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                  {item.desc}
                </p>
                <div className="flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl bg-primary rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 relative z-10">Ready to Code the Future?</h2>
          <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto relative z-10">
            Don't miss out on the most exciting tech event in IES San Alberto Magno. Registrations are limited!
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center relative z-10">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full md:w-80 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="w-full md:w-auto bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
              Get Early Access
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
