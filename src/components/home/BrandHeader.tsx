export default function BrandHeader() {
  return (
    <div
      className="flex items-center gap-2 px-5 pt-4 pb-4 bg-white dark:bg-[#1C1A2E]"
      style={{ boxShadow: '0 2px 12px rgba(74,63,160,0.06)' }}
    >
      <svg width="38" height="30" viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="180" height="130" rx="12" fill="#4A3FA0"/>
        <rect x="18" y="16" width="180" height="130" rx="12" fill="#7B6FD4"/>
        <rect x="36" y="32" width="180" height="130" rx="12" fill="#EAE8F8"/>
        <text x="126" y="112" fontSize="60" fontWeight="400" fill="#4A3FA0" textAnchor="middle" fontFamily="system-ui, sans-serif">Fc</text>
      </svg>
      <span className="text-lg font-semibold text-[#26215C] dark:text-[#E8E6FF] font-jakarta">
        FlashCard
      </span>
    </div>
  )
}