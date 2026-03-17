import { Business, CATEGORY_LABELS, CAUSE_LABELS } from '@/lib/types';
import { getBusinessAge } from '@/lib/utils';

interface DeathCertificateProps {
  business: Business;
}

export default function DeathCertificate({ business }: DeathCertificateProps) {
  const age = getBusinessAge(business.year_opened, business.year_closed);

  const diedValue = business.month_closed
    ? new Date(business.year_closed, business.month_closed - 1).toLocaleDateString('en-SG', {
        month: 'long',
        year: 'numeric',
      })
    : `${business.year_closed}`;

  return (
    <div
      className="border-2 border-[#8B7355] rounded-lg overflow-hidden"
      style={{ backgroundColor: '#F5F0E0' }}
    >
      {/* Ornate top border */}
      <div className="h-1.5 bg-gradient-to-r from-[#8B7355] via-[#C4AA82] to-[#8B7355]" />

      {/* Certificate header */}
      <div className="border-b border-[#C4AA82] px-6 py-4 text-center">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355]">Republic of Singapore</p>
        <h3
          className="text-lg font-bold text-[#2a2520] tracking-[0.15em] uppercase mt-1"
          style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}
        >
          Certificate of Business Death
        </h3>
        <div className="flex justify-center gap-2 mt-2">
          <span className="text-[#C4AA82]">&#10045;</span>
          <span className="text-[#C4AA82]">&#10045;</span>
          <span className="text-[#C4AA82]">&#10045;</span>
        </div>
      </div>

      {/* Certificate body */}
      <div className="px-6 py-5 space-y-3" style={{ fontFamily: '"Courier New", "IBM Plex Mono", monospace' }}>
        <CertRow label="Name" value={business.name} />
        <CertRow label="Category" value={CATEGORY_LABELS[business.category]} />
        <CertRow label="Born" value={business.year_opened ? `${business.year_opened}, Singapore` : 'Unknown'} />
        <CertRow label="Died" value={diedValue} />
        <CertRow label="Age" value={age} />
        {business.peak_outlets && (
          <CertRow label="Peak Health" value={`${business.peak_outlets} outlet${business.peak_outlets > 1 ? 's' : ''}`} />
        )}
        <CertRow label="Cause" value={CAUSE_LABELS[business.primary_cause]} />
        <div className="pt-2 border-t border-dashed border-[#C4AA82]">
          <CertRow label="Survived by" value="Memories" />
        </div>
      </div>

      {/* Ornate bottom border */}
      <div className="h-1.5 bg-gradient-to-r from-[#8B7355] via-[#C4AA82] to-[#8B7355]" />
    </div>
  );
}

function CertRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex text-sm">
      <span className="text-[#8B7355] w-32 flex-shrink-0 uppercase text-xs tracking-wider pt-0.5">{label}:</span>
      <span className="text-[#2a2520] font-medium border-b border-dotted border-[#C4AA82] flex-1 pb-0.5">
        {value}
      </span>
    </div>
  );
}
