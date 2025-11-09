import illustration2 from '../img/Illustration2.png'

export default function Advertisement() {

    return (
        <>
            <article className=" justify-between m-auto max-w-300 scroll-mt-0 lg:mt-25 lg:flex md:items-center">
                <img src={illustration2} className="m-auto mt-10 lg:mt-0" alt="it man" />
                <section className="ml-5 mr-5">
                    <h2 className="text-3xl text-center font-bold mt-10 m-auto tracking-normal max-w-[500px] lg:text-5xl lg:m-0 lg:text-left">
                        <span className="block">We Provide Many</span>
                        <span className="block">Features You Can Use</span>
                    </h2>
                    <p className="max-w-145 text-xl m-auto mt-5 lg:mt-10 md:text-xl">
                        You can explore the features that we provide with fun
                        and have their own functions each feature.</p>
                    <div className="access mt-10">
                        <div className="task lg:justify-start flex items-center justify-center ">
                            <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
                                <g fill="none">
                                    <circle cx="12" cy="12" r="8" fill="#2FAB73" fill-opacity="0.25" />
                                    <path stroke="#2FAB73" stroke-linecap="round" stroke-width="1.2" d="m8.5 11l2.293 2.293a1 1 0 0 0 1.414 0L19.5 6" />
                                </g>
                            </svg>
                            <p className='text-[18px]'>Powerfull online protection.</p>
                        </div>
                        <div className="task lg:justify-start flex items-center justify-center mt-5">
                            <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
                                <g fill="none">
                                    <circle cx="12" cy="12" r="8" fill="#2FAB73" fill-opacity="0.25" />
                                    <path stroke="#2FAB73" stroke-linecap="round" stroke-width="1.2" d="m8.5 11l2.293 2.293a1 1 0 0 0 1.414 0L19.5 6" />
                                </g>
                            </svg>
                            <p className='text-[18px]'>Internet without borders.</p>
                        </div>
                        <div className="task lg:justify-start flex items-center justify-center mt-5">
                            <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
                                <g fill="none">
                                    <circle cx="12" cy="12" r="8" fill="#2FAB73" fill-opacity="0.25" />
                                    <path stroke="#2FAB73" stroke-linecap="round" stroke-width="1.2" d="m8.5 11l2.293 2.293a1 1 0 0 0 1.414 0L19.5 6" />
                                </g>
                            </svg>
                            <p className='text-[18px]'>Supercharged VPN</p>
                        </div>
                        <div className="task lg:justify-start flex items-center justify-center mt-5">
                            <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 24 24">
                                <g fill="none">
                                    <circle cx="12" cy="12" r="8" fill="#2FAB73" fill-opacity="0.25" />
                                    <path stroke="#2FAB73" stroke-linecap="round" stroke-width="1.2" d="m8.5 11l2.293 2.293a1 1 0 0 0 1.414 0L19.5 6" />
                                </g>
                            </svg>
                            <p className='text-[18px]'>No specific time limits.</p>
                        </div>
                    </div>
                </section>
            </article>
        </>
    )
}