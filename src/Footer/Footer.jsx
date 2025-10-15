import logo from './Footer-assets/logo.png'
import icon from './Footer-assets/icon.png'
import icon2 from './Footer-assets/icon2.png'
import moon from './Footer-assets/moon.png'
import sun from './Footer-assets/sun.png'
import tumbler from './Footer-assets/tumbler.png'

export default function Footer(){
    return(
        <>
            <footer className='w-[100%] h-[602px] flex justify-center items-center text-white'>
                <div className='w-[1120px] h-[409px] flex justify-between items-center flex-col max-[769px]:w-[100%] max-[769px]:h-[500px]'>
                    <div className='w-[100%] h-[208px] flex justify-between max-[769px]:flex-col max-[769px]:items-center max-[769px]:h-[350px]'>
                        <div className='w-[160px] h-[87px] flex justify-between flex-col max-[769px]:items-center'>
                            <img src={logo} alt="" />
                            <div className='w-[70px] h-[24px] flex justify-between items-center'>
                                <img src={icon} alt="" />
                                <img src={icon2} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-between w-[736px] h-[208px]'>
                            <div>
                                <p className='text-[#666666]'>Product</p>
                                <div className='pt-[16px]'>
                                    <p>Database</p>
                                    <p className='pt-[8px]'>Authentication</p>
                                    <p className='pt-[8px]'>Storage</p>
                                    <p className='pt-[8px]'>Functions <br />Coming soon</p>
                                    <p className='pt-[8px]'>Pricing</p>
                                </div>
                            </div>
                            <div>
                                <p className='text-[#666666]'>Resources</p>
                                <div className='pt-[16px]'>
                                    <p>Support</p>
                                    <p className='pt-[8px]'>Case Studies</p>
                                    <p className='pt-[8px]'>System Status</p>
                                    <p className='pt-[8px]'>Terms of service</p>
                                </div>
                            </div>
                            <div>
                                <p className='text-[#666666]'>Developers</p>
                                <div className='pt-[16px]'>
                                    <p>Documentation</p>
                                    <p className='pt-[8px]'>API Reference</p>
                                    <p className='pt-[8px]'>Guides</p>
                                </div>
                            </div>
                            <div>
                                <p className='text-[#666666]'>Company</p>
                                <div className='pt-[16px]'>
                                    <p>Blog</p>
                                    <p className='pt-[8px]'>Open Source</p>
                                    <p className='pt-[8px]'>Humans.txt</p>
                                    <p className='pt-[8px]'>Lawyers.txt</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex justify-between flex-col items-center w-[100%] h-[73px] max-[769px]:w-[95%]'>
                        <hr className='w-[100%] border-[#2A2A2A]' />
                        <div className='w-[100%] flex justify-between items-center'>
                            <p className='text-[#666666]'>© Supabase Inc</p>
                            <div className='flex justify-between items-center w-[140px]'>
                                <img src={sun} alt="" />
                                <img src={tumbler} alt="" />
                                <img src={moon} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}