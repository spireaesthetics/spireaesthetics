import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/clinicData';
import { Search, ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-[#FAF8F5] border-b border-[#E2E8E4] relative" id="faq-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1ED] text-[#2D4F3C] text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#2D4F3C]" />
            Patient Information &amp; FAQs
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A2820] font-normal">
            Frequently Asked Questions
          </h2>

          <p className="text-base text-[#4A5D50] font-light">
            Clear, transparent clinical guidance regarding our consultation process, safety standards, and featured treatments.
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl mx-auto pt-4">
            <Search className="w-5 h-5 text-[#8A9A86] absolute left-4 top-1/2 -translate-y-1/2 pt-2" />
            <input
              type="text"
              placeholder="Search questions or keywords (e.g., recovery, safety, skin tightening)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#C5D8CC] text-sm text-[#1A2820] placeholder-[#8A9A86] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C] shadow-xs"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#2D4F3C] text-white'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              All Questions
            </button>
            <button
              onClick={() => setSelectedCategory('actinic')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCategory === 'actinic'
                  ? 'bg-[#2D4F3C] text-white'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Actinic Keratoses
            </button>
            <button
              onClick={() => setSelectedCategory('agespots')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCategory === 'agespots'
                  ? 'bg-[#2D4F3C] text-white'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Age Spots Removal
            </button>
            <button
              onClick={() => setSelectedCategory('skintightening')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCategory === 'skintightening'
                  ? 'bg-[#2D4F3C] text-white'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Skin Tightening
            </button>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-2xl border border-[#E2E8E4]">
              <p className="text-sm text-[#5C7063]">No matching questions found for "{searchTerm}".</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-[#E2E8E4] overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-semibold text-lg text-[#1A2820] hover:text-[#2D4F3C] transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2D4F3C] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[#3E5245] leading-relaxed border-t border-[#F0F4F1] animate-fadeIn">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
