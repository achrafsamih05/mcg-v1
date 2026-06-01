"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  RefreshCcw,
  Package,
  Users,
  Truck,
  Warehouse,
  ChevronRight,
  ExternalLink,
  Plus,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Toaster } from "sonner";

const STATUSES = [
  "Request Received",
  "Supplier Found",
  "Negotiation",
  "Production",
  "Shipping",
  "Arrived",
  "Delivered",
];

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [updatingId, setUpdatingId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [updateMsg, setUpdateMsg] = useState("");

  const { data: requests, isLoading } = useQuery({
    queryKey: ["admin-requests"],
    queryFn: async () => {
      const res = await fetch("/api/requests?role=admin");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch("/api/requests", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to update");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-requests"] });
      setUpdatingId(null);
      setNewStatus("");
      setUpdateMsg("");
      toast.success("Status updated successfully");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    updateStatusMutation.mutate({
      id: updatingId,
      status: newStatus,
      update_message: updateMsg,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Toaster position="top-right" />

      {/* Admin Header */}
      <header className="bg-[#0B1F3A] text-white py-6 px-8 shadow-xl relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-red-500 rounded-xl">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Console</h1>
              <p className="text-gray-400 text-sm">
                MCG Global System Management
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <div className="font-bold">Admin User</div>
              <div className="text-xs text-[#FF7A00]">Super User</div>
            </div>
            <div className="w-12 h-12 bg-gray-700 rounded-full border-2 border-[#FF7A00]"></div>
          </div>
        </div>
      </header>

      {/* Admin Stats */}
      <div className="max-w-7xl mx-auto px-8 -mt-8 grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
        {[
          {
            label: "Active Requests",
            val: requests?.length || 0,
            icon: Package,
            color: "text-blue-600",
          },
          {
            label: "Total Users",
            val: "1,240",
            icon: Users,
            color: "text-purple-600",
          },
          {
            label: "Drivers",
            val: "86",
            icon: Truck,
            color: "text-orange-600",
          },
          {
            label: "Warehouses",
            val: "14",
            icon: Warehouse,
            color: "text-green-600",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center space-x-4"
          >
            <div className={`p-4 bg-gray-50 rounded-xl ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-[#0B1F3A]">
                {stat.val}
              </div>
              <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-8 py-12 w-full">
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div>
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                Manage Import Requests
              </h2>
              <p className="text-gray-500 text-sm">
                Update tracking status and manage importer deals.
              </p>
            </div>
            <button className="bg-[#0B1F3A] text-white px-6 py-2.5 rounded-xl font-bold flex items-center space-x-2">
              <RefreshCcw size={18} />
              <span>Refresh List</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <th className="px-8 py-5">Importer</th>
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Current Status</th>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="p-20 text-center text-gray-400 font-bold"
                    >
                      Loading requests...
                    </td>
                  </tr>
                ) : (
                  requests?.map((req) => (
                    <tr
                      key={req.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-8 py-6">
                        <div className="font-bold text-[#0B1F3A]">
                          {req.importer_name}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {req.importer_id}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="font-bold text-[#0B1F3A]">
                          {req.product_name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {req.quantity || "N/A"} units
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-orange-50 text-[#FF7A00] rounded-full text-[10px] font-black uppercase tracking-tighter border border-orange-100">
                          {req.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm text-gray-500">
                        {new Date(req.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button
                          onClick={() => {
                            setUpdatingId(req.id);
                            setNewStatus(req.status);
                          }}
                          className="p-2 hover:bg-[#FF7A00] hover:text-white rounded-lg transition-all text-[#FF7A00]"
                        >
                          <RefreshCcw size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Update Status Modal */}
        {updatingId && (
          <div className="fixed inset-0 bg-[#0B1F3A]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="bg-[#0B1F3A] p-8 text-white flex justify-between items-center">
                <h3 className="text-xl font-bold">Update Tracking Status</h3>
                <button
                  onClick={() => setUpdatingId(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <ChevronRight className="rotate-90" />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FF7A00] outline-none font-medium"
                    required
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Internal Message (Optional)
                  </label>
                  <textarea
                    value={updateMsg}
                    onChange={(e) => setUpdateMsg(e.target.value)}
                    placeholder="Describe the update for the importer..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FF7A00] outline-none min-h-[120px]"
                  ></textarea>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setUpdatingId(null)}
                    className="flex-grow py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updateStatusMutation.isLoading}
                    className="flex-grow py-4 bg-[#FF7A00] text-white rounded-xl font-bold hover:bg-[#e66e00] transition-all shadow-lg shadow-orange-200 disabled:opacity-50"
                  >
                    {updateStatusMutation.isLoading
                      ? "Updating..."
                      : "Save Update"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
