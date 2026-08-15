import { IoCallOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";

function Contact() {
  return (
    <div className="contact">
      <div className="container_1200 px-4 md:px-0">
        <div className="flex flex-col lg:flex-row mt-10 md:mt-[90px] mb-16 md:mb-[140px] gap-10 lg:gap-[61px] lg:items-center">
          {/* Левая колонка */}
          <div className="left w-full lg:w-[350px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 bg-red-700 rounded-full flex items-center justify-center">
                <IoCallOutline color="white" size={20} />
              </div>
              <h3 className="font-bold">Call To Us</h3>
            </div>
            <div className="mt-6">
              <h3>We are available 24/7, 7 days a week.</h3>
              <h3 className="mt-2 text-gray-700">Phone: +998 93 855 12 09</h3>
            </div>

            <hr className="w-full lg:w-[260px] mt-10" />

            <div className="mt-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 bg-red-700 rounded-full flex items-center justify-center">
                  <HiOutlineMail color="white" size={20} />
                </div>
                <h3 className="font-bold">Write To Us</h3>
              </div>
              <div className="mt-6">
                <h3>
                  Fill out our form and we will contact you within 24 hours.
                </h3>
                <h3 className="mt-3">Emails: customer@exclusive.com</h3>
                <h3 className="mt-2">Emails: support@exclusive.com</h3>
              </div>
            </div>
          </div>

          {/* Правая колонка / форма */}
          <div className="right w-full">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="bg-[#f5f5f5] w-full sm:w-1/3 h-[50px] px-5 text-[15px] outline-none"
              />
              <input
                type="number"
                placeholder="Your Phone *"
                className="bg-[#f5f5f5] w-full sm:w-1/3 h-[50px] px-5 text-[15px] outline-none"
              />
              <input
                type="text"
                placeholder="Your Email"
                className="bg-[#f5f5f5] w-full sm:w-1/3 h-[50px] px-5 text-[15px] outline-none"
              />
            </div>

            <div className="mt-6 md:mt-[32px]">
              <textarea
                placeholder="Your Message"
                className="bg-[#f5f5f5] w-full h-[150px] md:h-[207px] p-5 text-[15px] resize-none outline-none"
              ></textarea>
            </div>

            <div className="flex justify-center sm:justify-end mt-3">
              <button className="bg-red-600 text-white py-3 px-10 sm:px-20 rounded-2xl w-full sm:w-auto cursor-pointer">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
