import React from 'react';
import arrow1 from '../assets/arrow1.svg';
import arrow2 from '../assets/arrow2.svg';
import phone from '../assets/phone.svg';
import engagementtime from '../assets/engagement_time.svg';
import downloads from '../assets/downloads.svg';
import speechbubble from '../assets/speech-bubble (2) 1.svg'
export default function DownloadApp() {
return(
<div className="bg-background py-32 px-6 md:px-16 lg:px-32">
  <div className="flex flex-col lg:flex-row justify-between  gap-12">
    {}
    <div className="lg:w-1/2  ">
      <h2 className="text-2xl text-start md:text-3xl font-semibold text-[#2d4d33] mb-4">
        Download Amrutam Ayurveda App Now
      </h2>
      <p className="text-[#4a4a4a]  text-start text-sm mb-6 max-w-md">
        The Amrutam Ayurveda App is your one–stop app for all things Ayurveda!
        Apart from mimicking the website, the app has added benefits
      </p>
      {}
      <div className="grid w-[90%] grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2 border border-[#e6e2d6] rounded-xl px-4 py-3 ">
          <div className='rounded-full p-2 border-heading border'>
                      <img alt='' src={speechbubble} />
          </div>
          <p className="text-sm font-light text-start text-[#2d4d33]">Access To Prescriptions</p>
        </div>
        <div className="flex items-center gap-2 border border-[#e6e2d6] rounded-xl px-4 py-3 ">
          <div className='rounded-full p-2 border-heading border'>
                      <img alt='' src={speechbubble} />
          </div>
          <p className="text-sm font-light text-start text-[#2d4d33]">Track Health Efficiently</p>
        </div>
        <div className="flex items-center gap-2 border border-border rounded-xl px-4 py-3 ">
         <div className='rounded-full p-2 border-heading border'>
                      <img alt='' src={speechbubble} />
          </div>
          <p className="text-sm font-light text-start text-[#2d4d33]">Direct Chat With Doctors</p>
        </div>
       <div className="flex items-center gap-2 border border-border rounded-xl px-4 py-3 ">
         <div className='rounded-full p-2 border-heading border'>
                      <img alt='' width='32px' src={speechbubble} className='  '/>
          </div>
          <p className="text-sm font-light text-start text-[#2d4d33]">In-App reminders for consultations</p>
        </div>
      </div>
      {}
      <div className="flex gap-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
          alt="Google Play"
          className="h-12"
        />
        <img
          src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
          alt="App Store"
          className="h-12"
        />
      </div>
    </div>
    {}
   {}
<div className="">
  {}
<div className="relative w-[280px] md:w-[380px] aspect-square  rounded-full flex items-center mx-auto justify-center">
 {}
<img
  src={engagementtime}
  alt="Engagement Time"
  className="absolute top-24 -left-6 w-24 md:w-36"
/>
{}
<img
  src={arrow1}
  alt="Arrow 1"
  className="absolute top-10 left-20 w-8 md:w-14"
/>
{}
<img
  src={phone}
  alt="Phone"
  className="relative -mt-40 ml-32 z-10 w-[140px] md:w-[230px]"
/>
{}
<img
  src={arrow2}
  alt="Arrow 2"
  className="absolute bottom-10 right-24 w-8 md:w-12"
/>
{}
<img
  src={downloads}
  alt="Downloads"
  className="absolute -bottom-4 right-40 w-24 md:w-32"
/>
  </div>
</div>
  </div></div>
);
}