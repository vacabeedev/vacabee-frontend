
import './_mrbee-home.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import mrbeeLogo from '../../public/images/mrbee-logo-250.png'
import challengeCardIcon from '../../public/images/challenge-card-icon.png'
import chatCardIcon from '../../public/images/chat-card-icon.png'
import itenararyCardIcon from '../../public/images/itinerary-card-icon.png'
import vibesCardIcon from '../../public/images/vibes-card-icon.png'
import quizCardIcon from '../../public/images/quiz-card-icon.png'
import arrowBack from '../../public/icons/arrow-right.svg'
import mrBeev1 from'../../public/images/mrbee-face-500.png'
import Link from 'next/link'
import { MrbeeMenu } from '@/components/layout/mrbeeMenu'



export default function MrbeeHome (){
  return (
    <div className="mrbeehome  container">
        <div className="mrbeehome--header flex justify-between">
            <div className="mrbeehome--headerTxt text-white">
                <h2 className='font-bold text-3xl text-white'>Hey Kris  <span className='text-xl font-normal pl-3'>What can i do for you?</span></h2>
            </div>
            <div className="mrbeehome-logo">
                <Link href={'/'}>
                <Image 
                className='mx-auto pr-6'
                src={mrbeeLogo}
                width={180}
                height={70}
                alt='Logo MrBee'/>
                </Link>
            </div>
        </div>
        <div className="mrbeehome--content py-10">
            <div className="mrbeehome--first mx-8 flex flex-row gap-4 flex-wrap justify-center">
                <div className="mrbeehome--card  basis-2/5">
                    <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                        <div className="mrbeehome--cardicon">
                            <Image 
                            className='mx-auto pr-6'
                            src={challengeCardIcon}
                            width={70}
                            height={70}
                            alt='Card Icon Challenge'/>
                        </div>
                        <div className="mrbeehome--cardarrow">
                            <Link href={'/'}>
                            <Image 
                            className='mx-auto pr-6'
                            src={arrowBack}
                            width={50}
                            height={60}
                            alt='Arrow back'/>
                            </Link>
                        </div>
                    </div>
                    <div className="mrbeehome--cardContent px-8 pt-8 ">
                        <h2 className='mrbeehome--cardsub'>Subtitle goes here</h2>
                        <h1 className='mrbeehome--cardtitle'>Ready for a<br/> travel  challenge?</h1>
                    </div>
                    <div className="mrbeehome--cardbtnWide pr-8 mt-2 mb-2  flex justify-end ">
                        <Link href={'/'}  className='btnCard'>Create a Challenge</Link>
                    </div>
                </div>
                <div className="mrbeehome--card basis-1/4">
                    <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                            <div className="mrbeehome--cardicon">
                                <Image 
                                className='mx-auto pr-6'
                                src={chatCardIcon}
                                width={70}
                                height={70}
                                alt='Card Icon Challenge'/>
                            </div>
                            <div className="mrbeehome--cardarrow">
                                <Link href={'/'}>
                                <Image 
                                className='mx-auto pr-6'
                                src={arrowBack}
                                width={50}
                                height={60}
                                alt='Arrow back'/>
                                </Link>
                            </div>
                        </div>
                        <div className="mrbeehome--cardContent  px-8 pt-8  ">
                            <h2 className='mrbeehome--cardsub'>Subtitle goes here</h2>
                            <h1 className='mrbeehome--cardtitle'>CHAT</h1>
                        </div>
                        <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                            <Link href={'/'}  className='btnCard'>Chat with Mr. Bee</Link>
                            </div>
                </div>
                <div className="mrbeehome--mascot basis-1/4">
                        <Image 
                        className='mx-auto pr-6'
                        src={mrBeev1}
                        width={300}
                        height={180}
                        alt='Card Icon Challenge'/>
                </div>
            </div>
            <div className="mrbeehome--second mx-8 mt-4 gap-4 flex-wrap flex flex-row justify-center">
                <div className="mrbeehome--card basis-2/5">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                        <div className="mrbeehome--cardicon">
                            <Image 
                            className='mx-auto pr-6'
                            src={itenararyCardIcon}
                            width={70}
                            height={70}
                            alt='Card Icon Challenge'/>
                        </div>
                        <div className="mrbeehome--cardarrow">
                            <Link href={'/'}>
                            <Image 
                            className='mx-auto pr-6'
                            src={arrowBack}
                            width={50}
                            height={60}
                            alt='Arrow back'/>
                            </Link>
                        </div>
                    </div>
                    <div className="mrbeehome--cardContent px-8 pt-8 ">
                        <h2 className='mrbeehome--cardsub'>Subtitle goes here</h2>
                        <h1 className='mrbeehome--cardtitle'>Want to create<br/> a perfect trip?</h1>
                    </div>
                    <div className="mrbeehome--cardbtnWide pr-8 mt-2 mb-2  flex justify-end ">
                        <Link href={'/'}  className='btnCard'>Build an Itinerary</Link>
                    </div>
                </div>
                <div className="mrbeehome--card basis-1/4">
                    <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                            <div className="mrbeehome--cardicon">
                                <Image 
                                className='mx-auto pr-6'
                                src={vibesCardIcon}
                                width={70}
                                height={70}
                                alt='Card Icon Challenge'/>
                            </div>
                            <div className="mrbeehome--cardarrow">
                                <Link href={'/'}>
                                <Image 
                                className='mx-auto pr-6'
                                src={arrowBack}
                                width={50}
                                height={60}
                                alt='Arrow back'/>
                                </Link>
                            </div>
                        </div>
                        <div className="mrbeehome--cardContent  px-8 pt-8  ">
                            <h2 className='mrbeehome--cardsub'>Subtitle goes here</h2>
                            <h1 className='mrbeehome--cardtitle'>VIBES</h1>
                        </div>
                        <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                            <Link href={'/'}  className='btnCard'>Get vibe suggestions</Link>
                            </div>
                </div>
                <div className="mrbeehome--card basis-1/4">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                            <div className="mrbeehome--cardicon">
                                <Image 
                                className='mx-auto pr-6'
                                src={quizCardIcon}
                                width={70}
                                height={70}
                                alt='Card Icon Challenge'/>
                            </div>
                            <div className="mrbeehome--cardarrow">
                                <Link href={'/'}>
                                <Image 
                                className='mx-auto pr-6'
                                src={arrowBack}
                                width={50}
                                height={60}
                                alt='Arrow back'/>
                                </Link>
                            </div>
                        </div>
                        <div className="mrbeehome--cardContent  px-8 pt-8  ">
                            <h2 className='mrbeehome--cardsub'>Subtitle goes here</h2>
                            <h1 className='mrbeehome--cardtitle'>QUIZ</h1>
                        </div>
                        <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                            <Link href={'/'}  className='btnCard'>Take a travel quiz</Link>
                            </div>
                </div>
            </div>
            <div className="mrbeehome--menu  mt-6 flex justify-center">
                <MrbeeMenu></MrbeeMenu>
            </div>
        </div>
   

    </div>
  )
}
