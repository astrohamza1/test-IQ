
import React from 'react';

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.25.43 2.4 1.16 3.32.31.41.69.79 1.12 1.12A4.5 4.5 0 0 0 12 13.5a4.5 4.5 0 0 0 4.5-4.5c0-1.25-.43-2.4-1.16-3.32a6.3 6.3 0 0 0-1.12-1.12A4.5 4.5 0 0 0 12 2Z" />
    <path d="M12 13.5V14a2 2 0 0 0 2 2h2a2 2 0 0 1 2 2v2" />
    <path d="M12 13.5V14a2 2 0 0 1-2 2H8a2 2 0 0 0-2 2v2" />
    <path d="M12 22v-2" />
    <path d="M4.5 13.5A4.5 4.5 0 0 1 9 9" />
    <path d="M19.5 13.5A4.5 4.5 0 0 0 15 9" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-2xl py-6 mb-4">
      <div className="flex items-center justify-center text-center">
        <BrainIcon className="w-10 h-10 text-cyan-400 mr-4" />
        <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-transparent bg-clip-text">
                Genius Quest
            </h1>
            <p className="text-slate-400 text-sm">AI-Powered IQ Assessment</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
