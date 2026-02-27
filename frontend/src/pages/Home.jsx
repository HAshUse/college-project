import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="text-center md:text-left order-2 md:order-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Alzheimer’s Disease
            <br className="hidden md:block" />
            <span className="text-blue-600 block mt-1 md:inline md:mt-0"> Detection System</span>
          </h2>

          <p className="mt-4 md:mt-6 text-gray-600 text-base sm:text-lg max-w-xl mx-auto md:mx-0">
            An AI-powered deep learning system that analyzes MRI scans and
            classifies Alzheimer’s stages with high accuracy. Upload brain MRI
            images and receive instant predictions.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate("/upload")}
              className="w-full sm:w-auto cursor-pointer bg-blue-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Upload MRI
            </button>

            <button
              onClick={() => navigate("/about")}
              className="w-full sm:w-auto cursor-pointer border-2 border-gray-200 text-gray-700 px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center order-1 md:order-2">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full sm:rounded-3xl shadow-xl flex items-center justify-center overflow-hidden">
            <div className="text-5xl sm:text-6xl opacity-80 z-10">🧠</div>

            {/* Glow layer */}
            <div
              className="absolute left-0 w-full h-6 
                bg-gradient-to-r from-transparent via-emerald-400 to-transparent 
                opacity-40 blur-md animate-scan z-0"
            ></div>

            {/* Core laser line */}
            <div
              className="absolute left-0 w-full h-1.5 
                bg-emerald-400 animate-scan z-0 shadow-[0_0_15px_rgba(52,211,153,0.8)]"
            ></div>

            <p className="absolute bottom-6 text-blue-700/80 font-bold tracking-widest text-xs uppercase z-10 w-full text-center">
              AI Processing
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <FeatureCard
            title="Deep Learning Model"
            desc="Sequential CNN architecture trained on MRI brain scans for accurate classification."
          />

          <FeatureCard
            title="Stage Classification"
            desc="Detects Non Dementia, Very Mild, Mild, and Moderate Alzheimer stages."
          />

          <FeatureCard
            title="Fast & Reliable"
            desc="Upload MRI images and receive predictions within seconds."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 rounded-2xl border bg-slate-50 hover:shadow-md transition">
      <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}