import { useState, useMemo, useEffect, FormEvent } from 'react';
import { 
  Search, 
  Tag, 
  Trash2, 
  Send, 
  Plus, 
  Check, 
  MessageSquare, 
  Globe, 
  Droplet, 
  Leaf, 
  User, 
  X, 
  ChevronRight, 
  Heart, 
  ShoppingBag, 
  Filter, 
  ArrowRight,
  Sparkles,
  Info
} from 'lucide-react';

interface Listing {
  id: string;
  title: string;
  brand: string;
  size: string;
  condition: string;
  price: number;
  category: string;
  description: string;
  co2Saved: number; // in kg
  waterSaved: number; // in gallons
  image: string;
  seller: string;
  sellerAvatar: string;
  isBought: boolean;
  date: string;
}

interface Message {
  id: string;
  sellerName: string;
  sender: 'user' | 'seller';
  text: string;
  timestamp: string;
}

const PRE_SEEDED_LISTINGS: Listing[] = [
  {
    id: 'l1',
    title: 'Ivory Organic Linen Summer Dress',
    brand: 'Eileen Fisher',
    size: 'M',
    condition: 'Excellent / Like New',
    price: 68,
    category: 'Dresses',
    description: 'Beautiful 100% organic linen wrap dress. Breathable, relaxed midi length, perfect for warm summer days. Wear-resistant flax canvas material.',
    co2Saved: 12,
    waterSaved: 1200,
    image: '/src/assets/images/organic_linen_dress_1781540543170.jpg',
    seller: '@organic_grace',
    sellerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-12'
  },
  {
    id: 'l2',
    title: 'Sage Recycled Knit Wool Sweater',
    brand: 'Patagonia',
    size: 'S',
    condition: 'Great / Gently Used',
    price: 54,
    category: 'Knitwear',
    description: 'Chunky recycled wool and organic cotton blend knit. Incredibly cozy, tinted using low-impact plant dyes. Features elegant ribbed sleeve mock details.',
    co2Saved: 18,
    waterSaved: 2400,
    image: '/src/assets/images/recycled_knit_sweater_1781540560097.jpg',
    seller: '@vintage_soul',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-14'
  },
  {
    id: 'l3',
    title: 'Upcycled Patchwork Light-Wash Denim',
    brand: 'Nudie Jeans',
    size: '30x32',
    condition: 'Excellent / Upcycled',
    price: 78,
    category: 'Denim',
    description: 'Crafted from pure organic denim cotton. Hand-repaired patchwork detailing with reinforced safety threads. A piece that lasts a lifetime.',
    co2Saved: 15,
    waterSaved: 3100,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80',
    seller: '@earth_loops',
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-15'
  },
  {
    id: 'l4',
    title: 'Organic Earth Trench Overcoat',
    brand: 'Studio Organic',
    size: 'L',
    condition: 'New with Tags',
    price: 110,
    category: 'Outerwear',
    description: 'Sturdy sustainable utility trench coat made with blended hemp fibers and pesticide-free cotton carding. Generous fit with adjustable tie options.',
    co2Saved: 22,
    waterSaved: 4200,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80',
    seller: '@vintage_soul',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-11'
  },
  {
    id: 'l5',
    title: 'Minimalist Raw Silk Slip Top',
    brand: 'Raw Cut',
    size: 'XS',
    condition: 'Great / Gently Used',
    price: 36,
    category: 'Dresses',
    description: 'Cruelty-free silk spun directly by local artisan cooperatives. Soft sandwashed tan texture, highly breathable, subtle adjustable straps.',
    co2Saved: 9,
    waterSaved: 950,
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=500&q=80',
    seller: '@organic_grace',
    sellerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-13'
  },
  {
    id: 'l6',
    title: 'Vintage Recycled Fleece Pullover',
    brand: 'Columbia Eco',
    size: 'XL',
    condition: 'Good / Loved',
    price: 45,
    category: 'Outerwear',
    description: 'Insulating winter fleece crafted entirely out of recycled soda bottles. Cozy earth-toned pattern detailing. Perfect campfire outer shield.',
    co2Saved: 16,
    waterSaved: 2100,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80',
    seller: '@rustic_loops',
    sellerAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80',
    isBought: false,
    date: '2026-06-10'
  }
];

const PRE_SEEDED_MESSAGES: Message[] = [
  {
    id: 'm1',
    sellerName: '@organic_grace',
    sender: 'seller',
    text: 'Hi Elena! The Linen dress fits perfectly true-to-size. Yes, I can ship it first class out tomorrow if you purchase today!',
    timestamp: 'Yesterday'
  },
  {
    id: 'm2',
    sellerName: '@vintage_soul',
    sender: 'user',
    text: 'Hello! I love the recycled Sage knit. Does it feel itchy on or is the wool soft?',
    timestamp: 'Today, 8:43 AM'
  },
  {
    id: 'm3',
    sellerName: '@vintage_soul',
    sender: 'seller',
    text: 'It is incredibly soft cotton/wool blend! No scratchiness at all because it is lined with bamboo rayon along the collars.',
    timestamp: 'Today, 8:52 AM'
  }
];

export default function App() {
  // App state
  const [listings, setListings] = useState<Listing[]>(() => {
    const saved = localStorage.getItem('savean_listings');
    return saved ? JSON.parse(saved) : PRE_SEEDED_MESSAGES ? PRE_SEEDED_LISTINGS : PRE_SEEDED_LISTINGS;
  });
  
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('savean_messages');
    return saved ? JSON.parse(saved) : PRE_SEEDED_MESSAGES;
  });

  const [activeTab, setActiveTab] = useState<'all' | 'Dresses' | 'Knitwear' | 'Denim' | 'Outerwear'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeller, setSelectedSeller] = useState('@vintage_soul');
  const [p2pInputText, setP2pInputText] = useState('');
  
  // App Spotlights
  const [followedSellers, setFollowedSellers] = useState<Record<string, boolean>>({
    '@vintage_soul': true,
    '@organic_grace': false,
    '@earth_loops': false,
  });

  // Modal State
  const [activeDetailListing, setActiveDetailListing] = useState<Listing | null>(null);
  
  // Notification alert state
  const [notification, setNotification] = useState<string | null>(null);

  // Listing Form State
  const [newTitle, setNewTitle] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newSize, setNewSize] = useState('M');
  const [newCondition, setNewCondition] = useState('Excellent / Like New');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Knitwear');
  const [newDescription, setNewDescription] = useState('');
  const [ecoTemplate, setEcoTemplate] = useState<'linen' | 'cotton' | 'wool' | 'denim'>('linen');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('savean_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('savean_messages', JSON.stringify(messages));
  }, [messages]);

  // Show notification helpers
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Follow seller logic
  const toggleFollow = (username: string) => {
    const nextVal = !followedSellers[username];
    setFollowedSellers(prev => ({ ...prev, [username]: nextVal }));
    triggerNotification(nextVal ? `You are now following ${username}!` : `Unfollowed ${username}.`);
  };

  // Buy listing logic
  const handlePurchase = (listingId: string) => {
    setListings(prev => prev.map(item => {
      if (item.id === listingId) {
        return { ...item, isBought: true };
      }
      return item;
    }));
    
    const targetItem = listings.find(i => i.id === listingId);
    if (targetItem) {
      triggerNotification(`🎉 Congratulations! You bought: "${targetItem.title}"! ${targetItem.waterSaved.toLocaleString()} gal. of water saved.`);
    }
    setActiveDetailListing(null);
  };

  // Auto-respond generator for chat simulation to make it lively!
  const triggerSellerAutoReply = (sellerName: string, userMessage: string) => {
    const replies: string[] = [
      `Thanks for your message! The item holds excellent condition. I usually ship with offset carbon-neutral postage within 24 hours.`,
      `Oh great question! Yes indeed, it is washed only in fragrance-free eco detergent. Let me know if you would like me to put this on hold.`,
      `Hi! Yes, I accept reasonable sustainable minded offers. What price were you hoping for?`,
      `Hello! Appreciate the interest in pre-loved circularly sourced pieces. Feel free to purchase directly, the tracking code exports automatically.`
    ];
    
    setTimeout(() => {
      const idx = Math.floor(Math.random() * replies.length);
      const autoMsg: Message = {
        id: `m-auto-${Date.now()}`,
        sellerName: sellerName,
        sender: 'seller',
        text: replies[idx],
        timestamp: 'Just Now'
      };
      setMessages(prev => [...prev, autoMsg]);
    }, 1200);
  };

  // Send message logic
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!p2pInputText.trim()) return;

    const userMsg: Message = {
      id: `m-user-${Date.now()}`,
      sellerName: selectedSeller,
      sender: 'user',
      text: p2pInputText,
      timestamp: 'Just Now'
    };

    setMessages(prev => [...prev, userMsg]);
    const textSent = p2pInputText;
    setP2pInputText('');
    
    // Trigger seller auto-reply
    triggerSellerAutoReply(selectedSeller, textSent);
  };

  // Sell item logic
  const handleCreateListing = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPrice) {
      triggerNotification('Please enter a listing title and price.');
      return;
    }

    // Dynamic eco metrics calculated from template
    let finalCO2 = 10;
    let finalWater = 1500;
    let mockImg = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80';

    if (ecoTemplate === 'linen') {
      finalCO2 = 14;
      finalWater = 1800;
      mockImg = '/src/assets/images/organic_linen_dress_1781540543170.jpg';
    } else if (ecoTemplate === 'cotton') {
      finalCO2 = 11;
      finalWater = 2900;
      mockImg = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80';
    } else if (ecoTemplate === 'wool') {
      finalCO2 = 20;
      finalWater = 3400;
      mockImg = '/src/assets/images/recycled_knit_sweater_1781540560097.jpg';
    } else if (ecoTemplate === 'denim') {
      finalCO2 = 16;
      finalWater = 3800;
      mockImg = 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80';
    }

    const created: Listing = {
      id: `l-new-${Date.now()}`,
      title: newTitle,
      brand: newBrand || 'Handmade / Vintage',
      size: newSize,
      condition: newCondition,
      price: Number(newPrice),
      category: newCategory,
      description: newDescription || `Beautifully curated sustainable pre-loved garment. Hand-screened for pristine preservation of fibers. Circular loops in active service of our climate.`,
      co2Saved: finalCO2,
      waterSaved: finalWater,
      image: mockImg,
      seller: '@sav_user',
      sellerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      isBought: false,
      date: new Date().toISOString().split('T')[0]
    };

    setListings(prev => [created, ...prev]);
    
    // reset form fields
    setNewTitle('');
    setNewBrand('');
    setNewPrice('');
    setNewDescription('');
    
    triggerNotification(`🌱 Successfully listed "${newTitle}"! Added ${finalWater.toLocaleString()} gal. saved to collective impact.`);
  };

  // Delete a listing if listed by @sav_user (own item deletion)
  const handleDeleteOwnListing = (listingId: string, title: string) => {
    setListings(prev => prev.filter(i => i.id !== listingId));
    triggerNotification(`Removed listing "${title}".`);
  };

  // Filter listings based on category selection & Search query
  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const matchCategory = activeTab === 'all' || item.category === activeTab;
      const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.seller.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [listings, activeTab, searchQuery]);

  // Aggregate global community stats
  const aggregateStats = useMemo(() => {
    let communityWater = 14250;
    let communityCO2 = 382;
    let verifiedPurchasedCount = 0;

    listings.forEach(item => {
      if (item.isBought) {
        communityWater += item.waterSaved;
        communityCO2 += item.co2Saved;
        verifiedPurchasedCount++;
      }
    });

    return {
      water: communityWater,
      co2: communityCO2,
      savedCount: verifiedPurchasedCount
    };
  }, [listings]);

  // Messages filtered by current active chat seller
  const activeConversationMessages = useMemo(() => {
    return messages.filter(m => m.sellerName === selectedSeller);
  }, [messages, selectedSeller]);

  return (
    <div id="savean-app" className="min-h-screen bg-bg transition-colors duration-200">
      
      {/* Dynamic Pop-up Notifications */}
      {notification && (
        <div id="toast-notif" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-earth text-[#FDFCF8] px-6 py-4 rounded-full shadow-xl border border-accent/20 animate-bounce">
          <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          <span className="text-sm font-semibold tracking-wide font-sans">{notification}</span>
          <button onClick={() => setNotification(null)} className="hover:opacity-85 text-accent">
            <X className="w-4 h-4 ml-2" />
          </button>
        </div>
      )}

      {/* Main Bento Responsive Grid Container */}
      <div className="max-w-[1400px] mx-auto px-4 py-6 md:py-8">
        
        {/* Row 1: Header Dashboard Segment */}
        <header id="main-header" className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center mb-6 bg-white p-5 rounded-[24px] border border-card-border">
          
          {/* Logo Brand Title */}
          <div className="md:col-span-1 flex items-center justify-between md:justify-start gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center shadow-inner">
                <span className="text-[#FDFCF8] font-black font-display text-xl tracking-wider">S</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-black font-display tracking-tight text-earth">SAVEAN</h1>
                <p className="text-[10px] tracking-widest text-[#84967A] uppercase font-bold">Circular Peer-to-Peer</p>
              </div>
            </div>
            {/* Status indicator - Architectural Honesty: kept clean, tidy and functional */}
          </div>

          {/* Search Bar Widget (Integrated Bento element matching design theme) */}
          <div id="header-search" className="md:col-span-2 relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 h-5 text-earth/50" />
            </div>
            <input
              type="text"
              placeholder="Search pre-loved apparel, silk, Patagonia, @vintage_soul..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg py-3 pl-12 pr-4 rounded-full text-sm text-ink placeholder:text-earth/40 border border-card-border focus:outline-none focus:ring-2 focus:ring-sage/40 transition-all font-sans"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-earth hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* User Status Profile Card */}
          <div id="user-profile" className="md:col-span-1 flex items-center justify-end gap-3 font-sans border-t pt-3 md:pt-0 md:border-t-0 border-[#EAE8E0]">
            <div className="text-right">
              <p className="text-xs font-semibold text-earth/70">Eco Seller</p>
              <p className="text-sm font-extrabold text-earth">Elena Vance</p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" 
                alt="Elena" 
                className="w-11 h-11 rounded-full object-cover border-2 border-sage/60"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-sage rounded-full border-2 border-white"></span>
            </div>
          </div>
        </header>

        {/* Categories Tab Bar */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none font-sans">
          {(['all', 'Dresses', 'Knitwear', 'Denim', 'Outerwear'] as const).map(tab => (
            <button
              key={tab}
              id={`tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 capitalize ${
                activeTab === tab
                  ? 'bg-earth text-white shadow-md'
                  : 'bg-white text-earth hover:bg-[#F3F1ED] border border-card-border'
              }`}
            >
              {tab === 'all' ? 'All Pieces' : tab}
            </button>
          ))}
        </div>

        {/* Bento Board Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          
          {/* Card 1: Brand Curation Hero Box (Saves Space, col-span-2, row-span-2) */}
          <div id="bento-campaign-hero" className="col-span-1 md:col-span-2 bg-[#EFECE5] rounded-[32px] p-8 relative overflow-hidden border border-card-border min-h-[300px] flex flex-col justify-between">
            <div className="z-10">
              <span className="bg-sage text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Featured Campaign
              </span>
              <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-earth mt-4 leading-none">
                Sustainable style,<br />redefined by you.
              </h2>
              <p className="text-sm text-earth/80 mt-3 font-sans max-w-sm">
                A community where pre-loved items carry memories—reducing textile landfill, carbon weights, and high-impact water toxicity.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-6 items-center z-10 font-sans">
              <button 
                onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
                className="bg-earth hover:bg-ink text-white px-6 py-3 rounded-full font-bold text-xs flex items-center gap-2 transition-all"
              >
                Explore Active Circular Feed <ArrowRight className="w-4 h-4" />
              </button>
              <a 
                href="#impact-audit"
                className="border-2 border-earth/40 hover:border-earth text-earth px-5 py-2.5 rounded-full font-bold text-xs transition-all bg-white/45"
              >
                Impact Audit
              </a>
            </div>

            {/* Aesthetic geometric circles that convey sustainability loop */}
            <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-sage/10 rounded-full" />
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-accent/10 rounded-full" />
          </div>

          {/* Card 2: Personal & Global Eco Impact Tracker (1x1 Widget) */}
          <div id="impact-audit" className="bg-white rounded-[24px] p-6 border border-card-border flex flex-col justify-between h-[300px]">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-earth/50">Eco Handprint</span>
                <span className="text-[10px] uppercase font-bold text-sage bg-sage/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                  <Globe className="w-3 h-3 animate-spin" /> Live Metrics
                </span>
              </div>
              
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#84967A]">
                    <Droplet className="w-5 h-5 text-blue-500 fill-blue-500/10" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-blue-900 leading-none font-display">
                      {aggregateStats.water.toLocaleString()}
                    </h4>
                    <p className="text-[11px] text-earth/60 font-sans">Gallons of water saved overall</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-green-600 fill-green-600/10" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-green-950 leading-none font-display">
                      {aggregateStats.co2.toLocaleString()} <span className="text-xs font-normal">kg</span>
                    </h4>
                    <p className="text-[11px] text-earth/60 font-sans">Equivalent carbon emissions offset</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-card-border pt-4 mt-auto font-sans">
              <div className="text-xs text-earth/70 flex justify-between items-center">
                <span>Verified circular sales</span>
                <span className="font-extrabold text-earth font-display text-sm">{aggregateStats.savedCount} items</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-1.5 mt-2 overflow-hidden">
                <div className="bg-sage h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (aggregateStats.savedCount / 10) * 100)}%` }}></div>
              </div>
            </div>
          </div>

          {/* Card 3: Seller Spotlight (bg-sage, white text) */}
          <div id="bento-seller-spotlight" className="bg-sage rounded-[24px] p-6 border border-card-border text-white flex flex-col justify-between h-[300px] relative overflow-hidden">
            <div className="z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FDFCF8]/70">Curator Spotlight</span>
              <div className="flex items-center gap-3 mt-4">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
                  alt="Vintage Soul" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FDFCF8]/30 shadow-md"
                />
                <div>
                  <h3 className="font-bold text-lg leading-tight font-display text-[#FDFCF8]">@vintage_soul</h3>
                  <p className="text-[11px] text-white/80 font-sans">Climate First Champion</p>
                  <p className="text-[10px] text-white/50 font-sans">Star Rated (4.9★)</p>
                </div>
              </div>
              
              <p className="text-xs text-white/85 mt-4 font-sans leading-relaxed">
                "Curating chunky knitwear and protective outerwear from deadstock. Circularity begins with care."
              </p>
            </div>

            <div className="flex justify-between items-center z-10 select-none font-sans mt-4">
              <button 
                onClick={() => { setSelectedSeller('@vintage_soul'); triggerNotification("Opened conversation with @vintage_soul"); }}
                className="text-xs bg-white text-sage px-3 py-1.5 rounded-full font-bold hover:bg-opacity-90 active:scale-95 transition-all inline-flex items-center gap-1 cursor-pointer"
              >
                Chat
              </button>
              <button 
                onClick={() => toggleFollow('@vintage_soul')}
                className={`text-xs px-3.5 py-1.5 rounded-full font-bold border transition-all ${
                  followedSellers['@vintage_soul']
                    ? 'bg-transparent text-white border-white/60'
                    : 'bg-stone-900 border-stone-900 text-white shadow-sm'
                }`}
              >
                {followedSellers['@vintage_soul'] ? '✓ Following' : 'Follow'}
              </button>
            </div>
            
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full"></div>
          </div>

        </div>

        {/* Row 2: Secondary Grid Layout (Listings Feed + Messaging + Sell Form) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          
          {/* Main Marketplace Apparel Feed (Spans 3 Columns on desktop for high-end look) */}
          <div id="marketplace-feed" className="md:col-span-3">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-extrabold text-earth font-display tracking-tight flex items-center gap-2">
                <span>Active Listings</span>
                <span className="text-xs bg-sage/20 text-sage px-2.5 py-0.5 rounded-full font-sans">
                  {filteredListings.length} Curated pieces
                </span>
              </h2>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-sage font-semibold underline hover:text-earth"
                >
                  Clear search filters
                </button>
              )}
            </div>

            {filteredListings.length === 0 ? (
              <div className="bg-white rounded-[24px] p-12 text-center border border-card-border font-sans">
                <ShoppingBag className="w-12 h-12 text-earth/25 mx-auto mb-3" />
                <h3 className="text-base font-bold text-earth">No sustainable gear matches your criteria</h3>
                <p className="text-xs text-earth/50 mt-1 max-w-sm mx-auto">
                  Try clearing your search keyword, selecting "All Pieces" at the top, or be the first to list yours on SAVEAN!
                </p>
                <button
                  onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
                  className="mt-4 bg-earth text-[#FDFCF8] text-xs font-bold px-5 py-2.5 rounded-full"
                >
                  Show All Garments
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map(item => (
                  <div 
                    key={item.id}
                    id={`listing-${item.id}`}
                    className={`bg-white rounded-[24px] overflow-hidden border border-card-border hover:shadow-lg transition-all flex flex-col relative group ${
                      item.isBought ? 'opacity-70 grayscale-35' : ''
                    }`}
                  >
                    
                    {/* Eco Score Water Drop Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-extrabold text-sage flex items-center gap-1 z-10 border border-card-border shadow-sm">
                      <Droplet className="w-3.5 h-3.5 text-blue-500 fill-blue-500/10" />
                      <span>-{item.waterSaved.toLocaleString()} gal</span>
                    </div>

                    {/* Category Label Badge */}
                    <div className="absolute top-3 right-3 bg-earth text-white px-2.5 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase z-10">
                      {item.category}
                    </div>

                    {/* Clothing Image View */}
                    <div className="relative aspect-square w-full bg-stone-100 overflow-hidden cursor-pointer" onClick={() => setActiveDetailListing(item)}>
                      {item.image.startsWith('/') ? (
                        <div className="w-full h-full bg-[#EAE8E0] relative flex items-center justify-center">
                          {/* Fallback pattern to beautiful image placeholder if custom local path unavailable */}
                          <div className="text-center p-4">
                            <span className="text-5xl">👗</span>
                            <p className="text-[11px] font-bold mt-2 text-earth">{item.title}</p>
                            <p className="text-[10px] text-[#84967A]">{item.brand}</p>
                          </div>
                        </div>
                      ) : (
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      
                      {/* Price Tag Overlay */}
                      <div className="absolute bottom-3 right-3 bg-white border border-[#EEE] py-1 px-3 rounded-xl font-black text-stone-900 group-hover:scale-105 transition-transform font-display shadow-sm">
                        ${item.price}
                      </div>

                      {/* Sold overlay */}
                      {item.isBought && (
                        <div className="absolute inset-0 bg-[#EFECE5]/80 flex flex-col items-center justify-center text-center">
                          <span className="bg-earth text-[#FDFCF8] text-xs tracking-wider font-extrabold uppercase py-1.5 px-4 rounded-full">
                            Circular Sold
                          </span>
                          <span className="text-[10px] font-semibold text-earth mt-1 font-sans">Saving offsets logged</span>
                        </div>
                      )}
                    </div>

                    {/* Content text description */}
                    <div className="p-5 flex-grow flex flex-col justify-between font-sans">
                      <div>
                        {/* Seller profile reference */}
                        <div className="flex items-center gap-2 mb-2 text-[11px] text-earth/60">
                          <img src={item.sellerAvatar} alt={item.seller} className="w-4 h-4 rounded-full object-cover" />
                          <span className="font-bold hover:underline cursor-pointer" onClick={() => { setSelectedSeller(item.seller); triggerNotification(`Switched chat screen to ${item.seller}`); }}>
                            {item.seller}
                          </span>
                        </div>

                        <h3 className="font-extrabold text-[#1C1C1C] text-sm group-hover:text-sage transition-colors line-clamp-1">
                          {item.title}
                        </h3>

                        <div className="flex gap-2 my-2 text-[11px]">
                          <span className="bg-[#F3F1ED] px-2 py-0.5 rounded text-earth/70 font-semibold">Size {item.size}</span>
                          <span className="bg-[#F3F1ED] px-2 py-0.5 rounded text-earth/70 font-semibold">{item.brand}</span>
                        </div>

                        <p className="text-xs text-earth/70 line-clamp-2 leading-relaxed mb-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="border-t border-[#F3F1ED] pt-3 flex items-center justify-between text-[11px]">
                        <span className="text-[#84967A] font-bold inline-flex items-center gap-1">
                          <Leaf className="w-3 h-3 text-green-500" /> -{item.co2Saved}kg CO₂e
                        </span>
                        
                        <div className="flex gap-2">
                          {/* Quick interactions */}
                          {item.seller === '@sav_user' ? (
                            <button 
                              onClick={() => handleDeleteOwnListing(item.id, item.title)}
                              className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-full transition-all"
                              title="Delete listing"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button 
                              onClick={() => setSelectedSeller(item.seller)}
                              className="text-earth hover:text-sage p-1.5 rounded-full bg-stone-100 active:scale-95 transition-all"
                              title="Message seller"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button 
                            onClick={() => setActiveDetailListing(item)}
                            className="bg-earth hover:bg-ink text-white font-bold py-1 px-3 rounded-full text-[10px]"
                          >
                            Details
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Widgets (Col span 1): Messaging Console + List Piece tool */}
          <div className="md:col-span-1 space-y-6">
            
            {/* Box Widget A: Direct Messaging Box */}
            <div id="bento-mailbox" className="bg-white rounded-[24px] p-5 border border-card-border flex flex-col h-[380px] font-sans">
              <div className="border-b border-card-border pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
                  <p className="text-xs font-bold text-[#1C1C1C] uppercase tracking-wide">P2P Circular Chat</p>
                </div>
                
                {/* Active correspondence selector */}
                <select 
                  value={selectedSeller}
                  onChange={(e) => setSelectedSeller(e.target.value)}
                  className="bg-bg text-[11px] font-bold border border-card-border px-2 py-1 rounded"
                >
                  <option value="@vintage_soul">@vintage_soul</option>
                  <option value="@organic_grace">@organic_grace</option>
                  <option value="@earth_loops">@earth_loops</option>
                  <option value="@rustic_loops">@rustic_loops</option>
                </select>
              </div>

              {/* Chat timeline feed */}
              <div className="flex-grow overflow-y-auto py-3 space-y-2.5 text-xs scrollbar-thin">
                <p className="text-[10px] text-center text-earth/40 italic">
                  Discussing pre-loved offsets with {selectedSeller}
                </p>
                
                {activeConversationMessages.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-stone-400 text-[11px]">No active queries yet.</p>
                    <p className="text-[10px] text-stone-400 mt-1">Say hello to ask about tags, sizing, or shipments!</p>
                  </div>
                ) : (
                  activeConversationMessages.map(msg => (
                    <div 
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        msg.sender === 'user' ? 'ml-auto items-end animate-fade-in' : 'mr-auto items-start'
                      }`}
                    >
                      <div className={`p-2.5 rounded-[16px] text-xs tracking-wide leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-earth text-white font-medium rounded-tr-none' 
                          : 'bg-[#F3F1ED] text-ink font-medium rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[8px] text-stone-400 mt-1 font-semibold px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Text submission input */}
              <form onSubmit={handleSendMessage} className="mt-auto border-t border-card-border pt-3.5 flex gap-2">
                <input
                  type="text"
                  placeholder={`Reply to ${selectedSeller}...`}
                  value={p2pInputText}
                  onChange={(e) => setP2pInputText(e.target.value)}
                  className="flex-grow bg-bg rounded-lg border border-card-border px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-sage"
                />
                <button 
                  type="submit"
                  className="bg-sage hover:bg-opacity-95 text-white p-2 rounded-lg transition-transform active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Box Widget B: Direct Form to list pre-loved apparel (bg-accent styling) */}
            <div id="bento-listing-form" className="bg-[#D4A373]/10 rounded-[24px] p-5 border border-accent/20 font-sans">
              <div className="flex items-center gap-2 mb-3.5">
                <Plus className="w-5 h-5 text-accent" />
                <h3 className="text-sm font-black text-earth uppercase tracking-wider">List New Piece</h3>
              </div>

              <form onSubmit={handleCreateListing} className="space-y-3 text-xs text-earth">
                <div>
                  <label className="block font-bold text-[10px] uppercase mb-1">What are you selling?</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sage Knit Wool Cardigan"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2.5 outline-none focus:border-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-[10px] uppercase mb-1">Brand</label>
                    <input
                      type="text"
                      placeholder="e.g. Patagonia"
                      value={newBrand}
                      onChange={(e) => setNewBrand(e.target.value)}
                      className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2.5 outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[10px] uppercase mb-1">Price ($)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 54"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2.5 outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-[10px] uppercase mb-1">Size</label>
                    <input
                      type="text"
                      placeholder="e.g. M, S, 30x32"
                      value={newSize}
                      onChange={(e) => setNewSize(e.target.value)}
                      className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2.5 outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[10px] uppercase mb-1">Cat.</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2.5 outline-none focus:border-accent"
                    >
                      <option value="Dresses">Dresses</option>
                      <option value="Knitwear">Knitwear</option>
                      <option value="Denim">Denim</option>
                      <option value="Outerwear">Outerwear</option>
                    </select>
                  </div>
                </div>

                {/* Eco footprint selection helper to estimate offsets automatically */}
                <div>
                  <label className="block font-bold text-[10px] uppercase text-earth/70 inline-flex items-center gap-1">
                    <span>Fibre template (Carbon offset helper)</span>
                  </label>
                  <div className="grid grid-cols-4 gap-1 mt-1">
                    {(['linen', 'cotton', 'wool', 'denim'] as const).map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setEcoTemplate(t)}
                        className={`text-[9px] font-bold capitalize py-1 px-1 rounded transition-all text-center border ${
                          ecoTemplate === t
                            ? 'bg-earth text-white border-earth'
                            : 'bg-white text-earth hover:bg-[#F3F1ED] border-stone-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#FFFFFF]/75 border border-stone-100 p-2 rounded-md mt-1.5 text-[10px] text-[#84967A] flex justify-between">
                    <span>Estimate water saved:</span>
                    <strong className="font-extrabold text-earth">
                      {ecoTemplate === 'linen' ? '1,800 gal' : ecoTemplate === 'cotton' ? '2,900 gal' : ecoTemplate === 'wool' ? '3,400 gal' : '3,800 gal'}
                    </strong>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[10px] uppercase mb-1">Brief Description (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Describe fibers, condition and packaging..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="w-full bg-white border border-[#EAE8E0] rounded-lg p-2 text-xs outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-earth hover:bg-ink text-[#FDFCF8] font-black text-xs uppercase py-3 rounded-full transition-transform active:scale-95 cursor-pointer mt-1"
                >
                  Post to Circle Marketplace
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>

      {/* Box Dialog Panel: Detailed Item Modal View (Details and Buy interaction) */}
      {activeDetailListing && (
        <div id="detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1C1C]/40 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-white w-full max-w-2xl rounded-[32px] overflow-hidden border border-card-border shadow-2xl animate-scale-up font-sans text-[#1C1C1C]">
            
            <button 
              onClick={() => setActiveDetailListing(null)}
              className="absolute top-4 right-4 z-20 bg-white p-2 rounded-full border border-stone-100 shadow text-earth hover:text-ink active:scale-90 transition-transform"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              
              {/* Product preview image side */}
              <div className="bg-[#F3F1ED] p-2 flex items-center justify-center aspect-square md:aspect-auto md:h-full min-h-[250px]">
                {activeDetailListing.image.startsWith('/') ? (
                  <div className="text-center p-6">
                    <span className="text-7xl">👗</span>
                    <h3 className="font-black text-earth mt-3 text-lg font-display">{activeDetailListing.title}</h3>
                    <p className="text-xs text-sage font-bold tracking-wider">{activeDetailListing.brand}</p>
                  </div>
                ) : (
                  <img 
                    src={activeDetailListing.image} 
                    alt={activeDetailListing.title} 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                )}
              </div>

              {/* Informative description & eco offsets breakdown */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <img 
                      src={activeDetailListing.sellerAvatar} 
                      alt={activeDetailListing.seller} 
                      className="w-6 h-6 rounded-full object-cover" 
                    />
                    <div className="text-xs">
                      <p className="font-extrabold text-earth">{activeDetailListing.seller}</p>
                      <p className="text-[9px] text-[#84967A]">Circular Trust certified</p>
                    </div>
                  </div>

                  <span className="bg-[#EFECE5] text-[#5C4F44] font-semibold text-[10px] px-3 py-1 rounded-full">{activeDetailListing.category}</span>
                  
                  <h3 className="text-xl font-extrabold mt-3 font-display leading-snug">
                    {activeDetailListing.title}
                  </h3>

                  <div className="flex gap-4 my-3 text-xs border-y border-stone-100 py-3">
                    <div>
                      <p className="text-[#a8a29e] text-[9px] uppercase font-bold tracking-wide">Brand name</p>
                      <p className="font-bold text-earth text-xs">{activeDetailListing.brand}</p>
                    </div>
                    <div>
                      <p className="text-[#a8a29e] text-[9px] uppercase font-bold tracking-wide">Size info</p>
                      <p className="font-bold text-earth text-xs">{activeDetailListing.size}</p>
                    </div>
                    <div>
                      <p className="text-[#a8a29e] text-[9px] uppercase font-bold tracking-wide">Garment quality</p>
                      <p className="font-bold text-earth text-xs">{activeDetailListing.condition}</p>
                    </div>
                  </div>

                  <p className="text-xs text-earth/80 mt-3 leading-relaxed">
                    {activeDetailListing.description}
                  </p>

                  {/* Ecological Impact Assessment Metrics */}
                  <div className="bg-sage/10 p-4 rounded-2xl mt-5 border border-sage/15 space-y-2">
                    <h4 className="text-[10px] font-black text-sage uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Ecological Savings Score
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <Droplet className="w-4 h-4 text-blue-500 fill-blue-500/10" />
                        <div>
                          <p className="font-extrabold text-[#1c1917] leading-none">
                            -{activeDetailListing.waterSaved.toLocaleString()} <span className="text-[10px] font-normal text-stone-500">gallons</span>
                          </p>
                          <p className="text-[9px] text-stone-400">Water saved</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-green-600 fill-green-600/10" />
                        <div>
                          <p className="font-extrabold text-[#1c1917] leading-none">
                            -{activeDetailListing.co2Saved} <span className="text-[10px] font-normal text-stone-500">kg CO₂</span>
                          </p>
                          <p className="text-[9px] text-stone-400">Carbon offset</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-5 mt-6 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-stone-400 uppercase font-bold">Total price</span>
                    <span className="text-3xl font-black text-ink font-display">${activeDetailListing.price}</span>
                  </div>

                  <div className="flex gap-3 font-sans">
                    {activeDetailListing.seller !== '@sav_user' && (
                      <button 
                        onClick={() => { 
                          setSelectedSeller(activeDetailListing.seller); 
                          setActiveDetailListing(null); 
                          triggerNotification(`Opened chat with ${activeDetailListing.seller}`); 
                        }}
                        className="bg-[#F3F1ED] hover:bg-stone-200 text-earth font-bold text-xs px-4 py-3 rounded-full transition-all"
                      >
                        Ask Seller
                      </button>
                    )}

                    {activeDetailListing.isBought ? (
                      <button 
                        disabled 
                        className="bg-stone-300 text-stone-600 font-extrabold text-xs px-6 py-3 rounded-full uppercase"
                      >
                        Claimed Circularly
                      </button>
                    ) : (
                      <button 
                        onClick={() => handlePurchase(activeDetailListing.id)}
                        className="bg-earth hover:bg-stone-900 text-white font-extrabold text-xs px-6 py-3 rounded-full uppercase flex items-center gap-2 transition-transform active:scale-95 shadow-md hover:shadow"
                      >
                        Claim Circular Piece <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* Sustainable Footnote Area */}
      <footer id="circular-footer" className="mt-12 border-t border-card-border bg-white py-12 text-center text-xs text-earth/50">
        <div className="max-w-[1200px] mx-auto px-4 font-sans space-y-4">
          <div className="flex items-center justify-center gap-2 text-earth font-display font-black text-lg">
            <span className="w-8 h-8 rounded-full bg-sage flex items-center justify-center text-white text-sm">S</span>
            <span>SAVEAN</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed">
            Every garment purchased and listed here is a step toward conscious consuming by reclaiming high-quality fabric resources over massive production pipelines.
          </p>
          <div className="flex justify-center gap-6 text-xs text-earth/60 font-semibold pt-2">
            <span>Climate Action Certified</span>
            <span>✦</span>
            <span>Peer-to-Peer Encrypted Messages</span>
            <span>✦</span>
            <span>100% Cotton, Linen & Hemp Approved</span>
          </div>
          <p className="text-[10px] text-earth/30 pt-4">© 2026 SAVEAN Systems. Distributed Circular Fashion Platform.</p>
        </div>
      </footer>

    </div>
  );
}
