"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Truck,
  Warehouse,
  Users,
  Package,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  Star,
  MapPin,
  Menu,
  X,
  Plus,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F3A] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#FF7A00] rounded flex items-center justify-center font-bold text-xl">
              MCG
            </div>
            <span className="text-xl font-bold tracking-tight">GLOBAL</span>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <a href="/" className="hover:text-[#FF7A00] transition-colors">
              Home
            </a>
            <a
              href="/listings?type=supplier"
              className="hover:text-[#FF7A00] transition-colors"
            >
              Suppliers
            </a>
            <a
              href="/listings?type=warehouse"
              className="hover:text-[#FF7A00] transition-colors"
            >
              Logistics
            </a>
            <a
              href="/dashboard"
              className="hover:text-[#FF7A00] transition-colors"
            >
              Tracking
            </a>
            <a
              href="/dashboard"
              className="bg-[#FF7A00] px-6 py-2 rounded font-bold hover:bg-[#e66e00] transition-colors"
            >
              Dashboard
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B1F3A] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <a href="#" className="block py-2 text-lg">
                Home
              </a>
              <a href="#suppliers" className="block py-2 text-lg">
                Suppliers
              </a>
              <a href="#logistics" className="block py-2 text-lg">
                Logistics
              </a>
              <a href="#tracking" className="block py-2 text-lg">
                Tracking
              </a>
              <button className="w-full bg-[#FF7A00] py-3 rounded font-bold">
                Login
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative pt-20 h-[80vh] flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-[#0B1F3A]/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Import from China <br />
            <span className="text-[#FF7A00]">Made Easy</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
            Find trusted suppliers, warehouses, drivers, and logistics services
            in one platform. Connecting African businesses with Chinese
            manufacturing.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/requests/new"
              className="bg-[#FF7A00] px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center hover:bg-[#e66e00] transition-all transform hover:scale-105"
            >
              Request Product <ArrowRight className="ml-2" size={20} />
            </a>
            <a
              href="/listings?type=supplier"
              className="bg-white text-[#0B1F3A] px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center hover:bg-gray-100 transition-all"
            >
              Find Supplier
            </a>
            <button className="bg-[#25D366] px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center hover:bg-[#1ebe57] transition-all text-white">
              <MessageCircle className="mr-2" size={20} /> WhatsApp
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-10 left-0 right-0 z-10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between">
          {[
            { label: "Verified Suppliers", val: "500+" },
            { label: "Active Drivers", val: "120+" },
            { label: "Safe Deliveries", val: "10k+" },
            { label: "Trusted By", val: "2k+ Co" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl border border-white/20"
            >
              <div className="text-[#FF7A00] text-3xl font-bold">
                {stat.val}
              </div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SectionHeading = ({ title, subtitle, centered = false }) => (
  <div className={`mb-12 ${centered ? "text-center" : ""}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] mb-4">
      {title}
    </h2>
    <div
      className={`h-1.5 w-20 bg-[#FF7A00] mb-4 ${centered ? "mx-auto" : ""}`}
    ></div>
    <p className="text-gray-600 text-lg max-w-2xl">{subtitle}</p>
  </div>
);

const SearchBar = () => (
  <div className="bg-white shadow-xl rounded-2xl p-6 -mt-10 relative z-20 max-w-5xl mx-auto border border-gray-100">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="md:col-span-2 relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="Search for products, suppliers, warehouses..."
          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent outline-none"
        />
      </div>
      <select className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#FF7A00] outline-none">
        <option>All Categories</option>
        <option>Industrial Machines</option>
        <option>Clothing</option>
        <option>Electronics</option>
        <option>Cars</option>
      </select>
      <button className="bg-[#0B1F3A] text-white font-bold py-3 rounded-lg hover:bg-[#1a2e4d] transition-colors">
        Search Now
      </button>
    </div>
  </div>
);

const SupplierCard = ({ supplier }) => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group flex flex-col h-full">
    <div className="h-48 bg-gray-100 relative">
      <img
        src={
          supplier.logo_url ||
          `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop`
        }
        alt={supplier.company_name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      {supplier.is_verified && (
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-lg">
          <CheckCircle size={14} className="mr-1" /> VERIFIED
        </div>
      )}
    </div>
    <div className="p-6 flex-grow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-[#0B1F3A]">
          {supplier.company_name}
        </h3>
        <div className="flex items-center text-yellow-500 font-bold">
          <Star size={16} fill="currentColor" className="mr-1" />{" "}
          {supplier.rating || "4.5"}
        </div>
      </div>
      <p className="text-gray-500 text-sm flex items-center mb-4">
        <MapPin size={14} className="mr-1" /> {supplier.city},{" "}
        {supplier.country}
      </p>
      <p className="text-gray-600 text-sm line-clamp-3 mb-6">
        {supplier.description ||
          "Leading provider of high-quality products from China to Africa."}
      </p>
      <div className="flex items-center justify-between text-xs font-semibold text-gray-400 mb-6">
        <span>{supplier.category}</span>
        <span>{supplier.years_experience || "5"}+ Years Exp.</span>
      </div>
    </div>
    <div className="p-6 pt-0 mt-auto">
      <button className="w-full py-3 bg-[#0B1F3A] text-white rounded-lg font-bold hover:bg-[#FF7A00] transition-colors flex items-center justify-center group">
        View Supplier{" "}
        <ArrowRight
          className="ml-2 group-hover:translate-x-1 transition-transform"
          size={18}
        />
      </button>
    </div>
  </div>
);

// --- Page Component ---

export default function HomePage() {
  const { data: suppliers, isLoading } = useQuery({
    queryKey: ["featured-suppliers"],
    queryFn: async () => {
      const res = await fetch("/api/listings?type=supplier");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  // Auto-seed on first load if needed
  useEffect(() => {
    const seed = async () => {
      try {
        await fetch("/api/seed", { method: "POST" });
      } catch (e) {
        console.error("Seed error:", e);
      }
    };
    seed();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SearchBar />

        {/* Categories Section */}
        <section className="mt-20">
          <SectionHeading
            centered
            title="Sourcing by Category"
            subtitle="Browse thousands of products across our verified supplier network."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { name: "Cars", icon: Truck, type: "supplier", cat: "Cars" },
              {
                name: "Machines",
                icon: Package,
                type: "supplier",
                cat: "Industrial Machines",
              },
              {
                name: "Electronics",
                icon: Users,
                type: "supplier",
                cat: "Electronics",
              },
              {
                name: "Clothing",
                icon: Package,
                type: "supplier",
                cat: "Clothing",
              },
              {
                name: "Furniture",
                icon: Warehouse,
                type: "supplier",
                cat: "Furniture",
              },
              {
                name: "Equipment",
                icon: Truck,
                type: "supplier",
                cat: "Heavy Equipment",
              },
              {
                name: "General",
                icon: Package,
                type: "supplier",
                cat: "General",
              },
            ].map((cat, i) => (
              <a
                key={i}
                href={`/listings?type=${cat.type}&category=${cat.cat}`}
                className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col items-center text-center cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-orange-50 text-[#FF7A00] rounded-xl flex items-center justify-center mb-4">
                  <cat.icon size={24} />
                </div>
                <span className="font-bold text-gray-700 text-sm">
                  {cat.name}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Suppliers */}
        <section id="suppliers" className="mt-32">
          <div className="flex justify-between items-end mb-12">
            <SectionHeading
              title="Verified Suppliers"
              subtitle="Connect directly with manufacturers who are vetted for quality and reliability."
            />
            <button className="hidden md:flex items-center text-[#FF7A00] font-bold hover:underline mb-12">
              View All Suppliers <ArrowRight size={20} className="ml-1" />
            </button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[400px] bg-gray-200 animate-pulse rounded-2xl"
                ></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {suppliers?.map((s, i) => (
                <SupplierCard key={i} supplier={s} />
              ))}
            </div>
          )}
        </section>

        {/* Logistics Section */}
        <section
          id="logistics"
          className="mt-32 bg-[#0B1F3A] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-24 rounded-[3rem] text-white"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <SectionHeading
                  title={
                    <span className="text-white">
                      Complete Logistics Solutions
                    </span>
                  }
                  subtitle="We don't just find suppliers. We manage the entire journey from factory floor to your warehouse."
                />
                <div className="space-y-8">
                  {[
                    {
                      title: "Local Transporters",
                      desc: "Hire verified drivers with trucks, vans, or motorcycles for local delivery.",
                      icon: Truck,
                    },
                    {
                      title: "Secure Warehousing",
                      desc: "Book storage space in Casablanca, Tangier, and major ports.",
                      icon: Warehouse,
                    },
                    {
                      title: "Global Shipping",
                      desc: "Consolidated containers and air freight from all major Chinese ports.",
                      icon: Package,
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex space-x-6">
                      <div className="flex-shrink-0 w-14 h-14 bg-[#FF7A00] rounded-2xl flex items-center justify-center">
                        <item.icon size={28} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                        <p className="text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-12 bg-[#FF7A00] px-8 py-4 rounded-xl font-bold hover:bg-[#e66e00] transition-colors">
                  Explore Logistics Services
                </button>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                  alt="Logistics"
                  className="rounded-[2rem] shadow-2xl"
                />
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl text-[#0B1F3A] shadow-2xl hidden md:block border border-gray-100">
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="font-bold text-gray-500">
                    Live Support & <br /> Tracking Available
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tracking Section Preview */}
        <section id="tracking" className="mt-32">
          <div className="bg-white rounded-[2rem] border border-gray-100 p-8 md:p-16 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-20 -mt-20 z-0"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-[#0B1F3A] mb-6">
                  Track Your Shipment
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Enter your tracking number or order ID to see the real-time
                  status of your import. We track every step from production to
                  your doorstep.
                </p>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="MCG-XXXX-XXXX"
                    className="flex-grow px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FF7A00] outline-none"
                  />
                  <button className="bg-[#FF7A00] px-8 py-4 rounded-xl font-bold text-white hover:bg-[#e66e00] transition-colors">
                    Track
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { status: "Request Received", active: true },
                  { status: "Supplier Found", active: true },
                  { status: "Negotiation", active: true },
                  { status: "Production", active: false },
                  { status: "Shipping", active: false },
                  { status: "Arrived", active: false },
                  { status: "Delivered", active: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${step.active ? "bg-[#FF7A00]" : "bg-gray-200"}`}
                    >
                      {step.active ? <CheckCircle size={16} /> : i + 1}
                    </div>
                    <span
                      className={`font-bold ${step.active ? "text-[#0B1F3A]" : "text-gray-400"}`}
                    >
                      {step.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-32 text-center">
          <div className="bg-[#FF7A00] rounded-[3rem] px-8 py-20 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 italic">
                Ready to Scale Your Business?
              </h2>
              <p className="text-xl mb-10 text-orange-50 font-medium">
                Join hundreds of Moroccan businesses sourcing directly from top
                Chinese factories with full logistics support.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-[#0B1F3A] px-10 py-5 rounded-xl font-bold text-xl hover:scale-105 transition-transform">
                  Create Free Account
                </button>
                <button className="bg-white text-[#FF7A00] px-10 py-5 rounded-xl font-bold text-xl hover:scale-105 transition-transform">
                  Contact Sales
                </button>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full"></div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1F3A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-[#FF7A00] rounded flex items-center justify-center font-bold text-lg">
                MCG
              </div>
              <span className="text-lg font-bold">GLOBAL</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your gateway to Chinese manufacturing and global logistics. We
              make import-export seamless for African businesses.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg">Platform</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Find Suppliers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Logistics Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Warehouse Booking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Track Shipments
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF7A00]">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Get the latest trade news and market trends.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/10 border border-white/20 rounded-l-lg px-4 py-2 outline-none w-full"
              />
              <button className="bg-[#FF7A00] px-4 py-2 rounded-r-lg font-bold">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} MCG Global. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 bg-[#FF7A00] p-4 rounded-full shadow-2xl text-white hover:scale-110 transition-transform z-50">
        <Plus size={32} />
      </button>
    </div>
  );
}
