
import './_mrbee.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import mrbeeLogo from '../../public/images/mrbee-logo-250.png'
import mrBeev1 from'../../public/images/mrbee-face-500.png'
import mrbeeHomeIcon from '../../public/images/home-icon.png'
import Link from 'next/link'
import { MrbeeMenu } from '@/components/layout/mrbeeMenu'
import { Challenge } from '@/components/Challenge'
import { Itinerary } from '@/components/Itinerary'
import { Chat } from '@/components/Chat'



export default function MrBee (){
    return (
        <div className="mrbee container">
            <div className="mrbee-header flex justify-between">
                <div className="mrbee--headerHome">
                <Link href={'/'}>
                    <Image 
                    className='mx-auto pr-6'
                    src={mrbeeHomeIcon}
                    width={70}
                    height={70}
                    alt='Logo MrBee'/>
                    </Link>
                </div>
                <div className="mrbee--headerLogo flex items-center">
                    <div>
                        <Link href={'/'}>
                            <Image 
                            className='mx-auto pr-6'
                            src={mrbeeLogo}
                            width={150}
                            height={70}
                            alt='Logo MrBee'/>
                        </Link>
                    </div>
                    <div>
                        <Image 
                        className='mx-auto pr-6'
                        src={mrBeev1}
                        width={80}
                        height={80}
                        alt='mrbee'/>
                    </div>
                </div>
            </div>
            <div className="mrbee-content">
                {/* <Challenge></Challenge> */}
                {/* <Itinerary></Itinerary> */}
                <Chat></Chat>
            </div>

            <div className="mrbee-menu  mt-6 flex justify-center">
                <MrbeeMenu></MrbeeMenu>
            </div>
        </div>
    )
}
