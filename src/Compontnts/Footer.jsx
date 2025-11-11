import Logo from '../img/Logo.png'
import instagram from '../FooterIMG/Instagram.png'
import twitter from '../FooterIMG/Twitter.png'
import facebook from '../FooterIMG/Facebook.png'

export default function Footer() {
    return (
        <footer className="mt-13 ml-5 mr-5 max-w-285 md:flex md:m-auto md:mt-20 justify-around">
            <article>
                <img className='m-auto md:m-0' src={Logo} alt="Logotip" />
                <p className='mt-5 m-auto max-w-85'><b>LaslesVPN</b> is a private virtual network that has unique features and has high security.</p>
                <div className="flex justify-center mt-5 md:justify-normal translate-x-[-15px]">
                    <button className='cursor-pointer hover:brightness-80'>
                        <img src={instagram} alt="instagram" />
                    </button>
                    <button className='cursor-pointer hover:brightness-80'>
                        <img src={twitter} alt="twitter" />
                    </button>
                    <button className='cursor-pointer hover:brightness-80'>
                        <img src={facebook} alt="facebook" />
                    </button>
                </div>
                <p className='text-center md:text-left'>©2026Laser<b>VPN</b></p>
            </article>

            <article className='mt-10 md:mt-0'>
                <button className='font-bold block m-auto cursor-pointer hover:text-gray-400'>Product</button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Download </button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Pricing </button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Locations</button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Server</button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Countries</button>
                <button className='block m-auto w-20 mt-2 cursor-pointer hover:text-gray-400'>Blog</button>
            </article>

            <article className='mt-10 md:mt-0'>
                <button className='font-bold block m-auto cursor-pointer hover:text-gray-400'>Engage</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>LaslesVPN ?</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>FAQ</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>Tutorials</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>About Us</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>Privacy Policy</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>Terms  Service</button>
            </article>

            <article className='mt-10 md:mt-0 mb-10 md:mb-50'>
                <button className='font-bold block m-auto cursor-pointer hover:text-gray-400'>Earn Money</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>Affiliate</button>
                <button className='block m-auto mt-2 cursor-pointer hover:text-gray-400'>Become Partner</button>
            </article>
        </footer>
    );
}