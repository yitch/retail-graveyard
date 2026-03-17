'use client';

import { Business } from '@/lib/types';
import { sortSourcesByTier } from '@/lib/utils';
import DeathCertificate from './DeathCertificate';
import BusinessTimeline from './BusinessTimeline';
import ArticleCard from './ArticleCard';
import RelatedDeaths from './RelatedDeaths';
import { ArrowLeft, Copy } from 'lucide-react';
import Link from 'next/link';
import { useState, useCallback } from 'react';

interface ObituaryPageProps {
  business: Business;
  allBusinesses: Business[];
}

const MAX_MEMORY_LENGTH = 500;
const MEMORY_COOLDOWN_MS = 30_000; // 30 seconds between submissions

/** Escape HTML entities to prevent XSS when displaying user content */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Strip HTML tags from input */
function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, '');
}

export default function ObituaryPage({ business, allBusinesses }: ObituaryPageProps) {
  const [copied, setCopied] = useState(false);
  const [memoryText, setMemoryText] = useState('');
  const [memorySubmitted, setMemorySubmitted] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  const sortedSources = sortSourcesByTier(business.sources);

  const handleMemoryChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const sanitized = stripHtmlTags(e.target.value).slice(0, MAX_MEMORY_LENGTH);
    setMemoryText(sanitized);
  }, []);

  const handleMemorySubmit = useCallback(() => {
    const now = Date.now();
    if (now - lastSubmitTime < MEMORY_COOLDOWN_MS) return;
    if (!memoryText.trim()) return;

    // Escape for safe display (future use when memories are rendered)
    const _safeText = escapeHtml(memoryText.trim());

    // TODO: POST to API when backend is ready
    setLastSubmitTime(now);
    setMemorySubmitted(true);
    setMemoryText('');
    setTimeout(() => setMemorySubmitted(false), 5000);
  }, [memoryText, lastSubmitTime]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#141210]">
      {/* Navigation bar */}
      <div className="sticky top-0 z-40 bg-[#141210]/95 backdrop-blur border-b border-[#2a2520] px-4 py-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#8B8072] hover:text-[#E8E0D0] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Shelf
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 text-xs text-[#6B6056] hover:text-[#E8E0D0] transition-colors px-2 py-1 rounded"
            >
              <Copy size={12} />
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Newspaper-style masthead */}
        <div className="text-center border-b-2 border-[#3a3530] pb-4 mb-8">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B6056]">
            The Retail Graveyard &mdash; Obituary Notice &mdash; Singapore &middot; Est. 2025
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <span className="text-[#3a3530]">&#9830;</span>
            <span className="text-[#3a3530]">&#9830;</span>
            <span className="text-[#3a3530]">&#9830;</span>
          </div>
        </div>

        {/* Main content - responsive grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left column - story (60%) */}
          <div className="lg:col-span-3 space-y-8">
            {/* Death Certificate */}
            <DeathCertificate business={business} />

            {/* Headline */}
            {business.obituary && (
              <div>
                <h1
                  className="text-2xl md:text-3xl font-black text-[#E8E0D0] leading-tight uppercase"
                  style={{ fontFamily: '"Oswald", "Bebas Neue", system-ui, sans-serif' }}
                >
                  {business.obituary.headline}
                </h1>
                {business.obituary.subheadline && (
                  <p className="text-base text-[#8B8072] mt-2 italic">
                    {business.obituary.subheadline}
                  </p>
                )}
              </div>
            )}

            {/* THE STORY - Narrative */}
            {business.obituary?.narrative && (
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-4 border-b border-[#2a2520] pb-2">
                  The Story
                </h2>
                <div className="space-y-4">
                  {business.obituary.narrative.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-sm text-[#B0A898] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* LIFE TIMELINE */}
            {business.obituary?.timeline_events && business.obituary.timeline_events.length > 0 && (
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-4 border-b border-[#2a2520] pb-2">
                  Life Timeline
                </h2>
                <BusinessTimeline events={business.obituary.timeline_events} />
              </div>
            )}
          </div>

          {/* Right column - evidence (40%) */}
          <div className="lg:col-span-2 space-y-6">
            {/* THE EVIDENCE - Sources sorted by tier */}
            {sortedSources.length > 0 && (
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-3 border-b border-[#2a2520] pb-2">
                  The Evidence
                </h2>
                <div className="space-y-3">
                  {sortedSources.map((source, i) => (
                    <ArticleCard key={i} source={source} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related deaths carousel */}
        <div className="mt-12 pt-8 border-t border-[#2a2520]">
          <RelatedDeaths businesses={allBusinesses} currentSlug={business.slug} />
        </div>

        {/* Leave a Flower placeholder */}
        <div className="mt-12 pt-8 border-t border-[#2a2520]">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-3">Leave a Flower</h3>
          <div className="bg-[#1e1b18] border border-[#3a3530] rounded-lg p-6 text-center">
            <span className="text-4xl mb-3 block">🌸</span>
            <p className="text-sm text-[#6B6056] italic">
              Share a memory of {business.name}...
            </p>
            <textarea
              className="w-full mt-4 bg-[#252220] border border-[#3a3530] rounded-lg p-3 text-sm text-[#E8E0D0] placeholder:text-[#4a4540] outline-none focus:border-[#5a4a3a] resize-none"
              rows={3}
              maxLength={MAX_MEMORY_LENGTH}
              value={memoryText}
              onChange={handleMemoryChange}
              placeholder={`I remember when ${business.name}...`}
            />
            <div className="flex justify-between items-center mt-2">
              <div>
                <p className="text-[10px] text-[#4a4540]">Memories are moderated before appearing</p>
                <p className="text-[10px] text-[#4a4540]">{memoryText.length}/{MAX_MEMORY_LENGTH}</p>
              </div>
              {memorySubmitted ? (
                <span className="text-xs text-green-600">Thank you!</span>
              ) : (
                <button
                  onClick={handleMemorySubmit}
                  disabled={!memoryText.trim() || Date.now() - lastSubmitTime < MEMORY_COOLDOWN_MS}
                  className="px-4 py-1.5 bg-[#2a2520] hover:bg-[#3a3530] text-[#8B8072] text-xs rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Memory
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
