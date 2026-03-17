'use client';

import { Source } from '@/lib/types';
import { getTierBadgeColor } from '@/lib/source-tiers';
import SourcePriorityBadge from './SourcePriorityBadge';
import { ExternalLink, Archive, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ArticleCardProps {
  source: Source;
}

export default function ArticleCard({ source }: ArticleCardProps) {
  const borderColor = getTierBadgeColor(source.source_tier);

  // Tier 4: Government record style
  if (source.source_tier === 4) {
    return <OfficialRecordCard source={source} />;
  }

  // Tier 5: Minimal single line
  if (source.source_tier === 5) {
    return <MinimalCard source={source} />;
  }

  // Tier 3: Compact, expandable
  if (source.source_tier === 3) {
    return <ExpandableCard source={source} borderColor={borderColor} />;
  }

  // Tier 1 (SPH) and Tier 2: Full display
  const isSph = source.source_tier === 1 && source.is_sph;

  return (
    <div
      className={`rounded-lg p-4 border transition-all ${isSph ? 'col-span-full' : ''}`}
      style={{
        borderColor: borderColor + '30',
        borderLeftWidth: '4px',
        borderLeftColor: borderColor,
        backgroundColor: isSph ? '#252018' : '#222020',
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-xs text-[#8B8072]">
          {source.publication_name}
          {source.published_date && ` \u00b7 ${source.published_date}`}
          {source.author && ` \u00b7 ${source.author}`}
        </p>
        <SourcePriorityBadge
          tier={source.source_tier}
          is_sph={source.is_sph}
          is_primary={source.is_primary_source}
        />
      </div>

      <p className={`font-medium ${source.source_tier === 1 ? 'text-base text-[#E8E0D0]' : 'text-sm text-[#E8E0D0]'}`}>
        {source.title}
      </p>

      {source.excerpt && (
        <p className="text-xs text-[#8B8072] mt-2 italic leading-relaxed">
          {source.excerpt}
        </p>
      )}

      <div className="flex items-center gap-3 mt-3">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[#8B8072] hover:text-[#E8E0D0] transition-colors px-2 py-1 rounded bg-[#2a2520] hover:bg-[#3a3530]"
        >
          <ExternalLink size={12} />
          Read Original Article
        </a>
        {source.archive_url && (
          <a
            href={source.archive_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#6B6056] hover:text-[#8B8072] transition-colors px-2 py-1 rounded bg-[#1e1b18] hover:bg-[#2a2520]"
          >
            <Archive size={12} />
            Archived Copy
          </a>
        )}
      </div>
    </div>
  );
}

function ExpandableCard({ source, borderColor }: { source: Source; borderColor: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-lg border transition-all"
      style={{
        borderColor: borderColor + '30',
        borderLeftWidth: '3px',
        borderLeftColor: borderColor,
        backgroundColor: '#222020',
      }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between gap-2 p-3 text-left"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] text-[#8B8072]">
              {source.publication_name}
              {source.published_date && ` \u00b7 ${source.published_date}`}
            </span>
            <SourcePriorityBadge tier={source.source_tier} />
          </div>
          <p className="text-xs text-[#B0A898] truncate">{source.title}</p>
        </div>
        {expanded ? <ChevronUp size={14} className="text-[#6B6056]" /> : <ChevronDown size={14} className="text-[#6B6056]" />}
      </button>

      {expanded && (
        <div className="px-3 pb-3 border-t border-[#2a2520]">
          {source.excerpt && (
            <p className="text-xs text-[#8B8072] mt-2 italic leading-relaxed">{source.excerpt}</p>
          )}
          <div className="flex items-center gap-3 mt-2">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] text-[#8B8072] hover:text-[#E8E0D0] transition-colors"
            >
              <ExternalLink size={10} />
              Read Original
            </a>
            {source.archive_url && (
              <a
                href={source.archive_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-[#6B6056] hover:text-[#8B8072] transition-colors"
              >
                <Archive size={10} />
                Archived
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function OfficialRecordCard({ source }: { source: Source }) {
  return (
    <div
      className="rounded-lg p-3 border border-[#059669]/30 bg-[#0a1a12]"
      style={{ borderLeftWidth: '3px', borderLeftColor: '#059669' }}
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <p className="text-xs text-[#8B8072]">{source.publication_name}</p>
        <SourcePriorityBadge tier={4} />
      </div>
      <p className="text-xs text-[#E8E0D0] font-mono">{source.title}</p>
      {source.excerpt && (
        <p className="text-[10px] text-[#6B6056] font-mono mt-1.5">{source.excerpt}</p>
      )}
      {source.url && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[10px] text-[#059669] hover:text-[#0a9] mt-1.5 transition-colors"
        >
          <ExternalLink size={10} />
          View Record
        </a>
      )}
    </div>
  );
}

function MinimalCard({ source }: { source: Source }) {
  return (
    <div className="flex items-center gap-2 py-1.5 px-3 rounded bg-[#1e1b18] border border-[#2a2520]">
      <SourcePriorityBadge tier={5} />
      <span className="text-[10px] text-[#6B6056]">{source.publication_name}</span>
      <span className="text-[10px] text-[#8B8072] truncate flex-1">{source.title}</span>
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#6B6056] hover:text-[#8B8072] flex-shrink-0"
      >
        <ExternalLink size={10} />
      </a>
    </div>
  );
}
