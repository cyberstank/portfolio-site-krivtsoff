'use client';

import { useEffect, useState } from 'react';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Button from '@/components/ui/button';
import { downloadCv } from '@/lib/download-cv';
import { useSmoothScrollTo } from '@/lib/smooth-scroll';
import { cn } from '@/lib/utils';

// Semi-transparent so the controls read as floating above the page rather than pinned to it.
// `dark:` repeated because the outline variant carries its own dark background.
const FLOATING_BUTTON_CLASS =
  'opacity-90 size-12 bg-card/60 shadow-overlay backdrop-blur-sm hover:bg-card/90 dark:bg-card/60 dark:hover:bg-card/90';

/** Floating CV download and back-to-top controls, revealed once the hero has scrolled out of view. */
const FloatingActions = () => {
  const scrollTo = useSmoothScrollTo();
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const t = useTranslations('common');

  useEffect(() => {
    const hero = document.querySelector('#home');
    if (!hero) return;

    // A threshold rather than 0: at the top of the next section the hero's last strip is still behind
    // the fixed nav, and a 0 threshold would keep the controls hidden there.
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed right-6 bottom-6 z-40 flex flex-col gap-3"
        >
          <Button
            variant="outline"
            size="icon-lg"
            className={cn(FLOATING_BUTTON_CLASS, 'flex-col gap-1')}
            aria-label={t('download-cv')}
            onClick={downloadCv}
          >
            <Download className="size-4" />
            <span className="text-xs leading-none font-semibold">
              {t('cv')}
            </span>
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            className={FLOATING_BUTTON_CLASS}
            aria-label={t('back-to-top')}
            onClick={() => scrollTo(0)}
          >
            <ArrowUp className="size-6" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingActions;
