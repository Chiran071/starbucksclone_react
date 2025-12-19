import React from 'react'
import Nav from './Nav'

const App = () => {

  const sectionStyle =
    "flex flex-wrap items-stretch justify-center max-w-[1450px] mx-auto"

  return (
    <div>
      <Nav />

      <main className="flex flex-col space-y-6">

        {/* Top Banner */}
        <div className="bg-[#32462f] w-full py-6">
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-[1450px] mx-auto px-4">
            <p className="text-white font-semibold text-center text-sm md:text-base">
              It's a great day for coffee
            </p>
            <button className="border-2 border-white px-4 py-2 text-white rounded-3xl hover:bg-green-600 transition">
              Start an order
            </button>
          </div>
        </div>

        {/* Section 1 */}
        <div className={sectionStyle}>
          <img
            src="./image1.png"
            className="w-full md:w-1/2 object-cover"
            alt=""
          />

          <div className="bg-[#9e0025] p-6 flex flex-col gap-4 justify-center items-center text-white w-full md:w-1/2 text-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Bring on the merry
            </p>
            <p className="text-lg md:text-2xl">
              Festive flavors of spiced gingerbread, rich caramel and sweet
              peppermint are here to make every moment merrier.
            </p>
            <button className="border-2 border-white px-4 py-2 rounded-3xl hover:bg-green-600 transition">
              Order a seasonal treat
            </button>
          </div>
        </div>

        {/* Section 2 */}
        <div className={sectionStyle}>
          <div className="bg-[#9e0025] p-6 flex flex-col gap-4 justify-center items-center text-white w-full md:w-1/2 text-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Our Roller Rabbit collection is here
            </p>
            <p className="text-lg md:text-2xl">
              Grab the whimsical, limited-edition drinkware and Starbucks Card at
              your local coffeehouse. While supplies last.
            </p>
            <button className="border-2 border-white px-4 py-2 rounded-3xl hover:bg-green-600 transition">
              Learn more
            </button>
          </div>

          <img
            src="./image2.png"
            className="w-full md:w-1/2 object-cover"
            alt=""
          />
        </div>

        {/* Section 3 */}
        <div className={sectionStyle}>
          <img
            src="./image3.png"
            className="w-full md:w-1/2 object-cover"
            alt=""
          />

          <div className="bg-[#006241] p-6 flex flex-col gap-4 justify-center items-center text-white w-full md:w-1/2 text-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Send holiday joy
            </p>
            <p className="text-lg md:text-2xl">
              Share the gift of coffee, festive treats and more with a Starbucks
              Card. Perfect for anyone on your list.
            </p>
            <button className="border-2 border-white px-4 py-2 rounded-3xl hover:bg-green-600 transition">
              Send an eGift
            </button>
          </div>
        </div>

        {/* Section 4 */}
        <div className={sectionStyle}>
          <div className="bg-[#006241] p-6 flex flex-col gap-4 justify-center items-center text-white w-full md:w-1/2 text-center">
            <p className="text-2xl md:text-3xl font-semibold">
              A little bite, a lot of good
            </p>
            <p className="text-lg md:text-2xl">
              For every purchase of Crispy Grilled Cheese on Sourdough at
              participating locations, we'll donate the value of two school
              meals* to support programs that feed kids.
            </p>
            <button className="border-2 border-white px-4 py-2 rounded-3xl hover:bg-green-600 transition">
              Order now
            </button>
          </div>

          <img
            src="./image4.png"
            className="w-full md:w-1/2 object-cover"
            alt=""
          />
        </div>

        {/* Section 5 */}
        <div className={sectionStyle}>
          <img
            src="./image5.png"
            className="w-full md:w-1/2 object-cover"
            alt=""
          />

          <div className="bg-[#006241] p-6 flex flex-col gap-4 justify-center items-center text-white w-full md:w-1/2 text-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Your free cup of cheer
            </p>
            <p className="text-lg md:text-2xl">
              Celebrate the season with a free handcrafted drink with purchase.
              It’s our gift to you during your first week as a Starbucks®
              Rewards member.
            </p>
            <button className="border-2 border-white px-4 py-2 rounded-3xl hover:bg-green-600 transition">
              Join now
            </button>
          </div>
        </div>

      </main>
    </div>
  )
}

export default App
