'use client';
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

import '../../styles/components/_mrbee-menu.scss'
import challengeIcon from '../../public/icons/challenge-icon.svg'
import iteneraryIcon from '../../public/icons/itinerary-icon.svg'
import chatIcon from '../../public/icons/chat-icon.svg'
import vibesIcon from '../../public/icons/vibes-icon.svg'
import quizIcon from '../../public/icons/quiz-icon.svg'

// import { MrbeeMenu } from '@/components/layout/mrbeeMenu'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react';
import { validateToken } from '@/util/auth';
import { Loading } from '@/components/Loading';



export default function MrbeeHome (params:any){

    const data = (params && params.searchParams && params.searchParams.data) ? params.searchParams.data : null;

    const router = useRouter();
	const [validated, setValidated] = useState(false);
    
  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(!(validateTokenData && validateTokenData.tokenValid)){
        router.push('/sign-in');
      }else if(validateTokenData && validateTokenData.tokenValid && !validateTokenData.hasNft){
        router.push('/membership');
      }
      else{
        setValidated(true);
      }
    }
    validateTokenTemp();
  },[router]);
  
  if(!validated){
    return (<Loading/>)
  }

  return (
    <div className="mrbeehome  container">
        <div className="mrbeehome--header flex justify-between">
            <div className="mrbeehome--headerTxt text-white">
                <h2 className='font-bold text-3xl text-white'>Hey Kris  <span className='text-xl font-normal pl-3'>What can i do for you?</span></h2>
            </div>
            <div className="mrbeehome-logo">
                <Link href={'/mrbee-home'}>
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
                            <Link href={`/mrbee?option=challenge&data=${data}`}>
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
                        <Link href={`/mrbee?option=challenge&data=${data}`}  className='btnCard'>Create a Challenge</Link>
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
                                <Link href={`/mrbee?option=chat&data=${data}`}>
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
                            <Link href={`/mrbee?option=chat&data=${data}`}  className='btnCard'>Chat with Mr. Bee</Link>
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
                            <Link href={`/mrbee?option=itinerary&data=${data}`}>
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
                        <Link href={`/mrbee?option=itinerary&data=${data}`}  className='btnCard'>Build an Itinerary</Link>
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
                                <Link href={`/mrbee?option=vibes&data=${data}`}>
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
                            <Link href={`/mrbee?option=vibes&data=${data}`}  className='btnCard'>Get vibe suggestions</Link>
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
                                <Link href={`/mrbee?option=quiz&data=${data}`}>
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
                            <Link href={`/mrbee?option=quiz&data=${data}`}  className='btnCard'>Take a travel quiz</Link>
                            </div>
                </div>
            </div>
            <div className="mrbeehome--menu  mt-6 flex justify-center">
            <div className="mrbeemenu p-4">
                <div className="mrbeemenu--box flex justify-center gap-x-6 p-4">
                    <div className="mrbeemenu--item1 basis-1/5">
                            <div className="group relative  flex justify-center">
                            <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">✨ Travel Challenge!</span>
                                <Link href={`/mrbee?option=challenge&data=${data}`}>
                                    <Image 
                                    className='mx-auto '
                                    src={challengeIcon}
                                    width={40}
                                    height={40}
                                    alt='Arrow back'/>
                                </Link> 
                            </div>

                            {/* <Link href={'/'}>
                                <Image 
                                className='mx-auto pr-6'
                                src={challengeIcon}
                                width={60}
                                height={60}
                                alt='Arrow back'/>
                            </Link> */}
                        
                    </div>
                    <div className="mrbeemenu--item2 basis-1/5">
                            <Link href={`/mrbee?option=itenerary&data=${data}`}>
                                <Image 
                                className='mx-auto '
                                src={iteneraryIcon}
                                width={40}
                                height={40}
                                alt='Arrow back'/>
                            </Link>
                    </div>
                    <div className="mrbeemenu--item3 basis-1/5">
                            <Link href={`/mrbee?option=chat&data=${data}`}>
                                <Image 
                                className='mx-auto '
                                src={chatIcon}
                                width={40}
                                height={40}
                                alt='Arrow back'/>
                            </Link>
                    </div>
                    <div className="mrbeemenu--item4  flex align-middle text-center justify-center items-center basis-1/5">
                        
                        <div>
                            <Link href={`/mrbee?option=vibes&data=${data}`}>
                            
                                <Image 
                                className='mx-auto '
                                src={vibesIcon}
                                width={40}
                                height={40}
                                alt='Arrow back'/>
                            
                            </Link>
                            </div>
                            {/* <div className='text-white'>Vibe</div> */}
                    </div>
                    <div className="mrbeemenu--item5 basis-1/5">
                            <Link href={`/mrbee?option=quiz&data=${data}`}>
                                <Image 
                                className='mx-auto'
                                src={quizIcon}
                                width={40}
                                height={40}
                                alt='Arrow back'/>
                            </Link>
                    </div>
                    </div>
                </div>
            </div>
        </div>
   

    </div>
  )
}
