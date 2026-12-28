import React from 'react';
import { UserCheck, Cpu, Gamepad2, Heart } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const props = [
    {
      icon: <UserCheck className="w-6 h-6 text-cyan-400" />,
      title: 'Handled by a Person',
      description: 'Every enquiry is read and answered by hand. There is no automatic checkout and nothing is charged on this site.',
    },
    {
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: 'Can Your PC Run It?',
      description: 'Compare your own PC with the published system requirements before you enquire. The check runs in your browser.',
    },
    {
      icon: <Gamepad2 className="w-6 h-6 text-purple-400" />,
      title: 'Every Launcher in One Place',
      description: 'Steam, Epic Games, EA, Ubisoft, Rockstar and Battle.net titles, together in one searchable catalog.',
    },
    {
      icon: <Heart className="w-6 h-6 text-amber-400" />,
      title: 'A Wishlist Without an Account',
      description: 'Save the games you like and come back to them later. Your list stays in your own browser.',
    },
  ];

  return (
    <section className="py-16 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {props.map((item, index) => (
            <div
              key={index}
              className="flex flex-col p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/80 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-slate-100 mb-1.5 font-display">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
