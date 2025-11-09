import logo from '../img/Logo.png';

export default function Header({ hidden, setHidden }) {
    return (
        <header className="max-w-285 m-auto mt-11.5">
            <nav className="flex justify-between items-center">
                <div className="flex items-center">
                    <img src={logo} alt="LaslesVPN" className="h-9 ml-5 xl:ml-0" />

                    <nav className="hidden md:flex gap-10 ml-10">
                        <button className="text-[#4f5665] text-[16px] cursor-pointer hover:border-b hover:text-black">
                            About
                        </button>
                        <button className="text-[#4f5665] text-[16px] cursor-pointer hover:border-b hover:text-black">
                            Features
                        </button>
                        <button className="text-[#4f5665] text-[16px] cursor-pointer hover:border-b hover:text-black">
                            Pricing
                        </button>
                        <button className="text-[#4f5665] text-[16px] cursor-pointer hover:border-b hover:text-black">
                            Help
                        </button>
                    </nav>
                </div>

                <div className="flex items-center gap-7.5 mr-5 xl:mr-0">
                    <nav className="hidden md:flex gap-7.5">
                        <button className="cursor-pointer font-bold">Sign In</button>
                        <button className="cursor-pointer p-3.25 border border-[#f53855] rounded-full w-37.5 text-[#f53855] font-bold transition-all hover:bg-[#f53838] hover:text-white  hover:shadow-xl">
                            Sign Up
                        </button>
                    </nav>

                    <button
                        className="md:hidden cursor-pointer"
                        onClick={() => setHidden(!hidden)}
                        aria-label="Toggle navigation menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                        >
                            <path fill="#0d0d0d" d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z" />
                        </svg>
                    </button>
                </div>
            </nav>
        </header>
    );
}