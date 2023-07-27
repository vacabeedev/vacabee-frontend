import '../styles/components/_challenge.scss'
import '../styles/_button.scss'
import Image from 'next/image'
import Link from 'next/link'
import waIcon from '../public/images/share-whatsapp.png'
import saveIcon from '../public/images/save-icon.png'
import twIcon from '../public/images/share-twitter.png'


export const Challenge = () =>{
    return(
        <div className="challenge">
            <div className="challenge-header flex justify-between">
                <div className="challenge--headerLeft">
                    <p>Travel Challenge</p>
                    <h1>Ready for a travel challenge?</h1>
                </div>
                <div className="challenge--headerRight justify-center items-center ">
                    <p>Share and save your trip</p>
                    <div className="challenge--headerIcons  flex flex-row justify-center mx-auto">
                        <Link href={'/'}>
                            <Image 
                            className='mx-auto p-2'
                            src={saveIcon}
                            width={50}
                            height={50}
                            alt='Save Icon'/>
                        </Link>
                        <Link href={'/'}>
                            <Image 
                            className='mx-auto p-2'
                            src={waIcon}
                            width={50}
                            height={50}
                            alt='Share whatsapp'/>
                        </Link>
                        <Link href={'/'}>
                            <Image 
                            className='mx-auto p-2'
                            src={twIcon}
                            width={50}
                            height={50}
                            alt='Share Twitter'/>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="challenge-content mt-6   flex flex-col justify-between ">
                <div className="challenge--contentOut p-10">
                    <p>Output </p>
                </div>
               <div className="challenge--contentIn pb-6 ">
                <div className='challenge--input text-center pb-2'>
                    <input  type="text" id='challenge-location' name='input-location' required placeholder='Enter a location here' className='challenge--inputLocation p-2 pl-4  border  rounded-3xl  placeholder-gray-500 mb-2' />
                </div>
                <div className='challenge--btn flex justify-center mx-auto'>
                    <button className='btn'>Create a Challenge</button>
                </div>
               </div>
            </div>
        </div>
    )
}