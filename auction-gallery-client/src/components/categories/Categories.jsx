import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  Palette, Watch, Gem, Shirt, Laptop, Sofa, 
  Music, Camera, Book, Trophy, Car, Pizza,
  Search, Filter, TrendingUp, Clock, ChevronRight,
  Star, X
} from 'lucide-react';

// Categories Data
const categoriesData = [
  { 
    id: 1, 
    name: "Digital Art", 
    icon: <Palette className="w-8 h-8" />, 
    count: 234, 
    activeAuctions: 45,
    gradient: "from-purple-600 to-blue-600",
    description: "NFTs, illustrations, and digital masterpieces"
  },
  { 
    id: 2, 
    name: "Watches & Jewelry", 
    icon: <Watch className="w-8 h-8" />, 
    count: 156, 
    activeAuctions: 32,
    gradient: "from-amber-600 to-orange-600",
    description: "Luxury timepieces and precious gems"
  },
  { 
    id: 3, 
    name: "Collectibles", 
    icon: <Gem className="w-8 h-8" />, 
    count: 412, 
    activeAuctions: 78,
    gradient: "from-green-600 to-teal-600",
    description: "Rare items, memorabilia, and vintage finds"
  },
  { 
    id: 4, 
    name: "Fashion", 
    icon: <Shirt className="w-8 h-8" />, 
    count: 287, 
    activeAuctions: 56,
    gradient: "from-pink-600 to-rose-600",
    description: "Designer clothing, sneakers, and accessories"
  },
  { 
    id: 5, 
    name: "Electronics", 
    icon: <Laptop className="w-8 h-8" />, 
    count: 198, 
    activeAuctions: 41,
    gradient: "from-indigo-600 to-purple-600",
    description: "Gadgets, computers, and tech devices"
  },
  { 
    id: 6, 
    name: "Furniture", 
    icon: <Sofa className="w-8 h-8" />, 
    count: 143, 
    activeAuctions: 28,
    gradient: "from-cyan-600 to-blue-600",
    description: "Vintage and modern home furnishings"
  },
  { 
    id: 7, 
    name: "Musical Instruments", 
    icon: <Music className="w-8 h-8" />, 
    count: 89, 
    activeAuctions: 19,
    gradient: "from-red-600 to-pink-600",
    description: "Guitars, pianos, and rare instruments"
  },
  { 
    id: 8, 
    name: "Photography", 
    icon: <Camera className="w-8 h-8" />, 
    count: 124, 
    activeAuctions: 25,
    gradient: "from-yellow-600 to-orange-600",
    description: "Cameras, lenses, and photography gear"
  },
  { 
    id: 9, 
    name: "Books & Comics", 
    icon: <Book className="w-8 h-8" />, 
    count: 267, 
    activeAuctions: 52,
    gradient: "from-emerald-600 to-green-600",
    description: "First editions, rare books, and comics"
  },
  { 
    id: 10, 
    name: "Sports Memorabilia", 
    icon: <Trophy className="w-8 h-8" />, 
    count: 178, 
    activeAuctions: 34,
    gradient: "from-blue-600 to-indigo-600",
    description: "Signed items, jerseys, and collectibles"
  },
  { 
    id: 11, 
    name: "Automobiles", 
    icon: <Car className="w-8 h-8" />, 
    count: 56, 
    activeAuctions: 12,
    gradient: "from-slate-600 to-gray-700",
    description: "Classic cars, motorcycles, and vehicles"
  },
  { 
    id: 12, 
    name: "Food & Wine", 
    icon: <Pizza className="w-8 h-8" />, 
    count: 94, 
    activeAuctions: 21,
    gradient: "from-orange-600 to-red-600",
    description: "Rare wines, gourmet items, and experiences"
  }
];

// Header Component
const CategoriesHeader = ({ searchTerm, setSearchTerm }) => {
  const titleRef = React.useRef(null);

  useEffect(() => {
    gsap.fromTo(titleRef.current.children,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djRoLTR2LTRoNHptLTggOHY0aC00di00aDR6bTE2IDB2NGgtNHYtNGg0em0tOCA4djRoLTR2LTRoNHptOCAwdjRoLTR2LTRoNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div ref={titleRef} className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Categories</span>
          </h1>
          <p className="text-xl text-purple-200">Discover amazing items across all categories</p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto" data-aos="fade-up">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/80 backdrop-blur-sm border border-purple-500/30 text-white pl-16 pr-6 py-5 rounded-2xl text-lg focus:outline-none focus:border-purple-500 transition-all duration-300"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Stats Bar Component
const StatsBar = ({ filteredCount }) => {
  return (
    <div className="bg-slate-900 border-b border-slate-800">
      <div className="container mx-auto px-6 py-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-8">
            <div>
              <div className="text-3xl font-bold text-white">{filteredCount}</div>
              <div className="text-sm text-slate-400">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">
                {categoriesData.reduce((sum, cat) => sum + cat.activeAuctions, 0)}
              </div>
              <div className="text-sm text-slate-400">Active Auctions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-400">
                {categoriesData.reduce((sum, cat) => sum + cat.count, 0)}
              </div>
              <div className="text-sm text-slate-400">Total Items</div>
            </div>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Category Card Component
const CategoryCard = ({ category, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 50}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 cursor-pointer"
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
      
      {/* Content */}
      <div className="relative z-10 p-8">
        {/* Icon */}
        <div className={`bg-gradient-to-br ${category.gradient} w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
          {category.icon}
        </div>

        {/* Title & Description */}
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-600 transition-all duration-300">
          {category.name}
        </h3>
        <p className="text-slate-400 text-sm mb-6">{category.description}</p>

        {/* Stats */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="text-2xl font-bold text-purple-400">{category.count}</div>
            <div className="text-xs text-slate-500">Total Items</div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-green-400 font-semibold">
              <Clock className="w-4 h-4" />
              <span>{category.activeAuctions}</span>
            </div>
            <div className="text-xs text-slate-500">Live Now</div>
          </div>
        </div>

        {/* Button */}
        <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          isHovered 
            ? `bg-gradient-to-r ${category.gradient} text-white` 
            : 'bg-slate-800 text-slate-300'
        }`}>
          Explore Category
          <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
        </button>
      </div>

      {/* Live Badge */}
      {category.activeAuctions > 20 && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          HOT
        </div>
      )}
    </div>
  );
};

// Featured Categories Component
const FeaturedCategories = () => {
  const featured = categoriesData.slice(0, 3);

  return (
    <div className="bg-slate-950 py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Trending This Week</h2>
            <p className="text-slate-400">Most popular categories right now</p>
          </div>
          <TrendingUp className="w-8 h-8 text-purple-400" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((category, index) => (
            <div
              key={category.id}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className={`relative bg-gradient-to-br ${category.gradient} p-8 rounded-2xl overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-300`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    {category.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                    ))}
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-white/80 mb-4">{category.description}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-xl">{category.activeAuctions} Live</span>
                  <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Component
export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCategories, setFilteredCategories] = useState(categoriesData);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50
    });
  }, []);

  useEffect(() => {
    const filtered = categoriesData.filter(category =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCategories(filtered);
  }, [searchTerm]);

  return (
    <div className="bg-slate-950 min-h-screen">
      <CategoriesHeader searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <StatsBar filteredCount={filteredCategories.length} />
      <FeaturedCategories />
      
      {/* All Categories Grid */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-white mb-12" data-aos="fade-up">
          All Categories
        </h2>
        
        {filteredCategories.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCategories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20" data-aos="fade-up">
            <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-400 mb-2">No categories found</h3>
            <p className="text-slate-500">Try searching with different keywords</p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 py-20">
        <div className="container mx-auto px-6 text-center" data-aos="zoom-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Can't Find Your Category?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            We're always adding new categories. Request one and be the first to know when it launches!
          </p>
          <button className="px-10 py-5 bg-white text-purple-900 text-lg font-bold rounded-full hover:bg-slate-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            Request Category
          </button>
        </div>
      </div>
    </div>
  );
}