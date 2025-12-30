import { Link } from 'react-router-dom';
import { IoIosArrowRoundForward } from "react-icons/io";
import React, { useState } from 'react';
import mask from "./assets/mask_group.png";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import team from "./assets/team.png";
import maskone from "./assets/mask_group_one.png";

import './App.css';


const App = () => {
  const [open, setopen] = useState(false)
  return (
    <div className="overflow-x-hidden overflow-y-hidden">

      {/* NAVBAR */}
      <nav className='p-6 flex items-center relative'>
        <div className='absolute left-5'>
          <img src="/S&C.png" alt="Logo" className='w-[94px] h-[35px]' />
        </div>

        {/* Desktop Links */}
        <ul className='hidden md:flex items-center mx-auto gap-x-6 text-[#00234C]'>
          <Link><li>Home</li></Link>
          <Link><li>Bona Flds</li></Link>
          <Link><li>Advisory</li></Link>
          <Link><li>Blog</li></Link>
        </ul>

        <Link>
          <button className='hidden md:flex border border-[#00234C] rounded-2xl w-30 p-1 text-[#00234C]'>
            Contact Us <IoIosArrowRoundForward className='w-6 h-6' />
          </button>
        </Link>

        {/* Mobile Links */}
        <div className="md:hidden absolute top-1/2 right-6 transform -translate-y-1/2 flex gap-3 overflow-hidden">
          <Link>
            <button className="border border-[#00234C] rounded-2xl px-4 py-1 text-[#00234C] flex items-center gap-1">
              Contact Us <IoIosArrowRoundForward className="w-6 h-6" />
            </button>
          </Link>

          <button onClick={() => setopen(!open)} className="text-[#00234C] text-2xl">
            {open ? <RxCross2 /> : <RxHamburgerMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden md:hidden fixed top-12 right-0 h-35 p-4 items-center text-center w-[50%] bg-red-800 text-black flex-col gap-6 transition-transform duration-300 ease-in-out z-40 ${open ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <ul className='mx-auto gap-x-6 text-[#00234C]'>
            <Link><li>Home</li></Link>
            <Link><li>Bona Flds</li></Link>
            <Link><li>Advisory</li></Link>
            <Link><li>Blog</li></Link>
          </ul>
        </div>
      </nav>

      {/* FIRST PAGE */}
      <div
        className="mx-6 w-[calc(100%-48px)] h-[558px] bg-cover bg-center relative mb-12"
        style={{ backgroundImage: `url(${mask})` }}>

        <div className="p-5 md:p-16 sm:p-10 ">
          <p className="font-outfit text-[24px] leading-8 md:text-[60px] md:leading-[70px] text-white">
            We work with <span className="md:font-bold sm:font-medium">executives</span> <br />
            and <span className="md:font-bold sm:font-medium">founders</span> who need <br /> breakthroughs.
          </p>

          <p className="text-white pt-5 text-xs sm:text-sm md:text-base">
            We are a team of SaaS leaders who shape product innovation, drive sustainable <br className="hidden md:block" />
            growth, and transform products into success machines.
          </p>

          <div className="flex flex-col md:flex-row gap-2.5 pt-4">
            <button className="w-full md:w-[172px] h-[54px] px-[25px] py-[15px] rounded-[60px] border border-black bg-linear-to-r from-[#00C3FC] to-[#017CFC] text-white">
              Button
            </button>

            <button className="w-full md:w-[172px] h-[54px] px-[25px] py-[15px] rounded-[60px] border border-white text-white">
              Learn More
            </button>
          </div>
        </div>
      </div>



      {/* SECOND PAGE */}
      <div className='p-0 md:p-6 relative '>
        <div className='items-center text-center text-[#00234C] px-4'>
          {/* Headings   */}
          <div className='flex flex-col gap-3 md:gap-5'>
            <p className="outfit text-2xl sm:text-3xl md:text-[50px] lg:text-[52px] md:font-medium leading-8 sm:leading-[38px] md:leading-[70px]">
              Embedded, Hands on Advisory &{" "}
              <span className="font-bold text-3xl sm:text-4xl md:text-[50px]">
                Product Studio
              </span>
            </p>

            <p className="outfit text-[#676A6D] text-sm sm:text-base md:text-base leading-6 sm:leading-7 md:leading-8 lg:leading-[26px] mb-0">
              You could say our model is the anti-consulting. Our Advisory services
              accelerate SaaS development while our
              <br className="hidden lg:block" />
              exclusive Product Studio brings innovative solutions to market.
            </p>

          </div>
        </div>

        {/* Card and img layout for sm , md ,lg */}

        <div className="lg:hidden p-2">

          {/* Card 1 card 2==== SM layout (vertical) | MD layout (grid 2x2) ==== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Card 1 */}
            <div className="h-[217px] w-full max-w-[300px] sm:max-w-[320px] md:max-w-[350px] mx-auto flex flex-col items-center text-center p-2 gap-4">
              <img src="/mask_one.png" className="h-[70px] w-[70px]" />
              <p className="outfit font-bold text-[#00234C] text-[26px]">
                Advisory Services
              </p>
              <p className="outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter">
                Expert guidance and hands-on execution for your SaaS product. You know where you want to be; we can get you there.
              </p>
            </div>

            {/* Card 2 */}
            <div className="h-[217px] w-full max-w-[300px] sm:max-w-[320px] md:max-w-[350px] mx-auto flex flex-col items-center text-center p-2 gap-4">
              <img src="/mask_two.png" className="h-[70px] w-[70px]" />
              <p className="outfit font-bold text-[#00234C] text-[26px]">
                Fractional Teams
              </p>
              <p className="outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter">
                Our model embeds expert, trusted leaders in your existing organization. Driving change and manifesting results.
              </p>
            </div>

          </div>

          {/* ==== IMAGE (SM: below first 2 cards | MD: right aligned) ==== */}

          <div className="mt-10 flex justify-center">
            <img
              src={team}
              alt="Team"
              className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] h-auto"
            />
          </div>


          {/* ==== Last 2 cards SM: after image | MD: grid continues ==== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

            {/* Card 3 */}
            <div className="h-[217px] w-full max-w-[300px] sm:max-w-[320px] md:max-w-[350px] mx-auto flex flex-col items-center text-center p-2 gap-4">
              <img src="/mask_four.png" className="h-[70px] w-[70px]" />
              <p className="outfit font-bold text-[#00234C] text-[26px]">
                Why not both?
              </p>
              <p className="outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter">
                We co-invest with select advisory clients, sharing both the risks and rewards to ensure mutual success.
              </p>
            </div>

            {/* Card 4 */}
            <div className="h-[217px] w-full max-w-[300px] sm:max-w-[320px] md:max-w-[350px] mx-auto flex flex-col items-center text-center p-2 gap-4">
              <img src="/mask_three.png" className="h-[70px] w-[70px]" />
              <p className="outfit font-bold text-[#00234C] text-[26px]">
                Product Studio
              </p>
              <p className="outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter">
                Beyond client work, our product studio functions with the approach of a growth venture fund.
              </p>
            </div>
          </div>

        </div>

        {/* 4 box around image in xl screen */}
        <div className='hidden xl:block'>

          {/* left top */}
          <div className=' h-[217px] lg:w-[300px] w-fit mx-auto flex flex-col items-center text-center p-2 absolute left-10 translate-y-14 gap-4'>
            <img src='/mask_one.png' className='h-[70px] w-[70px]' />
            <p className='outfit font-bold w-[300px] h-[33px] text-[#00234C] text-[26px]'>
              Advisory Services
            </p>
            <p className='outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter'>Expert guidance and hands-on execution for your SaaS product. You know where you want to be; we can get you there.</p>

          </div>
          {/* left bottom */}
          <div className='w-[300px] h-[217px] flex flex-col items-center text-center p-2 absolute left-10 translate-y-28 top-[480px] gap-4'>
            <img src='/mask_two.png' className='h-[70px] w-[70px]' />
            <p className='outfit font-bold w-[300px] h-[33px] text-[#00234C] text-[26px]'>
              Fractional Teams
            </p>
            <p className='outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter'>Our model embeds expert, trusted leaders in your existing organization. Driving change and manifesting results.</p>

          </div>


          {/* right bottom */}
          <div className=' w-[300px] h-[217px] flex flex-col items-center text-center p-2 absolute right-10 translate-y-28 top-[480px] gap-4'>
            <img src='/mask_four.png' className='h-[70px] w-[70px]' />
            <p className='outfit font-bold w-[300px] h-[33px] text-[#00234C] text-[26px]'>
              Why not both?
            </p>
            <p className='outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter'>We co-invest with select advisory clients, sharing both the risks and rewards to ensure mutual success.</p>

          </div>
          {/* right Top */}
          <div className='w-[300px] h-[217px] flex flex-col items-center text-center p-2 absolute right-10 translate-y-14 gap-4'>
            <img src='/mask_three.png' className='h-[70px] w-[70px]' />
            <p className='outfit font-bold w-[300px] h-[33px] text-[#00234C] text-[26px]'>
              Product Studio
            </p>
            <p className='outfit text-[16px] leading-[26px] text-[#676A6D] tracking-tighter'>Beyond client work, our product studio functions with the approach of a growth venture fund.</p>

          </div>
        </div>



        {/* Img , Lines*/}

        <div className="relative -mt-6 hidden xl:flex justify-center w-fit mx-auto">

          {/* <div className='relative -mt-6 w-fit mx-auto items-center hidden lg:block'> */}
          <img
            src={team}
            alt="Team"
            className="w-[750px] h-[750px] relative z-10 mx-auto"
          />

          {/* LINES for lg screen */}
          {/* Left bottom */}
          <div
            className="absolute border-t border-dashed border-[#00C3FC]"
            style={{
              width: '150px',
              height: '0px',
              top: '60%',
              left: '-40px',
              transform: 'rotate(-13.08deg)',
              borderWidth: '1px',
            }}
          ></div>
          {/* Left Top */}
          <div
            className="absolute border-t border-dashed border-[#00C3FC]"
            style={{
              width: '170px',
              height: '0px',
              top: '21%',
              left: '-2px',
              transform: 'rotate(18.08deg)',
              borderWidth: '1px',
            }}
          ></div>
          {/* Right bottom */}
          <div
            className="absolute border-t border-dashed border-[#00C3FC]"
            style={{
              width: '150px',
              height: '0px',
              top: '60%',
              right: '-40px',
              transform: 'rotate(-166.92deg)',
              borderWidth: '1px',
            }}
          ></div>
          {/* Right top   */}
          <div
            className="absolute border-t border-dashed border-[#00C3FC]"
            style={{
              width: '170px',
              height: '0px',
              top: '22%',
              right: '-2px',
              transform: 'rotate(166.92deg)',
              borderWidth: '1px',
            }}
          // 166.92deg

          >
          </div>
       </div>
      <div className="flex items-center justify-center w-full mt-4">
  <button className="
    flex items-center justify-center gap-2.5
    rounded-[60px] border border-[#00234C] text-[#00234C]
    outfit tracking-tighter
    w-[150px] sm:w-[200px] md:w-[220px] lg:w-[181px]
    h-[50px] md:h-[54px]
    text-[14px] sm:text-[15px] md:text-[16px]
  ">
    Work with us
    <IoIosArrowRoundForward className="text-[22px] md:text-[25px]" />
  </button>
</div>


      </div>

      {/* THIRD PAGE — FIXED */}

      <div className="grid grid-cols-1 lg:flex bg-yellow-400  mt-9 m-4">
      {/* bg-linear-to-r from-[#F4FBFD] to-[#EBFBFF] */}
        {/* Right */}
        <div className="flex justify-center lg:justify-start lg:w-1/2">
          <div className="p-6">
            <img
              src={maskone}
              alt=""
              className="w-full  h-auto"
            />
          </div>
        </div>


        {/* Left */}
        <div className="w-full lg:w-1/2 p-4 xl:p-9 flex justify-center lg:justify-start">
          <div className="w-full max-w-[575px] flex flex-col lg:gap-[25px] gap-[15px]">

            <p className="outfit uppercase font-semibold text-[18px] tracking-[0.1rem] text-transparent bg-clip-text bg-linear-to-r from-[#017CFC] to-[#00C3FC]">
              Innovators
            </p>

            <p className="outfit tracking-[0] leading-[70px] text-[34px] md:text-[40px] lg:text-[42px] xl:text-[50px]  text-[#00234C]">
              <span className="font-medium">Not just experts</span>
              <span className="font-bold">: Leaders</span>
            </p>

            <p className="outfit leading-[26px] tracking-tight">
              We are a team of proven SaaS veterans with a long list of credentials and a
              history of winning—together. Having built and scaled successful startups side
              by side, we hit the ground running. More importantly, we help you unlock higher
              ceilings—not just for your product, but for your business. We do not believe in
              limits. We build to expand what is possible.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <button className="gap-2.5 text-[#FFFFFF] bg-linear-to-r from-[#00C3FC] to-[#017CFC] flex items-center justify-center py-[15px] px-[25px] rounded-[60px] w-[218px] h-[54px]">
                Read our Receipts <IoIosArrowRoundForward className="text-2xl" />
              </button>

              <button className="border border-[#00234C] text-[#00234C] flex items-center justify-center py-[15px] px-[25px] rounded-[60px] w-[230px] h-[54px]">
                Learn How we think <IoIosArrowRoundForward className="text-2xl" />
              </button>
            </div>

          </div>
        </div>

      </div> {/*third page close*/}
  
    




    </div>



  );
};

export default App;