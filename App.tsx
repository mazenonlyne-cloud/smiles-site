import React from "react";
import { Car, Heart, Gift, Sparkles, Clapperboard, Users, Star, MapPin, Clock, Phone, MessageCircle, Mail, CalendarCheck, Scissors, Camera } from "lucide-react";
import photo1 from "container:///mnt/data/src/assets/9ec4f00247f6c733-img-u7531633237877249814-1.jpg";
import photo2 from "container:///mnt/data/src/assets/71278ff0862da396-img-u7531633237877249814-2.jpg";
import photo3 from "container:///mnt/data/src/assets/505cedd4fd5c2c85-img-u7531633237877249814-3.jpg";
import photo4 from "container:///mnt/data/src/assets/9db164bb900ff7de-img-u7531633237877249814-4.jpg";
import photo5 from "container:///mnt/data/src/assets/c88e84c32f9b422c-img-u7531633237877249814-5.jpg";
import photo6 from "container:///mnt/data/src/assets/80a6e06d7ee7e474-img-u7531633237877249814-6.jpg";
import photo7 from "container:///mnt/data/src/assets/1c3bb01c169405d9-img-u7531633237877249814-7.jpg";
import photo8 from "container:///mnt/data/src/assets/6e9bdb4c3c795bf9-img-u7531633237877249814-8.jpg";
import photo9 from "container:///mnt/data/src/assets/84d74944fd110a6d-img-u7531633237877249814-9.jpg";
import photo10 from "container:///mnt/data/src/assets/ad4ff3a4c8aa0a61-img-u7531633237877249814-10.jpg";
import storefront from "container:///mnt/data/src/assets/b5bce031118f16f9-img-u7531635186006662620-1.jpg";
import storefrontWide from "container:///mnt/data/src/assets/e2fcd803c4b046f5-img-u7531635846713736810-1.png";

const why = [
  { icon: Car, color: "#E63946", bg: "#FFE1E4", title: "Red Race Car Chairs", text: "Little drivers climb in, buckle up, and actually look forward to haircut day." },
  { icon: Heart, color: "#2A9DFF", bg: "#DDF0FF", title: "No-Tears Promise", text: "Gentle pacing, clear explanations, and plenty of patience for wiggles and worries." },
  { icon: Gift, color: "#7B61FF", bg: "#EAE6FF", title: "First Haircut Package $27", text: "A keepsake first-cut certificate and a tiny lock of hair to take home." },
  { icon: Sparkles, color: "#2EC4A6", bg: "#D8F5EE", title: "Clean & Bright", text: "A sunny, tidy shop where everything is easy to see, reach, and enjoy." },
  { icon: Clapperboard, color: "#FF8A00", bg: "#FFEED6", title: "Cartoons & Toys", text: "Favorite shows, toys, and friendly distractions make the chair time fly by." },
  { icon: Users, color: "#E63946", bg: "#FFE1E4", title: "Patient Stylists", text: "Kind, unhurried stylists who listen to kids and parents alike." },
];

const services = [
  { name: "Baby's First Haircut Package", price: "$27.00", time: "20 mins", note: "Certificate + keepsake lock of hair.", hot: true },
  { name: "Kids Cuts", price: "$25.00", time: "20 mins", note: "One simple price for all kids - adults welcome too!" },
  { name: "Kids Cut with Shampoo", price: "$33.00", time: "30 mins", note: "A gentle wash, cut, and happy finish." },
  { name: "Teen Cut (Ages 13 & up)", price: "$26.00", time: "30 mins", note: "Fresh, age-ready styles and clean-ups." },
  { name: "Buzz Cut", price: "$20.00", time: "20 mins", note: "Quick, neat, and easy to maintain." },
  { name: "Bang Trim", price: "$10.00", time: "10 mins", note: "A fast tidy-up between full cuts." },
  { name: "Kids Style", price: "$15.00", time: "20 mins", note: "Braids, buns, and special-day styling." },
  { name: "Womens Cut", price: "$33.00", time: "45 mins", note: "A relaxed cut for moms and grown-ups." },
  { name: "Mens Cut", price: "$27.00", time: "30 mins", note: "Sharp, simple, and ready in no time." },
  { name: "Seniors 65+", price: "$23.00", time: "20 mins", note: "Comfortable, unhurried, and friendly." },
  { name: "Beard Trim", price: "$17.00", time: "20 mins", note: "Neat edges and a clean shape." },
  { name: "Shampoo", price: "$8.00", time: "15 mins", note: "With Hot Soothing Face Towel." },
];

const photos = [
  { src: photo9, alt: "Little boy in red fire-truck car chair getting a haircut" },
  { src: photo3, alt: "Boy in red jeep chair with stylist" },
  { src: photo6, alt: "Boy in orange race-car chair, stylist cutting" },
  { src: photo2, alt: "Boy giving thumbs up in orange race-car chair" },
  { src: photo5, alt: "Boy on dad's lap getting a haircut" },
  { src: photo7, alt: "Boy on dad's lap, stylist cutting" },
  { src: photo1, alt: "Mens fade cut, side view" },
  { src: photo4, alt: "Mens fade, stylist behind" },
  { src: photo8, alt: "Mens fade, stylist in white shirt cutting" },
  { src: photo10, alt: "Shop storefront window" },
];

const reviews = [
  { name: "Sarah M.", stars: 5, text: "My son used to cry before haircuts. Now he asks when we can go back to the race car chair!" },
  { name: "Jessica L.", stars: 5, text: "So patient and sweet with my shy daughter. The first haircut package was such a special keepsake." },
  { name: "Amanda R.", stars: 5, text: "Clean, cheerful, and quick. The cartoons kept my little one happy the whole time." },
  { name: "Brittany K.", stars: 5, text: "Best kids cut in town. Kind stylists, no rush, and a perfect trim every single visit." },
  { name: "Melissa T.", stars: 5, text: "We brought the whole family. Everyone left smiling — and my toddler did not shed one tear." },
];

function Stars({ n = 5 }: { n?: number }) {
  return <div className="flex gap-1" aria-label={`${n} out of 5 stars`}>{Array.from({ length: n }).map((_, i) => <Star key={i} size={17} fill="#FFC93C" color="#FFC93C" />)}</div>;
}

export default function App() {
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      {/* TOP BANNER */}
      <div className="bg-[var(--berry)] text-white text-center px-4 py-2.5">
        <p className="font-display font-semibold text-[14px] sm:text-[16px] leading-snug">Now Live at smilesandstyleskidscuts.com — Book online anytime!</p>
      </div>

      {/* HEADER / HERO */}
      <header className="dotted-bg">
        <figure className="m-0 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-[40fr_60fr] gap-2 sm:gap-3">
            <img src={storefront} alt="Close-up of our shop windows with cartoon kids faces on glass and BOYS CUT, GIRLS CUT, WOMENS CUT, MENS CUT, MANI & PEDI, GLAMOUR PARTY text on the right window" className="w-full h-[150px] sm:h-[240px] lg:h-[280px] object-cover object-[50%_42%] block" />
            <img src={storefrontWide} alt="Full shop front with the big SMILES AND STYLES KIDS CUTS sign on top, stone pillar, and cartoon faces on all windows" className="w-full h-[200px] sm:h-[240px] lg:h-[280px] object-cover object-top block" />
          </div>
          <figcaption className="text-center px-4 py-2.5 text-[13px] sm:text-sm font-semibold text-[#5A5248]">Our shop - 1023 Yellowstone Ave Suite N, Pocatello, ID 83201</figcaption>
        </figure>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border-2 border-[var(--card-border)]">
            <Scissors size={18} color="#E63946" /><span className="font-display font-semibold text-[13px] sm:text-sm tracking-wide text-[#E63946]">POCATELLO • KIDS CUTS</span>
          </div>
          <h1 className="font-display font-bold leading-[0.95] mt-5 text-[clamp(2.6rem,8vw,5.2rem)]">
            Smiles and Styles<br /><span className="text-[#E63946]">Kids Cuts</span>
          </h1>
          <p className="font-display font-semibold text-[clamp(1.25rem,3.5vw,2rem)] mt-3">Where Every Haircut Ends With a Smile!</p>
          <p className="max-w-2xl mx-auto mt-4 text-[16px] sm:text-lg leading-relaxed font-semibold text-[#5A5248]">
            A bright, clean, kid-built salon made for no-tears cuts, first haircuts, and happy memories. Race car chairs, patient stylists, and cartoons included.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
            <a href="#services" className="bg-[var(--berry)] hover:bg-[var(--berry-dark)] text-white font-display font-semibold text-lg px-7 py-3.5 rounded-full shadow-lg inline-flex items-center justify-center gap-2"><CalendarCheck size={20} /> Book Now - Reserve Your Spot</a>
            <a href="https://wa.me/12082407012" target="_blank" rel="noopener" className="bg-[var(--sky)] hover:bg-[var(--sky-dark)] text-white font-display font-semibold text-lg px-7 py-3.5 rounded-full shadow-lg inline-flex items-center justify-center gap-2"><MessageCircle size={20} /> Book on WhatsApp - Instant Reply</a>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Race Car Chairs", "No-Tears Promise", "Walk-ins Welcome"].map(t => <span key={t} className="bg-white border-2 border-white rounded-full px-4 py-1.5 text-sm font-extrabold">{t}</span>)}
          </div>
        </div>
      </header>

      <main>
        {/* WHY */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="text-center">
            <p className="font-display font-semibold text-[#E63946] tracking-wide">WHY FAMILIES CHOOSE US</p>
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.2rem)] leading-tight mt-1">Why Pocatello Moms Love Us</h2>
            <p className="text-[#6B6257] font-semibold mt-2 max-w-xl mx-auto">A salon built for kids, whole family welcome — with comfort, patience, and lots of smiles.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-8">
            {why.map(item => (
              <article key={item.title} className="bg-white rounded-[24px] border-2 border-[var(--card-border)] card-shadow p-5 sm:p-6">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: item.bg }}><item.icon size={26} color={item.color} /></div>
                {item.title === "First Haircut Package $27" && <img src={photo9} alt="Little boy in red fire-truck car chair getting a haircut" className="w-full aspect-[16/9] object-cover object-top rounded-2xl mt-4 block" />}
                <h3 className="font-display font-semibold text-xl mt-4">{item.title}</h3>
                <p className="text-[#6B6257] leading-relaxed mt-1.5 font-semibold">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="bg-white border-y-4 border-[var(--sun)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <p className="font-display font-semibold text-[#2A9DFF] tracking-wide">OFFICIAL SQUARE PRICING</p>
                <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.2rem)] leading-tight">Our Services &amp; Prices</h2>
                <p className="text-[#6B6257] font-semibold mt-2">Simple prices. Happy cuts. No surprises.</p>
              </div>
              <div className="bg-[var(--sun-soft)] border-2 border-[var(--sun)] rounded-2xl px-5 py-3 font-display font-semibold">Walk-ins welcome • Tue–Sat</div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {services.map(s => (
                <article key={s.name} className="rounded-[20px] border-2 border-[#FFE08A] bg-[#FFFDF3] p-4 sm:p-5 flex gap-4 items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-lg leading-snug [overflow-wrap:anywhere]">{s.name} {s.hot && <span className="ml-1 align-middle inline-block bg-[var(--berry)] text-white text-[11px] px-2 py-0.5 rounded-full">MOST LOVED</span>}</h3>
                    <p className="text-[#6B6257] font-semibold text-[15px] mt-1">{s.note}</p>
                    <p className="text-sm font-bold text-[#2A9DFF] mt-2">{s.time}</p>
                  </div>
                  <div className="font-display font-bold text-[22px] sm:text-2xl text-[#E63946] shrink-0">{s.price}</div>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#gallery" className="bg-[var(--berry)] text-white font-display font-semibold px-6 py-3 rounded-full text-center">See Real Cuts</a>
              <a href="https://wa.me/12082407012" target="_blank" rel="noopener" className="bg-[var(--sky)] text-white font-display font-semibold px-6 py-3 rounded-full text-center">Book on WhatsApp - Instant Reply</a>
            </div>
          </div>
        </section>

        {/* GALLERY + REVIEWS */}
        <section id="gallery" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="text-center">
            <p className="font-display font-semibold text-[#E63946] tracking-wide">FROM OUR SHOP</p>
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.2rem)]">Real Cuts from Our Shop</h2>
            <p className="font-semibold text-[#6B6257] mt-2">10 Photos</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-8">
            {photos.map((photo, i) => (
              <figure key={photo.alt} className="bg-white rounded-[20px] border-2 border-dashed border-[#F0B800] overflow-hidden card-shadow m-0">
                <div className="aspect-[4/3] bg-[#FFF3B0]">
                  <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover object-top block" loading="lazy" />
                </div>
                <figcaption className="px-3 py-2.5 text-center text-sm font-extrabold">Photo {i + 1}</figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-[28px] border-2 border-[var(--card-border)] card-shadow p-5 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-5 justify-between">
              <div>
                <h3 className="font-display font-bold text-[clamp(1.6rem,4vw,2.2rem)]">What Pocatello Parents Say</h3>
                <div className="flex items-center gap-3 mt-2"><Stars /><span className="font-display font-bold text-xl">4.9 stars</span><span className="font-semibold text-[#6B6257]">Based on 127 reviews</span></div>
              </div>
              <a href="#contact" className="bg-[var(--sun)] font-display font-semibold px-6 py-3 rounded-full text-center shrink-0">Book Now - Reserve Your Spot</a>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {reviews.map(r => (
                <blockquote key={r.name} className="bg-[#FFFDF3] border-2 border-[#FFE08A] rounded-2xl p-5">
                  <Stars n={r.stars} />
                  <p className="leading-relaxed font-semibold mt-3">“{r.text}”</p>
                  <footer className="font-display font-semibold mt-3">— {r.name}</footer>
                </blockquote>
              ))}
              <div className="bg-[var(--sun-soft)] border-2 border-dashed border-[#F0B800] rounded-2xl p-5 flex flex-col justify-center">
                <span className="font-display font-bold text-2xl">127 happy reviews</span>
                <p className="font-semibold text-[#6B6257] mt-1">Join the families who start haircut day with a smile.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SINGLE FOOTER / CONTACT */}
      <footer id="contact" className="bg-[#2B2620] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.8rem,4vw,2.6rem)] leading-tight">Come Say Hi! <span className="text-[var(--sun)]">Smiles and Styles Kids Cuts</span></h2>
              <p className="text-white/80 font-semibold mt-3 leading-relaxed">A bright, clean, kid-built salon made for no-tears cuts, first haircuts, and happy memories.</p>
              <div className="flex flex-wrap gap-2 mt-5">
                <span className="bg-white/10 rounded-full px-4 py-1.5 text-sm font-bold">Open Tue-Sat from 10 AM</span>
                <span className="bg-white/10 rounded-full px-4 py-1.5 text-sm font-bold">Closed Sun &amp; Mon</span>
              </div>
            </div>
            <div className="bg-white text-[#2B2620] rounded-[24px] p-5 sm:p-6">
              <h3 className="font-display font-bold text-xl">Visit &amp; Contact</h3>
              <div className="mt-4 space-y-3 font-semibold">
                <p className="flex gap-3"><MapPin className="shrink-0" color="#E63946" /><span><strong>Address:</strong><br />1023 Yellowstone Ave Suite N, Pocatello, ID 83201</span></p>
                <p className="flex gap-3"><Clock className="shrink-0" color="#2A9DFF" /><span><strong>Hours:</strong><br />Tuesday to Saturday 10 AM - 6 PM<br />Walk-ins welcome</span></p>
                <p className="flex gap-3"><Phone className="shrink-0" color="#E63946" /><span><strong>Call:</strong> <a className="underline" href="tel:+12082423773">208-242-3773</a></span></p>
                <p className="flex gap-3"><MessageCircle className="shrink-0" color="#2EC4A6" /><span><strong>WhatsApp:</strong> <a className="underline" href="https://wa.me/12082407012" target="_blank" rel="noopener">(208) 240-7012</a></span></p>
                <p className="flex gap-3"><Mail className="shrink-0" color="#7B61FF" /><span className="[overflow-wrap:anywhere]"><strong>Email:</strong> <a className="underline" href="mailto:hello@smilesandstyleskidscuts.com">hello@smilesandstyleskidscuts.com</a></span></p>
              </div>
              <a href="https://wa.me/12082407012" target="_blank" rel="noopener" className="mt-5 block text-center bg-[var(--berry)] text-white font-display font-semibold px-6 py-3 rounded-full">Book Now - Reserve Your Spot</a>
            </div>
          </div>
          <p className="text-center text-white/60 text-sm font-semibold mt-8">© Smiles and Styles Kids Cuts • Where Every Haircut Ends With a Smile!</p>
        </div>
      </footer>
    </div>
  );
}
