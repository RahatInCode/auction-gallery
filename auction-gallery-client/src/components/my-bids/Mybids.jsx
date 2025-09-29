import React, { useState, useEffect, useRef } from 'react';
import { Gavel, Clock, TrendingUp, Trophy, X, Search, Filter } from 'lucide-react';
import gsap from 'gsap';

// Bid Card Component
const BidCard = ({ bid, onRemove }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'winning': return 'text-green-400 border-green-400/30 bg-green-500/10';
      case 'outbid': return 'text-red-400 border-red-400/30 bg-red-500/10';
      case 'won': return 'text-blue-400 border-blue-400/30 bg-blue-500/10';
      case 'lost': return 'text-slate-400 border-slate-400/30 bg-slate-500/10';
      default: return 'text-cyan-400 border-cyan-400/30 bg-cyan-500/10';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'winning': return 'Winning';
      case 'outbid': return 'Outbid';
      case 'won': return 'Won';
      case 'lost': return 'Lost';
      default: return 'Active';
    }
  };

  return (
    <div 
      ref={cardRef}
      className="bg-slate-900/50 border border-cyan-500/20 rounded-xl p-6 
                 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]
                 transition-all duration-300 group relative overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        {/* Header with status */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              {bid.title}
            </h3>
            <p className="text-slate-400 text-sm">{bid.category}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(bid.status)}`}>
              {getStatusText(bid.status)}
            </span>
            <button
              onClick={() => onRemove(bid.id)}
              className="text-slate-500 hover:text-red-400 transition-colors p-1"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Bid details grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <p className="text-slate-400 text-xs mb-1">Your Bid</p>
            <p className="text-cyan-400 font-bold text-lg">${bid.yourBid.toLocaleString()}</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <p className="text-slate-400 text-xs mb-1">Current Highest</p>
            <p className="text-white font-bold text-lg">${bid.currentBid.toLocaleString()}</p>
          </div>
        </div>

        {/* Time remaining */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <Clock size={16} className="text-cyan-400" />
            <span className="text-sm">{bid.timeRemaining}</span>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm
                           font-semibold rounded-lg hover:from-cyan-400 hover:to-blue-400
                           transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)]
                           hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
            Place Higher Bid
          </button>
        </div>
      </div>
    </div>
  );
};

// Filter Tabs Component
const FilterTabs = ({ activeFilter, setActiveFilter }) => {
  const filters = ['all', 'winning', 'outbid', 'won', 'lost'];
  
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`px-6 py-2 rounded-lg font-semibold text-sm capitalize transition-all duration-300
                    ${activeFilter === filter
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                      : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/50'
                    }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

// Statistics Component
const Statistics = ({ bids }) => {
  const stats = {
    total: bids.length,
    winning: bids.filter(b => b.status === 'winning').length,
    won: bids.filter(b => b.status === 'won').length,
    totalSpent: bids.filter(b => b.status === 'won').reduce((acc, b) => acc + b.yourBid, 0)
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="stat-card bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500/30 
                    rounded-xl p-6 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <Gavel className="text-cyan-400" size={24} />
          <span className="text-3xl font-bold text-white">{stats.total}</span>
        </div>
        <p className="text-slate-400 text-sm">Total Bids</p>
      </div>

      <div className="stat-card bg-gradient-to-br from-slate-900 to-slate-800 border border-green-500/30 
                    rounded-xl p-6 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <TrendingUp className="text-green-400" size={24} />
          <span className="text-3xl font-bold text-white">{stats.winning}</span>
        </div>
        <p className="text-slate-400 text-sm">Currently Winning</p>
      </div>

      <div className="stat-card bg-gradient-to-br from-slate-900 to-slate-800 border border-blue-500/30 
                    rounded-xl p-6 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <Trophy className="text-blue-400" size={24} />
          <span className="text-3xl font-bold text-white">{stats.won}</span>
        </div>
        <p className="text-slate-400 text-sm">Auctions Won</p>
      </div>

      <div className="stat-card bg-gradient-to-br from-slate-900 to-slate-800 border border-purple-500/30 
                    rounded-xl p-6 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <span className="text-purple-400 text-2xl font-bold">$</span>
          <span className="text-3xl font-bold text-white">{stats.totalSpent.toLocaleString()}</span>
        </div>
        <p className="text-slate-400 text-sm">Total Won Value</p>
      </div>
    </div>
  );
};

// Main My Bids Component
export default function MyBidsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [bids, setBids] = useState([
    {
      id: 1,
      title: 'Vintage Rolex Submariner',
      category: 'Jewelry',
      yourBid: 15000,
      currentBid: 15000,
      status: 'winning',
      timeRemaining: '2d 5h 30m'
    },
    {
      id: 2,
      title: 'MacBook Pro M3 Max',
      category: 'Electronics',
      yourBid: 2800,
      currentBid: 3200,
      status: 'outbid',
      timeRemaining: '1d 12h 15m'
    },
    {
      id: 3,
      title: 'Original Picasso Sketch',
      category: 'Art & Collectibles',
      yourBid: 50000,
      currentBid: 50000,
      status: 'won',
      timeRemaining: 'Ended'
    },
    {
      id: 4,
      title: 'Tesla Model S 2023',
      category: 'Vehicles',
      yourBid: 45000,
      currentBid: 52000,
      status: 'lost',
      timeRemaining: 'Ended'
    },
    {
      id: 5,
      title: 'Rare Pokemon Card Collection',
      category: 'Sports Memorabilia',
      yourBid: 8500,
      currentBid: 8500,
      status: 'winning',
      timeRemaining: '3d 8h 45m'
    }
  ]);

  const headerRef = useRef(null);

  useEffect(() => {
    // Animate header on mount
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Animate stats cards
    gsap.fromTo(
      '.stat-card',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.3 }
    );
  }, []);

  const handleRemoveBid = (id) => {
    setBids(bids.filter(bid => bid.id !== id));
  };

  const filteredBids = bids.filter(bid => {
    const matchesFilter = activeFilter === 'all' || bid.status === activeFilter;
    const matchesSearch = bid.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bid.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text 
                       bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
            My Bids
          </h1>
          <p className="text-slate-400 text-lg">Track and manage all your auction bids</p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full
                        shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
        </div>

        {/* Statistics */}
        <Statistics bids={bids} />

        {/* Search and Filter */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" size={20} />
            <input
              type="text"
              placeholder="Search bids..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/50 border-2 border-cyan-500/30 rounded-lg pl-12 pr-4 py-3 
                       text-white placeholder-slate-500 outline-none transition-all duration-300
                       focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <FilterTabs activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

        {/* Bids Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBids.length > 0 ? (
            filteredBids.map(bid => (
              <BidCard key={bid.id} bid={bid} onRemove={handleRemoveBid} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <Gavel className="mx-auto text-slate-600 mb-4" size={64} />
              <p className="text-slate-400 text-lg">No bids found</p>
              <p className="text-slate-600 text-sm mt-2">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}