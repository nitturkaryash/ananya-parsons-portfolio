import { BentoCell, BentoGrid, ContainerScale, ContainerScroll } from "@/components/hero-gallery-scroll-animation"



const IMAGES = [
  "/assets/Phrase.png",
  "/assets/Case Studies.png",
  "/assets/about.png",
  "/assets/Resume.png",
  "/assets/Archives.png",
  "/assets/lets talk.png",
]
const HeroDemo1 = () => {
  
  return (
    // <div className="pt-20">

   
    <ContainerScroll className="h-[350vh] ">
      <BentoGrid className="sticky left-0 top-0 z-0 h-screen w-full p-4 pt-30 grid-container">
        {IMAGES.map((imageUrl, index) => (
          <BentoCell
            key={index}
            className="overflow-hidden rounded-xl shadow-xl"
          >
            <img
              className="w-full h-full object-contain object-center"
              src={imageUrl}
              alt=""
            />
          </BentoCell>
        ))}
      </BentoGrid>

      <ContainerScale className="relative z-10 text-center">
       <img
              className="w-[500px] h-auto object-contain" // You can adjust 500px to any size you want
              src="/assets/Frame 25.png"
              alt=""
            />
      </ContainerScale>
    </ContainerScroll>
    //  </div>
  )
}

export { HeroDemo1 }
