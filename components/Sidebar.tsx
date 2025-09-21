'use client';

import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const menuItems = [
    { id: 'daily-care', label: 'Daily Care Quests', icon: '🎯' },
    { id: 'feed', label: 'Feed', icon: '🍖' },
    { id: 'daily-care-alt', label: 'Daily Care', icon: '📋' },
    { id: 'challenges', label: 'Challenges', icon: '🏆' },
    { id: 'group-activities', label: 'Group Activities', icon: '👥' },
    { id: 'group', label: 'Group', icon: '💬' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-purple-600 to-purple-800 p-4 min-h-screen">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 p-3 bg-white/10 rounded-lg">
        <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-pink-400 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold">🐾</span>
        </div>
        <div>
          <h1 className="text-white font-bold text-lg">AI</h1>
          <p className="text-white/70 text-sm">Program</p>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`sidebar-item w-full text-left ${
              activeSection === item.id ? 'active' : ''
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Special Action */}
      <div className="mt-8">
        <button className="w-full bg-gradient-to-r from-green-400 to-emerald-400 text-white px-4 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
          Feed
        </button>
      </div>
    </div>
  );
}
