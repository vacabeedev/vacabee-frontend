import '../../styles/pages/_verify-email.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import checkVerify from '../../public/images/check-verify.png'

export default function EmailSent() {
  return (
    <div>
        <div className="container w-full h-full   bg-cover bg-center">
            <div className="verify h-screen w-full">
                
                <div className="verify--content flex flex-col  h-screen justify-center items-center">
                    <div className="verify--logo mx-auto justify-center pb-20  ">
                    <Image 
                        src={vacabeeLogo}
                        width={280}
                        height={90}
                        alt='Logo Vacabee'/>
                    </div>
                    <div className="verify--box flex justify-center items-center gap-x-8">
                        <div className="verify--info  text-center">
                            <h1 className='text-white font-bold text-4xl '>Please check your inbox.</h1>
                            <h3 className='text-white text-2xl py-5'>Verification email has been sent.</h3>
                        </div>
                        
                    </div>
                    
                </div>
            </div>
        </div>
    </div>
  )
}
