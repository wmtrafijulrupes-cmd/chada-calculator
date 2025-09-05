"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, User2, Laugh, PartyPopper, Landmark, Users, Crown, BadgePercent } from "lucide-react";

export default function Home() {

  // Number of units (e.g., দোকান, টেম্পু, ফুটপাথ, ইত্যাদি)
  const [units, setUnits] = useState(1);
  // Chada per unit
  const [chada, setChada] = useState(0);
  const [result, setResult] = useState<number|null>(null);
  const [place, setPlace] = useState("টেম্পু স্ট্যান্ড");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(units * chada);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-indigo-100 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8 w-full max-w-5xl mt-8 border-2 border-dashed border-pink-200"
      >
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="flex items-center gap-2">
            <Crown className="w-8 h-8 text-yellow-500 animate-bounce" />
            <h1 className="text-3xl font-extrabold text-pink-600 font-baloo-da-2 text-center drop-shadow">দেশনেতার চাঁদা ক্যালকুলেটর</h1>
            <PartyPopper className="w-7 h-7 text-indigo-400 animate-spin-slow" />
          </div>
          <div className="text-gray-500 font-baloo-da-2 flex items-center gap-1 mt-1">
            <Laugh className="w-5 h-5 text-pink-400" />
            <span>নেতা খুশি, জনগণ দুঃখী!</span>
          </div>
        </div>
  <form onSubmit={handleCalculate} className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-700 font-baloo-da-2">চাঁদা আদায়ের এলাকা নির্বাচন করুন <span className="text-pink-400">*</span></label>
            <select
              value={place}
              onChange={e => setPlace(e.target.value)}
              className="w-full border-2 border-pink-200 rounded-md px-3 py-2 bg-pink-50 outline-none font-baloo-da-2 text-lg focus:ring-2 focus:ring-pink-300"
            >
              <option value="" disabled>-- এলাকা নির্বাচন করুন --</option>
              <option value="টেম্পু স্ট্যান্ড">🛺 টেম্পু স্ট্যান্ড</option>
              <option value="বাজার">🛒 বাজার</option>
              <option value="ফুটপাথ">🦶 ফুটপাথ</option>
              <option value="দোকান">🏪 দোকান</option>
              <option value="লঞ্চঘাট">⛴️ লঞ্চঘাট</option>
              <option value="অন্যান্য">🎯 অন্যান্য</option>
            </select>
            <div className="text-xs text-gray-400 mt-1 font-baloo-da-2">নেতা আসলে সবখানেই চাঁদা চলে!</div>
          </div>
          <div>
            <label className="block mb-1 text-gray-700 font-baloo-da-2">{place} সংখ্যা</label>
            <div className="flex items-center border-2 border-yellow-200 rounded-md px-3 py-2 bg-yellow-50">
              <Users className="w-5 h-5 text-yellow-400 mr-2" />
              <input
                type="number"
                min={1}
                value={units}
                onChange={e => setUnits(Number(e.target.value))}
                className="bg-transparent outline-none w-full font-baloo-da-2 text-lg"
                required
                placeholder="উদাহরণ: ১০"
              />
            </div>
            <div className="text-xs text-gray-400 mt-1 font-baloo-da-2">নেতার হিসাব ভুল হলে, মার খাওয়ার ভয় নেই!</div>
          </div>
          <div>
            <label className="block mb-1 text-gray-700 font-baloo-da-2">প্রতি {place} চাঁদা (৳)</label>
            <div className="flex items-center border-2 border-indigo-200 rounded-md px-3 py-2 bg-indigo-50">
              <BadgePercent className="w-5 h-5 text-indigo-400 mr-2" />
              <input
                type="number"
                min={0}
                value={chada}
                onChange={e => setChada(Number(e.target.value))}
                className="bg-transparent outline-none w-full font-baloo-da-2 text-lg"
                required
                placeholder="উদাহরণ: ২০০"
              />
            </div>
            <div className="text-xs text-gray-400 mt-1 font-baloo-da-2">চাঁদা কম দিলে নেতা মন খারাপ করবে!</div>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-2 rounded-md font-baloo-da-2 transition shadow-lg drop-shadow border-2 border-blue-300"
          >
            <span className="flex items-center justify-center gap-2">
              <Calculator className="w-5 h-5" />
              হিসাব করুন, নেতা খুশি!
            </span>
          </motion.button>
        </form>
        {result !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center bg-gradient-to-br from-yellow-50 via-pink-50 to-indigo-50 rounded-xl p-6 shadow-inner border border-pink-100"
          >
            <div className="flex flex-col items-center gap-2">
              <Landmark className="w-8 h-8 text-pink-400 animate-bounce" />
              <div className="text-lg font-baloo-da-2 text-gray-700">মোট চাঁদা (৳):</div>
              <div className="text-3xl font-extrabold text-red-600 font-baloo-da-2 drop-shadow">৳ {result}</div>
            </div>
            <div className="mt-6">
              <div className="text-base font-bold text-gray-700 font-baloo-da-2 mb-2 flex items-center gap-2 justify-center">
                <Users className="w-5 h-5 text-yellow-400" />চাঁদা ভাগ (নেতা-পাতি নেতা হায়ারার্কি):
              </div>
              <div className="flex flex-col md:flex-row md:justify-center md:gap-8 gap-2">
                <div className="flex flex-col items-center">
                  <div className="flex flex-col items-center">
                    <Crown className="w-8 h-8 text-yellow-500 mb-1" />
                    <span className="font-bold text-pink-700 font-baloo-da-2">দেশনেতা</span>
                    <span className="text-gray-500 text-xs">৩০%</span>
                    <span className="text-lg font-bold text-gray-700">{Math.round(result * 0.30)}৳</span>
                  </div>
                  <div className="border-l-2 border-dashed border-yellow-300 h-6 md:h-12"></div>
                  <div className="flex flex-col items-center">
                    <PartyPopper className="w-7 h-7 text-pink-400 mb-1" />
                    <span className="font-bold text-pink-600 font-baloo-da-2">উপনেতা</span>
                    <span className="text-gray-500 text-xs">২০%</span>
                    <span className="text-lg font-bold text-gray-700">{Math.round(result * 0.20)}৳</span>
                  </div>
                  <div className="border-l-2 border-dashed border-pink-300 h-6 md:h-12"></div>
                  <div className="flex flex-col items-center">
                    <User2 className="w-7 h-7 text-indigo-400 mb-1" />
                    <span className="font-bold text-indigo-600 font-baloo-da-2">এলাকা নেতা</span>
                    <span className="text-gray-500 text-xs">১৫%</span>
                    <span className="text-lg font-bold text-gray-700">{Math.round(result * 0.15)}৳</span>
                  </div>
                  <div className="border-l-2 border-dashed border-indigo-300 h-6 md:h-12"></div>
                  <div className="flex flex-col items-center">
                    <Users className="w-7 h-7 text-yellow-400 mb-1" />
                    <span className="font-bold text-yellow-600 font-baloo-da-2">ওয়ার্ড নেতা</span>
                    <span className="text-gray-500 text-xs">১০%</span>
                    <span className="text-lg font-bold text-gray-700">{Math.round(result * 0.10)}৳</span>
                  </div>
                  <div className="border-l-2 border-dashed border-pink-400 h-6 md:h-12"></div>
                  <div className="flex flex-col items-center">
                    <Laugh className="w-7 h-7 text-pink-400 mb-1" />
                    <span className="font-bold text-pink-500 font-baloo-da-2">পাতি নেতা</span>
                    <span className="text-gray-500 text-xs">২৫%</span>
                    <span className="text-lg font-bold text-gray-700">{Math.round(result * 0.25)}৳</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-xs text-pink-500 font-baloo-da-2 italic">* চাঁদা কম হলে নেতা রাগ করতে পারে, সাবধান!</div>
          </motion.div>
        )}
      </motion.div>
      <footer className="mt-8 text-gray-500 text-xs font-baloo-da-2 text-center">
        <div className="flex flex-col items-center gap-1">
          <span>🇧🇩 <span className="text-pink-500 font-bold">দেশনেতার চাঁদা ক্যালকুলেটর</span> — জনগণের জন্য নির্মিত উপহাসমূলক টুল!</span>
          <span className="text-yellow-500">নেতা খুশি, জনগণ দুঃখী!</span>
          <span className="text-gray-400">(মজা করে বানানো, দয়া করে সিরিয়াসলি নিবেন না!)</span>
        </div>
      </footer>
    </main>
  );
}