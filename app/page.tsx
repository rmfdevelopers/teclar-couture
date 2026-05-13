'use client';
import { useState, useEffect, useRef } from 'react';
import * as Lucide from 'lucide-react';
import Image from 'next/image';

const useScrollReveal = (threshold = 0.15) => {
  const [v, setV] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && setV(true), { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return { ref, v };
};

function SafeImage({ src, alt, fill, className, priority }: any) {
  const [e, setE] = useState(false);
  if (e) return <div className={`bg-neutral-900 flex items-center justify-center ${className}`}><Lucide.ImageOff className="opacity-20"/></div>;
  return <Image src={src} alt={alt} fill={fill} className={className} priority={priority} onError={() => setE(true)} unoptimized />;
}

export default function Page() {
  return (
    <main className="bg-black text-white min-h-screen">
      <section id="hero" className="relative h-screen">
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
        <SafeImage src="https://images.unsplash.com/photo-1661332306744-70f9ed1a7f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxtYWplc3RpYyUyMG5pZ2VyaWFuJTIwYnJpZGUlMjBpbiUyMGx1eHVyeSUyMGJsYWNrJTIwYW5kJTIwZ29sZCUyMGRyZXNzfGVufDF8MHx8fDE3Nzg2NjgxMDd8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="majestic nigerian bride in luxury black and gold dress" fill className="object-cover object-center h-full w-full" priority />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20">
          <h1 className="text-7xl font-heading tracking-tighter leading-[0.9]">Crafting the Legacy of Elegance</h1>
          <p className="text-2xl mt-4">Step into royalty. Discover the art of premium bespoke tailoring for the quintessential Teclar Bride.</p>
          <button className="bg-secondary py-4 px-8 text-lg mt-8">Book Consultation</button>
        </div>
      </section>
      <section id="features" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">The Teclar Experience</h2>
        <p className="text-2xl text-center mt-4">Uncompromising quality for the modern royalty.</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <Lucide.Scissors size={40} className="text-secondary" />
            <h3 className="text-3xl font-heading mt-4">Bespoke Tailoring</h3>
            <p className="text-lg mt-2">Every stitch is a tribute to your unique measurements and personal style.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <Lucide.Heart size={40} className="text-secondary" />
            <h3 className="text-3xl font-heading mt-4">Bridal Consultation</h3>
            <p className="text-lg mt-2">One-on-one sessions to design the gown of your dreams.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <Lucide.Globe size={40} className="text-secondary" />
            <h3 className="text-3xl font-heading mt-4">Global Shipping</h3>
            <p className="text-lg mt-2">Regal elegance delivered from Lagos to your doorstep anywhere in the world.</p>
          </div>
        </div>
      </section>
      <section id="gallery" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">The Lookbook</h2>
        <p className="text-2xl text-center mt-4">Explore our recent couture collections.</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <SafeImage src="https://images.unsplash.com/photo-1764593284741-e99a939c356e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxsdXh1cmlvdXMlMjBuaWdlcmlhbiUyMHdlZGRpbmclMjBmYXNoaW9uJTIwYmxhY2slMjBhbmQlMjBnb2xkJTIwdGhlbWV8ZW58MXwwfHx8MTc3ODY2ODEwN3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="luxury nigerian wedding fashion black and gold theme" fill className="object-cover object-center h-full w-full" priority />
          <SafeImage src="https://images.unsplash.com/photo-1661332306744-70f9ed1a7f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxsdXh1cmlvdXMlMjBuaWdlcmlhbiUyMHdlZGRpbmclMjBmYXNoaW9uJTIwYmxhY2klMjBhbmQlMjBnb2xkJTIwdGhlbWV8ZW58MXwwfHx8MTc3ODY2ODEwN3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="luxury nigerian wedding fashion black and gold theme" fill className="object-cover object-center h-full w-full" priority />
          <SafeImage src="https://images.unsplash.com/photo-1770777352506-c36821bf7da8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxsdXh1cmlvdXMlMjBuaWdlcmlhbiUyMHdlZGRpbmclMjBmYXNoaW9uJTIwYmxhY2klMjBhbmQlMjBnb2xkJTIwdGhlbWV8ZW58MXwwfHx8MTc3ODY2ODEwN3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="luxury nigerian wedding fashion black and gold theme" fill className="object-cover object-center h-full w-full" priority />
        </div>
      </section>
      <section id="products" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">The Collection</h2>
        <p className="text-2xl text-center mt-4">Handcrafted masterpieces available for custom order.</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">The Regal Aso-Ebi</h3>
            <p className="text-lg mt-2">Custom-tailored traditional attire featuring intricate hand-beading and premium lace.</p>
            <p className="text-lg mt-2">₦85,000</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">Bespoke Bridal Gown</h3>
            <p className="text-lg mt-2">Our signature wedding masterpiece designed exclusively for your special day.</p>
            <p className="text-lg mt-2">₦300,000</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">Signature Corset Dress</h3>
            <p className="text-lg mt-2">Architectural tailoring that cinches the waist and celebrates the silhouette.</p>
            <p className="text-lg mt-2">₦120,000</p>
          </div>
        </div>
      </section>
      <section id="about" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">Our Heritage</h2>
        <p className="text-2xl text-center mt-4">Teclar Couture is more than a fashion house; it is a sanctuary for elegance. Founded in Lagos, we specialize in bridal and bespoke garments that empower women to embrace their regal nature through meticulous craftsmanship.</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">1.6k+</h3>
            <p className="text-lg mt-2">Global Followers</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">2.7k+</h3>
            <p className="text-lg mt-2">Pieces Crafted</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">100%</h3>
            <p className="text-lg mt-2">Bespoke Quality</p>
          </div>
        </div>
      </section>
      <section id="testimonials" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">The Teclar Brides</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <p className="text-lg mt-2">My wedding gown was everything I imagined and more. I felt like a true queen.</p>
            <h3 className="text-2xl font-heading mt-4">Temilade A.</h3>
            <p className="text-lg mt-2">Lagos Bride</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <p className="text-lg mt-2">The fit of the corset is unmatched. The craftsmanship is truly world-class.</p>
            <h3 className="text-2xl font-heading mt-4">Onyinyechi K.</h3>
            <p className="text-lg mt-2">Bespoke Client</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <p className="text-lg mt-2">From consultation to delivery, the experience was seamless and professional.</p>
            <h3 className="text-2xl font-heading mt-4">Adeola R.</h3>
            <p className="text-lg mt-2">Fashion Enthusiast</p>
          </div>
        </div>
      </section>
      <section id="contact" className="py-32">
        <h2 className="text-6xl font-heading tracking-tighter leading-[0.9] text-center">Start Your Journey</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">Get in Touch</h3>
            <p className="text-lg mt-2">Contact us to schedule a consultation or to learn more about our bespoke services.</p>
            <a href="https://selar.com/8v8t6v7u2w" className="bg-secondary py-4 px-8 text-lg mt-8">Book Consultation</a>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl font-heading mt-4">Follow Us</h3>
            <p className="text-lg mt-2">Stay up-to-date with the latest news, collections, and behind-the-scenes peeks into the world of Teclar Couture.</p>