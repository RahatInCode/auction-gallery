import React, { useEffect, useRef, useState } from 'react';
import { 
  UserPlus, 
  Search, 
  Gavel, 
  Trophy, 
  Shield, 
  Zap, 
  CreditCard, 
  CheckCircle, 
  Icon
} from 'lucide-react';
import gsap from 'gsap';


// Step Card Component
const StepCard = ({ number, icon: Icon, title, description, delay }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      { 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        duration: 0.8, 
        delay: delay,
        ease: 'back.out(1.7)' 
      }
    );
  }, [delay]);

  return (
    <div ref={cardRef} className="relative group">
      {/* Connecting line for desktop */}
      {number < 4 && (
        <div className="hidden lg:block absolute top-1/2 left-full w-full h-0.5 
                      bg-gradient-to-r from-cyan-500/50 to-transparent -translate-y-1/2 z-0"></div>
      )}
      
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 
                    border-2 border-cyan-500/30 rounded-2xl p-8
                    hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]
                    transition-all duration-300 z-10">
        {/* Step number badge */}
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 
                      rounded-full flex items-center justify-center text-2xl font-bold text-white
                      shadow-[0_0_30px_rgba(34,211,238,0.6)] group-hover:scale-110 transition-transform">
          {number}
        </div>

        {/* Icon */}
        <div className="w-20 h-20 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-6
                      group-hover:bg-cyan-500/20 transition-colors">
          <Icon className="text-cyan-400" size={40} />
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};


// Feature Card Component
const FeatureCard = ({ icon:  title, description }) => {
  const cardRef = useRef(null);

  return (
    <div 
      ref={cardRef}
      className="feature-card bg-slate-900/50 border border-cyan-500/20 rounded-xl p-6
               hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]
               transition-all duration-300 group"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 
                      rounded-lg flex items-center justify-center flex-shrink-0
                      group-hover:scale-110 transition-transform">
          <Icon className="text-cyan-400" size={28} />
        </div>
        <div>
          <h4 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
            {title}
          </h4>
          <p className="text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  );
};


// FAQ Item Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item bg-slate-900/50 border border-cyan-500/20 rounded-xl overflow-hidden
                  hover:border-cyan-400/40 transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left
                 hover:bg-slate-800/50 transition-colors"
      >
        <span className="text-lg font-semibold text-white pr-4">{question}</span>
        <span className={`text-cyan-400 text-2xl transition-transform duration-300 flex-shrink-0
                       ${isOpen ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 pb-5 text-slate-400 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

// Main Component
export default function HowItWorksPage() {
  const headerRef = useRef(null);
  const stepsRef = useRef(null);

  const steps = [
    {
      number: 1,
      icon: UserPlus,
      title: 'Create Account',
      description: 'Sign up for free and complete your profile. Verify your email to start bidding immediately.'
    },
    {
      number: 2,
      icon: Search,
      title: 'Browse Auctions',
      description: 'Explore thousands of items across various categories. Use filters to find exactly what you want.'
    },
    {
      number: 3,
      icon: Gavel,
      title: 'Place Your Bid',
      description: 'Set your maximum bid or place incremental bids. Get real-time notifications when outbid.'
    },
    {
      number: 4,
      icon: Trophy,
      title: 'Win & Collect',
      description: 'Win the auction and complete secure payment. Arrange shipping or pickup with the seller.'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Secure Transactions',
      description: 'All payments are encrypted and protected with industry-leading security measures.'
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Get instant notifications about bid status, auction endings, and new listings.'
    },
    {
      icon: CreditCard,
      title: 'Multiple Payment Options',
      description: 'Pay securely with credit card, PayPal, or cryptocurrency.'
    },
    {
      icon: CheckCircle,
      title: 'Verified Sellers',
      description: 'All sellers are verified and rated by our community for your safety.'
    }
  ];

  const faqs = [
    {
      question: 'How do I start bidding?',
      answer: 'Simply create an account, verify your email, and you can start bidding immediately. No subscription fees required!'
    },
    {
      question: 'What happens if I win an auction?',
      answer: 'You\'ll receive an email notification and instructions for payment. Complete the payment within 48 hours and coordinate with the seller for delivery or pickup.'
    },
    {
      question: 'Can I retract my bid?',
      answer: 'Bids are binding contracts. However, you can retract a bid within the first hour if you made a genuine mistake. Contact support immediately.'
    },
    {
      question: 'How is shipping handled?',
      answer: 'Shipping is arranged between buyer and seller after the auction ends. Shipping costs are specified in each auction listing.'
    },
    {
      question: 'What if the item isn\'t as described?',
      answer: 'We have a buyer protection program. You can open a dispute within 7 days of receiving the item, and we\'ll mediate to ensure fair resolution.'
    }
  ];

  useEffect(() => {
    // Animate header
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Animate feature cards
    gsap.fromTo(
      '.feature-card',
      { opacity: 0, x: -30 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.6, 
        stagger: 0.15,
        ease: 'power2.out',
        delay: 1.5
      }
    );

    // Animate FAQ items
    gsap.fromTo(
      '.faq-item',
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.5, 
        stagger: 0.1,
        ease: 'power2.out',
        delay: 2
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-2/3 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text 
                       bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
            How It Works
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Get started with our auction platform in four simple steps. It's fast, secure, and easy to use.
          </p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full
                        shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
        </div>

        {/* Steps Section */}
        <div ref={stepsRef} className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-4 mb-12">
            {steps.map((step, index) => (
              <StepCard
                key={step.number}
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
                delay={0.2 + index * 0.2}
              />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center text-transparent bg-clip-text 
                       bg-gradient-to-r from-cyan-400 to-blue-500 mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center text-transparent bg-clip-text 
                       bg-gradient-to-r from-cyan-400 to-blue-500 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-slate-900 to-slate-800 
                      border-2 border-cyan-500/30 rounded-2xl p-12
                      shadow-[0_0_50px_rgba(34,211,238,0.2)]">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Bidding?
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied users and discover amazing deals on our auction platform today.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg
                           font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400
                           transition-all duration-300 transform hover:scale-105
                           shadow-[0_0_30px_rgba(34,211,238,0.5)] 
                           hover:shadow-[0_0_50px_rgba(34,211,238,0.8)]">
            Create Free Account
          </button>
        </div>
      </div>
    </div>
  );
}