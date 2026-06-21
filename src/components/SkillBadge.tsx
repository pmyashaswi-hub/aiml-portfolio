'use client';

import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface SkillBadgeProps {
  name: string;
  icon?: IconType;
  category: 'programming' | 'ai-ml' | 'data-science' | 'web-dev' | 'database' | 'tools';
}

const CATEGORY_STYLES = {
  programming: {
    bg: 'bg-cyan-500/10 dark:bg-cyan-500/5',
    text: 'text-cyan-600 dark:text-cyan-400',
    border: 'border-cyan-500/20 dark:border-cyan-500/10',
    iconColor: 'text-cyan-500',
  },
  'ai-ml': {
    bg: 'bg-violet-500/10 dark:bg-violet-500/5',
    text: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-500/20 dark:border-violet-500/10',
    iconColor: 'text-violet-500',
  },
  'data-science': {
    bg: 'bg-sky-500/10 dark:bg-sky-500/5',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-500/20 dark:border-sky-500/10',
    iconColor: 'text-sky-500',
  },
  'web-dev': {
    bg: 'bg-rose-500/10 dark:bg-rose-500/5',
    text: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-500/20 dark:border-rose-500/10',
    iconColor: 'text-rose-500',
  },
  database: {
    bg: 'bg-amber-500/10 dark:bg-amber-500/5',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/20 dark:border-amber-500/10',
    iconColor: 'text-amber-500',
  },
  tools: {
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/5',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-500/20 dark:border-emerald-500/10',
    iconColor: 'text-emerald-500',
  },
};

export function SkillBadge({ name, icon: Icon, category }: SkillBadgeProps) {
  const styles = CATEGORY_STYLES[category] || CATEGORY_STYLES.tools;

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all cursor-default ${styles.bg} ${styles.text} ${styles.border} shadow-sm backdrop-blur-sm`}
    >
      {Icon && <Icon className={`w-4 h-4 ${styles.iconColor} shrink-0`} />}
      <span>{name}</span>
    </motion.div>
  );
}
