import '../../styles/components/_mrbee-menu.scss'
import Link from 'next/link'
import Image from 'next/image'
import challengeIcon from '../../public/icons/challenge-icon.svg'
import iteneraryIcon from '../../public/icons/itinerary-icon.svg'
import chatIcon from '../../public/icons/chat-icon.svg'
import vibesIcon from '../../public/icons/vibes-icon.svg'
import quizIcon from '../../public/icons/quiz-icon.svg'


export const MrbeeMenu = () => {
    return(
       <div className="mrbeemenu p-4">
        <div className="mrbeemenu--box flex justify-center gap-x-6 p-6">
           <div className="mrbeemenu--item1 basis-1/5">
                <Link href={'/'}>
                   
                    <Image 
                    className='mx-auto pr-6'
                    src={challengeIcon}
                    width={60}
                    height={60}
                    alt='Arrow back'/>

                </Link>
           </div>
           <div className="mrbeemenu--item2 basis-1/5">
                <Link href={'/'}>
                    <Image 
                    className='mx-auto pr-6'
                    src={iteneraryIcon}
                    width={60}
                    height={60}
                    alt='Arrow back'/>
                </Link>
           </div>
           <div className="mrbeemenu--item3 basis-1/5">
                <Link href={'/'}>
                    <Image 
                    className='mx-auto pr-6'
                    src={chatIcon}
                    width={60}
                    height={60}
                    alt='Arrow back'/>
                </Link>
           </div>
           <div className="mrbeemenu--item4  flex align-middle text-center justify-center items-center basis-1/5">
              
            <div>
                <Link href={'/'}>
                
                    <Image 
                    className='mx-auto pr-6'
                    src={vibesIcon}
                    width={60}
                    height={60}
                    alt='Arrow back'/>
                   
                </Link>
                </div>
                {/* <div className='text-white'>Vibe</div> */}
           </div>
           <div className="mrbeemenu--item5 basis-1/5">
                <Link href={'/'}>
                    <Image 
                    className='mx-auto pr-6'
                    src={quizIcon}
                    width={60}
                    height={60}
                    alt='Arrow back'/>
                </Link>
           </div>
        </div>
       </div>
    )
}