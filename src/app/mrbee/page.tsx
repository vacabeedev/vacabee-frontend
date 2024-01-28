"use client";
import "./_mrbee.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import mrbeeLogo from "../../public/images/mrbee-logo-250.png";
import mrBeev1 from "../../public/images/mrbee-face-500.png";
import mrbeeHomeIcon from "../../public/images/home-icon.png";

import "../../styles/components/_mrbee-menu.scss";
import challengeIcon from "../../public/icons/challenge-icon.svg";
import iteneraryIcon from "../../public/icons/itinerary-icon.svg";
import chatIcon from "../../public/icons/chat-icon.svg";
import vibesIcon from "../../public/icons/vibes-icon.svg";
import quizIcon from "../../public/icons/quiz-icon.svg";

import Link from "next/link";
// import { MrbeeMenu } from '@/components/layout/mrbeeMenu'
import { Challenge } from "@/components/Challenge";
import { Itinerary } from "@/components/Itinerary";
import { Chat } from "@/components/Chat";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";
import { shouldUserPay, validateToken } from "@/util/auth";
import {
  IUserPreferencesContext,
  useUserPreferencesContext,
} from "@/util/mrbeeContext";
import {
  getUserPreferencesBackend,
  setUserPreferencesBackend,
} from "@/util/mrbeeHelpers";
import { Quiz } from "@/components/Quiz";
import { Vibe } from "@/components/Vibe";

export default function MrBee(params: any) {
  const option =
    params && params.searchParams && params.searchParams.option
      ? params.searchParams.option
      : null;
  const data =
    params && params.searchParams && params.searchParams.data
      ? params.searchParams.data
      : null;

  const router = useRouter();
  const [validated, setValidated] = useState(false);

  const { setUserPreferences } =
    useUserPreferencesContext() as IUserPreferencesContext;

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (shouldUserPay(validateTokenData)) {
        if(validateTokenData.isWeb3){
          router.push(`/checkout?${validateTokenData.isWeb3 ? 'isCrypto=true' : ""}&type=MEMBERSHIP&tier=0`);
        }
      } else {
        if (!option) {
          router.push("/mrbee-home");
        } else {
          checkUserAI();
          setValidated(true);
          setActiveOption(option);
        }
      }
    };
    validateTokenTemp();
  }, [router]);

  const checkUserAI = async () => {
    const userPref = await getUserPreferencesBackend();
    setUserPreferences(userPref);
  };

  const [activeOption, setActiveOption] = useState<string | null>(null);

  const handleOptionChallenge = () => {
    setActiveOption("challenge");
  };
  const handleOptionItenerary = () => {
    setActiveOption("itinerary");
  };
  const handleOptionChat = () => {
    setActiveOption("chat");
  };
  const handleOptionVibes = () => {
    setActiveOption("vibe");
  };
  const handleOptionQuiz = () => {
    setActiveOption("quiz");
  };

  if (!validated) {
    return <Loading />;
  }

  return (
    <div className="mrbee container">
      <div className="mrbee-header flex justify-between">
        <div className="mrbee--headerHome">
          <Link href={"/mrbee-home"}>
            <Image
              className="mx-auto pr-6"
              src={mrbeeHomeIcon}
              width={70}
              height={70}
              alt="Logo MrBee"
            />
          </Link>
        </div>
        <div className="mrbee--headerLogo flex items-center">
          <div>
            <Link href={"/"} passHref={true} legacyBehavior>
              <a>
                <Image
                  className="mx-auto pr-6"
                  src={mrbeeLogo}
                  width={150}
                  height={70}
                  alt="Logo MrBee"
                />
              </a>
            </Link>
          </div>
          <div>
            <Image
              className="mx-auto pr-6"
              src={mrBeev1}
              width={80}
              height={80}
              alt="mrbee"
            />
          </div>
        </div>
      </div>
      <div className="mrbee-content">
        {activeOption === "challenge" ? (
          <Challenge {...{ data }}></Challenge>
        ) : null}
        {activeOption === "itinerary" ? (
          <Itinerary {...{ data }}></Itinerary>
        ) : null}
        {activeOption === "chat" ? <Chat {...{ data }}></Chat> : null}
        {activeOption === "vibe" ? <Vibe {...{ data }}></Vibe> : null}
        {activeOption === "quiz" ? <Quiz {...{ data }}></Quiz> : null}
      </div>

      <div className="mrbee-menu  mt-6 flex justify-center ">
        <div className="mrbeemenu p-2">
          <div className="mrbeemenu--box flex justify-center gap-x-6 p-2 items-center align-middle">
            <div className="mrbeemenu--item1 basis-1/5 text-center">
              <div className="group relative  flex justify-center">
                <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                  ✨ Travel Challenge!
                </span>
                <button onClick={handleOptionChallenge}>
                  <Image
                    className="mx-auto "
                    src={challengeIcon}
                    width={40}
                    height={40}
                    alt="Arrow back"
                  />
                </button>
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
            <div className="mrbeemenu--item2 basis-1/5 text-center">
            <div className="group relative  flex justify-center">
                <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                  ✨ Travel Itinerary!
                </span>
              <button onClick={handleOptionItenerary}>
                <Image
                  className="mx-auto "
                  src={iteneraryIcon}
                  width={40}
                  height={40}
                  alt="Arrow back"
                />
              </button>
              </div>
            </div>
            <div className="mrbeemenu--item3 basis-1/5 text-center">
            <div className="group relative  flex justify-center">
                <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                  ✨ Mrbee Chat!
                </span>
              <button onClick={handleOptionChat}>
                <Image
                  className="mx-auto "
                  src={chatIcon}
                  width={40}
                  height={40}
                  alt="Arrow back"
                />
              </button>
              </div>
            </div>
            {/* <div className="mrbeemenu--item4   basis-1/5 text-center">
              <div className="group relative  flex justify-center">
                <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                  ✨ Vibe Suggestions!
                </span>
                <button onClick={handleOptionVibes}>
                  <Image
                    className="mx-auto "
                    src={vibesIcon}
                    width={40}
                    height={40}
                    alt="Arrow back"
                  />
                </button>
              </div>
            </div> */}
            <div className="mrbeemenu--item5 basis-1/5 text-center">
            <div className="group relative  flex justify-center">
                <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                  ✨ Vibes
                </span>
              <button onClick={handleOptionVibes}>
                <Image
                  className="mx-auto"
                  src={vibesIcon}
                  width={40}
                  height={40}
                  alt="Arrow back"
                />
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
