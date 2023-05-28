import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'

export default function Page404() {
  return (
    <div className="container w-full h-full flex justify-center item-center align-middle">
        <div className="page404">
            <div className="signup--logo pb-6  ">
                <Image 
                className='mx-auto'
                src={vacabeeLogo}
                width={200}
                height={70}
                alt='Logo Vacabee'/>
            </div>
        </div>
    </div>
  )
}

