import { Link } from "react-router-dom";

function Carts() {
  return (
    <>
      <div className="container_1200 mx-auto px-4 py-6 md:py-10 font-sans text-black">
        <div className="text-sm text-gray-400 mb-6 md:mb-10">
          <span>Home</span> /{" "}
          <span className="text-black font-medium">Cart</span>
        </div>

        {/* Table header — hidden on mobile, cards speak for themselves there */}
        <div className="hidden md:grid bg-white rounded shadow-sm border border-gray-100 px-10 py-6 mb-6 grid-cols-4 items-center text-sm font-normal">
          <div>Product</div>
          <div className="text-center">Price</div>
          <div className="text-center">Quantity</div>
          <div className="text-right">Subtotal</div>
        </div>

        <div className="space-y-4 md:space-y-6 mb-6">
          {/* --- Cart item 1 --- */}
          <div className="bg-white rounded shadow-sm border border-gray-100 px-5 py-5 md:px-10 md:py-6 flex flex-col gap-4 md:grid md:grid-cols-4 md:items-center md:gap-0">
            <div className="flex items-center justify-between md:justify-start md:space-x-5">
              <div className="flex items-center space-x-4">
                <div className="relative shrink-0">
                  <span className="absolute -top-2 -left-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs cursor-pointer">
                    ✕
                  </span>
                  <img
                    src="/public/imgs/Tv.png"
                    alt="LCD Monitor"
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <span className="text-sm font-medium">LCD Monitor</span>
              </div>
              <span className="text-sm text-gray-500 md:hidden">$650</span>
            </div>

            {/* Desktop-only price column */}
            <div className="hidden md:block text-center text-sm">$650</div>

            <div className="flex items-center justify-between md:justify-center">
              <span className="text-xs text-gray-400 md:hidden">Quantity</span>
              <input
                type="number"
                defaultValue="01"
                className="w-16 h-11 border border-gray-300 rounded text-center text-sm focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between md:block md:text-right pt-2 border-t border-gray-100 md:pt-0 md:border-0">
              <span className="text-xs text-gray-400 md:hidden">Subtotal</span>
              <span className="text-sm font-medium md:font-normal">$650</span>
            </div>
          </div>

          {/* --- Cart item 2 --- */}
          <div className="bg-white rounded shadow-sm border border-gray-100 px-5 py-5 md:px-10 md:py-6 flex flex-col gap-4 md:grid md:grid-cols-4 md:items-center md:gap-0">
            <div className="flex items-center justify-between md:justify-start md:space-x-5">
              <div className="flex items-center space-x-4">
                <img
                  src="/public/imgs/Game.png"
                  alt="H1 Gamepad"
                  className="w-12 h-12 object-contain"
                />
                <span className="text-sm font-medium">H1 Gamepad</span>
              </div>
              <span className="text-sm text-gray-500 md:hidden">$550</span>
            </div>

            <div className="hidden md:block text-center text-sm">$550</div>

            <div className="flex items-center justify-between md:justify-center">
              <span className="text-xs text-gray-400 md:hidden">Quantity</span>
              <input
                type="number"
                defaultValue="02"
                className="w-16 h-11 border border-gray-300 rounded text-center text-sm focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between md:block md:text-right pt-2 border-t border-gray-100 md:pt-0 md:border-0">
              <span className="text-xs text-gray-400 md:hidden">Subtotal</span>
              <span className="text-sm font-medium md:font-normal">$1100</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-between md:items-center md:gap-0 mb-10 md:mb-20">
          <button className="w-full md:w-auto px-6 md:px-12 py-3.5 md:py-4 border border-gray-400 rounded text-sm font-medium hover:bg-gray-50 transition cursor-pointer">
            Return To Shop
          </button>
          <button className="w-full md:w-auto px-6 md:px-12 py-3.5 md:py-4 border border-gray-400 rounded text-sm font-medium hover:bg-gray-50 transition cursor-pointer">
            Update Cart
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-0 md:flex-wrap md:mt-5">
          <div className="flex flex-col sm:flex-row gap-3 sm:space-x-4">
            <input
              type="text"
              placeholder="Coupon Code"
              className="w-full sm:w-72 px-6 py-3.5 md:py-4 border border-black rounded text-sm focus:outline-none"
            />
            <button className="px-6 sm:px-12 py-3.5 md:py-4 bg-[#DB4444] text-white rounded text-sm font-medium hover:bg-red-600 transition cursor-pointer">
              Apply Coupon
            </button>
          </div>

          <div className="w-full md:w-md border border-black rounded px-6 py-6 md:py-8">
            <h3 className="text-lg md:text-xl font-medium mb-6">Cart Total</h3>

            <div className="flex justify-between items-center text-sm pb-4 border-b border-gray-300">
              <span>Subtotal:</span>
              <span>$1750</span>
            </div>

            <div className="flex justify-between items-center text-sm py-4 border-b border-gray-300">
              <span>Shipping:</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between items-center text-sm py-4 mb-4">
              <span>Total:</span>
              <span>$1750</span>
            </div>

            <div className="text-center">
              <Link
                to={"/checkout"}
                className="block md:inline-block w-full md:w-auto px-12 py-3.5 md:py-4 bg-[#DB4444] text-white rounded text-sm font-medium hover:bg-red-600 transition cursor-pointer"
              >
                Procees to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Carts;