import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Thank you message */}
        <h2 className="text-lg font-normal">Thank You for visiting!</h2>

        {/* Contact message */}
        <p className="text-gray-400 max-w-3xl">
          Please contact me if you'd like to share feedback, explore internship
          opportunities or just want to talk design futures. Always happy to
          connect.
        </p>

        {/* Social Links */}
        <div className="flex gap-2 items-center">
          <Button
            variant="link"
            className="text-[#ffffff] hover:text-[#d4ff4d] p-0"
            asChild
          >
            <a
              href="mailto:your.email@example.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#ffffff]">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
           
          </Button>
          <Button
            variant="link"
            className="text-[#ffffff] hover:text-[#d4ff4d] p-0"
            asChild
          >
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#ffffff]">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </Button>
          <Button
            variant="link"
            className="text-[#ffffff] hover:text-[#d4ff4d] p-0"
            asChild
          >
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#ffffff]">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </Button>
        </div>

        {/* Copyright */}
        <div className="flex justify-end">
          <div className="text-sm text-gray-500">
            ©{new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
