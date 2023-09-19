"use client";
import "../../styles/pages/_membership.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import standard from "../../public/images/vacabee-standard.png";
import premium from "../../public/images/vacabee-premium.png";
import first from "../../public/images/vacabee-first.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  validateToken,
  getToken,
  removeToken,
  getTierPrices,
} from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";

export default function Membership(params: any) {
  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";

  const [currentUser, setCurrentUser] = useState();

  const [isWeb3, setIsWeb3] = useState(false);

  const [validated, setValidated] = useState(false);
  const [tier1price, setTier1price] = useState(670);
  const [tier2price, setTier2price] = useState(990);
  const [tier3price, setTier3price] = useState(1990);

  const router = useRouter();
  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      //console.log(validateTokenData);
      if (
        validateTokenData &&
        validateTokenData.tokenValid &&
        !validateTokenData.hasNft
      ) {
        setCurrentUser(getToken());
        setIsWeb3(validateTokenData.isWeb3);
      } else if (
        validateTokenData &&
        validateTokenData.tokenValid &&
        validateTokenData.hasNft
      ) {
        router.push("/home");
      }

      const tierPrices = await getTierPrices();
      setTier1price(tierPrices[0]);
      setTier2price(tierPrices[1]);
      setTier3price(tierPrices[2]);

      setValidated(true);
    };
    validateTokenTemp();
  }, [router]);

  const logoutFunction = async () => {
    try {
      removeToken();
      router.push("/sign-in");
    } catch {}
  };

  if (!validated) {
    return <Loading />;
  }

  return (
    <div className="container w-full  mx-auto   bg-cover bg-center">
      <div className="membership  ">
        <div className="flex pt-6 px-8  justify-between membership--header ">
          <div className="membership--headerLogo">
            <Image
              src={vacabeeLogo}
              width={180}
              height={70}
              alt="Logo Vacabee"
            />
          </div>
          <div className="membership--headerBtn ">
            {currentUser ? null : (
              <Link href="/sign-in" className="btn">
                Login
              </Link>
            )}
            {!currentUser ? null : (
              <button onClick={logoutFunction} className="btn">
                Logout
              </button>
            )}
          </div>
        </div>
        <div className="membership--title text-center pt-5 pb-5 ">
          <h4>
            Choose the best option for you from our offer and start a new
            experience!
          </h4>
        </div>
        <div className="membership--cards    flex flex-wrap pb-5 gap-x-5 items-center content-center    justify-center ">
          <div className="membership--standard max-w-sm bg-white border    border-gray-300 rounded-3xl shadow dark:bg-gray-300">
            <div className="membership--cardTitle pt-4 text-center">
              <h2>Standard</h2>
            </div>
            <div className="membership--cardPrice text-center">
              <h1>${tier1price}</h1>
            </div>
            <div className="membership--passImage mx-auto hover:scale-105">
              <a href="#">
                <Image
                  src={standard}
                  width={350}
                  height={50}
                  alt="Standard Vacabee"
                />
              </a>
            </div>
            <div className="membership--list ">
              <ul role="list" className="mt-0 text-sm  text-gray-900">
                <li className="flex justify-between px-12 	">
                  <p className="font-bold	">Membership term</p>
                  <p className="font-bold	">1 year</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Family Members</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Weeks</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Guest Passes</p>
                  <p className="font-bold	">0</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Reward Credits</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12">
                  <p className="font-normal">Reward Credits for Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Hotels</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 line-through decoration-gray-500 ">
                  <p className="font-normal text-gray-500">River Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 line-through decoration-gray-500">
                  <p className="font-normal text-gray-500">
                    Sailboats and Yachts
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Car Rental</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Vacation Home Inventory</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12  line-through decoration-gray-500">
                  <p className="font-normal text-gray-500 ">Worldwide Tours</p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Activities</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 line-through decoration-gray-500">
                  <p className="font-normal text-gray-500">
                    Transport and Lounges
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Boomerang</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>

                <hr className="w-64 bg-gray-600 h-1 mx-auto" />

                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Travel Assistance</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Emergency Travel Protection</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">
                    Multiple Langauges and Currencies
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">110% Best Value Guarantee</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
              </ul>
              <div className="membership--buyBtn text-center mb-2 p-4">
                {currentUser ? (
                  <Link
                    href={
                      isWeb3
                        ? "/checkout-crypto?tier=" +
                          0 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                        : "/checkout-fiat?tier=" +
                          0 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                ) : (
                  <Link
                    href={
                      "/sign-up?tier=" +
                      0 +
                      (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="membership--standard max-w-sm bg-white border  border-gray-300 rounded-3xl shadow dark:bg-gray-300">
            <div className="membership--cardTitle pt-4 text-center">
              <h2>Premium</h2>
            </div>
            <div className="membership--cardPrice text-center">
              <h1>${tier2price}</h1>
            </div>
            <div className="membership--passImage mx-auto hover:scale-105">
              <a href="#">
                <Image
                  src={premium}
                  width={350}
                  height={50}
                  alt="Premium Vacabee"
                />
              </a>
            </div>
            <div className="membership--list ">
              <ul role="list" className="mt-0 text-sm  text-gray-900">
                <li className="flex justify-between px-12 	">
                  <p className="font-bold	">Membership term</p>
                  <p className="font-bold	">1 year</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Family Members</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Weeks</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Guest Passes</p>
                  <p className="font-bold	">0</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Reward Credits</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12">
                  <p className="font-normal">Reward Credits for Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Hotels</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 line-through decoration-gray-500 ">
                  <p className="font-normal text-gray-500">River Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 line-through decoration-gray-500">
                  <p className="font-normal text-gray-500">
                    Sailboats and Yachts
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>

                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Car Rental</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Vacation Home Inventory</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12  line-through decoration-gray-500">
                  <p className="font-normal text-gray-500 ">Worldwide Tours</p>
                  <svg
                    className="h-6 w-5 flex-none text-gray-600/50"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Activities</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Transport and Lounges</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Boomerang</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>

                <hr className="w-64 bg-gray-600 h-1 mx-auto" />

                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Travel Assistance</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Emergency Travel Protection</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">
                    Multiple Langauges and Currencies
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">110% Best Value Guarantee</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
              </ul>
              <div className="membership--buyBtn text-center mb-2 p-4">
                {currentUser ? (
                  <Link
                    href={
                      isWeb3
                        ? "/checkout-crypto?tier=" +
                          1 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                        : "/checkout-fiat?tier=" +
                          1 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                ) : (
                  <Link
                    href={
                      "/sign-up?tier=" +
                      1 +
                      (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                )}
              </div>
            </div>
          </div>
          {/* <div className="membership--comingSoon ">
            <h1 className="absolute text-white z-20 text-center">
              Coming Soon
            </h1>
          </div> */}
          <div className="membership--standard max-w-sm bg-white border  border-gray-300 rounded-3xl shadow dark:bg-gray-300 blur-sm">
            <div className="membership--cardTitle pt-4 text-center">
              {/* <h2>First</h2>  */}
              <h2>COMING</h2>
            </div>
            <div className="membership--cardPrice text-center">
              {/* <h1>${tier3price}</h1> */}
              <h1>SOON</h1>
            </div>

            <div className="membership--passImage mx-auto ">
              <a href="#">
                <Image
                  src={first}
                  width={350}
                  height={50}
                  alt="First Vacabee"
                />
              </a>
            </div>
            <div className="membership--list ">
              <ul role="list" className="mt-0 text-sm  text-gray-900">
                <li className="flex justify-between px-12 	">
                  <p className="font-bold	">Membership term</p>
                  <p className="font-bold	">1 year</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Family Members</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Weeks</p>
                  <p className="font-bold	">2</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-bold	">Guest Passes</p>
                  <p className="font-bold	">0</p>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Reward Credits</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12">
                  <p className="font-normal">Reward Credits for Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Hotels</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">River Cruises</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal">Sailboats and Yachts</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Car Rental</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Flights</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Vacation Home Inventory</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Worldwide Tours</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Activities</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Transport and Lounges</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Boomerang</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>

                <hr className="w-64 bg-gray-600 h-1 mx-auto" />

                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Travel Assistance</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">Emergency Travel Protection</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">
                    Multiple Langauges and Currencies
                  </p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                <li className="flex justify-between px-12 ">
                  <p className="font-normal ">110% Best Value Guarantee</p>
                  <svg
                    className="h-6 w-5 flex-none text-amber-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
              </ul>
              <div className="membership--buyBtn text-center mb-2 p-4">
                {/* {currentUser ? (
                  <Link
                    href={
                      isWeb3
                        ? "/checkout-crypto?tier=" +
                          2 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                        : "/checkout-fiat?tier=" +
                          0 +
                          (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                ) : (
                  <Link
                    href={
                      "/sign-up?tier=" +
                      2 +
                      (referralId === "" ? "" : `&ref=${referralId}`)
                    }
                    passHref={true}
                    legacyBehavior
                  >
                    <a className="btn">Buy Now</a>
                  </Link>
                )} */}
                <button className="" disabled>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="signup--support flex justify-center">
        <a
          href="mailto:support@vacabee.com"
          className="text-gray-300 text-center text-xs  mb-2 pt-1 pb-2 hover:underline"
        >
          support@vacabee.com
        </a>
      </div>
    </div>
  );
}
