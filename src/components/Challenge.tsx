import '../styles/components/_challenge.scss'
import '../styles/_button.scss'
import Image from 'next/image'
import Link from 'next/link'
import waIcon from '../public/images/share-whatsapp.png'
import saveIcon from '../public/images/save-icon.png'
import twIcon from '../public/images/share-twitter.png'
import { useEffect, useState } from 'react'
//TODO: change to mrbeeAI
// import { chatWithAI4k } from '@/util/mrbeeAI'
import { chatWithAI4k } from '@/util/mrbeeAI-on-front'


export const Challenge = (objectIn:any) =>{
    const data = objectIn.data; //TODO:
    
	const [location, setLocation] = useState("");
	const handleChangeLocation = (event:any) => {
        setLocation(event.target.value);
	};
    
	const [output, setOutput] = useState("");	

    
    const [messages, setMessages] = useState<any[]>([]);
    const [aiResponse, setAiResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [showOutput, setShowOutput] = useState(false); // Track the visibility of the output


	const submitFunction = async (e:any) => {
		e.preventDefault();


		if (!location) {
			setOutput("Please enter desired location.");
			return;
        }

        setOutput("Loading...");

		try{
			setSubmitEnabled(false);
            
            setLoading(true);
            setShowOutput(false); // Hide the output before loading new content
        
            const newMessages = [...messages, { role: 'user', content: location }];
            setMessages(newMessages as []);
        
            const aiResponse = await chatWithAI4k(newMessages);
            setAiResponse(aiResponse ? aiResponse : '');  // split the aiResponse into an array by newline
            setOutput(aiResponse? aiResponse : '');  // split the aiResponse into an array by newline
        
            setLoading(false);
            setShowOutput(true); // Show the output after loading is complete
	
            setSubmitEnabled(true);
		}
        catch(err:any){
            if(err.response?.data?.errors){
                setOutput(err.response?.data?.errors[0]);
            }else{
                setOutput("Unknown error occured.");
            }
			setSubmitEnabled(true);
        }
	};
	
	const [submitEnabled, setSubmitEnabled] = useState(true);

    useEffect(() => {
        setMessages([
          {
            role: 'system',
            content: 'You suggest a quick and fun, easy-to-do travel challenge based on the location.',
          },
        ]);
      }, []);
      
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
            <form>
                <div className="challenge-content mt-6   flex flex-col justify-between ">
                    <div className="challenge--contentOut p-10">
                        <p>{output}</p>
                    </div>
                <div className="challenge--contentIn pb-6 ">
                    <div className='challenge--input text-center pb-2'>
                        <input  type="text" id='challenge-location' name='input-location'
                            onChange={handleChangeLocation}
                            required placeholder='Enter a location here' className='challenge--inputLocation p-2 pl-4  border  rounded-3xl  placeholder-gray-500 mb-2' />
                    </div>
                    <div className='challenge--btn flex justify-center mx-auto'>
                        <button type="submit" disabled={!submitEnabled} onClick={submitFunction}  className='btn'>Create a Challenge</button>
                    </div>
                </div>
                </div>
            </form>
        </div>
    )
}