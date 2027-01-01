import { useEffect, useState } from 'react';

const endsAt = Date.parse('2027-01-09T00:00:00+05:00');
export function isNewYearOfferActive(now: number, enabled: boolean) {
  return enabled && now < endsAt;
}

export default function NewYearOffer({ onSurvey }: { onSurvey: () => void }) {
  // Owner-approved offer; a deployment may explicitly disable it.
  const enabled = import.meta.env.VITE_NEW_YEAR_OFFER !== 'false';
  const [active, setActive] = useState(() => isNewYearOfferActive(Date.now(), enabled));

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => setActive(isNewYearOfferActive(Date.now(), enabled)), 1000);
    return () => window.clearInterval(interval);
  }, [active, enabled]);

  if (!active) return null;
  return (
    <aside aria-label="New Year maintenance offer" className="border-b border-amber-700/50 bg-[#182331] px-4 py-3 text-center text-sm text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
        <p><strong className="text-amber-300">New Year offer: 40% off your first month</strong> with an annual CCTV and network maintenance contract. Valid through 8 January 2027, Karachi time. Site surveys are arranged after project confirmation.</p>
        <a href="/#/quote/amc-maintenance" onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onSurvey();
        }} className="shrink-0 rounded-lg bg-amber-400 px-4 py-2 font-bold text-slate-950 hover:bg-amber-300">
          Discuss your maintenance project
        </a>
      </div>
    </aside>
  );
}
