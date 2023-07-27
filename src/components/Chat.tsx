import '../styles/components/_chat.scss'
import '../styles/_button.scss'
import Image from 'next/image'
import Link from 'next/link'
import waIcon from '../public/images/share-whatsapp.png'
import saveIcon from '../public/images/save-icon.png'
import twIcon from '../public/images/share-twitter.png'
import chatBotIcon from '../public/images/chat-icon-face.png'
import sendIcon from '../public/images/send-message-icon.png'

export const Chat = (objectIn:any) =>{
    const data = objectIn.data; //TODO:
    return(
        <div className="chat">
            <div className="chat-header flex justify-between">
                <div className="chat--headerLeft">
                    <p>Travel Chat</p>
                    <h1>Talk to Mr.Bee and find out anything about travel</h1>
                </div>
                <div className="chat--headerRight justify-center items-center ">
                    <p>Share and save your trip</p>
                    <div className="chat--headerIcons  flex flex-row justify-center mx-auto">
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
            
            <div className="chat-contentBox flex flex-col flex-grow w-full  overflow-hidden">
                <div className="chat-content flex flex-col flex-grow h-0 p-4 overflow-auto ">
                    <div className="chat--outMessage flex w-full mt-2 space-x-3">
                        <div>
                            <div className="chat--firstMessage  p-6">
                                <h1 className="text-sm">Hello fellow traveler!</h1>
                                <p className='text-sm text-white italic'>What is your mind?</p>
                            </div>
                            <span className="text-xs text-gray-500 leading-none">2 min ago</span>
                        </div>
                    </div>
                    <div className="chat--inMessage flex w-full mt-2 space-x-3 max-w-xs ml-auto justify-end">
                        <div>
                            <div className="chat--userMessage  p-6 ">
                                <p className="text-sm">Do you have any tips for designing a perfect vacation?</p>
                            </div>
                            <span className="text-xs text-gray-500 leading-none">2 min ago</span>
                        </div>
                    </div>
                    <div className="chat--outMessage flex w-full mt-2 space-x-3">
                        <div>
                            <div className="chat--firstMessage  p-6">
                                <p className='text-sm text-white '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vel ipsa commodi illum saepe numquam maxime asperiores voluptate si</p>
                            </div>
                            <span className="text-xs text-gray-500 leading-none">now</span>
                        </div>
                    </div>
                    <div className="chat--outMessage flex w-full mt-2 space-x-3">
                        <div className="flex-shrink-0 mt-2 rounded-full">
                        <Image 
                            src={chatBotIcon}
                            width={45}
                            height={45}
                            alt='MrBee Bot Icon'/>
                        </div>
                        <div>
                            <div className="chat--typingMessage justify-center  p-4 rounded-r-xl rounded-tl-xl">
                                <div className="chat--typing ">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                </div>
                            </div>
                            <span className="text-xs text-gray-500 leading-none">typing</span>
                        </div>
                    </div> 
                    
                
                </div>



                <div className="chat--action  flex   p-4">
			        {/* <input className="chat--input basis-11/12 mr-4 items-center px-3 text-sm" type="text" placeholder="Ask me something..."/> */}
                    <textarea id="message" rows={1} className="chat--input block  align-middle basis-11/12  items-center mx-4 p-2.5 text-sm" placeholder="Ask me something...."></textarea>

                    <button type="button" className="chat--sendBtn text-center inline-flex items-center pr-2">
                    
                    <svg className='pl-1' enable-background="new 0 0 32 32" height="24" viewBox="0 0 32 32" width="24" xmlns="http://www.w3.org/2000/svg"><g id="Layer_13"><g><g><path d="m2.001 21.223c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l2.862-2.862c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-2.862 2.862c-.175.176-.405.264-.636.264z"/></g><g><path d="m4.318 28.583c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l5.384-5.384c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-5.384 5.385c-.176.176-.406.263-.636.263z"/></g><g><path d="m11.678 30.9c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l2.862-2.862c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-2.862 2.862c-.175.176-.405.264-.636.264z"/></g></g><path d="m27.473 2.084-23.504 7.01c-1.775.529-1.899 2.995-.187 3.7l10.092 4.159c.044-.107.108-.207.195-.293l5.161-5.161c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-5.161 5.161c-.087.087-.187.152-.294.196l4.161 10.097c.704 1.709 3.166 1.585 3.694-.187l7.012-23.513c.446-1.494-.946-2.886-2.441-2.441z"/></g></svg>
                    </button>

		        </div>
            </div>
        </div>
    )
}