import icon from './Header_assets/Rectangle.png'
import strelka from './Header_assets/strelka.png'
import '../index.css'

export default function Header(){
    return(
        <>
            <header className='w-full h-[64px] flex justify-center items-center font-[Roboto] text-white'>
                <nav className='w-[1120px] h-[64px] flex justify-between items-center max-[769px]:w-[100%]'>
                    <div className='w-[506px] h-[64px] flex justify-between items-center max-[769px]:pl-[10px]'>
                        <img src={icon} alt="" />
                        <div className='flex justify-between'>
                            <a>Product</a>
                            <img className='p-[5px]' src={strelka} alt="" />
                        </div>
                        <div className='flex justify-between'>
                            <a>Developers</a>
                            <img className='p-[5px]' src={strelka} alt="" />
                        </div>
                        <a>Beta</a>
                        <a>Pricing</a>
                    </div>
                    <div className='w-[197px] flex justify-between items-center max-[769px]:pr-[10px]'>
                        <button type="button" className='bg-[#24B47E] w-[128px] h-[30px] font-semibold text-[12px] text-center rounded-[4px]'>Start your project</button>
                        <button type="button" className='text-[14px]'>Sign in</button>
                    </div>
                </nav>
            </header>
        </>
    )
}