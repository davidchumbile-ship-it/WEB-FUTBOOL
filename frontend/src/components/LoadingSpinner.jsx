import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ fullScreen = false }) => (
  <div className={`flex items-center justify-center ${fullScreen ? 'h-screen w-screen' : 'p-8'}`}>
    <Loader2 className="w-10 h-10 text-[#FFD700] animate-spin" />
  </div>
);

export default LoadingSpinner;
