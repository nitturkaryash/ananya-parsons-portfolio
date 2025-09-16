import { BentoCell, BentoGrid, ContainerScale, ContainerScroll } from "@/components/hero-gallery-scroll-animation"

// Bento Grid Cell Components
const PhraseComponent = () => (
  <div className="bg-[#161616] p-8 h-full flex flex-col justify-between relative rounded-[42px] transform-gpu">
    {/* Star SVG positioned in top right */}
    <div className="absolute top-8 right-8 w-[59px] h-[55px]">
      <svg width="59" height="55" viewBox="0 0 59 55" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1_30)">
          <path d="M38.8068 13.0607C41.2224 8.99842 43.6184 4.85956 43.6474 4.80923C43.8203 4.4963 43.8524 4.14033 43.7381 3.80479C43.6231 3.46997 43.3758 3.19643 43.0401 3.03522C42.3476 2.70187 41.4939 2.95644 41.1324 3.61075C41.1105 3.65306 38.8803 7.87216 36.7292 12.0613C32.1352 21.0072 32.2361 21.0554 32.8926 21.3712C33.0006 21.423 33.0929 21.4675 33.1962 21.4675C33.719 21.4675 34.4975 20.3106 38.8076 13.0607H38.8068Z" fill="#AA6829"/>
          <path d="M29.815 10.6572C29.7274 6.01354 29.5826 1.31155 29.5811 1.25465C29.5631 0.903789 29.4003 0.579917 29.1209 0.342848C28.8416 0.106508 28.4879 -0.0182267 28.1037 0.00219769C27.3259 0.0364815 26.7226 0.65432 26.7593 1.3896C26.7625 1.43628 27.095 6.12952 27.4793 10.76C28.2539 20.1078 28.3979 20.6141 29.0349 20.6141C29.0716 20.6141 29.11 20.6126 29.1507 20.6104C29.8886 20.5776 30.002 20.5732 29.8158 10.6564L29.815 10.6572Z" fill="#AA6829"/>
          <path d="M18.7708 13.9455C23.6982 20.6498 24.6529 21.8213 25.1787 21.8213C25.2945 21.8213 25.3892 21.7644 25.5019 21.6973C26.1232 21.3253 26.2194 21.2676 20.7388 12.7667C18.1722 8.78615 15.525 4.78224 15.4929 4.73337C15.0719 4.12209 14.197 3.94484 13.5413 4.33655C13.2236 4.52693 13.0053 4.82017 12.9247 5.16447C12.8441 5.50803 12.9122 5.86035 13.1219 6.16453C13.1501 6.20319 15.9553 10.1137 18.7708 13.9448V13.9455Z" fill="#AA6829"/>
          <path d="M3.8727 16.6576C3.91808 16.678 8.44409 18.7569 12.938 20.7621C19.7896 23.82 21.7756 24.6464 22.4744 24.6464C22.7545 24.6464 22.8281 24.5137 22.9251 24.3386C23.2639 23.7266 23.3156 23.6325 14.01 18.8247C9.65227 16.5729 5.21235 14.3394 5.15835 14.3124C4.82188 14.1512 4.43923 14.1213 4.08006 14.2285C3.72089 14.3357 3.42745 14.567 3.2553 14.8792C2.89848 15.5247 3.17079 16.3206 3.8727 16.6576Z" fill="#AA6829"/>
          <path d="M22.1097 27.8268C22.0745 27.1389 22.069 27.0332 11.4317 27.2068C6.45028 27.2885 1.40626 27.4234 1.34522 27.4249C0.567413 27.4592 -0.0358973 28.077 0.00166292 28.8021C0.0196605 29.1529 0.182421 29.4768 0.461775 29.7139C0.723131 29.9356 1.05726 30.056 1.41721 30.056C1.44147 30.056 1.46573 30.056 1.49077 30.0545C1.54085 30.0516 6.57548 29.7416 11.5428 29.3842C22.1504 28.6204 22.145 28.5147 22.1105 27.8261L22.1097 27.8268Z" fill="#AA6829"/>
          <path d="M23.2756 31.2274C22.8773 30.6483 22.8179 30.5578 13.6954 35.6676C9.42532 38.0601 5.13015 40.5278 5.07773 40.5577C4.76003 40.7481 4.54093 41.0414 4.46033 41.3849C4.37973 41.7292 4.44781 42.0815 4.65204 42.377C4.85628 42.6731 5.17084 42.8774 5.54019 42.9525C5.64035 42.9729 5.74207 42.9831 5.84223 42.9831C6.11063 42.9831 6.37512 42.9109 6.613 42.7687C6.65447 42.7424 10.8487 40.1274 14.9584 37.5028C23.735 31.8971 23.6739 31.8081 23.2748 31.2282L23.2756 31.2274Z" fill="#AA6829"/>
          <path d="M26.1083 33.6295C25.4541 33.3137 25.3532 33.2626 20.1933 41.9393C17.7777 46.0016 15.3817 50.1412 15.3528 50.1908C15.1798 50.5037 15.1478 50.8604 15.2628 51.1952C15.3778 51.5308 15.6251 51.8036 15.9608 51.9648C16.1674 52.064 16.3872 52.1107 16.6048 52.1107C17.1181 52.1107 17.615 51.8488 17.8693 51.3893C17.8912 51.3469 20.1213 47.1279 22.2725 42.9387C26.8665 33.9928 26.7656 33.9446 26.1091 33.6288L26.1083 33.6295Z" fill="#AA6829"/>
          <path d="M29.8502 34.3896C29.1123 34.4224 28.9989 34.4268 29.1851 44.3436C29.2728 48.9872 29.4175 53.6892 29.4191 53.7461C29.4551 54.45 30.0803 55.0007 30.8292 55C30.8519 55 30.8738 55 30.8965 54.9986C31.6743 54.9643 32.2776 54.3464 32.24 53.6112C32.2369 53.5645 31.9043 48.8712 31.5201 44.2407C30.7008 34.3524 30.5905 34.3553 29.8495 34.3896H29.8502Z" fill="#AA6829"/>
          <path d="M40.2294 41.0553C34.2166 32.8753 34.1212 32.9307 33.4983 33.3035C32.877 33.6755 32.7807 33.7331 38.2614 42.234C40.828 46.2146 43.4752 50.2185 43.5073 50.2667C43.7765 50.6584 44.2327 50.8721 44.6983 50.8721C44.9588 50.8721 45.2233 50.805 45.4596 50.6635C46.1146 50.271 46.3055 49.4555 45.8791 48.8355C45.8509 48.7968 43.0464 44.8863 40.2302 41.0553H40.2294Z" fill="#AA6829"/>
          <path d="M55.1282 38.3432C55.0828 38.3228 50.5568 36.2438 46.0629 34.2386C36.4686 29.9568 36.4139 30.0494 36.0758 30.6621C35.737 31.2742 35.6853 31.3682 44.9901 36.176C49.3479 38.4278 53.7878 40.6614 53.8418 40.6883C54.0452 40.7861 54.2659 40.8357 54.4881 40.8357C54.6329 40.8357 54.7777 40.8145 54.9193 40.7722C55.2792 40.665 55.5719 40.4345 55.7448 40.1216C56.1017 39.476 55.8293 38.6802 55.1274 38.3432H55.1282Z" fill="#AA6829"/>
          <path d="M57.5102 24.9455C57.4601 24.9484 52.4255 25.2584 47.4581 25.6159C36.8505 26.3796 36.856 26.4854 36.8904 27.174C36.9155 27.6758 36.9249 27.8677 41.0494 27.8677C42.5832 27.8677 44.6857 27.8414 47.5685 27.794C52.5499 27.7123 57.5939 27.5773 57.655 27.5759C58.4328 27.5416 59.0361 26.9238 58.9993 26.1987C58.9625 25.4736 58.3005 24.9076 57.511 24.9462L57.5102 24.9455Z" fill="#AA6829"/>
          <path d="M35.7253 23.7733C35.8294 23.925 35.9107 24.0432 36.1385 24.0432C36.7778 24.0432 38.5744 23.1044 45.3055 19.3339C49.5756 16.9413 53.8716 14.4736 53.9232 14.4437C54.5789 14.0512 54.7691 13.235 54.3489 12.6245C54.1447 12.3283 53.8301 12.1241 53.4607 12.0489C53.093 11.9738 52.7142 12.0373 52.3879 12.2327C52.3465 12.259 48.1515 14.8733 44.0417 17.4986C35.2652 23.1044 35.3262 23.1941 35.7261 23.7733H35.7253Z" fill="#AA6829"/>
        </g>
        <defs>
          <clipPath id="clip0_1_30">
            <rect width="59" height="55" fill="white"/>
          </clipPath>
        </defs>
      </svg>
    </div>
    
    {/* Main text content */}
    <div className="flex-1 flex flex-col justify-center pr-20">
      <h1 className="text-[55px] leading-[66px] font-medium text-white font-['Figtree']">
        <span className="font-medium">Designing</span>
        <br />
        <span className="text-[#B7EA01] font-bold">clarity, behavior,</span>
        <br />
        <span className="text-[#B7EA01] font-bold">and</span> systems <span className="text-[#B7EA01] font-bold">with</span>
        <br />
        <span className="font-bold italic">intent.</span>
      </h1>
    </div>
  </div>
)

const CaseStudiesComponent = () => (
  <div className="bg-zinc-900/90 p-6 h-full flex flex-col">
    <h2 className="text-2xl font-medium text-white mb-4">Case Studies</h2>
    <div className="grid gap-3">
      <div className="bg-zinc-800/50 p-3 rounded-lg">
        <h3 className="text-white">Project 1</h3>
        <p className="text-sm text-zinc-400">UX/UI Design</p>
      </div>
      <div className="bg-zinc-800/50 p-3 rounded-lg">
        <h3 className="text-white">Project 2</h3>
        <p className="text-sm text-zinc-400">Product Design</p>
      </div>
    </div>
  </div>
)

const AboutComponent = () => (
  <div className="bg-zinc-900/80 p-6 h-[400px] flex flex-col justify-between">
    <h2 className="text-2xl font-medium text-white">About Me</h2>
    <p className="text-zinc-400 mt-2">Strategic designer focused on creating impactful digital experiences</p>
  </div>
)

const ResumeComponent = () => (
  <div className="bg-zinc-900/70 p-6 h-[200px] flex flex-col justify-between">
    <h2 className="text-2xl font-medium text-white">Resume</h2>
    <div className="text-zinc-400">View my experience →</div>
  </div>
)

const ArchivesComponent = () => (
  <div className="bg-zinc-900/60 p-6 h-full flex flex-col">
    <h2 className="text-2xl font-medium text-white mb-4">Archives</h2>
    <div className="text-zinc-400">Explore past works →</div>
  </div>
)

const LetsTalkComponent = () => (
  <div className="bg-zinc-900/50 p-6 h-[200px] flex flex-col justify-between">
    <h2 className="text-2xl font-medium text-white">Let's Talk</h2>
    <div className="text-zinc-400">Get in touch →</div>
  </div>
)

const COMPONENTS = [
  PhraseComponent,
  CaseStudiesComponent,
  AboutComponent,
  ResumeComponent,
  ArchivesComponent,
  LetsTalkComponent,
]

const HeroDemo1 = () => {
  return (
    <div className="pt-20">
      <ContainerScroll className="h-[350vh]">
        <BentoGrid className="sticky left-0 top-0 z-0 h-screen w-full p-8 pt-30">
          {COMPONENTS.map((Component, index) => (
            <BentoCell
              key={index}
              className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform-gpu"
            >
              <Component />
            </BentoCell>
          ))}
      </BentoGrid>

      <ContainerScale className="relative z-10 text-center">
       <img
              className="size-full object-contain object-center"
              src="/assets/Frame 25.png"
              alt=""
            />
      </ContainerScale>
    </ContainerScroll>
     </div>
  )
}

export { HeroDemo1 }
