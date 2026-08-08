import React from 'react';
import { personalData } from '../../data/personal';
import { FaWhatsapp } from 'react-icons/fa';

const AnnouncementBar = () => {
  return (
    <div className="relative z-[70] bg-gradient-to-r from-[#0d1117] via-[#161b22] to-[#0d1117] border-b border-[#30363d]/50 overflow-hidden h-10 flex items-center">
      <div className="flex w-full overflow-hidden">
        <div className="animate-[marquee_25s_linear_infinite] whitespace-nowrap flex items-center gap-12">
          {/* Repeat content for infinite loop effect */}
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-[#8b949e] text-xs font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7ee787] animate-pulse"></span>
                Available for freelance work on Fiverr
              </span>
              <a 
                href={`https://wa.me/923135305649?text=Hi%20Muhammad%20Naeem%2C%20I%20want%20to%20discuss%20a%20project.`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#58a6ff] hover:text-[#d2a8ff] transition-colors text-xs font-mono flex items-center gap-1.5 no-underline"
              >
                <FaWhatsapp size={14} /> Let's connect: +92 313 5305649
              </a>
              <span className="text-[#30363d] text-xs">/</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;