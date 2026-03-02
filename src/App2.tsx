// import {
//   Activity,
//   ArrowRight,
//   ArrowUpRight,
//   Award,
//   Building2,
//   CheckCircle2,
//   ChevronRight,
//   Dna,
//   FlaskConical,
//   Globe, HeartPulse,
//   Mail, MapPin,
//   Menu,
//   Microchip,
//   Pill,
//   ShieldCheck,
//   Target,
//   Users,
//   X
// } from 'lucide-react';
// import React, { useEffect, useState } from 'react';

// // --- DATA ---
// const PRODUCTS = [
//   { id: 1, name: 'NEOTOFAST', sub: 'Tofacitinib 5 mg', desc: 'Advanced Janus kinase (JAK) inhibitor for the treatment of rheumatoid arthritis and related inflammatory conditions.', category: 'Immunology', icon: <Activity className="w-6 h-6 text-[#1CA7A6]" /> },
//   { id: 2, name: 'OSISTY', sub: 'Bone Health Matrix', desc: 'Comprehensive formulation for bone density support, ensuring optimal calcium absorption and skeletal strength.', category: 'Orthopedics', icon: <Target className="w-6 h-6 text-[#1CA7A6]" /> },
//   { id: 3, name: 'NEOGENZ', sub: 'Cellular Rejuvenation', desc: 'Next-generation cellular health supplement designed to combat oxidative stress and support metabolic function.', category: 'Wellness & Anti-Aging', icon: <Dna className="w-6 h-6 text-[#1CA7A6]" /> },
//   { id: 4, name: 'STYFLEKS MR', sub: 'Muscle Relaxant Complex', desc: 'Targeted muscle relaxant with rapid onset action for acute musculoskeletal spasms and associated discomfort.', category: 'Pain Management', icon: <HeartPulse className="w-6 h-6 text-[#1CA7A6]" /> },
//   { id: 5, name: 'STYCOSYS', sub: 'Systemic Modulator', desc: 'Precision-engineered systemic formulation for complex metabolic regulation and homeostasis support.', category: 'Internal Medicine', icon: <Microchip className="w-6 h-6 text-[#1CA7A6]" /> },
//   { id: 6, name: 'FROZEL ICEROLL', sub: 'Topical Analgesic', desc: 'Innovative cryo-therapy roll-on for instant localized pain relief, reducing inflammation through targeted cooling.', category: 'Topical Pain Relief', icon: <Activity className="w-6 h-6 text-[#1CA7A6]" /> }
// ];

// const LEADERSHIP = [
//   { id: 1, name: 'Vrushali Randive', role: 'Director', bio: 'Driving the strategic vision of Stylos Healthcare with a focus on ethical growth and operational excellence.', quote: 'Our commitment is to integrity-led healthcare solutions that truly matter.', type: 'director' },
//   { id: 2, name: 'Pallavi Charhate', role: 'Director', bio: 'Championing innovation and quality assurance to ensure Stylos sets new benchmarks in the pharmaceutical sector.', quote: 'Quality is not an act, it is our core habit.', type: 'director' },
//   { id: 3, name: 'Madan Randive', role: 'CEO & Head of Marketing and Sales', bio: 'Leading global expansion and market penetration with over two decades of pharmaceutical sales expertise.', quote: 'Connecting breakthrough science with the patients who need it most.', type: 'executive' },
//   { id: 4, name: 'Sachin Charhate', role: 'CFO & Technical Director', bio: 'Overseeing financial strategy and technical operations, ensuring robust and compliant manufacturing processes.', quote: 'Precision in our operations translates to precision in our formulations.', type: 'executive' }
// ];

// const CORE_VALUES = [
//   { title: 'Quality', desc: 'Uncompromising standards in every formulation.', icon: <Award className="w-8 h-8 text-[#0B3C5D]" /> },
//   { title: 'Innovation', desc: 'Pioneering future-ready healthcare solutions.', icon: <FlaskConical className="w-8 h-8 text-[#0B3C5D]" /> },
//   { title: 'Integrity', desc: 'Ethical transparency in all our practices.', icon: <ShieldCheck className="w-8 h-8 text-[#0B3C5D]" /> },
//   { title: 'Customer Focus', desc: 'Patient-centric approaches to medicine.', icon: <HeartPulse className="w-8 h-8 text-[#0B3C5D]" /> },
//   { title: 'Collaboration', desc: 'Partnering for a healthier global tomorrow.', icon: <Globe className="w-8 h-8 text-[#0B3C5D]" /> }
// ];

// // --- COMPONENTS ---

// const Button = ({ children, variant = 'primary', className = '', onClick }: any) => {
//   const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ease-in-out cursor-pointer active:scale-95";
//   const variants: any = {
//     primary: "bg-[#0B3C5D] text-white hover:bg-[#082a42] hover:shadow-lg hover:shadow-[#0B3C5D]/20",
//     secondary: "bg-[#1CA7A6] text-white hover:bg-[#158584] hover:shadow-lg hover:shadow-[#1CA7A6]/20",
//     outline: "border-2 border-[#0B3C5D] text-[#0B3C5D] hover:bg-[#E6F4F8]",
//     white: "bg-white text-[#0B3C5D] hover:bg-gray-50 hover:shadow-xl"
//   };
//   return (
//     <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
//       {children}
//     </button>
//   );
// };

// const SectionHeading = ({ subtitle, title, centered = false }: any) => (
//   <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
//     <span className="text-[#1CA7A6] font-semibold tracking-wider uppercase text-sm mb-3 block">{subtitle}</span>
//     <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B3C5D] tracking-tight">{title}</h2>
//   </div>
// );

// // --- LAYOUT COMPONENTS ---

// const Navbar = ({ currentPath, setCurrentPath }: any) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navLinks = [
//     { name: 'Home', path: 'home' },
//     { name: 'About Us', path: 'about' },
//     { name: 'Products', path: 'products' },
//     { name: 'Quality & Innovation', path: 'quality' },
//     { name: 'Leadership', path: 'leadership' },
//     { name: 'Contact Us', path: 'contact' },
//   ];

//   const handleNav = (path: any) => {
//     setCurrentPath(path);
//     setIsOpen(false);
//     window.scrollTo(0, 0);
//   };

//   return (
//     <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-5'}`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <div className="flex items-center cursor-pointer group" onClick={() => handleNav('home')}>
//             <div className="w-10 h-10 bg-[#0B3C5D] rounded-xl flex items-center justify-center mr-3 group-hover:bg-[#1CA7A6] transition-colors">
//               <Activity className="text-white w-6 h-6" />
//             </div>
//             <div>
//               <h1 className="text-xl md:text-2xl font-bold text-[#0B3C5D] leading-none tracking-tight">Stylos Healthcare</h1>
//               <span className="text-[10px] md:text-xs text-[#1CA7A6] font-medium tracking-widest uppercase">Innovating a Healthier Tomorrow</span>
//             </div>
//           </div>

//           {/* Desktop Nav */}
//           <div className="hidden lg:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <button
//                 key={link.path}
//                 onClick={() => handleNav(link.path)}
//                 className={`text-sm font-medium transition-colors hover:text-[#1CA7A6] ${currentPath === link.path ? 'text-[#1CA7A6] border-b-2 border-[#1CA7A6]' : 'text-[#1F2937]'}`}
//               >
//                 {link.name}
//               </button>
//             ))}
//             <Button variant="primary" onClick={() => handleNav('contact')}>Enquire Now</Button>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div className="lg:hidden flex items-center">
//             <button onClick={() => setIsOpen(!isOpen)} className="text-[#0B3C5D] hover:text-[#1CA7A6] transition-colors">
//               {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Nav */}
//       <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
//         <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
//           {navLinks.map((link) => (
//             <button
//               key={link.path}
//               onClick={() => handleNav(link.path)}
//               className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${currentPath === link.path ? 'bg-[#E6F4F8] text-[#0B3C5D]' : 'text-[#1F2937] hover:bg-gray-50'}`}
//             >
//               {link.name}
//             </button>
//           ))}
//           <div className="pt-4 px-4">
//             <Button variant="primary" className="w-full" onClick={() => handleNav('contact')}>Enquire Now</Button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// const Footer = ({ setCurrentPath }: any) => (
//   <footer className="bg-[#0B3C5D] text-white pt-20 pb-10">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
//         <div>
//           <div className="flex items-center mb-6">
//             <div className="w-8 h-8 bg-[#1CA7A6] rounded-lg flex items-center justify-center mr-3">
//               <Activity className="text-white w-5 h-5" />
//             </div>
//             <h2 className="text-2xl font-bold tracking-tight">Stylos</h2>
//           </div>
//           <p className="text-blue-100/80 mb-6 text-sm leading-relaxed">
//             Innovating a Healthier Tomorrow. Setting new benchmarks for pharma websites in India—minimal, premium, science-driven, and trustworthy.
//           </p>
//           <div className="text-sm text-blue-100/60">
//             CIN: U46487PN2026PTC250780
//           </div>
//         </div>

//         <div>
//           <h3 className="text-lg font-semibold mb-6 border-b border-blue-800 pb-2 inline-block">Quick Links</h3>
//           <ul className="space-y-3">
//             {['Home', 'About Us', 'Products', 'Leadership', 'Contact Us'].map((item) => (
//               <li key={item}>
//                 <button
//                   onClick={() => { setCurrentPath(item.toLowerCase().split(' ')[0]); window.scrollTo(0, 0); }}
//                   className="text-blue-100/80 hover:text-[#1CA7A6] transition-colors text-sm flex items-center group"
//                 >
//                   <ChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0" />
//                   {item}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h3 className="text-lg font-semibold mb-6 border-b border-blue-800 pb-2 inline-block">Our Products</h3>
//           <ul className="space-y-3">
//             {['NEOTOFAST', 'OSISTY', 'NEOGENZ', 'STYFLEKS MR', 'STYCOSYS'].map((item) => (
//               <li key={item}>
//                 <button
//                   onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                   className="text-blue-100/80 hover:text-[#1CA7A6] transition-colors text-sm flex items-center group"
//                 >
//                   <ChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0" />
//                   {item}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <h3 className="text-lg font-semibold mb-6 border-b border-blue-800 pb-2 inline-block">Contact</h3>
//           <ul className="space-y-4">
//             <li className="flex items-start">
//               <MapPin className="w-5 h-5 text-[#1CA7A6] mr-3 mt-1 shrink-0" />
//               <span className="text-blue-100/80 text-sm leading-relaxed">Survey No. 105/1, Shop No. 19, Runal Gagarrial, Dehu, Pune – 412101</span>
//             </li>
//             <li className="flex items-center">
//               <Mail className="w-5 h-5 text-[#1CA7A6] mr-3 shrink-0" />
//               <span className="text-blue-100/80 text-sm">styloshealthcare@gmail.com</span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-blue-800/50 pt-8 flex flex-col md:flex-row justify-between items-center">
//         <p className="text-blue-100/60 text-sm mb-4 md:mb-0">
//           &copy; {new Date().getFullYear()} Stylos Healthcare Pvt. Ltd. All rights reserved.
//         </p>
//         <div className="flex space-x-6 text-sm text-blue-100/60">
//           <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
//           <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
//           <span className="cursor-pointer hover:text-white transition-colors">Medical Disclaimer</span>
//         </div>
//       </div>
//     </div>
//   </footer>
// );

// // --- PAGE COMPONENTS ---

// const HeroCarousel = ({ setCurrentPath }: any) => {
//   const [current, setCurrent] = useState(0);

//   const slides = [
//     {
//       title: "Innovating a Healthier Tomorrow",
//       desc: "Setting a new global standard in pharmaceutical excellence and patient care.",
//       bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       title: "Science-Driven. Integrity-Led.",
//       desc: "Our formulations are backed by rigorous research and uncompromising ethical standards.",
//       bgImage: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       title: "Trusted Healthcare Solutions",
//       desc: "Delivering precision in every formulation to enhance global health outcomes.",
//       bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
//     }
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//     }, 6000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   return (
//     <div className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#0B3C5D]">
//       {slides.map((slide, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
//         >
//           <div className="absolute inset-0 bg-black/40 z-10"></div>
//           <div className="absolute inset-0 bg-gradient-to-r from-[#0B3C5D]/90 to-transparent z-10"></div>
//           <img src={slide.bgImage} alt="Pharmaceutical background" className="absolute inset-0 w-full h-full object-cover scale-105 transform transition-transform duration-[10000ms] ease-linear" />

//           <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
//             <div className="max-w-2xl animate-fade-in-up">
//               <span className="inline-block py-1 px-3 rounded-full bg-[#1CA7A6]/20 border border-[#1CA7A6]/50 text-[#E6F4F8] text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
//                 Stylos Healthcare
//               </span>
//               <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
//                 {slide.title}
//               </h2>
//               <p className="text-lg md:text-xl text-blue-50 mb-10 leading-relaxed font-light max-w-xl">
//                 {slide.desc}
//               </p>
//               <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
//                 <Button variant="secondary" onClick={() => setCurrentPath('products')}>Explore Our Products</Button>
//                 <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#0B3C5D]" onClick={() => setCurrentPath('about')}>Learn About Us</Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Controls */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
//         {slides.map((_, idx) => (
//           <button
//             key={idx}
//             onClick={() => setCurrent(idx)}
//             className={`w-12 h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'bg-[#1CA7A6]' : 'bg-white/30 hover:bg-white/50'}`}
//             aria-label={`Go to slide ${idx + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// const Home = ({ setCurrentPath }: any) => (
//   <div className="animate-fade-in">
//     <HeroCarousel setCurrentPath={setCurrentPath} />

//     {/* About Preview */}
//     <section className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//           <div>
//             <SectionHeading subtitle="Who We Are" title="Clinical Precision. Human Compassion." />
//             <p className="text-[#1F2937] text-lg leading-relaxed mb-6">
//               At Stylos Healthcare, we believe that every formulation is a promise of a healthier tomorrow. Based in Pune, India, our research-driven approach ensures that our products meet the highest global standards.
//             </p>
//             <p className="text-gray-600 leading-relaxed mb-8">
//               We operate with uncompromising ethical business practices, ensuring that customer trust and patient well-being remain at the core of everything we do. From stringent quality protocols to future-ready innovation, Stylos is a partner you can trust.
//             </p>
//             <div className="grid grid-cols-2 gap-6 mb-10">
//               <div className="flex flex-col border-l-4 border-[#1CA7A6] pl-4">
//                 <span className="text-3xl font-bold text-[#0B3C5D]">100%</span>
//                 <span className="text-sm text-gray-500 font-medium">Regulatory Compliant</span>
//               </div>
//               <div className="flex flex-col border-l-4 border-[#1CA7A6] pl-4">
//                 <span className="text-3xl font-bold text-[#0B3C5D]">ISO</span>
//                 <span className="text-sm text-gray-500 font-medium">Quality Standards</span>
//               </div>
//             </div>
//             <Button variant="primary" onClick={() => { setCurrentPath('about'); window.scrollTo(0, 0); }}>
//               Read Our Story <ArrowRight className="w-4 h-4 ml-2" />
//             </Button>
//           </div>
//           <div className="relative">
//             <div className="absolute inset-0 bg-gradient-to-tr from-[#0B3C5D]/10 to-transparent rounded-2xl transform translate-x-4 translate-y-4"></div>
//             <img
//               src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop"
//               alt="Medical Research"
//               className="relative rounded-2xl shadow-2xl object-cover h-[500px] w-full"
//             />
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Core Values */}
//     <section className="py-24 bg-[#E6F4F8]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeading subtitle="Our Core Values" title="The Pillars of Stylos" centered />
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
//           {CORE_VALUES.map((value, idx) => (
//             <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
//               <div className="w-16 h-16 bg-[#E6F4F8] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1CA7A6] group-hover:text-white transition-colors duration-300">
//                 {React.cloneElement(value.icon, { className: "w-8 h-8 text-[#0B3C5D] group-hover:text-white transition-colors" })}
//               </div>
//               <h3 className="text-xl font-bold text-[#0B3C5D] mb-3">{value.title}</h3>
//               <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>

//     {/* Product Showcase */}
//     <section className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-12">
//           <SectionHeading subtitle="Our Formulations" title="Advanced Healthcare Solutions" />
//           <Button variant="outline" className="hidden md:flex mb-12" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//             View All Products
//           </Button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {PRODUCTS.map((product) => (
//             <div key={product.id} className="border border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-transparent transition-all duration-300 bg-white group flex flex-col">
//               <div className="flex justify-between items-start mb-6">
//                 <div className="w-12 h-12 bg-[#E6F4F8] rounded-xl flex items-center justify-center">
//                   {product.icon}
//                 </div>
//                 <span className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
//                   {product.category}
//                 </span>
//               </div>
//               <h3 className="text-2xl font-bold text-[#0B3C5D] mb-1">{product.name}</h3>
//               <p className="text-[#1CA7A6] text-sm font-medium mb-4">{product.sub}</p>
//               <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">
//                 {product.desc}
//               </p>
//               <button
//                 onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                 className="text-[#0B3C5D] font-semibold flex items-center group-hover:text-[#1CA7A6] transition-colors"
//               >
//                 View Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
//               </button>
//             </div>
//           ))}
//         </div>
//         <Button variant="outline" className="w-full mt-8 md:hidden" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//           View All Products
//         </Button>
//       </div>
//     </section>

//     {/* Why Choose Stylos */}
//     <section className="py-0 flex flex-col lg:flex-row bg-[#0B3C5D]">
//       <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
//         <span className="text-[#1CA7A6] font-semibold tracking-wider uppercase text-sm mb-3 block">Why Choose Us</span>
//         <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-10">Investor-Ready.<br />Doctor-Trustworthy.</h2>
//         <ul className="space-y-6">
//           {[
//             { title: 'Scientific Rigor', desc: 'Every product undergoes exhaustive clinical evaluation.' },
//             { title: 'Premium Quality Standards', desc: 'Manufactured in state-of-the-art, compliant facilities.' },
//             { title: 'Ethical Transparency', desc: 'Clear communication and absolute integrity in operations.' },
//             { title: 'Future-Ready Innovation', desc: 'Continuously researching next-generation therapeutic solutions.' },
//             { title: 'Patient-Centric Approach', desc: 'Formulations designed for maximum efficacy and minimal side effects.' }
//           ].map((item, idx) => (
//             <li key={idx} className="flex items-start">
//               <CheckCircle2 className="w-6 h-6 text-[#1CA7A6] mr-4 shrink-0 mt-0.5" />
//               <div>
//                 <h4 className="text-white font-semibold text-lg">{item.title}</h4>
//                 <p className="text-blue-100/70 text-sm mt-1">{item.desc}</p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//       <div className="lg:w-1/2 min-h-[400px] lg:min-h-full bg-[url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
//         {/* Image side */}
//       </div>
//     </section>

//     {/* Leadership Preview */}
//     <section className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeading subtitle="Leadership" title="Guided by Visionaries" centered />
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
//           {LEADERSHIP.map((leader) => (
//             <div key={leader.id} className="text-center group">
//               <div className="w-32 h-32 mx-auto rounded-full bg-gray-100 mb-6 overflow-hidden relative shadow-lg group-hover:shadow-2xl transition-all">
//                 <div className="absolute inset-0 bg-[#0B3C5D]/10 group-hover:bg-transparent transition-colors z-10"></div>
//                 <img
//                   src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=E6F4F8&color=0B3C5D&size=200`}
//                   alt={leader.name}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                 />
//               </div>
//               <h3 className="text-xl font-bold text-[#0B3C5D]">{leader.name}</h3>
//               <p className="text-[#1CA7A6] text-sm font-medium mt-1">{leader.role}</p>
//             </div>
//           ))}
//         </div>
//         <div className="text-center">
//           <Button variant="outline" onClick={() => { setCurrentPath('leadership'); window.scrollTo(0, 0); }}>
//             Meet Our Complete Leadership
//           </Button>
//         </div>
//       </div>
//     </section>

//     {/* Contact CTA */}
//     <section className="py-24 bg-gradient-to-br from-[#0B3C5D] to-[#155e8a] relative overflow-hidden">
//       <div className="absolute top-0 right-0 w-96 h-96 bg-[#1CA7A6]/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E6F4F8]/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

//       <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
//         <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Partner With Stylos Healthcare</h2>
//         <p className="text-xl text-blue-100 mb-10 font-light">
//           Join us in our mission to innovate a healthier tomorrow. Whether you are an investor, distributor, or medical professional, we want to hear from you.
//         </p>
//         <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
//           <Button variant="secondary" onClick={() => { setCurrentPath('contact'); window.scrollTo(0, 0); }}>
//             Contact Us Today
//           </Button>
//           <Button variant="white" onClick={() => window.location.href = 'mailto:styloshealthcare@gmail.com'}>
//             Email Us <ArrowUpRight className="w-4 h-4 ml-2" />
//           </Button>
//         </div>
//       </div>
//     </section>
//   </div>
// );

// const About = () => (
//   <div className="pt-24 animate-fade-in pb-24">
//     {/* Header */}
//     <div className="bg-[#0B3C5D] py-20 text-center px-4">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Stylos Healthcare</h1>
//       <p className="text-[#1CA7A6] text-lg font-medium tracking-wide">Innovating a Healthier Tomorrow</p>
//     </div>

//     <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-16">
//       <section>
//         <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">Who We Are</h2>
//         <p className="text-gray-700 text-lg leading-relaxed mb-4">
//           Stylos Healthcare Pvt. Ltd. is a pioneering pharmaceutical company based in Pune, India. Founded with a singular vision to elevate the standard of patient care, we are dedicated to the research, development, and distribution of high-quality, scientifically backed formulations.
//         </p>
//         <p className="text-gray-700 text-lg leading-relaxed">
//           We operate at the intersection of clinical precision and human compassion, ensuring that every product carrying the Stylos name represents a beacon of trust, efficacy, and safety for medical professionals and patients alike.
//         </p>
//       </section>

//       <div className="w-full h-px bg-gray-200"></div>

//       <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
//         <div>
//           <h2 className="text-2xl font-bold text-[#0B3C5D] mb-4">Our Purpose</h2>
//           <p className="text-gray-700 leading-relaxed">
//             To bridge the gap between advanced medical science and accessible healthcare. We exist to provide therapeutic solutions that do more than treat symptoms—they restore quality of life.
//           </p>
//         </div>
//         <div>
//           <h2 className="text-2xl font-bold text-[#0B3C5D] mb-4">Vision for the Future</h2>
//           <p className="text-gray-700 leading-relaxed">
//             To emerge as a global benchmark in the pharmaceutical industry, recognized not just for the volume of our formulations, but for their undeniable quality, innovation, and positive impact on global health metrics.
//           </p>
//         </div>
//       </section>

//       <div className="w-full h-px bg-gray-200"></div>

//       <section>
//         <h2 className="text-3xl font-bold text-[#0B3C5D] mb-8 text-center">Brand Essence</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div className="text-center p-6 bg-[#E6F4F8] rounded-2xl">
//             <ShieldCheck className="w-10 h-10 text-[#1CA7A6] mx-auto mb-4" />
//             <h3 className="font-bold text-[#0B3C5D] mb-2">Unwavering Trust</h3>
//             <p className="text-sm text-gray-600">Built through consistent, uncompromising ethical practices.</p>
//           </div>
//           <div className="text-center p-6 bg-[#E6F4F8] rounded-2xl">
//             <Activity className="w-10 h-10 text-[#1CA7A6] mx-auto mb-4" />
//             <h3 className="font-bold text-[#0B3C5D] mb-2">Scientific Excellence</h3>
//             <p className="text-sm text-gray-600">Rooted in deep research and formulation precision.</p>
//           </div>
//           <div className="text-center p-6 bg-[#E6F4F8] rounded-2xl">
//             <Users className="w-10 h-10 text-[#1CA7A6] mx-auto mb-4" />
//             <h3 className="font-bold text-[#0B3C5D] mb-2">Human-Centric</h3>
//             <p className="text-sm text-gray-600">Every decision we make places the patient's well-being first.</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   </div>
// );

// const Products = () => (
//   <div className="pt-24 animate-fade-in pb-24 bg-gray-50">
//     <div className="bg-[#0B3C5D] py-20 text-center px-4">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Formulations</h1>
//       <p className="text-[#1CA7A6] text-lg font-medium tracking-wide">Precision in Every Dose</p>
//     </div>

//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-12">
//       {PRODUCTS.map((product, idx) => (
//         <div key={product.id} className={`bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col md:flex-row ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
//           <div className="md:w-2/5 bg-[#E6F4F8] p-12 flex items-center justify-center relative overflow-hidden group">
//             <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#1CA7A6]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//             {/* Placeholder for Product Packaging */}
//             <div className="w-48 h-64 bg-white rounded-xl shadow-2xl flex flex-col items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-500">
//               <Pill className="w-12 h-12 text-[#0B3C5D] mb-4" />
//               <h3 className="font-bold text-[#0B3C5D] tracking-widest">{product.name}</h3>
//               <span className="text-[10px] text-gray-400 mt-2">{product.sub}</span>
//             </div>
//           </div>
//           <div className="md:w-3/5 p-10 lg:p-16 flex flex-col justify-center">
//             <span className="text-sm font-bold text-[#1CA7A6] uppercase tracking-wider mb-2">{product.category}</span>
//             <h2 className="text-3xl lg:text-4xl font-bold text-[#0B3C5D] mb-2">{product.name}</h2>
//             <h3 className="text-lg text-gray-500 mb-6 font-medium">{product.sub}</h3>

//             <p className="text-gray-700 leading-relaxed mb-8 text-lg">
//               {product.desc}
//             </p>

//             <div className="grid grid-cols-2 gap-6 mb-8 border-t border-gray-100 pt-8">
//               <div>
//                 <h4 className="font-semibold text-[#0B3C5D] mb-2 text-sm">Value Alignment</h4>
//                 <ul className="text-sm text-gray-600 space-y-1">
//                   <li>• High Efficacy</li>
//                   <li>• Strict Quality Control</li>
//                   <li>• Patient Safety Focus</li>
//                 </ul>
//               </div>
//               <div>
//                 <h4 className="font-semibold text-[#0B3C5D] mb-2 text-sm">Scientific Positioning</h4>
//                 <p className="text-sm text-gray-600">Formulated utilizing state-of-the-art bioavailability enhancement techniques.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}

//       <div className="mt-16 text-center text-sm text-gray-500 max-w-3xl mx-auto">
//         <p><strong>Medical Disclaimer:</strong> The product information presented here is for general informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
//       </div>
//     </div>
//   </div>
// );

// const Quality = () => (
//   <div className="pt-24 animate-fade-in pb-24">
//     <div className="bg-[#0B3C5D] py-20 text-center px-4">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Quality & Innovation</h1>
//       <p className="text-[#1CA7A6] text-lg font-medium tracking-wide">The Science Behind Stylos</p>
//     </div>

//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
//         <div>
//           <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">Research-Driven Formulations</h2>
//           <p className="text-gray-700 text-lg leading-relaxed mb-6">
//             At Stylos Healthcare, innovation is not a department; it is our mindset. We invest heavily in research and development to create formulations that address complex medical needs. Our R&D pipeline is focused on enhancing drug delivery systems, improving bioavailability, and minimizing adverse effects.
//           </p>
//           <ul className="space-y-4">
//             {['Advanced clinical trials framework', 'Bio-equivalence studies', 'Next-gen active pharmaceutical ingredients (APIs)'].map((item, i) => (
//               <li key={i} className="flex items-center text-[#1F2937] font-medium">
//                 <CheckCircle2 className="w-5 h-5 text-[#1CA7A6] mr-3" /> {item}
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="rounded-3xl overflow-hidden shadow-2xl relative">
//           <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" alt="Laboratory" className="w-full h-auto" />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D] via-transparent to-transparent opacity-80"></div>
//           <div className="absolute bottom-0 left-0 p-8">
//             <FlaskConical className="w-10 h-10 text-[#1CA7A6] mb-3" />
//             <h3 className="text-white text-xl font-bold">State-of-the-Art Labs</h3>
//           </div>
//         </div>
//       </div>

//       <div className="bg-[#E6F4F8] rounded-3xl p-10 lg:p-16">
//         <h2 className="text-3xl font-bold text-[#0B3C5D] mb-12 text-center">Stringent Quality Protocols</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {[
//             { title: 'Regulatory Compliance', desc: '100% adherence to global pharmacopeia standards and local regulatory bodies.', icon: <Award /> },
//             { title: 'Ethical Manufacturing', desc: 'Sustainable, clean, and safe manufacturing environments that protect both product and personnel.', icon: <Building2 /> },
//             { title: 'Continuous Auditing', desc: 'Rigorous internal and external quality audits at every stage of the supply chain.', icon: <ShieldCheck /> }
//           ].map((item, i) => (
//             <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
//               <div className="w-14 h-14 bg-[#0B3C5D] text-white rounded-xl flex items-center justify-center mb-6">
//                 {item.icon}
//               </div>
//               <h3 className="text-xl font-bold text-[#0B3C5D] mb-3">{item.title}</h3>
//               <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   </div>
// );

// const LeadershipPage = () => (
//   <div className="pt-24 animate-fade-in pb-24 bg-gray-50">
//     <div className="bg-[#0B3C5D] py-20 text-center px-4">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Leadership</h1>
//       <p className="text-[#1CA7A6] text-lg font-medium tracking-wide">The Minds Driving Healthcare Forward</p>
//     </div>

//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

//       <h2 className="text-2xl font-bold text-[#0B3C5D] mb-10 border-b-2 border-[#1CA7A6] pb-2 inline-block">Board of Directors</h2>
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
//         {LEADERSHIP.filter(l => l.type === 'director').map(leader => (
//           <div key={leader.id} className="bg-white rounded-3xl p-8 shadow-lg flex flex-col md:flex-row items-center md:items-start gap-8">
//             <div className="w-40 h-40 shrink-0 rounded-2xl bg-[#E6F4F8] overflow-hidden shadow-inner">
//               <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=E6F4F8&color=0B3C5D&size=300`} alt={leader.name} className="w-full h-full object-cover" />
//             </div>
//             <div>
//               <h3 className="text-2xl font-bold text-[#0B3C5D]">{leader.name}</h3>
//               <p className="text-[#1CA7A6] font-semibold mb-4">{leader.role}</p>
//               <p className="text-gray-600 text-sm leading-relaxed mb-6">{leader.bio}</p>
//               <blockquote className="border-l-4 border-[#1CA7A6] pl-4 italic text-gray-500 text-sm">
//                 "{leader.quote}"
//               </blockquote>
//             </div>
//           </div>
//         ))}
//       </div>

//       <h2 className="text-2xl font-bold text-[#0B3C5D] mb-10 border-b-2 border-[#1CA7A6] pb-2 inline-block">Executive Leadership</h2>
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//         {LEADERSHIP.filter(l => l.type === 'executive').map(leader => (
//           <div key={leader.id} className="bg-white rounded-3xl p-8 shadow-lg flex flex-col md:flex-row items-center md:items-start gap-8">
//             <div className="w-40 h-40 shrink-0 rounded-2xl bg-[#E6F4F8] overflow-hidden shadow-inner">
//               <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=E6F4F8&color=0B3C5D&size=300`} alt={leader.name} className="w-full h-full object-cover" />
//             </div>
//             <div>
//               <h3 className="text-2xl font-bold text-[#0B3C5D]">{leader.name}</h3>
//               <p className="text-[#1CA7A6] font-semibold mb-4">{leader.role}</p>
//               <p className="text-gray-600 text-sm leading-relaxed mb-6">{leader.bio}</p>
//               <blockquote className="border-l-4 border-[#1CA7A6] pl-4 italic text-gray-500 text-sm">
//                 "{leader.quote}"
//               </blockquote>
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>
//   </div>
// );

// const Contact = () => {
//   const [formData, setFormData] = useState({ name: '', email: '', message: '' });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: any) => {
//     e.preventDefault();
//     // In a real app, integrate with email/API service here.
//     setSubmitted(true);
//     setTimeout(() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }, 3000);
//   };

//   return (
//     <div className="pt-24 animate-fade-in pb-24 bg-gray-50">
//       <div className="bg-[#0B3C5D] py-20 text-center px-4">
//         <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
//         <p className="text-[#1CA7A6] text-lg font-medium tracking-wide">Let's Build a Healthier Future Together</p>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

//           {/* Contact Details */}
//           <div>
//             <h2 className="text-3xl font-bold text-[#0B3C5D] mb-8">Corporate Office</h2>

//             <div className="space-y-8 mb-12">
//               <div className="flex items-start">
//                 <div className="w-12 h-12 bg-[#E6F4F8] rounded-xl flex items-center justify-center mr-6 shrink-0">
//                   <MapPin className="text-[#1CA7A6] w-6 h-6" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-[#0B3C5D] text-lg mb-1">Registered Address</h4>
//                   <p className="text-gray-600 leading-relaxed">
//                     Survey No. 105/1, Shop No. 19,<br />
//                     Runal Gagarrial, Dehu,<br />
//                     Pune – 412101, Maharashtra, India
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start">
//                 <div className="w-12 h-12 bg-[#E6F4F8] rounded-xl flex items-center justify-center mr-6 shrink-0">
//                   <Mail className="text-[#1CA7A6] w-6 h-6" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-[#0B3C5D] text-lg mb-1">Email Us</h4>
//                   <a href="mailto:styloshealthcare@gmail.com" className="text-[#1CA7A6] hover:underline">styloshealthcare@gmail.com</a>
//                 </div>
//               </div>

//               <div className="flex items-start">
//                 <div className="w-12 h-12 bg-[#E6F4F8] rounded-xl flex items-center justify-center mr-6 shrink-0">
//                   <Building2 className="text-[#1CA7A6] w-6 h-6" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-[#0B3C5D] text-lg mb-1">Corporate Identity</h4>
//                   <p className="text-gray-600">CIN: U46487PN2026PTC250780</p>
//                 </div>
//               </div>
//             </div>

//             {/* Map Placeholder */}
//             <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden relative border border-gray-300">
//               <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E6F4F8]">
//                 <MapPin className="w-10 h-10 text-[#1CA7A6] mb-2" />
//                 <span className="text-[#0B3C5D] font-medium">Map View Unavailable</span>
//                 <span className="text-xs text-gray-500 mt-1">Pune, Maharashtra</span>
//               </div>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="bg-white p-10 rounded-3xl shadow-xl">
//             <h2 className="text-2xl font-bold text-[#0B3C5D] mb-8">Send us a Message</h2>
//             {submitted ? (
//               <div className="bg-[#E6F4F8] text-[#0B3C5D] p-6 rounded-xl flex items-center">
//                 <CheckCircle2 className="text-[#1CA7A6] w-6 h-6 mr-3" />
//                 Thank you. We have received your inquiry and will respond shortly.
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
//                   <input
//                     type="text"
//                     id="name"
//                     required
//                     value={formData.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1CA7A6] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
//                     placeholder="Dr. John Doe / Company Name"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
//                   <input
//                     type="email"
//                     id="email"
//                     required
//                     value={formData.email}
//                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1CA7A6] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
//                     placeholder="contact@example.com"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
//                   <textarea
//                     id="message"
//                     required
//                     rows={5}
//                     value={formData.message}
//                     onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1CA7A6] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none"
//                     placeholder="How can we partner with you?"
//                   />
//                 </div>
//                 <Button variant="primary" className="w-full py-4 text-lg" onClick={console.log("sent")}>Send Inquiry</Button>
//               </form>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };


// // --- MAIN APP ENTRY ---

// export default function App() {
//   const [currentPath, setCurrentPath] = useState('home');

//   return (
//     <div className="min-h-screen font-sans text-[#1F2937] bg-white selection:bg-[#1CA7A6] selection:text-white">
//       <style dangerouslySetInnerHTML={{
//         __html: `
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         body { font-family: 'Inter', sans-serif; }
//         .animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }
//         .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
//         @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}} />

//       <Navbar currentPath={currentPath} setCurrentPath={setCurrentPath} />

//       <main className="min-h-screen">
//         {currentPath === 'home' && <Home setCurrentPath={setCurrentPath} />}
//         {currentPath === 'about' && <About />}
//         {currentPath === 'products' && <Products />}
//         {currentPath === 'quality' && <Quality />}
//         {currentPath === 'leadership' && <LeadershipPage />}
//         {currentPath === 'contact' && <Contact />}
//       </main>

//       <Footer setCurrentPath={setCurrentPath} />
//     </div>
//   );
// }

// Second Version


// import React, { useState, useEffect, useRef } from 'react';
// import {
//     Menu, X, ChevronRight, Activity, MapPin, Mail,
//     ArrowRight, ArrowUpRight, ShieldCheck, Microscope,
//     CheckCircle2
// } from 'lucide-react';

// // --- ANIMATION HOOK & COMPONENT ---
// const useIntersectionObserver = (options = {}) => {
//     const [isIntersecting, setIsIntersecting] = useState(false);
//     const ref = useRef(null);

//     useEffect(() => {
//         const observer = new IntersectionObserver(([entry]) => {
//             if (entry.isIntersecting) {
//                 setIsIntersecting(true);
//                 observer.unobserve(entry.target);
//             }
//         }, { threshold: 0.1, ...options });

//         const currentRef = ref.current;
//         if (currentRef) observer.observe(currentRef);
//         return () => { if (currentRef) observer.disconnect(); };
//     }, [options]);

//     return [ref, isIntersecting];
// };

// const Reveal = ({ children, delay = 0, direction = 'up', className = '' }: any) => {
//     const [ref, isVisible] = useIntersectionObserver();

//     const getTranslate = () => {
//         if (direction === 'up') return 'translate-y-12';
//         if (direction === 'left') return '-translate-x-12';
//         if (direction === 'right') return 'translate-x-12';
//         return '';
//     };

//     return (
//         <div
//             ref={ref}
//             style={{ transitionDelay: `${delay}ms` }}
//             className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${getTranslate()}`
//                 } ${className}`}
//         >
//             {children}
//         </div>
//     );
// };

// // --- DATA ---
// const PRODUCTS = [
//     { id: 1, name: 'NEOTOFAST', sub: 'Tofacitinib 5 mg', desc: 'Advanced Janus kinase (JAK) inhibitor for the treatment of rheumatoid arthritis and related inflammatory conditions.', category: 'Immunology' },
//     { id: 2, name: 'OSISTY', sub: 'Bone Health Matrix', desc: 'Comprehensive formulation for bone density support, ensuring optimal calcium absorption and skeletal strength.', category: 'Orthopedics' },
//     { id: 3, name: 'NEOGENZ', sub: 'Cellular Rejuvenation', desc: 'Next-generation cellular health supplement designed to combat oxidative stress and support metabolic function.', category: 'Wellness & Anti-Aging' },
//     { id: 4, name: 'STYFLEKS MR', sub: 'Muscle Relaxant Complex', desc: 'Targeted muscle relaxant with rapid onset action for acute musculoskeletal spasms and associated discomfort.', category: 'Pain Management' },
//     { id: 5, name: 'STYCOSYS', sub: 'Systemic Modulator', desc: 'Precision-engineered systemic formulation for complex metabolic regulation and homeostasis support.', category: 'Internal Medicine' },
//     { id: 6, name: 'FROZEL ICEROLL', sub: 'Topical Analgesic', desc: 'Innovative cryo-therapy roll-on for instant localized pain relief, reducing inflammation through targeted cooling.', category: 'Topical Pain Relief' }
// ];

// const LEADERSHIP = [
//     { id: 1, name: 'Vrushali Randive', role: 'Director', bio: 'Driving the strategic vision of Stylos Healthcare with a focus on ethical growth and operational excellence.', quote: 'Our commitment is to integrity-led healthcare solutions that truly matter.', type: 'director' },
//     { id: 2, name: 'Pallavi Charhate', role: 'Director', bio: 'Championing innovation and quality assurance to ensure Stylos sets new benchmarks in the pharmaceutical sector.', quote: 'Quality is not an act, it is our core habit.', type: 'director' },
//     { id: 3, name: 'Madan Randive', role: 'CEO & Head of Marketing and Sales', bio: 'Leading global expansion and market penetration with over two decades of pharmaceutical sales expertise.', quote: 'Connecting breakthrough science with the patients who need it most.', type: 'executive' },
//     { id: 4, name: 'Sachin Charhate', role: 'CFO & Technical Director', bio: 'Overseeing financial strategy and technical operations, ensuring robust and compliant manufacturing processes.', quote: 'Precision in our operations translates to precision in our formulations.', type: 'executive' }
// ];

// const CORE_VALUES = [
//     { num: '01', title: 'Quality', desc: 'Uncompromising standards in every formulation we produce.' },
//     { num: '02', title: 'Innovation', desc: 'Pioneering future-ready healthcare and delivery solutions.' },
//     { num: '03', title: 'Integrity', desc: 'Absolute ethical transparency in all our global practices.' },
//     { num: '04', title: 'Customer Focus', desc: 'Patient-centric approaches to modern medicine.' },
//     { num: '05', title: 'Collaboration', desc: 'Partnering purposefully for a healthier global tomorrow.' }
// ];

// // --- COMPONENTS ---

// const Button = ({ children, variant = 'primary', className = '', onClick }) => {
//     const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-in-out cursor-pointer active:scale-95 text-sm uppercase tracking-wider";
//     const variants = {
//         primary: "bg-[#0284c7] text-white hover:bg-[#0369a1] shadow-md shadow-[#0284c7]/20 hover:shadow-lg",
//         secondary: "bg-[#0c4a6e] text-white hover:bg-[#082f49] shadow-md",
//         outline: "border border-[#0c4a6e] text-[#0c4a6e] hover:bg-[#f0f9ff]",
//         white: "bg-white text-[#0c4a6e] hover:bg-slate-50 shadow-md"
//     };
//     return (
//         <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
//             {children}
//         </button>
//     );
// };

// const SectionHeading = ({ subtitle, title, centered = false }) => (
//     <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
//         <span className="text-[#0284c7] font-semibold tracking-widest uppercase text-xs mb-4 block">{subtitle}</span>
//         <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c4a6e] tracking-tight">{title}</h2>
//     </div>
// );

// // --- LAYOUT COMPONENTS ---

// const Navbar = ({ currentPath, setCurrentPath }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [scrolled, setScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 20);
//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     const navLinks = [
//         { name: 'Home', path: 'home' },
//         { name: 'About Us', path: 'about' },
//         { name: 'Products', path: 'products' },
//         { name: 'Quality & Innovation', path: 'quality' },
//         { name: 'Leadership', path: 'leadership' },
//         { name: 'Contact Us', path: 'contact' },
//     ];

//     const handleNav = (path) => {
//         setCurrentPath(path);
//         setIsOpen(false);
//         window.scrollTo(0, 0);
//     };

//     return (
//         <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md border-slate-200 py-3 shadow-sm' : 'bg-white border-transparent py-5'}`}>
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex justify-between items-center">
//                     {/* Logo - Cleaner, typographic */}
//                     <div className="flex items-center cursor-pointer group" onClick={() => handleNav('home')}>
//                         <div className="mr-3 text-[#0284c7]">
//                             <Microscope className="w-8 h-8 stroke-[1.5]" />
//                         </div>
//                         <div className="flex flex-col">
//                             <h1 className="text-xl md:text-2xl font-bold text-[#0c4a6e] leading-none tracking-tight">Stylos</h1>
//                             <span className="text-[9px] md:text-[10px] text-slate-500 font-medium tracking-[0.2em] uppercase mt-1">Healthcare</span>
//                         </div>
//                     </div>

//                     {/* Desktop Nav */}
//                     <div className="hidden lg:flex items-center space-x-8">
//                         {navLinks.map((link) => (
//                             <button
//                                 key={link.path}
//                                 onClick={() => handleNav(link.path)}
//                                 className={`text-sm font-medium transition-colors hover:text-[#0284c7] ${currentPath === link.path ? 'text-[#0284c7]' : 'text-slate-600'}`}
//                             >
//                                 {link.name}
//                             </button>
//                         ))}
//                         <Button variant="primary" onClick={() => handleNav('contact')}>Enquire Now</Button>
//                     </div>

//                     {/* Mobile Menu Toggle */}
//                     <div className="lg:hidden flex items-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-[#0c4a6e] hover:text-[#0284c7] transition-colors">
//                             {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile Nav */}
//             <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
//                 <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
//                     {navLinks.map((link) => (
//                         <button
//                             key={link.path}
//                             onClick={() => handleNav(link.path)}
//                             className={`block w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${currentPath === link.path ? 'bg-[#f0f9ff] text-[#0284c7]' : 'text-slate-600 hover:bg-slate-50'}`}
//                         >
//                             {link.name}
//                         </button>
//                     ))}
//                     <div className="pt-4 px-4">
//                         <Button variant="primary" className="w-full" onClick={() => handleNav('contact')}>Enquire Now</Button>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// const Footer = ({ setCurrentPath }) => (
//     <footer className="bg-[#0c4a6e] text-slate-300 pt-20 pb-10 border-t border-[#082f49]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
//                 <div>
//                     <div className="flex items-center mb-6 text-white">
//                         <Microscope className="w-6 h-6 mr-2 text-[#0284c7]" />
//                         <h2 className="text-2xl font-bold tracking-tight">Stylos</h2>
//                     </div>
//                     <p className="text-slate-400 mb-6 text-sm leading-relaxed">
//                         Innovating a Healthier Tomorrow. A premier pharmaceutical organization setting global standards in clinical excellence.
//                     </p>
//                     <div className="text-xs text-slate-500 font-mono">
//                         CIN: U46487PN2026PTC250780
//                     </div>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Corporate</h3>
//                     <ul className="space-y-3">
//                         {['Home', 'About Us', 'Products', 'Leadership', 'Contact Us'].map((item) => (
//                             <li key={item}>
//                                 <button
//                                     onClick={() => { setCurrentPath(item.toLowerCase().split(' ')[0]); window.scrollTo(0, 0); }}
//                                     className="hover:text-white transition-colors text-sm flex items-center group"
//                                 >
//                                     <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0 text-[#0284c7]" />
//                                     {item}
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Formulations</h3>
//                     <ul className="space-y-3">
//                         {['NEOTOFAST', 'OSISTY', 'NEOGENZ', 'STYFLEKS MR', 'STYCOSYS'].map((item) => (
//                             <li key={item}>
//                                 <button
//                                     onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                                     className="hover:text-white transition-colors text-sm flex items-center group"
//                                 >
//                                     <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0 text-[#0284c7]" />
//                                     {item}
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Contact</h3>
//                     <ul className="space-y-4">
//                         <li className="flex items-start">
//                             <MapPin className="w-4 h-4 text-[#0284c7] mr-3 mt-1 shrink-0" />
//                             <span className="text-sm leading-relaxed">Survey No. 105/1, Shop No. 19, Runal Gagarrial, Dehu, Pune – 412101</span>
//                         </li>
//                         <li className="flex items-center">
//                             <Mail className="w-4 h-4 text-[#0284c7] mr-3 shrink-0" />
//                             <span className="text-sm">styloshealthcare@gmail.com</span>
//                         </li>
//                     </ul>
//                 </div>
//             </div>

//             <div className="border-t border-[#082f49] pt-8 flex flex-col md:flex-row justify-between items-center">
//                 <p className="text-slate-500 text-sm mb-4 md:mb-0">
//                     &copy; {new Date().getFullYear()} Stylos Healthcare Pvt. Ltd. All rights reserved.
//                 </p>
//                 <div className="flex space-x-6 text-sm text-slate-500">
//                     <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
//                     <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
//                     <span className="cursor-pointer hover:text-white transition-colors">Medical Disclaimer</span>
//                 </div>
//             </div>
//         </div>
//     </footer>
// );

// // --- PAGE COMPONENTS ---

// const HeroCarousel = ({ setCurrentPath }) => {
//     const [current, setCurrent] = useState(0);

//     const slides = [
//         {
//             title: "Innovating a Healthier Tomorrow",
//             desc: "Setting a new global standard in pharmaceutical excellence and clinical precision.",
//             bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop",
//         },
//         {
//             title: "Science-Driven. Integrity-Led.",
//             desc: "Our formulations are backed by rigorous research and uncompromising ethical standards.",
//             bgImage: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop",
//         },
//         {
//             title: "Trusted Healthcare Solutions",
//             desc: "Delivering targeted efficacy in every formulation to enhance global health outcomes.",
//             bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
//         }
//     ];

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//         }, 6000);
//         return () => clearInterval(timer);
//     }, [slides.length]);

//     return (
//         <div className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#0c4a6e]">
//             {slides.map((slide, index) => (
//                 <div
//                     key={index}
//                     className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
//                 >
//                     <div className="absolute inset-0 bg-[#0c4a6e]/60 mix-blend-multiply z-10"></div>
//                     <div className="absolute inset-0 bg-gradient-to-r from-[#0c4a6e]/90 via-[#0c4a6e]/50 to-transparent z-10"></div>
//                     <img src={slide.bgImage} alt="Pharmaceutical background" className="absolute inset-0 w-full h-full object-cover scale-105 transform transition-transform duration-[10000ms] ease-linear" />

//                     <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
//                         <div className="max-w-2xl mt-20">
//                             <Reveal direction="up" delay={200}>
//                                 <span className="inline-block py-1.5 px-4 rounded-full bg-[#0284c7]/20 border border-[#0284c7]/30 text-sky-100 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-sm">
//                                     Stylos Healthcare
//                                 </span>
//                             </Reveal>
//                             <Reveal direction="up" delay={400}>
//                                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
//                                     {slide.title}
//                                 </h2>
//                             </Reveal>
//                             <Reveal direction="up" delay={600}>
//                                 <p className="text-lg md:text-xl text-sky-100/80 mb-10 leading-relaxed font-light max-w-xl">
//                                     {slide.desc}
//                                 </p>
//                             </Reveal>
//                             <Reveal direction="up" delay={800}>
//                                 <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
//                                     <Button variant="primary" onClick={() => setCurrentPath('products')}>Explore Formulations</Button>
//                                     <Button variant="outline" className="border-sky-200/30 text-white hover:bg-white hover:text-[#0c4a6e]" onClick={() => setCurrentPath('about')}>Corporate Profile</Button>
//                                 </div>
//                             </Reveal>
//                         </div>
//                     </div>
//                 </div>
//             ))}

//             {/* Controls */}
//             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
//                 {slides.map((_, idx) => (
//                     <button
//                         key={idx}
//                         onClick={() => setCurrent(idx)}
//                         className={`w-12 h-1 rounded-full transition-all duration-300 ${idx === current ? 'bg-[#0284c7]' : 'bg-white/20 hover:bg-white/40'}`}
//                         aria-label={`Go to slide ${idx + 1}`}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };

// const Home = ({ setCurrentPath }) => (
//     <div className="bg-white">
//         <HeroCarousel setCurrentPath={setCurrentPath} />

//         {/* About Preview */}
//         <section className="py-32">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//                     <div>
//                         <Reveal direction="up">
//                             <SectionHeading subtitle="Corporate Overview" title="Clinical Precision. Human Compassion." />
//                         </Reveal>
//                         <Reveal direction="up" delay={100}>
//                             <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
//                                 At Stylos Healthcare, we believe that every formulation is a promise of a healthier tomorrow. Based in Pune, India, our research-driven approach ensures that our products meet the highest global standards of efficacy and safety.
//                             </p>
//                         </Reveal>
//                         <Reveal direction="up" delay={200}>
//                             <p className="text-slate-500 leading-relaxed mb-10 font-light">
//                                 We operate with uncompromising ethical business practices, ensuring that customer trust and patient well-being remain at the core of everything we do. From stringent quality protocols to future-ready innovation, Stylos is a partner recognized for institutional integrity.
//                             </p>
//                         </Reveal>
//                         <Reveal direction="up" delay={300}>
//                             <div className="flex space-x-8 mb-10 border-t border-slate-100 pt-8">
//                                 <div>
//                                     <span className="block text-3xl font-bold text-[#0c4a6e] mb-1">100%</span>
//                                     <span className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Regulatory Compliant</span>
//                                 </div>
//                                 <div>
//                                     <span className="block text-3xl font-bold text-[#0c4a6e] mb-1">ISO</span>
//                                     <span className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Quality Standard</span>
//                                 </div>
//                             </div>
//                         </Reveal>
//                         <Reveal direction="up" delay={400}>
//                             <button
//                                 className="text-[#0284c7] font-semibold text-sm tracking-wider uppercase flex items-center group hover:text-[#0c4a6e] transition-colors"
//                                 onClick={() => { setCurrentPath('about'); window.scrollTo(0, 0); }}
//                             >
//                                 Read Our Story <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
//                             </button>
//                         </Reveal>
//                     </div>
//                     <Reveal direction="left" delay={200}>
//                         <div className="relative">
//                             <div className="absolute inset-0 bg-slate-100 rounded-xl transform translate-x-4 translate-y-4 -z-10"></div>
//                             <img
//                                 src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop"
//                                 alt="Medical Research"
//                                 className="rounded-xl shadow-lg object-cover h-[500px] w-full"
//                             />
//                         </div>
//                     </Reveal>
//                 </div>
//             </div>
//         </section>

//         {/* Core Values - Professional Redesign */}
//         <section className="py-32 bg-[#f8fafc] border-y border-slate-100">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <div className="flex flex-col md:flex-row justify-between items-end mb-16">
//                         <SectionHeading subtitle="Our Core Values" title="The Pillars of Stylos" />
//                         <p className="text-slate-500 max-w-md pb-4 font-light">
//                             Our operational philosophy is built on five uncompromising pillars that dictate every decision, formulation, and partnership.
//                         </p>
//                     </div>
//                 </Reveal>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
//                     {CORE_VALUES.map((value, idx) => (
//                         <Reveal key={idx} direction="up" delay={idx * 100}>
//                             <div className={`p-8 lg:p-10 h-full group hover:bg-[#f0f9ff] transition-colors duration-300 ${idx !== 0 ? 'border-t md:border-t-0 md:border-l border-slate-200' : ''}`}>
//                                 <span className="text-[#0284c7] font-mono text-sm font-semibold block mb-6">{value.num}.</span>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e] mb-3 group-hover:text-[#0284c7] transition-colors">{value.title}</h3>
//                                 <p className="text-slate-500 text-sm leading-relaxed font-light">{value.desc}</p>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>

//         {/* Product Showcase - Sleeker */}
//         <section className="py-32 bg-white">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <div className="flex flex-col md:flex-row justify-between items-end mb-16">
//                         <SectionHeading subtitle="Formulations" title="Advanced Therapeutics" />
//                         <Button variant="outline" className="hidden md:flex mb-12" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//                             View Complete Portfolio
//                         </Button>
//                     </div>
//                 </Reveal>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {PRODUCTS.map((product, idx) => (
//                         <Reveal key={product.id} direction="up" delay={idx * 100}>
//                             <div className="group border border-slate-200 rounded-xl p-8 hover:border-[#0284c7] hover:shadow-lg transition-all duration-300 bg-white flex flex-col h-full relative overflow-hidden">
//                                 <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-[#0284c7] transition-colors"></div>
//                                 <div className="flex justify-between items-start mb-6">
//                                     <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 bg-slate-100 text-slate-600 rounded">
//                                         {product.category}
//                                     </span>
//                                 </div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{product.name}</h3>
//                                 <p className="text-[#0284c7] text-sm font-medium mb-4">{product.sub}</p>
//                                 <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow font-light">
//                                     {product.desc}
//                                 </p>
//                                 <button
//                                     onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                                     className="text-[#0c4a6e] text-sm font-semibold tracking-wider uppercase flex items-center group-hover:text-[#0284c7] transition-colors mt-auto"
//                                 >
//                                     Clinical Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
//                                 </button>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//                 <Button variant="outline" className="w-full mt-8 md:hidden" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//                     View Complete Portfolio
//                 </Button>
//             </div>
//         </section>

//         {/* Why Choose Stylos - Clinical List */}
//         <section className="py-0 flex flex-col lg:flex-row bg-[#0c4a6e] border-y border-[#082f49]">
//             <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
//                 <Reveal direction="up">
//                     <span className="text-[#0284c7] font-semibold tracking-widest uppercase text-xs mb-4 block">Institutional Value</span>
//                     <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-12 leading-[1.2]">Investor-Ready.<br />Clinically Proven.</h2>
//                 </Reveal>
//                 <ul className="space-y-8">
//                     {[
//                         { title: 'Scientific Rigor', desc: 'Exhaustive clinical evaluation for every marketed product.' },
//                         { title: 'Premium Quality Standards', desc: 'Manufactured in state-of-the-art, globally compliant facilities.' },
//                         { title: 'Ethical Transparency', desc: 'Absolute integrity in supply chain and clinical reporting.' },
//                         { title: 'Patient-Centric Approach', desc: 'Formulations prioritized for maximum efficacy and safety profiles.' }
//                     ].map((item, idx) => (
//                         <Reveal key={idx} direction="up" delay={idx * 150}>
//                             <li className="flex items-start">
//                                 <div className="mt-1 mr-4">
//                                     <CheckCircle2 className="w-5 h-5 text-[#0284c7]" />
//                                 </div>
//                                 <div>
//                                     <h4 className="text-white font-medium text-lg mb-1">{item.title}</h4>
//                                     <p className="text-sky-100/60 text-sm font-light leading-relaxed">{item.desc}</p>
//                                 </div>
//                             </li>
//                         </Reveal>
//                     ))}
//                 </ul>
//             </div>
//             <div className="lg:w-1/2 min-h-[400px] lg:min-h-full bg-[url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-90"></div>
//         </section>

//         {/* Leadership Preview */}
//         <section className="py-32 bg-[#f8fafc]">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <SectionHeading subtitle="Executive Board" title="Guided by Visionaries" centered />
//                 </Reveal>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
//                     {LEADERSHIP.map((leader, idx) => (
//                         <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                             <div className="group bg-white p-6 rounded-xl border border-slate-200 hover:border-[#0284c7] transition-colors shadow-sm text-center h-full">
//                                 <div className="w-24 h-24 mx-auto rounded-lg bg-slate-100 mb-6 overflow-hidden relative">
//                                     <img
//                                         src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=200`}
//                                         alt={leader.name}
//                                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
//                                     />
//                                 </div>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e]">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mt-2">{leader.role}</p>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//                 <Reveal direction="up" delay={400}>
//                     <div className="text-center">
//                         <button
//                             className="text-[#0c4a6e] font-semibold text-sm tracking-wider uppercase inline-flex items-center hover:text-[#0284c7] transition-colors"
//                             onClick={() => { setCurrentPath('leadership'); window.scrollTo(0, 0); }}
//                         >
//                             View Full Leadership <ArrowRight className="w-4 h-4 ml-2" />
//                         </button>
//                     </div>
//                 </Reveal>
//             </div>
//         </section>

//         {/* Contact CTA */}
//         <section className="py-32 bg-white relative overflow-hidden border-t border-slate-100">
//             <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#f0f9ff] to-transparent pointer-events-none"></div>
//             <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
//                 <Reveal direction="up">
//                     <h2 className="text-3xl md:text-5xl font-bold text-[#0c4a6e] mb-6 tracking-tight">Initiate a Partnership</h2>
//                     <p className="text-lg text-slate-500 mb-10 font-light max-w-2xl mx-auto">
//                         Join us in advancing global healthcare. Whether you are an institutional investor, distributor, or medical professional, our corporate relations team is ready to connect.
//                     </p>
//                     <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
//                         <Button variant="primary" onClick={() => { setCurrentPath('contact'); window.scrollTo(0, 0); }}>
//                             Contact Corporate Office
//                         </Button>
//                         <Button variant="outline" onClick={() => window.location.href = 'mailto:styloshealthcare@gmail.com'}>
//                             Email Directly
//                         </Button>
//                     </div>
//                 </Reveal>
//             </div>
//         </section>
//     </div>
// );

// const About = () => (
//     <div className="pt-24 pb-32 bg-white">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4 relative overflow-hidden">
//             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative z-10 tracking-tight">Corporate Profile</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase relative z-10">Stylos Healthcare Pvt. Ltd.</p>
//             </Reveal>
//         </div>

//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-24">
//             <Reveal direction="up">
//                 <section>
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-6">Who We Are</h2>
//                     <div className="prose prose-lg prose-slate text-slate-600 font-light">
//                         <p>
//                             Stylos Healthcare Pvt. Ltd. is a pioneering pharmaceutical organization headquartered in Pune, India. Founded with a singular mandate to elevate the standard of patient care globally, we are dedicated to the rigorous research, development, and distribution of high-quality, scientifically validated formulations.
//                         </p>
//                         <p className="mt-4">
//                             We operate at the critical intersection of clinical precision and human accessibility, ensuring that every therapeutic product carrying the Stylos insignia represents a beacon of trust, established efficacy, and uncompromising safety for medical professionals and the patients they serve.
//                         </p>
//                     </div>
//                 </section>
//             </Reveal>

//             <div className="w-full h-px bg-slate-200"></div>

//             <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
//                 <Reveal direction="up">
//                     <div>
//                         <h2 className="text-2xl font-bold text-[#0c4a6e] mb-4">Our Purpose</h2>
//                         <p className="text-slate-600 font-light leading-relaxed">
//                             To bridge the structural gap between advanced medical science and accessible healthcare. We exist to engineer therapeutic solutions that transcend symptom management, aiming fundamentally to restore and preserve patient quality of life.
//                         </p>
//                     </div>
//                 </Reveal>
//                 <Reveal direction="up" delay={200}>
//                     <div>
//                         <h2 className="text-2xl font-bold text-[#0c4a6e] mb-4">Corporate Vision</h2>
//                         <p className="text-slate-600 font-light leading-relaxed">
//                             To emerge as the definitive global benchmark in the pharmaceutical sector, recognized unequivocally not merely by the volume of our formulations, but by their undeniable clinical quality, continuous innovation, and measurable positive impact on global health metrics.
//                         </p>
//                     </div>
//                 </Reveal>
//             </section>

//             <div className="w-full h-px bg-slate-200"></div>

//             <Reveal direction="up">
//                 <section>
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-12 text-center">Brand Essence</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <ShieldCheck className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Institutional Trust</h3>
//                             <p className="text-sm text-slate-500 font-light">Established through consistent, uncompromising ethical and clinical practices.</p>
//                         </div>
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <Activity className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Scientific Excellence</h3>
//                             <p className="text-sm text-slate-500 font-light">Rooted in deep clinical research and absolute formulation precision.</p>
//                         </div>
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <Microscope className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Patient-Centricity</h3>
//                             <p className="text-sm text-slate-500 font-light">Every strategic decision prioritizes end-patient safety and well-being.</p>
//                         </div>
//                     </div>
//                 </section>
//             </Reveal>
//         </div>
//     </div>
// );

// const Products = () => (
//     <div className="pt-24 pb-32 bg-[#f8fafc]">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4 relative overflow-hidden">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative z-10 tracking-tight">Product Portfolio</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase relative z-10">Precision Therapeutics</p>
//             </Reveal>
//         </div>

//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-8">
//             {PRODUCTS.map((product, idx) => (
//                 <Reveal key={product.id} direction="up" delay={idx * 100}>
//                     <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 md:p-10 hover:shadow-md transition-shadow">
//                         <div className="flex flex-col md:flex-row md:items-start justify-between">
//                             <div className="md:w-2/3 pr-0 md:pr-8">
//                                 <span className="text-[10px] font-bold text-[#0284c7] uppercase tracking-widest mb-3 block">{product.category}</span>
//                                 <h2 className="text-3xl font-bold text-[#0c4a6e] mb-1">{product.name}</h2>
//                                 <h3 className="text-sm text-slate-500 mb-6 font-medium">{product.sub}</h3>

//                                 <p className="text-slate-600 leading-relaxed mb-6 font-light">
//                                     {product.desc}
//                                 </p>
//                             </div>

//                             <div className="md:w-1/3 mt-8 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 md:pl-8">
//                                 <div className="mb-6">
//                                     <h4 className="font-semibold text-[#0c4a6e] mb-2 text-xs uppercase tracking-wider">Clinical Value</h4>
//                                     <ul className="text-sm text-slate-500 space-y-1.5 font-light">
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-1" /> High Bioavailability</li>
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-1" /> Strict Quality Control</li>
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-1" /> Proven Efficacy</li>
//                                     </ul>
//                                 </div>
//                                 <button className="text-[#0c4a6e] text-xs font-semibold tracking-wider uppercase border-b border-[#0c4a6e] pb-1 hover:text-[#0284c7] hover:border-[#0284c7] transition-colors">
//                                     Request Monograph
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </Reveal>
//             ))}

//             <Reveal direction="up">
//                 <div className="mt-20 p-6 bg-white border border-slate-200 rounded-lg text-sm text-slate-500 font-light">
//                     <p><strong className="font-semibold text-slate-700">Medical Disclaimer:</strong> The product information presented here is for general informational and corporate overview purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified physician with any questions regarding a medical condition or therapeutic intervention.</p>
//                 </div>
//             </Reveal>
//         </div>
//     </div>
// );

// const Quality = () => (
//     <div className="pt-24 pb-32 bg-white">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Quality & Innovation</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">The Science Behind Stylos</p>
//             </Reveal>
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
//                 <Reveal direction="up">
//                     <div>
//                         <h2 className="text-3xl font-bold text-[#0c4a6e] mb-6 tracking-tight">Research-Driven Formulation</h2>
//                         <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light">
//                             At Stylos Healthcare, innovation is not merely a department; it is our foundational mindset. We invest heavily in advanced research and development infrastructure to engineer formulations that address complex global medical needs. Our R&D pipeline is aggressively focused on enhancing drug delivery systems, maximizing bioavailability, and minimizing adverse effect profiles.
//                         </p>
//                         <ul className="space-y-4">
//                             {[
//                                 'Advanced clinical trials framework integration',
//                                 'Rigorous bio-equivalence and stability studies',
//                                 'Next-generation active pharmaceutical ingredient (API) sourcing'
//                             ].map((item, i) => (
//                                 <li key={i} className="flex items-center text-slate-700 text-sm font-medium">
//                                     <CheckCircle2 className="w-5 h-5 text-[#0284c7] mr-3 shrink-0" /> {item}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 </Reveal>
//                 <Reveal direction="left" delay={200}>
//                     <div className="rounded-xl overflow-hidden relative">
//                         <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" alt="Laboratory" className="w-full h-auto" />
//                         <div className="absolute inset-0 bg-[#0c4a6e]/10 mix-blend-multiply"></div>
//                     </div>
//                 </Reveal>
//             </div>

//             <Reveal direction="up">
//                 <div className="bg-[#f8fafc] border border-slate-200 rounded-xl p-10 lg:p-16">
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-12 text-center tracking-tight">Stringent Quality Protocols</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         {[
//                             { title: 'Regulatory Compliance', desc: '100% adherence to global pharmacopeia standards and strict oversight by local regulatory bodies.', icon: <ShieldCheck /> },
//                             { title: 'Ethical Manufacturing', desc: 'Sustainable, clean-room environments ensuring absolute protection for both product integrity and personnel.', icon: <Activity /> },
//                             { title: 'Continuous Auditing', desc: 'Rigorous internal and independent external quality assurance audits executed at every supply chain node.', icon: <Microscope /> }
//                         ].map((item, i) => (
//                             <div key={i} className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
//                                 <div className="text-[#0284c7] mb-6">
//                                     {React.cloneElement(item.icon, { className: "w-8 h-8 stroke-[1.5]" })}
//                                 </div>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e] mb-3">{item.title}</h3>
//                                 <p className="text-slate-500 text-sm leading-relaxed font-light">{item.desc}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </Reveal>

//         </div>
//     </div>
// );

// const LeadershipPage = () => (
//     <div className="pt-24 pb-32 bg-[#f8fafc]">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Executive Leadership</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">The Minds Driving Healthcare Forward</p>
//             </Reveal>
//         </div>

//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">

//             <Reveal direction="up">
//                 <h2 className="text-xl font-bold text-[#0c4a6e] mb-8 uppercase tracking-widest border-b border-slate-200 pb-4">Board of Directors</h2>
//             </Reveal>
//             <div className="grid grid-cols-1 gap-8 mb-20">
//                 {LEADERSHIP.filter(l => l.type === 'director').map((leader, idx) => (
//                     <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                         <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8">
//                             <div className="w-32 h-32 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
//                                 <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=300`} alt={leader.name} className="w-full h-full object-cover grayscale" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mb-4">{leader.role}</p>
//                                 <p className="text-slate-600 text-sm leading-relaxed mb-4 font-light">{leader.bio}</p>
//                                 <blockquote className="border-l-2 border-[#0284c7] pl-4 italic text-slate-500 text-sm">
//                                     "{leader.quote}"
//                                 </blockquote>
//                             </div>
//                         </div>
//                     </Reveal>
//                 ))}
//             </div>

//             <Reveal direction="up">
//                 <h2 className="text-xl font-bold text-[#0c4a6e] mb-8 uppercase tracking-widest border-b border-slate-200 pb-4">Executive Management</h2>
//             </Reveal>
//             <div className="grid grid-cols-1 gap-8">
//                 {LEADERSHIP.filter(l => l.type === 'executive').map((leader, idx) => (
//                     <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                         <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8">
//                             <div className="w-32 h-32 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
//                                 <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=300`} alt={leader.name} className="w-full h-full object-cover grayscale" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mb-4">{leader.role}</p>
//                                 <p className="text-slate-600 text-sm leading-relaxed mb-4 font-light">{leader.bio}</p>
//                                 <blockquote className="border-l-2 border-[#0284c7] pl-4 italic text-slate-500 text-sm">
//                                     "{leader.quote}"
//                                 </blockquote>
//                             </div>
//                         </div>
//                     </Reveal>
//                 ))}
//             </div>

//         </div>
//     </div>
// );

// const Contact = () => {
//     const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });
//     const [submitted, setSubmitted] = useState(false);

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setSubmitted(true);
//         setTimeout(() => { setSubmitted(false); setFormData({ name: '', email: '', organization: '', message: '' }); }, 3000);
//     };

//     return (
//         <div className="pt-24 pb-32 bg-white">
//             <div className="bg-[#0c4a6e] py-24 text-center px-4">
//                 <Reveal direction="up">
//                     <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Corporate Relations</h1>
//                     <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">Global Partnership Inquiries</p>
//                 </Reveal>
//             </div>

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

//                     {/* Contact Details */}
//                     <Reveal direction="up">
//                         <div>
//                             <h2 className="text-2xl font-bold text-[#0c4a6e] mb-8 tracking-tight">Registered Headquarters</h2>

//                             <div className="space-y-8 mb-12">
//                                 <div className="flex items-start">
//                                     <MapPin className="text-[#0284c7] w-5 h-5 mr-4 mt-1 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Address</h4>
//                                         <p className="text-slate-600 font-light leading-relaxed text-sm">
//                                             Survey No. 105/1, Shop No. 19,<br />
//                                             Runal Gagarrial, Dehu,<br />
//                                             Pune – 412101, Maharashtra, India
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-start">
//                                     <Mail className="text-[#0284c7] w-5 h-5 mr-4 mt-0.5 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Electronic Mail</h4>
//                                         <a href="mailto:styloshealthcare@gmail.com" className="text-slate-600 hover:text-[#0284c7] transition-colors text-sm font-light">styloshealthcare@gmail.com</a>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-start border-t border-slate-100 pt-8">
//                                     <Activity className="text-[#0284c7] w-5 h-5 mr-4 mt-0.5 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Corporate Identity Number</h4>
//                                         <p className="text-slate-600 font-mono text-xs">U46487PN2026PTC250780</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </Reveal>

//                     {/* Contact Form */}
//                     <Reveal direction="left" delay={200}>
//                         <div className="bg-[#f8fafc] p-8 md:p-10 rounded-xl border border-slate-200">
//                             <h2 className="text-xl font-bold text-[#0c4a6e] mb-8">Direct Communication Portal</h2>
//                             {submitted ? (
//                                 <div className="bg-white border border-[#0284c7]/30 text-[#0c4a6e] p-6 rounded-lg flex items-center text-sm font-medium">
//                                     <CheckCircle2 className="text-[#0284c7] w-5 h-5 mr-3" />
//                                     Inquiry received. A corporate representative will contact you shortly.
//                                 </div>
//                             ) : (
//                                 <form onSubmit={handleSubmit} className="space-y-5">
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                         <div>
//                                             <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Full Name</label>
//                                             <input
//                                                 type="text"
//                                                 id="name"
//                                                 required
//                                                 value={formData.name}
//                                                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                                 className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                             />
//                                         </div>
//                                         <div>
//                                             <label htmlFor="organization" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Organization</label>
//                                             <input
//                                                 type="text"
//                                                 id="organization"
//                                                 value={formData.organization}
//                                                 onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
//                                                 className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                             />
//                                         </div>
//                                     </div>
//                                     <div>
//                                         <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Corporate Email</label>
//                                         <input
//                                             type="email"
//                                             id="email"
//                                             required
//                                             value={formData.email}
//                                             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                                             className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                         />
//                                     </div>
//                                     <div>
//                                         <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Inquiry Details</label>
//                                         <textarea
//                                             id="message"
//                                             required
//                                             rows={4}
//                                             value={formData.message}
//                                             onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                                             className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white resize-none text-sm"
//                                         />
//                                     </div>
//                                     <Button variant="primary" className="w-full py-3 mt-2">Submit Inquiry</Button>
//                                 </form>
//                             )}
//                         </div>
//                     </Reveal>

//                 </div>
//             </div>
//         </div>
//     );
// };


// // --- MAIN APP ENTRY ---

// export default function App() {
//     const [currentPath, setCurrentPath] = useState('home');

//     return (
//         <div className="min-h-screen font-sans text-slate-800 bg-white selection:bg-[#0284c7] selection:text-white">
//             <style dangerouslySetInnerHTML={{
//                 __html: `
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         body { font-family: 'Inter', sans-serif; }
//       `}} />

//             <Navbar currentPath={currentPath} setCurrentPath={setCurrentPath} />

//             <main className="min-h-screen">
//                 {currentPath === 'home' && <Home setCurrentPath={setCurrentPath} />}
//                 {currentPath === 'about' && <About />}
//                 {currentPath === 'products' && <Products />}
//                 {currentPath === 'quality' && <Quality />}
//                 {currentPath === 'leadership' && <LeadershipPage />}
//                 {currentPath === 'contact' && <Contact />}
//             </main>

//             <Footer setCurrentPath={setCurrentPath} />
//         </div>
//     );
// }


// Third version

// import React, { useState, useEffect, useRef } from 'react';
// import {
//     Menu, X, ChevronRight, Activity, MapPin, Mail,
//     ArrowRight, ArrowUpRight, ShieldCheck, Microscope,
//     CheckCircle2, Award, HeartPulse, Globe, FlaskConical, Pill
// } from 'lucide-react';

// // --- ANIMATION HOOK & COMPONENT ---
// const useIntersectionObserver = (options = {}) => {
//     const [isIntersecting, setIsIntersecting] = useState(false);
//     const ref = useRef(null);

//     useEffect(() => {
//         const observer = new IntersectionObserver(([entry]) => {
//             if (entry.isIntersecting) {
//                 setIsIntersecting(true);
//                 observer.unobserve(entry.target);
//             }
//         }, { threshold: 0.1, ...options });

//         const currentRef = ref.current;
//         if (currentRef) observer.observe(currentRef);
//         return () => { if (currentRef) observer.disconnect(); };
//     }, [options]);

//     return [ref, isIntersecting];
// };

// const Reveal = ({ children, delay = 0, direction = 'up', className = '' }) => {
//     const [ref, isVisible] = useIntersectionObserver();

//     const getTranslate = () => {
//         if (direction === 'up') return 'translate-y-12';
//         if (direction === 'left') return '-translate-x-12';
//         if (direction === 'right') return 'translate-x-12';
//         return '';
//     };

//     return (
//         <div
//             ref={ref}
//             style={{ transitionDelay: `${delay}ms` }}
//             className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${getTranslate()}`
//                 } ${className}`}
//         >
//             {children}
//         </div>
//     );
// };

// // --- DATA ---
// const PRODUCTS = [
//     { id: 1, name: 'NEOTOFAST', sub: 'Tofacitinib 5 mg', desc: 'Advanced Janus kinase (JAK) inhibitor for the treatment of rheumatoid arthritis and related inflammatory conditions.', category: 'Immunology' },
//     { id: 2, name: 'OSISTY', sub: 'Bone Health Matrix', desc: 'Comprehensive formulation for bone density support, ensuring optimal calcium absorption and skeletal strength.', category: 'Orthopedics' },
//     { id: 3, name: 'NEOGENZ', sub: 'Cellular Rejuvenation', desc: 'Next-generation cellular health supplement designed to combat oxidative stress and support metabolic function.', category: 'Wellness & Anti-Aging' },
//     { id: 4, name: 'STYFLEKS MR', sub: 'Muscle Relaxant Complex', desc: 'Targeted muscle relaxant with rapid onset action for acute musculoskeletal spasms and associated discomfort.', category: 'Pain Management' },
//     { id: 5, name: 'STYCOSYS', sub: 'Systemic Modulator', desc: 'Precision-engineered systemic formulation for complex metabolic regulation and homeostasis support.', category: 'Internal Medicine' },
//     { id: 6, name: 'FROZEL ICEROLL', sub: 'Topical Analgesic', desc: 'Innovative cryo-therapy roll-on for instant localized pain relief, reducing inflammation through targeted cooling.', category: 'Topical Pain Relief' }
// ];

// const LEADERSHIP = [
//     { id: 1, name: 'Vrushali Randive', role: 'Director', bio: 'Driving the strategic vision of Stylos Healthcare with a focus on ethical growth and operational excellence.', quote: 'Our commitment is to integrity-led healthcare solutions that truly matter.', type: 'director' },
//     { id: 2, name: 'Pallavi Charhate', role: 'Director', bio: 'Championing innovation and quality assurance to ensure Stylos sets new benchmarks in the pharmaceutical sector.', quote: 'Quality is not an act, it is our core habit.', type: 'director' },
//     { id: 3, name: 'Madan Randive', role: 'CEO & Head of Marketing and Sales', bio: 'Leading global expansion and market penetration with over two decades of pharmaceutical sales expertise.', quote: 'Connecting breakthrough science with the patients who need it most.', type: 'executive' },
//     { id: 4, name: 'Sachin Charhate', role: 'CFO & Technical Director', bio: 'Overseeing financial strategy and technical operations, ensuring robust and compliant manufacturing processes.', quote: 'Precision in our operations translates to precision in our formulations.', type: 'executive' }
// ];

// const CORE_VALUES = [
//     { icon: <Award />, title: 'Quality', desc: 'Uncompromising standards in every formulation we produce.' },
//     { icon: <FlaskConical />, title: 'Innovation', desc: 'Pioneering future-ready healthcare and delivery solutions.' },
//     { icon: <ShieldCheck />, title: 'Integrity', desc: 'Absolute ethical transparency in all our global practices.' },
//     { icon: <HeartPulse />, title: 'Customer Focus', desc: 'Patient-centric approaches to modern medicine.' },
//     { icon: <Globe />, title: 'Collaboration', desc: 'Partnering purposefully for a healthier global tomorrow.' }
// ];

// // --- COMPONENTS ---

// const Button = ({ children, variant = 'primary', className = '', onClick }) => {
//     const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-in-out cursor-pointer active:scale-95 text-sm uppercase tracking-wider";
//     const variants = {
//         primary: "bg-[#0284c7] text-white hover:bg-[#0369a1] shadow-md shadow-[#0284c7]/20 hover:shadow-lg",
//         secondary: "bg-[#0c4a6e] text-white hover:bg-[#082f49] shadow-md",
//         outline: "border border-[#0c4a6e] text-[#0c4a6e] hover:bg-[#f0f9ff]",
//         white: "bg-white text-[#0c4a6e] hover:bg-slate-50 shadow-md"
//     };
//     return (
//         <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
//             {children}
//         </button>
//     );
// };

// const SectionHeading = ({ subtitle, title, centered = false }) => (
//     <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
//         <span className="text-[#0284c7] font-semibold tracking-widest uppercase text-xs mb-4 block">{subtitle}</span>
//         <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c4a6e] tracking-tight">{title}</h2>
//     </div>
// );

// // --- LAYOUT COMPONENTS ---

// const Navbar = ({ currentPath, setCurrentPath }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [scrolled, setScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 20);
//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     const navLinks = [
//         { name: 'Home', path: 'home' },
//         { name: 'About Us', path: 'about' },
//         { name: 'Products', path: 'products' },
//         { name: 'Quality & Innovation', path: 'quality' },
//         { name: 'Leadership', path: 'leadership' },
//         { name: 'Contact Us', path: 'contact' },
//     ];

//     const handleNav = (path) => {
//         setCurrentPath(path);
//         setIsOpen(false);
//         window.scrollTo(0, 0);
//     };

//     return (
//         <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md border-slate-200 py-3 shadow-sm' : 'bg-white border-transparent py-5'}`}>
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex justify-between items-center">
//                     {/* Logo - Cleaner, typographic */}
//                     <div className="flex items-center cursor-pointer group" onClick={() => handleNav('home')}>
//                         <div className="mr-3 text-[#0284c7]">
//                             <Microscope className="w-8 h-8 stroke-[1.5]" />
//                         </div>
//                         <div className="flex flex-col">
//                             <h1 className="text-xl md:text-2xl font-bold text-[#0c4a6e] leading-none tracking-tight">Stylos</h1>
//                             <span className="text-[9px] md:text-[10px] text-slate-500 font-medium tracking-[0.2em] uppercase mt-1">Healthcare</span>
//                         </div>
//                     </div>

//                     {/* Desktop Nav */}
//                     <div className="hidden lg:flex items-center space-x-8">
//                         {navLinks.map((link) => (
//                             <button
//                                 key={link.path}
//                                 onClick={() => handleNav(link.path)}
//                                 className={`text-sm font-medium transition-colors hover:text-[#0284c7] ${currentPath === link.path ? 'text-[#0284c7]' : 'text-slate-600'}`}
//                             >
//                                 {link.name}
//                             </button>
//                         ))}
//                         <Button variant="primary" onClick={() => handleNav('contact')}>Enquire Now</Button>
//                     </div>

//                     {/* Mobile Menu Toggle */}
//                     <div className="lg:hidden flex items-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-[#0c4a6e] hover:text-[#0284c7] transition-colors">
//                             {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile Nav */}
//             <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
//                 <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
//                     {navLinks.map((link) => (
//                         <button
//                             key={link.path}
//                             onClick={() => handleNav(link.path)}
//                             className={`block w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${currentPath === link.path ? 'bg-[#f0f9ff] text-[#0284c7]' : 'text-slate-600 hover:bg-slate-50'}`}
//                         >
//                             {link.name}
//                         </button>
//                     ))}
//                     <div className="pt-4 px-4">
//                         <Button variant="primary" className="w-full" onClick={() => handleNav('contact')}>Enquire Now</Button>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// const Footer = ({ setCurrentPath }) => (
//     <footer className="bg-[#0c4a6e] text-slate-300 pt-20 pb-10 border-t border-[#082f49]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
//                 <div>
//                     <div className="flex items-center mb-6 text-white">
//                         <Microscope className="w-6 h-6 mr-2 text-[#0284c7]" />
//                         <h2 className="text-2xl font-bold tracking-tight">Stylos</h2>
//                     </div>
//                     <p className="text-slate-400 mb-6 text-sm leading-relaxed">
//                         Innovating a Healthier Tomorrow. A premier pharmaceutical organization setting global standards in clinical excellence.
//                     </p>
//                     <div className="text-xs text-slate-500 font-mono">
//                         CIN: U46487PN2026PTC250780
//                     </div>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Corporate</h3>
//                     <ul className="space-y-3">
//                         {['Home', 'About Us', 'Products', 'Leadership', 'Contact Us'].map((item) => (
//                             <li key={item}>
//                                 <button
//                                     onClick={() => { setCurrentPath(item.toLowerCase().split(' ')[0]); window.scrollTo(0, 0); }}
//                                     className="hover:text-white transition-colors text-sm flex items-center group"
//                                 >
//                                     <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0 text-[#0284c7]" />
//                                     {item}
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Formulations</h3>
//                     <ul className="space-y-3">
//                         {['NEOTOFAST', 'OSISTY', 'NEOGENZ', 'STYFLEKS MR', 'STYCOSYS'].map((item) => (
//                             <li key={item}>
//                                 <button
//                                     onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                                     className="hover:text-white transition-colors text-sm flex items-center group"
//                                 >
//                                     <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0 text-[#0284c7]" />
//                                     {item}
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <div>
//                     <h3 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Contact</h3>
//                     <ul className="space-y-4">
//                         <li className="flex items-start">
//                             <MapPin className="w-4 h-4 text-[#0284c7] mr-3 mt-1 shrink-0" />
//                             <span className="text-sm leading-relaxed">Survey No. 105/1, Shop No. 19, Runal Gagarrial, Dehu, Pune – 412101</span>
//                         </li>
//                         <li className="flex items-center">
//                             <Mail className="w-4 h-4 text-[#0284c7] mr-3 shrink-0" />
//                             <span className="text-sm">styloshealthcare@gmail.com</span>
//                         </li>
//                     </ul>
//                 </div>
//             </div>

//             <div className="border-t border-[#082f49] pt-8 flex flex-col md:flex-row justify-between items-center">
//                 <p className="text-slate-500 text-sm mb-4 md:mb-0">
//                     &copy; {new Date().getFullYear()} Stylos Healthcare Pvt. Ltd. All rights reserved.
//                 </p>
//                 <div className="flex space-x-6 text-sm text-slate-500">
//                     <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
//                     <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
//                     <span className="cursor-pointer hover:text-white transition-colors">Medical Disclaimer</span>
//                 </div>
//             </div>
//         </div>
//     </footer>
// );

// // --- PAGE COMPONENTS ---

// const HeroCarousel = ({ setCurrentPath }) => {
//     const [current, setCurrent] = useState(0);

//     const slides = [
//         {
//             title: "Innovating a Healthier Tomorrow",
//             desc: "Setting a new global standard in pharmaceutical excellence and clinical precision.",
//             bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop",
//         },
//         {
//             title: "Science-Driven. Integrity-Led.",
//             desc: "Our formulations are backed by rigorous research and uncompromising ethical standards.",
//             bgImage: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop",
//         },
//         {
//             title: "Trusted Healthcare Solutions",
//             desc: "Delivering targeted efficacy in every formulation to enhance global health outcomes.",
//             bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
//         }
//     ];

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//         }, 6000);
//         return () => clearInterval(timer);
//     }, [slides.length]);

//     return (
//         <div className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#0c4a6e]">
//             {slides.map((slide, index) => (
//                 <div
//                     key={index}
//                     className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
//                 >
//                     <div className="absolute inset-0 bg-[#0c4a6e]/60 mix-blend-multiply z-10"></div>
//                     <div className="absolute inset-0 bg-gradient-to-r from-[#0c4a6e]/90 via-[#0c4a6e]/50 to-transparent z-10"></div>
//                     <img src={slide.bgImage} alt="Pharmaceutical background" className="absolute inset-0 w-full h-full object-cover scale-105 transform transition-transform duration-[10000ms] ease-linear" />

//                     <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
//                         <div className="max-w-2xl mt-20">
//                             <Reveal direction="up" delay={200}>
//                                 <span className="inline-block py-1.5 px-4 rounded-full bg-[#0284c7]/20 border border-[#0284c7]/30 text-sky-100 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-sm">
//                                     Stylos Healthcare
//                                 </span>
//                             </Reveal>
//                             <Reveal direction="up" delay={400}>
//                                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
//                                     {slide.title}
//                                 </h2>
//                             </Reveal>
//                             <Reveal direction="up" delay={600}>
//                                 <p className="text-lg md:text-xl text-sky-100/80 mb-10 leading-relaxed font-light max-w-xl">
//                                     {slide.desc}
//                                 </p>
//                             </Reveal>
//                             <Reveal direction="up" delay={800}>
//                                 <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
//                                     <Button variant="primary" onClick={() => setCurrentPath('products')}>Explore Formulations</Button>
//                                     <Button variant="outline" className="border-sky-200/30 text-white hover:bg-white hover:text-[#0c4a6e]" onClick={() => setCurrentPath('about')}>Corporate Profile</Button>
//                                 </div>
//                             </Reveal>
//                         </div>
//                     </div>
//                 </div>
//             ))}

//             {/* Controls */}
//             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
//                 {slides.map((_, idx) => (
//                     <button
//                         key={idx}
//                         onClick={() => setCurrent(idx)}
//                         className={`w-12 h-1 rounded-full transition-all duration-300 ${idx === current ? 'bg-[#0284c7]' : 'bg-white/20 hover:bg-white/40'}`}
//                         aria-label={`Go to slide ${idx + 1}`}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };

// const Home = ({ setCurrentPath }) => (
//     <div className="bg-white">
//         <HeroCarousel setCurrentPath={setCurrentPath} />

//         {/* About Preview */}
//         <section className="py-32">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//                     <div>
//                         <Reveal direction="up">
//                             <SectionHeading subtitle="Corporate Overview" title="Clinical Precision. Human Compassion." />
//                         </Reveal>
//                         <Reveal direction="up" delay={100}>
//                             <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
//                                 At Stylos Healthcare, we believe that every formulation is a promise of a healthier tomorrow. Based in Pune, India, our research-driven approach ensures that our products meet the highest global standards of efficacy and safety.
//                             </p>
//                         </Reveal>
//                         <Reveal direction="up" delay={200}>
//                             <p className="text-slate-500 leading-relaxed mb-10 font-light">
//                                 We operate with uncompromising ethical business practices, ensuring that customer trust and patient well-being remain at the core of everything we do. From stringent quality protocols to future-ready innovation, Stylos is a partner recognized for institutional integrity.
//                             </p>
//                         </Reveal>
//                         <Reveal direction="up" delay={300}>
//                             <div className="flex space-x-8 mb-10 border-t border-slate-100 pt-8">
//                                 <div>
//                                     <span className="block text-3xl font-bold text-[#0c4a6e] mb-1">100%</span>
//                                     <span className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Regulatory Compliant</span>
//                                 </div>
//                                 <div>
//                                     <span className="block text-3xl font-bold text-[#0c4a6e] mb-1">ISO</span>
//                                     <span className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Quality Standard</span>
//                                 </div>
//                             </div>
//                         </Reveal>
//                         <Reveal direction="up" delay={400}>
//                             <button
//                                 className="text-[#0284c7] font-semibold text-sm tracking-wider uppercase flex items-center group hover:text-[#0c4a6e] transition-colors"
//                                 onClick={() => { setCurrentPath('about'); window.scrollTo(0, 0); }}
//                             >
//                                 Read Our Story <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
//                             </button>
//                         </Reveal>
//                     </div>
//                     <Reveal direction="left" delay={200}>
//                         <div className="relative">
//                             <div className="absolute inset-0 bg-slate-100 rounded-xl transform translate-x-4 translate-y-4 -z-10"></div>
//                             <img
//                                 src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop"
//                                 alt="Medical Research"
//                                 className="rounded-xl shadow-lg object-cover h-[500px] w-full"
//                             />
//                         </div>
//                     </Reveal>
//                 </div>
//             </div>
//         </section>

//         {/* Core Values - Professional Redesign */}
//         <section className="py-32 bg-[#f8fafc] border-y border-slate-100">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <div className="flex flex-col md:flex-row justify-between items-end mb-16">
//                         <SectionHeading subtitle="Our Core Values" title="The Pillars of Stylos" />
//                         <p className="text-slate-500 max-w-md pb-4 font-light">
//                             Our operational philosophy is built on five uncompromising pillars that dictate every decision, formulation, and partnership.
//                         </p>
//                     </div>
//                 </Reveal>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
//                     {CORE_VALUES.map((value, idx) => (
//                         <Reveal key={idx} direction="up" delay={idx * 100}>
//                             <div className={`p-8 lg:p-10 h-full group hover:bg-[#f0f9ff] transition-colors duration-300 ${idx !== 0 ? 'border-t md:border-t-0 md:border-l border-slate-200' : ''}`}>
//                                 <div className="text-[#0284c7] bg-[#f0f9ff] w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#0284c7] group-hover:text-white transition-colors duration-300">
//                                     {React.cloneElement(value.icon, { className: "w-6 h-6 stroke-[1.5]" })}
//                                 </div>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e] mb-3 group-hover:text-[#0284c7] transition-colors">{value.title}</h3>
//                                 <p className="text-slate-500 text-sm leading-relaxed font-light">{value.desc}</p>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>

//         {/* Product Showcase - Sleeker */}
//         <section className="py-32 bg-white">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <div className="flex flex-col md:flex-row justify-between items-end mb-16">
//                         <SectionHeading subtitle="Formulations" title="Advanced Therapeutics" />
//                         <Button variant="outline" className="hidden md:flex mb-12" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//                             View Complete Portfolio
//                         </Button>
//                     </div>
//                 </Reveal>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {PRODUCTS.map((product, idx) => (
//                         <Reveal key={product.id} direction="up" delay={idx * 100}>
//                             <div className="group border border-slate-200 rounded-xl p-8 hover:border-[#0284c7] hover:shadow-lg transition-all duration-300 bg-white flex flex-col h-full relative overflow-hidden">
//                                 <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-[#0284c7] transition-colors"></div>
//                                 <div className="flex justify-between items-start mb-6">
//                                     <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 bg-slate-100 text-slate-600 rounded">
//                                         {product.category}
//                                     </span>
//                                 </div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{product.name}</h3>
//                                 <p className="text-[#0284c7] text-sm font-medium mb-4">{product.sub}</p>
//                                 <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow font-light">
//                                     {product.desc}
//                                 </p>
//                                 <button
//                                     onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}
//                                     className="text-[#0c4a6e] text-sm font-semibold tracking-wider uppercase flex items-center group-hover:text-[#0284c7] transition-colors mt-auto"
//                                 >
//                                     Clinical Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
//                                 </button>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//                 <Button variant="outline" className="w-full mt-8 md:hidden" onClick={() => { setCurrentPath('products'); window.scrollTo(0, 0); }}>
//                     View Complete Portfolio
//                 </Button>
//             </div>
//         </section>

//         {/* Why Choose Stylos - Clinical List */}
//         <section className="py-0 flex flex-col lg:flex-row bg-[#0c4a6e] border-y border-[#082f49]">
//             <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
//                 <Reveal direction="up">
//                     <span className="text-[#0284c7] font-semibold tracking-widest uppercase text-xs mb-4 block">Institutional Value</span>
//                     <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-12 leading-[1.2]">Investor-Ready.<br />Clinically Proven.</h2>
//                 </Reveal>
//                 <ul className="space-y-8">
//                     {[
//                         { title: 'Scientific Rigor', desc: 'Exhaustive clinical evaluation for every marketed product.' },
//                         { title: 'Premium Quality Standards', desc: 'Manufactured in state-of-the-art, globally compliant facilities.' },
//                         { title: 'Ethical Transparency', desc: 'Absolute integrity in supply chain and clinical reporting.' },
//                         { title: 'Patient-Centric Approach', desc: 'Formulations prioritized for maximum efficacy and safety profiles.' }
//                     ].map((item, idx) => (
//                         <Reveal key={idx} direction="up" delay={idx * 150}>
//                             <li className="flex items-start">
//                                 <div className="mt-1 mr-4">
//                                     <CheckCircle2 className="w-5 h-5 text-[#0284c7]" />
//                                 </div>
//                                 <div>
//                                     <h4 className="text-white font-medium text-lg mb-1">{item.title}</h4>
//                                     <p className="text-sky-100/60 text-sm font-light leading-relaxed">{item.desc}</p>
//                                 </div>
//                             </li>
//                         </Reveal>
//                     ))}
//                 </ul>
//             </div>
//             <div className="lg:w-1/2 min-h-[400px] lg:min-h-full bg-[url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-90"></div>
//         </section>

//         {/* Leadership Preview */}
//         <section className="py-32 bg-[#f8fafc]">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <Reveal direction="up">
//                     <SectionHeading subtitle="Executive Board" title="Guided by Visionaries" centered />
//                 </Reveal>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
//                     {LEADERSHIP.map((leader, idx) => (
//                         <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                             <div className="group bg-white p-6 rounded-xl border border-slate-200 hover:border-[#0284c7] transition-colors shadow-sm text-center h-full">
//                                 <div className="w-24 h-24 mx-auto rounded-lg bg-slate-100 mb-6 overflow-hidden relative">
//                                     <img
//                                         src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=200`}
//                                         alt={leader.name}
//                                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
//                                     />
//                                 </div>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e]">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mt-2">{leader.role}</p>
//                             </div>
//                         </Reveal>
//                     ))}
//                 </div>
//                 <Reveal direction="up" delay={400}>
//                     <div className="text-center">
//                         <button
//                             className="text-[#0c4a6e] font-semibold text-sm tracking-wider uppercase inline-flex items-center hover:text-[#0284c7] transition-colors"
//                             onClick={() => { setCurrentPath('leadership'); window.scrollTo(0, 0); }}
//                         >
//                             View Full Leadership <ArrowRight className="w-4 h-4 ml-2" />
//                         </button>
//                     </div>
//                 </Reveal>
//             </div>
//         </section>

//         {/* Contact CTA */}
//         <section className="py-32 bg-white relative overflow-hidden border-t border-slate-100">
//             <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#f0f9ff] to-transparent pointer-events-none"></div>
//             <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
//                 <Reveal direction="up">
//                     <h2 className="text-3xl md:text-5xl font-bold text-[#0c4a6e] mb-6 tracking-tight">Initiate a Partnership</h2>
//                     <p className="text-lg text-slate-500 mb-10 font-light max-w-2xl mx-auto">
//                         Join us in advancing global healthcare. Whether you are an institutional investor, distributor, or medical professional, our corporate relations team is ready to connect.
//                     </p>
//                     <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
//                         <Button variant="primary" onClick={() => { setCurrentPath('contact'); window.scrollTo(0, 0); }}>
//                             Contact Corporate Office
//                         </Button>
//                         <Button variant="outline" onClick={() => window.location.href = 'mailto:styloshealthcare@gmail.com'}>
//                             Email Directly
//                         </Button>
//                     </div>
//                 </Reveal>
//             </div>
//         </section>
//     </div>
// );

// const About = () => (
//     <div className="pt-24 pb-32 bg-white">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4 relative overflow-hidden">
//             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative z-10 tracking-tight">Corporate Profile</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase relative z-10">Stylos Healthcare Pvt. Ltd.</p>
//             </Reveal>
//         </div>

//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-24">
//             <Reveal direction="up">
//                 <section>
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-6">Who We Are</h2>
//                     <div className="prose prose-lg prose-slate text-slate-600 font-light">
//                         <p>
//                             Stylos Healthcare Pvt. Ltd. is a pioneering pharmaceutical organization headquartered in Pune, India. Founded with a singular mandate to elevate the standard of patient care globally, we are dedicated to the rigorous research, development, and distribution of high-quality, scientifically validated formulations.
//                         </p>
//                         <p className="mt-4">
//                             We operate at the critical intersection of clinical precision and human accessibility, ensuring that every therapeutic product carrying the Stylos insignia represents a beacon of trust, established efficacy, and uncompromising safety for medical professionals and the patients they serve.
//                         </p>
//                     </div>
//                 </section>
//             </Reveal>

//             <div className="w-full h-px bg-slate-200"></div>

//             <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
//                 <Reveal direction="up">
//                     <div>
//                         <h2 className="text-2xl font-bold text-[#0c4a6e] mb-4">Our Purpose</h2>
//                         <p className="text-slate-600 font-light leading-relaxed">
//                             To bridge the structural gap between advanced medical science and accessible healthcare. We exist to engineer therapeutic solutions that transcend symptom management, aiming fundamentally to restore and preserve patient quality of life.
//                         </p>
//                     </div>
//                 </Reveal>
//                 <Reveal direction="up" delay={200}>
//                     <div>
//                         <h2 className="text-2xl font-bold text-[#0c4a6e] mb-4">Corporate Vision</h2>
//                         <p className="text-slate-600 font-light leading-relaxed">
//                             To emerge as the definitive global benchmark in the pharmaceutical sector, recognized unequivocally not merely by the volume of our formulations, but by their undeniable clinical quality, continuous innovation, and measurable positive impact on global health metrics.
//                         </p>
//                     </div>
//                 </Reveal>
//             </section>

//             <div className="w-full h-px bg-slate-200"></div>

//             <Reveal direction="up">
//                 <section>
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-12 text-center">Brand Essence</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <ShieldCheck className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Institutional Trust</h3>
//                             <p className="text-sm text-slate-500 font-light">Established through consistent, uncompromising ethical and clinical practices.</p>
//                         </div>
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <Activity className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Scientific Excellence</h3>
//                             <p className="text-sm text-slate-500 font-light">Rooted in deep clinical research and absolute formulation precision.</p>
//                         </div>
//                         <div className="text-center p-8 bg-[#f8fafc] border border-slate-200 rounded-xl">
//                             <Microscope className="w-8 h-8 text-[#0284c7] mx-auto mb-6 stroke-[1.5]" />
//                             <h3 className="font-bold text-[#0c4a6e] mb-3">Patient-Centricity</h3>
//                             <p className="text-sm text-slate-500 font-light">Every strategic decision prioritizes end-patient safety and well-being.</p>
//                         </div>
//                     </div>
//                 </section>
//             </Reveal>
//         </div>
//     </div>
// );

// const Products = () => (
//     <div className="pt-24 pb-32 bg-[#f8fafc]">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4 relative overflow-hidden">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative z-10 tracking-tight">Product Portfolio</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase relative z-10">Precision Therapeutics</p>
//             </Reveal>
//         </div>

//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-12">
//             {PRODUCTS.map((product, idx) => (
//                 <Reveal key={product.id} direction="up" delay={idx * 100}>
//                     <div className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''} hover:shadow-md transition-shadow`}>

//                         {/* Product Image Placeholder */}
//                         <div className={`md:w-2/5 bg-slate-50 p-12 flex items-center justify-center relative overflow-hidden group border-b md:border-b-0 ${idx % 2 !== 0 ? 'md:border-l' : 'md:border-r'} border-slate-200`}>
//                             <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#0284c7]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                             {/* Simulated 3D Box / Packaging Placeholder */}
//                             <div className="w-48 h-64 bg-white rounded-lg shadow-lg flex flex-col items-center justify-center border border-slate-100 transform group-hover:scale-105 transition-transform duration-500 relative z-10">
//                                 <Pill className="w-12 h-12 text-[#0c4a6e] mb-4 stroke-[1.5]" />
//                                 <h3 className="font-bold text-[#0c4a6e] tracking-widest text-center px-2">{product.name}</h3>
//                                 <span className="text-[9px] text-slate-400 mt-2 uppercase tracking-widest">{product.category}</span>
//                             </div>
//                         </div>

//                         {/* Product Details */}
//                         <div className="md:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
//                             <span className="text-[10px] font-bold text-[#0284c7] uppercase tracking-widest mb-3 block">{product.category}</span>
//                             <h2 className="text-3xl font-bold text-[#0c4a6e] mb-1">{product.name}</h2>
//                             <h3 className="text-sm text-slate-500 mb-6 font-medium">{product.sub}</h3>

//                             <p className="text-slate-600 leading-relaxed mb-8 font-light text-lg">
//                                 {product.desc}
//                             </p>

//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-100 mt-auto">
//                                 <div>
//                                     <h4 className="font-semibold text-[#0c4a6e] mb-3 text-xs uppercase tracking-wider">Clinical Value</h4>
//                                     <ul className="text-sm text-slate-500 space-y-2 font-light">
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-2" /> High Bioavailability</li>
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-2" /> Strict Quality Control</li>
//                                         <li className="flex items-center"><ChevronRight className="w-3 h-3 text-[#0284c7] mr-2" /> Proven Efficacy</li>
//                                     </ul>
//                                 </div>
//                                 <div>
//                                     <h4 className="font-semibold text-[#0c4a6e] mb-3 text-xs uppercase tracking-wider">Therapeutic Focus</h4>
//                                     <p className="text-sm text-slate-500 font-light leading-relaxed">
//                                         Engineered for targeted delivery and optimized patient outcomes within the field of {product.category.toLowerCase()}.
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </Reveal>
//             ))}

//             <Reveal direction="up">
//                 <div className="mt-20 p-6 bg-white border border-slate-200 rounded-lg text-sm text-slate-500 font-light">
//                     <p><strong className="font-semibold text-slate-700">Medical Disclaimer:</strong> The product information presented here is for general informational and corporate overview purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified physician with any questions regarding a medical condition or therapeutic intervention.</p>
//                 </div>
//             </Reveal>
//         </div>
//     </div>
// );

// const Quality = () => (
//     <div className="pt-24 pb-32 bg-white">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Quality & Innovation</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">The Science Behind Stylos</p>
//             </Reveal>
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
//                 <Reveal direction="up">
//                     <div>
//                         <h2 className="text-3xl font-bold text-[#0c4a6e] mb-6 tracking-tight">Research-Driven Formulation</h2>
//                         <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light">
//                             At Stylos Healthcare, innovation is not merely a department; it is our foundational mindset. We invest heavily in advanced research and development infrastructure to engineer formulations that address complex global medical needs. Our R&D pipeline is aggressively focused on enhancing drug delivery systems, maximizing bioavailability, and minimizing adverse effect profiles.
//                         </p>
//                         <ul className="space-y-4">
//                             {[
//                                 'Advanced clinical trials framework integration',
//                                 'Rigorous bio-equivalence and stability studies',
//                                 'Next-generation active pharmaceutical ingredient (API) sourcing'
//                             ].map((item, i) => (
//                                 <li key={i} className="flex items-center text-slate-700 text-sm font-medium">
//                                     <CheckCircle2 className="w-5 h-5 text-[#0284c7] mr-3 shrink-0" /> {item}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 </Reveal>
//                 <Reveal direction="left" delay={200}>
//                     <div className="rounded-xl overflow-hidden relative">
//                         <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" alt="Laboratory" className="w-full h-auto" />
//                         <div className="absolute inset-0 bg-[#0c4a6e]/10 mix-blend-multiply"></div>
//                     </div>
//                 </Reveal>
//             </div>

//             <Reveal direction="up">
//                 <div className="bg-[#f8fafc] border border-slate-200 rounded-xl p-10 lg:p-16">
//                     <h2 className="text-3xl font-bold text-[#0c4a6e] mb-12 text-center tracking-tight">Stringent Quality Protocols</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         {[
//                             { title: 'Regulatory Compliance', desc: '100% adherence to global pharmacopeia standards and strict oversight by local regulatory bodies.', icon: <ShieldCheck /> },
//                             { title: 'Ethical Manufacturing', desc: 'Sustainable, clean-room environments ensuring absolute protection for both product integrity and personnel.', icon: <Activity /> },
//                             { title: 'Continuous Auditing', desc: 'Rigorous internal and independent external quality assurance audits executed at every supply chain node.', icon: <Microscope /> }
//                         ].map((item, i) => (
//                             <div key={i} className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
//                                 <div className="text-[#0284c7] mb-6">
//                                     {React.cloneElement(item.icon, { className: "w-8 h-8 stroke-[1.5]" })}
//                                 </div>
//                                 <h3 className="text-lg font-bold text-[#0c4a6e] mb-3">{item.title}</h3>
//                                 <p className="text-slate-500 text-sm leading-relaxed font-light">{item.desc}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </Reveal>

//         </div>
//     </div>
// );

// const LeadershipPage = () => (
//     <div className="pt-24 pb-32 bg-[#f8fafc]">
//         <div className="bg-[#0c4a6e] py-24 text-center px-4">
//             <Reveal direction="up">
//                 <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Executive Leadership</h1>
//                 <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">The Minds Driving Healthcare Forward</p>
//             </Reveal>
//         </div>

//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">

//             <Reveal direction="up">
//                 <h2 className="text-xl font-bold text-[#0c4a6e] mb-8 uppercase tracking-widest border-b border-slate-200 pb-4">Board of Directors</h2>
//             </Reveal>
//             <div className="grid grid-cols-1 gap-8 mb-20">
//                 {LEADERSHIP.filter(l => l.type === 'director').map((leader, idx) => (
//                     <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                         <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8">
//                             <div className="w-32 h-32 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
//                                 <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=300`} alt={leader.name} className="w-full h-full object-cover grayscale" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mb-4">{leader.role}</p>
//                                 <p className="text-slate-600 text-sm leading-relaxed mb-4 font-light">{leader.bio}</p>
//                                 <blockquote className="border-l-2 border-[#0284c7] pl-4 italic text-slate-500 text-sm">
//                                     "{leader.quote}"
//                                 </blockquote>
//                             </div>
//                         </div>
//                     </Reveal>
//                 ))}
//             </div>

//             <Reveal direction="up">
//                 <h2 className="text-xl font-bold text-[#0c4a6e] mb-8 uppercase tracking-widest border-b border-slate-200 pb-4">Executive Management</h2>
//             </Reveal>
//             <div className="grid grid-cols-1 gap-8">
//                 {LEADERSHIP.filter(l => l.type === 'executive').map((leader, idx) => (
//                     <Reveal key={leader.id} direction="up" delay={idx * 100}>
//                         <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8">
//                             <div className="w-32 h-32 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
//                                 <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=f0f9ff&color=0c4a6e&size=300`} alt={leader.name} className="w-full h-full object-cover grayscale" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-bold text-[#0c4a6e] mb-1">{leader.name}</h3>
//                                 <p className="text-[#0284c7] text-xs font-semibold uppercase tracking-wider mb-4">{leader.role}</p>
//                                 <p className="text-slate-600 text-sm leading-relaxed mb-4 font-light">{leader.bio}</p>
//                                 <blockquote className="border-l-2 border-[#0284c7] pl-4 italic text-slate-500 text-sm">
//                                     "{leader.quote}"
//                                 </blockquote>
//                             </div>
//                         </div>
//                     </Reveal>
//                 ))}
//             </div>

//         </div>
//     </div>
// );

// const Contact = () => {
//     const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });
//     const [submitted, setSubmitted] = useState(false);

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setSubmitted(true);
//         setTimeout(() => { setSubmitted(false); setFormData({ name: '', email: '', organization: '', message: '' }); }, 3000);
//     };

//     return (
//         <div className="pt-24 pb-32 bg-white">
//             <div className="bg-[#0c4a6e] py-24 text-center px-4">
//                 <Reveal direction="up">
//                     <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Corporate Relations</h1>
//                     <p className="text-[#0284c7] text-sm font-semibold tracking-widest uppercase">Global Partnership Inquiries</p>
//                 </Reveal>
//             </div>

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

//                     {/* Contact Details */}
//                     <Reveal direction="up">
//                         <div>
//                             <h2 className="text-2xl font-bold text-[#0c4a6e] mb-8 tracking-tight">Registered Headquarters</h2>

//                             <div className="space-y-8 mb-12">
//                                 <div className="flex items-start">
//                                     <MapPin className="text-[#0284c7] w-5 h-5 mr-4 mt-1 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Address</h4>
//                                         <p className="text-slate-600 font-light leading-relaxed text-sm">
//                                             Survey No. 105/1, Shop No. 19,<br />
//                                             Runal Gagarrial, Dehu,<br />
//                                             Pune – 412101, Maharashtra, India
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-start">
//                                     <Mail className="text-[#0284c7] w-5 h-5 mr-4 mt-0.5 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Electronic Mail</h4>
//                                         <a href="mailto:styloshealthcare@gmail.com" className="text-slate-600 hover:text-[#0284c7] transition-colors text-sm font-light">styloshealthcare@gmail.com</a>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-start border-t border-slate-100 pt-8">
//                                     <Activity className="text-[#0284c7] w-5 h-5 mr-4 mt-0.5 shrink-0" />
//                                     <div>
//                                         <h4 className="font-semibold text-[#0c4a6e] text-sm uppercase tracking-wider mb-2">Corporate Identity Number</h4>
//                                         <p className="text-slate-600 font-mono text-xs">U46487PN2026PTC250780</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </Reveal>

//                     {/* Contact Form */}
//                     <Reveal direction="left" delay={200}>
//                         <div className="bg-[#f8fafc] p-8 md:p-10 rounded-xl border border-slate-200">
//                             <h2 className="text-xl font-bold text-[#0c4a6e] mb-8">Direct Communication Portal</h2>
//                             {submitted ? (
//                                 <div className="bg-white border border-[#0284c7]/30 text-[#0c4a6e] p-6 rounded-lg flex items-center text-sm font-medium">
//                                     <CheckCircle2 className="text-[#0284c7] w-5 h-5 mr-3" />
//                                     Inquiry received. A corporate representative will contact you shortly.
//                                 </div>
//                             ) : (
//                                 <form onSubmit={handleSubmit} className="space-y-5">
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                         <div>
//                                             <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Full Name</label>
//                                             <input
//                                                 type="text"
//                                                 id="name"
//                                                 required
//                                                 value={formData.name}
//                                                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                                 className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                             />
//                                         </div>
//                                         <div>
//                                             <label htmlFor="organization" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Organization</label>
//                                             <input
//                                                 type="text"
//                                                 id="organization"
//                                                 value={formData.organization}
//                                                 onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
//                                                 className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                             />
//                                         </div>
//                                     </div>
//                                     <div>
//                                         <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Corporate Email</label>
//                                         <input
//                                             type="email"
//                                             id="email"
//                                             required
//                                             value={formData.email}
//                                             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                                             className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white text-sm"
//                                         />
//                                     </div>
//                                     <div>
//                                         <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Inquiry Details</label>
//                                         <textarea
//                                             id="message"
//                                             required
//                                             rows={4}
//                                             value={formData.message}
//                                             onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                                             className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0284c7] focus:border-[#0284c7] outline-none transition-all bg-white resize-none text-sm"
//                                         />
//                                     </div>
//                                     <Button variant="primary" className="w-full py-3 mt-2">Submit Inquiry</Button>
//                                 </form>
//                             )}
//                         </div>
//                     </Reveal>

//                 </div>
//             </div>
//         </div>
//     );
// };


// // --- MAIN APP ENTRY ---

// export default function App() {
//     const [currentPath, setCurrentPath] = useState('home');

//     return (
//         <div className="min-h-screen font-sans text-slate-800 bg-white selection:bg-[#0284c7] selection:text-white">
//             <style dangerouslySetInnerHTML={{
//                 __html: `
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         body { font-family: 'Inter', sans-serif; }
//       `}} />

//             <Navbar currentPath={currentPath} setCurrentPath={setCurrentPath} />

//             <main className="min-h-screen">
//                 {currentPath === 'home' && <Home setCurrentPath={setCurrentPath} />}
//                 {currentPath === 'about' && <About />}
//                 {currentPath === 'products' && <Products />}
//                 {currentPath === 'quality' && <Quality />}
//                 {currentPath === 'leadership' && <LeadershipPage />}
//                 {currentPath === 'contact' && <Contact />}
//             </main>

//             <Footer setCurrentPath={setCurrentPath} />
//         </div>
//     );
// }