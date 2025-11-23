import { ScrollAnimatedIcons } from "./components/scroll-animated-icons";
import { AnimatedTestimonial } from "./components/animated-testimonial";
import { TrendingDown, DollarSign, PiggyBank, Clock, Zap, Timer, Moon, Sun, CloudMoon, Users, Heart, Star } from "lucide-react";

export default function App() {
  return (
    <div className="relative bg-black min-h-screen">
      <ScrollAnimatedIcons />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pb-8">
          <div className="text-center max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-white mb-4 md:mb-6 font-extrabold">
              Why choose <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Novalare</span>?
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-purple-200">
              Your processes, rebuilt for speed and clarity..
            </p>
          </div>
        </section>

        {/* Testimonials Section - iMessage Style */}
        <section className="flex items-center justify-center px-6 py-8">
          <div className="max-w-3xl w-full space-y-16">
            <AnimatedTestimonial 
              question="How much did you save with Novalare?"
              answer="We cut operational costs by 55% in the first 6 months. The ROI was incredible!"
              delay={0}
            />

            <AnimatedTestimonial 
              question="What about time savings?"
              answer="Our team recovered 8 hours per employee every week. No more manual document sorting!"
              delay={0}
            />

            <AnimatedTestimonial 
              question="Does it really work around the clock?"
              answer="Yes! Processes that used to wait until morning now happen instantly, even at 3 AM."
              delay={0}
            />

            <AnimatedTestimonial 
              question="How do your customers feel about it?"
              answer="Customer satisfaction jumped 40%. They love the faster response times and personalized service."
              delay={0}
            />
          </div>
        </section>

        {/* Content Sections */}
        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-5xl">
            <h2 className="text-3xl sm:text-4xl text-white mb-3 md:mb-4 font-bold">
              40-60% <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Cost Reduction</span>
            </h2>
            <p className="text-base sm:text-lg md:text-2xl text-purple-200 mb-8 md:mb-12">
              Significantly reduce operational costs by automating routine tasks and improving efficiency.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Lower Overhead</h3>
                <p className="text-purple-200/80 text-sm">Reduce staffing costs with intelligent automation</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Better ROI</h3>
                <p className="text-purple-200/80 text-sm">See returns within the first quarter</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <PiggyBank className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Smart Savings</h3>
                <p className="text-purple-200/80 text-sm">Optimize resource allocation automatically</p>
              </div>
            </div>
          </div>
        </section>

        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-5xl">
            <h2 className="text-3xl sm:text-4xl text-white mb-3 md:mb-4 font-bold">
              Instant <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">time savings</span>
            </h2>
            <p className="text-base sm:text-lg md:text-2xl text-purple-200 mb-8 md:mb-12">
              Eliminate sorting, and manual document handling. Recover 5-10 hours per employee every week.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Clock className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Instant Processing</h3>
                <p className="text-purple-200/80 text-sm">Process documents in seconds, not hours</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Zap className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Rapid Deployment</h3>
                <p className="text-purple-200/80 text-sm">Get up and running in days, not months</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Timer className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Time Recovery</h3>
                <p className="text-purple-200/80 text-sm">Free up staff for strategic work</p>
              </div>
            </div>
          </div>
        </section>

        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-5xl">
            <h2 className="text-3xl sm:text-4xl text-white mb-3 md:mb-4 font-bold">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">24/7</span> Operations
            </h2>
            <p className="text-base sm:text-lg md:text-2xl text-purple-200 mb-8 md:mb-12">
              AI systems work around the clock, providing continuous service without breaks or downtime
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Sun className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Day Operations</h3>
                <p className="text-purple-200/80 text-sm">Peak performance during business hours</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <CloudMoon className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Night Processing</h3>
                <p className="text-purple-200/80 text-sm">Handle workload while you sleep</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Moon className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">No Downtime</h3>
                <p className="text-purple-200/80 text-sm">Always available, always reliable</p>
              </div>
            </div>
          </div>
        </section>

        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-5xl">
            <h2 className="text-3xl sm:text-4xl text-white mb-3 md:mb-4 font-bold">
              Enhanced <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Customer Experience</span>
            </h2>
            <p className="text-base sm:text-lg md:text-2xl text-purple-200 mb-8 md:mb-12">
              Faster response times and personalized interactions lead to higher customer satisfaction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Users className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Personal Touch</h3>
                <p className="text-purple-200/80 text-sm">Tailored interactions for every customer</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Heart className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Higher Satisfaction</h3>
                <p className="text-purple-200/80 text-sm">Delight customers with quick solutions</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center">
                  <Star className="w-6 h-6 md:w-8 md:h-8 text-black" />
                </div>
                <h3 className="text-white mb-2">Premium Service</h3>
                <p className="text-purple-200/80 text-sm">Deliver excellence at every touchpoint</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}