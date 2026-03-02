import { motion } from 'motion/react';
import { Clock, MapPin, Coffee, Code, Presentation, Users, Library, Info } from 'lucide-react';

export default function Schedule() {
  const schedule = [
    {
      time: '09:00 AM',
      title: 'Opening Ceremony',
      location: 'Main Assembly Hall',
      desc: 'Welcome address, event rules, and reveal of the secret theme challenges.',
      icon: Presentation,
      side: 'right'
    },
    {
      time: '10:30 AM',
      title: 'Team Formation',
      location: 'Innovation Lab',
      desc: 'Find your teammates and brainstorm initial ideas. Mentors will be available to help refine concepts.',
      icon: Users,
      side: 'left'
    },
    {
      time: '01:00 PM',
      title: 'Coding Sprint 1',
      location: 'Tech Hub (Rooms 204-208)',
      desc: 'Heavy lifting begins. Start building your MVP (Minimum Viable Product).',
      icon: Code,
      side: 'right'
    },
    {
      time: '04:30 PM',
      title: 'Mentoring Hours',
      location: 'Library Meeting Zone',
      desc: '1-on-1 sessions with industry experts to help solve technical blockers.',
      icon: Info,
      side: 'left'
    },
    {
      time: '08:00 PM',
      title: 'Dinner Break',
      location: 'Cafeteria',
      desc: 'Fuel up for the night sprint. Pizza and networking in the cafeteria.',
      icon: Coffee,
      side: 'right'
    }
  ];

  return (
    <div className="py-20 px-6 md:px-20 container mx-auto max-w-7xl">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">Event Schedule & Timeline</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl">
          48 hours of innovation, collaboration, and coding in Sabiñánigo. Follow the timeline below to keep track of all sessions and deadlines.
        </p>
      </div>

      <div className="flex gap-4 mb-12">
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20">
          Day 1: Kickoff & Coding
          <span className="block text-xs font-normal opacity-80">Friday, Oct 20th</span>
        </button>
        <button className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
          Day 2: Final Sprints & Pitches
          <span className="block text-xs font-normal opacity-80">Saturday, Oct 21st</span>
        </button>
      </div>

      {/* Timeline */}
      <div className="relative py-12">
        {/* Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden md:block"></div>
        
        <div className="space-y-12 relative">
          {schedule.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center gap-8 ${item.side === 'left' ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Content Card */}
              <div className="flex-1 w-full">
                <div className={`bg-white dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/30 transition-all ${item.side === 'left' ? 'text-right' : 'text-left'}`}>
                  <div className={`text-primary font-bold text-sm mb-2 md:hidden`}>{item.time}</div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className={`flex items-center gap-2 text-primary text-sm font-medium ${item.side === 'left' ? 'justify-end' : 'justify-start'}`}>
                    <MapPin size={16} />
                    {item.location}
                  </div>
                </div>
              </div>

              {/* Timeline Marker */}
              <div className="relative z-10 hidden md:block">
                <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 ring-4 ring-background-light dark:ring-background-dark">
                  <item.icon size={20} />
                </div>
                <div className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-sm font-bold text-slate-500 dark:text-slate-400 ${item.side === 'left' ? 'left-14' : 'right-14'}`}>
                  {item.time}
                </div>
              </div>

              {/* Spacer for the other side */}
              <div className="flex-1 hidden md:block"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Venue Section */}
      <section className="mt-32">
        <div className="bg-slate-900 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-20 flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-white mb-8">Event Venue</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              IES San Alberto Magno is located in the heart of Sabiñánigo. All competition areas are fully equipped with high-speed internet and power supplies.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-primary/20 p-3 rounded-xl text-primary h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Address</h4>
                  <p className="text-slate-500">C. de la Constitución, 22600 Sabiñánigo, Huesca</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary/20 p-3 rounded-xl text-primary h-fit">
                  <Info size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Info Desk</h4>
                  <p className="text-slate-500">Available 24/7 in the Main Lobby</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-80 lg:h-auto">
            <img 
              src="https://picsum.photos/seed/venue/1200/800" 
              alt="IES San Alberto Magno Venue" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
