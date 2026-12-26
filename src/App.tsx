import React, { useState } from 'react';
import { 
  Utensils, 
  MessageCircle, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Clock, 
  Phone, 
  ChevronRight, 
  Check, 
  Star, 
  Menu, 
  X,
  Wine,
  Flame,
  Coffee
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Reservation state for Section 5
  const [resName, setResName] = useState('');
  const [resGuests, setResGuests] = useState('2 Guests');
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('19:00');
  const [resSuccess, setResSuccess] = useState(false);

  const whatsappNumber = '+2348130298036';
  const whatsappUrl = `https://wa.me/2348130298036?text=Hello%20Prime%20Dining%20Services,%20I%20would%20like%20to%20make%20a%20table%20reservation%20at%20your%20restaurant%20in%20Ogun%20State.`;

  const menuItems = [
    {
      id: 1,
      name: 'Prime Ogun Ofada Royale & Ata Dindin',
      category: 'Local Classics',
      price: '₦8,500',
      image: '/src/assets/images/food_ofada_royale_1798247523821.jpg',
      description: 'Authentic stone-sorted Ofada rice served with designer pepper sauce (ata dindin), assorted meats (shaki, cow foot, pomo), and fried plantain.',
      badge: 'Signature Dish'
    },
    {
      id: 2,
      name: 'Pounded Yam & Seafood Egusi Soup',
      category: 'Swallow & Soup',
      price: '₦12,000',
      image: '/src/assets/images/food_pounded_yam_egusi_1798247523811.jpg',
      description: 'Silky smooth pounded yam served with rich, freshly ground melon (egusi) soup loaded with jumbo prawns, stockfish, and tender assorted meats.',
      badge: 'Best Seller'
    },
    {
      id: 3,
      name: 'Traditional Amala, Ewedu & Gbegiri',
      category: 'Swallow & Soup',
      price: '₦9,500',
      image: '/src/assets/images/food_amala_ewedu_1798247524525.jpg',
      description: 'Warm dark Yam flour amala served with freshly drawn ewedu leaf soup, golden gbegiri bean soup, and rich assorted beef stew.',
      badge: 'Yoruba Heritage'
    },
    {
      id: 4,
      name: 'Abeokuta Suya & Grilled Fish Platter',
      category: 'Grill & Suya',
      price: '₦15,000',
      image: '/src/assets/images/food_suya_grill_1798247525370.jpg',
      description: 'Smoky spiced beef suya and whole grilled tilapia fish seasoned with authentic yaji spice, served with sliced onions, tomatoes, and fried dodo.',
      badge: 'Open Grill'
    }
  ];

  const filteredMenu = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleOrderWhatsApp = (dishName: string) => {
    const text = encodeURIComponent(`Hello Prime Dining Services, I would like to order or reserve "${dishName}". Please guide me on delivery or table service.`);
    window.open(`https://wa.me/2348130298036?text=${text}`, '_blank');
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResSuccess(true);
    const text = encodeURIComponent(`Hello Prime Dining Services, I would like to book a table:\n- Name: ${resName}\n- Guests: ${resGuests}\n- Date: ${resDate}\n- Time: ${resTime}`);
    setTimeout(() => {
      window.open(`https://wa.me/2348130298036?text=${text}`, '_blank');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1C] font-sans antialiased selection:bg-[#C5A059]/20">
      
      {/* Top Banner */}
      <div className="bg-[#1C1C1C] text-[#FAF8F5] py-2 px-4 text-center text-xs tracking-wider uppercase font-medium">
        Prime Dining Services · Authentic Nigerian Local Cuisine in Ogun State, Nigeria
      </div>

      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6E2D8] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif tracking-tight font-bold text-[#1C1C1C]">
              PRIME DINING SERVICES
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#8C7A5B]">
              Authentic Nigerian Local Kitchen
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#4A4A4A]">
            <a href="#menu" className="hover:text-[#1C1C1C] transition-colors py-2">Local Menu</a>
            <a href="#story" className="hover:text-[#1C1C1C] transition-colors py-2">Our Heritage</a>
            <a href="#ambiance" className="hover:text-[#1C1C1C] transition-colors py-2">Restaurant</a>
            <a href="#reservation" className="hover:text-[#1C1C1C] transition-colors py-2">Reservations</a>
            <a href="#reviews" className="hover:text-[#1C1C1C] transition-colors py-2">Reviews</a>
            <a href="#contact" className="hover:text-[#1C1C1C] transition-colors py-2">Contact</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#1C1C1C] text-[#FAF8F5] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-none hover:bg-[#333333] transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Concierge</span>
            </a>

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#1C1C1C] hover:bg-[#E6E2D8]/50 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#FAF8F5] border-b border-[#E6E2D8] px-6 py-6 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top duration-200">
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2 border-b border-[#E6E2D8]/50">Local Menu</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2 border-b border-[#E6E2D8]/50">Our Heritage</a>
            <a href="#ambiance" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2 border-b border-[#E6E2D8]/50">Restaurant</a>
            <a href="#reservation" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2 border-b border-[#E6E2D8]/50">Reservations</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2 border-b border-[#E6E2D8]/50">Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-2">Contact</a>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 text-sm font-semibold tracking-wider uppercase"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp (0813 029 8036)</span>
            </a>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION                                                   */}
      {/* ========================================================================= */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#1C1C1C]">
        {/* Background Image with Scrim */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_nigerian_restaurant_1798247524696.jpg" 
            alt="Prime Dining Services Local Nigerian Food in Ogun State" 
            className="w-full h-full object-cover object-center opacity-60 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent"></div>
        </div>

        {/* Hero Content ON TOP of the image */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/10 backdrop-blur-md border border-[#FAF8F5]/20 text-[#FAF8F5] text-xs uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Authentic Local Nigerian Delicacies in Ogun State</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.1] mb-6">
            True Local Flavours <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#D4AF37]">Prepared With Mastery</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#D6D2C4] font-light leading-relaxed mb-10">
            Welcome to Prime Dining Services. Based in Ogun State, Nigeria, we specialize in authentic local Nigerian dishes — from steaming Ofada rice and designer stew to pounded yam with rich egusi and traditional amala with ewedu.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FAF8F5] text-[#1C1C1C] px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#E6E2D8] transition-all transform hover:-translate-y-0.5 shadow-lg"
            >
              <span>Explore Local Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a 
              href="#reservation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-transparent text-[#FAF8F5] border border-[#FAF8F5]/40 px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#FAF8F5]/10 transition-all"
            >
              <Calendar className="w-4 h-4 text-[#C5A059]" />
              <span>Reserve a Table</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10 text-left">
            <div>
              <p className="text-2xl sm:text-3xl font-serif text-white font-bold">100%</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider mt-1">Authentic Nigerian Recipes</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif text-white font-bold">Ogun</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider mt-1">State, Nigeria</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif text-white font-bold">Fresh</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider mt-1">Local Farm Ingredients</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif text-white font-bold">24/7</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider mt-1">WhatsApp Orders</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: CULINARY HERITAGE & OGUN STATE ROOTS                           */}
      {/* ========================================================================= */}
      <section id="story" className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold mb-3">
              01. Our Heritage
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C] leading-tight mb-6">
              Celebrating Pure Local Nigerian Flavours in Ogun State
            </h2>
            <p className="text-[#555555] leading-relaxed mb-6 font-light">
              At Prime Dining Services, we believe that nothing beats the comforting warmth of authentic local Nigerian food. From the rich aroma of palm oil stew to the perfect texture of pounded yam and amala, our kitchen celebrates the true culinary heritage of Nigeria.
            </p>
            <p className="text-[#555555] leading-relaxed mb-8 font-light">
              Located in Ogun State, we prepare every pot with traditional local spices, fresh locust beans (iru), smoked fish, and premium locally sourced ingredients to give you that authentic home-cooked perfection.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#E6E2D8]">
              <div>
                <h4 className="font-serif font-bold text-xl text-[#1C1C1C] mb-1">Traditional Pots</h4>
                <p className="text-xs text-[#666666]">Slow-cooked in earthenware pots to preserve authentic local flavor.</p>
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl text-[#1C1C1C] mb-1">Fresh Local Swallow</h4>
                <p className="text-xs text-[#666666]">Pounded yam, amala, and fufu prepared fresh for every service.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-none shadow-2xl">
              <img 
                src="/src/assets/images/food_pounded_yam_egusi_1798247523811.jpg" 
                alt="Traditional Pounded Yam and Egusi at Prime Dining Services" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#1C1C1C] text-[#FAF8F5] p-8 max-w-xs hidden sm:block shadow-xl">
              <p className="font-serif italic text-lg mb-2">"There is no love sincerer than the love of authentic Nigerian local cuisine."</p>
              <p className="text-xs uppercase tracking-wider text-[#C5A059]">— Head Chef, Ogun State</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: SIGNATURE MENU (LOCAL NIGERIAN DISHES)                         */}
      {/* ========================================================================= */}
      <section id="menu" className="py-24 px-6 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold mb-2">
                02. Authentic Local Menu
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1C1C]">
                Our Signature Local Nigerian Dishes
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-[#FAF8F5] p-1.5 border border-[#E6E2D8]">
              {['All', 'Local Classics', 'Swallow & Soup', 'Grill & Suya'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#1C1C1C] text-[#FAF8F5] shadow-sm' 
                      : 'text-[#666666] hover:text-[#1C1C1C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Item Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredMenu.map(dish => (
              <div 
                key={dish.id}
                className="group bg-[#FAF8F5] border border-[#E6E2D8] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200 relative">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#1C1C1C]/80 text-[#FAF8F5] text-[10px] uppercase tracking-wider px-2.5 py-1">
                      {dish.badge}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif font-bold text-lg text-[#1C1C1C] mb-2 group-hover:text-[#8C7A5B] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-[#666666] line-clamp-3 mb-4 font-light">
                      {dish.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0 flex items-center justify-between">
                  <span className="font-serif font-bold text-xl text-[#1C1C1C]">{dish.price}</span>
                  <button 
                    onClick={() => handleOrderWhatsApp(dish.name)}
                    className="inline-flex items-center gap-1.5 bg-[#1C1C1C] text-[#FAF8F5] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#333333] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Order / Reserve</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-sm text-[#666666] mb-4">Want to order a local pot of soup or host an event in Ogun State?</p>
            <a 
              href="#reservation"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#1C1C1C] border-b-2 border-[#1C1C1C] pb-1 hover:text-[#8C7A5B] hover:border-[#8C7A5B] transition-colors"
            >
              <span>Book Table or Catering via WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: RESTAURANT & LOCAL DINING EXPERIENCE                           */}
      {/* ========================================================================= */}
      <section id="ambiance" className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold mb-2">
              03. Restaurant & Ambiance
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C] mb-6">
              Cozy, Clean & Welcoming in Ogun State
            </h2>
            <p className="text-[#555555] font-light">
              Enjoy your favourite local Nigerian meals in a comfortable, hygienic, and relaxing atmosphere right here in Ogun State.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center font-serif text-xl font-bold mb-6">
                  01
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1C1C1C] mb-3">Freshly Prepared Daily</h3>
                <p className="text-sm text-[#666666] font-light leading-relaxed">
                  Every soup, stew, and swallow is cooked fresh every morning using pristine local ingredients and traditional recipes.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#E6E2D8] text-xs font-semibold text-[#8C7A5B] uppercase tracking-wider">
                Unmatched Quality
              </div>
            </div>

            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center font-serif text-xl font-bold mb-6">
                  02
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1C1C1C] mb-3">Open Suya & Grill Spot</h3>
                <p className="text-sm text-[#666666] font-light leading-relaxed">
                  Savour smoky beef suya, ram suya, and grilled fish roasted over hot coals with authentic yaji spice and cold drinks.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#E6E2D8] text-xs font-semibold text-[#8C7A5B] uppercase tracking-wider">
                Evenings & Weekends
              </div>
            </div>

            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center font-serif text-xl font-bold mb-6">
                  03
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1C1C1C] mb-3">Fast Home & Office Delivery</h3>
                <p className="text-sm text-[#666666] font-light leading-relaxed">
                  Can't visit the restaurant? Send us a quick WhatsApp message and get your hot local meals delivered straight to your door.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#E6E2D8] text-xs font-semibold text-[#8C7A5B] uppercase tracking-wider">
                Ogun State Delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: TABLE RESERVATION & ORDERING                                   */}
      {/* ========================================================================= */}
      <section id="reservation" className="py-24 px-6 bg-[#1C1C1C] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-3">
              04. Table Reservation
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#FAF8F5] leading-tight mb-6">
              Reserve Your Table or Place an Order
            </h2>
            <p className="text-[#D6D2C4] font-light leading-relaxed mb-6">
              Planning to visit us or order local food for a family gathering in Ogun State? Fill out this quick form or chat directly with our WhatsApp concierge at 0813 029 8036.
            </p>
            <ul className="space-y-4 text-sm text-[#D6D2C4] font-light mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#C5A059]" />
                <span>Instant WhatsApp booking & order confirmation</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#C5A059]" />
                <span>Special local soup pots available on pre-order</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#C5A059]" />
                <span>Ample parking space at our Ogun State location</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#262626] p-8 sm:p-10 border border-white/10 shadow-2xl">
            <h3 className="text-xl font-serif font-bold text-white mb-6">Table Reservation / Order Form</h3>
            
            <form onSubmit={handleReservationSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">Your Full Name</label>
                <input 
                  type="text" 
                  required
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  placeholder="e.g. Mr. Oluwaseun"
                  className="w-full bg-[#1C1C1C] border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">Number of Guests / Portions</label>
                  <select 
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="1 Person / Portion">1 Person / Portion</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests (Family)</option>
                    <option value="Group / Event">Group / Event Catering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">Time</label>
                  <select 
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="13:00">1:00 PM (Lunch)</option>
                    <option value="15:00">3:00 PM (Lunch)</option>
                    <option value="18:00">6:00 PM (Dinner)</option>
                    <option value="19:30">7:30 PM (Dinner)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2">Date</label>
                <input 
                  type="date"
                  required
                  value={resDate}
                  onChange={(e) => setResDate(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              {resSuccess && (
                <div className="p-4 bg-emerald-950/50 border border-emerald-500/50 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Request prepared! Opening WhatsApp...</span>
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-[#FAF8F5] text-[#1C1C1C] py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#E6E2D8] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Send Request via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: TESTIMONIALS & REVIEWS                                         */}
      {/* ========================================================================= */}
      <section id="reviews" className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold mb-2">
              05. Customer Reviews
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C] mb-6">
              Loved By Local Food Lovers in Ogun State
            </h2>
            <p className="text-[#555555] font-light">
              Read what our regular patrons have to say about our authentic local Nigerian dishes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#C5A059] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-lg text-[#1C1C1C] mb-6 leading-relaxed">
                  "Their Ofada rice and designer pepper sauce is out of this world! It tastes just like home-cooked perfection. Best local restaurant in Ogun State."
                </p>
              </div>
              <div>
                <p className="font-bold text-sm text-[#1C1C1C]">Mrs. Bisi Ogunleye</p>
                <p className="text-xs text-[#666666]">Abeokuta Resident</p>
              </div>
            </div>

            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#C5A059] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-lg text-[#1C1C1C] mb-6 leading-relaxed">
                  "The pounded yam and egusi soup is always hot, fresh, and delicious. Ordering via WhatsApp is so fast and convenient."
                </p>
              </div>
              <div>
                <p className="font-bold text-sm text-[#1C1C1C]">Tunde Bakare</p>
                <p className="text-xs text-[#666666]">Regular Diner</p>
              </div>
            </div>

            <div className="bg-[#F4F1EA] p-8 border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#C5A059] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-lg text-[#1C1C1C] mb-6 leading-relaxed">
                  "If you want real traditional Amala, Ewedu and Gbegiri in Ogun State, Prime Dining Services is the only place to go. Highly recommended!"
                </p>
              </div>
              <div>
                <p className="font-bold text-sm text-[#1C1C1C]">Kehinde Adeleke</p>
                <p className="text-xs text-[#666666]">Food Enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: CONCIERGE & CONTACT                                            */}
      {/* ========================================================================= */}
      <section id="contact" className="py-24 px-6 bg-[#F4F1EA] border-t border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold mb-2">
              06. Location & Contact
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C1C1C] mb-6">
              Visit Prime Dining Services
            </h2>
            <p className="text-[#555555] font-light leading-relaxed mb-8">
              We are located in Ogun State, ready to serve you hot, delicious local Nigerian dishes. Contact us anytime via WhatsApp or drop by our restaurant.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1C1C1C] mb-1">Restaurant Address</h4>
                  <p className="text-xs text-[#666666]">Plot 12, Presidential Boulevard, Abeokuta, Ogun State, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1C1C1C] mb-1">Direct WhatsApp Line</h4>
                  <p className="text-xs text-[#666666]">0813 029 8036 (+234 813 029 8036)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#FAF8F5] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1C1C1C] mb-1">Opening Hours</h4>
                  <p className="text-xs text-[#666666]">Monday — Saturday: 10:00 AM – 10:00 PM (Sunday: 12PM – 10PM)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF8F5] p-8 sm:p-10 border border-[#E6E2D8] shadow-xl">
            <h3 className="text-xl font-serif font-bold text-[#1C1C1C] mb-6">Send a Message</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! We will contact you via WhatsApp shortly.'); }} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2">Your Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Adebayo Smith"
                  className="w-full bg-[#F4F1EA] border border-[#E6E2D8] text-[#1C1C1C] px-4 py-3 text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2">Phone Number / WhatsApp</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. 0803 123 4567"
                  className="w-full bg-[#F4F1EA] border border-[#E6E2D8] text-[#1C1C1C] px-4 py-3 text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2">Your Order or Inquiry</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="I would like to order..."
                  className="w-full bg-[#F4F1EA] border border-[#E6E2D8] text-[#1C1C1C] px-4 py-3 text-sm focus:outline-none focus:border-[#1C1C1C]"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#1C1C1C] text-[#FAF8F5] py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#333333] transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C1C1C] text-[#FAF8F5] py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="font-serif font-bold text-lg">PRIME DINING SERVICES</p>
            <p className="text-xs text-stone-400 mt-1">Authentic Nigerian Local Kitchen · Ogun State, Nigeria</p>
          </div>
          <div className="text-xs text-stone-400">
            © {new Date().getFullYear()} Prime Dining Services. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-xs uppercase tracking-wider">
            <a href="#menu" className="hover:text-white transition-colors">Menu</a>
            <a href="#reservation" className="hover:text-white transition-colors">Reservations</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* ========================================================================= */}
      {/* FLOATING WHATSAPP WIDGET (Leads to 0813 029 8036)                           */}
      {/* ========================================================================= */}
      <div className="fixed bottom-6 right-6 z-50 animate-bounce" style={{ animationDuration: '3s' }}>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 relative group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-3 bg-[#1C1C1C] text-[#FAF8F5] text-xs font-medium px-3 py-1.5 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat on WhatsApp (0813 029 8036)
          </span>
        </a>
      </div>

    </div>
  );
}
