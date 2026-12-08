import React, {useEffect, useLayoutEffect, useState, useRef, useContext} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams} from 'react-router-dom';
import {AnimatePresence, MotionConfig, motion, stagger, useMotionValue, useTransform, useReducedMotion, useSpring, useScroll, useMotionValueEvent, LayoutGroup} from 'motion/react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {A11y, Autoplay, Pagination} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search01Icon,ShoppingBag01Icon,ArrowRight02Icon,ArrowLeft02Icon,PlusSignIcon,MinusSignIcon,Cancel01Icon,InstagramIcon,DeliveryTruck01Icon,CheckmarkCircle02Icon,CheckmarkBadge01Icon,Mail01Icon,Location01Icon,ArrowUpRight01Icon,GiftIcon,Coffee01Icon,ComputerIcon,Calendar03Icon,Store01Icon,Package01Icon,FireIcon,PepperIcon,PackageCheckIcon,Clock01Icon,SparklesIcon,Leaf01Icon,NaturalFoodIcon,WheatIcon,DropletIcon,BubbleChatQuestionIcon,HelpCircleIcon,ChartBarLineIcon,AiChat02Icon} from '@hugeicons/core-free-icons';
import {products,variantsFor,homeReviews,comboOptions,priceForQuantity} from './catalog';
import {policies} from './policies';
import {ALL_FAQS, applySeoToDom} from './seo';

import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/plus-jakarta-sans';
import './style.css';
import './fixes/chrome-nav.css';
import './fixes/home.css';
import './fixes/shop-pdp.css';
import './fixes/pages.css';
import {
  IntroReadyContext,
  MotionRevealContext,
  MotionScrollProgress,
  MotionHeading,
  MotionBody,
  MotionPill,
  MotionCard,
  MotionImage,
  MotionButton,
  MotionMetric,
  MotionFloat,
  LUXURY_EASE
} from './motion-components';
import { ChaskaAnimatedLogo } from './ChaskaAnimatedLogo';

const MakhanaIcon=({size=20,color='#17245b'})=><svg width={size} height={size} viewBox="2 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3.5C9.2 3.5 7 5.7 7 8.5C7 9.6 7.4 10.6 8.1 11.4C7 12.2 6.2 13.5 6.2 15C6.2 17.8 8.7 20 11.8 20C12.7 20 13.6 19.8 14.4 19.3C15.3 19.8 16.3 20 17.4 20C19.9 20 21.8 18.2 21.8 16C21.8 14.6 21 13.4 19.8 12.6C20.6 11.7 21.2 10.4 21.2 9C21.2 6.2 18.7 4 15.6 4C14.7 4 13.8 4.2 13 4.7C12.3 4 11.3 3.5 10 3.5" fill={color}/><circle cx="10.5" cy="8.5" r="1" fill="#fff" opacity="0.7"/><circle cx="15" cy="11" r="0.9" fill="#fff" opacity="0.7"/><circle cx="12" cy="15.5" r="1.2" fill="#fff" opacity="0.7"/></svg>;

const ChevronsLeft=()=><svg width="22" height="13" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="chevron-chain left"><path d="M7 2L2 7L7 12" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="1"/><path d="M14 2L9 7L14 12" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/><path d="M21 2L16 7L21 12" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.35"/></svg>;
const ChevronsRight=()=><svg width="22" height="13" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="chevron-chain right"><path d="M3 2L8 7L3 12" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.35"/><path d="M10 2L15 7L10 12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/><path d="M17 2L22 7L17 12" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="1"/></svg>;
const Icon=({icon,size=20,...rest})=><HugeiconsIcon icon={icon} size={size} strokeWidth={1.7} {...rest}/>;
const money=n=>{const cents=Math.round(Number(n)*100);const v=cents/100;const hasPaise=cents%100!==0;return `₹${v.toLocaleString('en-IN',{minimumFractionDigits:hasPaise?2:0,maximumFractionDigits:2})}`;};
const scrollTop=()=>window.scrollTo({top:0,behavior:'instant'});
function useScrollLock(active, allowSelector){
  useEffect(()=>{
    if(!active)return;
    const lockedY=window.scrollY;
    let touchY=0;
    const canScrollTarget=(target, deltaY)=>{
      const scroller=allowSelector?target?.closest?.(allowSelector):null;
      if(!scroller)return false;
      const maxScroll=scroller.scrollHeight-scroller.clientHeight;
      if(maxScroll<=1)return false;
      if(deltaY<0&&scroller.scrollTop<=0)return false;
      if(deltaY>0&&scroller.scrollTop>=maxScroll-1)return false;
      return true;
    };
    const onTouchStart=e=>{
      if(e.touches?.length)touchY=e.touches[0].clientY;
    };
    const blockWheel=e=>{
      if(!canScrollTarget(e.target, e.deltaY))e.preventDefault();
    };
    const blockTouch=e=>{
      if(!e.touches?.length)return;
      const currentY=e.touches[0].clientY;
      const deltaY=touchY-currentY;
      touchY=currentY;
      if(!canScrollTarget(e.target, deltaY))e.preventDefault();
    };
    const blockKeys=e=>{
      if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp'].includes(e.key)||(e.key===' '&&!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||''))){
        e.preventDefault();
      }
    };
    const freezeWindowScroll=()=>{
      if(Math.abs(window.scrollY-lockedY)>0){
        window.scrollTo(0,lockedY);
      }
    };
    window.addEventListener('touchstart',onTouchStart,{passive:true});
    window.addEventListener('wheel',blockWheel,{passive:false});
    window.addEventListener('touchmove',blockTouch,{passive:false});
    window.addEventListener('keydown',blockKeys);
    window.addEventListener('scroll',freezeWindowScroll,{passive:true});
    return ()=>{
      window.removeEventListener('touchstart',onTouchStart);
      window.removeEventListener('wheel',blockWheel);
      window.removeEventListener('touchmove',blockTouch);
      window.removeEventListener('keydown',blockKeys);
      window.removeEventListener('scroll',freezeWindowScroll);
    };
  },[active, allowSelector]);
}

function RollingCount({value, className=''}){
  const reduce=useReducedMotion();
  const [track,setTrack]=useState(()=>({val:value,dir:1}));
  if(value!==track.val){
    setTrack({val:value,dir:value>track.val?1:-1});
  }
  const digits=String(value).split('');
  const variants={
    enter:dir=>reduce?{opacity:1,y:0}:{y:dir>=0?'100%':'-100%',opacity:0},
    center:{y:'0%',opacity:1},
    exit:dir=>reduce?{opacity:0}:{y:dir>=0?'-100%':'100%',opacity:0}
  };
  const springTransition=reduce
    ?{duration:0}
    :{type:'spring',stiffness:560,damping:36,mass:0.5};

  return <span className={`rolling-count ${className}`.trim()} data-value={value}>
    <span className="rolling-count-sr" aria-live="polite" aria-atomic="true">{value}</span>
    <span className="rolling-digits-track" aria-hidden="true">
      {digits.map((digit,idx)=>{
        const place=digits.length-1-idx;
        return <span className="rolling-digit-slot" key={`place-${place}`}>
          <AnimatePresence mode="popLayout" initial={false} custom={track.dir}>
            <motion.span
              key={digit}
              className="rolling-count-digit"
              custom={track.dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={springTransition}
            >
              {digit}
            </motion.span>
          </AnimatePresence>
        </span>;
      })}
    </span>
  </span>;
}
const navbarOverlapsDarkSection=()=>{
  const darkSections=document.querySelectorAll('.source-story, .home-reviews-section, .story-craft-section');
  const header=document.querySelector('.site-header');
  if(!darkSections.length||!header)return false;
  const headerRect=header.getBoundingClientRect();
  const enterY=headerRect.top+headerRect.height*0.78;
  const exitY=headerRect.top+headerRect.height*0.25;
  return [...darkSections].some(section=>{
    const bounds=section.getBoundingClientRect();
    return bounds.top<=enterY&&bounds.bottom>exitY;
  });
};


function useLocalCart(){
  const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem('chaska-standalone-cart')||'[]').filter(item=>products.some(p=>p.handle===item.handle&&variantsFor(p).some(v=>v.id===item.variant?.id)))}catch{return []}});
  useEffect(()=>{try{localStorage.setItem('chaska-standalone-cart',JSON.stringify(items))}catch{}},[items]);
  const add=(product,variant,quantity=1)=>{if(variant.availableForSale===false)return;setItems(current=>{const idx=current.findIndex(item=>item.variant.id===variant.id);if(idx<0)return [...current,{handle:product.handle,variant,quantity}];return current.map((item,i)=>i===idx?{...item,quantity:item.quantity+quantity}:item)});};
  const update=(id,quantity)=>setItems(current=>current.map(item=>item.variant.id===id?{...item,quantity}:item).filter(item=>item.quantity>0));
  const eligibleQuantity=items.filter(item=>item.variant.variantId).reduce((sum,item)=>sum+item.quantity,0);
  const lineTotal=item=>priceForQuantity(item.variant,item.quantity,eligibleQuantity);
  const total=items.reduce((sum,item)=>sum+lineTotal(item),0);
  const savings=Math.round((items.reduce((sum,item)=>sum+item.variant.price*item.quantity,0)-total)*100)/100;
  return {items,add,update,lineTotal,savings,count:items.reduce((sum,item)=>sum+item.quantity,0),total};
}
let hasInitialLoaded = false;
const WELCOME_CHARS = Array.from('Welcome to,');

function Header({cart, cartOpen, onCart, onReveal}){
  const reduce = useReducedMotion();
  const location = useLocation();
  const pagePath = location.pathname === '/cart' ? (location.state?.backgroundLocation?.pathname || '/') : location.pathname;
  const isHomeRoute = pagePath === '/';
  const playIntro = useRef(!hasInitialLoaded && !reduce && isHomeRoute);
  const [loadState, setLoadState] = useState(() => playIntro.current ? 'fullscreen' : 'navbar');
  const [eyebrowVisible, setEyebrowVisible] = useState(false);
  const [introGeometry, setIntroGeometry] = useState(null);
  const headerRef = useRef(null);
  const brandRef = useRef(null);
  const introTimers = useRef([]);
  const conversionStarted = useRef(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [sourceContrast, setSourceContrast] = useState(false);
  const previousPagePath = useRef(pagePath);
  const { scrollY } = useScroll();

  useLayoutEffect(() => {
    if (loadState === 'navbar') return;
    const measure = () => {
      if (!headerRef.current || !brandRef.current) return;
      const header = headerRef.current.getBoundingClientRect();
      const logo = brandRef.current.getBoundingClientRect();
      const centerX = header.left + header.width / 2;
      const height = window.innerHeight;
      const mobileScale = Math.min(2.1, (header.width * 0.72) / Math.max(logo.width, 1));
      setIntroGeometry({
        x: centerX - (logo.left + logo.width / 2),
        y: height / 2 - (logo.top + logo.height / 2),
        scale: window.innerWidth <= 760 ? mobileScale : 2.6,
        top: header.top,
        height: header.height,
        viewportHeight: height,
        glass: getComputedStyle(headerRef.current, '::before').backgroundColor,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(headerRef.current);
    if (brandRef.current) observer.observe(brandRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [loadState]);

  useLayoutEffect(() => {
    if (loadState === 'navbar') return;
    const previousOverflow = document.body.style.overflow;
    const previousBackground = document.documentElement.style.backgroundColor;
    document.body.style.overflow = 'hidden';
    if (loadState === 'fullscreen') document.documentElement.style.backgroundColor = '#17245b';
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.backgroundColor = previousBackground;
    };
  }, [loadState]);

  const startConversion = () => {
    conversionStarted.current = true;
    introTimers.current.forEach(clearTimeout);
    setEyebrowVisible(false);
    setLoadState('converting');
    onReveal();
  };
  const finishIntro = () => {
    hasInitialLoaded = true;
    setLoadState('navbar');
  };

  useEffect(() => {
    if (!playIntro.current || reduce) {
      finishIntro();
      onReveal();
      return;
    }
    let cancelled = false;
    const started = performance.now();
    introTimers.current = [
      setTimeout(() => setEyebrowVisible(true), 100),
      setTimeout(() => setEyebrowVisible(false), 1380),
    ];
    const onSkipKey = e => {
      if (e.key === 'Escape' && !conversionStarted.current) startConversion();
    };
    window.addEventListener('keydown', onSkipKey);
    // Wait for fonts + first hero image (capped cleanly) without cutting short the 1.28s CHASKA wordmark animation.
    const image = document.querySelector('.hero-slide img');
    Promise.race([
      Promise.allSettled([document.fonts.ready, image?.decode()]),
      new Promise(resolve => setTimeout(resolve, 1800)),
    ]).then(() => {
      if (cancelled || conversionStarted.current) return;
      introTimers.current.push(setTimeout(startConversion, Math.max(0, 1450 - (performance.now() - started))));
    });
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onSkipKey);
      introTimers.current.forEach(clearTimeout);
    };
  }, [reduce]);

  useScrollLock(menu || search, '.mobile-nav, .site-header-search-results');

  useEffect(() => {
    document.documentElement.classList.toggle('header-overlay-open', menu || search);
    if (!menu && !search) return;
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setMenu(false);
        setSearch(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('header-overlay-open');
    };
  }, [menu, search]);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
    if (previousPagePath.current !== pagePath) scrollTop();
    previousPagePath.current = pagePath;
  }, [location.pathname, pagePath]);

  useMotionValueEvent(scrollY, 'change', () => {
    const next = navbarOverlapsDarkSection();
    setSourceContrast(current => (current === next ? current : next));
  });

  useEffect(() => {
    let frame;
    let settleFrame;
    const updateContrast = () => {
      const next = navbarOverlapsDarkSection();
      setSourceContrast(current => (current === next ? current : next));
    };
    frame = requestAnimationFrame(() => {
      settleFrame = requestAnimationFrame(updateContrast);
    });
    window.addEventListener('resize', updateContrast, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settleFrame);
      window.removeEventListener('resize', updateContrast);
    };
  }, [pagePath, location.hash]);

  const isProductPage = pagePath.startsWith('/products/') || pagePath.startsWith('/product/');
  const normQuery = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const queryNorm = normQuery(query.trim());
  const found = products.filter(
    p =>
      normQuery(p.title).includes(queryNorm) ||
      normQuery(p.flavour).includes(queryNorm) ||
      (p.note && normQuery(p.note).includes(queryNorm))
  );
  const bannerText = 'FREE SHIPPING ABOVE RUPEES 499 AND 15% OFF MAKHANA PACKS';

  const isFullscreen = loadState === 'fullscreen';
  const isConverting = loadState === 'converting';
  const isNavbar = loadState === 'navbar';

  return (
    <>
      <MotionScrollProgress />
      {!isProductPage && (
        <div className="announcement">
          <div className="announcement-track">
            <div className="announcement-content">
              {[...Array(4)].map((_, i) => (
                <span key={i} className="announcement-item">
                  <span>{bannerText}</span>
                  <span className="announcement-dot" />
                </span>
              ))}
            </div>
            <div className="announcement-content" aria-hidden="true">
              {[...Array(4)].map((_, i) => (
                <span key={`dup-${i}`} className="announcement-item">
                  <span>{bannerText}</span>
                  <span className="announcement-dot" />
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      <header
        ref={headerRef}
        data-intro={loadState}
        inert={!isNavbar}
        className={`site-header${menu ? ' menu-open' : ''}${search ? ' search-open' : ''}${sourceContrast && !menu && !search ? ' source-contrast' : ''}`}
      >
        <div className="header-inner">
          <button
            className={`icon-button mobile-menu${menu ? ' menu-open' : ''}`}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => {
              if (!menu && cartOpen) onCart();
              setMenu(!menu);
              if (!menu) setSearch(false);
            }}
          >
            <span className="mobile-menu-lines" aria-hidden="true">
              <span className="mobile-menu-line" />
              <span className="mobile-menu-line" />
            </span>
          </button>
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/collections">Collections</NavLink>
            <NavLink to="/about">Our story</NavLink>
            <NavLink to="/b2b">B2B &amp; gifts</NavLink>
          </nav>
          <Link ref={brandRef} className="brand-link" to="/" aria-label="Chaska home">
            {(introGeometry || isNavbar) && <motion.div
              className="header-brand-logo-wrap"
              initial={playIntro.current && !isNavbar ? { x: introGeometry.x, y: introGeometry.y, scale: introGeometry.scale } : false}
              animate={isFullscreen && introGeometry
                ? { x: introGeometry.x, y: introGeometry.y, scale: introGeometry.scale }
                : { x: 0, y: 0, scale: 1 }}
              transition={{ duration: isConverting ? 1.4 : 0, ease: [0.16, 1, 0.3, 1] }}
              style={{ visibility: !isNavbar && !introGeometry ? 'hidden' : 'visible' }}
            >
              <ChaskaAnimatedLogo isInitial={playIntro.current} isConverting={!isFullscreen} />
              <img
                className="brand-wordmark brand-wordmark-indigo"
                src="/chaska-wordmark.svg"
                alt=""
                aria-hidden="true"

              />
            </motion.div>}
          </Link>
          <div className="header-actions">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }} className="icon-button search-button" aria-label={search ? 'Close search' : 'Search'} aria-expanded={search} onClick={() => { if (!search && cartOpen) onCart(); setSearch(open => !open); if (!search) setMenu(false); }}><Icon icon={search ? Cancel01Icon : Search01Icon} /></motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.94 }} className="icon-button cart-button" aria-label={cartOpen ? 'Close shopping bag' : `Shopping bag with ${cart.count} items`} onClick={onCart}>
              <Icon icon={cartOpen ? Cancel01Icon : ShoppingBag01Icon} />
              <span className="cart-label">{cartOpen ? 'Close' : 'Bag'}</span>
              {!cartOpen && <motion.span key={cart.count} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }} className="cart-count">{cart.count}</motion.span>}
            </motion.button>
          </div>
        </div>
        <div
          className={`mobile-nav-backdrop${menu?' is-open':''}`}
          aria-hidden="true"
          onClick={()=>setMenu(false)}
        />
        <nav className={`mobile-nav${menu?' is-open':''}`} aria-hidden={!menu}>
          <div className="mobile-nav-inner">
            <Link tabIndex={menu?0:-1} to="/" onClick={()=>setMenu(false)}>Home</Link>
            <Link tabIndex={menu?0:-1} to="/collections" onClick={()=>setMenu(false)}>Collections</Link>
            <Link tabIndex={menu?0:-1} to="/about" onClick={()=>setMenu(false)}>Our story</Link>
            <Link tabIndex={menu?0:-1} to="/b2b" onClick={()=>setMenu(false)}>B2B &amp; gifts</Link>
            <Link tabIndex={menu?0:-1} to="/faq" onClick={()=>setMenu(false)}>FAQ</Link>
            <Link tabIndex={menu?0:-1} to="/contact" onClick={()=>setMenu(false)}>Contact</Link>
          </div>
        </nav>
        <AnimatePresence initial={false}>
          {search && (
            <>
              <motion.div
                key="search-backdrop"
                className="site-header-search-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                onClick={()=>setSearch(false)}
              />
              <motion.div
                key="search-panel"
                className="site-header-search-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="site-header-search-inner">
                  <div className="site-header-search-row">
                    <Icon icon={Search01Icon} size={18} />
                    <input
                      type="search"
                      placeholder="Search makhana, flavours, gifts..."
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Escape') {
                          e.preventDefault();
                          setSearch(false);
                        }
                      }}
                      autoFocus
                    />
                    {query && (
                      <button className="icon-button" onClick={() => setQuery('')} aria-label="Clear search">
                        <Icon icon={Cancel01Icon} size={16} />
                      </button>
                    )}
                  </div>
                  {query && (
                    <div className="site-header-search-results">
                      {found.length ? (
                        found.map(p => {
                          const minPrice = Math.min(...variantsFor(p).map(v => v.price));
                          return (
                            <Link
                              key={p.handle}
                              to={`/products/${p.handle}`}
                              onClick={() => setSearch(false)}
                            >
                              <span className="search-result-copy">
                                <span className="search-result-title">{p.title}</span>
                                <small className="search-result-note">{p.note || p.flavour}</small>
                              </span>
                              <span className="search-result-price">From {money(minPrice)}</span>
                            </Link>
                          );
                        })
                      ) : (
                        <div className="search-empty">No products found for &ldquo;{query}&rdquo;</div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {!isNavbar && (
        <>
          <motion.button
            type="button"
            className="loading-morph-overlay"
            data-intro={loadState}
            aria-label="Skip welcome animation"
            tabIndex={isFullscreen ? 0 : -1}
            onClick={isFullscreen ? startConversion : undefined}
            initial={false}
            animate={{
              top: isConverting && introGeometry ? introGeometry.top : 0,
              height: isConverting && introGeometry ? introGeometry.height : (introGeometry?.viewportHeight || window.innerHeight),
              backgroundColor: isConverting ? introGeometry?.glass : '#17245b',
            }}
            transition={{
              duration: 1.4, ease: [0.16, 1, 0.3, 1],
              backgroundColor: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            }}
            onAnimationComplete={() => { if (isConverting) finishIntro(); }}
          />
            <AnimatePresence>
              {eyebrowVisible && (
                <motion.div
                  key="welcome-eyebrow"
                  className="loading-welcome-eyebrow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
                  aria-hidden="true"
                >
                  <motion.span
                    className="welcome-accent-line left"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'right center' }}
                  />
                  <span className="welcome-text-accent">
                    {WELCOME_CHARS.map((char, i) => (
                      <motion.span
                        key={i}
                        className="welcome-char"
                        initial={{ opacity: 0, y: 14, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.42,
                          delay: 0.08 + i * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          display: 'inline-block',
                          whiteSpace: 'pre',
                          transformOrigin: 'center bottom',
                        }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                  </span>
                  <motion.span
                    className="welcome-accent-line right"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'left center' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

        </>
      )}

    </>
  );
}
function Footer(){
  const introReady = useContext(IntroReadyContext);
  const reduce = useReducedMotion();
  const colVariants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <footer className="footer" inert={!introReady}>
      <div className="footer-top">
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={colVariants}
        >
          <img src="/chaska-wordmark.svg" alt="CHASKA Snacks"/>
          <MotionBody as="p" duration={.6} delay={.12}>Roasted makhana for people who take flavour seriously.</MotionBody>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={colVariants}
        >
          <MotionBody as="h4" duration={.6} delay={.06}>Explore</MotionBody>
          <Link to="/">Home</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/products/chocolate">Chocolate</Link>
          <Link to="/about">Our story</Link>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={colVariants}
        >
          <MotionBody as="h4" duration={.6} delay={.06}>Help</MotionBody>
          <Link to="/faq">FAQs</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/policies/shipping">Shipping</Link>
          <Link to="/policies/returns">Returns</Link>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={colVariants}
        >
          <MotionBody as="h4" duration={.6} delay={.06}>For more chaska</MotionBody>
          <Link to="/b2b">B2B &amp; gifting</Link>
          <Link to="/collections">Gift hampers</Link>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Icon icon={InstagramIcon} size={18}/> Instagram
          </a>
        </motion.div>
      </div>

      <MotionBody as="div" className="footer-bottom" duration={.6} delay={.12}>
        <span>© {new Date().getFullYear()} CHASKA</span>
        <div>
          <Link to="/policies/privacy">Privacy</Link>
          <Link to="/policies/terms">Terms</Link>
        </div>
        <span>MAKHANA KO CHASKA LAGA DIYA.</span>
      </MotionBody>
    </footer>
  );
}
function ProductCard({product,number,className='',hoverLift=true,collectionDetails=false,selectedVariant}){
  const variants = variantsFor(product);
  const variant = selectedVariant || variants[0];
  const productUrl=`/products/${product.handle}${selectedVariant?.variantId ? `?pack=${selectedVariant.id}` : ''}`;
  return <MotionCard
    as="div"
    className={`product-card ${className}`}
    hoverLift={hoverLift}
    style={{'--accent':product.accent}}
    delay={0.06}
  >
    <Link to={productUrl} style={{ display: 'contents', color: 'inherit', textDecoration: 'none' }}>
      <MotionImage as="div" delay={.04} className="product-image">
        <img 
          src={product.image} 
          alt={`${product.flavour} makhana lifestyle`}
        />
        <MotionPill as="span" className="product-stamp">{product.stamp || `FLAVOUR ${String(number||products.indexOf(product)+1).padStart(2,'0')}`}</MotionPill>
        <span className="product-arrow"><Icon icon={ArrowUpRight01Icon}/></span>
      </MotionImage>
      <div className="product-card-details">
        <div>
          <MotionBody as="h3" duration={.6} delay={.06}>{product.flavour}</MotionBody>
          <MotionBody as="p" duration={.6} delay={.12} distance={0}>{product.note}</MotionBody>
        </div>
        {!collectionDetails && <MotionBody as="strong" duration={.6} delay={.16}>From {money(Math.min(...variants.map(v=>v.price)))}</MotionBody>}
      </div>
    </Link>
    {collectionDetails && <>
      <Link to={productUrl} className="shop-pack-summary">
        <span className="shop-pack-caption">{variant.size ? `${variant.size} ${variant.label}` : product.packOptions?.[0]?.size}</span>
        <span className="pack-price-line"><strong>{money(variant.price)}</strong>
          {variant.compareAtPrice>variant.price && <><del>{money(variant.compareAtPrice)}</del><span className="pack-discount">{Math.round((1-variant.price/variant.compareAtPrice)*100)}% off</span></>}
        </span>
      </Link>
    </>}

  </MotionCard>;
}
function SectionHeading({eyebrow,title,description,action,href}){
  return <div className="section-heading">
    <div>
      {eyebrow&&<MotionPill as="p" className="eyebrow">{eyebrow}</MotionPill>}
      <MotionHeading as="h2" delay={0.06}>{title}</MotionHeading>
      {description&&<MotionBody as="p" className="section-description" delay={0.12}>{description}</MotionBody>}
    </div>
    {action&&<MotionButton as="div" delay={0.18}><Link className="text-link" to={href}>{action}<Icon icon={ArrowRight02Icon}/></Link></MotionButton>}
  </div>;
}
function ChaskaFeatures(){
  const features=[
    {icon:FireIcon,kicker:'01',title:'Roasted for real crunch',description:'Light, crisp makhana with enough bite to carry bigger flavours.',accent:'#e2ae35',tone:'saffron',note:'AIRY / CRISP'},
    {icon:PepperIcon,kicker:'02',title:'Flavours that show up',description:'Cheddar, Jalapeño and Mint Pudhina. Three moods, no plain handfuls.',accent:'#a9223a',tone:'chilli',note:'SAVOURY / SPICY / COOL'},
    {icon:PackageCheckIcon,kicker:'03',title:'Ready when cravings hit',description:'A snack-drawer pack for desk breaks, movie nights and quick road-trip refuels.',accent:'#83a48a',tone:'mint',note:'OPEN / CRUNCH / REPEAT'}
  ];
  return <section className="feature-section" aria-labelledby="chaska-feature-title">
    <div className="features-top-wave" aria-hidden="true">
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
        <path d="M 0,0 L 1440,0 L 1440,24 C 1200,54 960,6 680,42 C 400,74 180,18 0,38 Z" fill="var(--home-health)" />
        <path d="M 0,38 C 180,18 400,74 680,42 C 960,6 1200,54 1440,24" fill="none" stroke="var(--home-saffron)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
    <div className="wrap">
      <div className="feature-header">
        <div>
          <MotionHeading as="h2" id="chaska-feature-title" delay={0.06}>Built for the next handful<span className="period">.</span></MotionHeading>
        </div>
        <MotionBody as="p" delay={0.14}>Everything here starts with the same idea: makhana should feel light, taste loud and never behave like a boring "healthy snack."</MotionBody>
      </div>
      <div className="feature-card-grid">
        {features.map((feature,i)=><MotionCard
          as="article"
          className={`feature-card ${feature.tone}`}
          key={feature.title}
          delay={0.1 + i * 0.12}
          style={{'--feature-accent':feature.accent}}
        >
          <div className="feature-card-top">
            <MotionMetric as="span" className="feature-number" delay={0.15 + i * 0.12}>{feature.kicker}</MotionMetric>
            <MotionBody as="span" duration={.6} delay={.08} className="feature-mark"><Icon icon={feature.icon} size={20}/></MotionBody>
          </div>
          <div className="feature-copy"><MotionBody as="h3" duration={.6} delay={.06}>{feature.title}</MotionBody><MotionBody as="p" duration={.6} delay={.12}>{feature.description}</MotionBody></div>
          <MotionPill as="span" className="feature-note" delay={0.2 + i * 0.12}>{feature.note}</MotionPill>
        </MotionCard>)}
      </div>
    </div>
  </section>;
}
function WhyHealthy(){
  const reduce = useReducedMotion();
  // Ingredient and approximate nutrition details from snackchaska.shop's health section.
  const pillars = [
    { title: 'Roasted. Never fried.', note: '100% oven roasted', metric: '0%', label: 'palm oil',
      description: 'Whole Bihar lotus seeds, slow-roasted in radiant dry ovens. Heat brings out a shattering, lightweight crunch without deep-frying or a greasy film on your fingers.' },
    { title: 'Small seed. Good stuff.', note: 'Natural plant protein', metric: '~4.2g', label: 'protein / 30g',
      description: 'Handpicked makhana brings plant-based protein, dietary fibre, magnesium and potassium. An ancient Indian ingredient, with a very modern crunch.' },
    { title: 'A lighter finishing touch.', note: 'Cold-pressed & olive oil', metric: '0g', label: 'trans fat',
      description: 'Lightly tossed in cold-pressed sunflower oil and extra-virgin olive oil. No hydrogenated oils, just a crisp finish without the heavy, greasy aftertaste.' },
    { title: 'Your pantry would approve.', note: 'Real spices. Real flavour.', metric: '100%', label: 'real ingredients',
      description: 'Sun-dried Kashmiri chillies, aged cheddar, dark cocoa and Himalayan pink rock salt. Kitchen seasonings with zero artificial food dyes, zero MSG and zero synthetic preservatives.' },
  ];
  const comparison = [
    ['The crunch', 'Radiant dry oven roasted', 'Deep-fried'],
    ['The fat', '~3.5g per serving', '14-18g per serving'],
    ['Protein & fibre', '~4.2g protein + 3.5g fibre', '<1g protein; no dietary fibre'],
    ['The oils', 'Extra-virgin olive & cold-pressed sunflower', 'Commercial palm olein'],
    ['The finger test', 'Clean fingers. Clean keyboard.', 'A greasy film and seasoning stains.'],
  ];
  return <section className="health-story" id="why-healthy" aria-labelledby="health-story-title">
    <div className="health-story-separator" aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <path d="M0 56V31 C170 21 320 42 490 32 C690 20 815 12 1005 27 C1180 40 1305 35 1440 22 V56Z" fill="var(--home-health)"/>
        <path d="M0 31 C170 21 320 42 490 32 C690 20 815 12 1005 27 C1180 40 1305 35 1440 22" fill="none" stroke="var(--home-saffron)" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="wrap">
      <div className="health-story-heading">
        <div>
          <MotionBody as="p" className="health-eyebrow">THE GOOD STUFF, EXPLAINED</MotionBody>
          <MotionHeading as="h2" id="health-story-title">Why we are actually <em>healthy.</em></MotionHeading>
        </div>
        <MotionBody className="health-story-intro">Whole Bihar lotus seeds. Dry oven roasting. Cold-pressed oils. Real pantry spices. Four little choices behind every loud crunch.</MotionBody>
      </div>
      <div className="health-story-main">
        <MotionImage as="figure" className="health-ingredient" delay={.08}>
          <div className="health-photo"><img src="/images/chaska-yellow-basket.jpg" alt="Roasted makhana, whole chillies and spices in a yellow basket" loading="eager" decoding="async"/></div>
          <MotionBody as="figcaption" duration={.6} delay={.12}><strong>Whole makhana. Real spices.</strong><span>Starts with a seed. Ends with CHASKA.</span></MotionBody>
        </MotionImage>
        <div className="health-pillars" aria-label="Four reasons behind the crunch">
          {pillars.map((pillar,index)=><MotionBody as="details" className="health-pillar" name="chaska-health-pillars" key={pillar.title} open={index===0}
            initial={reduce ? false : { opacity: 0, y: 24 }} duration={reduce ? 0 : .6} delay={reduce ? 0 : index * .09}>
            <summary>
              <span className="health-pillar-title"><small>{pillar.note}</small><MotionBody as="h3" duration={.6} delay={.06}>{pillar.title}</MotionBody></span>
              <span className="health-pillar-toggle disclosure-icon" aria-hidden="true"><Icon icon={PlusSignIcon} size={18}/></span>
            </summary>
            <div className="health-pillar-content">
              <p>{pillar.description}</p>
              <p className="health-pillar-proof"><strong>{pillar.metric}</strong><span>{pillar.label}</span></p>
            </div>
          </MotionBody>)}
        </div>
      </div>
      <MotionBody as="div" className="health-nutrition" delay={.08}>
        <MotionBody as="div" duration={.6} delay={.08} className="health-nutrition-label"><h3>A little label reading.</h3><p>Big crunch.<br/>Light everyday snacking.</p><small>Approx. per 30g serving</small></MotionBody>
        <dl>
          {[['135','kcal',FireIcon],['~4.2g','plant protein',Leaf01Icon],['3.5g','dietary fibre',WheatIcon],['0g','trans fat',DropletIcon]].map(([value,label,icon],index)=><MotionMetric as="div" delay={index * .07} key={label}><dt><span className="health-nutrient-icon" aria-hidden="true"><Icon icon={icon} size={22}/></span>{label}</dt><dd>{value}</dd></MotionMetric>)}
        </dl>
      </MotionBody>
      <MotionBody as="details" className="health-audit" initial={reduce ? false : { opacity: 0, y: 18 }} duration={reduce ? 0 : .6}>
        <summary><span>THE CLEAN CRUNCH AUDIT</span><strong>CHASKA vs. regular fried chips</strong><span className="health-audit-open cta-dome"><span className="health-compare-label">Compare snacks</span><span className="health-close-label">Hide comparison</span><span className="health-pillar-toggle disclosure-turn" aria-hidden="true"><Icon icon={PlusSignIcon} size={18}/></span></span></summary>
        <div className="health-comparison-scroll" tabIndex={0} role="region" aria-label="CHASKA and fried chips comparison">
          <table>
            <caption>What goes into your handful</caption>
            <thead><tr><th scope="col">The details</th><th scope="col">CHASKA makhana</th><th scope="col">Regular fried chips</th></tr></thead>
            <tbody>{comparison.map(([label,chaska,chips])=><tr key={label}><th scope="row">{label}</th><td>{chaska}</td><td>{chips}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="health-audit-note">Approximately 70% less fat. Nutrition and comparisons are approximate per 30g serving and vary by flavour and product.</p>
      </MotionBody>
    </div>
  </section>;
}
function SourceStory(){
  const reduce=useReducedMotion();
  const stages=[
    {icon:Package01Icon,title:'Selected whole makhana',description:'Chosen for an even, airy bite before flavour enters the picture.'},
    {icon:FireIcon,title:'Slow air-roasted',description:'Roasted for a clean snap that stays light instead of oily.'},
    {icon:SparklesIcon,title:'Seasoned while warm',description:'Each ridge catches the bold seasoning that gives CHASKA its character.'}
  ];
  return <section className="source-story" aria-labelledby="source-story-title">
    <div className="source-story-top-triangles" aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <polygon
          points="0,0 1440,0 1440,16 1296,38 1152,12 1008,44 864,14 720,40 576,12 446,44 316,16 200,42 100,10 0,40"
          fill="var(--home-saffron)"
        />
        <polygon
          points="0,0 1440,0 1440,6 1296,28 1152,2 1008,34 864,4 720,30 576,2 446,34 316,6 200,32 100,0 0,30"
          fill="var(--home-ivory)"
        />
      </svg>
    </div>
    <div className="source-story-shell">
      <MotionImage as="figure" className="source-story-visual" delay={0.1}>
        <img src="/images/chaska-mesh-bag-ingredients.jpg" alt="Makhana and ingredients arranged around a CHASKA pack" loading="eager" decoding="async"/>
      </MotionImage>
      <div className="source-story-copy">
        <MotionHeading as="h2" id="source-story-title" delay={0.06}>From whole makhana to full flavour<span className="period">.</span></MotionHeading>
        <MotionBody as="p" className="source-story-lead" delay={0.12}>The crunch starts before the seasoning. Makhana is selected for an airy bite, then roasted and coated for the flavour CHASKA is built around.</MotionBody>
        <ol className="source-story-steps">
          {stages.map((stage,index)=><motion.li
            key={stage.title}
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.15 + index * 0.1, ease: LUXURY_EASE }}
          >
            <span className="source-step-index">{String(index+1).padStart(2,'0')}</span>
            <span className="source-step-icon"><Icon icon={stage.icon} size={20}/></span>
            <span><strong>{stage.title}</strong><small>{stage.description}</small></span>
          </motion.li>)}
        </ol>
        <MotionButton as="div" delay={0.45}>
          <Link className="button source-story-action" to="/about">Read our story <Icon icon={ArrowUpRight01Icon} size={16}/></Link>
        </MotionButton>
      </div>
    </div>
    <div className="source-story-bottom-triangles" aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <polygon
          points="0,56 0,16 100,46 200,14 316,40 446,12 576,44 720,16 864,42 1008,12 1152,44 1296,18 1440,40 1440,56"
          fill="var(--home-saffron)"
        />
        <polygon
          points="0,56 0,26 100,56 200,24 316,50 446,22 576,54 720,26 864,52 1008,22 1152,54 1296,28 1440,50 1440,56"
          fill="#dfe7df"
        />
      </svg>
    </div>
  </section>;
}
function Hero(){
  const introReady = useContext(IntroReadyContext);
  const [active,setActive]=useState(0);
  const [tagSettled,setTagSettled]=useState(false);
  const swiperRef=useRef(null);
  const heroRef=useRef(null);
  const reduce=useReducedMotion();
  const heroProducts = products.filter(p => p.category !== 'combo' && p.handle !== 'chocolate');
  const p = heroProducts[active] || heroProducts[0];
  const revealState = introReady ? 'visible' : 'hidden';
  const headlineWord = {
    hidden: { y: '110%', rotateX: 65, rotateZ: -3, opacity: 0, filter: 'blur(6px)' },
    visible: { y: '0%', rotateX: 0, rotateZ: 0, opacity: 1, filter: 'blur(0px)',
      transition: { duration: reduce ? 0 : .95, ease: LUXURY_EASE } },
  };
  
  const tiltX=useMotionValue(0),tiltY=useMotionValue(0);
  const rotateX=useSpring(tiltX,{stiffness:120,damping:18});
  const rotateY=useSpring(tiltY,{stiffness:120,damping:18});
  
  useEffect(() => {
    if (introReady && !reduce) swiperRef.current?.autoplay.start();
    else swiperRef.current?.autoplay.stop();
  }, [introReady, reduce]);

  useLayoutEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    let lastW = window.innerWidth;
    const syncMobileHeroHeight = () => {
      if (window.innerWidth > 760) {
        el.style.removeProperty('--mobile-hero-h');
        return;
      }
      const topOffset = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
      el.style.setProperty('--mobile-hero-h', `${Math.max(420, Math.round(window.innerHeight - topOffset))}px`);
    };
    syncMobileHeroHeight();
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) > 1 || window.scrollY < 4) {
        lastW = window.innerWidth;
        syncMobileHeroHeight();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [introReady]);

  function move(e){
    if(reduce||e.pointerType==='touch')return;
    const r=e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX-r.left)/r.width-.5)*8);
    tiltX.set(((e.clientY-r.top)/r.height-.5)*-8);
  }
  function reset(){tiltX.set(0);tiltY.set(0)}

  return <section ref={heroRef} className="hero" style={{'--hero-accent':p.accent}}><div className="hero-inner">
    <div className="hero-copy">
      <MotionPill as="span" className="hero-overline"><span className="pulse-dot"/> MODERN INDIAN SNACKING</MotionPill>
      <motion.p className="hero-tagline motion-body"
        initial={reduce ? false : 'hidden'} animate={revealState}
        variants={{ hidden: { opacity: 0, x: -16, filter: 'blur(4px)' }, visible: { opacity: 1, x: 0, filter: 'blur(0px)' } }}
        transition={{ duration: reduce ? 0 : .8, delay: reduce ? 0 : .1, ease: LUXURY_EASE }}
      >A little masala, a lot of Chaska</motion.p>
      <motion.h1 className="hero-reveal-heading" aria-label="Not your usual crunch."
        initial={reduce ? false : 'hidden'} animate={revealState}
        variants={{ hidden: {}, visible: { transition: { delayChildren: reduce ? 0 : stagger(.095, { startDelay: .18 }) } } }}
      >
        {['Not', 'your', 'usual', 'crunch.'].map((word, index) => <React.Fragment key={word}>
          {index === 2 ? <br/> : index > 0 ? ' ' : null}
          <span className="motion-word-wrap" aria-hidden="true">
            <motion.span className="motion-word" variants={headlineWord}>
              {index === 3 ? <em>{word}</em> : word}
            </motion.span>
          </span>
        </React.Fragment>)}
      </motion.h1>
      <MotionBody as="p" className="hero-lead-text" delay={0.45}>Slow-roasted makhana. Loud, layered flavours. The kind of snack that turns one handful into the whole bag.</MotionBody>
      <div className="hero-buttons">
        <MotionButton as="div" delay={0.56}><Link className="button button-yellow hero-button-primary cta-dome" to="/collections">Buy Now <Icon icon={ArrowUpRight01Icon} size={15}/></Link></MotionButton>
        <MotionButton as="div" delay={0.64}><Link className="button hero-button-secondary cta-dome cta-dome-light" to="/about">Explore <Icon icon={ArrowRight02Icon} size={15}/></Link></MotionButton>
      </div>
    </div>
    
    <div className="hero-art" onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="hero-visual-stack"
        initial={reduce ? false : 'hidden'} animate={revealState}
        variants={{ hidden: { opacity: 0, y: 48, rotate: 3, scale: .94 }, visible: { opacity: 1, y: 0, rotate: 0, scale: 1 } }}
        transition={{ duration: reduce ? 0 : 1.25, delay: reduce ? 0 : .22, ease: LUXURY_EASE }}
      >
        <motion.div
          className="hero-stage"
          style={{rotateX,rotateY,transformPerspective:900}}
          initial={reduce ? false : 'hidden'} animate={revealState}
          variants={{ hidden: { clipPath: 'inset(22% 14% 22% 14% round 220px)' }, visible: { clipPath: 'inset(0% 0% 0% 0% round 0px)', transitionEnd: { clipPath: 'none' } } }}
          transition={{ duration: reduce ? 0 : 1.25, delay: reduce ? 0 : .22, ease: LUXURY_EASE }}
        >
          <Swiper
            modules={[Autoplay]}
            autoplay={reduce?false:{delay:3600,disableOnInteraction:false,pauseOnMouseEnter:true}}
            loop={true}
            speed={750}
            onSwiper={(s)=>{swiperRef.current=s; if (!introReady) s.autoplay.stop();}}
            onSlideChange={(s)=>{setActive(s.realIndex); if (introReady && s.realIndex !== 0) setTagSettled(true);}}
            className="hero-swiper"
          >
            {heroProducts.map((item,idx)=>(
              <SwiperSlide key={item.handle} className="hero-slide">
                <img src={item.image} alt={`${item.flavour} makhana campaign visual`} loading="eager" decoding="async" fetchPriority={idx===0?'high':'auto'} draggable={false}/>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="stage-shine"/>
          <div className="hero-carousel-indicators" role="tablist" aria-label="Flavour carousel slides">
            {heroProducts.map((item,i)=>(
              <button
                key={item.handle}
                type="button"
                role="tab"
                aria-selected={active===i}
                aria-label={`Go to ${item.flavour}`}
                className={`hero-carousel-dot${active===i?' active':''}`}
                onClick={(e)=>{
                  e.stopPropagation();
                  setTagSettled(true);
                  swiperRef.current?.slideToLoop(i);
                }}
              >
                <span className="dot-fill"/>
              </button>
            ))}
          </div>
        </motion.div>

        <Link to={`/products/${p.handle}`} className="hero-tag-link-wrapper">
          <motion.div
            className="hero-tag"
            key={`tag-${p.handle}`}
            initial={reduce ? false : (tagSettled ? { opacity: 0, y: 8, scale: 0.97 } : 'hidden')}
            animate={revealState}
            variants={{ hidden: { opacity: 0, y: 28, rotate: -4, scale: .92 }, visible: { opacity: 1, y: 0, rotate: 0, scale: 1 } }}
            transition={tagSettled
              ? { duration: reduce ? 0 : .26, ease: LUXURY_EASE }
              : { type: 'spring', duration: reduce ? 0 : .85, bounce: .18, delay: reduce ? 0 : .65 }}
            onAnimationComplete={() => { if (introReady && !tagSettled) setTagSettled(true); }}
          >
            <div className="hero-tag-header">
              <span className="hero-tag-kicker">DROP 0{active+1} / 0{heroProducts.length}</span>
              <span className="hero-tag-accent-pill" style={{background:p.accent}}/>
            </div>
            <strong>{p.flavour}</strong>
            <p className="hero-tag-note">{p.note}</p>
            <div className="hero-tag-link">
              <span>Explore flavour</span>
              <Icon icon={ArrowUpRight01Icon} size={15}/>
            </div>
          </motion.div>
        </Link>
      </motion.div>
    </div>
  </div></section>;
}
function ShowcaseCard({
  product: p,
  index,
  addedItem,
  onQuickAdd,
  reveal = false,
  upcoming = false,
  onNotify,
  notifyFormOpen = false,
  notifyEmail = '',
  notifyError = '',
  onNotifyEmailChange,
  onNotifySubmit,
  notifiedEmail = '',
  notifyInputRef,
  layoutKey = 'desktop',
}) {
  const revealProps = reveal ? {} : { initial: false, whileInView: undefined, whileHover: undefined };
  return (
    <MotionCard
      as="article"
      className={`showcase-card showcase-card-${p.id}${upcoming ? ' showcase-card-upcoming' : ''}`}
      style={{ '--accent': p.accent }}
      delay={index * 0.1}
      hoverLift={false}
      {...revealProps}
    >
      <div className="showcase-card-inner">
        <MotionImage as="div" delay={.04} className="showcase-image-wrap" {...revealProps}>
          {upcoming ? <img src={p.image} alt={`${p.title} pouch mockup`} loading="eager" decoding="async" /> : <Link to={`/products/${p.handle}`} className="showcase-image-link" aria-label={`View ${p.title} pack`}>
            <img src={p.image} alt={`${p.title} CHASKA pouch`} loading="eager" decoding="async" />
          </Link>}
          <MotionPill as="span" className="product-stamp showcase-drop-stamp" delay={0.15 + index * 0.05} {...revealProps}>
            <Icon icon={FireIcon} size={11}/> {p.dropLabel}
          </MotionPill>
          <MotionPill as="span" className="product-stamp showcase-pouch-stamp" delay={0.2 + index * 0.05} {...revealProps}>
            {upcoming ? 'COMING SOON' : p.packLabel}
          </MotionPill>
        </MotionImage>

        <div className="showcase-card-body">
          <MotionBody as="div" duration={.6} delay={.08} className="showcase-subrow" {...revealProps}>
            <span className="showcase-pack-meta">{upcoming ? '50G TASTING POUCH' : (p.packMeta || 'POUCH & JARS')}</span>
            <span className="showcase-tasting-badge" style={{ color: p.accent }}>
              <Icon icon={p.icon} size={14}/> {p.tastingNote}
            </span>
          </MotionBody>
          <MotionBody as="h3" duration={.6} delay={.06} className="showcase-title" {...revealProps}>
            {upcoming ? <>{p.title}<span className="period">.</span></> : <Link to={`/products/${p.handle}`}>{p.title}<span className="period">.</span></Link>}
          </MotionBody>
          <MotionBody as="p" duration={.6} delay={.12} className="showcase-description" {...revealProps}>{p.description}</MotionBody>
          {upcoming ? <>
            <div className="showcase-price-row showcase-lab-status">
              <span>COMING SOON</span><span className="showcase-pack-sizes">IN TEST BATCH</span>
            </div>
            {addedItem === p.id ? (
              <div className="future-notify-confirmed">
                <motion.button type="button" className="button button-navy showcase-notify-btn cta-dome" disabled aria-label={`${p.title} is on your notify list`}>
                  <Icon icon={CheckmarkCircle02Icon} size={15}/>
                  ON VIP NOTIFY LIST
                </motion.button>
                <p className="future-notify-status" role="status">
                  <Icon icon={CheckmarkCircle02Icon} size={14}/>
                  <span>You&rsquo;re on the list!{notifiedEmail ? <> We&rsquo;ll email <strong>{notifiedEmail}</strong>.</> : ''}</span>
                </p>
              </div>
            ) : notifyFormOpen ? (
              <form className="future-notify-form" noValidate onSubmit={e => { e.preventDefault(); onNotifySubmit(p.id, layoutKey); }}>
                <div className="future-notify-row">
                  <label className="visually-hidden" htmlFor={`future-notify-${layoutKey}-${p.id}`}>
                    Email address for {p.title}
                  </label>
                  <input
                    ref={notifyInputRef}
                    id={`future-notify-${layoutKey}-${p.id}`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className={`future-notify-input${notifyError ? ' is-error' : ''}`}
                    placeholder="you@example.com"
                    value={notifyEmail}
                    onChange={e => onNotifyEmailChange(p.id, e.target.value)}
                    aria-invalid={Boolean(notifyError)}
                  />
                  <button type="submit" className="button button-navy future-notify-submit cta-dome">
                    Notify Me
                  </button>
                </div>
                {notifyError && <p className="future-notify-error" role="alert">{notifyError}</p>}
              </form>
            ) : (
              <motion.button type="button" className="button button-navy showcase-notify-btn cta-dome" onClick={() => onNotify(p.id)} aria-label={`Notify me when ${p.title} launches`} whileTap={{ scale: .95 }}>
                <Icon icon={Clock01Icon} size={15}/>
                NOTIFY WHEN ROASTED
              </motion.button>
            )}
          </> : <>
          <MotionBody as="div" duration={.6} delay={.16} className="showcase-price-row" {...revealProps}>
            <div className="showcase-price-left">
              <strong className="showcase-price">{p.price}</strong>
              <span className="showcase-price-per">/ pack</span>
            </div>
            <span className="showcase-pack-sizes">{p.weightNote}</span>
          </MotionBody>
          <MotionBody as="div" duration={.6} delay={.2} className="showcase-cta-row" {...revealProps}>
            <motion.button
              type="button"
              className="button button-yellow showcase-add-btn cta-dome"
              disabled={p.availableForSale===false}
              onClick={() => onQuickAdd(p)}
              aria-label={`Add ${p.title} to bag`}
              whileTap={{ scale: 0.95 }}
            >
              {addedItem === p.id ? (
                <><Icon icon={CheckmarkCircle02Icon} size={15}/> ADDED</>
              ) : (
                <><Icon icon={PlusSignIcon} size={15}/> ADD TO BAG</>
              )}
            </motion.button>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Link to={`/products/${p.handle}`} className="button button-outline showcase-view-btn cta-dome cta-dome-light">
                VIEW PACK <Icon icon={ArrowUpRight01Icon} size={14}/>
              </Link>
            </motion.div>
          </MotionBody>
          </>}
        </div>
      </div>
    </MotionCard>
  );
}

function MobileFlavourCarousel({ children, label }) {
  const reduce = useReducedMotion();
  return <MotionRevealContext.Provider value={false}><div className="showcase-mobile-carousel-wrap">
    <Swiper modules={[A11y, Pagination]} slidesPerView="auto" centeredSlides initialSlide={0} spaceBetween={14} speed={reduce ? 0 : 300} pagination={{ clickable: true, bulletClass: 'home-carousel-dot', bulletActiveClass: 'active' }} className="showcase-mobile-carousel" aria-label={label}>
      {children}
    </Swiper>
  </div></MotionRevealContext.Provider>;
}

function ProductShowcaseCards({ cart, onCart }) {
  const [addedItem, setAddedItem] = useState(null);

  const showcaseProducts = [
    {
      id: 'pudina',
      handle: 'mint-pudhina',
      title: 'Pudina',
      packLabel: '50G POUCH',
      packMeta: 'POUCH & JARS',
      tastingNote: 'MINT & ROCK SALT',
      icon: SparklesIcon,
      accent: '#83a48a',
      description: 'Garden mint blended with roasted Indian spices and rock salt over slow-roasted lotus seeds.',
      price: '₹126.65',
      unitPrice: 126.65,
      weightNote: '50G · 70G · 100G',
      image: '/images/chaska-mesh-bag-ingredients.jpg',
      dropLabel: 'DROP 01',
    },
    {
      id: 'jalapeno',
      handle: 'jalapeno-makhana',
      title: 'Jalapeño',
      packLabel: '50G POUCH',
      packMeta: 'POUCH & JARS',
      tastingNote: 'ZESTY HEAT',
      icon: PepperIcon,
      accent: '#95b86b',
      description: 'Whole roasted lotus pops seasoned with sun-dried green jalapeño chili and a touch of lime.',
      price: '₹126.65',
      unitPrice: 126.65,
      weightNote: '50G · 70G · 100G',
      image: '/images/jalepeno-pouch.jpeg',
      dropLabel: 'DROP 01',
    },
    {
      id: 'cheese',
      handle: 'cheddar-cheese',
      title: 'Cheese',
      packLabel: '50G POUCH',
      packMeta: 'POUCH & JARS',
      tastingNote: 'MILD SAVOURY',
      icon: PackageCheckIcon,
      accent: '#e2ae35',
      description: 'Rich cheese dust lightly dusted over crisp slow-roasted makhana pops for an authentic savoury snap.',
      price: '₹126.65',
      unitPrice: 126.65,
      weightNote: '50G · 70G · 100G',
      image: '/images/cheese-herbs-pouch.jpeg',
      dropLabel: 'DROP 01',
    },
  ];

  const displayProducts=showcaseProducts.map(item=>{
    const product=products.find(p=>p.handle===item.handle);
    const allVariants=variantsFor(product);
    const variant=allVariants.find(v=>/pouch/i.test(v.title||v.label||''))||allVariants[0];
    const packLabel=variant?.title?variant.title.toUpperCase():'50G POUCH';
    return {...item,variant,packLabel,weightNote:'50G · 70G · 100G',price:money(variant.price),unitPrice:variant.price,availableForSale:variant.availableForSale};
  });
  const handleQuickAdd = (item) => {
    const p = products.find(prod => prod.handle === item.handle);
    if (p && cart) {
      const v = item.variant || variantsFor(p)?.[0] || { id: p.variantIds?.[0] || 'default', price: item.unitPrice, title: 'Single Pack' };
      if(v.availableForSale===false)return;
      cart.add(p, v, 1);
      setAddedItem(item.id);
      setTimeout(() => setAddedItem(null), 1400);
      if (onCart) onCart();
    }
  };

  return (
    <section className="product-showcase-section wrap" aria-labelledby="showcase-heading">
      <div className="showcase-header-bar">
        <div className="showcase-header-left">
          <MotionPill as="p" className="eyebrow"><span className="pulse-dot"/> THE CRUNCH TRIO</MotionPill>
          <MotionHeading as="h2" id="showcase-heading" delay={0.06}>
            Three flavours. Zero boring<span className="period">.</span>
          </MotionHeading>
          <MotionBody as="p" className="section-description" delay={0.12}>
            Air-roasted in small batches. Coated while warm in bold natural seasonings.
          </MotionBody>
        </div>
        <MotionPill as="div" className="showcase-header-right" delay={0.18}>
          <span className="showcase-header-proof-icon"><Icon icon={FireIcon} size={20}/></span>
          <span className="showcase-header-proof-copy">
            <small>THE CHASKA STANDARD</small>
            <strong>Air-roasted. Never fried.</strong>
          </span>
          <span className="showcase-header-proof-count">03</span>
        </MotionPill>
      </div>

      <div className="showcase-cards-grid showcase-desktop-grid">
        {displayProducts.map((p, i) => (
          <ShowcaseCard key={p.id} product={p} index={i} addedItem={addedItem} onQuickAdd={handleQuickAdd} reveal />
        ))}
      </div>
      <MobileFlavourCarousel label="Explore Chaska flavours">
          {displayProducts.map((p, i) => (
            <SwiperSlide key={p.id} className="showcase-mobile-slide">
              <ShowcaseCard product={p} index={i} addedItem={addedItem} onQuickAdd={handleQuickAdd} />
            </SwiperSlide>
          ))}
      </MobileFlavourCarousel>
    </section>
  );
}

function FutureFlavoursLab() {
  const [notified, setNotified] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('chaska-future-notify') || '{}');
      return saved.flavours && typeof saved.flavours === 'object' ? saved.flavours : {};
    } catch {
      return {};
    }
  });
  const [savedEmail, setSavedEmail] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('chaska-future-notify') || '{}');
      return typeof saved.email === 'string' ? saved.email : '';
    } catch {
      return '';
    }
  });
  const [openForms, setOpenForms] = useState({});
  const [emails, setEmails] = useState({});
  const [errors, setErrors] = useState({});
  const inputRefs = useRef({});

  const futureFlavors = [
    {
      id: 'salt-pepper',
      title: 'Himalayan Salt & Pepper',
      tastingNote: 'AROMATIC CRUNCH',
      icon: SparklesIcon,
      accent: '#16a34a',
      description: 'In-progress recipe featuring crisp mountain pink salt, freshly cracked black peppercorns, and roasted crunch.',
      image: '/images/chaska-himalayan-salt-pouch.jpg',
      dropLabel: 'DROP 02',
    },
    {
      id: 'punjabi-peri',
      title: 'Punjabi Peri Peri Tadka',
      tastingNote: 'FIERY TADKA',
      icon: FireIcon,
      accent: 'var(--home-chilli, #a9223a)',
      description: "In-progress recipe crafted with bold Punjabi tandoori tadka, fiery bird's eye peri peri, and roasted garlic.",
      image: '/images/chaska-punjabi-peri-pouch.jpg',
      dropLabel: 'DROP 02',
    },
    {
      id: 'ooty-chocolate',
      title: 'Ooty Chocolate Crunch',
      tastingNote: 'SWEET CRUNCH',
      icon: SparklesIcon,
      accent: '#b45309',
      description: 'In-progress recipe featuring rich single-origin South Indian dark cocoa glaze and caramelised roasted sweetness.',
      image: '/images/chaska-ooty-chocolate-pouch.jpg',
      dropLabel: 'DROP 02',
    },
  ];

  const handleNotify = (id) => {
    setOpenForms(prev => ({ ...prev, [id]: true }));
    setErrors(prev => ({ ...prev, [id]: '' }));
    requestAnimationFrame(() => {
      const desktopEl = inputRefs.current[`desktop-${id}`];
      const mobileEl = inputRefs.current[`mobile-${id}`];
      const target = (desktopEl && desktopEl.offsetParent !== null) ? desktopEl : (mobileEl && mobileEl.offsetParent !== null) ? mobileEl : (desktopEl || mobileEl);
      target?.focus();
    });
  };

  const handleNotifyEmailChange = (id, val) => {
    setEmails(prev => ({ ...prev, [id]: val }));
    if (errors[id]) setErrors(prev => ({ ...prev, [id]: '' }));
  };

  const handleNotifySubmit = (id, layoutKey) => {
    const raw = (emails[id] ?? savedEmail ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw)) {
      setErrors(prev => ({ ...prev, [id]: 'Please enter a valid email address.' }));
      const el = inputRefs.current[`${layoutKey}-${id}`];
      if (el && el.offsetParent !== null) el.focus();
      return;
    }
    const nextNotified = { ...notified, [id]: true };
    setNotified(nextNotified);
    setSavedEmail(raw);
    setErrors(prev => ({ ...prev, [id]: '' }));
    setOpenForms(prev => ({ ...prev, [id]: false }));
    try {
      localStorage.setItem('chaska-future-notify', JSON.stringify({ email: raw, flavours: nextNotified }));
    } catch {}
  };

  return (
    <section className="future-lab-section wrap" id="future-lab" aria-labelledby="lab-title">
      <div className="showcase-header-bar future-lab-heading">
        <div className="showcase-header-left">
          <MotionPill as="p" className="eyebrow"><span className="pulse-dot pulse-chilli"/> THE ROASTING LAB</MotionPill>
          <MotionHeading as="h2" id="lab-title" delay={0.06}>
            Future flavours roasting in the lab<span className="period">.</span>
          </MotionHeading>
          <MotionBody as="p" className="section-description" delay={0.12}>
            These recipes are currently in development in our test kitchen and will drop soon in limited small batches.
          </MotionBody>
        </div>
        <MotionPill as="div" className="showcase-header-right future-lab-badge-wrap" delay={0.18}>
          <span className="showcase-header-proof-icon"><Icon icon={SparklesIcon} size={19}/></span>
          <span className="showcase-header-proof-copy">
            <small>THE ROASTING LAB</small>
            <strong>3 upcoming recipes</strong>
          </span>
          <span className="showcase-header-proof-count">03</span>
        </MotionPill>
      </div>

      <div className="showcase-cards-grid future-lab-grid showcase-desktop-grid">
        {futureFlavors.map((f, i) => (
          <ShowcaseCard
            key={f.id}
            product={f}
            index={i}
            upcoming
            layoutKey="desktop"
            onNotify={handleNotify}
            addedItem={notified[f.id] ? f.id : null}
            notifyFormOpen={Boolean(openForms[f.id])}
            notifyEmail={emails[f.id] ?? savedEmail}
            notifyError={errors[f.id] || ''}
            notifiedEmail={savedEmail}
            onNotifyEmailChange={handleNotifyEmailChange}
            onNotifySubmit={handleNotifySubmit}
            notifyInputRef={el => { inputRefs.current[`desktop-${f.id}`] = el; }}
          />
        ))}
      </div>
      <MobileFlavourCarousel label="Explore upcoming Chaska flavours">
        {futureFlavors.map((f, i) => <SwiperSlide key={f.id} className="showcase-mobile-slide">
          <ShowcaseCard
            product={f}
            index={i}
            upcoming
            layoutKey="mobile"
            onNotify={handleNotify}
            addedItem={notified[f.id] ? f.id : null}
            notifyFormOpen={Boolean(openForms[f.id])}
            notifyEmail={emails[f.id] ?? savedEmail}
            notifyError={errors[f.id] || ''}
            notifiedEmail={savedEmail}
            onNotifyEmailChange={handleNotifyEmailChange}
            onNotifySubmit={handleNotifySubmit}
            notifyInputRef={el => { inputRefs.current[`mobile-${f.id}`] = el; }}
          />
        </SwiperSlide>)}
      </MobileFlavourCarousel>
    </section>
  );
}
function CampaignGallery(){
  const images=[['chaska-tabletop-lifestyle.jpg','Tabletop ritual'],['chaska-newspaper-coming-soon.jpg','The print edition'],['chaska-mesh-bag-ingredients.jpg','The pantry'],['chaska-yellow-basket.jpg','Extra crunch']];
  return <section className="section campaign-section wrap" id="campaign-gallery">
    <SectionHeading title="Good food. Better company." description="From desk drawers to weekend tables, CHASKA belongs wherever snacking happens."/>
    <div className="campaign-grid">
      {images.map(([file,label], i)=><MotionImage as="figure" key={file} delay={i * 0.1}>
        <img src={`/images/${file}`} alt={`CHASKA campaign: ${label}`} loading="eager" decoding="async"/>
        <MotionBody as="figcaption" duration={.6} delay={.12}>{label}</MotionBody>
      </MotionImage>)}
    </div>
  </section>;
}
function HomeReviewsSection() {
  const [desktopOffset, setDesktopOffset] = useState(0);
  const desktopViewportRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);

  const total = homeReviews.length;
  const maxOffset = Math.max(0, total - 3);

  useEffect(() => {
    function updateWidth() {
      if (desktopViewportRef.current) {
        const vpWidth = desktopViewportRef.current.offsetWidth;
        const gap = 32; // 32px gap between cards
        const w = (vpWidth - gap * 2) / 3;
        setCardWidth(w);
      }
    }
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handlePrev = () => {
    setDesktopOffset(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setDesktopOffset(prev => Math.min(maxOffset, prev + 1));
  };

  const shift = desktopOffset * (cardWidth + 32);

  return (
    <section className="home-reviews-section" id="reviews">
      <span className="review-quote-mark review-quote-mark-top" aria-hidden="true">“</span>
      <span className="review-quote-mark review-quote-mark-bottom" aria-hidden="true">”</span>
      <div className="reviews-top-wave-separator" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path d="M 0,0 L 1440,0 L 1440,18 C 1240,52 980,12 680,46 C 420,74 200,16 0,34 Z" fill="var(--home-ivory)" />
          <path d="M 0,34 C 200,16 420,74 680,46 C 980,12 1240,52 1440,18" fill="none" stroke="var(--home-saffron)" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="home-reviews-container">
        {/* Section Header */}
        <div className="home-reviews-header">
          <div className="home-reviews-header-left">
            <MotionHeading as="h2" className="home-reviews-title" delay={0.06}>
              From first bite to <span className="home-reviews-title-tail">daily chaska<span className="period">.</span></span>
            </MotionHeading>
          </div>

          {/* Desktop Controls */}
          <MotionBody as="div" duration={.6} delay={.08} className="home-reviews-desktop-controls">
            <motion.button
              type="button"
              className="home-reviews-nav-btn prev"
              onClick={handlePrev}
              disabled={desktopOffset === 0}
              aria-label="Previous reviews"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </motion.button>
            <span className="home-reviews-page-indicator">
              {desktopOffset + 1}-{Math.min(desktopOffset + 3, total)} of {total}
            </span>
            <motion.button
              type="button"
              className="home-reviews-nav-btn next"
              onClick={handleNext}
              disabled={desktopOffset >= maxOffset}
              aria-label="Next reviews"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </motion.button>
          </MotionBody>
        </div>

        {/* Desktop Viewport & Track */}
        <MotionRevealContext.Provider value={false}><div className="home-reviews-desktop-viewport" ref={desktopViewportRef}>
          <div
            className="home-reviews-desktop-track"
            style={{
              transform: `translateX(-${shift}px)`,
              transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            {homeReviews.map((r, i) => (
              <MotionCard
                as="div"
                key={i}
                className="home-review-card desktop-card"
                style={{ width: cardWidth > 0 ? `${cardWidth}px` : 'calc((100% - 64px) / 3)' }}
                delay={i * 0.06}
              >
                <MotionBody as="div" duration={.6} delay={.08} className="home-review-card-top">
                  <div className="home-review-avatar">{r.initials}</div>
                  <div className="home-review-stars" aria-label={`${r.rating} out of 5 stars`}>
                    {[...Array(5)].map((_, s) => (
                      <svg key={s} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.3L12 17l-6.2 4.2 2.4-7.3L2 9.4h7.6z"/>
                      </svg>
                    ))}
                  </div>
                </MotionBody>
                <MotionBody as="p" duration={.6} delay={.12} className="home-review-text">"{r.text.replace(/[—–]/g, ',')}"</MotionBody>
                <MotionBody as="div" duration={.6} delay={.08} className="home-review-card-bottom">
                  <span className="home-review-author">{r.name}</span>
                  <span className="home-review-badge">{r.city} • {r.badge}</span>
                </MotionBody>
              </MotionCard>
            ))}
          </div>
        </div></MotionRevealContext.Provider>

        {/* Mobile Swipe Carousel with Pagination Dots */}
        <div className="home-reviews-mobile-wrap">
          <MotionRevealContext.Provider value={false}><Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              el: '.home-reviews-mobile-dots',
              bulletClass: 'home-carousel-dot',
              bulletActiveClass: 'active'
            }}
            centeredSlides={true}
            centeredSlidesBounds={false}
            spaceBetween={16}
            slidesPerView="auto"
            grabCursor={true}
            className="home-reviews-mobile-swiper"
          >
            {homeReviews.map((r, i) => (
              <SwiperSlide key={i} className="home-reviews-mobile-slide">
                <MotionCard as="div" hoverLift={false} duration={.6} className="home-review-card mobile-card">
                  <MotionBody as="div" duration={.6} delay={.08} className="home-review-card-top">
                    <div className="home-review-avatar">{r.initials}</div>
                    <div className="home-review-stars" aria-label={`${r.rating} out of 5 stars`}>
                      {[...Array(5)].map((_, s) => (
                        <svg key={s} viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.3L12 17l-6.2 4.2 2.4-7.3L2 9.4h7.6z"/>
                        </svg>
                      ))}
                    </div>
                  </MotionBody>
                  <MotionBody as="p" duration={.6} delay={.12} className="home-review-text">"{r.text.replace(/[—–]/g, ',')}"</MotionBody>
                  <MotionBody as="div" duration={.6} delay={.08} className="home-review-card-bottom">
                    <span className="home-review-author">{r.name}</span>
                    <span className="home-review-badge">{r.city} • {r.badge}</span>
                  </MotionBody>
                </MotionCard>
              </SwiperSlide>
            ))}
          </Swiper></MotionRevealContext.Provider>
          <div className="home-reviews-mobile-dots" />
        </div>
      </div>
      <div className="reviews-bottom-pouch-edge" aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none">
          <defs>
            <pattern id="campaign-grid-entry" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="translate(0 32)">
              <rect width="72" height="72" fill="#dfe8dc" />
              <path d="M72 0H0V72" fill="none" stroke="#17245b" strokeOpacity=".045" strokeWidth="1" />
            </pattern>
          </defs>
          <polygon
            points="0,32 0,10 30,24 60,10 90,24 120,10 150,24 180,10 210,24 240,10 270,24 300,10 330,24 360,10 390,24 420,10 450,24 480,10 510,24 540,10 570,24 600,10 630,24 660,10 690,24 720,10 750,24 780,10 810,24 840,10 870,24 900,10 930,24 960,10 990,24 1020,10 1050,24 1080,10 1110,24 1140,10 1170,24 1200,10 1230,24 1260,10 1290,24 1320,10 1350,24 1380,10 1410,24 1440,10 1440,32"
            fill="var(--home-saffron)"
          />
          <polygon
            points="0,32 0,18 30,32 60,18 90,32 120,18 150,32 180,18 210,32 240,18 270,32 300,18 330,32 360,18 390,32 420,18 450,32 480,18 510,32 540,18 570,32 600,18 630,32 660,18 690,32 720,18 750,32 780,18 810,32 840,18 870,32 900,18 930,32 960,18 990,32 1020,18 1050,32 1080,18 1110,32 1140,18 1170,32 1200,18 1230,32 1260,18 1290,32 1320,18 1350,32 1380,18 1410,32 1440,18 1440,32"
            fill="url(#campaign-grid-entry)"
          />
        </svg>
      </div>
    </section>
  );
}

function HomeTicker(){
  const repeats = Array.from({length: 3}, (_, index) => index);
  const message = (key) => <span className="ticker-message" key={key}>CRUNCH WITH CHARACTER <b aria-hidden="true">•</b> THREE FLAVOURS. ZERO BORING. <b aria-hidden="true">•</b></span>;

  return <MotionBody as="section" className="ticker" aria-label="CHASKA: crunch with character, three flavours, zero boring.">
    <div className="ticker-track" aria-hidden="true">
      <div className="ticker-group">{repeats.map((index) => message(`first-${index}`))}</div>
      <div className="ticker-group">{repeats.map((index) => message(`second-${index}`))}</div>
    </div>
  </MotionBody>;
}

function Home({ cart, onCart }){
  return <main className="home-page">
    <Hero/>
    <HomeTicker/>
    <ProductShowcaseCards cart={cart} onCart={onCart} />
    <WhyHealthy/>
    <ChaskaFeatures/>
    <SourceStory/>
    <section className="section wrap campaign-intro home-campaign-chapter" id="good-company">
      <div className="campaign-intro-header">
        <MotionHeading as="h2" delay={0.06}>Good food. Good company<span className="period">.</span></MotionHeading>
        <div className="campaign-intro-copy">
          <MotionBody as="p" delay={0.12}>A flavour-led makhana snack made to bring more character to the everyday.</MotionBody>
          <MotionButton as="div" delay={0.18}>
            <Link className="button campaign-intro-cta" to="/about">Read our story <Icon icon={ArrowUpRight01Icon} size={16}/></Link>
          </MotionButton>
        </div>
      </div>
      <div className="campaign-intro-grid">
        <MotionImage as="figure" className="campaign-intro-frame campaign-intro-frame-primary" delay={0.1}><img src="/images/chaska-masala-pouch-blue.jpg" alt="CHASKA campaign pouch" loading="eager" decoding="async"/><figcaption>The everyday pack</figcaption></MotionImage>
        <MotionImage as="figure" className="campaign-intro-frame campaign-intro-frame-share" delay={0.2}><img src="/images/chaska-hand-pour.jpg" alt="CHASKA makhana being shared" loading="eager" decoding="async"/><figcaption>The shared handful</figcaption></MotionImage>
        <MotionImage as="figure" className="campaign-intro-frame campaign-intro-frame-print" delay={0.3}><img src="/images/chaska-newspaper-coming-soon.jpg" alt="CHASKA campaign newspaper" loading="eager" decoding="async"/><figcaption>The print edition</figcaption></MotionImage>
      </div>
    </section>
    <div className="chapter-lineup-separator" aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <polygon points="0,48 0,42 1440,14 1440,48" fill="#fffaf0" />
        <line x1="0" y1="42" x2="1440" y2="14" stroke="var(--home-saffron)" strokeWidth="3.5" />
        <line x1="0" y1="37" x2="1440" y2="9" stroke="var(--home-chilli)" strokeWidth="2" strokeDasharray="16 10" />
      </svg>
    </div>
    <FutureFlavoursLab/>
    <HomeReviewsSection/>
    <CampaignGallery/>
    <div className="home-footer-arch-separator" aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <defs>
          <pattern id="campaign-grid-exit" width="72" height="72" patternUnits="userSpaceOnUse">
            <rect width="72" height="72" fill="#dfe8dc" />
            <path d="M72 0H0V72" fill="none" stroke="#17245b" strokeOpacity=".045" strokeWidth="1" />
          </pattern>
        </defs>
        <polygon
          points="0,0 1440,0 1440,20 1410,34 1380,20 1350,34 1320,20 1290,34 1260,20 1230,34 1200,20 1170,34 1140,20 1110,34 1080,20 1050,34 1020,20 990,34 960,20 930,34 900,20 870,34 840,20 810,34 780,20 750,34 720,20 690,34 660,20 630,34 600,20 570,34 540,20 510,34 480,20 450,34 420,20 390,34 360,20 330,34 300,20 270,34 240,20 210,34 180,20 150,34 120,20 90,34 60,20 30,34 0,20"
          fill="var(--home-saffron)"
        />
        <polygon
          points="0,0 1440,0 1440,12 1410,26 1380,12 1350,26 1320,12 1290,26 1260,12 1230,26 1200,12 1170,26 1140,12 1110,26 1080,12 1050,26 1020,12 990,26 960,12 930,26 900,12 870,26 840,12 810,26 780,12 750,26 720,12 690,26 660,12 630,26 600,12 570,26 540,12 510,26 480,12 450,26 420,12 390,26 360,12 330,26 300,12 270,26 240,12 210,26 180,12 150,26 120,12 90,26 60,12 30,26 0,12"
          fill="url(#campaign-grid-exit)"
        />
      </svg>
    </div>
  </main>
}
function Shop({cart,onCart}){
  const introReady = useContext(IntroReadyContext);
  const reduce = useReducedMotion();
  const { search } = useLocation();
  const initialQuery = new URLSearchParams(search).get('q') || '';
  const [sort,setSort]=useState('featured');const [term,setTerm]=useState(initialQuery);const [filter,setFilter]=useState('all');
  useEffect(() => {
    const q = new URLSearchParams(search).get('q');
    if (q !== null) setTerm(q);
  }, [search]);
  const filterTabs=[
    {id:'all',label:'All Products'},
    {id:'combos',label:'Combos & Boxes'},
    {id:'savoury',label:'Savoury'},
    {id:'spicy',label:'Spicy'},
    {id:'sweet',label:'Sweet'},
    {id:'cooling',label:'Cooling'}
  ];
  const filterMap={
    combos:['all-four-flavours-combo'],
    savoury:['cheddar-cheese'],
    spicy:['jalapeno-makhana'],
    sweet:['chocolate'],
    cooling:['mint-pudhina']
  };
  const normText=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const queryNorm=normText(term.trim());
  let items=products.filter(p=>{
    const matchesSearch=!queryNorm||normText(p.title).includes(queryNorm)||normText(p.flavour).includes(queryNorm)||(p.note&&normText(p.note).includes(queryNorm));
    const matchesFilter=filter==='all'||(filterMap[filter]&&filterMap[filter].includes(p.handle));
    return matchesSearch&&matchesFilter;
  });
  if(sort!=='featured')items=[...items].sort((a,b)=>sort==='price-asc'?variantsFor(a)[0].price-variantsFor(b)[0].price:variantsFor(b)[0].price-variantsFor(a)[0].price);
  return <main className="shop-page wrap">
    <MotionBody as="nav" className="shop-breadcrumb" delay={0.04} aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Collections</strong></MotionBody>
    <header className="shop-header">
      <MotionPill as="div" className="shop-eyebrow-pill" delay={0.06}><span className="pulse-dot"/><span>THE CHASKA LINEUP</span></MotionPill>
      <MotionHeading as="h1" className="shop-header-title" delay={0.1}>Collections<span className="period">.</span></MotionHeading>
      <MotionBody as="p" className="shop-header-description" delay={0.16}>Cheddar Cheese, Jalapeño, Chocolate and Mint Pudhina. Four loud, layered flavours crafted for serious crunch.</MotionBody>
      <div className="shop-filter-tabs">
        {filterTabs.map((t, idx)=>(
          <motion.button
            type="button"
            key={t.id}
            className={`shop-filter-pill${filter===t.id?' active':''}`}
            onClick={()=>setFilter(t.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.1 + idx * 0.03 }}
          >
            {t.label}
          </motion.button>
        ))}
      </div>
    </header>
    <MotionCard as="div" className="shop-toolbar" delay={0.25} hoverLift={false}>
      <div className="shop-search">
        <Icon icon={Search01Icon} size={16}/>
        <label className="visually-hidden" htmlFor="search-products">Search products</label>
        <input id="search-products" placeholder="Search..." value={term} onChange={e=>setTerm(e.target.value)}/>
        {term&&<button type="button" className="shop-search-clear" onClick={()=>setTerm('')} aria-label="Clear search"><Icon icon={Cancel01Icon} size={14}/></button>}
        
        {/* Mobile-only Infused Sort Pill */}
        <div className="shop-search-sort-pill">
          <label className="visually-hidden" htmlFor="mobile-sort-select">Sort products</label>
          <select 
            id="mobile-sort-select"
            aria-label="Sort products" 
            value={sort} 
            onChange={e=>setSort(e.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <span className="shop-search-sort-arrow" aria-hidden="true">
            <svg width="8" height="5" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
      <span className="shop-count">{items.length} {items.length===1?'FLAVOUR':'FLAVOURS'}</span>
      <select className="shop-desktop-sort" aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="featured">SORT: FEATURED</option>
        <option value="price-asc">PRICE: LOW TO HIGH</option>
        <option value="price-desc">PRICE: HIGH TO LOW</option>
      </select>
    </MotionCard>
    {items.length>0?<div className="product-grid shop-grid">
      {items.map((p, i) => {
        const options=variantsFor(p);
        const variant=options[0];
        return <motion.div
          className="shop-tile"
          key={p.handle}
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : Math.min(i, 3) * 0.06, ease: LUXURY_EASE }}
        >
          <MotionRevealContext.Provider value={false}><ProductCard product={p} hoverLift={false} collectionDetails selectedVariant={variant}/></MotionRevealContext.Provider>
          <div className="shop-card-actions">
            <MotionButton as="button" delay={.18}
              className="shop-quick-add cta-dome"
              disabled={variant.availableForSale===false}
              onClick={()=>{cart.add(p,variant,1);onCart()}}
              whileTap={{ scale: 0.96 }}
            >
              {variant.availableForSale===false?'Unavailable':'Add to bag'} <Icon icon={PlusSignIcon} size={15}/>
            </MotionButton>
            <Link to={`/products/${p.handle}${variant.variantId ? `?pack=${variant.id}` : ''}`} className="shop-quick-add shop-view cta-dome cta-dome-light" aria-label={`View ${p.flavour}`}>View</Link>
          </div>
        </motion.div>;
      })}
    </div>:<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.32,ease:LUXURY_EASE}} className="empty-state"><p>No flavours found matching your selection.</p><button type="button" className="button button-navy cta-dome" onClick={()=>{setTerm('');setFilter('all');}}>Reset filters</button></motion.div>}
  </main>;
}
function ProductGallery({product}){
  const [active,setActive]=useState(0);
  const swiperRef=React.useRef(null);
  const imgs=product.images||[product.image];
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  const handleThumbClick=(index)=>{
    setActive(index);
    if(swiperRef.current) swiperRef.current.slideToLoop(index);
  };

  return <div className="pdp-gallery">
    <div className="pdp-desktop-gallery-grid">
      {imgs.map((img,i)=><MotionImage as="div" delay={i * .06} key={i} className="pdp-gallery-grid-item">
        {i === 0 ? (
          <div 
            style={{ width: '100%', height: '100%', borderRadius: 'inherit', overflow: 'hidden' }}
          >
            <img 
              src={img} 
              alt={`${product.flavour} view ${i+1}`}
            />
          </div>
        ) : (
          <img src={img} alt={`${product.flavour} view ${i+1}`}/>
        )}
        {i===0&&<span className="pdp-flavour-badge">{product.category === 'combo' ? 'VARIETY BOX • ALL 4 FLAVOURS' : `FLAVOUR ${String(products.indexOf(product)+1).padStart(2,'0')} / 04`}</span>}
      </MotionImage>)}
    </div>

    <MotionBody as="div" duration={.65} className="pdp-mobile-gallery">
      <div className="pdp-gallery-main">
        <Swiper
          onSwiper={s=>swiperRef.current=s}
          onSlideChange={s=>setActive(s.realIndex)}
          modules={[]}
          grabCursor={true}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          followFinger={true}
          touchRatio={1}
          threshold={0}
          speed={380}
          className="pdp-image-swiper"
        >
          {imgs.map((img,i)=><SwiperSlide key={i}>
            <img src={img} alt={`${product.flavour} CHASKA view ${i+1}`}/>
          </SwiperSlide>)}
        </Swiper>
        <span className="pdp-flavour-badge">{product.category === 'combo' ? 'VARIETY BOX • ALL 4 FLAVOURS' : `FLAVOUR ${String(products.indexOf(product)+1).padStart(2,'0')} / 04`}</span>
        {imgs.length>1&&<>
          <button type="button" className="pdp-gallery-arrow pdp-gallery-prev" onClick={()=>{if(swiperRef.current)swiperRef.current.slidePrev()}} aria-label="Previous image"><Icon icon={ArrowLeft02Icon} size={18}/></button>
          <button type="button" className="pdp-gallery-arrow pdp-gallery-next" onClick={()=>{if(swiperRef.current)swiperRef.current.slideNext()}} aria-label="Next image"><Icon icon={ArrowRight02Icon} size={18}/></button>
        </>}
      </div>
      {imgs.length>1&&<div className="pdp-gallery-thumbs">
        {imgs.map((img,i)=><MotionButton as="button" type="button" delay={i * .05} key={i} className={`pdp-thumb${active===i?' active':''}`} onClick={()=>handleThumbClick(i)} aria-label={`View image ${i+1}`}><img src={img} alt={`${product.flavour || product.title} thumbnail ${i + 1}`}/></MotionButton>)}
      </div>}
    </MotionBody>
  </div>;
}

function AccordionItem({title,icon,children,open,onToggle}){
  const reduce=useReducedMotion();
  return <div className={`pdp-accordion-item${open?' open':''}`}>
    <button type="button" className="pdp-accordion-trigger" onClick={onToggle} aria-expanded={open}>
      <span className="pdp-accordion-label">
        {icon&&<span className="pdp-accordion-leading" aria-hidden="true"><Icon icon={icon} size={18}/></span>}
        <span>{title}</span>
      </span>
      <span className="pdp-accordion-icon disclosure-icon" aria-hidden="true">
        <Icon icon={PlusSignIcon} size={16}/>
      </span>
    </button>
    <AnimatePresence initial={false}>
      {open&&<motion.div
        className="pdp-accordion-content"
        initial={{height:0,opacity:0}}
        animate={{
          height:'auto',
          opacity:1,
          transition:reduce?{duration:0}:{
            height:{duration:0.32,ease:[0.32,0.72,0,1]},
            opacity:{duration:0.24,delay:0.03,ease:[0.32,0.72,0,1]}
          }
        }}
        exit={{
          height:0,
          opacity:0,
          transition:reduce?{duration:0}:{
            height:{duration:0.28,ease:[0.32,0.72,0,1]},
            opacity:{duration:0.18,ease:[0.32,0.72,0,1]}
          }
        }}
        style={{overflow:'hidden'}}
      >
        <div className="pdp-accordion-body"><MotionRevealContext.Provider value={false}>{children}</MotionRevealContext.Provider></div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
function ProductPage({cart,onCart}){
  const reduce=useReducedMotion();
  const {handle}=useParams();
  const {search}=useLocation();
  const product=products.find(p=>p.handle===handle);
  const [selectedPack,setSelectedPack]=useState(0);
  const [comboCount,setComboCount]=useState(1);
  const [quantity,setQuantity]=useState(1);
  const [qtyAction,setQtyAction]=useState({key:0,dir:1});
  const [bagConfirm,setBagConfirm]=useState(false);
  const bagConfirmTimer=useRef(null);
  const openCartTimer=useRef(null);
  const [openAccordions,setOpenAccordions]=useState(()=>['ingredients']);
  const toggleAccordion=(id)=>setOpenAccordions(prev=>prev.includes(id)?prev.filter(item=>item!==id):[...prev,id]);
  useEffect(()=>{
    clearTimeout(bagConfirmTimer.current);
    clearTimeout(openCartTimer.current);
    setQuantity(1);
    setComboCount(1);
    setQtyAction({key:0,dir:1});
    setBagConfirm(false);
    setSelectedPack(product ? Math.max(0,variantsFor(product).findIndex(v=>v.id===new URLSearchParams(search).get('pack'))) : 0);
    setOpenAccordions(['ingredients']);
  },[handle,search]);
  useEffect(()=>()=>{clearTimeout(bagConfirmTimer.current);clearTimeout(openCartTimer.current);},[]);
  if(!product)return <NotFound/>;
  const packs=variantsFor(product);
  const pack=packs[selectedPack]||packs[0];
  const variant=pack;
  const hasFormats=Boolean(product.packOptions?.[0]?.variantId);
  const purchaseQuantity=quantity*(hasFormats?comboCount:1);
  const canOrder=variant.availableForSale!==false && (variant.stock==null || purchaseQuantity<=variant.stock);
  const totalPrice=priceForQuantity({...variant,price:pack.price},purchaseQuantity);
  return <main className="pdp-page">
    <div className="wrap">
      <MotionBody as="nav" className="breadcrumb" delay={0.04} aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/collections">Collections</Link><span>/</span><strong>{product.flavour}</strong></MotionBody>
      <div className="pdp-layout">
        <ProductGallery product={product}/>
        <div className="pdp-info">
          <MotionPill as="p" className="eyebrow pdp-eyebrow-desktop" delay={0.06}>
            {product.category === 'combo' ? 'CHASKA / SIGNATURE VARIETY BOX' : `CHASKA / FLAVOUR ${String(products.indexOf(product)+1).padStart(2,'0')}`}
          </MotionPill>
          <MotionHeading as="h1" delay={0.1}>{product.flavour}</MotionHeading>
          {/* Mobile-only compact rating badge */}
          <MotionBody as="div" className="pdp-rating-inline" delay={0.14}>
            <span className="pdp-stars">★★★★★</span>
            <span className="pdp-rating-label">4.8 · 240 reviews</span>
            <a href="#pdp-reviews" className="pdp-rating-anchor">Read reviews</a>
          </MotionBody>
          {/* Full rating row — desktop only */}
          <MotionBody as="div" className="pdp-rating-row" delay={0.14}>
            <span className="pdp-stars">★★★★★</span>
            <span className="pdp-rating-label">4.8 · 240 reviews</span>
            <a href="#pdp-reviews" className="pdp-rating-anchor">Read reviews</a>
          </MotionBody>
          {hasFormats ? <MotionCard as="div" className="pdp-section pdp-purchase-options" delay={0.18} hoverLift={false}>
            <p className="pdp-options-title">Choose your size</p>
            <div className="pdp-size-picker" role="group" aria-label="Choose pack size">
              {[...packs].sort((a,b)=>parseInt(a.size)-parseInt(b.size)).map(p=><button type="button" key={p.id}
                className={pack.id===p.id?'active':''} aria-pressed={pack.id===p.id}
                onClick={()=>{setSelectedPack(packs.findIndex(option=>option.id===p.id));setQuantity(1)}}>
                <span className="pdp-option-check" aria-hidden="true"><Icon icon={CheckmarkCircle02Icon} size={18}/></span>
                <span className="pdp-size-weight">{parseInt(p.size)}<span>g</span></span>
                <span className="pdp-size-format">{p.label}</span>
                <small className={p.size==='100g'?'best-value':''}>{p.size==='100g'?'Best value':'Limited stock'}</small>
              </button>)}
            </div>
            <div className="pdp-combo-heading"><p className="pdp-options-title">Choose your combo</p><span>{pack.size} {pack.label.toLowerCase()} · same flavour</span></div>
            <div className="pdp-combo-picker" role="group" aria-label="Choose number of packs">
              {comboOptions.map(option=>{
                const total=priceForQuantity(pack,option.count);
                return <button type="button" key={option.count} aria-pressed={comboCount===option.count}
                  className={`pdp-combo-option${option.count===3?' recommended':''}${comboCount===option.count?' active':''}`}
                  onClick={()=>{setComboCount(option.count);setQuantity(1)}}>
                  {option.badge&&<span className="pdp-combo-badge">{option.badge}</span>}
                  <span className="pdp-combo-label">{option.label}<span className="pdp-option-check" aria-hidden="true"><Icon icon={CheckmarkCircle02Icon} size={16}/></span></span>
                  <span className="pdp-combo-count">{option.count} × {pack.size} {pack.label.toLowerCase()}</span>
                  <span className="pdp-combo-price"><strong>{money(total)}</strong><del>{money(pack.compareAtPrice*option.count)}</del></span>
                  <span className="pdp-combo-saving">{option.extraDiscount ? `${option.extraDiscount}% extra off` : '15% off MRP'}</span>
                  <span className="pdp-combo-unit">{money(Number((total/option.count).toFixed(2)))} / pack</span>
                </button>;
              })}
            </div>
            <p className="pdp-combo-note">{pack.badge==='Limited stock'?'Limited stock in this size. ':''}Combo savings apply automatically in your bag and at checkout.</p>
          </MotionCard> : <MotionCard as="div" className="pdp-section" delay={0.18} hoverLift={false}>
            <MotionBody as="p" duration={.6} delay={.12} className="pdp-section-label">SELECT PACK</MotionBody>
            <div className="pdp-pack-picker">
              {packs.map((p,i)=>{
                const isMid = !p.variantId && i===1;
                return <motion.button key={p.id}
                  className={`pdp-pack-option${selectedPack===i?' active':''}${isMid?' pdp-pack-mid':''}`}
                  aria-pressed={selectedPack===i}
                  onClick={()=>{setSelectedPack(i);setQuantity(1)}}
                >
                  {p.badge&&<span className="pdp-pack-badge">{p.badge}</span>}
                  <span className="pdp-pack-label">{p.label}</span>
                  <span className="pdp-pack-size">{p.size}</span>
                  <span className="pdp-pack-price">{money(p.price)}</span>
                  {p.compareAtPrice>p.price&&<span className="pdp-pack-mrp"><del>{money(p.compareAtPrice)}</del> · {Math.round((1-p.price/p.compareAtPrice)*100)}% off</span>}
                  {p.availableForSale===false&&<span className="pdp-pack-availability">Unavailable</span>}
                  {p.saving&&<span className="pdp-pack-saving">Save {money(p.saving)}</span>}
                </motion.button>;
              })}
            </div>
          </MotionCard> }
          <MotionPill as="div" className="pdp-stock-status" delay={0.22}>
            <span className="pdp-stock-dot" />
            <span>{canOrder ? (variant.stock!=null ? `${variant.stock} available · ${variant.title}` : 'In stock') : 'This pack is currently unavailable'}</span>
          </MotionPill>
          <MotionBody as="p" className="pdp-tagline" delay={0.26}>{product.tagline}</MotionBody>
          <MotionButton as="div" className="pdp-buy-row" delay={0.3} tap={false}>
            <motion.div
              className="quantity-picker"
              animate={!reduce && qtyAction.key > 0 ? { x: [0, qtyAction.dir * 2.5, 0] } : undefined}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {!reduce && qtyAction.key > 0 && (
                <motion.span
                  key={qtyAction.key}
                  className={`qty-pill-halo ${qtyAction.dir >= 0 ? 'is-inc' : 'is-dec'}`}
                  aria-hidden="true"
                  initial={{ opacity: 0.65, scale: 0.96 }}
                  animate={{ opacity: 0, scale: 1.07 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <motion.button
                type="button"
                className="qty-step-btn"
                disabled={quantity<=1}
                whileHover={quantity>1?{ scale: 1.08 }:undefined}
                whileTap={quantity>1?{ scale: 0.78 }:undefined}
                transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                aria-label="Decrease quantity"
                onClick={()=>{if(quantity>1){setQuantity(q=>Math.max(1,q-1));setQtyAction(prev=>({key:prev.key+1,dir:-1}));}}}
              >
                <Icon icon={MinusSignIcon} size={15}/>
              </motion.button>
              <RollingCount value={quantity} className="qty-value-window"/>
              <motion.button
                type="button"
                className="qty-step-btn"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.78 }}
                transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                aria-label="Increase quantity"
                onClick={()=>{setQuantity(q=>q+1);setQtyAction(prev=>({key:prev.key+1,dir:1}));}}
              >
                <Icon icon={PlusSignIcon} size={15}/>
              </motion.button>
            </motion.div>
            <motion.button
              type="button"
              className={`button button-navy cta-dome add-button${bagConfirm?' is-added':''}`}
              disabled={!canOrder}
              onClick={()=>{
                if(!canOrder)return;
                cart.add(product,{...variant,title:pack.title||pack.label,price:pack.price},purchaseQuantity);
                setBagConfirm(true);
                clearTimeout(bagConfirmTimer.current);
                clearTimeout(openCartTimer.current);
                bagConfirmTimer.current=setTimeout(()=>setBagConfirm(false),1050);
                openCartTimer.current=setTimeout(()=>onCart(),reduce?0:240);
              }}
              whileTap={reduce?undefined:{ scale: 0.96, y: 2 }}
              transition={{ type: 'spring', stiffness: 540, damping: 28 }}
            >
              <AnimatePresence>
                {!reduce && bagConfirm && (
                  <motion.span
                    className="add-button-ripple"
                    aria-hidden="true"
                    initial={{ opacity: 0.45, scale: 0.35 }}
                    animate={{ opacity: 0, scale: 1.85 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>
              <span className="add-button-slot">
                <AnimatePresence mode="popLayout" initial={false}>
                  {bagConfirm ? (
                    <motion.span
                      key="added"
                      className="add-button-content"
                      initial={reduce?{opacity:1}:{opacity:0,y:14}}
                      animate={{opacity:1,y:0}}
                      exit={reduce?{opacity:0}:{opacity:0,y:-14}}
                      transition={reduce?{duration:0}:{duration:0.18,ease:[0.22,1,0.36,1]}}
                    >
                      <span>Added to Bag</span>
                      <span className="add-button-icon is-confirm" aria-hidden="true">
                        <Icon icon={CheckmarkCircle02Icon} size={17}/>
                      </span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      className="add-button-content"
                      initial={reduce?{opacity:1}:{opacity:0,y:14}}
                      animate={{opacity:1,y:0}}
                      exit={reduce?{opacity:0}:{opacity:0,y:-14}}
                      transition={reduce?{duration:0}:{duration:0.18,ease:[0.22,1,0.36,1]}}
                    >
                      <span>{canOrder?`Add to Bag · ${money(totalPrice)}`:'Sold out'}</span>
                      <span className="add-button-icon" aria-hidden="true">
                        <Icon icon={ShoppingBag01Icon} size={17}/>
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </motion.button>
          </MotionButton>
          <MotionBody as="div" className="pdp-trust" delay={0.34}>
            <div><Icon icon={DeliveryTruck01Icon} size={15}/><span>Free shipping above ₹499</span></div>
            <div><Icon icon={CheckmarkCircle02Icon} size={15}/><span>Saved shopping bag</span></div>
            <div><Icon icon={PackageCheckIcon} size={15}/><span>7-day easy returns</span></div>
          </MotionBody>
          {product.highlights&&<ul className="pdp-highlights">
            {product.highlights.map((h, i)=><motion.li
              key={h}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: LUXURY_EASE }}
            >
              <Icon icon={CheckmarkCircle02Icon} size={14}/><span>{h}</span>
            </motion.li>)}
          </ul>}
          <div className="pdp-accordion">
            {product.ingredients&&<AccordionItem title="Ingredients" icon={NaturalFoodIcon} open={openAccordions.includes('ingredients')} onToggle={()=>toggleAccordion('ingredients')}>
              <ul className="pdp-ingredients-list">{product.ingredients.map(ing=><li key={ing}>{ing}</li>)}</ul>
            </AccordionItem>}
            {product.nutrition&&<AccordionItem title="Nutrition Facts (per 30g)" icon={ChartBarLineIcon} open={openAccordions.includes('nutrition')} onToggle={()=>toggleAccordion('nutrition')}>
              <table className="pdp-nutrition-table"><tbody>
                {product.nutrition.map(row=><tr key={row.label}><td>{row.label}</td><td>{row.value}</td></tr>)}
              </tbody></table>
            </AccordionItem>}
            <AccordionItem title="Why CHASKA Makhana?" icon={CheckmarkBadge01Icon} open={openAccordions.includes('why')} onToggle={()=>toggleAccordion('why')}>
              <p className="pdp-why-text">CHASKA makhana is slow-roasted, not fried — making it a naturally lighter, crunchier alternative to most packaged snacks. It starts with high-quality lotus seeds from Bihar and layers on bold flavour from there.</p>
            </AccordionItem>
            {product.faq&&<AccordionItem title="Product FAQs" icon={HelpCircleIcon} open={openAccordions.includes('faq')} onToggle={()=>toggleAccordion('faq')}>
              <div className="pdp-faq-list">{product.faq.map(([q,a])=><div key={q} className="pdp-faq-item"><strong>{q}</strong><p>{a}</p></div>)}</div>
            </AccordionItem>}
            <AccordionItem title="Shipping & Returns" icon={DeliveryTruck01Icon} open={openAccordions.includes('shipping')} onToggle={()=>toggleAccordion('shipping')}>
              <div className="pdp-shipping-text">
                <p>Dispatched within 1–2 business days. Delivery across India in 3–7 days. See our <Link to="/policies/shipping">shipping policy</Link> for full details.</p>
                <p>Not satisfied? Returns accepted within 7 days of delivery. Reach us at <a href="mailto:snackchaska@gmail.com">snackchaska@gmail.com</a>.</p>
              </div>
            </AccordionItem>
          </div>
        </div>
      </div>

      {product.reviews&&<ReviewSection reviews={product.reviews} accent="#17245b"/>}

      <section className="related">
        <SectionHeading eyebrow="EXPLORE MORE" title={<>You might also crunch<span className="period">.</span></>} action="View collections" href="/collections"/>
        <div className="product-grid">{products.filter(p=>p.handle!==handle).map(p=><ProductCard key={p.handle} product={p}/>)}</div>
      </section>
    </div>
    <StickySlideAction product={product} variant={variant} pack={pack} quantity={purchaseQuantity} canOrder={canOrder} cart={cart} onCart={onCart}/>
  </main>;
}

function StickySlideAction({product,variant,pack,quantity,canOrder,cart,onCart}){
  const [status,setStatus]=useState(null);
  const [scrolledEnough,setScrolledEnough]=useState(()=>typeof window!=='undefined'&&window.scrollY>=100);
  const [hideForBuyRow,setHideForBuyRow]=useState(false);
  const [hideForFooter,setHideForFooter]=useState(false);
  const dragX=useMotionValue(0);

  useEffect(()=>{
    const updateScroll=()=>setScrolledEnough(window.scrollY>=100);
    updateScroll();
    window.addEventListener('scroll',updateScroll,{passive:true});
    return()=>window.removeEventListener('scroll',updateScroll);
  },[product.handle]);

  useEffect(()=>{
    setHideForBuyRow(false);
    setHideForFooter(false);
    if(typeof IntersectionObserver==='undefined')return;
    const buyRow=document.querySelector('.pdp-buy-row');
    const footer=document.querySelector('footer.footer');
    const buyObs=buyRow?new IntersectionObserver(entries=>setHideForBuyRow(entries[0].isIntersecting),{rootMargin:'-70px 0px -84px 0px',threshold:0.5}):null;
    const footerObs=footer?new IntersectionObserver(entries=>setHideForFooter(entries[0].isIntersecting),{threshold:0.12}):null;
    if(buyRow&&buyObs)buyObs.observe(buyRow);
    if(footer&&footerObs)footerObs.observe(footer);
    return()=>{buyObs?.disconnect();footerObs?.disconnect();};
  },[product.handle]);

  const leftClip=useTransform(dragX, x => {
    if(x >= 0) return 'inset(0px 0px 0px 0px)';
    const clipAmount = Math.max(0, -x - 2);
    return `inset(0px ${clipAmount}px 0px 0px)`;
  });

  const rightClip=useTransform(dragX, x => {
    if(x <= 0) return 'inset(0px 0px 0px 0px)';
    const clipAmount = Math.max(0, x - 2);
    return `inset(0px 0px 0px ${clipAmount}px)`;
  });

  const handleBuyNow=async()=>{
    if(!canOrder || status==='buying')return;
    setStatus('buying');
    cart.add(product,{...variant,title:pack.title||pack.label,price:pack.price},quantity);
    setStatus(null);
    if(onCart)onCart();
  };

  const handleAddToCart=()=>{
    if(!canOrder || status==='buying')return;
    cart.add(product,{...variant,title:pack.title||pack.label,price:pack.price},quantity);
    setStatus('added');
    setTimeout(()=>setStatus(null),2500);
  };

  return <div className={`sticky-action-sheet${!scrolledEnough||hideForBuyRow||hideForFooter?' is-hidden':''}`}>
    <div className="sticky-action-pill">
      <motion.button 
        className="sticky-action-btn sticky-buy" 
        onClick={handleBuyNow} 
        disabled={!canOrder || status==='buying'}
        style={{clipPath: leftClip}}
      >
        <AnimatePresence mode="wait">
          {status==='buying'?(
            <motion.div
              key="buying"
              style={{display:'inline-flex',alignItems:'center',gap:6,color:'#f4bd1c'}}
              initial={{opacity:0,x:-10}}
              animate={{opacity:1,x:0}}
              exit={{opacity:0,x:10}}
              transition={{duration:0.25}}
            >
              <span>CHECKING OUT...</span>
            </motion.div>
          ):(
            <motion.div
              key="normal-buy"
              style={{display:'inline-flex',alignItems:'center',gap:6}}
              initial={{opacity:0}}
              animate={{opacity:1}}
              exit={{opacity:0}}
              transition={{duration:0.25}}
            >
              <span>BUY NOW</span>
              <ChevronsLeft/>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <motion.div
        className={`sticky-slider-handle${status==='added'?' is-success':''}`}
        style={{x:dragX}}
        drag="x"
        dragConstraints={{left:-95,right:95}}
        dragElastic={0.08}
        dragSnapToOrigin={true}
        onDragEnd={(e,info)=>{
          const currentX=dragX.get();
          if(info.offset.x < -65 || currentX < -65){
            handleBuyNow();
          }else if(info.offset.x > 65 || currentX > 65){
            handleAddToCart();
          }
        }}
        whileTap={{scale:0.92}}
      >
        <AnimatePresence mode="wait">
          {status==='buying'?(
            <motion.span
              key="spin"
              initial={{opacity:0,scale:0.5}}
              animate={{opacity:1,scale:1,rotate:360}}
              transition={{rotate:{repeat:Infinity,duration:0.9,ease:'linear'},opacity:{duration:0.2}}}
              style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:'100%',color:'#17245b'}}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
            </motion.span>
          ):status==='added'?(
            <motion.span
              key="success"
              initial={{scale:0.4,opacity:0,rotate:-45}}
              animate={{scale:1,opacity:1,rotate:0}}
              exit={{scale:0.4,opacity:0}}
              transition={{duration:0.25}}
              style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:'100%'}}
            >
              <Icon icon={CheckmarkCircle02Icon} size={24}/>
            </motion.span>
          ):(
            <motion.span
              key="makhana"
              initial={{scale:0.4,opacity:0}}
              animate={{scale:1,opacity:1}}
              exit={{scale:0.4,opacity:0}}
              transition={{duration:0.25}}
              style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:'100%'}}
            >
              <MakhanaIcon size={22} color="#17245b"/>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.button 
        className="sticky-action-btn sticky-add" 
        onClick={handleAddToCart} 
        disabled={!canOrder || status==='buying'}
        style={{clipPath: rightClip}}
      >
        <AnimatePresence mode="wait">
          {status==='added'?(
            <motion.span
              key="added"
              className="added-text"
              initial={{opacity:0,scale:0.94}}
              animate={{opacity:1,scale:1}}
              exit={{opacity:0,scale:0.94}}
              transition={{duration:0.3,ease:[0.22,1,0.36,1]}}
            >
              ADDED TO BAG! ✓
            </motion.span>
          ):(
            <motion.div
              key="normal"
              style={{display:'inline-flex',alignItems:'center',gap:6}}
              initial={{opacity:0}}
              animate={{opacity:1}}
              exit={{opacity:0}}
              transition={{duration:0.25}}
            >
              <ChevronsRight/>
              <span>{canOrder?'ADD TO BAG':'SOON'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  </div>;
}

function ReviewSection({reviews,accent}){
  return <section className="pdp-reviews" id="pdp-reviews">
    <div className="pdp-reviews-header">
      <div><MotionBody as="p" duration={.6} delay={.12} className="eyebrow">WHAT PEOPLE SAY</MotionBody><MotionHeading as="h2" delay={.06}>Customer reviews<span className="period">.</span></MotionHeading></div>
      <MotionMetric as="div" delay={.12} className="pdp-reviews-summary">
        <span className="pdp-rating-big">4.8</span>
        <div><div className="pdp-stars pdp-stars-lg">★★★★★</div><MotionBody as="p" duration={.6} delay={.12}>Based on 240 reviews</MotionBody></div>
      </MotionMetric>
    </div>
    <div className="pdp-review-grid">
      {reviews.slice(0,3).map((r,i)=><MotionCard as="article" hoverLift={false} delay={i * .08} className="pdp-review-card" key={i}>
        <MotionBody as="div" duration={.6} delay={.08} className="pdp-review-top">
          <span className="pdp-review-avatar" style={{background:accent}}>{r.name[0]}</span>
          <div><strong>{r.name}</strong><span>{r.city}</span></div>
          <span className="pdp-review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</span>
        </MotionBody>
        <MotionBody as="p" duration={.6} delay={.12}>"{r.text}"</MotionBody>
      </MotionCard>)}
    </div>
    <ReviewCarousel reviews={reviews} accent={accent}/>
  </section>;
}

function ReviewCarousel({reviews,accent}){
  const swiperRef=useRef(null);
  return <div className="pdp-review-carousel-wrap">
    <MotionRevealContext.Provider value={false}><Swiper
      onSwiper={s=>{swiperRef.current=s;}}
      modules={[Pagination,Autoplay]}
      effect="slide"
      grabCursor={true}
      slidesPerView={1}
      spaceBetween={20}
      centeredSlides={true}
      loop={true}
      followFinger={true}
      touchRatio={1}
      threshold={0}
      speed={400}
      autoplay={{delay:4000,disableOnInteraction:false,pauseOnMouseEnter:true}}
      pagination={{clickable:true}}
      observer={true}
      observeParents={true}
      className="pdp-review-swiper"
    >
      {reviews.map((r,i)=><SwiperSlide key={i}>
        <MotionCard as="article" hoverLift={false} duration={.6} className="pdp-review-card">
          <MotionBody as="div" duration={.6} delay={.08} className="pdp-review-top">
            <span className="pdp-review-avatar" style={{background:accent}}>{r.name[0]}</span>
            <div><strong>{r.name}</strong><span>{r.city}</span></div>
            <span className="pdp-review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</span>
          </MotionBody>
          <MotionBody as="p" duration={.6} delay={.12}>"{r.text}"</MotionBody>
        </MotionCard>
      </SwiperSlide>)}
    </Swiper></MotionRevealContext.Provider>
    {reviews.length>1&&<div className="pdp-review-carousel-controls">
      <button
        type="button"
        className="home-reviews-nav-btn pdp-review-nav pdp-review-prev"
        aria-label="Previous review"
        onClick={()=>swiperRef.current?.slidePrev()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button
        type="button"
        className="home-reviews-nav-btn pdp-review-nav pdp-review-next"
        aria-label="Next review"
        onClick={()=>swiperRef.current?.slideNext()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>}
  </div>;
}

function CartDrawer({cart,open,onClose,topOffset}){
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const layerStyle={ '--cart-drawer-top': `${topOffset}px` };
  const onCloseRef=useRef(onClose);
  onCloseRef.current=onClose;

  useScrollLock(open, '.cart-items');
  useEffect(()=>{if(open)setError('')},[open]);
  useEffect(()=>{
    document.documentElement.classList.toggle('cart-drawer-open', open);
    if(!open)return;
    const onKeyDown=e=>{if(e.key==='Escape')onCloseRef.current()};
    window.addEventListener('keydown', onKeyDown);
    return ()=>{
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('cart-drawer-open');
    };
  },[open]);

  function checkout(){
    const summary = cart.items.map(item => {
      const product = products.find(p => p.handle === item.handle);
      return `${product.flavour} — ${item.variant.title} × ${item.quantity}: ${money(cart.lineTotal(item))}`;
    });
    const file = new Blob([`CHASKA bag summary\n\n${summary.join('\n')}\n\nSubtotal: ${money(cart.total)}\n\nThis is a saved bag summary. No order has been placed or payment collected.`], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url; link.download = 'chaska-bag-summary.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <AnimatePresence>{open&&<>
    <motion.div className="drawer-backdrop" style={layerStyle} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}/>
    <motion.aside className="cart-drawer" style={layerStyle} initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:28,stiffness:280}} role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="drawer-heading">
        <div>
          <MotionPill as="p" className="eyebrow">YOUR CHASKA</MotionPill>
          <h2>The bag <span>({cart.count})</span></h2>
        </div>
        <motion.button whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }} className="icon-button" onClick={onClose} aria-label="Close bag">
          <Icon icon={Cancel01Icon}/>
        </motion.button>
      </div>
      {cart.items.length?<>
        <div className="cart-items">
          <AnimatePresence initial={false}>
            {cart.items.map(item=>{
              const p=products.find(product=>product.handle===item.handle);
              return (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 25, transition: { duration: 0.25 } }}
                  className="cart-item" 
                  key={item.variant.id}
                >
                  <img src={p?.image} alt={p?`${p.flavour} — ${item.variant.title}`:item.variant.title}/>
                  <div>
                    <h3>{p?.flavour}</h3>
                    <span>{item.variant.title}</span>
                    <strong>{money(cart.lineTotal(item))}</strong>
                    <div className="small-quantity">
                      <motion.button whileTap={{ scale: 0.85 }} onClick={()=>cart.update(item.variant.id,item.quantity-1)} aria-label="Remove one">
                        <Icon icon={MinusSignIcon} size={14}/>
                      </motion.button>
                      <RollingCount value={item.quantity} className="small-quantity-count"/>
                      <motion.button whileTap={{ scale: 0.85 }} onClick={()=>cart.update(item.variant.id,item.quantity+1)} aria-label="Add one">
                        <Icon icon={PlusSignIcon} size={14}/>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <div className="drawer-bottom">
          {cart.savings>0&&<p className="cart-combo-saving">Combo savings applied: {money(cart.savings)}</p>}
          <div className="subtotal"><span>Subtotal</span><strong>{money(cart.total)}</strong></div>
          <p>Your bag is saved on this device. Online payment is not available.</p>
          {error&&<p className="cart-error" role="alert">{error}</p>}
          <motion.button 
          whileTap={{ scale: 0.96 }} 
            className="button button-yellow checkout-button" 
            onClick={checkout} 
            disabled={busy}
          >
            Download bag summary <Icon icon={ArrowRight02Icon}/>
          </motion.button>
        </div>
      </>:(
        <div className="empty-bag">
          <Icon icon={ShoppingBag01Icon} size={46}/>
          <h3>Nothing in here yet.</h3>
          <p>Your next favourite handful is waiting.</p>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link className="button button-navy cta-dome" to="/collections" onClick={onClose}>
              Explore collections <Icon icon={ArrowRight02Icon}/>
            </Link>
          </motion.div>
        </div>
      )}
    </motion.aside>
  </>}</AnimatePresence>;
}
function Story(){
  return <main className="story-page">
    {/* 1. Hero */}
    <section className="story-hero">
      <div className="wrap">
        <div className="story-hero-grid">
          <div className="story-hero-content">
            <MotionPill as="div" className="story-eyebrow-pill" delay={0.06}>
              <span className="story-pill-dot" />
              <span>THE CHASKA CHRONICLE &bull; OUR STORY</span>
            </MotionPill>
            <MotionHeading as="h1" delay={0.1}>Makhana has been around forever.<br/><span className="story-highlight">We gave it a serious chaska.</span></MotionHeading>
            <MotionBody as="p" className="story-hero-lead" delay={0.16}>
              For generations, roasted makhana was seen as gentle, sacred, and mild. We asked a simple question: why should a super-healthy snack be quiet? We gave lotus seeds the punchy, unapologetic flavours they always deserved.
            </MotionBody>
            <div className="story-hero-actions">
              <MotionButton as="div" delay={0.22}>
                <Link className="button button-navy cta-dome" to="/collections">
                  Explore All 4 Flavours <Icon icon={ArrowRight02Icon} size={15}/>
                </Link>
              </MotionButton>
              <MotionButton as="div" delay={0.28}>
                <a className="button button-outline-navy cta-dome cta-dome-light" href="#how-we-roast">
                  Our Roasting Craft <Icon icon={ArrowRight02Icon} size={15} style={{transform:'rotate(90deg)'}}/>
                </a>
              </MotionButton>
            </div>
          </div>

          <MotionImage as="div" className="story-hero-visual" delay={0.15}>
            <div className="story-hero-window">
              <img src="/images/chaska-masala-pouch-blue.jpg" alt="CHASKA Signature Roasted Makhana" />
              <MotionFloat amplitude={4} className="story-hero-floating-badge">
                <span className="story-badge-pulse" />
                <span>100% AIR-ROASTED &bull; ZERO PALM OIL</span>
              </MotionFloat>
            </div>
          </MotionImage>
        </div>

        {/* Metric Badges */}
        <div className="story-metrics-grid">
          <MotionMetric className="story-metric-card" delay={0.1}>
            <span className="story-metric-num">100%</span>
            <span className="story-metric-label">Air-Roasted Crunch</span>
            <span className="story-metric-sub">Never deep fried in palm oil</span>
          </MotionMetric>
          <MotionMetric className="story-metric-card" delay={0.18}>
            <span className="story-metric-num">0%</span>
            <span className="story-metric-label">Artificial Additives</span>
            <span className="story-metric-sub">Pure spices, real cocoa, authentic cheese</span>
          </MotionMetric>
          <MotionMetric className="story-metric-card" delay={0.26}>
            <span className="story-metric-num">4</span>
            <span className="story-metric-label">Signature Flavours</span>
            <span className="story-metric-sub">Savoury, spicy, sweet &amp; cool</span>
          </MotionMetric>
          <MotionMetric className="story-metric-card" delay={0.34}>
            <span className="story-metric-num">500</span>
            <span className="story-metric-label">Fresh Batch Units</span>
            <span className="story-metric-sub">Small-batch roasted &amp; ready to ship</span>
          </MotionMetric>
        </div>
      </div>
    </section>

    {/* 2. Philosophy & Craft */}
    <section id="philosophy" className="story-philosophy wrap">
      <div className="story-philosophy-content">
        <MotionPill as="p" className="eyebrow">// THE FLAVOUR-FIRST REVOLUTION</MotionPill>
        <MotionHeading as="h2" delay={0.06}>Crunch without compromise.<br/>Flavour without filler.</MotionHeading>
        <MotionBody as="p" delay={0.12}>
          We didn't invent makhana. Farmers in the freshwater wetlands of Mithila, Bihar have been harvesting these volcanic lotus seeds for thousands of years.
        </MotionBody>
        <MotionBody as="p" delay={0.18}>
          What we did invent is the seasoning philosophy: no timid pinches of salt, no faint dusting. We wanted the aged sharpness of Cheddar, the tingling slow burn of Jalapeño, the velvety indulgence of Chocolate, and the cool chaat tang of Mint Pudhina to hit you from the very first bite.
        </MotionBody>
        <MotionCard as="div" className="story-quote-box" delay={0.24} hoverLift={false}>
          <MotionBody as="p" duration={.6} delay={.12}>"Snack time isn't a formality. It's a high point of your day. Treat it like one."</MotionBody>
          <span>— CHASKA ROASTMASTERS</span>
        </MotionCard>
        <div className="story-actions">
          <MotionButton as="div" delay={0.3}>
            <Link className="button button-navy cta-dome" to="/collections">
              Explore All 4 Flavours <Icon icon={ArrowRight02Icon}/>
            </Link>
          </MotionButton>
        </div>
      </div>
      <MotionImage as="div" className="story-philosophy-visual" delay={0.15}>
        <div className="story-window-frame">
          <img src="/images/chaska-brand-poster.jpg" alt="CHASKA Brand Poster" />
          <MotionFloat amplitude={3} className="story-visual-badge">
            <MakhanaIcon size={24} color="#e2ae35" />
            <span>BIHAR SOURCED &middot; AIR ROASTED</span>
          </MotionFloat>
        </div>
      </MotionImage>
    </section>

    {/* 3. The 3-Step Roasting Craft */}
    <section id="how-we-roast" className="story-craft-section">
      <div className="wrap">
        <div className="story-craft-header">
          <MotionPill as="p" className="eyebrow">HOW WE ROAST</MotionPill>
          <MotionHeading as="h2" delay={0.06}>The Anatomy of Real Crunch</MotionHeading>
          <MotionBody as="p" className="section-description" delay={0.12}>Every single batch follows our strict 3-stage artisanal process.</MotionBody>
        </div>

        <div className="story-craft-grid">
          <MotionCard as="article" className="story-craft-card" delay={0.1} hoverLift={true}>
            <MotionBody as="div" duration={.6} delay={0.00} className="craft-icon-wrap"><Icon icon={SparklesIcon} size={28}/></MotionBody>
            <div className="story-craft-card-content">
              <span className="craft-step">STEP 01</span>
              <MotionBody as="h3" duration={.6} delay={.06}>Cooperative Wetland Harvest</MotionBody>
              <MotionBody as="p" duration={.6} delay={.12}>Direct from Mithila, Bihar. Only 6-suta Grade-A lotus seeds make the cut for their airy core and crunch potential.</MotionBody>
            </div>
          </MotionCard>
          <MotionCard as="article" className="story-craft-card" delay={0.18} hoverLift={true}>
            <MotionBody as="div" duration={.6} delay={0.06} className="craft-icon-wrap"><Icon icon={FireIcon} size={28}/></MotionBody>
            <div className="story-craft-card-content">
              <span className="craft-step">STEP 02</span>
              <MotionBody as="h3" duration={.6} delay={.06}>Controlled Ambient Air-Roast</MotionBody>
              <MotionBody as="p" duration={.6} delay={.12}>Slow-roasted at calculated temperature curves to expel moisture without scorching, giving our trademark glass-crisp snap.</MotionBody>
            </div>
          </MotionCard>
          <MotionCard as="article" className="story-craft-card" delay={0.26} hoverLift={true}>
            <MotionBody as="div" duration={.6} delay={0.12} className="craft-icon-wrap"><Icon icon={PepperIcon} size={28}/></MotionBody>
            <div className="story-craft-card-content">
              <span className="craft-step">STEP 03</span>
              <MotionBody as="h3" duration={.6} delay={.06}>Warm Dry-Spice Tumbling</MotionBody>
              <MotionBody as="p" duration={.6} delay={.12}>Tumbled while warm with micro-milled gourmet seasonings and a whisper of cold-pressed oil—never heavy palm oil.</MotionBody>
            </div>
          </MotionCard>
        </div>
      </div>
    </section>

    {/* 4. Meet The 4 Flavours */}
    <section className="story-flavour-lineup wrap">
      <SectionHeading eyebrow="THE LINEUP" title="Four Flavours. Endless Cravings." description="Choose a 50g pouch, 70g jar or our signature 100g jar. Availability is shown on each product page." action="View Full Collection" href="/collections"/>

      <div className="story-flavour-cards">
        {products.filter(p => p.category !== 'combo').map((p, i) => (
          <MotionCard
            as="div"
            className="story-flavour-card"
            key={p.handle}
            delay={(i % 4) * 0.08}
            style={{'--flavour-accent': p.accent}}
            hoverLift={true}
          >
            <Link to={`/products/${p.handle}`} style={{ display: 'contents', color: 'inherit', textDecoration: 'none' }}>
              <MotionBody as="div" duration={.6} delay={0.00} className="story-card-top">
                <span className="story-flavour-badge">{`0${i+1}`}</span>
                <span className="story-flavour-stock">50g pouch · 70g / 100g jars</span>
              </MotionBody>
              <MotionImage as="div" delay={.04} className="story-flavour-img-wrap">
                <img src={p.image} alt={p.flavour} />
              </MotionImage>
              <MotionBody as="h3" duration={.6} delay={.06}>{p.flavour}</MotionBody>
              <MotionBody as="p" duration={.6} delay={.12} className="story-flavour-tagline">{p.tagline}</MotionBody>
              <MotionBody as="div" duration={.6} delay={.18} className="story-flavour-bottom">
                <span>{p.note}</span>
                <span className="story-flavour-arrow"><Icon icon={ArrowUpRight01Icon} size={16}/></span>
              </MotionBody>
            </Link>
          </MotionCard>
        ))}
      </div>
    </section>

    {/* 5. Final CTA Banner */}
    <section className="story-cta-section wrap">
      <MotionCard as="div" className="story-cta-box" delay={0.1} hoverLift={false}>
        <MotionImage as="div" delay={.06} className="story-cta-image">
          <img src="/images/chaska-tabletop-lifestyle.jpg" alt="CHASKA tabletop spread" />
        </MotionImage>
        <div className="story-cta-content">
          <MotionPill as="p" className="eyebrow">READY FOR THE CRUNCH?</MotionPill>
          <MotionHeading as="h2" delay={0.06}>Your snack drawer deserves an upgrade.</MotionHeading>
          <MotionBody as="p" delay={0.12}>Find your favourite flavour or bundle all four in our Value Packs with free shipping above ₹499.</MotionBody>
          <div className="story-cta-actions">
            <MotionButton as="div" delay={0.18}>
              <Link className="button button-yellow" to="/collections">
                Shop Collections <Icon icon={ArrowRight02Icon}/>
              </Link>
            </MotionButton>
            <MotionButton as="div" delay={0.24}>
              <Link className="button button-outline-ivory cta-dome cta-dome-light" to="/b2b">
                Corporate &amp; Gifting <Icon icon={GiftIcon}/>
              </Link>
            </MotionButton>
          </div>
        </div>
      </MotionCard>
    </section>
  </main>;
}

function scrollCardIntoView(el, reduce) {
  if (!el) return;
  const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 80;
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
}

function Business(){
  const [tier, setTier] = useState('50-200');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const formCardRef = useRef(null);
  const reduce = useReducedMotion();

  const tierInfo = {
    '50-200': { discount: '15% Volume Savings', turnaround: '2–3 Business Days', sample: 'Complimentary Tasting Pack upon request', ideal: 'Team milestones, client appreciations & department desks' },
    '201-500': { discount: '22% Volume Savings', turnaround: '3–4 Business Days', sample: 'Free Sample Kit + Custom sleeve digital mockup', ideal: 'Corporate offsites, festival gifting & co-working cafes' },
    '501-1000': { discount: '28% Volume Savings', turnaround: '4–6 Business Days', sample: 'Full Tasting Hamper + Custom branded band/card', ideal: 'Annual summits, pan-India employee welcome drops' },
    '1000+': { discount: 'Custom Enterprise Tier', turnaround: 'Scheduled Batch Roasting', sample: 'Full bespoke prototyping & account manager', ideal: 'National retail chains, airline/hotel amenities & large events' }
  };

  const solutions = [
    { icon: GiftIcon, title: 'Corporate Gifting & Hampers', desc: 'Curated premium boxes for Diwalis, client welcome kits, new hire onboarding, and festive celebration packages.', tag: 'Popular for HR & Marketing' },
    { icon: ComputerIcon, title: 'Office Pantries & Co-working', desc: 'Weekly or monthly pantry restocks with air-roasted healthy crunch that keeps tech teams alert and energized.', tag: 'Recurring Subscriptions' },
    { icon: Coffee01Icon, title: 'Cafes, Bars & Taprooms', desc: 'Savoury bar snacks that pair naturally with craft beers, coffees, and mocktails. High-margin counter impulse buy.', tag: 'Hospitality Favourite' },
    { icon: Calendar03Icon, title: 'Weddings & Celebrations', desc: 'Chic room hamper bags, mehendi giveaways, and midnight munchie snack stations for memorable celebrations.', tag: 'Custom Packaging' },
    { icon: Store01Icon, title: 'Retail & Gourmet Stores', desc: 'Eye-catching standup pouches with high aesthetic shelf appeal and proven repeat-purchase velocities.', tag: 'Direct Wholesale' },
    { icon: Package01Icon, title: 'Multi-Address Drop Shipping', desc: 'We dispatch individual gift packages straight to hundreds of remote employee home addresses nationwide.', tag: 'PAN-India 19,000+ Pin codes' }
  ];

  const b2bFaqs = [
    [
      'What is the minimum order quantity (MOQ)?',
      'Our wholesale pricing starts at just 50 units for standard flavour assortments. For custom-branded packaging sleeves, personalized gift cards, or bespoke hampers, our MOQ is 100 units.'
    ],
    [
      'Can we request sample packs before finalizing?',
      'Absolutely! We send complimentary tasting sample kits featuring all 4 flavours to verified corporate emails and HR / procurement managers within 48 hours.'
    ],
    [
      'Can we ship to multiple remote employee home addresses?',
      'Yes! Provide us a simple address spreadsheet, and our logistics team handles end-to-end individual door delivery with live tracking to over 19,000 pin codes across India.'
    ],
    [
      'Do you provide GST invoices for Input Tax Credit?',
      'Yes, every corporate order receives an official GST-compliant tax invoice showing your company legal name and GSTIN, enabling 100% eligible Input Tax Credit (ITC).'
    ],
    [
      'Can we customize flavours and include bespoke company branding?',
      'Yes! You can curate custom assortments across Cheddar Cheese, Jalapeño, Chocolate, and Mint Pudhina. We also design custom co-branded sleeve wraps, branded ribbon seals, and personalized insert message cards.'
    ],
    [
      'What are your production lead times and payment terms?',
      'Standard wholesale orders dispatch in 2–4 business days. Custom-branded sleeve runs require 5–7 business days. We accept NEFT/RTGS wire transfers, corporate cards, and UPI, and provide formal purchase orders and proforma invoices.'
    ]
  ];

  return <main className="b2b-page">
    {/* 1. Hero */}
    <section className="b2b-hero">
      <div className="wrap">
        <MotionPill as="div" className="story-eyebrow-pill b2b-pill" delay={0.06}>
          <span className="story-pill-dot" />
          <span>CORPORATE &amp; WHOLESALE</span>
        </MotionPill>
        <MotionHeading as="h1" delay={0.1}>Elevate Your Team &amp; Client Gifting.</MotionHeading>
        <MotionBody as="p" className="b2b-hero-lead" delay={0.16}>
          Trade greasy potato chips and sugar bombs for gourmet artisan roasted makhana. Curated corporate hampers, pantry subscriptions, and custom co-branded snack kits.
        </MotionBody>
        
        {/* Trust Badges */}
        <MotionPill as="div" className="b2b-trust-ribbon" delay={0.22}>
          <MotionBody as="div" duration={.6} delay={0.00} className="b2b-trust-item"><Icon icon={DeliveryTruck01Icon} size={18}/><span>PAN-India Door Delivery</span></MotionBody>
          <MotionBody as="div" duration={.6} delay={0.06} className="b2b-trust-item"><Icon icon={PackageCheckIcon} size={18}/><span>Custom Sleeves &amp; Branding</span></MotionBody>
          <MotionBody as="div" duration={.6} delay={0.12} className="b2b-trust-item"><Icon icon={CheckmarkCircle02Icon} size={18}/><span>GST Invoices Provided</span></MotionBody>
          <MotionBody as="div" duration={.6} delay={0.18} className="b2b-trust-item"><Icon icon={Clock01Icon} size={18}/><span>Fast 2–4 Day Turnaround</span></MotionBody>
        </MotionPill>

        <div className="b2b-hero-actions">
          <MotionButton as="div" delay={0.28}>
            <a className="button button-yellow" href="#b2b-form">Request Instant B2B Quote <Icon icon={ArrowRight02Icon}/></a>
          </MotionButton>
          <MotionButton as="div" delay={0.34}>
            <a className="b2b-email-link" href="mailto:snackchaska@gmail.com?subject=CHASKA%20B2B%20Corporate%20Inquiry">
              <Icon icon={Mail01Icon}/> Email the B2B Desk
            </a>
          </MotionButton>
        </div>
      </div>
    </section>

    {/* 2. Solutions Grid */}
    <section className="section wrap">
      <SectionHeading 
        eyebrow="WHERE CHASKA SHINES" 
        title="Tailored Snacking for Every Occasion" 
        description="Whether you're treating 50 clients or stocking 10 regional offices, we craft the ideal flavour assortment."
      />
      <div className="b2b-solutions-grid">
        {solutions.map((item, idx) => (
          <MotionCard as="article" className="b2b-solution-card" delay={(idx % 6) * 0.08} key={idx} hoverLift={true}>
            <MotionBody as="div" duration={.6} delay={0.00} className="b2b-solution-icon"><Icon icon={item.icon} size={26}/></MotionBody>
            <MotionPill as="span" className="b2b-solution-tag" delay={0.1 + (idx % 6) * 0.04}>{item.tag}</MotionPill>
            <MotionBody as="h3" duration={.6} delay={.06}>{item.title}</MotionBody>
            <MotionBody as="p" duration={.6} delay={.12}>{item.desc}</MotionBody>
          </MotionCard>
        ))}
      </div>
    </section>

    {/* 3. Interactive Volume Estimator */}
    <section className="b2b-tier-section wrap">
      <MotionCard as="div" className="b2b-tier-card" delay={0.1} hoverLift={false}>
        <div className="b2b-tier-header">
          <div>
            <MotionPill as="p" className="eyebrow">VOLUME CALCULATOR</MotionPill>
            <MotionHeading as="h2" delay={0.06}>Select Your Estimated Quantity</MotionHeading>
            <MotionBody as="p" delay={0.12}>Explore volume brackets, delivery speed, and sample availability.</MotionBody>
          </div>
          <MotionPill as="span" className="b2b-badge-live" delay={0.15}>Live Estimates</MotionPill>
        </div>

        <div className="b2b-tier-buttons">
          {['50-200', '201-500', '501-1000', '1000+'].map(key => (
            <motion.button 
              type="button"
              key={key} 
              className={`b2b-tier-btn${tier === key ? ' active' : ''}`}
              onClick={() => setTier(key)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              <strong>{key} units</strong>
              <span>{tierInfo[key].discount}</span>
            </motion.button>
          ))}
        </div>

        <div className="b2b-tier-details">
          <MotionBody as="div" duration={.6} delay={0.00} className="tier-detail-col">
            <span className="detail-label">Discount &amp; Savings</span>
            <strong>{tierInfo[tier].discount}</strong>
          </MotionBody>
          <MotionBody as="div" duration={.6} delay={0.06} className="tier-detail-col">
            <span className="detail-label">Typical Turnaround</span>
            <strong>{tierInfo[tier].turnaround}</strong>
          </MotionBody>
          <MotionBody as="div" duration={.6} delay={0.12} className="tier-detail-col">
            <span className="detail-label">Sample Policy</span>
            <strong>{tierInfo[tier].sample}</strong>
          </MotionBody>
          <MotionBody as="div" duration={.6} delay={0.18} className="tier-detail-col">
            <span className="detail-label">Recommended For</span>
            <MotionBody as="p" duration={.6} delay={.12}>{tierInfo[tier].ideal}</MotionBody>
          </MotionBody>
        </div>
      </MotionCard>
    </section>

    {/* 4. Form Section */}
    <section className="b2b-form-section" id="b2b-form">
      <div className="wrap b2b-form-layout">
        <MotionBody as="div" className="b2b-form-left" delay={0.1}>
          <MotionBody as="div" duration={.6} delay={0.00} className="b2b-concierge-badge">
            <span className="b2b-badge-dot" />
            <span>DIRECT B2B CONCIERGE</span>
          </MotionBody>
          <MotionHeading as="h2" delay={0.06}>Let's talk crunch &amp; numbers.</MotionHeading>
          <MotionBody as="p" duration={.6} delay={.12} className="b2b-left-lead">
            Tell us about your team size, deadline, and gifting intent. We prepare customized rate cards and dispatch tasting kits promptly.
          </MotionBody>
          <MotionBody as="div" duration={.6} delay={0.00} className="b2b-perks-list">
            <div><Icon icon={CheckmarkCircle02Icon} size={18}/><span>Dedicated Corporate Account Manager</span></div>
            <div><Icon icon={CheckmarkCircle02Icon} size={18}/><span>Fresh batch guarantee roasted upon order confirmation</span></div>
            <div><Icon icon={CheckmarkCircle02Icon} size={18}/><span>Custom sticker branding and handwritten greeting cards</span></div>
            <div><Icon icon={CheckmarkCircle02Icon} size={18}/><span>Direct Concierge Email &amp; WhatsApp: snackchaska@gmail.com</span></div>
          </MotionBody>
        </MotionBody>

        <MotionCard as="div" ref={formCardRef} className="b2b-form-card" delay={0.15} hoverLift={false}>
          {submitted ? (
            <div className="b2b-success-state">
              <div className="success-icon-wrap"><Icon icon={CheckmarkCircle02Icon} size={48}/></div>
              <MotionBody as="h3" duration={.6} delay={.06}>Inquiry Prepared Successfully!</MotionBody>
              <MotionBody as="p" duration={.6} delay={.12}>Your email client has opened with your corporate details. Our B2B team typically responds with full rate cards within 4 business hours.</MotionBody>
              <button type="button" className="button button-navy cta-dome" onClick={() => setSubmitted(false)}>Submit Another Inquiry</button>
            </div>
          ) : (
            <form className="b2b-actual-form" onSubmit={e => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              const body = `CHASKA B2B Inquiry:\n\nName: ${d.get('name')}\nCompany: ${d.get('company')}\nWork Email: ${d.get('email')}\nPhone/WhatsApp: ${d.get('phone')}\nRequirement: ${d.get('category')}\nEstimated Quantity: ${d.get('quantity')}\nFlavours: ${d.get('flavours') || 'Assorted'}\nDeadline / Notes: ${d.get('notes')}`;
              window.location.href = `mailto:snackchaska@gmail.com?subject=${encodeURIComponent('CHASKA Corporate Gifting Enquiry - ' + d.get('company'))}&body=${encodeURIComponent(body)}`;
              setSubmitted(true);
              requestAnimationFrame(() => scrollCardIntoView(formCardRef.current, reduce));
            }}>
              <MotionBody as="div" duration={.6} delay={0.00} className="b2b-form-header">
                <MotionBody as="h3" duration={.6} delay={.06}>Request Wholesale Rate Card</MotionBody>
                <MotionBody as="p" duration={.6} delay={.12}>Fill out your details below to receive corporate pricing and tasting sample kits.</MotionBody>
              </MotionBody>

              <MotionBody as="div" duration={.6} delay={0.00} className="form-grid-2">
                <MotionBody as="div" duration={.6} delay={0.00} className="form-field">
                  <label htmlFor="b2b-name">Full Name *</label>
                  <input id="b2b-name" required name="name" placeholder="Priya Sharma" />
                </MotionBody>
                <MotionBody as="div" duration={.6} delay={0.06} className="form-field">
                  <label htmlFor="b2b-company">Company / Organization *</label>
                  <input id="b2b-company" required name="company" placeholder="Acme Corp India" />
                </MotionBody>
              </MotionBody>

              <MotionBody as="div" duration={.6} delay={0.06} className="form-grid-2">
                <MotionBody as="div" duration={.6} delay={0.12} className="form-field">
                  <label htmlFor="b2b-email">Work Email *</label>
                  <input id="b2b-email" required name="email" type="email" placeholder="priya@acme.com" />
                </MotionBody>
                <MotionBody as="div" duration={.6} delay={0.18} className="form-field">
                  <label htmlFor="b2b-phone">Phone / WhatsApp *</label>
                  <input id="b2b-phone" required name="phone" type="tel" placeholder="+91 98765 43210" />
                </MotionBody>
              </MotionBody>

              <MotionBody as="div" duration={.6} delay={0.12} className="form-grid-2">
                <MotionBody as="div" duration={.6} delay={0.18} className="form-field">
                  <label htmlFor="b2b-category">Requirement Type</label>
                  <select id="b2b-category" name="category">
                    <option>Corporate Festive Gifting</option>
                    <option>Employee Welcome / Onboarding Kits</option>
                    <option>Office Pantry Recurring Supplies</option>
                    <option>Events, Weddings &amp; Conferences</option>
                    <option>Café / Taproom / Retail Wholesale</option>
                    <option>Other Custom Requirement</option>
                  </select>
                </MotionBody>
                <MotionBody as="div" duration={.6} delay={0.18} className="form-field">
                  <label htmlFor="b2b-quantity">Estimated Quantity</label>
                  <select id="b2b-quantity" name="quantity" value={tier} onChange={e => setTier(e.target.value)}>
                    <option value="50-200">50–200 packs (15% Savings)</option>
                    <option value="201-500">201–500 packs (22% Savings)</option>
                    <option value="501-1000">501–1,000 packs (28% Savings)</option>
                    <option value="1000+">1,000+ packs (Custom Enterprise)</option>
                  </select>
                </MotionBody>
              </MotionBody>

              <MotionBody as="div" duration={.6} delay={0.18} className="form-field">
                <label htmlFor="b2b-flavours">Flavour Preference</label>
                <input id="b2b-flavours" name="flavours" placeholder="e.g. Assorted 4 flavours, or specify" />
              </MotionBody>

              <MotionBody as="div" duration={.6} delay={0.18} className="form-field">
                <label htmlFor="b2b-notes">Delivery Timeline &amp; Notes</label>
                <textarea id="b2b-notes" name="notes" rows="3" placeholder="Target delivery date, multi-address shipping needs, or custom branding requirements..." />
              </MotionBody>

              <MotionButton as="button" delay={.18} whileTap={{ scale: 0.95 }} className="button button-yellow form-submit-btn" type="submit">
                Prepare B2B Quote &amp; Email Us <Icon icon={ArrowRight02Icon}/>
              </MotionButton>
              <MotionBody as="p" duration={.6} delay={.12} className="b2b-form-footnote">We respect your privacy. No spam — only prompt quotes and tasting kits.</MotionBody>
            </form>
          )}
        </MotionCard>
      </div>
    </section>

    {/* 5. B2B FAQ */}
    <section className="b2b-faq-section wrap" id="b2b-faq">
      <div className="b2b-faq-header">
        <MotionPill as="div" className="story-eyebrow-pill b2b-pill" delay={0.06}>
          <span className="story-pill-dot" />
          <span>FREQUENTLY ASKED QUESTIONS</span>
        </MotionPill>
        <MotionHeading as="h2" className="b2b-faq-title" delay={0.1}>Wholesale &amp; Gifting <span className="b2b-faq-title-acronym">FAQs</span></MotionHeading>
        <MotionBody as="p" className="b2b-faq-sub" delay={0.16}>
          Everything you need to know about order tiers, custom sleeves, nationwide remote delivery, and sample kits.
        </MotionBody>
      </div>

      <div className="b2b-faq-list">
        {b2bFaqs.map(([q, a], idx) => {
          const isOpen = openFaq === idx;
          return (
            <motion.div 
              className={`b2b-faq-card${isOpen ? ' open' : ''}`}
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (idx % 5) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              key={idx}
            >
              <button 
                type="button" 
                className="b2b-faq-trigger"
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                aria-expanded={isOpen}
              >
                <div className="b2b-faq-q">
                  <span className="b2b-faq-num">{`0${idx + 1}`}</span>
                  <span className="b2b-faq-qtext">{q}</span>
                </div>
                <span className="b2b-faq-icon disclosure-icon" aria-hidden="true">
                  <Icon icon={PlusSignIcon} size={18}/>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div 
                    className="b2b-faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: 'auto', 
                      opacity: 1,
                      transition: reduce ? { duration: 0 } : {
                        height: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
                        opacity: { duration: 0.24, delay: 0.03, ease: [0.32, 0.72, 0, 1] }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: reduce ? { duration: 0 } : {
                        height: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
                        opacity: { duration: 0.18, ease: [0.32, 0.72, 0, 1] }
                      }
                    }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="b2b-faq-answer-inner">
                      <MotionBody as="p" duration={.6} delay={.12}>{a}</MotionBody>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <MotionCard as="div" className="b2b-faq-footer-card" delay={0.15} hoverLift={false}>
        <MotionBody as="div" duration={.6} delay={0.00} className="b2b-faq-footer-content">
          <div className="b2b-footer-icon"><Icon icon={BubbleChatQuestionIcon} size={26}/></div>
          <div>
            <MotionBody as="h4" duration={.6} delay={.06}>Have a unique corporate requirement?</MotionBody>
            <MotionBody as="p" duration={.6} delay={.12}>We build tailored hampers, custom pantry plans, and co-branded packaging with fast turnaround.</MotionBody>
          </div>
        </MotionBody>
        <motion.a whileTap={{ scale: 0.95 }} className="button button-navy cta-dome" href="mailto:snackchaska@gmail.com?subject=Custom%20B2B%20Corporate%20Inquiry">
          Chat With Corporate Team <Icon icon={ArrowRight02Icon} size={15}/>
        </motion.a>
      </MotionCard>
    </section>
  </main>;
}

function Faq(){
  const [term, setTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [openIndex, setOpenIndex] = useState(null);
  const reduce = useReducedMotion();

  const categories = ['ALL', 'PRODUCTS & INGREDIENTS', 'ORDERS & SHIPPING', 'QUALITY & STORAGE', 'B2B & BULK'];

  const filtered = ALL_FAQS.filter(item => {
    const matchesCat = activeCategory === 'ALL' || item.cat === activeCategory;
    const matchesTerm = !term || item.q.toLowerCase().includes(term.toLowerCase()) || item.a.toLowerCase().includes(term.toLowerCase());
    return matchesCat && matchesTerm;
  });

  return <main className="faq-page wrap narrow">
    <div className="page-intro faq-intro">
      <MotionPill as="div" className="story-eyebrow-pill" delay={0.06}>
        <span className="story-pill-dot" />
        <span>HELP &amp; KNOWLEDGE BASE</span>
      </MotionPill>
      <MotionHeading as="h1" delay={0.1}>Good questions.<br/>Crunchy answers.</MotionHeading>
      <MotionBody as="p" delay={0.16}>Everything you need to know about our ingredients, roasting craft, and order delivery.</MotionBody>

      {/* Live Search Bar */}
      <MotionCard as="div" className="faq-search-box" delay={0.2} hoverLift={false}>
        <Icon icon={Search01Icon} size={20} color="#17245b" style={{ flexShrink: 0 }} aria-hidden="true"/>
        <input 
          value={term}
          onChange={e => setTerm(e.target.value)}
          placeholder="Search FAQs..."
          aria-label="Search FAQs"
        />
        {term && (
          <motion.button 
            type="button"
            className="faq-search-clear" 
            style={{ flexShrink: 0 }}
            onClick={() => setTerm('')} 
            aria-label="Clear FAQ search"
            whileHover={{ scale: 1.15, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon icon={Cancel01Icon} size={16}/>
          </motion.button>
        )}
      </MotionCard>

      {/* Category Pills */}
      <motion.div 
        className="faq-category-pills"
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        {categories.map(cat => (
          <motion.button 
            key={cat} 
            className={`faq-pill${activeCategory === cat ? ' active' : ''}`}
            onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>
    </div>

    {/* FAQ Accordion List */}
    <div className="faq-results-list">
      {filtered.length ? (
        filtered.map((item, i) => {
          const isOpen = Boolean(term) || openIndex === i;
          return (
            <motion.div 
              className={`faq-card-item${isOpen ? ' open' : ''}`}
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              key={i}
            >
              <button 
                type="button" 
                className="faq-card-trigger"
                onClick={() => setOpenIndex(isOpen && !term ? null : i)}
                aria-expanded={isOpen}
              >
                <div className="faq-card-q">
                  <span className="faq-badge-num">{String(i+1).padStart(2,'0')}</span>
                  <span>{item.q}</span>
                </div>
                <span className="faq-toggle-icon disclosure-icon" aria-hidden="true">
                  <Icon icon={PlusSignIcon} size={18}/>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div 
                    className="faq-card-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: 'auto', 
                      opacity: 1,
                      transition: reduce ? { duration: 0 } : {
                        height: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
                        opacity: { duration: 0.24, delay: 0.03, ease: [0.32, 0.72, 0, 1] }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: reduce ? { duration: 0 } : {
                        height: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
                        opacity: { duration: 0.18, ease: [0.32, 0.72, 0, 1] }
                      }
                    }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="faq-card-answer-inner">
                      <MotionBody as="p" duration={.6} delay={.12}>{item.a}</MotionBody>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })
      ) : (
        <motion.div
          className="empty-state faq-empty"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon icon={BubbleChatQuestionIcon} size={42}/>
          <h3>No answers matched "{term}"</h3>
          <p>Try searching for words like "shipping", "vegan", "cheese", or "shelf life".</p>
          <motion.button 
            whileTap={{ scale: 0.95 }} 
            className="button button-navy cta-dome" 
            onClick={() => { setTerm(''); setActiveCategory('ALL'); }}
          >
            Reset FAQ Search
          </motion.button>
        </motion.div>
      )}
    </div>

    {/* Support Escalation */}
    <MotionCard as="div" className="faq-cta-card" delay={0.15} hoverLift={false}>
      <div className="faq-cta-left">
        <Icon icon={AiChat02Icon} size={32} color="#17245b"/>
        <div>
          <MotionBody as="h3" duration={.6} delay={.06}>Still have a question?</MotionBody>
          <MotionBody as="p" duration={.6} delay={.12}>Our Delhi-based customer care team is always happy to help.</MotionBody>
        </div>
      </div>
      <div className="faq-cta-buttons">
        <motion.div whileTap={{ scale: 0.95 }}>
          <Link className="button button-navy cta-dome" to="/contact">Contact Support <Icon icon={ArrowRight02Icon}/></Link>
        </motion.div>
        <motion.a 
        whileTap={{ scale: 0.95 }} 
          className="button button-outline-navy cta-dome cta-dome-light" 
          href="mailto:snackchaska@gmail.com"
        >
          Email Us
        </motion.a>
      </div>
    </MotionCard>
  </main>;
}

function Contact(){
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const formPanelRef = useRef(null);
  const formRef = useRef(null);
  const reduce = useReducedMotion();

  const clearError = field => {
    setErrors(prev => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  return <main className="page-wrap wrap contact-page">
    <div className="contact-hero-header">
      <MotionPill as="div" className="story-eyebrow-pill" delay={0.06}>
        <span className="story-pill-dot" />
        <span>SAY HELLO</span>
      </MotionPill>
      <MotionHeading as="h1" delay={0.1}>Let's talk chaska.</MotionHeading>
      <MotionBody as="p" delay={0.16}>Questions about an order, new flavour ideas, B2B wholesale, or just want to tell us about your crunch craving? We're listening.</MotionBody>
    </div>

    <div className="contact-layout-grid">
      {/* Channels Info */}
      <div className="contact-info-panel">
        <MotionCard as="div" className="contact-channel-card" delay={0.08} hoverLift={true}>
          <MotionBody as="div" duration={.6} delay={0.00} className="channel-icon"><Icon icon={Mail01Icon} size={22}/></MotionBody>
          <div>
            <MotionBody as="h4" duration={.6} delay={.06}>Customer Support</MotionBody>
            <a href="mailto:snackchaska@gmail.com">snackchaska@gmail.com</a>
            <MotionBody as="p" duration={.6} delay={.12}>For orders, delivery tracking, and returns.</MotionBody>
          </div>
        </MotionCard>

        <MotionCard as="div" className="contact-channel-card" delay={0.14} hoverLift={true}>
          <MotionBody as="div" duration={.6} delay={0.06} className="channel-icon"><Icon icon={GiftIcon} size={22}/></MotionBody>
          <div>
            <MotionBody as="h4" duration={.6} delay={.06}>Corporate Gifting &amp; Wholesale</MotionBody>
            <Link to="/b2b#b2b-form">B2B Desk &middot; Request Quote <Icon icon={ArrowRight02Icon} size={15}/></Link>
            <MotionBody as="p" duration={.6} delay={.12}>Bulk orders, wedding hampers, and office supplies &mdash; or email snackchaska@gmail.com.</MotionBody>
          </div>
        </MotionCard>

        <MotionCard as="div" className="contact-channel-card" delay={0.2} hoverLift={true}>
          <MotionBody as="div" duration={.6} delay={0.12} className="channel-icon"><Icon icon={Clock01Icon} size={22}/></MotionBody>
          <div>
            <MotionBody as="h4" duration={.6} delay={.06}>Fast Response Promise</MotionBody>
            <strong>Within 4 business hours</strong>
            <MotionBody as="p" duration={.6} delay={.12}>Mon &ndash; Sat, 10:00 AM &ndash; 7:00 PM IST.</MotionBody>
          </div>
        </MotionCard>

        <MotionCard as="div" className="contact-channel-card" delay={0.26} hoverLift={true}>
          <MotionBody as="div" duration={.6} delay={0.18} className="channel-icon"><Icon icon={Location01Icon} size={22}/></MotionBody>
          <div>
            <MotionBody as="h4" duration={.6} delay={.06}>Roasting Hub &amp; Fulfillment</MotionBody>
            <address>CHASKA Snacks, Noida &amp; New Delhi, India</address>
            <MotionBody as="p" duration={.6} delay={.12}>Dispatched fresh daily across 19,000+ PIN codes.</MotionBody>
          </div>
        </MotionCard>
      </div>

      {/* Form */}
      <MotionCard as="div" ref={formPanelRef} className="contact-form-panel" delay={0.2} hoverLift={false}>
        {submitted ? (
          <div className="contact-success-card">
            <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }} className="success-icon-wrap"><Icon icon={CheckmarkCircle02Icon} size={48}/></motion.div>
            <MotionBody as="h3" duration={.6} delay={.06}>Email Prepared!</MotionBody>
            <MotionBody as="p" duration={.6} delay={.12}>Your message has been organized in your email client. Simply click Send, and our team will get back to you promptly.</MotionBody>
            <MotionButton as="button" type="button" delay={.18} whileTap={{ scale: 0.95 }} className="button button-navy cta-dome" onClick={() => setSubmitted(false)}>Send Another Message</MotionButton>
          </div>
        ) : (
          <form ref={formRef} noValidate className="contact-actual-form" onSubmit={e => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const nameVal = (d.get('name') || '').toString().trim();
            const emailVal = (d.get('email') || '').toString().trim();
            const messageVal = (d.get('message') || '').toString().trim();
            const nextErrors = {};
            if (!nameVal) nextErrors.name = 'Please enter your name.';
            if (!emailVal) nextErrors.email = 'Please enter your email address.';
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) nextErrors.email = 'Please enter a valid email address.';
            if (!messageVal) nextErrors.message = 'Please enter a message.';
            if (Object.keys(nextErrors).length > 0) {
              setErrors(nextErrors);
              const firstKey = ['name', 'email', 'message'].find(k => nextErrors[k]);
              const firstEl = firstKey ? formRef.current?.querySelector(`[name="${firstKey}"]`) : null;
              firstEl?.focus();
              return;
            }
            setErrors({});
            const subject = `CHASKA [${d.get('subject')}] Inquiry from ${nameVal}`;
            const body = `Name: ${nameVal}\nEmail: ${emailVal}\nPhone: ${d.get('phone') || 'N/A'}\nSubject: ${d.get('subject')}\nOrder ID: ${d.get('orderId') || 'N/A'}\n\nMessage:\n${messageVal}`;
            window.location.href = `mailto:snackchaska@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            setSubmitted(true);
            requestAnimationFrame(() => scrollCardIntoView(formPanelRef.current, reduce));
          }}>
            <MotionBody as="h3" duration={.6} delay={.06}>Send Us a Message</MotionBody>
            <MotionBody as="p" duration={.6} delay={.12} className="form-subtext">Fill in the details and we'll reply to your inbox.</MotionBody>
            
            <MotionBody as="div" duration={.6} delay={0.00} className="form-grid-2">
              <MotionBody as="label" duration={.6} delay={.08}>
                Your Name *
                <input
                  required
                  name="name"
                  placeholder="Aarav Mehta"
                  className={errors.name ? 'contact-field-error' : undefined}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  onChange={() => clearError('name')}
                />
                {errors.name && <span id="contact-name-error" className="form-error-msg" role="alert">{errors.name}</span>}
              </MotionBody>
              <MotionBody as="label" duration={.6} delay={.08}>
                Your Email *
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="aarav@example.com"
                  className={errors.email ? 'contact-field-error' : undefined}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  onChange={() => clearError('email')}
                />
                {errors.email && <span id="contact-email-error" className="form-error-msg" role="alert">{errors.email}</span>}
              </MotionBody>
            </MotionBody>

            <MotionBody as="div" duration={.6} delay={0.06} className="form-grid-2">
              <MotionBody as="label" duration={.6} delay={.08}>Topic
                <select name="subject">
                  <option>Order &amp; Delivery Tracking</option>
                  <option>Product &amp; Ingredients Inquiry</option>
                  <option>Corporate Gifting &amp; Bulk</option>
                  <option>Press, Collab &amp; Influencer</option>
                  <option>Flavour Suggestion / Feedback</option>
                </select>
              </MotionBody>
              <MotionBody as="label" duration={.6} delay={.08}>Order Number (Optional)<input name="orderId" placeholder="e.g. #CH1042" /></MotionBody>
            </MotionBody>

            <MotionBody as="label" duration={.6} delay={.08}>Message *
              <textarea
                required
                name="message"
                rows="5"
                placeholder="Tell us how we can help..."
                className={errors.message ? 'contact-field-error' : undefined}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={() => clearError('message')}
              />
              {errors.message && <span id="contact-message-error" className="form-error-msg" role="alert">{errors.message}</span>}
            </MotionBody>

            <MotionButton as="button" delay={.18} whileTap={{ scale: 0.96 }} className="button button-navy cta-dome" type="submit">
              Prepare Email <Icon icon={ArrowRight02Icon}/>
            </MotionButton>
            <MotionBody as="p" duration={.6} delay={.12} className="contact-muted">Clicking button opens your email app with your message ready to send.</MotionBody>
          </form>
        )}
      </MotionCard>
    </div>
  </main>;
}

function Policy({kind}){
  const introReady = useContext(IntroReadyContext);
  const reduce = useReducedMotion();
  const p = policies[kind] || policies.shipping;
  const policyKeys = [
    { key: 'shipping', label: 'Shipping Policy' },
    { key: 'returns', label: 'Returns & Refunds' },
    { key: 'privacy', label: 'Privacy Policy' },
    { key: 'terms', label: 'Terms of Service' }
  ];

  const highlights = {
    shipping: [
      { title: 'Free Shipping', desc: 'On all orders above ₹499 across India' },
      { title: '24h Dispatch', desc: 'Direct from our fresh roasting hubs' },
      { title: 'Live Tracking', desc: 'Real-time SMS & WhatsApp courier updates' }
    ],
    returns: [
      { title: 'Crunch Guarantee', desc: '100% fresh, crisp makhana or instant replacement' },
      { title: '48h Window', desc: 'Report any damaged or unsealed pack' },
      { title: 'Fast Refunds', desc: 'Credited in 3–5 business days to original payment method' }
    ],
    privacy: [
      { title: 'Never Sold', desc: 'We never rent or sell your personal information' },
      { title: 'Local Bag Storage', desc: 'Your bag is saved locally on your device' },
      { title: 'Zero Card Storing', desc: 'Payment details handled exclusively via certified gateways' }
    ],
    terms: [
      { title: 'Direct Authenticity', desc: 'Official artisan roasted product specifications' },
      { title: 'Transparent Pricing', desc: 'All taxes included with clear checkout breakdown' },
      { title: 'Protected Recipes', desc: 'Exclusive intellectual property of CHASKA' }
    ]
  };

  return <main className="page-wrap wrap narrow policy-page">
    {/* Top Navigation Tabs */}
    <motion.div 
      className="policy-nav-tabs"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
    >
      {policyKeys.map(item => (
        <motion.div key={item.key} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to={`/policies/${item.key}`} 
            className={`policy-nav-tab${kind === item.key ? ' active' : ''}`}
          >
            {item.label}
          </Link>
        </motion.div>
      ))}
    </motion.div>

    <div className="page-intro policy-header">
      <MotionPill as="p" className="eyebrow">CHASKA / POLICIES &amp; TERMS</MotionPill>
      <MotionHeading as="h1" delay={0.08}>{p.title}</MotionHeading>
      <MotionPill as="div" className="policy-meta-pill" delay={0.14}>
        <Icon icon={Clock01Icon} size={14}/>
        <span>Last updated: {p.updated}</span>
      </MotionPill>
      {p.intro && <MotionBody as="p" className="policy-intro-lead" delay={0.2}>{p.intro}</MotionBody>}
    </div>

    {/* Key Takeaways Box */}
    {highlights[kind] && (
      <MotionCard as="div" className="policy-highlights-box" delay={0.15} hoverLift={false}>
        <MotionBody as="h4" duration={.6} delay={.06}>Key Takeaways at a Glance</MotionBody>
        <div className="policy-highlights-grid">
          {highlights[kind].map((h, i) => (
            <motion.div 
              key={i} 
              className="highlight-pill"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={introReady ? (reduce ? { opacity: 1 } : { opacity: 1, y: 0 }) : undefined}
              viewport={{ once: true, amount: 0.2 }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
            >
              <Icon icon={CheckmarkCircle02Icon} size={16}/>
              <div>
                <strong>{h.title}</strong>
                <span>{h.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </MotionCard>
    )}

    {/* Section Clauses */}
    <div className="policy-sections-container">
      {p.sections.map(([title, body], i) => (
        <MotionCard 
          as="article" 
          className="policy-clause-card" 
          key={title} 
          delay={0.07 * (i % 4)} 
          hoverLift={true}
        >
          <MotionBody as="div" duration={.6} delay={0.00} className="clause-number">{String(i+1).padStart(2,'0')}</MotionBody>
          <div className="clause-content">
            <MotionBody as="h2" duration={.6} delay={.06}>{title}</MotionBody>
            <MotionBody as="p" duration={.6} delay={.12}>{body}</MotionBody>
          </div>
        </MotionCard>
      ))}
    </div>

    <MotionCard as="div" className="policy-footer-card" delay={0.15} hoverLift={false}>
      <div>
        <MotionBody as="h3" duration={.6} delay={.06}>Need clarification on our policies?</MotionBody>
        <MotionBody as="p" duration={.6} delay={.12}>Feel free to reach out to our team at <a href="mailto:snackchaska@gmail.com">snackchaska@gmail.com</a> anytime.</MotionBody>
      </div>
      <MotionButton as="div">
        <Link className="button button-navy cta-dome" to="/contact">Contact Support <Icon icon={ArrowRight02Icon}/></Link>
      </MotionButton>
    </MotionCard>
  </main>;
}

function NotFound(){
  return <main className="not-found-page wrap">
    <MotionCard as="div" className="not-found-container" delay={0.1} hoverLift={false}>
      <MotionPill as="div" className="not-found-badge" delay={0.06}>
        <span className="error-code">404</span>
        <span className="error-pill">POUCH NOT FOUND</span>
      </MotionPill>
      <MotionHeading as="h1" delay={0.1}>Lost your chaska?</MotionHeading>
      <MotionBody as="p" className="not-found-copy" delay={0.16}>
        Looks like this pack was eaten clean or the link has wandered off. Don't worry—the crunch is still waiting for you.
      </MotionBody>

      {/* Flavour Recovery Pills */}
      <div className="not-found-flavour-recommendations">
        <MotionBody as="p" className="recommendations-label" delay={0.22}>Explore our 4 fresh-roasted flavours:</MotionBody>
        <div className="not-found-pills-row">
          {products.map((p, idx) => (
            <motion.div
              key={p.handle}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + idx * 0.06, duration: 0.4 }}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={`/products/${p.handle}`} className="not-found-flavour-pill" style={{'--pill-accent': p.accent}}>
                <span className="pill-dot"/>
                <span>{p.flavour}</span>
                <Icon icon={ArrowUpRight01Icon} size={14}/>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="not-found-actions">
        <MotionButton as="div" delay={0.35}>
          <Link className="button button-yellow" to="/">
            Back to Home <Icon icon={ArrowRight02Icon}/>
          </Link>
        </MotionButton>
        <MotionButton as="div" delay={0.4}>
          <Link className="button button-navy cta-dome" to="/collections">
            Shop All Makhana <Icon icon={ShoppingBag01Icon}/>
          </Link>
        </MotionButton>
      </div>
    </MotionCard>
  </main>;
}
function MainContent(){
  const reduce = useReducedMotion();
  const cart = useLocalCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [cartTopOffset,setCartTopOffset]=useState(0);
  const cartOpen=location.pathname==='/cart';
  const backgroundLocation=location.state?.backgroundLocation;
  const routeLocation=cartOpen?(backgroundLocation||{...location,pathname:'/',search:'',hash:'',state:null,key:'cart-home'}):location;
  const isHomeRoute = routeLocation.pathname === '/';
  const [introReady, setIntroReady] = useState(() => hasInitialLoaded || reduce || !isHomeRoute);

  useEffect(() => {
    applySeoToDom(cartOpen ? '/cart' : routeLocation.pathname);
  }, [routeLocation.pathname, cartOpen]);

  const openCart=()=>{
    if(!cartOpen)navigate('/cart',{state:{backgroundLocation:location}});
  };
  const closeCart=()=>{
    if(backgroundLocation)navigate(-1);
    else navigate('/',{replace:true});
  };
  const toggleCart=()=>cartOpen?closeCart():openCart();

  useLayoutEffect(()=>{
    if(!cartOpen)return;
    const header=document.querySelector('.site-header');
    const announcement=document.querySelector('.announcement');
    const updateOffset=()=>{
      setCartTopOffset(Math.max(0,Math.floor(header?.getBoundingClientRect().bottom||0)));
    };
    updateOffset();
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(updateOffset):null;
    if(ro){
      if(header)ro.observe(header);
      if(announcement)ro.observe(announcement);
    }
    window.addEventListener('scroll',updateOffset,{passive:true});
    window.addEventListener('resize',updateOffset,{passive:true});
    return ()=>{
      ro?.disconnect();
      window.removeEventListener('scroll',updateOffset);
      window.removeEventListener('resize',updateOffset);
    };
  },[cartOpen]);



  return (
    <IntroReadyContext.Provider value={introReady}>
      <Header
        cart={cart}
        cartOpen={cartOpen}
        onCart={toggleCart}
        onReveal={() => setIntroReady(true)}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={routeLocation.pathname}
          className="page-transition-wrap"
          inert={!introReady || cartOpen}
          initial={hasInitialLoaded ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={routeLocation}>
            <Route path="/" element={<Home cart={cart} onCart={openCart} />} />
            <Route path="/shop" element={<Navigate to="/collections" replace />} />
            <Route path="/collections" element={<Shop cart={cart} onCart={openCart} />} />
            <Route path="/collections/:handle" element={<Navigate to="/collections" replace />} />
            <Route path="/products/:handle" element={<ProductPage cart={cart} onCart={openCart} />} />
            <Route path="/product/:handle" element={<ProductPage cart={cart} onCart={openCart} />} />
            <Route path="/about" element={<Story />} />
            <Route path="/our-story" element={<Story />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/b2b" element={<Business />} />
            <Route path="/gift-hampers" element={<Navigate to="/collections" replace />} />
            <Route path="/diy-kits" element={<Navigate to="/collections" replace />} />
            <Route path="/build-box" element={<Navigate to="/collections" replace />} />
            <Route path="/build-your-box" element={<Navigate to="/collections" replace />} />
            {Object.keys(policies).map(kind => (
              <React.Fragment key={kind}>
                <Route path={`/policies/${kind}`} element={<Policy kind={kind} />} />
                <Route path={`/${kind}`} element={<Policy kind={kind} />} />
              </React.Fragment>
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <div style={{ display: 'contents' }} inert={!introReady || cartOpen}>
        <Footer />
      </div>
      <CartDrawer cart={cart} open={cartOpen} onClose={closeCart} topOffset={cartTopOffset} />
    </IntroReadyContext.Provider>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    const cameFromCart = previousPath.current === '/cart';
    previousPath.current = pathname;
    if (pathname === '/cart' || cameFromCart) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <MainContent />
      </BrowserRouter>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
