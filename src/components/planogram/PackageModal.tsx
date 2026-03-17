'use client';

import { Business, CATEGORY_ICONS, CATEGORY_LABELS, CAUSE_LABELS } from '@/lib/types';
import { getContrastColor, sortSourcesByTier } from '@/lib/utils';
import { getTierBadgeColor, getTierStars } from '@/lib/source-tiers';
import { X, ArrowRight, MapPin } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import ExpiryStamp from './ExpiryStamp';

interface PackageModalProps {
  business: Business | null;
  onClose: () => void;
  allBusinesses: Business[];
}

export default function PackageModal({ business, onClose, allBusinesses }: PackageModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (business) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [business, onClose]);

  const sortedSources = useMemo(() => sortSourcesByTier(business?.sources), [business]);
  const primarySource = sortedSources[0] ?? null;

  const alsoExpired = useMemo(() => {
    if (!business) return [];
    return allBusinesses
      .filter((b) => b.year_closed === business.year_closed && b.slug !== business.slug)
      .slice(0, 4);
  }, [business, allBusinesses]);

  return (
    <AnimatePresence>
      {business && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" onClick={onClose}>
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 bg-[#1e1b18] border border-[#3a3530] rounded-t-2xl md:rounded-2xl w-full md:max-w-xl max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-[#2a2520] text-[#8B8072] hover:text-[#E8E0D0] transition-colors"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            <div className="p-5">
              {/* Header with mini package */}
              <div className="flex gap-4 mb-4">
                {/* Mini package thumbnail */}
                <div
                  className="relative flex-shrink-0 w-20 h-28 rounded overflow-hidden"
                  style={{
                    boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                    filter: 'saturate(0.7) brightness(0.95)',
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1/2 flex items-center justify-center"
                    style={{ backgroundColor: business.brand_primary_color }}
                  >
                    <span className="text-xl">{CATEGORY_ICONS[business.category]}</span>
                  </div>
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2"
                    style={{ backgroundColor: business.brand_secondary_color }}
                  />
                  <ExpiryStamp className="bottom-2 right-0.5 !text-[7px] !px-1 !py-0 !border-[1.5px]" />
                </div>

                {/* Business info */}
                <div className="flex-1 min-w-0">
                  <h2
                    className="text-xl font-black text-[#E8E0D0] uppercase tracking-tight"
                    style={{ fontFamily: '"Oswald", "Bebas Neue", system-ui, sans-serif' }}
                  >
                    {business.name}
                  </h2>
                  <p className="text-sm text-[#8B8072] mt-0.5">
                    {CATEGORY_ICONS[business.category]} {CATEGORY_LABELS[business.category]}
                    {business.hq_area && (
                      <span> &middot; <MapPin size={12} className="inline" /> {business.hq_area}</span>
                    )}
                  </p>
                  <div className="flex gap-4 mt-2 text-xs text-[#6B6056]">
                    <span>Born: {business.year_opened || '?'}</span>
                    <span>Died: {business.year_closed}</span>
                  </div>
                  <div className="flex gap-4 mt-1 text-xs text-[#6B6056]">
                    {business.peak_outlets && <span>Peak outlets: {business.peak_outlets}</span>}
                    <span>Cause: {CAUSE_LABELS[business.primary_cause]}</span>
                  </div>
                </div>
              </div>

              {/* Death summary */}
              <p className="text-sm text-[#B0A898] italic leading-relaxed mb-4">
                &ldquo;{business.death_summary}&rdquo;
              </p>

              {/* Primary source card */}
              {primarySource && (
                <div className="mb-4">
                  <p className="text-[10px] uppercase tracking-wider text-[#6B6056] mb-1.5">Primary Source</p>
                  <div
                    className="rounded-lg p-3 border"
                    style={{
                      borderColor: getTierBadgeColor(primarySource.source_tier) + '40',
                      borderLeftWidth: '3px',
                      borderLeftColor: getTierBadgeColor(primarySource.source_tier),
                      backgroundColor: '#252220',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs text-[#8B8072]">
                          {primarySource.publication_name}
                          {primarySource.published_date && ` \u00b7 ${primarySource.published_date}`}
                        </p>
                        <p className="text-sm text-[#E8E0D0] font-medium mt-0.5 line-clamp-2">
                          {primarySource.title}
                        </p>
                      </div>
                      {primarySource.is_sph && (
                        <span
                          className="flex-shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: getTierBadgeColor(1) + '20',
                            color: getTierBadgeColor(1),
                          }}
                        >
                          {getTierStars(1)} SPH
                        </span>
                      )}
                    </div>
                    {primarySource.excerpt && (
                      <p className="text-xs text-[#6B6056] mt-1.5 line-clamp-2 italic">
                        {primarySource.excerpt}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Read Full Obituary CTA */}
              <Link
                href={`/obituary/${business.slug}`}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#C41E3A] hover:bg-[#a81832] text-white rounded-lg font-bold uppercase tracking-wider text-sm transition-colors"
                style={{ fontFamily: '"Oswald", system-ui, sans-serif' }}
              >
                <span>Read Full Obituary</span>
                <ArrowRight size={16} />
              </Link>

              {/* Also expired in [year] */}
              {alsoExpired.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#2a2520]">
                  <p className="text-[10px] uppercase tracking-wider text-[#6B6056] mb-2">
                    Also expired in {business.year_closed}
                  </p>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {alsoExpired.map((related) => (
                      <button
                        key={related.slug}
                        onClick={() => {
                          onClose();
                          setTimeout(() => {
                            window.dispatchEvent(
                              new CustomEvent('open-package-modal', { detail: related })
                            );
                          }, 100);
                        }}
                        className="flex-shrink-0 w-14 h-20 rounded overflow-hidden relative"
                        style={{
                          boxShadow: '1px 1px 3px rgba(0,0,0,0.3)',
                          filter: 'saturate(0.6) brightness(0.9)',
                        }}
                      >
                        <div
                          className="absolute inset-x-0 top-0 h-1/2 flex items-center justify-center"
                          style={{ backgroundColor: related.brand_primary_color }}
                        >
                          <span className="text-xs">{CATEGORY_ICONS[related.category]}</span>
                        </div>
                        <div
                          className="absolute inset-x-0 bottom-0 h-1/2 flex items-center justify-center p-0.5"
                          style={{ backgroundColor: related.brand_secondary_color }}
                        >
                          <span className="text-[7px] text-center leading-tight font-bold text-white">
                            {related.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
