import illustration1 from '../img/Illustration1.png';

export default function MainSection({ hidden }) {
  return (
    <>
      {hidden && (
        <nav className="bg-white text-black md:hidden">
          <button className="block bg-red-100 w-screen border-b border-t border-t-red-500 border-b-red-500 p-3 cursor-pointer font-bold">
            Sign In
          </button>
          <button className="block bg-red-100 w-screen border-b border-b-red-500 p-3 cursor-pointer font-bold">
            Sign Up
          </button>
          <button className="block w-screen border-b border-b-black p-3 text-[16px] cursor-pointer">
            About
          </button>
          <button className="block w-screen border-b border-b-black p-3 text-[16px] cursor-pointer">
            Features
          </button>
          <button className="block w-screen border-b border-b-black p-3 text-[16px] cursor-pointer">
            Pricing
          </button>
          <button className="block w-screen border-b border-b-black p-3 text-[16px] cursor-pointer">
            Help
          </button>
        </nav>
      )}

      <main className="justify-between m-auto max-w-300 scroll-mt-0 lg:mt-25 lg:flex md:items-center ">
        <section className="ml-5 mr-5">
          <h1 className="text-[27px] md:text-4xl font-bold text-center mt-10 m-auto tracking-normal max-w-[500px] lg:text-5xl lg:m-0 lg:text-left">
            <span className="block">Want anything to be</span>
            <span className="block">easy with <b>LasesVPN.</b></span>
          </h1>
          <p className="max-w-145 m-auto mt-5 lg:mt-10 md:text-xl">
            Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.
          </p>

          <div className="text-center lg:text-left mt-5 lg:mt-10">
            <button className="cursor-pointer p-3.25 border border-[#f53855] rounded-2xl min-w-62.5 font-bold transition-all bg-[#F53838] text-white shadow-2xl shadow-[#f53855]">
              Sign Up
            </button>
          </div>
        </section>
        <img src={illustration1} className="m-auto mt-10 lg:h-80" alt="it man" />
      </main>

      <section className="shadow-2xl rounded-2xl ml-3 mr-3 p-2 block max-w-285 justify-around items-center mt-10 lg:h-40 lg:mt-20 lg:flex lg:m-auto">
        <div className="flex w-35 lg:mt-0 lg:mb-0 m-auto items-center">
          <svg className="border rounded-full border-[#FFECEC] bg-[#FFECEC] p-4" xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
            <path fill="#f44949" d="M6.25 7a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 0 1-11.5 0m5.548 7.261a1 1 0 0 1 .13-.011h.144q.066 0 .13.011l7.295 1.283l.038.008c1.344.31 2.788 1.163 3.069 2.82l.004.029l.114.877v.002c.264 2.009-1.329 3.47-3.21 3.47a1 1 0 0 1-.124-.01h-14.9c-1.881 0-3.475-1.462-3.21-3.472l.114-.869l.005-.03c.28-1.627 1.736-2.528 3.077-2.819l.029-.006z" />
          </svg>
          <div className="block ml-3">
            <b>90+</b>
            <p>Users</p>
          </div>
        </div>
        <hr className="hidden w-31 rotate-90 text-[#EEEFF2] lg:flex" />
        <div className="flex w-35 mt-5 lg:mt-0 lg:mb-0 m-auto items-center">
          <svg className="border rounded-full border-[#FFECEC] bg-[#FFECEC] p-4" xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
            <g fill="none" stroke="#f44949" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </g>
          </svg>
          <div className="block ml-3">
            <b>30+</b>
            <p>Locations</p>
          </div>
        </div>
        <hr className="hidden w-31 rotate-90 text-[#EEEFF2] lg:flex" />
        <div className="flex w-35 mt-5 lg:mt-0 lg:mb-0 m-auto items-center">
          <svg className="border rounded-full border-[#FFECEC] bg-[#FFECEC] p-4" xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
            <path fill="#f44949" d="M20.437 11H3.563a1.5 1.5 0 0 1-1.5-1.5V5.565a1.5 1.5 0 0 1 1.5-1.5h16.874a1.5 1.5 0 0 1 1.5 1.5v3.93a1.5 1.5 0 0 1-1.5 1.505M3.563 5.065a.5.5 0 0 0-.5.5v3.93a.5.5 0 0 0 .5.5h16.874a.5.5 0 0 0 .5-.5v-3.93a.5.5 0 0 0-.5-.5Zm16.874 14.87H3.563a1.5 1.5 0 0 1-1.5-1.5v-3.93a1.5 1.5 0 0 1 1.5-1.5h16.874a1.5 1.5 0 0 1 1.5 1.5v3.93a1.5 1.5 0 0 1-1.5 1.5m-16.874-5.93a.5.5 0 0 0-.5.5v3.93a.5.5 0 0 0 .5.5h16.874a.5.5 0 0 0 .5-.5v-3.93a.5.5 0 0 0-.5-.5Z" />
            <circle cx="5.563" cy="7.53" r=".5" fill="#f44949" />
            <circle cx="7.563" cy="7.53" r=".5" fill="#f44949" />
            <path fill="#f44949" d="M13.452 8.03a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1Z" />
            <circle cx="5.563" cy="16.47" r=".5" fill="#f44949" />
            <circle cx="7.563" cy="16.47" r=".5" fill="#f44949" />
            <path fill="#f44949" d="M13.452 16.97a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1Z" />
          </svg>
          <div className="block ml-3">
            <b>50+</b>
            <p>Servers</p>
          </div>
        </div>
      </section>
    </>
  );
}