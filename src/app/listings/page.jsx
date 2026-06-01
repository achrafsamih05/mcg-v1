"use client";

import React, { useState } from "react";
import {
  Search,
  MapPin,
  Truck,
  Warehouse as WarehouseIcon,
  Star,
  ArrowLeft,
  ChevronRight,
  Filter,
  CheckCircle,
  MessageCircle,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { useEffect } from "react";

const Navbar = () => {
  return (
    <nav className="bg-[#0B1F3A] text-white py-6 px-8 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <a href="/" className="hover:text-[#FF7A00] transition-colors">
          <ArrowLeft size={24} />
        </a>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#FF7A00] rounded flex items-center justify-center font-bold">
            MCG
          </div>
          <span className="font-bold tracking-tight">GLOBAL</span>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <a
          href="/dashboard"
          className="text-sm font-bold bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-all"
        >
          My Dashboard
        </a>
      </div>
    </nav>
  );
};

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useState(new URLSearchParams());

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSearchParams(new URLSearchParams(window.location.search));
    }
  }, []);

  const type = searchParams.get("type") || "supplier";
  const category = searchParams.get("category") || "";
  const [searchQuery, setSearchQuery] = useState("");

  const { data: listings, isLoading } = useQuery({
    queryKey: ["listings", type, category, searchQuery],
    queryFn: async () => {
      const res = await fetch(
        `/api/listings?type=${type}&category=${category}&query=${searchQuery}`,
      );
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const getTitle = () => {
    switch (type) {
      case "supplier":
        return "Verified Chinese Suppliers";
      case "driver":
        return "Logistics Transporters";
      case "warehouse":
        return "Secure Warehouse Spaces";
      default:
        return "Search Results";
    }
  };

  const getIcon = () => {
    switch (type) {
      case "driver":
        return Truck;
      case "warehouse":
        return WarehouseIcon;
      default:
        return Star;
    }
  };

  const Icon = getIcon();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Header & Search */}
      <div className="bg-[#0B1F3A] text-white pt-12 pb-24 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-4xl font-bold mb-4">{getTitle()}</h1>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl">
            Browse through our verified network of {type}s to help scale your
            import business safely.
          </p>

          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 max-w-4xl">
            <div className="flex-grow relative text-gray-800">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${type}s by name, city, or category...`}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-xl outline-none focus:ring-2 focus:ring-[#FF7A00]"
              />
            </div>
            <button className="bg-[#FF7A00] px-10 py-4 rounded-2xl font-bold text-white shadow-lg hover:bg-[#e66e00] transition-all">
              Filter Results
            </button>
          </div>
        </div>
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -mr-64 -mt-64"></div>
      </div>

      <main className="max-w-7xl mx-auto px-8 -mt-12 w-full mb-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? [1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-64 bg-white rounded-[2rem] shadow-xl animate-pulse"
                ></div>
              ))
            : listings?.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden group hover:border-orange-100 transition-all"
                >
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-[#FF7A00] border border-gray-100 group-hover:bg-orange-50 transition-colors">
                        <Icon size={32} />
                      </div>
                      {item.is_verified && (
                        <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-blue-100">
                          Verified
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">
                      {item.company_name || item.name || item.vehicle_type}
                    </h3>
                    <div className="flex items-center text-gray-400 text-sm mb-4">
                      <MapPin size={14} className="mr-1" />
                      <span>
                        {item.city}, {item.country || "Morocco"}
                      </span>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400 font-medium">
                          {type === "supplier"
                            ? "Experience"
                            : type === "driver"
                              ? "Vehicle"
                              : "Size"}
                        </span>
                        <span className="font-bold text-[#0B1F3A]">
                          {item.years_experience
                            ? `${item.years_experience} Years`
                            : item.vehicle_type || item.space_size}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400 font-medium">
                          Rating
                        </span>
                        <div className="flex items-center text-yellow-500 font-bold">
                          <Star
                            size={14}
                            fill="currentColor"
                            className="mr-1"
                          />{" "}
                          {item.rating || "4.5"}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex-grow bg-[#0B1F3A] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#1a2e4d] transition-all">
                        View Profile
                      </button>
                      <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-orange-50 hover:text-[#FF7A00] transition-all">
                        <MessageCircle size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>

        {listings?.length === 0 && (
          <div className="text-center py-40 bg-white rounded-[3rem] shadow-xl border border-gray-100">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
              <Search size={48} />
            </div>
            <h3 className="text-2xl font-bold text-gray-400">
              No results found for your search
            </h3>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-6 text-[#FF7A00] font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
