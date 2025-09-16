


const Header = () => {
  return (
    <header className="fixed top-0 w-5xl z-50 ">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Title */}
          <div className="flex flex-col">
            <h1 className="text-lg md:text-2xl text-white font-medium tracking-wider">
              ananya<span className=" text-lime-300">.</span>
            </h1>
            <p className="text-[13px] text-zinc-100 font-light tracking-wide mt-0.5">
              Strategic, Human-Centered Designer
            </p>
          </div>
          {/* middle content */}
          <div className="flex items-center space-x-12 border border-zinc-500 p-1 rounded-full">
            <img src="/assets/nav-button1.png" className="w-[22px] h-auto" alt="" />
            <img src="/assets/nav-button2.png" className="w-[23px] h-auto" alt="" />
          </div>
    
          {/* Right side content */}
          <div className="flex items-center">
            {/* Icons */}
            <div className="flex items-center space-x-6 mr-8">
                <img 
                  src="/assets/Download.png" 
                  alt="Download icon" 
                  className="w-[18px] h-[18px] opacity-70 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                />
                <img 
                  src="/assets/Vector.png" 
                  alt="Paper plane icon" 
                  className="w-[18px] h-[18px] opacity-70 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                />
            </div>
            {/* Time */}
            <div className="text-[13px] text-zinc-100 font-light tracking-wide hidden md:block">
              {new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                timeZone: 'America/New_York',
                hour12: true
              })} ET
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
