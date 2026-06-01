"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Package,
  Upload,
  Send,
  Info,
  DollarSign,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "motion/react";
import useUpload from "@/utils/useUpload";

const Navbar = () => {
  return (
    <nav className="bg-[#0B1F3A] text-white py-6 px-8 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <a href="/" className="hover:text-[#FF7A00] transition-colors">
          <ArrowLeft size={24} />
        </a>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#FF7A00] rounded flex items-center justify-center font-bold text-sm">
            MCG
          </div>
          <span className="font-bold tracking-tight text-sm">GLOBAL</span>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
          New Import Request
        </span>
      </div>
    </nav>
  );
};

export default function NewRequestPage() {
  const [formData, setFormData] = useState({
    product_name: "",
    quantity: "",
    budget: "",
    description: "",
    image_url: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [upload, { loading: uploading }] = useUpload();

  const createRequestMutation = useMutation({
    mutationFn: async (data) => {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          importer_id: 1, // Mock user ID for MVP
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const { url, error } = await upload({ url: URL.createObjectURL(file) });
      if (!error) {
        setFormData((prev) => ({ ...prev, image_url: url }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createRequestMutation.mutate(formData);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-lg w-full text-center border border-gray-100"
          >
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-black text-[#0B1F3A] mb-4">
              Request Submitted!
            </h2>
            <p className="text-gray-500 mb-10 text-lg leading-relaxed">
              Your import request has been received. Our agents are now
              searching for the best verified suppliers for you.
            </p>
            <div className="space-y-4">
              <a
                href="/dashboard"
                className="block w-full bg-[#0B1F3A] text-white py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-xl shadow-blue-900/20"
              >
                Go to Dashboard
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className="text-[#FF7A00] font-bold hover:underline"
              >
                Submit another request
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-grow py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-black text-[#0B1F3A] mb-4">
              Tell us what you need
            </h1>
            <p className="text-gray-500 text-lg font-medium">
              Provide as much detail as possible to get accurate quotes from
              verified suppliers.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Main Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 space-y-8">
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center text-sm font-bold text-[#0B1F3A] mb-3">
                      <Package size={18} className="mr-2 text-[#FF7A00]" />
                      Product Name
                    </label>
                    <input
                      type="text"
                      name="product_name"
                      required
                      value={formData.product_name}
                      onChange={handleInputChange}
                      placeholder="e.g. Industrial Sewing Machines"
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FF7A00] outline-none font-medium transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="flex items-center text-sm font-bold text-[#0B1F3A] mb-3">
                        <Layers size={18} className="mr-2 text-[#FF7A00]" />
                        Target Quantity
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        required
                        value={formData.quantity}
                        onChange={handleInputChange}
                        placeholder="e.g. 50 units"
                        className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FF7A00] outline-none font-medium transition-all"
                      />
                    </div>
                    <div>
                      <label className="flex items-center text-sm font-bold text-[#0B1F3A] mb-3">
                        <DollarSign size={18} className="mr-2 text-[#FF7A00]" />
                        Estimated Budget
                      </label>
                      <input
                        type="text"
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={handleInputChange}
                        placeholder="e.g. $10,000 - $15,000"
                        className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FF7A00] outline-none font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center text-sm font-bold text-[#0B1F3A] mb-3">
                      <Info size={18} className="mr-2 text-[#FF7A00]" />
                      Detailed Description
                    </label>
                    <textarea
                      name="description"
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Specify technical details, materials, colors, or any other requirements..."
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FF7A00] outline-none min-h-[160px] font-medium transition-all"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar / Upload */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                <label className="flex items-center text-sm font-bold text-[#0B1F3A] mb-6">
                  <Upload size={18} className="mr-2 text-[#FF7A00]" />
                  Reference Images
                </label>

                <div className="relative group">
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    accept="image/*"
                  />
                  <div
                    className={`h-48 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center transition-all ${uploading ? "bg-orange-50 border-[#FF7A00]" : "bg-gray-50 border-gray-200 group-hover:border-[#FF7A00] group-hover:bg-orange-50/30"}`}
                  >
                    {formData.image_url ? (
                      <img
                        src={formData.image_url}
                        alt="Reference"
                        className="w-full h-full object-cover rounded-3xl"
                      />
                    ) : (
                      <>
                        <Upload
                          size={32}
                          className={`${uploading ? "text-[#FF7A00] animate-bounce" : "text-gray-300"}`}
                        />
                        <span className="mt-2 text-xs font-bold text-gray-400">
                          Click to upload image
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 mt-4 leading-relaxed italic">
                  * Uploading images helps suppliers understand your
                  requirements better.
                </p>
              </div>

              <div className="bg-[#0B1F3A] p-8 rounded-[2.5rem] shadow-2xl text-white">
                <h4 className="font-bold mb-4 flex items-center">
                  <CheckCircle2 size={16} className="mr-2 text-[#FF7A00]" />
                  MCG Global Promise
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Every request is manually reviewed by our sourcing experts. We
                  only connect you with manufacturers that meet our strict
                  quality standards.
                </p>
                <button
                  type="submit"
                  disabled={createRequestMutation.isLoading || uploading}
                  className="w-full mt-8 bg-[#FF7A00] text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center shadow-lg hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <Send size={20} className="mr-2" />
                  {createRequestMutation.isLoading
                    ? "Submitting..."
                    : "Submit Request"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
