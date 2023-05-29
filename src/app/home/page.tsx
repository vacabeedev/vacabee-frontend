'use client';
import "../../styles/pages/_home.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import logoutVacabee from "../../public/images/logout-vacabee.png";
import travelImg from "../../public/images/travel.png";
import educationImg from "../../public/images/education.png"
import experienceImg from "../../public/images/experience-coach.png"
import settingsImg from "../../public/images/settings.png"

import Link from "next/link";
import { removeToken, validateToken } from "@/util/auth";
import { useRouter } from 'next/navigation'
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";

export default function Home() {

  const router = useRouter();

	const [validated, setValidated] = useState(false);  
	const [isWeb3, setIsWeb3] = useState(false);

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(!(validateTokenData && validateTokenData.tokenValid)){
        router.push('/sign-in');
      }else if(validateTokenData && validateTokenData.tokenValid && !validateTokenData.hasNft){
        router.push('/membership');
      }
      else{
        setIsWeb3(validateTokenData.isWeb3);
        setValidated(true);
      }
    }
    validateTokenTemp();
  },[router]);

	const logoutFunction = async () => {
		try{
      removeToken();
			router.push('/sign-in');
		}
		catch{
		}
	};

  if(!validated){
    return (<Loading/>)
  }

  return (
    <div className="container w-full   h-full  mx-auto flex bg-cover bg-center ">
      <div className="home w-full">
        <div className="home--header pt-5 mx-12 flex justify-between">
          <div className="home--logo pt-5">
            <Link href={"/"}>
              <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
            </Link>
          </div>
          <div className="home--actions flex gap-x-4">
          <Link href='/settings-page' className="hover:scale-110">
              <Image src={settingsImg} width={40} height={40} alt="Profile" />
            </Link>
            <a onClick={logoutFunction} style={{cursor: 'pointer'}} className="hover:scale-110">
              <Image src={logoutVacabee} width={40} height={40} alt="Logout" />
            </a>
          </div>
        </div>
        <div className="home--cardBox p-10 w-full flex  gap-x-6 ">
          <div className=" home--card mt-4 rounded-2xl justify-center   ">
          <div className="home--cartItem max-w-sm bg-white/5   hover:bg-black/25 border border-gray-200    rounded-3xl shadow">
              <Link href="#">
                <Image
                  className="rounded-t-lg mx-auto"
                  src={travelImg}
                  width={400}
                  height={400}
                  alt="Travel Vacabee"
                />
              </Link>
              <div className="p-4 text-center">
                <Link href="#">
                  <h5 className="mb-2 text-2xl font-bold tracking-tight text-white">
                    Travel
                  </h5>
                  <p className="mb-3 font-normal text-gray-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
                  </p>
                </Link>
                <button className="btn mt-5 ">Open</button>
              </div>
            </div>
          </div>
          <div className="home--card  mt-4">
          <div className="home--cartItem max-w-sm bg-white/5 hover:bg-black/25 border border-gray-200 rounded-3xl shadow">
              <Link href="#">
                <Image
                  className="rounded-t-lg mx-auto"
                  src={educationImg}
                  width={400}
                  height={400}
                  alt="Travel Vacabee"
                />
              </Link>
              <div className="p-5 text-center">
                <Link href="#">
                  <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Education
                  </h5>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
                  </p>
                </Link>
                <button className="btn mt-5">Open</button>
              </div>
            </div>
          </div>
          <div className="home--card mt-4">
          <div className="home--cartItem max-w-sm bg-white/5 hover:bg-black/25 border border-gray-200 rounded-3xl shadow">
              <Link href="#">
                <Image
                  className="rounded-t-lg mx-auto"
                  src={experienceImg}
                  width={400}
                  height={400}
                  alt="Travel Vacabee"
                />
              </Link>
              <div className="p-5 text-center">
                <Link href="#">
                  <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Experience coach
                  </h5>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
                  </p>
                </Link>
                <button className="btn mt-5">Open</button>
              </div>
            </div>
          
        
          </div>
        </div>
      </div>
    </div>
  );
}
