import React from 'react'

const TopFooter = () => {
  const socialIcons = [
    {
      name: 'Facebook',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
        </svg>
      ),
      link: '#'
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
        </svg>
      ),
      link: '#'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
      link: '#'
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      link: '#'
    },
    {
      name: 'YouTube',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.087-1.837-.492-9.2-.492-9.2-.492s-7.364 0-9.201.492c-1.015.272-1.813 1.071-2.085 2.087-.492 1.838-.492 5.67-.492 5.67s0 3.832.492 5.67c.272 1.015 1.07 1.813 2.085 2.086 1.837.492 9.2.492 9.2.492s7.364 0 9.201-.492c1.015-.273 1.813-1.071 2.085-2.086.492-1.838.492-5.67.492-5.67s0-3.832-.492-5.67zm-14.281 9.712v-7.75l6.702 3.875-6.702 3.875z"/>
        </svg>
      ),
      link: '#'
    }
  ];

  const menuSections = [
    {
      title: 'About',
      links: ['About Us', 'Find store', 'Categories', 'Blogs']
    },
    {
      title: 'Partnership',
      links: ['About Us', 'Find store', 'Categories', 'Blogs']
    },
    {
      title: 'Information',
      links: ['Help Center', 'Money Refund', 'Shipping', 'Contact us']
    },
    {
      title: 'For users',
      links: ['Login', 'Register', 'Settings', 'My Orders']
    }
  ];

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 py-10 md:py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-8">
        
        {/* Column 1: Brand Info */}
        <div className="col-span-1 lg:col-span-2 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer select-none">
            <div className="w-10 h-10 bg-[#0D6EFD] rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#8CB7F5] hover:text-[#0D6EFD] cursor-pointer transition-colors duration-200 select-none">
              Brand
            </span>
          </div>
          <p className="text-[#505050] text-[15px] font-normal leading-6 max-w-67.5">
            Best information about the company gies here but now lorem ipsum is
          </p>
          <div className="flex items-center gap-2.5 mt-2">
            {socialIcons.map((social, index) => (
              <a
                key={index}
                href={social.link}
                className="w-8 h-8 bg-[#BDC3C7] hover:bg-[#0D6EFD] text-white rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Columns 2-5: Menu lists */}
        {menuSections.map((sec, index) => (
          <div key={index} className="flex flex-col items-start gap-3 col-span-1">
            <span className="text-[#1C1C1C] font-semibold text-base select-none">
              {sec.title}
            </span>
            <div className="flex flex-col gap-2">
              {sec.links.map((link, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-[#8B96A5] hover:text-[#0D6EFD] text-[15px] font-normal no-underline leading-5 transition-colors duration-150 block select-none"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* Column 6: App Download Badges */}
        <div className="flex flex-col items-start gap-4 col-span-1">
          <span className="text-[#1C1C1C] font-semibold text-base select-none">
            Get app
          </span>
          <div className="flex flex-row sm:flex-col gap-2.5 w-full sm:w-auto">
            {/* Apple App Store Button */}
            <a
              href="#"
              className="bg-black hover:bg-neutral-800 text-white rounded-md px-2.5 py-1.5 flex items-center gap-2 border border-neutral-700 w-31 h-10 select-none no-underline cursor-pointer transition-colors duration-200 shadow-xs"
            >
              <svg className="w-5 h-5 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.73-1.2 1.87-1.05 2.97 1.1.09 2.25-.56 3-1.41z"/>
              </svg>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[8px] font-normal tracking-wide text-neutral-400">Download on the</span>
                <span className="text-[12px] font-bold text-white mt-0.5">App Store</span>
              </div>
            </a>

            {/* Google Play Store Button */}
            <a
              href="#"
              className="bg-black hover:bg-neutral-800 text-white rounded-md px-2.5 py-1.5 flex items-center gap-2 border border-neutral-700 w-31 h-10 select-none no-underline cursor-pointer transition-colors duration-200 shadow-xs"
            >
              <svg className="w-5 h-5 text-white shrink-0" fill="currentColor" viewBox="0 0 16 16">
                <path d="M14.222 9.374c1.037-.61 1.037-2.137 0-2.748L11.528 5.04 8.32 8l3.207 2.96zm-3.595 2.116L7.583 8.68 1.03 14.73c.201 1.029 1.36 1.61 2.303 1.055zM1 13.396V2.603L6.846 8zM1.03 1.27l6.553 6.05 3.044-2.81L3.333.215C2.39-.341 1.231.24 1.03 1.27"/>
              </svg>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[8px] font-normal tracking-wide text-neutral-400">GET IT ON</span>
                <span className="text-[12px] font-bold text-white mt-0.5">Google Play</span>
              </div>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default TopFooter
