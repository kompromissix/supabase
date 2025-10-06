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
                <div className='w-[1120px] h-[409px] flex justify-between items-center flex-col'>
                    <div className='w-[100%] h-[208px] flex justify-between items-center'>
                        <div className='w-[160px] h-[87px] flex justify-between flex-col'>
                            <img src={logo} alt="" />
                            <div className='w-[70px] h-[24px] flex justify-between items-center'>
                                <img src={icon} alt="" />
                                <img src={icon2} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-between w-[736px] h-[208px]'>
                            <div>
                                <p>Product</p>
                                <div>
                                    <p>Database</p>
                                    <p>Authentication</p>
                                    <p>Storage</p>
                                    <p>Functions Coming soon</p>
                                    <p>Pricing</p>
                                </div>
                            </div>
                            <div>
                                <p>Resources</p>
                                <div>
                                    <p>Support</p>
                                    <p>Case Studies</p>
                                    <p>System Status</p>
                                    <p>Terms of service</p>
                                </div>
                            </div>
                            <div>
                                <p>Developers</p>
                                <div>
                                    <p>Documentation</p>
                                    <p>API Reference</p>
                                    <p>Guides</p>
                                </div>
                            </div>
                            <div>
                                <p>Company</p>
                                <div>
                                    <p>Blog</p>
                                    <p>Open Source</p>
                                    <p>Humans.txt</p>
                                    <p>Lawyers.txt</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <hr />
                        <div>
                            <p>© Supabase Inc</p>
                            <div>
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