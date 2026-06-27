import React, { useState } from 'react'
import { Input, Select, Button, Drawer, Popover } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const actionItems = [
  {
    label: 'Profile',
    icon: (
      <svg className="w-5 h-5 transition-transform group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: 'Products',
    icon: (
      <svg className="w-5 h-5 transition-transform group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    label: 'Orders',
    icon: (
      <svg className="w-5 h-5 transition-transform group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: 'My cart',
    icon: (
      <svg className="w-5 h-5 transition-transform group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

const menuSection1 = [
  {
    label: 'Home',
    to: '/',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: 'Products',
    to: '/products',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    label: 'Favorites',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: 'My orders',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

const menuSection2 = [
  {
    label: 'English | USD',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    label: 'Contact us',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'About',
    icon: (
      <svg className="w-6 h-6 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

const menuSection3 = [
  'User agreement',
  'Partnership',
  'Privacy policy'
];

const Topbar = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const navigate = useNavigate();
  const { isAuth, user, handleLogout } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(searchText)}&category=${encodeURIComponent(searchCategory)}`);
  };

  React.useEffect(() => {
    const updateCount = () => {
      try {
        const items = JSON.parse(localStorage.getItem('cartItems') || '[]')
        const count = items.reduce((acc, item) => acc + (item.qty || 1), 0)
        setCartCount(count)
      } catch (err) {
        console.error(err)
        setCartCount(0)
      }
    }

    updateCount()
    window.addEventListener('storage', updateCount)
    window.addEventListener('cart-updated', updateCount)
    return () => {
      window.removeEventListener('storage', updateCount)
      window.removeEventListener('cart-updated', updateCount)
    }
  }, []);

  const profileContent = (
    <div className="p-3 w-56 flex flex-col font-sans select-none">
      {isAuth ? (
        <>
          <div className="flex flex-col mb-4">
            <span className="text-sm font-semibold text-[#1C1C1C] truncate">
              {user.userName || user.name || 'User'}
            </span>
            <span className="text-xs text-[#8B96A5] truncate mt-0.5">
              {user.email || ''}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <Button
              type="primary"
              onClick={() => navigate('/dashboard')}
              className="w-full bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white text-xs font-semibold py-1.5 h-8 rounded-md cursor-pointer transition-colors border-none shadow-none flex items-center justify-center"
            >
              Dashboard
            </Button>
            <Button
              type="default"
              onClick={handleLogout}
              className="w-full bg-white hover:bg-neutral-50 text-red-500 hover:text-red-650 border border-gray-200 text-xs font-semibold py-1.5 h-8 rounded-md cursor-pointer transition-colors flex items-center justify-center"
            >
              Logout
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col mb-3">
            <span className="text-sm font-semibold text-[#1C1C1C]">Welcome</span>
            <span className="text-xs text-[#8B96A5] mt-0.5">Sign in to manage your account</span>
          </div>
          <div className="flex flex-col gap-2">
            <Button
              type="primary"
              onClick={() => navigate('/auth/login')}
              className="w-full bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white text-xs font-semibold py-1.5 h-8 rounded-md cursor-pointer border-none shadow-none flex items-center justify-center"
            >
              Sign in
            </Button>
            <Button
              type="default"
              onClick={() => navigate('/auth/register')}
              className="w-full bg-white hover:bg-neutral-50 text-[#0D6EFD] hover:text-[#0D6EFD]/90 border border-gray-200 text-xs font-semibold py-1.5 h-8 rounded-md cursor-pointer flex items-center justify-center"
            >
              Register
            </Button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="w-full bg-white">
      {/* 1. Desktop Topbar View (lg screens and above) */}
      <div className="hidden lg:flex max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 h-auto lg:h-21.5 py-4 lg:py-0 items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className="w-10 h-10 bg-[#0D6EFD] rounded-lg flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight text-[#8CB7F5] select-none hover:text-[#0D6EFD] transition-colors">
            Brand
          </span>
        </div>

        {/* Middle Section: Search Form */}
        <form onSubmit={handleSearchSubmit} className="w-full lg:max-w-166.25 h-10 border-2 border-[#0D6EFD] rounded-md overflow-hidden flex items-center bg-white focus-within:ring-2 focus-within:ring-blue-100 transition-all duration-200">
          <Input
            placeholder="Search"
            variant="borderless"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="grow h-full px-3 text-sm placeholder-slate-400 focus:outline-none focus:ring-0"
          />
          <Select
            value={searchCategory}
            onChange={(val) => setSearchCategory(val)}
            variant="borderless"
            className="w-36.25 h-full border-l border-[#0D6EFD] rounded-none flex items-center select-none"
            style={{ height: '100%', borderLeft: '1.5px solid #0D6EFD', borderRadius: '0' }}
            options={[
              { value: 'all', label: 'All category' },
              { value: 'electronics', label: 'Electronics' },
              { value: 'clothes', label: 'Clothes' },
              { value: 'home', label: 'Home & Garden' },
              { value: 'sports', label: 'Sports & Outdoors' }
            ]}
          />
          <Button
            htmlType="submit"
            type="primary"
            className="h-full px-6 border-none bg-linear-to-b from-[#127FFF] to-[#0067FF] hover:brightness-105 active:brightness-95 font-medium text-sm rounded-r-[5px] rounded-l-none flex items-center justify-center cursor-pointer shadow-none transition-all duration-150"
            style={{
              background: 'linear-gradient(180deg, #127FFF 0%, #0067FF 100%)',
              height: '100%',
              borderRadius: '0px 4px 4px 0px',
              padding: '0 25px',
            }}
          >
            Search
          </Button>
        </form>

        {/* Right Section: Actions Group */}
        <div className="hidden lg:flex items-center gap-7">
          {actionItems.map((item, index) => {
            const isCart = item.label === 'My cart';
            const isProfile = item.label === 'Profile';
            const isProducts = item.label === 'Products';
            const actionNode = (
              <div className="flex flex-col items-center justify-center text-[#8B96A5] hover:text-[#0D6EFD] cursor-pointer transition-colors group select-none relative">
                <div className="flex items-center justify-center w-6 h-6 mb-1 relative">
                  {item.icon}
                  {isCart && cartCount > 0 && (
                    <span 
                      className="absolute bg-[#EB001B] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white"
                      style={{
                        top: '-6px',
                        right: '-6px',
                        width: '18px',
                        height: '18px',
                        fontSize: '9px',
                        lineHeight: '1',
                        zIndex: 10
                      }}
                    >
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="text-[12px] font-normal leading-3.75">{item.label}</span>
              </div>
            );
            if (isProfile) {
              return (
                <Popover key={index} content={profileContent} trigger="hover" placement="bottomRight" arrow={false}>
                  {actionNode}
                </Popover>
              );
            }
            if (isProducts) {
              return (
                <Link key={index} to="/products" className="no-underline">
                  {actionNode}
                </Link>
              );
            }
            return isCart ? (
              <Link key={index} to="/cart" className="no-underline">
                {actionNode}
              </Link>
            ) : (
              <div key={index}>
                {actionNode}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Mobile Topbar View (Below lg screens) */}
      <div className="flex lg:hidden flex-col px-4 py-3 gap-2.5 w-full bg-white">
        {/* Row 1: Hamburger Menu & Logo (Left-aligned together) + Right Icons */}
        <div className="flex items-center justify-between w-full h-9">
          {/* Left block grouping Hamburger and Logo */}
          <div className="flex items-center gap-3">
            {/* Hamburger Icon */}
            <button
              onClick={() => setDrawerVisible(true)}
              className="text-[#1C1C1C] hover:text-[#0D6EFD] cursor-pointer focus:outline-none flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Mobile Logo */}
            <div 
              onClick={() => navigate('/')} 
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="w-8 h-8 bg-[#0D6EFD] rounded-md flex items-center justify-center shadow-xs">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-[#8CB7F5] select-none">
                Brand
              </span>
            </div>
          </div>

          {/* Right Action Icons (Cart & Profile only) */}
          <div className="flex items-center gap-4">
            <Link to="/cart" className="text-[#1C1C1C] hover:text-[#0D6EFD] cursor-pointer transition-colors p-1 relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span 
                  className="absolute bg-[#EB001B] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white"
                  style={{
                    top: '-4px',
                    right: '-4px',
                    width: '18px',
                    height: '18px',
                    fontSize: '9px',
                    lineHeight: '1',
                    zIndex: 10
                  }}
                >
                  {cartCount}
                </span>
              )}
            </Link>
            <Popover content={profileContent} trigger="click" placement="bottomRight" arrow={false}>
              <div className="text-[#1C1C1C] hover:text-[#0D6EFD] cursor-pointer transition-colors p-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </Popover>
          </div>
        </div>

        {/* Row 2: Search Input Field (Full Width) */}
        <form onSubmit={handleSearchSubmit} className="w-full h-10 px-3 bg-[#F7FAFC] border border-[#DEE2E7] rounded-md flex items-center gap-2">
          <svg className="w-5 h-5 text-[#8B96A5] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm text-[#1C1C1C] placeholder-[#8B96A5] py-2 focus:ring-0 focus:outline-none"
          />
        </form>

        {/* Row 3: Horizontal Category Tags */}
        <div className="flex items-center gap-2.5 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden py-1">
          {["All category", "Gadgets", "Clocthes", "Accessory", "Electronics", "Furniture", "Books", "Sports & Outdoors", "Home & Garden"].map((tag, idx) => (
            <div
              key={idx}
              className="h-9 px-4 bg-[#EFF2F4] text-[#0D6EFD] rounded-md flex items-center justify-center text-sm font-normal cursor-pointer select-none hover:bg-slate-200 transition-colors"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Mobile Sidebar Drawer Navigation */}
      <Drawer
        placement="left"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={280}
        closable={false}
        styles={{ body: { padding: 0 } }}
      >
        {/* Drawer Header Block */}
        <div className="relative bg-[#EFF2F4] h-auto pt-8 pb-5 px-5 flex flex-col justify-end">
          {/* Custom Close Button */}
          <button
            onClick={() => setDrawerVisible(false)}
            className="absolute top-3.5 right-3.5 text-gray-400 hover:text-gray-600 cursor-pointer focus:outline-none p-1"
          >
            <svg className="w-6 h-6 opacity-50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* User Profile Info */}
          <div className="flex flex-col gap-2">
            <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-xs">
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            {isAuth ? (
              <div className="text-base font-normal text-[#1C1C1C] leading-5 flex flex-col gap-1">
                <span className="font-semibold text-sm text-[#1C1C1C]">
                  Hi, {user.userName || user.name || 'User'}
                </span>
                <span className="text-xs text-neutral-500">
                  {user.email}
                </span>
                <div className="flex gap-3 mt-1">
                  <span onClick={() => { setDrawerVisible(false); navigate('/dashboard'); }} className="text-xs font-semibold text-[#0D6EFD] cursor-pointer hover:underline">
                    Dashboard
                  </span>
                  <span onClick={() => { setDrawerVisible(false); handleLogout(); }} className="text-xs font-semibold text-red-500 cursor-pointer hover:underline">
                    Logout
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-base font-normal text-[#1C1C1C] leading-5">
                <Link to="/auth/login" onClick={() => setDrawerVisible(false)} className="text-[#1C1C1C] hover:text-[#0D6EFD] no-underline font-semibold hover:underline">
                  Sign in
                </Link>
                <span className="mx-1 text-gray-400">|</span>
                <Link to="/auth/register" onClick={() => setDrawerVisible(false)} className="text-[#1C1C1C] hover:text-[#0D6EFD] no-underline font-semibold hover:underline">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Drawer Menu List */}
        <div className="py-2 flex flex-col">
          {/* Section 1 Menu Items */}
          {menuSection1.map((item, index) => (
            <Link
              key={index}
              to={item.to || '/'}
              className="flex items-center gap-4 px-5 h-12 hover:bg-[#F7F9FC] text-[#1C1C1C] hover:text-[#0D6EFD] transition-colors no-underline"
              onClick={() => setDrawerVisible(false)}
            >
              <div className="shrink-0 flex items-center justify-center w-6 h-6">
                {item.icon}
              </div>
              <span className="text-base font-normal leading-5">{item.label}</span>
            </Link>
          ))}

          {/* Section Divider 1 */}
          <div className="mx-4 my-2 border-t border-[#DEE2E7]"></div>

          {/* Section 2 Menu Items */}
          {menuSection2.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-5 h-12 hover:bg-[#F7F9FC] cursor-pointer text-[#1C1C1C] hover:text-[#0D6EFD] transition-colors"
              onClick={() => setDrawerVisible(false)}
            >
              <div className="shrink-0 flex items-center justify-center w-6 h-6">
                {item.icon}
              </div>
              <span className="text-base font-normal leading-5">{item.label}</span>
            </div>
          ))}

          {/* Section Divider 2 */}
          <div className="mx-4 my-2 border-t border-[#DEE2E7]"></div>

          {/* Section 3 plain links (Indented list) */}
          {menuSection3.map((label, index) => (
            <div
              key={index}
              className="pl-14 pr-5 h-12 flex items-center hover:bg-[#F7F9FC] cursor-pointer text-[#1C1C1C] hover:text-[#0D6EFD] transition-colors"
              onClick={() => setDrawerVisible(false)}
            >
              <span className="text-base font-normal leading-5">{label}</span>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  )
}

export default Topbar

