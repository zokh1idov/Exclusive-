import OurStory from "../../../../src/assets/About-img/OurStory-img/Side Image.png";

function About_OurStory() {
  return (
    <div>
      <div className="OurStory">
        <div className="container_1200 mt-10 md:mt-[80px]">
          <div className="flex gap-3 px-4">
            <a href="">Home</a>
            <span>/</span>
            <a href="">About</a>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-30 mt-8 lg:mt-[42px] px-4 lg:px-5">
            <div className="left w-full lg:w-[550px] order-2 lg:order-1">
              <div className="w-full lg:w-[470px] mx-auto lg:mx-0">
                <h1 className="text-[28px] sm:text-[36px] lg:text-[45px] text-black font-bold">
                  Our Story
                </h1>
                <p className="text-[15px] lg:text-[16px] text-black mt-5">
                  Launced in 2015, Exclusive is South Asia’s premier online
                  shopping makterplace with an active presense in Bangladesh.
                  Supported by wide range of tailored marketing, data and
                  service solutions, Exclusive has 10,500 sallers and 300 brands
                  and serves 3 millioons customers across the region.
                </p>
                <p className="text-[15px] lg:text-[16px] text-black mt-5">
                  Exclusive has more than 1 Million products to offer, growing
                  at a very fast. Exclusive offers a diverse assotment in
                  categories ranging from consumer.
                </p>
              </div>
            </div>

            <div className="right w-full lg:w-[550px] order-1 lg:order-2">
              <img src={OurStory} alt="" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About_OurStory;
