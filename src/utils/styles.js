export const FORMAT_BADGE_STYLES = {
  'MCU Film': 'bg-[#E23636] text-white border-[#0D0D0D]',
  Film: 'bg-[#0D0D0D] text-white border-[#0D0D0D]',
  'MCU TV': 'bg-[#E23636]/15 text-[#0D0D0D] border-[#0D0D0D]',
  'TV Series': 'bg-white text-[#0D0D0D] border-[#0D0D0D]',
  'Animated Series': 'bg-[#FAF9F6] text-[#0D0D0D] border-[#0D0D0D]',
  'Animated DTV': 'bg-[#FAF9F6] text-[#0D0D0D] border-[#0D0D0D]',
  'One-Shot': 'bg-[#E23636] text-white border-[#0D0D0D]',
  Special: 'bg-[#0D0D0D] text-white border-[#0D0D0D]',
};

export const CONTINUITY_BADGE_STYLES = {
  'Sacred Timeline / Earth-616': 'bg-[#E23636]/10 text-[#E23636] border-[#E23636]',
  'Fox X-Men': 'bg-white text-[#0D0D0D] border-[#0D0D0D]',
  'Sony Spider-Verse': 'bg-white text-[#0D0D0D] border-[#0D0D0D]',
  'Marvel Television': 'bg-white text-[#0D0D0D] border-[#0D0D0D]',
  'Standalone / Animated': 'bg-[#FAF9F6] text-[#0D0D0D] border-[#0D0D0D]',
};

export function formatIndexBadge(id) {
  return `#${String(id).padStart(3, '0')}`;
}
