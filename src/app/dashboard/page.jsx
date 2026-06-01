"use client";

import React, { useState } from "react";
import {
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  ArrowLeft,
  LayoutDashboard,
  Settings,
  Bell,
  User,
  Plus,
  MessageCircle,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";

const StatusBadge = ({ status }) => {
  const colors = {
    "Request Received": "bg-blue-100 text-blue-800",
    "Supplier Found": "bg-indigo-100 text-indigo-800",
    Negotiation: "bg-yellow-100 text-yellow-800",
    Production: "bg-orange-100 text-orange-800",
    Shipping: "bg-purple-100 text-purple-800",
    Arrived: "bg-green-100 text-green-800",
    Delivered: "bg-emerald-100 text-emerald-800",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold ${colors[status] || "bg-gray-100 text-gray-800"}`}
    >
      {status}
    </span>
  );
};

export default function DashboardPage() {
  // Mock current user - in real app this would come from auth context
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    name: "Sample Importer",
    role: "importer",
  });
  const [selectedRequest, setSelectedRequest] = useState(null);

  const { data: requests, isLoading } = useQuery({
    queryKey: ["my-requests", currentUser.id],
    queryFn: async () => {
      const res = await fetch(`/api/requests?userId=${currentUser.id}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const { data: trackingHistory, isLoading: loadingHistory } = useQuery({
    queryKey: ["tracking", selectedRequest?.id],
    enabled: !!selectedRequest,
    queryFn: async () => {
      const res = await fetch(`/api/tracking?requestId=${selectedRequest.id}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-[#0B1F3A] text-white hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center space-x-2 mb-10">
            <div className="w-8 h-8 bg-[#FF7A00] rounded flex items-center justify-center font-bold">
              MCG
            </div>
            <span className="font-bold tracking-tight">GLOBAL</span>
          </div>

          <nav className="space-y-4">
            <button className="w-full flex items-center space-x-3 px-4 py-3 bg-[#FF7A00] rounded-xl font-bold">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <Package size={20} />
              <span>My Imports</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <Bell size={20} />
              <span>Notifications</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <div className="font-bold text-sm">{currentUser.name}</div>
              <div className="text-gray-400 text-xs capitalize">
                {currentUser.role}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-[#0B1F3A]">
            Welcome back, {currentUser.name}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Find order..."
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none"
              />
            </div>
            <button className="bg-[#FF7A00] p-2 text-white rounded-lg">
              <Plus size={20} />
            </button>
          </div>
        </header>

        <main className="flex-grow p-8 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Requests List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  My Import Requests
                </h2>
                <div className="flex space-x-2">
                  <span className="text-sm text-gray-500 font-medium">
                    Sort by: Newest
                  </span>
                </div>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-32 bg-gray-200 animate-pulse rounded-2xl"
                    ></div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {requests?.map((req) => (
                    <motion.div
                      key={req.id}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedRequest(req)}
                      className={`bg-white p-6 rounded-2xl border ${selectedRequest?.id === req.id ? "border-[#FF7A00] ring-1 ring-[#FF7A00]" : "border-gray-100"} cursor-pointer hover:shadow-lg transition-all`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-orange-50 text-[#FF7A00] rounded-xl flex items-center justify-center">
                            <Package size={24} />
                          </div>
                          <div>
                            <h3 className="font-bold text-[#0B1F3A]">
                              {req.product_name}
                            </h3>
                            <p className="text-gray-400 text-xs">
                              ID: MCG-REQ-{req.id}
                            </p>
                          </div>
                        </div>
                        <StatusBadge status={req.status} />
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-500 border-t border-gray-50 pt-4">
                        <div>
                          <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                            Quantity
                          </p>
                          <p className="font-bold text-[#0B1F3A]">
                            {req.quantity || "TBD"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                            Budget
                          </p>
                          <p className="font-bold text-[#0B1F3A]">
                            {req.budget || "TBD"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                            Created
                          </p>
                          <p className="font-bold text-[#0B1F3A]">
                            {new Date(req.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {requests?.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                        <Package size={40} />
                      </div>
                      <h3 className="font-bold text-gray-500 mb-2">
                        No Requests Found
                      </h3>
                      <button className="text-[#FF7A00] font-bold">
                        Submit Your First Request
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Tracking Details */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-8">
                {selectedRequest ? (
                  <>
                    <div className="bg-[#0B1F3A] p-6 text-white">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock size={16} className="text-[#FF7A00]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                          Tracking Timeline
                        </span>
                      </div>
                      <h3 className="text-xl font-bold">
                        {selectedRequest.product_name}
                      </h3>
                    </div>

                    <div className="p-8 space-y-8 relative">
                      {/* Vertical line */}
                      <div className="absolute left-[2.45rem] top-10 bottom-10 w-0.5 bg-gray-100"></div>

                      {loadingHistory ? (
                        <div className="space-y-8">
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className="h-10 bg-gray-100 animate-pulse rounded-lg"
                            ></div>
                          ))}
                        </div>
                      ) : (
                        trackingHistory?.map((step, i) => (
                          <div
                            key={step.id}
                            className="relative z-10 flex space-x-6"
                          >
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${i === 0 ? "bg-[#FF7A00] text-white ring-4 ring-orange-50" : "bg-white border-2 border-gray-200 text-gray-400"}`}
                            >
                              {i === 0 ? (
                                <CheckCircle size={20} />
                              ) : (
                                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h4
                                  className={`font-bold text-sm ${i === 0 ? "text-[#0B1F3A]" : "text-gray-500"}`}
                                >
                                  {step.status}
                                </h4>
                                <span className="text-[10px] text-gray-400">
                                  {new Date(
                                    step.created_at,
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 leading-relaxed">
                                {step.update_message}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="p-8 bg-gray-50 border-t border-gray-100">
                      <button className="w-full bg-[#0B1F3A] text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-[#1a2e4d] transition-all">
                        <MessageCircle size={20} />
                        <span>Chat with Agent</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="p-20 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                      <Clock size={32} />
                    </div>
                    <h3 className="font-bold text-gray-500 mb-2">
                      Select a request
                    </h3>
                    <p className="text-sm text-gray-400">
                      Choose a request from the list to view its real-time
                      tracking status.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
