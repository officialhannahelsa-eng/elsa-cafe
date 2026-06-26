import React, { useState, useEffect, useRef } from 'react';
import {
  Coffee,
  Clock,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Star,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  X,
  Check,
  Menu as HamburgerMenu,
  Moon,
  Sun,
  ArrowUp,
  Instagram,
  Facebook,
  ArrowRight,
  User,
  Calendar,
  Users,
  Percent,
  Search,
  Trash2,
  Plus,
  Minus,
  Utensils,
  Cookie,
  Cake,
  GlassWater,
  Sparkle
} from 'lucide-react';
import {
  MENU_ITEMS,
  BEST_SELLERS,
  REVIEWS,
  GALLERY_IMAGES,
  INSTAGRAM_IMAGES,
  HERO_IMAGE
} from './data';
import { MenuItem, CartItem, ReservationData } from './types';

export default function App() {
  // Loading state
  const [isLoading, setIsLoading] = useState(true);
  
  // App Theme state (default: light)
  const [darkMode, setDarkMode] = useState(false);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Favorites state (array of item IDs)
  const [favorites, setFavorites] = useState<string[]>([]);

  // Menu Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Coffee' | 'Bakery' | 'Breakfast' | 'Cold Drinks'>('All');

  // Testimonial slider index
  const [reviewIndex, setReviewIndex] = useState(0);

  // Gallery Filter state
  const [galleryFilter, setGalleryFilter] = useState('All');

  // Reservation Form state
  const [reservation, setReservation] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2
  });
  const [isReserved, setIsReserved] = useState(false);
  const [reservationCode, setReservationCode] = useState('');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [isNewsletterPopupOpen, setIsNewsletterPopupOpen] = useState(false);

  // Cookie consent state
  const [cookieConsent, setCookieConsent] = useState(false);

  // Quick reservation popup state from "Book Now" CTA
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);

  // Notification Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDesktop, setIsDesktop] = useState(false);

  // References
  const menuSectionRef = useRef<HTMLDivElement>(null);
  const reservationSectionRef = useRef<HTMLDivElement>(null);

  // Trigger custom toast notification
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Check if screen is desktop
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Loading Screen Timer (1.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Newsletter Popup Trigger (after 30 seconds)
  useEffect(() => {
    const popupTimer = setTimeout(() => {
      const consentAccepted = localStorage.getItem('newsletter_subscribed');
      if (!consentAccepted) {
        setIsNewsletterPopupOpen(true);
      }
    }, 30000);
    return () => clearTimeout(popupTimer);
  }, []);

  // Check local cookies
  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookie_consent');
    if (cookiesAccepted) {
      setCookieConsent(true);
    }
  }, []);

  // Scroll Progress Indicator
  useEffect(() => {
    const handleScroll = () => {
      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalHeight) * 100;
        progressBar.style.width = `${progress}%`;
      }

      // Sticky transparent header shadow handling
      const header = document.getElementById('navbar');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('glass', 'shadow-md');
          header.classList.remove('bg-transparent');
        } else {
          header.classList.remove('glass', 'shadow-md');
          header.classList.add('bg-transparent');
        }
      }

      // Back to top button visibility
      const backToTop = document.getElementById('back-to-top');
      if (backToTop) {
        if (window.scrollY > 500) {
          backToTop.classList.remove('opacity-0', 'pointer-events-none');
          backToTop.classList.add('opacity-100');
        } else {
          backToTop.classList.add('opacity-0', 'pointer-events-none');
          backToTop.classList.remove('opacity-100');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Dark mode class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle slide transition for testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.item.id === item.id);
      if (existing) {
        showToast(`Increased quantity of ${item.name} in cart!`);
        return prevCart.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      showToast(`Added ${item.name} to cart!`);
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return { ...ci, quantity: newQty };
          }
          return ci;
        })
        .filter((ci) => ci.quantity > 0);
    });
  };

  const removeFromCart = (itemId: string, itemName: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== itemId));
    showToast(`Removed ${itemName} from cart.`);
  };

  const clearCart = () => {
    setCart([]);
    showToast('Your cart has been cleared.');
  };

  const cartTotal = cart.reduce((acc, ci) => acc + ci.item.price * ci.quantity, 0);

  // Favorites operations
  const toggleFavorite = (itemId: string, itemName: string) => {
    setFavorites((prevFavs) => {
      if (prevFavs.includes(itemId)) {
        showToast(`Removed ${itemName} from favorites.`);
        return prevFavs.filter((id) => id !== itemId);
      } else {
        showToast(`Added ${itemName} to your favorites list!`);
        return [...prevFavs, itemId];
      }
    });
  };

  // Filtered menu items
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle Reservation submit
  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservation.name || !reservation.email || !reservation.phone || !reservation.date || !reservation.time) {
      showToast('Please fill out all reservation fields.');
      return;
    }
    // Generate simple reservation code
    const code = 'ELSA-' + Math.floor(1000 + Math.random() * 9000);
    setReservationCode(code);
    setIsReserved(true);
    showToast(`Reservation Successful! Code: ${code}`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    localStorage.setItem('newsletter_subscribed', 'true');
    setNewsletterSubscribed(true);
    showToast('Thank you for subscribing to our newsletter!');
    setTimeout(() => {
      setIsNewsletterPopupOpen(false);
    }, 2000);
  };

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'true');
    setCookieConsent(true);
  };

  // Scroll to helper
  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Gallery unique categories
  const galleryTags = ['All', 'Coffee', 'Interior', 'Pastries', 'Outdoor', 'Latte Art'];

  // Lightbox view state
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  return (
    <div className={`min-h-screen relative selection:bg-beige-light selection:text-coffee-dark ${darkMode ? 'dark' : ''}`}>
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" />

      {/* Loading Animation Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[9999] bg-cream dark:bg-charcoal flex flex-col items-center justify-center transition-all duration-700">
          <div className="relative flex flex-col items-center">
            {/* Animated Coffee Cup Line Drawing */}
            <div className="w-24 h-24 border-4 border-coffee-medium dark:border-beige-light border-t-transparent rounded-b-3xl relative animate-pulse flex items-center justify-center">
              <div className="absolute top-4 right-[-16px] w-5 h-10 border-4 border-coffee-medium dark:border-beige-light border-l-transparent rounded-r-full"></div>
              <Coffee className="w-10 h-10 text-coffee-medium dark:text-beige-light animate-bounce" />
            </div>
            {/* Rising steam lines */}
            <div className="flex gap-1.5 mt-2 justify-center">
              <span className="w-1 h-4 bg-beige-dark rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <span className="w-1 h-6 bg-coffee-light rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
              <span className="w-1 h-4 bg-beige-dark rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
            <h1 className="text-3xl font-serif text-coffee-dark dark:text-cream mt-6 tracking-widest font-semibold animate-pulse">
              ELSA CAFÉ
            </h1>
            <p className="text-coffee-medium dark:text-beige-light font-sans text-xs mt-2 tracking-widest uppercase">
              A lot can happen over coffee
            </p>
          </div>
        </div>
      )}

      {/* Transparent Sticky Navbar */}
      <nav
        id="navbar"
        className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 px-6 md:px-12 flex items-center justify-between bg-transparent"
      >
        <div className="flex flex-col">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl md:text-3xl font-serif font-bold text-coffee-dark dark:text-cream group-hover:text-coffee-medium transition-colors">
              ☕ ELSA Café
            </span>
          </a>
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.2em] text-coffee-medium dark:text-beige-light font-sans -mt-1 font-medium">
            A lot can happen over coffee
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-charcoal dark:text-cream">
          <a href="#" className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">Home</a>
          <button onClick={() => scrollTo(menuSectionRef)} className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">Menu</button>
          <a href="#about" className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">About</a>
          <a href="#gallery" className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">Gallery</a>
          <a href="#reviews" className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">Reviews</a>
          <a href="#contact" className="hover:text-coffee-medium dark:hover:text-beige-light transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-coffee-medium after:transition-all hover:after:w-full">Contact</a>
        </div>

        {/* CTA Buttons & Icons */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Favorites Indicator Panel */}
          {favorites.length > 0 && (
            <div className="relative group">
              <button className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-charcoal/50 text-red-500 transition-colors" title="My Favorites">
                <Heart className="w-5 h-5 fill-current animate-pulse" />
                <span className="absolute -top-1 -right-1 bg-coffee-dark text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              </button>
              {/* Favorites dropdown */}
              <div className="absolute right-0 mt-2 w-64 bg-cream dark:bg-charcoal border border-beige-light/30 rounded-xl shadow-xl py-3 px-4 hidden group-hover:block z-50">
                <h4 className="font-serif font-semibold text-coffee-dark dark:text-cream border-b border-beige-light/20 pb-2 mb-2 flex items-center justify-between">
                  <span>My Favorites</span>
                  <Heart className="w-4 h-4 fill-current text-red-500" />
                </h4>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {favorites.map(id => {
                    const item = MENU_ITEMS.find(m => m.id === id) || BEST_SELLERS.find(b => b.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <img src={item.image} className="w-8 h-8 rounded-md object-cover" alt="" />
                          <span className="truncate dark:text-cream">{item.name}</span>
                        </div>
                        <button
                          onClick={() => addToCart(item)}
                          className="bg-coffee-medium text-cream px-2 py-1 rounded text-[10px] hover:bg-coffee-dark transition-all"
                        >
                          Add
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Cart Trigger Button */}
          <button
            id="cart-btn"
            onClick={() => setIsCartOpen(true)}
            className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-charcoal/50 text-coffee-dark dark:text-cream transition-all relative flex items-center justify-center"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-coffee-medium text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold animate-bounce">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-charcoal/50 text-coffee-dark dark:text-cream transition-all"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Main CTA: Reserve a Table */}
          <button
            onClick={() => setIsReservationModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-coffee-medium hover:bg-coffee-dark dark:bg-beige-light dark:hover:bg-cream text-cream dark:text-coffee-dark font-medium text-xs tracking-wider uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Reserve a Table
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => {
              // Scroll to bottom/contact or reservation on mobile
              setIsReservationModalOpen(true);
            }}
            className="lg:hidden p-2 rounded-full hover:bg-white/50 dark:hover:bg-charcoal/50 text-coffee-dark dark:text-cream transition-all"
            aria-label="Reservation Menu"
          >
            <Calendar className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Floating Back To Top Button */}
      <button
        id="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-8 z-40 w-12 h-12 rounded-full bg-coffee-dark/90 dark:bg-beige-light/95 hover:bg-coffee-dark dark:hover:bg-cream text-cream dark:text-coffee-dark shadow-md opacity-0 pointer-events-none transition-all duration-300 hover:scale-105 flex items-center justify-center"
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white shadow-md transition-all duration-300 hover:scale-105 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      {/* Cart Sidebar Drawer */}
      <div className={`fixed inset-0 z-50 transition-all duration-500 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
        <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-cream dark:bg-charcoal shadow-2xl flex flex-col transition-transform duration-500 ease-out transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 border-b border-beige-light/30 flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-coffee-dark dark:text-cream flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-coffee-medium" />
              Your Order Basket
            </h3>
            <button onClick={() => setIsCartOpen(false)} className="p-1 rounded-full hover:bg-beige-light/30 text-charcoal dark:text-cream">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <Coffee className="w-16 h-16 text-beige-dark/50 mb-4 animate-bounce" />
                <p className="text-coffee-medium dark:text-beige-light font-medium text-lg">Your basket is empty</p>
                <p className="text-charcoal/60 dark:text-cream/60 text-sm mt-1 max-w-xs">Explore our premium beans and sizzling fresh bites to start your order.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    scrollTo(menuSectionRef);
                  }}
                  className="mt-6 px-6 py-2.5 rounded-full bg-coffee-medium text-cream text-xs uppercase tracking-wider hover:bg-coffee-dark transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              cart.map(({ item, quantity }) => (
                <div key={item.id} className="flex items-center gap-4 bg-white dark:bg-charcoal/40 p-3 rounded-xl border border-beige-light/10 shadow-sm">
                  <img src={item.image} className="w-16 h-16 rounded-lg object-cover" alt={item.name} />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-medium text-coffee-dark dark:text-cream truncate">{item.name}</h4>
                    <p className="text-xs text-charcoal/60 dark:text-cream/60 truncate">{item.category}</p>
                    <p className="text-sm font-semibold text-coffee-medium dark:text-beige-light mt-1">${(item.price * quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between h-full gap-2">
                    <button
                      onClick={() => removeFromCart(item.id, item.name)}
                      className="text-red-500 hover:text-red-600 p-1"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 bg-beige-light/20 dark:bg-charcoal/60 rounded-lg p-1">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-coffee-medium dark:text-cream">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold px-1 dark:text-cream">{quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-coffee-medium dark:text-cream">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-beige-light/30 bg-beige-light/10 dark:bg-charcoal/20 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between dark:text-cream">
                  <span className="text-charcoal/70 dark:text-cream/70">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between dark:text-cream">
                  <span className="text-charcoal/70 dark:text-cream/70">Taxes (CGST + SGST)</span>
                  <span>${(cartTotal * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-base dark:text-cream pt-2 border-t border-dashed border-beige-light/20">
                  <span>Estimated Total</span>
                  <span className="text-coffee-medium dark:text-beige-light">${(cartTotal * 1.05).toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={clearCart}
                  className="py-3 px-4 rounded-xl border border-coffee-light/30 text-coffee-medium hover:bg-coffee-medium/10 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Clear Basket
                </button>
                <button
                  onClick={() => {
                    showToast('Order received successfully! Our baristas are preparing your freshly brewed treats.');
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="py-3 px-4 rounded-xl bg-coffee-medium hover:bg-coffee-dark text-cream text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
                >
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden bg-coffee-dark">
        {/* Immersive Parallax/Floating Assets Background */}
        <div className="absolute inset-0 opacity-40 bg-cover bg-center mix-blend-multiply transition-transform duration-[4000ms] scale-105" style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-dark/70 via-coffee-dark/50 to-cream dark:to-charcoal transition-colors duration-500" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          {/* Coffee Lovers Trust Indicator */}
          <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-md py-1 px-4 rounded-full text-cream border border-white/10 mb-8 text-[11px] tracking-widest font-medium uppercase">
            <Star className="w-3 h-3 fill-current text-beige-light" />
            <span>Rated 4.9 by Coffee Lovers</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-cream tracking-tight leading-[1.05] font-normal">
            Where Every Cup<br />Feels Like Home
          </h1>

          <p className="text-base md:text-lg text-beige-light/95 font-light max-w-xl mt-8 leading-relaxed font-sans">
            Freshly brewed single-origin roasts, artisan pastries, and unforgettable moments of connection in a beautifully crafted space.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5 mt-12">
            <button
              onClick={() => scrollTo(menuSectionRef)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-cream text-coffee-dark font-medium text-xs uppercase tracking-wider hover:bg-beige-light transition-all duration-300"
            >
              Order Now
            </button>
            <button
              onClick={() => scrollTo(menuSectionRef)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-transparent hover:bg-white/5 text-cream border border-white/20 font-medium text-xs uppercase tracking-wider transition-all duration-300 backdrop-blur-sm"
            >
              Explore Menu
            </button>
          </div>

          {/* Subtle scroll-down animation */}
          <button
            onClick={() => {
              const element = document.getElementById('about');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-24 flex flex-col items-center gap-2 group cursor-pointer text-beige-light/70 hover:text-cream transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium font-sans">Scroll Down</span>
            <div className="w-[20px] h-[34px] border border-beige-light/30 group-hover:border-cream rounded-full p-1 flex justify-center transition-all">
              <div className="w-1 h-1.5 bg-beige-light group-hover:bg-cream rounded-full animate-bounce"></div>
            </div>
          </button>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-32 md:py-40 px-6 md:px-12 bg-cream dark:bg-charcoal transition-colors duration-500 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Left image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-sm border border-beige-light/10">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                className="w-full h-[520px] object-cover hover:scale-102 transition-transform duration-1000"
                alt="ELSA Café interior vibe"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/30 to-transparent" />
              {/* Floating tag */}
              <div className="absolute bottom-6 left-6 bg-white/10 dark:bg-charcoal/20 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 flex items-center gap-3">
                <div className="p-1.5 bg-coffee-medium/20 rounded-lg text-cream">
                  <Coffee className="w-4 h-4 text-cream" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-cream text-xs">Experience Café</h4>
                  <p className="text-[9px] uppercase text-cream/70 tracking-wider">Since 2016</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right text and statistics */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Our Story</span>
              <h2 className="text-3xl md:text-5xl font-serif text-coffee-dark dark:text-cream leading-tight font-normal">
                Brewing Happiness and Connections One Cup at a Time
              </h2>
            </div>

            <p className="text-charcoal/80 dark:text-cream/80 leading-relaxed text-sm md:text-base font-light">
              ELSA Café was created with one simple belief—great coffee brings people together. Drawing inspiration from standard Scandinavian minimalism and blending it with the vibrant, social coffeehouse energy of Cafe Coffee Day, we design every detail to spark warm moments. From slow-steeped single-origin cold brews to rich hot kaapi and flaky, hand-layered golden pastries, each bite is a testament to our craftsmanship.
            </p>

            <div className="p-6 bg-beige-light/5 dark:bg-charcoal/20 rounded-2xl border border-beige-light/10 relative">
              <p className="italic text-charcoal/70 dark:text-cream/70 font-serif text-lg leading-relaxed">
                "A lot can happen over coffee — from midnight conversations to life-changing decisions. We provide the warm couch and the perfect cup."
              </p>
            </div>

            {/* Statistics Cards Bento-Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div className="bg-white/40 dark:bg-charcoal/30 p-4 rounded-2xl border border-beige-light/10 text-center transition-all">
                <span className="block text-2xl font-serif text-coffee-medium dark:text-beige-light mb-1">10+</span>
                <span className="text-[10px] text-charcoal/50 dark:text-cream/50 tracking-wider uppercase font-medium">Coffee Blends</span>
              </div>
              <div className="bg-white/40 dark:bg-charcoal/30 p-4 rounded-2xl border border-beige-light/10 text-center transition-all">
                <span className="block text-2xl font-serif text-coffee-medium dark:text-beige-light mb-1">25+</span>
                <span className="text-[10px] text-charcoal/50 dark:text-cream/50 tracking-wider uppercase font-medium">Bakery Items</span>
              </div>
              <div className="bg-white/40 dark:bg-charcoal/30 p-4 rounded-2xl border border-beige-light/10 text-center transition-all">
                <span className="block text-2xl font-serif text-coffee-medium dark:text-beige-light mb-1">4.9★</span>
                <span className="text-[10px] text-charcoal/50 dark:text-cream/50 tracking-wider uppercase font-medium">Rating</span>
              </div>
              <div className="bg-white/40 dark:bg-charcoal/30 p-4 rounded-2xl border border-beige-light/10 text-center transition-all">
                <span className="block text-2xl font-serif text-coffee-medium dark:text-beige-light mb-1">365</span>
                <span className="text-[10px] text-charcoal/50 dark:text-cream/50 tracking-wider uppercase font-medium">Days Open</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-beige-light/5 dark:bg-charcoal/20 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Our Pillars</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">The ELSA Quality Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/30 dark:bg-charcoal/30 p-8 rounded-2xl border border-beige-light/10 hover:bg-white/50 dark:hover:bg-charcoal/40 transition-colors duration-300 flex flex-col items-center text-center">
              <div className="p-3 bg-cream dark:bg-charcoal rounded-xl text-coffee-dark dark:text-cream mb-6">
                <Coffee className="w-5 h-5 text-coffee-medium" />
              </div>
              <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream mb-3">Freshly Brewed</h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed font-light">Only single-origin, freshly roasted coffee beans crafted with precision.</p>
            </div>

            <div className="bg-white/30 dark:bg-charcoal/30 p-8 rounded-2xl border border-beige-light/10 hover:bg-white/50 dark:hover:bg-charcoal/40 transition-colors duration-300 flex flex-col items-center text-center">
              <div className="p-3 bg-cream dark:bg-charcoal rounded-xl text-coffee-dark dark:text-cream mb-6">
                <Cookie className="w-5 h-5 text-coffee-medium" />
              </div>
              <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream mb-3">Artisan Bakery</h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed font-light">Freshly kneaded and baked local delicacies and pastries every morning.</p>
            </div>

            <div className="bg-white/30 dark:bg-charcoal/30 p-8 rounded-2xl border border-beige-light/10 hover:bg-white/50 dark:hover:bg-charcoal/40 transition-colors duration-300 flex flex-col items-center text-center">
              <div className="p-3 bg-cream dark:bg-charcoal rounded-xl text-coffee-dark dark:text-cream mb-6">
                <Sparkles className="w-5 h-5 text-coffee-medium" />
              </div>
              <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream mb-3">Free High-Speed WiFi</h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed font-light">The absolute perfect environment with multi-gigabit speeds to work or study.</p>
            </div>

            <div className="bg-white/30 dark:bg-charcoal/30 p-8 rounded-2xl border border-beige-light/10 hover:bg-white/50 dark:hover:bg-charcoal/40 transition-colors duration-300 flex flex-col items-center text-center">
              <div className="p-3 bg-cream dark:bg-charcoal rounded-xl text-coffee-dark dark:text-cream mb-6">
                <Clock className="w-5 h-5 text-coffee-medium" />
              </div>
              <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream mb-3">Cozy Atmosphere</h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed font-light">Lush seating arrangements paired with ambient lounge and lo-fi tracks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-cream dark:bg-charcoal transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Signature Hits</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">Our Legendary Best Sellers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BEST_SELLERS.map((item) => (
              <div
                key={item.id}
                className="bg-white/40 dark:bg-charcoal/40 rounded-2xl overflow-hidden border border-beige-light/10 group flex flex-col justify-between"
              >
                {/* Product image with zoom overlay */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt={item.name}
                  />
                  {/* Heart / Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(item.id, item.name)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white dark:bg-charcoal/70 dark:hover:bg-charcoal text-charcoal hover:text-red-500 transition-colors shadow-sm"
                    aria-label="Add to favorites"
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorites.includes(item.id) ? 'fill-current text-red-500' : ''}`} />
                  </button>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-coffee-dark/80 text-beige-light backdrop-blur-md px-3 py-1 rounded-full text-[9px] uppercase font-bold tracking-wider">
                      Best Seller
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream group-hover:text-coffee-medium transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-0.5 text-amber-500 font-semibold text-sm">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{item.rating || 4.9}</span>
                      </div>
                    </div>
                    <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed line-clamp-2">{item.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-base font-bold text-coffee-medium dark:text-cream">${item.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 rounded-xl bg-coffee-medium hover:bg-coffee-dark text-cream text-xs font-semibold tracking-wider uppercase transition-colors flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add Basket
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Explorer Section */}
      <section ref={menuSectionRef} className="py-32 md:py-40 px-6 md:px-12 bg-beige-light/5 dark:bg-charcoal/20 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Craft Menu</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">Explore Our Curated Offerings</h2>
          </div>

          {/* Search and Filters panel */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-white/40 dark:bg-charcoal/30 p-3 rounded-2xl border border-beige-light/10">
            {/* Filter buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {(['All', 'Coffee', 'Bakery', 'Breakfast', 'Cold Drinks'] as const).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-coffee-medium text-cream'
                      : 'hover:bg-beige-light/10 text-charcoal/70 dark:text-cream/80'
                  }`}
                >
                  {category === 'All' ? 'All Items' : 
                   category === 'Coffee' ? 'Hot Coffee' : 
                   category === 'Bakery' ? 'Bakery & Desserts' : 
                   category === 'Breakfast' ? 'Sizzling Bites' : 'Cold Drinks'}
                </button>
              ))}
            </div>

            {/* Live Search bar */}
            <div className="relative min-w-[280px]">
              <input
                type="text"
                placeholder="Search coffee, croissants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 rounded-xl bg-cream/40 dark:bg-charcoal/50 border border-beige-light/15 text-xs focus:outline-none focus:border-coffee-medium dark:text-cream placeholder-charcoal/40"
              />
              <Search className="w-3.5 h-3.5 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-3" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3 text-charcoal/40 hover:text-charcoal"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Menu Items Grid */}
          {filteredMenuItems.length === 0 ? (
            <div className="text-center py-20 bg-white/30 dark:bg-charcoal/20 rounded-2xl border border-beige-light/10">
              <Search className="w-10 h-10 text-beige-dark/40 mx-auto mb-3" />
              <p className="text-coffee-medium dark:text-beige-light font-medium text-base">No matches found</p>
              <p className="text-charcoal/50 dark:text-cream/50 text-xs mt-1">Try searching for other delicious specials, or reset filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-6 px-4 py-2 rounded-xl bg-coffee-medium text-cream text-xs hover:bg-coffee-dark transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMenuItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/40 dark:bg-charcoal/40 rounded-2xl overflow-hidden border border-beige-light/10 group flex flex-col justify-between"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      alt={item.name}
                    />
                    <button
                      onClick={() => toggleFavorite(item.id, item.name)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/75 hover:bg-white dark:bg-charcoal/70 dark:hover:bg-charcoal text-charcoal hover:text-red-500 transition-colors shadow-sm"
                      aria-label="Add to favorites"
                    >
                      <Heart className={`w-3.5 h-3.5 ${favorites.includes(item.id) ? 'fill-current text-red-500' : ''}`} />
                    </button>
                    {item.isBestSeller && (
                      <span className="absolute bottom-4 left-4 bg-coffee-medium/90 text-cream backdrop-blur-md px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-bold">
                        Popular Special
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center gap-2">
                        <h3 className="font-serif font-medium text-lg text-coffee-dark dark:text-cream group-hover:text-coffee-medium transition-colors truncate">
                          {item.name}
                        </h3>
                        <span className="text-base font-bold text-coffee-medium dark:text-beige-light">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed line-clamp-3">{item.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-dashed border-beige-light/15">
                      <div className="flex items-center gap-1 text-xs text-charcoal/70 dark:text-cream/70">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                        <span className="font-semibold">{item.rating || 4.8}</span>
                      </div>
                      <button
                        onClick={() => addToCart(item)}
                        className="px-4 py-1.5 rounded-xl border border-coffee-medium text-coffee-medium dark:border-beige-light dark:text-cream hover:bg-coffee-medium hover:text-cream dark:hover:bg-cream dark:hover:text-coffee-dark text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5"
                      >
                        <Plus className="w-3 h-3" />
                        Add Basket
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Special Offer Banner Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-coffee-dark relative overflow-hidden">
        {/* Background Overlay Graphic */}
        <div className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-color-burn" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80)` }} />

        <div className="max-w-5xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 text-left space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-beige-light/15 text-beige-light px-3.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
              <Percent className="w-3 h-3" />
              <span>Limited Time Weekend Ritual</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-cream font-normal leading-tight">
              Weekend Brunch Special:<br />
              Buy 1 Coffee & Get 1 Pastry 50% Off!
            </h2>
            <p className="text-xs md:text-sm text-beige-light/80 font-light max-w-xl">
              Celebrate your Saturdays and Sundays the proper way. Treat yourself to our single-origin pour-overs, classic South Indian filter coffees, or our signature Devil's Own, and match it with a warm butter croissant or cheesecake.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-start md:justify-end">
            <button
              onClick={() => setIsReservationModalOpen(true)}
              className="px-8 py-3.5 rounded-full bg-cream hover:bg-beige-light text-coffee-dark font-medium uppercase tracking-wider text-xs transition-all duration-300"
            >
              Book My Table Now
            </button>
          </div>
        </div>
      </section>

      {/* Client Review Slider Section */}
      <section id="reviews" className="py-32 md:py-40 px-6 md:px-12 bg-cream dark:bg-charcoal transition-colors duration-500 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Guest Diaries</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">What Coffee Lovers Say</h2>
          </div>

          <div className="relative bg-white/40 dark:bg-charcoal/40 border border-beige-light/10 rounded-2xl p-8 md:p-12 text-center">
            {/* Stars */}
            <div className="flex justify-center gap-1 text-amber-500 mb-6">
              {[...Array(REVIEWS[reviewIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <p className="text-lg md:text-xl font-serif italic text-coffee-dark dark:text-cream leading-relaxed max-w-2xl mx-auto">
              "{REVIEWS[reviewIndex].comment}"
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <img
                src={REVIEWS[reviewIndex].avatar}
                className="w-12 h-12 rounded-full object-cover border border-beige-light/20"
                alt={REVIEWS[reviewIndex].name}
              />
              <div className="text-left">
                <h4 className="font-semibold text-coffee-medium dark:text-beige-light text-sm">{REVIEWS[reviewIndex].name}</h4>
                <p className="text-xs text-charcoal/50 dark:text-cream/50">{REVIEWS[reviewIndex].role}</p>
              </div>
            </div>

            {/* Slider arrows */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
                className="p-2 rounded-full border border-beige-light/20 text-coffee-medium dark:text-cream hover:bg-beige-light/10 transition-colors"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setReviewIndex((prev) => (prev + 1) % REVIEWS.length)}
                className="p-2 rounded-full border border-beige-light/20 text-coffee-medium dark:text-cream hover:bg-beige-light/10 transition-colors"
                aria-label="Next Review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Aesthetic Gallery Section */}
      <section id="gallery" className="py-32 md:py-40 px-6 md:px-12 bg-beige-light/5 dark:bg-charcoal/20 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Visual Vibe</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">Our Aesthetic Corner</h2>
          </div>

          {/* Tag Selectors */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {galleryTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setGalleryFilter(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all ${
                  galleryFilter === tag
                    ? 'bg-coffee-dark text-cream'
                    : 'bg-white/40 hover:bg-beige-light/10 text-charcoal dark:bg-charcoal dark:text-cream'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Pinterest Masonry layout */}
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
            {GALLERY_IMAGES.filter(img => galleryFilter === 'All' || img.tag === galleryFilter).map((img, i) => (
              <div
                key={i}
                onClick={() => setLightboxImg(img)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-zoom-in border border-beige-light/10"
              >
                <img
                  src={img.src}
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-700"
                  alt={img.title}
                />
                {/* Hover overlay details */}
                <div className="absolute inset-0 bg-coffee-dark/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-[9px] uppercase font-bold text-beige-light tracking-wider mb-1">{img.tag}</span>
                  <h4 className="font-serif text-base font-normal text-cream leading-tight">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-md flex items-center justify-center p-4">
          <button onClick={() => setLightboxImg(null)} className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-cream">
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-3xl w-full text-center space-y-4">
            <img src={lightboxImg.src} className="max-h-[75vh] mx-auto rounded-2xl object-contain shadow-2xl" alt={lightboxImg.title} />
            <div className="text-center">
              <h3 className="font-serif text-xl text-cream font-normal">{lightboxImg.title}</h3>
              <p className="text-[10px] uppercase text-beige-light tracking-widest mt-1">Tag: {lightboxImg.tag}</p>
            </div>
          </div>
        </div>
      )}

      {/* Table Booking Form / Reservation Section */}
      <section ref={reservationSectionRef} className="py-32 md:py-40 px-6 md:px-12 bg-cream dark:bg-charcoal transition-colors duration-500 relative">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Cozy Booking</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">Reserve Your Social Spot</h2>
            <p className="text-xs text-charcoal/50 dark:text-cream/50 tracking-wider">"A lot can happen over coffee — secure yours today."</p>
          </div>

          <div className="bg-white/40 dark:bg-charcoal/30 rounded-2xl border border-beige-light/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Booking side graphic */}
            <div className="lg:col-span-5 relative bg-coffee-dark min-h-[300px]">
              <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80)` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-coffee-dark/30 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 space-y-3 relative z-10 text-cream">
                <h3 className="font-serif text-xl font-normal">Table Experience</h3>
                <p className="text-xs text-beige-light/80 leading-relaxed font-light">
                  Choose the best corner of our lounge, whether it is standard natural lit patio window spaces or cushioned quiet reading alcoves.
                </p>
                <div className="space-y-2 pt-3 text-[11px] border-t border-beige-light/15">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-beige-light" />
                    <span>Lounge reservations held for 15 minutes.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-beige-light" />
                    <span>Call +91 98765 43210 for group events.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Container */}
            <div className="lg:col-span-7 p-8 md:p-12">
              {isReserved ? (
                <div className="text-center space-y-6 py-8">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl text-coffee-dark dark:text-cream">Spot Booked Successfully!</h3>
                    <p className="text-xs text-charcoal/50 dark:text-cream/50">We have secured a beautiful corner for you at ELSA Café.</p>
                  </div>

                  {/* Booking Ticket Display */}
                  <div className="bg-cream/50 dark:bg-charcoal/50 border border-beige-light/10 p-5 rounded-xl text-left space-y-4 max-w-sm mx-auto relative">
                    <div className="border-b border-dashed border-beige-light/25 pb-3">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-coffee-medium block">Reservation Ticket</span>
                      <span className="text-base font-bold text-coffee-dark dark:text-cream font-serif">{reservationCode}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs dark:text-cream">
                      <div>
                        <span className="text-charcoal/40 dark:text-cream/40 text-[9px] uppercase block">Guest Name</span>
                        <span className="font-medium">{reservation.name}</span>
                      </div>
                      <div>
                        <span className="text-charcoal/40 dark:text-cream/40 text-[9px] uppercase block">Seats Reserved</span>
                        <span className="font-medium">{reservation.guests} Guests</span>
                      </div>
                      <div>
                        <span className="text-charcoal/40 dark:text-cream/40 text-[9px] uppercase block">Date Requested</span>
                        <span className="font-medium">{reservation.date}</span>
                      </div>
                      <div>
                        <span className="text-charcoal/40 dark:text-cream/40 text-[9px] uppercase block">Selected Time</span>
                        <span className="font-medium">{reservation.time}</span>
                      </div>
                    </div>
                    <p className="text-[9px] text-center text-charcoal/40 dark:text-cream/40 border-t border-dashed border-beige-light/25 pt-3">
                      Present this ticket to your barista. Welcome home.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setIsReserved(false);
                      setReservation({ name: '', email: '', phone: '', date: '', time: '', guests: 2 });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-coffee-medium text-coffee-medium text-xs font-semibold uppercase hover:bg-coffee-medium hover:text-cream transition-all"
                  >
                    Reserve Another Table
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReservationSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="res-name" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Your Name</label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={reservation.name}
                        onChange={(e) => setReservation({ ...reservation, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="res-email" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Email Address</label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={reservation.email}
                        onChange={(e) => setReservation({ ...reservation, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="res-phone" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Phone Contact</label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={reservation.phone}
                        onChange={(e) => setReservation({ ...reservation, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="res-guests" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Number of Guests</label>
                      <select
                        id="res-guests"
                        value={reservation.guests}
                        onChange={(e) => setReservation({ ...reservation, guests: parseInt(e.target.value) })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs cursor-pointer"
                      >
                        <option value={1}>1 Guest (Solitude)</option>
                        <option value={2}>2 Guests (Social Cup)</option>
                        <option value={4}>4 Guests (Double Date)</option>
                        <option value={6}>6 Guests (Idea Storming)</option>
                        <option value={8}>8+ Guests (Celebration)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="res-date" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Select Date</label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={reservation.date}
                        onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="res-time" className="text-[10px] uppercase font-semibold text-coffee-dark dark:text-cream tracking-wider">Selected Time Slot</label>
                      <input
                        id="res-time"
                        type="time"
                        required
                        value={reservation.time}
                        onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-beige-light/15 bg-cream/30 dark:bg-charcoal/50 dark:text-cream focus:outline-none focus:border-coffee-medium text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-coffee-medium hover:bg-coffee-dark text-cream font-medium uppercase tracking-wider text-xs transition-all"
                  >
                    Confirm Spot Reservation
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Reservation CTA Trigger Modal */}
      {isReservationModalOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full bg-cream dark:bg-charcoal rounded-[2rem] border border-beige-light/20 p-8 shadow-2xl space-y-6">
            <button
              onClick={() => setIsReservationModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-charcoal/10 text-charcoal dark:text-cream"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-coffee-dark dark:text-cream text-center">Fast Table Booking</h3>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 text-center uppercase tracking-widest mt-1">A lot can happen over coffee.</p>
            <form onSubmit={(e) => {
              handleReservationSubmit(e);
              setIsReservationModalOpen(false);
            }} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={reservation.name}
                onChange={(e) => setReservation({ ...reservation, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={reservation.email}
                onChange={(e) => setReservation({ ...reservation, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Contact"
                value={reservation.phone}
                onChange={(e) => setReservation({ ...reservation, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  required
                  value={reservation.date}
                  onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm"
                />
                <input
                  type="time"
                  required
                  value={reservation.time}
                  onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-coffee-medium hover:bg-coffee-dark text-cream font-bold uppercase tracking-wider text-xs shadow-md transition-all"
              >
                Confirm Spot Reservation
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Instagram Feed Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-beige-light/5 dark:bg-charcoal/20 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Social Feed</span>
            <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal">Follow Our Instagram</h2>
            <p className="text-sm text-coffee-medium dark:text-beige-light hover:underline cursor-pointer">@elsacafe.official</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_IMAGES.map((src, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-2xl overflow-hidden group border border-beige-light/10 block"
              >
                <img src={src} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500" alt="Instagram moment" />
                <div className="absolute inset-0 bg-coffee-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-cream text-xs font-bold tracking-wider uppercase border border-cream px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Instagram className="w-4 h-4" />
                    View Link
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section & Interactive Maps */}
      <section id="contact" className="py-32 md:py-40 px-6 md:px-12 bg-cream dark:bg-charcoal transition-colors duration-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Map placeholder */}
          <div className="lg:col-span-7 h-[450px] relative rounded-2xl overflow-hidden border border-beige-light/10 bg-beige-light/10">
            {/* Custom Interactive Styled Vector Map Graphic placeholder */}
            <div className="absolute inset-0 bg-[#EFEBE9] dark:bg-[#1E1E1E] p-8 flex flex-col justify-between">
              {/* Minimalist vector map elements */}
              <div className="w-full h-full relative opacity-85 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border-4 border-dashed border-[#D7CCC8] dark:border-[#3E2723] rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150px] h-[150px] border-2 border-dashed border-[#D7CCC8] dark:border-[#3E2723] rounded-full" />
                <div className="absolute top-1/4 left-1/3 w-[200px] h-3 bg-[#D7CCC8]/40 dark:bg-[#3E2723]/40 transform -rotate-12 rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-[250px] h-3 bg-[#D7CCC8]/40 dark:bg-[#3E2723]/40 transform rotate-45 rounded-full" />
                
                {/* Pins */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="p-3 bg-coffee-medium rounded-full text-cream border-4 border-cream animate-bounce">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <span className="mt-2 text-xs font-serif text-coffee-dark dark:text-cream bg-cream/90 dark:bg-charcoal/90 px-3 py-1 rounded-full border border-beige-light/10">
                    ELSA Café Downtown
                  </span>
                </div>
              </div>

              {/* Map controls */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/40 dark:bg-charcoal/40 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-medium text-sm text-coffee-dark dark:text-cream">Find us on maps</h4>
                  <p className="text-[10px] text-charcoal/60 dark:text-cream/60">123 Maple Street, Downtown</p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-coffee-medium text-cream px-4 py-2 rounded-xl text-xs font-semibold hover:bg-coffee-dark transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-coffee-medium dark:text-beige-light uppercase tracking-[0.25em] text-[11px] font-semibold font-sans block">Say Hello</span>
              <h2 className="text-3xl md:text-4xl font-serif text-coffee-dark dark:text-cream font-normal leading-tight">Drop By Our Cozy Spot</h2>
            </div>

            <div className="space-y-6">
              {/* Address card */}
              <div className="flex gap-4">
                <div className="p-3 bg-beige-light/15 dark:bg-charcoal/50 text-coffee-medium rounded-xl h-fit">
                  <MapPin className="w-4 h-4 text-coffee-medium" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-coffee-dark dark:text-cream text-sm">Visit Our Venue</h4>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">123 Maple Street, Downtown, Bangalore</p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4">
                <div className="p-3 bg-beige-light/15 dark:bg-charcoal/50 text-coffee-medium rounded-xl h-fit">
                  <Phone className="w-4 h-4 text-coffee-medium" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-coffee-dark dark:text-cream text-sm">Call Our Lounge</h4>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">+91 98765 43210</p>
                </div>
              </div>

              {/* Email card */}
              <div className="flex gap-4">
                <div className="p-3 bg-beige-light/15 dark:bg-charcoal/50 text-coffee-medium rounded-xl h-fit">
                  <Mail className="w-4 h-4 text-coffee-medium" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-coffee-dark dark:text-cream text-sm">General Inquiries</h4>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">hello@elsacafe.com</p>
                </div>
              </div>

              {/* Working Hours card */}
              <div className="flex gap-4">
                <div className="p-3 bg-beige-light/15 dark:bg-charcoal/50 text-coffee-medium rounded-xl h-fit">
                  <Clock className="w-4 h-4 text-coffee-medium" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-coffee-dark dark:text-cream text-sm">Open Hours</h4>
                  <div className="text-xs text-charcoal/60 dark:text-cream/60 mt-1 space-y-0.5">
                    <p>Mon–Fri: <span className="font-semibold text-charcoal dark:text-cream">8 AM – 10 PM</span></p>
                    <p>Sat–Sun: <span className="font-semibold text-charcoal dark:text-cream">8 AM – 11 PM</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles */}
            <div className="flex gap-3 pt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-charcoal border border-beige-light/10 text-coffee-medium rounded-full transition-all hover:bg-beige-light/10">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-charcoal border border-beige-light/10 text-coffee-medium rounded-full transition-all hover:bg-beige-light/10">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-coffee-dark text-cream pt-20 pb-10 px-6 md:px-12 transition-colors duration-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          
          {/* Logo & description column */}
          <div className="space-y-6">
            <div>
              <span className="text-3xl font-serif font-bold tracking-tight">☕ ELSA Café</span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-beige-light font-sans mt-1">A lot can happen over coffee</p>
            </div>
            <p className="text-xs text-beige-light/75 leading-relaxed font-light">
              Fusing standard Scandinavian minimalism with warm, active coffeehouse connection vibes. Your perfect lounging and working workspace.
            </p>
            {/* Quick trust stamps */}
            <div className="flex gap-2 text-[10px] text-beige-light font-bold tracking-widest uppercase">
              <span>★ 4.9 RATING</span>
              <span>•</span>
              <span>100% ORGANIC ROASTS</span>
            </div>
          </div>

          {/* Quick links column */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-beige-light">Quick Links</h4>
            <ul className="space-y-3 text-xs text-beige-light/70 font-light">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-cream hover:underline transition-all">Home Landing</button></li>
              <li><button onClick={() => scrollTo(menuSectionRef)} className="hover:text-cream hover:underline transition-all">Curated Cafe Menu</button></li>
              <li><a href="#about" className="hover:text-cream hover:underline transition-all">Our Story & Craft</a></li>
              <li><a href="#gallery" className="hover:text-cream hover:underline transition-all">Visual Vibe Gallery</a></li>
              <li><a href="#reviews" className="hover:text-cream hover:underline transition-all">Guest Testimonials</a></li>
              <li><button onClick={() => setIsReservationModalOpen(true)} className="hover:text-cream hover:underline transition-all">Secure a Table Spot</button></li>
            </ul>
          </div>

          {/* Opening hours column */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-beige-light">Opening Hours</h4>
            <div className="space-y-3 text-xs text-beige-light/70 font-light">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Monday – Friday</span>
                <span className="font-medium text-cream">8:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Saturday – Sunday</span>
                <span className="font-medium text-cream">8:00 AM – 11:00 PM</span>
              </div>
              <p className="text-[10px] uppercase text-beige-light/55 leading-relaxed tracking-wider">
                Our kitchen closes 30 minutes prior to closing time.
              </p>
            </div>
          </div>

          {/* Newsletter subscription column */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-beige-light">Join the Coffee Club</h4>
            <p className="text-xs text-beige-light/75 leading-relaxed font-light">
              Subscribe to unlock standard secret discount recipes, invitation updates for micro-gigs, and more.
            </p>
            
            {newsletterSubscribed ? (
              <div className="p-4 bg-white/10 rounded-2xl flex items-center gap-2 text-xs text-beige-light border border-white/10 animate-fade-in">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Thank you! Welcome to the club.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-white/10 rounded-2xl py-3.5 pl-4 pr-12 text-xs text-cream placeholder-beige-light/50 border border-white/10 focus:outline-none focus:border-beige-light"
                  />
                  <button type="submit" className="absolute right-2 top-2 p-1.5 bg-cream text-coffee-dark rounded-xl hover:bg-beige-light transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Legal and copyright */}
        <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row items-center justify-between text-xs text-beige-light/50 font-light gap-4">
          <p>© 2026 ELSA Café. Crafted with ❤️ and inspired by Cafe Coffee Day.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-all">Terms of Service</a>
            <a href="#" className="hover:text-cream transition-all">Cookies Settings</a>
          </div>
        </div>
      </footer>

      {/* Automated Newsletter Subscription Trigger Popup */}
      {isNewsletterPopupOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream dark:bg-charcoal max-w-md w-full rounded-[2rem] border border-beige-light/20 p-8 shadow-2xl space-y-6 text-center relative overflow-hidden">
            <button onClick={() => setIsNewsletterPopupOpen(false)} className="absolute top-6 right-6 p-1.5 rounded-full hover:bg-charcoal/10 text-charcoal dark:text-cream">
              <X className="w-5 h-5" />
            </button>
            <div className="w-16 h-16 bg-coffee-medium/10 rounded-full flex items-center justify-center mx-auto text-coffee-medium">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-coffee-dark dark:text-cream">Join ELSA Coffee Club</h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60">Unlock an instant 15% discount code on your first table booking!</p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-beige-light/20 bg-white dark:bg-charcoal/80 dark:text-cream focus:outline-none focus:border-coffee-medium text-sm text-center"
              />
              <button type="submit" className="w-full py-3 bg-coffee-medium hover:bg-coffee-dark text-cream rounded-xl text-xs font-bold uppercase tracking-wider transition-all">
                Send My Discount Code
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Cookie Consent banner */}
      {!cookieConsent && (
        <div className="fixed bottom-6 left-6 z-40 max-w-sm bg-white dark:bg-charcoal p-6 rounded-3xl border border-beige-light/20 shadow-2xl space-y-4 animate-fade-in-up">
          <div className="flex gap-3">
            <div className="p-2.5 bg-beige-light/10 text-coffee-medium rounded-xl h-fit">
              <Cookie className="w-5 h-5 text-coffee-medium" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-coffee-dark dark:text-cream">We Use Cookies</h4>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed mt-1">
                We use cookies to enhance your table reservation and ordering experience. By accepting, you consent to our privacy setup.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button onClick={acceptCookies} className="px-4 py-2 bg-coffee-medium hover:bg-coffee-dark text-cream text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm">
              Accept Setup
            </button>
          </div>
        </div>
      )}

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-coffee-dark text-cream border border-beige-light/20 px-6 py-3 rounded-full flex items-center gap-2.5 shadow-2xl font-medium text-xs tracking-wide animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
