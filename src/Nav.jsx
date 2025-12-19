import React, { useState } from 'react'
import StarbucksLogo from './Starbuckslogo'

const Nav = () => {
  const [open, setOpen] = useState(false)
  const hover1 = 'hover:text-green-700 cursor-pointer'

  return (
    <nav className="shadow-md">
      <div className="px-6 py-4 flex items-center justify-between max-w-[1450px] mx-auto">

        {/* Logo */}
        <StarbucksLogo />

        {/* Desktop Menu */}
        <div className="hidden md:flex w-full items-center">
          <ul className="px-7 flex space-x-10 font-bold">
            <li className={hover1}>HOME</li>
            <li className={hover1}>REWARDS</li>
            <li className={hover1}>GIFT CARDS</li>
          </ul>

          <div className="ml-auto flex space-x-5 items-center text-sm font-bold">
            <a className={hover1}>Find a store</a>
            <button className="px-4 py-1 rounded-3xl border">Sign in</button>
            <button className="px-4 py-1 rounded-3xl border bg-black text-white">
              Join now
            </button>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-4 font-bold">
          <ul className="space-y-3">
            <li className={hover1}>HOME</li>
            <li className={hover1}>REWARDS</li>
            <li className={hover1}>GIFT CARDS</li>
          </ul>

          <div className="flex flex-col space-y-3 text-sm">
            <a className={hover1}>Find a store</a>
            <button className="py-2 rounded-3xl border">Sign in</button>
            <button className="py-2 rounded-3xl border bg-black text-white">
              Join now
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Nav

