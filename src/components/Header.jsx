import React from 'react';
import { Search, Plus, Star, Menu } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__search-wrap">
        <div className="header__search">
          <Search size={16} className="header__search-icon" />
          <input
            type="text"
            placeholder="Find influencers to collaborate with"
            className="header__search-input"
          />
        </div>
      </div>

      <div className="header__actions">
        <button className="header__btn-upgrade">
          <Star size={14} fill="currentColor" />
          Upgrade
        </button>

        <button className="header__btn-create">
          <Plus size={15} strokeWidth={2.5} />
          Create Campaign
        </button>

        <div className="header__avatar">
          <span>A</span>
        </div>

        <button className="header__menu-btn">
          <Menu size={20} color="#6B7280" />
        </button>
      </div>
    </header>
  );
};

export default Header;
