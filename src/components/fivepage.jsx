     <div> 
         <div className='outfit text-[50px] pl-[400px] mb-7'>
          <p className='w-[839px] h-[35px] font-medium leading-[100px] tracking-tight'>
          Here's What <span className=' font-bold'>We Bring</span>  
          
          </p>
          </div>
          {/* Cards */}
          <div className='xl:flex lg:grid-col-2 '>
          <Card
          brandlogo={<img src="./cardone.png" className="h-[50px] w-[50px] "/>} heading="Decades of leadership experience"
          text=" Our team consists of industry veterans with decades of hands-on leadership experience. We have led diverse organizations, navigated complex challenges, and delivered transformative results."
          buttontext="Learn More"
          />
          <Card
          brandlogo={<img src="./cardtwo.png" className="h-[50px] w-[50px] "/>} heading="A unique, risk-sharing business model"
          text="We're picky about our clients just like we're picky about our investments. That's because we're not just giving advice from arms length. We're in the board rooms and the scrums with you and your team."
          buttontext="Sign up"
          />
          <Card
          brandlogo={<img src="./cardthree.png" className="h-[50px] w-[50px] "/>} heading="Cutting edge, innovative execution"
          text="Our superpower is the intersection of our time-tested, proven winning strategies and our obsession with the latest and greatest in AI-driven, accelerative tooling and tactics."
          buttontext="Get started"
          />
          </div> 
         

          
          </div>


    //   <div className='m-10  bg-linear-to-r from-[#F4FBFD] to-[#EAFBFF] w-[365px] h-[500px]  '>
                     
    //                  <div className='flex flex-col items-center w-[365px] h-[500px] gap-5 pt-6'>
    //                  <div className=' flex items-center justify-center rounded-[50px] w-[100px] h-[100px] bg-linear-to-r from-[#00C3FC] to-[#017CFC]'>
    //                  {props.brandlogo}
    //                  </div>
    //                  <div>
    //                <div className='flex items-center text-center p-4'>
    //                  <p className="text-[#00234C] font-semibold text-[26px] leading-snug">
    //                  {props.heading}
    //                </p>
    //                </div>
    //                <p className="text-[#676A6D] font-outfit font-normal text-[15px] leading-[26px] tracking-normal text-center p-5" >
    //                {props.text}
    //                </p>
    //                <div className='flex items-center justify-center'>
    //                  <button className='rounded-[60px] border border-[#00234C] text-[#00234C] px-[25px] py-[15px] flex items-center gap-2'>{props.buttontext}<IoIosArrowRoundForward className='text-2xl'/></button>
    //                </div>
           
           
    //                </div>
                   
                   
           
    //              </div>
           
    //                  </div> 