import { Cpu, MemoryStick, HardDrive } from 'lucide-react';

export const calculateValidPercentage = (percentage) => {
  const num = Number(percentage);
  if (Number.isNaN(num)) return 0;
  return Math.min(100, Math.max(0, num));
};

export const METRIC_CARD_THEMES = {
  cpu: {
    icon: Cpu
  },
  ram: {
    icon: MemoryStick
  },
  disk: {
    icon: HardDrive
  }
};
