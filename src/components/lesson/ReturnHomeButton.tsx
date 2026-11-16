import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const ReturnHomeButton = () => (
  <Link
    to="/"
    className="control-button flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold text-slate-200"
    aria-label="Return to home page"
    title="Return to home page"
  >
    <Home size={14} className="text-neon-blue" />
    Home
  </Link>
);

export default ReturnHomeButton;
