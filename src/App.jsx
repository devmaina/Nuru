import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Share2,
  Search,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  ArrowUpRight,
  ExternalLink,
  AlertCircle,
  MapPin,
  Briefcase,
  User as UserIcon,
  Building2,
  ArrowRight,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  HERO_IMAGE,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  ADMIN_EMAIL,
  CATEGORIES,
  SYSTEM_CATEGORIES,
  SUBSCRIPTION_CYCLES,
  PHYSICAL_PRODUCTS,
  SYSTEM_PRODUCTS,
  PRODUCTS,
  SCHOOL_BACKLINKS,
  EDUCATION_PORTAL_BACKLINKS,
  SOLUTION_PILLARS,
  isValidEmail,
  isValidPhone,
  normalizePhoneForStorage,
} from './data/catalog';
import ProductVisual from './components/ProductVisual';
import FloatingChat from './components/FloatingChat';
import AdminPortal from './components/AdminPortal';
import CampusSuiteApp from './components/CampusSuiteApp';
import NuruSchoolApp, { NURU_SCHOOL_APP_PLAN } from './components/NuruSchoolApp';
import StemLabApp from './components/StemLabApp';
import RoboticsLabApp from './components/RoboticsLabApp';
import { SUITE_SUBSCRIPTION_PLANS } from './data/campusApps';
import {
  auth,
  db,
  onAuthStateChanged,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
  onSnapshot,
  deleteDoc,
  doc,
  OperationType,
  handleFirestoreError,
} from './lib/firebase';

const View = {
  STORE: 'store',
  SYSTEMS: 'systems',
  SUITE: 'suite',
  NURU_APP: 'nuru_app',
  STEM_APP: 'stem_app',
  ROBOTICS_APP: 'robotics_app',
  SCHOOLS: 'schools',
  CONTACT: 'contact',
  CHECKOUT: 'checkout',
  ADMIN: 'admin',
};

export default function App() {
  const [currentView, setCurrentView] = useState(View.STORE);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSystemCategory, setActiveSystemCategory] = useState('All Systems');
  const [billingCycle, setBillingCycle] = useState('annual'); // monthly | termly | annual
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  // Cart entries: { cartKey, id, name, category, unit, price, image, visualType, quantity }
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [shareToast, setShareToast] = useState('');

  // Contact form state
  const [contactErrors, setContactErrors] = useState({});
  const [contactStatus, setContactStatus] = useState('idle');

  // Checkout state
  const [checkoutErrors, setCheckoutErrors] = useState({});
  const [orderStatus, setOrderStatus] = useState('idle');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady || user?.email !== ADMIN_EMAIL) {
      setOrders([]);
      setInquiries([]);
      return;
    }

    const ordersPath = 'orders';
    const qOrders = query(
      collection(db, ordersPath),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubOrders = onSnapshot(
      qOrders,
      (snapshot) => {
        setOrders(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, ordersPath);
      }
    );

    const inquiriesPath = 'inquiries';
    const qInquiries = query(
      collection(db, inquiriesPath),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubInquiries = onSnapshot(
      qInquiries,
      (snapshot) => {
        setInquiries(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, inquiriesPath);
      }
    );

    return () => {
      unsubOrders();
      unsubInquiries();
    };
  }, [authReady, user?.email]);

  // Schema.org JSON-LD for Nuru School Solutions
  useEffect(() => {
    const businessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Nuru School Solutions',
      url: window.location.origin,
      telephone: '+254719301330',
      priceRange: 'KES',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Nairobi CBD',
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi',
        postalCode: '00100',
        addressCountry: 'KE',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
      sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`],
    };

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [...PRODUCTS, ...SUITE_SUBSCRIPTION_PLANS, NURU_SCHOOL_APP_PLAN].map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          category: p.category,
          description: p.description,
          offers: {
            '@type': 'Offer',
            price: p.subscriptionPrices ? p.subscriptionPrices.annual : p.price,
            priceCurrency: 'KES',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify([businessSchema, productSchema]);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const filteredPhysicalProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHYSICAL_PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const filteredSystemProducts = useMemo(() => {
    if (activeSystemCategory === 'All Systems') return SYSTEM_PRODUCTS;
    return SYSTEM_PRODUCTS.filter((s) => s.category === activeSystemCategory);
  }, [activeSystemCategory]);

  const activeCycleMeta = useMemo(
    () => SUBSCRIPTION_CYCLES.find((c) => c.id === billingCycle) || SUBSCRIPTION_CYCLES[2],
    [billingCycle]
  );

  const getSystemDisplayPrice = (system, cycle = billingCycle) => {
    if (system.subscriptionPrices && system.subscriptionPrices[cycle]) {
      return system.subscriptionPrices[cycle];
    }
    return system.price;
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const navigate = (view) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, cycleOverride = null) => {
    const isSystem = product.productType === 'system' && product.subscriptionPrices;
    const cycle = isSystem ? (cycleOverride || billingCycle) : null;
    const cycleInfo = cycle
      ? SUBSCRIPTION_CYCLES.find((c) => c.id === cycle)
      : null;
    const cartKey = cycle ? `${product.id}-${cycle}` : product.id;
    const unitPrice = isSystem ? getSystemDisplayPrice(product, cycle) : product.price;
    const itemName = cycleInfo
      ? `${product.name} (${cycleInfo.label} Subscription)`
      : product.name;
    const itemUnit = cycleInfo ? `Subscription ${cycleInfo.suffix}` : product.unit;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          cartKey,
          name: itemName,
          unit: itemUnit,
          price: unitPrice,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const getCartQuantity = (cartKey) => {
    const found = cart.find((item) => item.cartKey === cartKey);
    return found ? found.quantity : 0;
  };

  const handleShare = async (product) => {
    const isSystem = product.productType === 'system' && product.subscriptionPrices;
    const priceVal = isSystem ? getSystemDisplayPrice(product) : product.price;
    const unitLabel = isSystem
      ? `${activeCycleMeta.label} Subscription ${activeCycleMeta.suffix}`
      : product.unit;

    const shareUrl = `${window.location.origin}/?item=${encodeURIComponent(product.id)}`;
    const shareTitle = `${product.name} — Nuru School Solutions`;
    const shareText = `${product.name} (${unitLabel}) — KES ${priceVal.toLocaleString()} at Nuru School Solutions.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        setShareToast(`Shared ${product.name}`);
        setTimeout(() => setShareToast(''), 2500);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setShareToast(`Link copied for ${product.name}`);
    } catch {
      setShareToast(`Ready to share: ${product.name}`);
    }
    setTimeout(() => setShareToast(''), 2500);
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const customerName = String(formData.get('name') || '').trim();
    const school = String(formData.get('school') || '').trim();
    const location = String(formData.get('location') || '').trim();
    const role = String(formData.get('role') || '').trim();
    const contact = normalizePhoneForStorage(formData.get('contact'));
    const email = String(formData.get('email') || '').trim().toLowerCase();

    const nextErrors = {};
    if (customerName.length < 2) nextErrors.name = 'Enter your full name.';
    if (school.length < 2) nextErrors.school = 'Enter your school or institution name.';
    if (location.length < 2) nextErrors.location = 'Enter town or county.';
    if (role.length < 2) nextErrors.role = 'Enter your role (e.g. Principal, Bursar).';
    if (!isValidPhone(contact)) {
      nextErrors.contact = 'Use a valid Kenyan/international number (e.g. +254719301330 or 0719301330).';
    }
    if (email && !isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address or leave blank.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setCheckoutErrors(nextErrors);
      return;
    }

    setCheckoutErrors({});
    setOrderStatus('submitting');

    const formattedItems = cart.map(
      (item) =>
        `${item.name} × ${item.quantity} (KES ${(item.price * item.quantity).toLocaleString()})`
    );

    const payload = {
      customerName,
      school,
      location,
      role,
      contact,
      ...(email ? { email } : {}),
      items: formattedItems,
      total: cartTotal,
      createdAt: serverTimestamp(),
    };

    const path = 'orders';
    try {
      const docRef = await addDoc(collection(db, path), payload);

      const message = [
        '*New Order — Nuru School Solutions*',
        '',
        `*Order Ref:* ${docRef.id.slice(0, 8).toUpperCase()}`,
        `*Name:* ${customerName}`,
        `*School:* ${school}`,
        `*Location:* ${location}`,
        `*Role:* ${role}`,
        `*Phone:* ${contact}`,
        email ? `*Email:* ${email}` : null,
        '',
        '*Ordered Items:*',
        ...formattedItems.map((line) => `• ${line}`),
        '',
        `*Total Amount:* KES ${cartTotal.toLocaleString()}`,
      ]
        .filter(Boolean)
        .join('\n');

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      setConfirmedOrder({
        ref: docRef.id.slice(0, 8).toUpperCase(),
        customerName,
        school,
        contact,
        items: formattedItems,
        total: cartTotal,
        whatsappUrl,
      });
      setCart([]);
      setOrderStatus('success');
      form.reset();
    } catch (error) {
      setOrderStatus('idle');
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim().toLowerCase();
    const whatsapp = normalizePhoneForStorage(formData.get('whatsapp'));
    const subject = String(formData.get('subject') || 'General Inquiry').trim();
    const message = String(formData.get('message') || '').trim();

    const nextErrors = {};
    if (name.length < 2) nextErrors.name = 'Enter your full name.';
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid email address.';
    if (!isValidPhone(whatsapp)) {
      nextErrors.whatsapp = 'Enter a valid WhatsApp/phone number (e.g. +254719301330).';
    }
    if (message.length < 3) nextErrors.message = 'Enter your inquiry details.';

    if (Object.keys(nextErrors).length > 0) {
      setContactErrors(nextErrors);
      return;
    }

    setContactErrors({});
    setContactStatus('submitting');

    const path = 'inquiries';
    try {
      await addDoc(collection(db, path), {
        name,
        email,
        whatsapp,
        subject,
        message,
        createdAt: serverTimestamp(),
      });
      setContactStatus('success');
      form.reset();
      setTimeout(() => setContactStatus('idle'), 4000);
    } catch (error) {
      setContactStatus('idle');
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!id) return;
    const path = `orders/${id}`;
    try {
      await deleteDoc(doc(db, 'orders', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!id) return;
    const path = `inquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const navItems = [
    { view: View.STORE, label: 'Products' },
    { view: View.SYSTEMS, label: 'Systems' },
    { view: View.NURU_APP, label: 'Nuru School App' },
    { view: View.STEM_APP, label: 'STEM App' },
    { view: View.ROBOTICS_APP, label: 'Robotics App' },
    { view: View.SUITE, label: 'Campus Apps' },
    { view: View.SCHOOLS, label: 'Schools' },
    { view: View.CONTACT, label: 'Contact' },
    { view: View.ADMIN, label: 'Admin' },
  ];

  const renderProductCard = (product) => {
    const qty = getCartQuantity(product.id);
    return (
      <article
        key={product.id}
        className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
      >
        <div className="aspect-[4/3] relative overflow-hidden bg-zinc-50 border-b border-zinc-100">
          <div
            onClick={() => setSelectedProduct(product)}
            className="w-full h-full cursor-pointer"
          >
            <ProductVisual product={product} />
          </div>
          <button
            type="button"
            onClick={() => handleShare(product)}
            aria-label={`Share ${product.name}`}
            title="Share product"
            className="absolute top-3 right-3 p-2 bg-white/95 text-zinc-900 border border-zinc-200 rounded-lg shadow-sm hover:bg-[#eab308] hover:border-[#eab308] hover:text-[#0b0b0c] transition-colors"
          >
            <Share2 size={15} />
          </button>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              {product.category}
            </p>
            <h3 className="text-base font-bold text-zinc-900 leading-snug">
              <button
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="text-left hover:text-[#a16207] transition-colors"
              >
                {product.name}
              </button>
            </h3>
            <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-zinc-100">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono tabular-nums text-base font-bold text-zinc-900">
                KES {product.price.toLocaleString()}
              </span>
              <span className="text-[11px] text-zinc-500 truncate">
                {product.unit}
              </span>
            </div>

            {qty > 0 ? (
              <div className="flex items-center justify-between bg-[#0b0b0c] text-white rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, -1)}
                  aria-label={`Decrease quantity of ${product.name}`}
                  className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                >
                  <Minus size={14} />
                </button>
                <span className="font-mono tabular-nums text-xs font-bold">
                  {qty} in Cart
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, 1)}
                  aria-label={`Increase quantity of ${product.name}`}
                  className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                >
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="w-full py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus size={15} />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-[#eab308] selection:text-[#0b0b0c]">
      {/* Top Navigation Bar — Crisp White Surface, Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate(View.STORE)}
            aria-label="Nuru Schools Solution"
            className="inline-flex flex-col items-stretch w-fit text-left shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] rounded-sm"
          >
            <span
              aria-hidden="true"
              className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[0.22em] mr-[-0.22em] leading-none text-zinc-950 group-hover:text-[#a16207] transition-colors whitespace-nowrap"
            >
              NURU
            </span>
            <span
              aria-hidden="true"
              className="flex justify-between w-full text-[9px] sm:text-[9.5px] font-semibold lowercase text-zinc-600 mt-1 leading-none whitespace-nowrap"
            >
              {'schools solution'.split('').map((ch, idx) => (
                <span key={idx}>{ch === ' ' ? '\u00A0' : ch}</span>
              ))}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden xl:flex items-center gap-4 text-[13px] font-medium">
            {navItems.map((item) => {
              const active = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate(item.view)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-zinc-950 font-semibold border-[#eab308]'
                      : 'text-zinc-600 border-transparent hover:text-zinc-950 hover:border-zinc-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate(View.CHECKOUT)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0b0b0c] text-white text-xs sm:text-sm font-bold rounded-lg hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingCart size={16} />
              <span>Cart</span>
              <span className="font-mono tabular-nums text-[#eab308]">
                ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="xl:hidden p-2 text-zinc-800 border border-zinc-300 rounded-lg hover:bg-zinc-100"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white border-t border-zinc-200 px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate(item.view)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentView === item.view
                    ? 'bg-[#eab308] text-[#0b0b0c] font-bold'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Share Feedback Toast */}
      {shareToast && (
        <div
          role="status"
          className="fixed top-20 right-4 z-50 bg-[#0b0b0c] text-white border border-[#eab308] px-4 py-2.5 rounded-lg shadow-lg text-xs font-medium flex items-center gap-2"
        >
          <CheckCircle2 size={15} className="text-[#eab308]" />
          <span>{shareToast}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {/* FIRST PAGE: Powerful Bright White Hero + Physical Products Only */}
        {currentView === View.STORE && (
          <div>
            {/* Powerful Hero with Full-Bleed Background Image */}
            <section className="relative overflow-hidden bg-white border-b border-zinc-200">
              <img
                src={HERO_IMAGE}
                alt="Nuru School Solutions custom notebooks, brass seal, STEM robotics kit, and institutional stationery"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/35 lg:to-white/15"
              />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-end">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div className="space-y-5">
                    <h1
                      className="font-display font-extrabold tracking-tight leading-[1.05] text-zinc-950"
                      style={{
                        fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                        textWrap: 'balance',
                      }}
                    >
                      School Branding &amp; Supplies{' '}
                      <span className="underline decoration-[#eab308] decoration-4 underline-offset-4">
                        Built for Distinction.
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-800 max-w-xl leading-relaxed font-medium">
                      Crest-proofed signage, PVC IDs, seals, registers, uniforms, and awards—crafted to last and delivered direct to campuses across all 47 counties.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href="#products-catalog"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap shadow-sm"
                      >
                        <span>Order for Your School</span>
                        <ArrowRight size={16} />
                      </a>
                      <button
                        type="button"
                        onClick={() => navigate(View.SYSTEMS)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/95 border border-zinc-300 text-zinc-900 text-sm font-semibold rounded-lg hover:border-zinc-900 hover:bg-white transition-colors whitespace-nowrap shadow-sm"
                      >
                        <span>Explore System Subscriptions</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Quantitative Commercial Strip */}
                  <div className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-300/80 max-w-lg">
                    <div>
                      <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-zinc-950">
                        {PHYSICAL_PRODUCTS.length}+
                      </p>
                      <p className="text-xs font-medium text-zinc-700 mt-0.5">Crest-Ready Items</p>
                    </div>
                    <div>
                      <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-zinc-950">
                        47
                      </p>
                      <p className="text-xs font-medium text-zinc-700 mt-0.5">Counties Delivered</p>
                    </div>
                    <div>
                      <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-zinc-950">
                        3–7d
                      </p>
                      <p className="text-xs font-medium text-zinc-700 mt-0.5">Print Turnaround</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Physical Products Storefront Only */}
            <section
              id="products-catalog"
              className="bg-white py-12 sm:py-14"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                      School Products
                    </h2>
                    <p className="text-sm text-zinc-600 mt-1">
                      Durable, crest-customized campus essentials ready for fast bulk dispatch across Kenya.
                    </p>
                  </div>

                  {/* Search Input */}
                  <div className="relative w-full lg:w-80">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search whiteboards, badges, uniforms..."
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                  </div>
                </div>

                {/* Interactive Category Filter Bar */}
                <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-zinc-200 rounded-xl w-fit max-w-full">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        activeCategory === category
                          ? 'bg-[#0b0b0c] text-[#eab308]'
                          : 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Physical Products Grid */}
                {filteredPhysicalProducts.length === 0 ? (
                  <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center space-y-3">
                    <p className="text-base font-semibold text-zinc-900">
                      No matching products found
                    </p>
                    <p className="text-sm text-zinc-500">
                      Try clearing your search or switching back to all categories.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory('All');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPhysicalProducts.map(renderProductCard)}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* DEDICATED PAGE: Software & Systems Solutions (Subscription Pricing) */}
        {currentView === View.SYSTEMS && (
          <div className="bg-white">
            <section className="border-b border-zinc-200 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="max-w-3xl space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
                      <span className="w-6 h-0.5 bg-[#eab308]" />
                      <span>Zero Heavy Upfront Cost</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                      School Software &amp; STEM Subscriptions
                    </h1>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      Eliminate fee leakage, automate CBC assessments, and equip 10-station STEM labs on predictable monthly, termly, or annual plans—full onboarding and support included.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate(View.NURU_APP)}
                      className="px-4 py-2.5 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
                    >
                      Open Nuru School App
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(View.STEM_APP)}
                      className="px-4 py-2.5 bg-white border border-zinc-300 text-zinc-900 text-xs font-bold rounded-lg hover:border-zinc-900 transition-colors whitespace-nowrap"
                    >
                      STEM App
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(View.ROBOTICS_APP)}
                      className="px-4 py-2.5 bg-white border border-zinc-300 text-zinc-900 text-xs font-bold rounded-lg hover:border-zinc-900 transition-colors whitespace-nowrap"
                    >
                      Robotics App
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(View.CONTACT)}
                      className="px-4 py-2.5 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors whitespace-nowrap"
                    >
                      Get Demo
                    </button>
                  </div>
                </div>

                {/* System Filter Tabs + Subscription Billing Cycle Switcher */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-100 rounded-xl w-fit">
                    {SYSTEM_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveSystemCategory(cat)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          activeSystemCategory === cat
                            ? 'bg-white text-zinc-950 shadow-sm'
                            : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-zinc-500 whitespace-nowrap">
                      Billing cycle:
                    </span>
                    <div className="flex items-center gap-1 p-1 bg-[#0b0b0c] rounded-xl">
                      {SUBSCRIPTION_CYCLES.map((cycle) => (
                        <button
                          key={cycle.id}
                          type="button"
                          onClick={() => setBillingCycle(cycle.id)}
                          className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                            billingCycle === cycle.id
                              ? 'bg-[#eab308] text-[#0b0b0c]'
                              : 'text-zinc-300 hover:text-white'
                          }`}
                        >
                          {cycle.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
                {filteredSystemProducts.map((system) => {
                  const cartKey = `${system.id}-${billingCycle}`;
                  const qty = getCartQuantity(cartKey);
                  const displayPrice = getSystemDisplayPrice(system, billingCycle);
                  return (
                    <article
                      key={system.id}
                      className="bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-[16/9] relative overflow-hidden bg-zinc-950 border-b border-zinc-200">
                        <ProductVisual product={system} />
                        <button
                          type="button"
                          onClick={() => handleShare(system)}
                          aria-label={`Share ${system.name}`}
                          className="absolute top-3 right-3 p-2 bg-white/95 text-zinc-900 border border-zinc-200 rounded-lg shadow-sm hover:bg-[#eab308] transition-colors"
                        >
                          <Share2 size={15} />
                        </button>
                      </div>

                      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                              {system.category} · {activeCycleMeta.label} Plan
                            </p>
                          </div>

                          <h2 className="text-2xl font-bold text-zinc-950">
                            {system.name}
                          </h2>

                          <p className="text-sm text-zinc-600 leading-relaxed">
                            {system.description}
                          </p>

                          <ul className="space-y-2.5 text-sm text-zinc-700 pt-1">
                            {system.specs?.map((spec) => (
                              <li key={spec} className="flex items-start gap-2.5">
                                <CheckCircle2
                                  size={16}
                                  className="text-[#ca8a04] shrink-0 mt-0.5"
                                />
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>

                          {/* All Subscription Tiers Comparison Line */}
                          {system.subscriptionPrices && (
                            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-100 text-xs">
                              {SUBSCRIPTION_CYCLES.map((cycle) => (
                                <button
                                  key={cycle.id}
                                  type="button"
                                  onClick={() => setBillingCycle(cycle.id)}
                                  className={`p-2.5 rounded-lg border text-left transition-colors ${
                                    billingCycle === cycle.id
                                      ? 'border-[#eab308] bg-amber-50/70'
                                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                                  }`}
                                >
                                  <span className="block text-[11px] text-zinc-500">
                                    {cycle.label}
                                  </span>
                                  <span className="font-mono tabular-nums font-bold text-zinc-950">
                                    KES {system.subscriptionPrices[cycle.id].toLocaleString()}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <p className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
                                KES {displayPrice.toLocaleString()}
                              </p>
                              <span className="text-xs font-medium text-zinc-500">
                                {activeCycleMeta.suffix}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500">
                              {activeCycleMeta.label} institutional subscription
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            {qty > 0 ? (
                              <div className="flex items-center gap-2 bg-[#0b0b0c] text-white rounded-lg p-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(cartKey, -1)}
                                  className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="font-mono tabular-nums text-xs font-bold px-2">
                                  {qty} in Cart
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(cartKey, 1)}
                                  className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => addToCart(system, billingCycle)}
                                className="px-5 py-2.5 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors whitespace-nowrap"
                              >
                                Select {activeCycleMeta.label} Plan
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => navigate(View.CONTACT)}
                              className="px-4 py-2.5 border border-zinc-300 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
                            >
                              Request Demo
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* DEDICATED MAJOR APP: Nuru Campus Suite (30+ In-Apps & Interactive Role Portals) */}
        {currentView === View.SUITE && (
          <CampusSuiteApp
            billingCycle={billingCycle}
            setBillingCycle={setBillingCycle}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            getCartQuantity={getCartQuantity}
            handleShare={handleShare}
            onBookDemo={() => navigate(View.CONTACT)}
          />
        )}

        {/* DEDICATED MAJOR APP: Nuru School App (All-Round Connected School OS) */}
        {currentView === View.NURU_APP && (
          <NuruSchoolApp
            billingCycle={billingCycle}
            setBillingCycle={setBillingCycle}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            getCartQuantity={getCartQuantity}
            handleShare={handleShare}
            onBookDemo={() => navigate(View.CONTACT)}
          />
        )}

        {/* DEDICATED APP: Nuru STEM Science Lab App */}
        {currentView === View.STEM_APP && (
          <StemLabApp
            billingCycle={billingCycle}
            setBillingCycle={setBillingCycle}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            getCartQuantity={getCartQuantity}
            handleShare={handleShare}
            onBookDemo={() => navigate(View.CONTACT)}
          />
        )}

        {/* DEDICATED APP: Nuru Robotics & Coding Lab App */}
        {currentView === View.ROBOTICS_APP && (
          <RoboticsLabApp
            billingCycle={billingCycle}
            setBillingCycle={setBillingCycle}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            getCartQuantity={getCartQuantity}
            handleShare={handleShare}
            onBookDemo={() => navigate(View.CONTACT)}
          />
        )}

        {/* DEDICATED PAGE: Schools, Backlinks & Institutional Capabilities */}
        {currentView === View.SCHOOLS && (
          <div className="bg-white">
            <section className="border-b border-zinc-200 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
                  <span className="w-6 h-0.5 bg-[#eab308]" />
                  <span>Proven Across Kenyan Campuses</span>
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight">
                  Partner Schools &amp; Education Portals
                </h1>
                <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
                  Trusted by leading institutions nationwide for crisp branding, compliant administration boards, and reliable term-ready delivery.
                </p>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
              {/* Featured Partner School Backlinks */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-zinc-950">Featured Partner Schools</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {SCHOOL_BACKLINKS.map((item) => (
                    <a
                      key={item.school}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white border border-zinc-200 rounded-xl p-6 hover:border-[#ca8a04] hover:shadow-md transition-all flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-mono text-zinc-500">{item.county}</p>
                        <h3 className="text-lg font-bold text-zinc-950 group-hover:text-[#a16207]">
                          {item.school}
                        </h3>
                        <p className="text-sm text-zinc-600">{item.scope}</p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-zinc-100 text-xs font-semibold text-zinc-900">
                        <span>Visit School Reference</span>
                        <ExternalLink size={14} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Official Kenyan Education Portal Backlinks */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-zinc-950">
                  Official Kenyan Education Portals
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {EDUCATION_PORTAL_BACKLINKS.map((portal) => (
                    <a
                      key={portal.domain}
                      href={portal.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-[#0b0b0c] text-white border border-zinc-800 rounded-xl p-5 hover:border-[#eab308] transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-mono text-[#eab308]">{portal.domain}</p>
                        <h3 className="text-sm font-bold text-white leading-snug">
                          {portal.title}
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {portal.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#eab308]">
                        <span>Open Portal</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Institutional Supply Capabilities */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-zinc-950">
                    Complete School Supply Scope
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    One direct partner for campus identity, smart classrooms, official stationery, and prize-giving events.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SOLUTION_PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="bg-white border border-zinc-200 rounded-xl p-5 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-zinc-950">{pillar.title}</h3>
                      <ul className="space-y-2 text-xs text-zinc-600 leading-relaxed">
                        {pillar.items.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === View.CONTACT && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden grid md:grid-cols-12 shadow-sm">
              <div className="md:col-span-5 bg-[#0b0b0c] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-xs font-mono uppercase tracking-widest text-[#eab308]">
                    Fast Institutional Quotes
                  </p>
                  <h2 className="text-3xl font-bold leading-tight">
                    Equip Your School Today
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Direct bulk pricing, complimentary crest artwork proofs, and guaranteed delivery across all 47 counties and East Africa.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-zinc-200 hover:text-[#eab308] transition-colors"
                  >
                    <Phone size={17} className="text-[#eab308]" />
                    <span className="font-mono">{WHATSAPP_DISPLAY}</span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center gap-3 text-zinc-200 hover:text-[#eab308] transition-colors"
                  >
                    <Mail size={17} className="text-[#eab308]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                  <div className="flex items-center gap-3 text-zinc-400">
                    <MapPin size={17} className="text-[#eab308]" />
                    <span>Nairobi, Kenya</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 p-8 sm:p-10 bg-white">
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="Jane Wanjiku"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                    {contactErrors.name && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle size={13} />
                        <span>{contactErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="bursar@school.ac.ke"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                      />
                      {contactErrors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle size={13} />
                          <span>{contactErrors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder="+254719301330"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                      />
                      {contactErrors.whatsapp && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle size={13} />
                          <span>{contactErrors.whatsapp}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Subject
                    </label>
                    <select
                      name="subject"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    >
                      <option>School Branding &amp; Signage</option>
                      <option>Printing, IDs &amp; Uniforms</option>
                      <option>School Management System Subscription</option>
                      <option>STEM &amp; Robotics Lab Subscription</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Specify quantities, school name, or subscription plan needed..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308] resize-none"
                    />
                    {contactErrors.message && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle size={13} />
                        <span>{contactErrors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={contactStatus === 'submitting'}
                    className="w-full py-3 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {contactStatus === 'success' ? (
                      <>
                        <CheckCircle2 size={18} />
                        <span>Quote Request Sent</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>
                          {contactStatus === 'submitting' ? 'Sending...' : 'Get Custom Quote'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        {currentView === View.CHECKOUT && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  Your School Order
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Lock in direct institutional pricing, crest proofing, and fast nationwide delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(View.STORE)}
                className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 underline"
              >
                Continue Shopping
              </button>
            </div>

            {orderStatus === 'success' && confirmedOrder ? (
              <div className="bg-white border border-zinc-200 rounded-2xl p-8 max-w-2xl mx-auto space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eab308] text-[#0b0b0c] flex items-center justify-center shrink-0">
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950">
                      Order #{confirmedOrder.ref} Confirmed
                    </h3>
                    <p className="text-sm text-zinc-600 mt-1">
                      Reserved for {confirmedOrder.school}. Connect with our fulfillment desk for instant dispatch scheduling and LPO or M-Pesa billing.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-zinc-200 rounded-xl p-4 space-y-2 text-xs">
                  {confirmedOrder.items.map((line, i) => (
                    <p key={i} className="text-zinc-800">
                      {line}
                    </p>
                  ))}
                  <div className="pt-2 border-t border-zinc-200 flex items-center justify-between font-bold text-sm text-zinc-950">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">
                      KES {confirmedOrder.total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={confirmedOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors"
                  >
                    <span>Confirm Dispatch with Our Desk</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      setOrderStatus('idle');
                      navigate(View.STORE);
                    }}
                    className="px-5 py-3 border border-zinc-300 text-zinc-800 text-sm font-semibold rounded-lg hover:bg-zinc-100"
                  >
                    Back to Products
                  </button>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center space-y-4">
                <ShoppingCart className="mx-auto text-zinc-300" size={44} />
                <h3 className="text-xl font-bold text-zinc-950">Your cart is empty</h3>
                <p className="text-sm text-zinc-600">
                  Explore crest-branded supplies or flexible school software and STEM lab subscriptions.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(View.STORE)}
                    className="px-6 py-3 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors"
                  >
                    Shop School Products
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(View.SYSTEMS)}
                    className="px-6 py-3 border border-zinc-300 text-zinc-900 text-sm font-semibold rounded-lg hover:bg-zinc-100 transition-colors"
                  >
                    Explore System Subscriptions
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Itemized Cart List */}
                <div className="lg:col-span-7 space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="bg-white border border-zinc-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-zinc-200">
                          <ProductVisual product={item} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-zinc-950 truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-zinc-500">{item.unit}</p>
                          <p className="text-xs font-mono tabular-nums text-zinc-700 mt-1">
                            KES {item.price.toLocaleString()} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="inline-flex items-center border border-zinc-300 rounded-lg">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="p-2 text-zinc-700 hover:bg-zinc-100"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 text-xs font-mono tabular-nums font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="p-2 text-zinc-700 hover:bg-zinc-100"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums text-sm font-bold text-zinc-950 min-w-[96px] text-right">
                          KES {(item.price * item.quantity).toLocaleString()}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="p-2 text-zinc-400 hover:text-red-600 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Checkout Form */}
                <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
                  <div className="pb-4 border-b border-zinc-200 flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-zinc-600">
                      Order Total ({cartCount} items)
                    </span>
                    <span className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
                      KES {cartTotal.toLocaleString()}
                    </span>
                  </div>

                  <form onSubmit={handleOrderSubmit} noValidate className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <UserIcon
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                        />
                        <input
                          name="name"
                          required
                          placeholder="David Ochieng"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                        />
                      </div>
                      {checkoutErrors.name && (
                        <p className="mt-1 text-xs text-red-600">{checkoutErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        School / Institution Name *
                      </label>
                      <div className="relative">
                        <Building2
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                        />
                        <input
                          name="school"
                          required
                          placeholder="Awasi Boys High School"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                        />
                      </div>
                      {checkoutErrors.school && (
                        <p className="mt-1 text-xs text-red-600">{checkoutErrors.school}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-1">
                          County / Town *
                        </label>
                        <div className="relative">
                          <MapPin
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                          />
                          <input
                            name="location"
                            required
                            placeholder="Kisumu"
                            className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                          />
                        </div>
                        {checkoutErrors.location && (
                          <p className="mt-1 text-xs text-red-600">{checkoutErrors.location}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-1">
                          Role *
                        </label>
                        <div className="relative">
                          <Briefcase
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                          />
                          <input
                            name="role"
                            required
                            placeholder="Principal / Bursar"
                            className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                          />
                        </div>
                        {checkoutErrors.role && (
                          <p className="mt-1 text-xs text-red-600">{checkoutErrors.role}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        WhatsApp / Phone Number *
                      </label>
                      <div className="relative">
                        <Phone
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                        />
                        <input
                          name="contact"
                          type="tel"
                          required
                          placeholder="+254719301330"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                        />
                      </div>
                      {checkoutErrors.contact && (
                        <p className="mt-1 text-xs text-red-600">{checkoutErrors.contact}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Email (Optional)
                      </label>
                      <div className="relative">
                        <Mail
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                        />
                        <input
                          name="email"
                          type="email"
                          placeholder="procurement@school.ac.ke"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                        />
                      </div>
                      {checkoutErrors.email && (
                        <p className="mt-1 text-xs text-red-600">{checkoutErrors.email}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={orderStatus === 'submitting'}
                      className="w-full py-3.5 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Send size={16} />
                      <span>
                        {orderStatus === 'submitting'
                          ? 'Confirming Order...'
                          : 'Confirm School Order'}
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            )}
          </section>
        )}

        {currentView === View.ADMIN && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <AdminPortal
              user={user}
              orders={orders}
              inquiries={inquiries}
              onDeleteOrder={handleDeleteOrder}
              onDeleteInquiry={handleDeleteInquiry}
            />
          </div>
        )}
      </main>

      {/* Product Detail Quick-View Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white border border-zinc-200 rounded-2xl max-w-2xl w-full overflow-hidden grid sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] sm:aspect-auto bg-zinc-100">
              <ProductVisual product={selectedProduct} />
            </div>
            <div className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                    {selectedProduct.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close modal"
                    className="p-1 text-zinc-400 hover:text-zinc-900"
                  >
                    <X size={18} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-zinc-950">
                  {selectedProduct.name}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {selectedProduct.description}
                </p>
                {selectedProduct.specs && (
                  <ul className="space-y-1.5 text-xs text-zinc-700 pt-1">
                    {selectedProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="text-[#ca8a04] shrink-0 mt-0.5"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-zinc-200 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono tabular-nums text-xl font-bold text-zinc-950">
                    KES {selectedProduct.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-zinc-500">{selectedProduct.unit}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(selectedProduct)}
                    aria-label="Share product"
                    className="p-2.5 border border-zinc-300 rounded-lg text-zinc-700 hover:bg-zinc-100"
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0b0b0c] text-zinc-300 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="inline-flex flex-col items-stretch w-fit">
              <span className="font-display text-2xl font-extrabold tracking-[0.22em] mr-[-0.22em] leading-none text-white whitespace-nowrap">
                NURU
              </span>
              <span className="flex justify-between w-full text-[9px] font-semibold lowercase text-zinc-400 mt-1 leading-none whitespace-nowrap">
                {'schools solution'.split('').map((ch, idx) => (
                  <span key={idx}>{ch === ' ' ? '\u00A0' : ch}</span>
                ))}
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed pt-1">
              One trusted partner for school branding, campus supplies, subscription ERP software, and turnkey STEM labs across East Africa.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#eab308]">
              Pages
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.STORE)}
                  className="hover:text-white transition-colors"
                >
                  Products Store
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.SYSTEMS)}
                  className="hover:text-white transition-colors"
                >
                  Software &amp; Systems Plans
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.SUITE)}
                  className="hover:text-white transition-colors"
                >
                  Campus Apps Suite
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.NURU_APP)}
                  className="hover:text-white transition-colors"
                >
                  Nuru School App
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.STEM_APP)}
                  className="hover:text-white transition-colors"
                >
                  STEM Science App
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.ROBOTICS_APP)}
                  className="hover:text-white transition-colors"
                >
                  Robotics &amp; Coding App
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.SCHOOLS)}
                  className="hover:text-white transition-colors"
                >
                  Schools &amp; Backlinks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(View.ADMIN)}
                  className="hover:text-white transition-colors"
                >
                  Admin Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#eab308]">
              Education Backlinks
            </h3>
            <ul className="space-y-2 text-xs">
              {EDUCATION_PORTAL_BACKLINKS.map((link) => (
                <li key={link.domain}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>{link.domain}</span>
                    <ExternalLink size={11} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#eab308]">
              Contact &amp; Orders
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>Nairobi CBD, Kenya</li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-white hover:text-[#eab308]"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 py-5 px-4 sm:px-6 text-center text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} Nuru School Solutions. All rights reserved.
        </div>
      </footer>

      {/* Left Viewport Top & Bottom Scroll Arrows */}
      <div className="fixed left-3 sm:left-5 bottom-5 z-40 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="w-10 h-10 rounded-full bg-white/95 text-zinc-900 border border-zinc-200 shadow-md hover:bg-[#0b0b0c] hover:text-[#eab308] hover:border-[#0b0b0c] transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
        >
          <ArrowUp size={16} />
        </button>
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: 'smooth',
            })
          }
          aria-label="Scroll to bottom"
          title="Scroll to bottom"
          className="w-10 h-10 rounded-full bg-white/95 text-zinc-900 border border-zinc-200 shadow-md hover:bg-[#0b0b0c] hover:text-[#eab308] hover:border-[#0b0b0c] transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
        >
          <ArrowDown size={16} />
        </button>
      </div>

      {/* Floating Quick-Query Bot & WhatsApp Capture */}
      <FloatingChat />
    </div>
  );
}
