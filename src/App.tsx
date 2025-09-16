
import './App.css'
import {HeroDemo1} from './components/Hero'
import Header from "./components/Header"
import Quote from './components/Quote'
import Footer from './components/Footer'




function App() {
  return (
    <>  
    <div className="relative z-10 px-60">
      <Header /> 
    </div>
      <main className="relative bg-black min-h-screen w-full bg-[url('/background.png')] bg-contain bg-no-repeat bg-center bg-fixed ">
        
        <div className="relative z-10 px-60 ">
          <HeroDemo1 />
        </div>
      </main>
      <div>
        <Quote />
      </div>
      <Footer />
    </>
  )
}

export default App
