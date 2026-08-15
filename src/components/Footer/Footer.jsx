import { 
  RiSendPlane2Line, 
  RiFacebookLine, 
  RiTwitterLine, 
  RiInstagramLine, 
  RiLinkedinLine 
} from 'react-icons/ri';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 sm:pt-20 pb-6 font-sans">
      <div className="container_1200 mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 sm:gap-8 mb-12 sm:mb-16 text-center sm:text-left items-center sm:items-start">
          
          <div className="space-y-4 flex flex-col items-center sm:items-start">
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide">Exclusive</h2>
            <h3 className="text-lg sm:text-xl font-medium">Subscribe</h3>
            <p className="text-sm text-gray-300">Get 10% off your first order</p>
            <div className="relative w-full max-w-xs">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-black border border-white rounded py-3 pl-4 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-300 text-center sm:text-left"
              />
              <button 
                type="submit" 
                aria-label="Subscribe" 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
              >
                <RiSendPlane2Line className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-4 text-sm flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-medium">Support</h3>
            <p className="leading-relaxed text-gray-300">111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
            <p><a href="mailto:exclusive@gmail.com" className="hover:underline text-gray-300">exclusive@gmail.com</a></p>
            <p><a href="tel:+88015888889999" className="hover:underline text-gray-300">+88015-88888-9999</a></p>
          </div>

          <div className="space-y-3 text-sm flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-medium mb-1 sm:mb-4">Account</h3>
            <a href="#" className="hover:underline text-gray-300">My Account</a>
            <a href="#" className="hover:underline text-gray-300">Login / Register</a>
            <a href="#" className="hover:underline text-gray-300">Cart</a>
            <a href="#" className="hover:underline text-gray-300">Wishlist</a>
            <a href="#" className="hover:underline text-gray-300">Shop</a>
          </div>

          <div className="space-y-3 text-sm flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-medium mb-1 sm:mb-4">Quick Link</h3>
            <a href="#" className="hover:underline text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:underline text-gray-300">Terms Of Use</a>
            <a href="#" className="hover:underline text-gray-300">FAQ</a>
            <a href="#" className="hover:underline text-gray-300">Contact</a>
          </div>

          <div className="space-y-3 sm:col-span-2 md:col-span-1 flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-medium mb-1 sm:mb-4">Download App</h3>
            <p className="text-[12px] text-gray-400 font-medium">Save $3 with App New User Only</p>
            
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded shrink-0">
                <img 
                  src="/public/imgs/Qrcode.png" 
                  alt="QR Code" 
                  className="w-16 h-16 sm:w-20 sm:h-20" 
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <a href="#">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                    alt="Google Play" 
                    className="h-7 sm:h-8 border border-white/20 rounded" 
                  />
                </a>
                <a href="#">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                    alt="App Store" 
                    className="h-7 sm:h-8 border border-white/20 rounded" 
                  />
                </a>
              </div>
            </div>

            <div className="flex gap-6 pt-3 text-white justify-center sm:justify-start">
              <a href="#" className="hover:text-gray-400" aria-label="Facebook">
                <RiFacebookLine className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-gray-400" aria-label="Twitter">
                <RiTwitterLine className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-gray-400" aria-label="Instagram">
                <RiInstagramLine className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-gray-400" aria-label="LinkedIn">
                <RiLinkedinLine className="w-6 h-6" />
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10 pt-4 text-center text-xs sm:text-sm text-gray-500 flex items-center justify-center gap-1 px-4">
        <span className="text-base">&copy;</span> Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}