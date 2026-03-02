import { motion } from 'motion/react';
import { Users, Lightbulb, Gavel, CheckCircle, Calendar, Award, ExternalLink, Star, ArrowRight } from 'lucide-react';

export default function Register() {
  return (
    <div className="container mx-auto px-6 py-12 lg:px-20 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Registration Form */}
        <div className="lg:col-span-8">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Participant Registration</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Join the 2024 innovation challenge in Sabiñánigo. Show your talent and build the future.</p>
          </div>

          {/* Progress Indicator */}
          <div className="mb-10 p-6 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Step 1 of 3</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Personal & Team Details</span>
            </div>
            <div className="w-full h-2 bg-slate-300 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '33.33%' }}></div>
            </div>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            {/* Section: Team Details */}
            <div className="bg-white dark:bg-slate-900/50 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Users className="text-primary" size={24} />
                Team Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Team Name</label>
                  <input 
                    className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4" 
                    placeholder="e.g., Pixel Wizards" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Grade / Course</label>
                  <select className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4">
                    <option disabled selected value="">Select your course</option>
                    <option>1º Bachillerato</option>
                    <option>2º Bachillerato</option>
                    <option>Grado Medio</option>
                    <option>Grado Superior</option>
                    <option>4º ESO</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Member Names (Max 4)</label>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <input 
                      className="flex-grow rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4" 
                      placeholder="Member 1 (Captain)" 
                      type="text"
                    />
                    <span className="flex items-center text-primary"><Star size={20} fill="currentColor" /></span>
                  </div>
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4" placeholder="Member 2 Name" type="text"/>
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4" placeholder="Member 3 Name (Optional)" type="text"/>
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4" placeholder="Member 4 Name (Optional)" type="text"/>
                </div>
              </div>
            </div>

            {/* Section: Project Idea */}
            <div className="bg-white dark:bg-slate-900/50 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Lightbulb className="text-primary" size={24} />
                Project Idea (Optional)
              </h3>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Brief Description</label>
                <textarea 
                  className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:border-primary focus:ring-primary p-4" 
                  placeholder="Describe what you plan to build during the 48 hours..." 
                  rows={4}
                ></textarea>
                <p className="text-xs text-slate-500 mt-1">Don't worry, you can change your idea anytime before the event starts.</p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4">
              <button className="px-8 py-3 text-slate-600 dark:text-slate-400 font-bold hover:text-slate-900 dark:hover:text-white transition-colors" type="button">
                Save Draft
              </button>
              <button className="bg-primary text-white rounded-lg px-10 py-3 font-bold hover:opacity-90 transition-all flex items-center gap-2" type="submit">
                Next Step
                <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Rules & Info */}
        <div className="lg:col-span-4 space-y-8">
          {/* Rules Card */}
          <div className="bg-primary/5 dark:bg-primary/10 p-8 rounded-xl border border-primary/20">
            <h3 className="text-xl font-bold mb-6 text-primary flex items-center gap-2">
              <Gavel size={24} />
              Rules & Requirements
            </h3>
            <ul className="space-y-4">
              {[
                'Must be a current student at IES San Alberto Magno.',
                'Teams can consist of 2 to 4 members. Individuals will be assigned to teams.',
                'All code and assets must be created during the event period.',
                'Projects must solve a challenge within the local community or school environment.'
              ].map((rule, idx) => (
                <li key={idx} className="flex gap-3">
                  <CheckCircle className="text-primary shrink-0" size={20} />
                  <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-primary/20">
              <a className="text-primary font-bold text-sm flex items-center gap-2 hover:underline" href="#">
                Read Full Terms & Conditions
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Location Info */}
          <div className="bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="h-40 w-full relative">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
              <img 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/tech/600/400" 
                alt="Main Hall Campus"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <p className="text-white font-bold">Main Hall - Campus</p>
                <p className="text-slate-300 text-xs">Sabiñánigo, Spain</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Event Dates</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">May 15-17, 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Total Prizes</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">€1,500 in tech gear</p>
                </div>
              </div>
            </div>
          </div>

          {/* Help Card */}
          <div className="p-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Need help with registration?</p>
            <a className="text-primary font-bold text-sm hover:underline" href="mailto:it-dept@san-alberto.es">Contact the IT Department</a>
          </div>
        </div>
      </div>
    </div>
  );
}
