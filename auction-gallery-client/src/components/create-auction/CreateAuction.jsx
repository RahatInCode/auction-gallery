import React, { useState, useEffect, useRef } from 'react';
import { Upload, Calendar, DollarSign, Tag, FileText, Sparkles } from 'lucide-react';
import gsap from 'gsap';

// Reusable Input Component with futuristic styling
const FuturisticInput = ({ icon, label, type = "text", ...props }) => {
  const IconComponent = icon;
  return (
    <div className="form-field mb-6">
      <label className="block text-cyan-300 text-sm font-semibold mb-2 tracking-wider">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400">
          <IconComponent size={20} />
        </div>
        <input
          type={type}
          className="w-full bg-slate-900/50 border-2 border-cyan-500/30 rounded-lg pl-12 pr-4 py-3 
                   text-white placeholder-slate-500 outline-none transition-all duration-300
                   focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]
                   hover:border-cyan-400/50"
          {...props}
        />
      </div>
    </div>
  );
};

// Reusable Textarea Component
const FuturisticTextarea = ({ icon, label, ...props }) => {
  const IconComponent = icon;
  return (
    <div className="form-field mb-6">
      <label className="block text-cyan-300 text-sm font-semibold mb-2 tracking-wider">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-4 text-cyan-400">
          <IconComponent size={20} />
        </div>
        <textarea
          className="w-full bg-slate-900/50 border-2 border-cyan-500/30 rounded-lg pl-12 pr-4 py-3 
                   text-white placeholder-slate-500 outline-none transition-all duration-300
                   focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]
                   hover:border-cyan-400/50 min-h-[120px] resize-none"
          {...props}
        />
      </div>
    </div>
  );
};

// Reusable Select Component
const FuturisticSelect = ({ icon, label, options, ...props }) => {
  const IconComponent = icon;
  return (
    <div className="form-field mb-6">
      <label className="block text-cyan-300 text-sm font-semibold mb-2 tracking-wider">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 z-10">
          <IconComponent size={20} />
        </div>
        <select
          className="w-full bg-slate-900/50 border-2 border-cyan-500/30 rounded-lg pl-12 pr-4 py-3 
                   text-white outline-none transition-all duration-300 appearance-none cursor-pointer
                   focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]
                   hover:border-cyan-400/50"
          {...props}
        >
          <option value="" className="bg-slate-900">Select a category</option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-slate-900">
              {opt}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-400">
          ▼
        </div>
      </div>
    </div>
  );
};

// Image Upload Component
const ImageUpload = ({ onImageSelect, selectedImage }) => {
  const fileInputRef = useRef(null);

  return (
    <div className="form-field mb-6">
      <label className="block text-cyan-300 text-sm font-semibold mb-2 tracking-wider">
        Auction Image
      </label>
      <div
        onClick={() => fileInputRef.current?.click()}
        className="relative border-2 border-dashed border-cyan-500/30 rounded-lg p-8 
                 bg-slate-900/30 cursor-pointer transition-all duration-300
                 hover:border-cyan-400 hover:bg-slate-900/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
                 group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={onImageSelect}
          className="hidden"
        />
        <div className="text-center">
          <Upload className="mx-auto text-cyan-400 group-hover:scale-110 transition-transform duration-300" size={48} />
          <p className="text-slate-400 mt-4">
            {selectedImage ? selectedImage.name : 'Click to upload image'}
          </p>
          <p className="text-slate-600 text-sm mt-2">PNG, JPG, GIF up to 10MB</p>
        </div>
      </div>
    </div>
  );
};

// Success Popup Component
const SuccessPopup = ({ show, onClose }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    if (show && popupRef.current) {
      gsap.fromTo(
        popupRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div
        ref={popupRef}
        className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-cyan-400 
                 rounded-2xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(34,211,238,0.5)]"
      >
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mb-6
                        animate-pulse">
            <Sparkles className="text-cyan-400" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Auction Created!</h3>
          <p className="text-slate-300 mb-6">
            Your auction has been successfully created and is now live.
          </p>
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold 
                     rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all duration-300
                     shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Component
export default function CreateAuctionPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startingBid: '',
    category: '',
    endDate: '',
    image: null
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  
  const headerRef = useRef(null);
  const formRef = useRef(null);

  // Categories for dropdown
  const categories = [
    'Electronics',
    'Art & Collectibles',
    'Vehicles',
    'Real Estate',
    'Fashion',
    'Jewelry',
    'Sports Memorabilia',
    'Antiques',
    'Other'
  ];

  // GSAP Animations on mount
  useEffect(() => {
    // Animate header
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Staggered form field animations
    const fields = document.querySelectorAll('.form-field');
    gsap.fromTo(
      fields,
      { x: -50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.3
      }
    );
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle image selection
  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    // Validate required fields
    if (!formData.title || !formData.description || !formData.startingBid || 
        !formData.category || !formData.endDate) {
      alert('Please fill in all required fields');
      return;
    }
    
    console.log('Auction Data:', formData);
    setShowSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        title: '',
        description: '',
        startingBid: '',
        category: '',
        endDate: '',
        image: null
      });
      setImageFile(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <div ref={headerRef} className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text 
                       bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
            Create Auction
          </h1>
          <p className="text-slate-400 text-lg">List your item and start bidding</p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full
                        shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
        </div>

        {/* Form Section */}
        <div ref={formRef} className="bg-slate-900/40 backdrop-blur-lg rounded-2xl p-8 md:p-12 
                                    border border-cyan-500/20 shadow-[0_0_50px_rgba(34,211,238,0.1)]">
          <div>
            {/* Auction Title */}
            <FuturisticInput
              icon={Tag}
              label="Auction Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter auction title"
            />

            {/* Description */}
            <FuturisticTextarea
              icon={FileText}
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your item in detail..."
            />

            {/* Two column layout for desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Starting Bid */}
              <FuturisticInput
                icon={DollarSign}
                label="Starting Bid"
                type="number"
                name="startingBid"
                value={formData.startingBid}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
              />

              {/* Category */}
              <FuturisticSelect
                icon={Tag}
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={categories}
              />
            </div>

            {/* End Date/Time */}
            <FuturisticInput
              icon={Calendar}
              label="End Date & Time"
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />

            {/* Image Upload */}
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={imageFile}
            />

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full py-4 px-8 bg-gradient-to-r from-cyan-500 to-blue-500 
                       text-white font-bold text-lg rounded-lg
                       hover:from-cyan-400 hover:to-blue-400
                       transition-all duration-300 transform hover:scale-105
                       shadow-[0_0_30px_rgba(34,211,238,0.5)] 
                       hover:shadow-[0_0_50px_rgba(34,211,238,0.8)]
                       focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 
                       focus:ring-offset-slate-900"
            >
              <span className="flex items-center justify-center gap-2">
                <Sparkles size={24} />
                Create Auction
              </span>
            </button>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-slate-500 mt-8 text-sm">
          All auctions are subject to our terms and conditions
        </p>
      </div>

      {/* Success Popup */}
      <SuccessPopup show={showSuccess} onClose={() => setShowSuccess(false)} />
    </div>
  );
}