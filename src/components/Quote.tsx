
import { Button } from './ui/button'

const Quote = () => {
  return (
    <div className="relative min-h-screen w-full bg-black text-white flex items-center justify-center px-4">
      <div className="px-60 mx-auto  gap-10">
        {/* Quote Container */}
        <div className="relative">
          {/* Large Quote Mark */}
          <div className="absolute -right-3 text-white font-serif ">
            <img src="/assets/‘.png" alt="" />
          </div>
          
          {/* Quote Text */}
          <h1 className="text-3xl lg:text-4xl leading-tight mb-8 mr-50">
            <span className="block whitespace-nowrap">Ananya listens deeply, connects the dots fast, and</span>
            <span className="block whitespace-nowrap">frames complexity with clarity. She shows up with</span>
            <span className="block whitespace-nowrap">rigor, reflection, and a systems-level lens that</span>
            <span className="block whitespace-nowrap">elevates every conversation.</span>
          </h1>

          {/* Author Info */}
          <div className="flex items-center gap-2 text-lg opacity-80">
            <span className="text-[#CD9C49]">— Professor of Strategic Design,</span>
            <span className="italic text-[#856227]">Parsons School of Design</span>
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center gap-3 mt-12">
            <div className="h-2 w-2 rounded-full bg-[#C1FF00]"></div>
            <div className="h-2 w-2 rounded-full bg-gray-600"></div>
            <div className="h-2 w-2 rounded-full bg-gray-600"></div>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute right-0 bottom-0 flex gap-4">
            <Button variant="ghost" className="rounded-full p-3 hover:bg-gray-800">
              <img src="/assets/arrow1.png" alt="" />
            </Button>
            <Button variant="ghost" className="rounded-full p-3 hover:bg-gray-800">
              <img src="/assets/arrow2.png" alt="" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quote