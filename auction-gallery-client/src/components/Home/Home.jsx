import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Clock, Shield, Globe, TrendingUp, Zap, Award, ChevronRight, Star } from 'lucide-react';
import Banner from './Banner/Banner';

// Hero Section Component
const HeroSection = () => {
  const heroTextRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const chars = heroTextRef.current.querySelectorAll('.char');
    gsap.fromTo(chars, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, stagger: 0.03, duration: 0.8, ease: 'power3.out', delay: 0.3 }
    );
    
    gsap.fromTo(ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 1.2 }
    );
  }, []);

  const text = "Next-Gen Auction Experience";
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djRoLTR2LTRoNHptLTggOHY0aC00di00aDR6bTE2IDB2NGgtNHYtNGg0em0tOCA4djRoLTR2LTRoNHptOCAwdjRoLTR2LTRoNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 ref={heroTextRef} className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 px-4">
          {text.split('').map((char, i) => (
            <span key={i} className="char inline-block" style={{ whiteSpace: 'pre' }}>{char}</span>
          ))}
        </h1>
        
        <p className="text-xl md:text-2xl text-purple-200 mb-12 max-w-3xl mx-auto">
          Bid on exclusive items from around the world. Real-time auctions, verified sellers, and instant wins.
        </p>
        
        <div ref={ctaRef}>
          <button className="group relative px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105">
            <span className="relative z-10 flex items-center gap-2">
              Join Auction <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

// Featured Auctions Component
const FeaturedAuctions = () => {
  const auctions = [
    { id: 1, title: "Rare Digital Art", price: "$12,500", bids: 24, image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500" },
    { id: 2, title: "Vintage Watch Collection", price: "$8,900", bids: 18, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 3, title: "Limited Edition Sneakers", price: "$3,200", bids: 42, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" },
    { id: 4, title: "Classic Vinyl Records", price: "$1,850", bids: 31, image: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=500" },
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-white text-center mb-16" data-aos="fade-up">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Auctions</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {auctions.map((auction, index) => (
            <div 
              key={auction.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={auction.image} 
                  alt={auction.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{auction.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-purple-400">{auction.price}</span>
                  <span className="text-sm text-slate-400">{auction.bids} bids</span>
                </div>
                
                <button className="mt-4 w-full py-3 bg-purple-600/20 border border-purple-500/50 text-purple-300 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300">
                  Place Bid
                </button>
              </div>
              
              <div className="absolute top-4 right-4 bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                LIVE
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Live Auction Countdown Component
const LiveAuctionCountdown = () => {
  const [time, setTime] = React.useState({ days: 2, hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-r from-purple-900 via-slate-900 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12" data-aos="fade-down">
          <Clock className="w-16 h-16 text-purple-400 mx-auto mb-4" />
          <h2 className="text-5xl font-bold text-white mb-4">Next Major Auction</h2>
          <p className="text-xl text-purple-200">Exclusive Collection Dropping Soon</p>
        </div>
        
        <div className="flex justify-center gap-6 md:gap-12" data-aos="zoom-in" data-aos-delay="200">
          {[
            { label: 'Days', value: time.days },
            { label: 'Hours', value: time.hours },
            { label: 'Minutes', value: time.minutes },
            { label: 'Seconds', value: time.seconds }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="bg-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 md:p-8 min-w-[100px] md:min-w-[140px]">
                <div className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-purple-300 to-pink-500">
                  {String(item.value).padStart(2, '0')}
                </div>
              </div>
              <div className="text-purple-300 mt-3 text-sm md:text-base font-semibold uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Component
const HowItWorks = () => {
  const steps = [
    { icon: <Star className="w-8 h-8" />, title: "Create Account", desc: "Sign up in seconds and verify your identity" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "Browse & Bid", desc: "Explore auctions and place competitive bids" },
    { icon: <Zap className="w-8 h-8" />, title: "Win & Pay", desc: "Secure your items with instant checkout" },
    { icon: <Award className="w-8 h-8" />, title: "Receive Item", desc: "Get your items delivered safely worldwide" }
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-white text-center mb-16" data-aos="fade-up">
          How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Works</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="relative text-center"
            >
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 transform hover:rotate-12 transition-transform duration-300">
                {step.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400">{step.desc}</p>
              
              {index < steps.length - 1 && (
                <ChevronRight className="hidden lg:block absolute top-10 -right-4 text-purple-500/30 w-8 h-8" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Categories Showcase Component
const CategoriesShowcase = () => {
  const categories = [
    { name: "Digital Art", count: 234, gradient: "from-purple-600 to-blue-600" },
    { name: "Watches", count: 156, gradient: "from-pink-600 to-red-600" },
    { name: "Collectibles", count: 412, gradient: "from-green-600 to-teal-600" },
    { name: "Fashion", count: 287, gradient: "from-orange-600 to-yellow-600" },
    { name: "Electronics", count: 198, gradient: "from-indigo-600 to-purple-600" },
    { name: "Furniture", count: 143, gradient: "from-cyan-600 to-blue-600" }
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-white text-center mb-16" data-aos="fade-up">
          Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Categories</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div 
              key={index}
              data-aos="flip-left"
              data-aos-delay={index * 50}
              className={`relative bg-gradient-to-br ${category.gradient} p-8 rounded-2xl overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-300`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-white/80">{category.count} active auctions</p>
              </div>
              
              <ChevronRight className="absolute bottom-6 right-6 text-white w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Component
const WhyChooseUs = () => {
  const features = [
    { icon: <Shield className="w-12 h-12" />, title: "Secure Transactions", desc: "Bank-level encryption and buyer protection" },
    { icon: <Globe className="w-12 h-12" />, title: "Global Reach", desc: "Connect with buyers and sellers worldwide" },
    { icon: <Zap className="w-12 h-12" />, title: "Instant Bidding", desc: "Real-time updates and lightning-fast bids" }
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-white text-center mb-16" data-aos="fade-up">
          Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Us</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="text-center group"
            >
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 w-24 h-24 rounded-2xl flex items-center justify-center text-purple-400 mx-auto mb-6 group-hover:scale-110 group-hover:border-purple-400 transition-all duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-slate-400 text-lg">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Component
const Testimonials = () => {
  const testimonials = [
    { name: "Sarah Chen", role: "Art Collector", text: "Best auction platform I've used. Won 3 incredible pieces!", rating: 5 },
    { name: "Marcus Webb", role: "Watch Enthusiast", text: "Transparent, fast, and secure. Highly recommend!", rating: 5 },
    { name: "Emily Rodriguez", role: "Fashion Buyer", text: "The live bidding experience is absolutely thrilling.", rating: 5 }
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-white text-center mb-16" data-aos="fade-up">
          What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Community Says</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              
              <p className="text-slate-300 text-lg mb-6 italic">"{testimonial.text}"</p>
              
              <div>
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-purple-400 text-sm">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Footer Component
const CTAFooter = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 animate-gradient-x"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMTZ2NGgtNHYtNGg0em0tOCA4djRoLTR2LTRoNHptMTYgMHY0aC00di00aDR6bS04IDh2NGgtNHYtNGg0em04IDB2NGgtNHYtNGg0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6" data-aos="zoom-in">
          Ready to Start Bidding?
        </h2>
        
        <p className="text-xl md:text-2xl text-purple-100 mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          Join thousands of collectors and enthusiasts. Your next treasure awaits.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
          <button className="px-10 py-5 bg-white text-purple-900 text-lg font-bold rounded-full hover:bg-slate-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            Create Account
          </button>
          
          <button className="px-10 py-5 bg-transparent border-2 border-white text-white text-lg font-bold rounded-full hover:bg-white hover:text-purple-900 transition-all duration-300 hover:scale-105">
            Browse Auctions
          </button>
        </div>
      </div>
    </section>
  );
};

// Main App Component
export default function AuctionGalleryHomepage() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div className="bg-slate-950 overflow-x-hidden">
        <Banner />
      <HeroSection />
      <FeaturedAuctions />
      <LiveAuctionCountdown />
      <HowItWorks />
      <CategoriesShowcase />
      <WhyChooseUs />
      <Testimonials />
      <CTAFooter />
    </div>
  );
}