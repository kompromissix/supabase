import img from './Main-assets/Frame.png'
import img2 from './Main-assets/Frame2.png'
import icon from './Main-assets/icon.png'
import icon1 from './Main-assets/icon1.png'
import icon2 from './Main-assets/icon2.png'
import icon3 from './Main-assets/icon3.png'
import icon4 from './Main-assets/icon4.png'
import icon5 from './Main-assets/icon5.png'
import icon6 from './Main-assets/icon6.png'
import krest from './Main-assets/krest.png'
import Group from './Main-assets/Group.png'

export default function Main(){
    return(
        <>
            <main>
                <section className="w-[100%] h-[556px] flex justify-center items-center font-[Roboto]">
                    <div className='w-[1300px] h-[461px] flex justify-between items-center text-white'>
                        <div className='w-[600px] h-[461px] flex flex-col justify-between items-start'>
                            <div className='flex justify-between w-[108px]'>
                                <img src={icon} alt="" />
                                <p className='text-[18px]'>Storage</p>
                            </div>
                            <h1 className='text-[48px] w-[566px] font-bold'>Store and serve <br />any type of digital content</h1>
                            <div className='flex flex-col justify-between w-[422px] h-[128px] text-[14px] text-[#E0E0E0]'>
                                <p>An open source Object store service with unlimited scalability, for any file type.</p>
                                <p>With custom policies and permissions that are familiar and easy to implement.</p>
                            </div>
                            <button type="button" className='w-[133px] h-[38px] text-center bg-[#24B47E] text-[14px] rounded-[4px] ml-[45px]'>Start a project</button>
                        </div>
                        <img src={img} alt="" />
                    </div>
                </section>
                <section className='w-[100%] h-[384px] flex justify-center items-center font-[Roboto] text-white'>
                    <div className='w-[1120px] h-[192px] flex justify-between items-center'>
                        <div className='w-[280px] h-[192px] flex flex-col justify-between items-start text-[18px]'>
                            <div className='w-[170px] flex justify-between items-center'>
                                <img src={icon1} alt="" />
                                <img src={krest} alt="" />
                                <img src={icon2} alt="" />
                                <img src={krest} alt="" />
                                <img src={icon3} alt="" />
                            </div>
                            <p>Interoperable</p>
                            <p className='h-[84px]'>Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.</p>
                        </div>
                        <div className='w-[280px] h-[192px] flex flex-col justify-between items-start text-[18px]'>
                            <img src={icon4} alt="" />
                            <p>Lightning fast</p>
                            <p className='h-[84px]'>Thin API server layer that leverages Postgres' permissions and performance.</p>
                        </div>
                        <div className='w-[280px] h-[192px] flex flex-col justify-between items-start'>
                            <img src={icon5} alt="" />
                            <p className='text-[18px]'>Dependable</p>
                            <p className='text-[13px] h-[84px]'>Enterprise-level scalability and durability.</p>
                        </div>
                    </div>
                </section>
                <section className='w-[100%] h-[875px] flex justify-center items-center text-white font-[Roboto]'>
                    <div className='w-[1120px] h-[683px] flex justify-between items-center flex-col'>
                        <div className='w-[100%] h-[137px] flex justify-between items-start flex-col'>
                            <h1 className='font-bold text-[48px]'>Sleek dashboard for managing your media</h1>
                            <h3 className='text-[18px]'>A complete Object Explorer so that any of your team can use.</h3>
                            <p className='text-[14px]'>Drag and drop uploading, moving objects, and multiple object selection. As easy as working on your desktop.</p>
                        </div>
                        <div className='w-[100%] h-[482px] flex justify-between'>
                            <div className='w-[560px] h-[415px] flex justify-between items-center flex-col'>
                                <div className='w-[100%] h-[30px] flex justify-between items-center text-[11px]'>
                                    <div className='w-[90px] h-[30px] flex justify-center items-center bg-[#2A2A2A] rounded-[4px]'>
                                        <p>File previews</p>
                                    </div>
                                    <div className='w-[90px] h-[30px] flex justify-center items-center text-[#666666]'>
                                        <p>Column view</p>
                                    </div>
                                    <div className='w-[90px] h-[30px] flex justify-center items-center text-[#666666]'>
                                        <p>List view</p>
                                    </div>
                                    <div className='w-[130px] h-[30px] flex justify-center items-center text-[#666666]'>
                                        <p>Multi select actions</p>
                                    </div>
                                    <div className='w-[100px] h-[30px] flex justify-center items-center text-[#666666]'>
                                        <p>Path navigator</p>
                                    </div>
                                </div>
                                <img src={img2} alt="" />
                            </div>
                            <div className='w-[375px] h-[450px] flex flex-col justify-between'>
                                <div className='w-[310px] h-[92px] flex flex-col justify-between'>
                                    <h2 className='text-[18px] font-medium'>File previews</h2>
                                    <p className='text-[16px]'>Preview any media type, including video and audio.</p>
                                </div>
                                <div className='w-[100%] h-[310px] flex justify-between flex-col'>
                                    <h2 className='text-[18px]'>Check out our example app</h2>
                                    <div className='w-[373px] h-[160px] bg-[#1F1F1F] flex justify-center items-center'>
                                        <div className='w-[331px] h-[116px] flex flex-col justify-between'>
                                            <h3 className='text-[16px]'>Profile management example</h3>
                                            <p className='text-[13px]'>Update a user account with public profile information, including uploading a profile image.</p>
                                            <div className='flex justify-between items-center w-[174px]'>
                                                <p className='text-[14px]'>Created by:</p>
                                                <img src={icon6} alt="" />
                                                <p className='text-[13px]'>supabase</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='p-[21px] flex flex-col items-start'>
                                        <p>nextjs-ts-user-management</p>
                                        <img src={Group} alt="" />
                                    </div>
                                    <hr className='border-[#2A2A2A]'/>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}