import { SeasonInfo } from '../types';

export const seasonInfo: Record<string, SeasonInfo> = {
  summer: {
    name: 'Summer',
    months: 'Dec - Feb',
    description: 'Hot and humid with abundant tropical fruits',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
  },
  autumn: {
    name: 'Autumn',
    months: 'Mar - May',
    description: 'Mild weather perfect for harvesting stone fruits',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  winter: {
    name: 'Winter',
    months: 'Jun - Aug',
    description: 'Cool and dry, ideal for citrus and root vegetables',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  spring: {
    name: 'Spring',
    months: 'Sep - Nov',
    description: 'Fresh growth season with leafy greens and early fruits',
    color: 'bg-green-100 text-green-800 border-green-200',
  },
};

export function getCurrentSeason(): string {
  const month = new Date().getMonth() + 1;
  
  if (month >= 12 || month <= 2) return 'summer';
  if (month >= 3 && month <= 5) return 'autumn';
  if (month >= 6 && month <= 8) return 'winter';
  return 'spring';
}