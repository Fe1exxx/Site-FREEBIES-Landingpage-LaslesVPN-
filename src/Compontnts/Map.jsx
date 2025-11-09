import MapImg from '../img/MapImg.png';
import Amazon from '../FirmImg/Amazon.png'
import Discord from '../FirmImg/Discord.png'
import Netflix from '../FirmImg/Netflix.png'
import Reddit from '../FirmImg/Reddit.png'
import Spotify from '../FirmImg/Spotify.png'

export default function Map() {
    return (
        <section className="mt-5 xl:mt-20 mr-5 ml-5">
            <h2 className="text-center text-4xl font-bold">Huge Global Network <br /> of Fast VPN</h2>
            <p className="text-center text-xl mt-5">See <b>LaslesVPN</b> everywhere to make it easier for you when you move  <br />locations.</p>
            <img src={MapImg} alt="Map" className='m-auto mt-10 xl:mt-28' />
            <article className='block md:flex items-center justify-around max-w-283 m-auto'>
                <a href='https://www.amazon.com/' target='_blank' className=' cursor-pointer'>
                    <img src={Amazon} alt="Amazon" className='m-auto md:mt-0 hover:brightness-60'/>
                </a>
                <a href='https://discord.com' target='_blank' className=' cursor-pointer'>
                    <img src={Discord} alt="Discord" className='m-auto md:mt-0 hover:brightness-60'/>
                </a>
                <a href='https://netflix.com/' target='_blank' className=' cursor-pointer'>
                    <img src={Netflix} alt="Netflix" className='m-auto mt-10 md:mt-0 hover:brightness-60'/>
                </a>
                <a href='https://www.reddit.com/' target='_blank' className=' cursor-pointer'>
                    <img src={Reddit} alt="Reddit" className='m-auto mt-10 md:mt-0 hover:brightness-60'/>
                </a>
                <a href='https://open.spotify.com/' target='_blank' className=' cursor-pointer'>
                    <img src={Spotify} alt="Spotify" className='m-auto md:ml-4 mt-15 md:mt-0 hover:brightness-60' />
                </a>
            </article>
        </section>
    );
}