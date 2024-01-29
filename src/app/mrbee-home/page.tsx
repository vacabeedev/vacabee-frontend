"use client";
import "./_mrbee-home.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import mrbeeLogo from "../../public/images/mrbee-logo-250.png";
import challengeCardIcon from "../../public/images/challenge-card-icon.png";
import chatCardIcon from "../../public/images/chat-card-icon.png";
import itenararyCardIcon from "../../public/images/itinerary-card-icon.png";
import vibesCardIcon from "../../public/images/vibes-card-icon.png";
import quizCardIcon from "../../public/images/quiz-card-icon.png";
import arrowBack from "../../public/icons/arrow-right.svg";
import mrBeev1 from "../../public/images/mrbee-face-500.png";
import Link from "next/link";
import mrbeeHomeIcon from "../../public/images/home-icon.png";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";

import "../../styles/components/_mrbee-menu.scss";
import challengeIcon from "../../public/icons/challenge-icon.svg";
import iteneraryIcon from "../../public/icons/itinerary-icon.svg";
import chatIcon from "../../public/icons/chat-icon.svg";
import vibesIcon from "../../public/icons/vibes-icon.svg";
import quizIcon from "../../public/icons/quiz-icon.svg";

// import { MrbeeMenu } from '@/components/layout/mrbeeMenu'
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { shouldUserPay, validateToken } from "@/util/auth";
import { Loading } from "@/components/Loading";
import { InfoModalMrBee } from "@/components/InfoModalMrBee";

export default function MrbeeHome(params: any) {
  const data =
    params && params.searchParams && params.searchParams.data
      ? params.searchParams.data
      : null;

  const router = useRouter();
  const [validated, setValidated] = useState(false);
  const [fullname, setFullname] = useState("User");

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (shouldUserPay(validateTokenData)) {
        if(validateTokenData.isWeb3){
          router.push(`/checkout?${validateTokenData.isWeb3 ? 'isCrypto=true&' : ""}type=MEMBERSHIP&tier=0`);
        }
      } else {
        setFullname(validateTokenData.fullname);
        setValidated(true);
      }
    };
    validateTokenTemp();
  }, [router]);

  const [showInfoModal, setShowInfoModal] = useState(false);

  if (!validated) {
    return <Loading />;
  }

  return (
    <>
      <div className="mrbeehome  container">
        <div className="mrbeehome--logoMobile flex justify-center items-center flex-col pt-4 mx-auto">
          <Link href={"/"} passHref={true} legacyBehavior>
            <a>
              <Image
                src={vacabeeLogo}
                width={150}
                height={70}
                alt="Logo Vacabee"
              />
            </a>
          </Link>
        </div>
        <div className="mrbeehome--header flex justify-between">
          <div className="mrbeehome--headerTxt   text-white">
            <h2 className="font-bold text-3xl text-white">Hey {fullname} </h2>
            <span className="text-xl font-normal">What can i do for you?</span>
          </div>
          <div className="mrbeehome--logoPC">
            <Link href={"/"} passHref={true} legacyBehavior>
              <a>
                <Image
                  src={vacabeeLogo}
                  width={150}
                  height={70}
                  alt="Logo Vacabee"
                />
              </a>
            </Link>
          </div>
          <div className="mrbeehome-logo flex">
            <Link href={"/mrbee-home"} passHref={true} legacyBehavior>
              <a>
                <Image
                  className="mx-auto pr-6"
                  src={mrbeeLogo}
                  width={180}
                  height={70}
                  alt="Logo MrBee"
                />
              </a>
            </Link>

            <Image
              className="mascot-logo mx-auto pr-6"
              src={mrBeev1}
              width={80}
              height={40}
              alt="Card Icon Challenge"
            />
          </div>
        </div>

        <div className="mrbeehome--content flex justify-center items-center py-10">
          <div className="mrbeehome--contentBox flex flex-col basis-3/4">
            <div className="mrbeehome--first flex flex-row gap-4 flex-wrap justify-center">
              <div className="mrbeehome--card  basis-2/5">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                  <div className="mrbeehome--cardicon">
                    <Image
                      className="mx-auto pr-6"
                      src={challengeCardIcon}
                      width={70}
                      height={70}
                      alt="Card Icon Challenge"
                    />
                  </div>
                  <div className="mrbeehome--cardarrow">
                    <Link
                      href={`/mrbee?option=challenge&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto pr-6"
                          src={arrowBack}
                          width={50}
                          height={60}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeehome--cardContent px-8 pt-2 ">
                  <h1 className="mrbeehome--cardtitle text-cente">Challenge</h1>
                </div>
                <div className="mrbeehome--cardbtn  mt-2 mb-2  flex justify-center ">
                  <Link
                    href={`/mrbee?option=challenge&data=${data}`}
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btnCard">Create a Challenge</a>
                  </Link>
                </div>
              </div>
              <div className="mrbeehome--card basis-2/5">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                  <div className="mrbeehome--cardicon">
                    <Image
                      className="mx-auto pr-6"
                      src={chatCardIcon}
                      width={70}
                      height={70}
                      alt="Card Icon Challenge"
                    />
                  </div>
                  <div className="mrbeehome--cardarrow">
                    <Link
                      href={`/mrbee?option=chat&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto pr-6"
                          src={arrowBack}
                          width={50}
                          height={60}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeehome--cardContent   px-8 pt-2  ">
                  <h1 className="mrbeehome--cardtitle  text-center">Chat</h1>
                </div>
                <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                  <Link
                    href={`/mrbee?option=chat&data=${data}`}
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btnCard">Chat with Mr. Bee</a>
                  </Link>
                </div>
              </div>
            </div>
            <div className="mrbeehome--second  mt-4 gap-4 flex-wrap flex flex-row justify-center">
              <div className="mrbeehome--card basis-2/5">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                  <div className="mrbeehome--cardicon">
                    <Image
                      className="mx-auto pr-6"
                      src={itenararyCardIcon}
                      width={70}
                      height={70}
                      alt="Card Icon Challenge"
                    />
                  </div>
                  <div className="mrbeehome--cardarrow">
                    <Link
                      href={`/mrbee?option=itinerary&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto pr-6"
                          src={arrowBack}
                          width={50}
                          height={60}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeehome--cardContent px-8 pt-2 ">
                  <h1 className="mrbeehome--cardtitle">Plan</h1>
                </div>
                <div className="mrbeehome--cardbtn  mt-2 mb-2  flex justify-center ">
                  <Link
                    href={`/mrbee?option=itinerary&data=${data}`}
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btnCard">Build an Itinerary</a>
                  </Link>
                </div>
              </div>
              <div className="mrbeehome--card basis-2/5">
                <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                  <div className="mrbeehome--cardicon">
                    <Image
                      className="mx-auto pr-6"
                      src={vibesCardIcon}
                      width={70}
                      height={70}
                      alt="Card Icon Challenge"
                    />
                  </div>
                  <div className="mrbeehome--cardarrow">
                    <Link
                      href={`/mrbee?option=vibe&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto pr-6"
                          src={arrowBack}
                          width={50}
                          height={60}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeehome--cardContent  px-8 pt-2  ">
                  <h1 className="mrbeehome--cardtitle text-center">Vibes</h1>
                </div>
                <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                  <Link
                    href={`/mrbee?option=vibe&data=${data}`}
                    legacyBehavior
                    passHref={true}
                  >
                    <a className="btnCard">Get Vibe suggestions</a>
                  </Link>
                </div>
              </div>
              {/* <div className="mrbeehome--card cardQuiz  basis-2/5">
              <div className="mrbeehome--cardHeader px-6 pt-6  flex items-center justify-between">
                <div className="mrbeehome--cardicon">
                  <Image
                    className="mx-auto pr-6"
                    src={quizCardIcon}
                    width={70}
                    height={70}
                    alt="Card Icon Challenge"
                  />
                </div>
                <div className="mrbeehome--cardarrow">
                  <Link
                    href={`/mrbee?option=quiz&data=${data}`}
                    passHref={true}
                    legacyBehavior
                  >
                    <a>
                      <Image
                        className="mx-auto pr-6"
                        src={arrowBack}
                        width={50}
                        height={60}
                        alt="Arrow back"
                      />
                    </a>
                  </Link>
                </div>
              </div>
              <div className="mrbeehome--cardContent  px-8 pt-2  ">
                <h1 className="mrbeehome--cardtitle text-center">Quiz</h1>
              </div>
              <div className="mrbeehome--cardbtn mt-2 mb-2 flex justify-center ">
                <Link
                  href={`/mrbee?option=quiz&data=${data}`}
                  className="btnCard"
                  passHref={true}
                  legacyBehavior
                >
                  <a className="btnCard">Take a travel quiz</a>
                </Link>
              </div>
            </div> */}
            </div>
          </div>
          <div className="mrbeehome--mascot flex items-center ">
            <Image
              className="mx-auto pr-6"
              src={mrBeev1}
              width={200}
              height={140}
              alt="Card Icon Challenge"
            />
          </div>

          <div className="mrbeehome--menu  mt-6 flex justify-center">
            <div className="mrbeemenu p-2">
              <div className="mrbeemenu--box flex justify-center gap-x-6 p-2 items-center align-middle">
                <div className="mrbeemenu--item1 basis-1/5">
                  <div className="group relative  flex justify-center">
                    <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      ✨ Travel Challenge!
                    </span>

                    <Link
                      href={`/mrbee?option=challenge&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto "
                          src={challengeIcon}
                          width={40}
                          height={40}
                          alt="Arrow back"
                        />
                      </a>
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
                  <div className="group relative  flex justify-center">
                    <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      ✨ Travel Itinerary!
                    </span>
                    <Link
                      href={`/mrbee?option=itinerary&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto "
                          src={iteneraryIcon}
                          width={40}
                          height={40}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeemenu--item3 basis-1/5">
                  <div className="group relative  flex justify-center">
                    <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      ✨ MrBee Chat!
                    </span>
                    <Link
                      href={`/mrbee?option=chat&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto "
                          src={chatIcon}
                          width={40}
                          height={40}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="mrbeemenu--item4   basis-1/5">
                  <div>
                    <div className="group relative  flex justify-center">
                      <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                        ✨ Vibes!
                      </span>
                      <Link
                        href={`/mrbee?option=vibe&data=${data}`}
                        passHref={true}
                        legacyBehavior
                      >
                        <a>
                          <Image
                            className="mx-auto "
                            src={vibesIcon}
                            width={40}
                            height={40}
                            alt="Arrow back"
                          />
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
                {/* <div className="mrbeemenu--item5 basis-1/5">
                  <div className="group relative  flex justify-center">
                    <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      ✨ Quiz!
                    </span>
                    <Link
                      href={`/mrbee?option=quiz&data=${data}`}
                      passHref={true}
                      legacyBehavior
                    >
                      <a>
                        <Image
                          className="mx-auto"
                          src={quizIcon}
                          width={40}
                          height={40}
                          alt="Arrow back"
                        />
                      </a>
                    </Link>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {showInfoModal && (
        <InfoModalMrBee
          message={"Info"}
          closeModal={() => {
            setShowInfoModal(false);
          }}
        />
      )}
    </>
  );
}
