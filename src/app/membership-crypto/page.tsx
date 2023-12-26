"use client";
import "../../styles/pages/_membership.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import standard from "../../public/images/vacabee-nft-standard.png";
import premium from "../../public/images/vacabee-nft-premium.png";
import first from "../../public/images/vacabee-nft-first.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  validateToken,
  getTokenLocalStorage,
  removeToken,
  getTierPrices,
  shouldUserHaveAccess,
  shouldUserPay,
  getAxiosConfig,
} from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";
import axios from "axios";

export default function Membership(params: any) {
  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";
  const discountCodeIn =
    params && params.searchParams && params.searchParams.discountCode
      ? params.searchParams.discountCode
      : "";

  const [currentUser, setCurrentUser] = useState<string | null>();

  const [isWeb3, setIsWeb3] = useState(false);

  const [validated, setValidated] = useState(false);
  const [tier1price, setTier1price] = useState(670);
  const [tier2price, setTier2price] = useState(990);
  const [tier3price, setTier3price] = useState(1990);

  const [discountCode, setDiscountCode] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [showClearCode, setShowClearCode] = useState(false);

  function handleDiscountCodeChange(event: any) {
    setDiscountCode(event.target.value);
  }

  async function clearDiscountCode(event: any) {
    event.preventDefault();
    setShowClearCode(false);
    setStatus("");
    setDiscountCode("");
    // const tierPrices = await getTierPrices("MEMBERSHIP", "ETH");
    const tierPrices = await getTierPrices("MEMBERSHIP", "USD");

    if (!(tierPrices && tierPrices.length <= 3)) {
      return;
    }

    setTier1price(tierPrices[0]);
    setTier2price(tierPrices[1]);
    setTier3price(tierPrices[2]);
  }

  const PRODUCT_CATEGORY = "Vacabee Membership";

  async function applyDiscountCode(discountCode: string, currency: string) {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-discounted-membership-prices`,
      { discountCode, currency },
      getAxiosConfig(15000)
    );

    const { prices } = response.data;

    setTier1price(prices[0]);
    setTier2price(prices[1]);
    setShowClearCode(true);
    // setTier3price(prices[2]);
  }

  async function checkDiscountCode(e: any) {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
        {
          discountCode,
          productCategory: PRODUCT_CATEGORY,
          // currency: "ETH",
          currency: "USD",
        },
        getAxiosConfig(15000)
      );

      const { description } = response.data;

      // await applyDiscountCode(discountCode, "ETH");
      await applyDiscountCode(discountCode, "USD");
      setStatus(`${description}`);
    } catch {
      setError("The code is not active.");
      setStatus("");
    }
  }

  const router = useRouter();
  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      //console.log(validateTokenData);
      if (validateTokenData && shouldUserPay(validateTokenData)) {
        setCurrentUser(getTokenLocalStorage());
        setIsWeb3(validateTokenData.isWeb3);
      } else if (shouldUserHaveAccess(validateTokenData)) {
        router.push("/home");
      }

      if (discountCodeIn && discountCodeIn != "") {
        setDiscountCode(discountCodeIn);
        setError("");
        try {
          const response123 = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
            {
              discountCode: discountCodeIn,
              productCategory: PRODUCT_CATEGORY,
              // currency: "ETH",
              currency: "USD",
            },
            getAxiosConfig(15000)
          );

          const { description } = response123.data;

          // await applyDiscountCode(discountCodeIn, "ETH");
          await applyDiscountCode(discountCodeIn, "USD");
          setStatus(`${description}`);
        } catch {
          setError("The code is not active.");
          setStatus("");
        }
      } else {
        // const tierPrices = await getTierPrices("MEMBERSHIP", "ETH");
        const tierPrices = await getTierPrices("MEMBERSHIP", "USD");

        if (!(tierPrices && tierPrices.length <= 3)) {
          return;
        }
        setTier1price(tierPrices[0]);
        setTier2price(tierPrices[1]);
        setTier3price(tierPrices[2]);
      }

      // try {
      //   if (referralId) {
      //     const requestBody = {
      //       referral: referralId,
      //     };
      //     const response = await axios.put(
      //       `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
      //       requestBody,
      //       {
      //         timeout: 5000,
      //         headers: { "x-access-token": getToken() },
      //       }
      //     );
      //   }
      // } catch {}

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
        <div className="membership--title text-center pt-6  ">
          <h4>
            Enter your promotional code to unlock an exclusive Pre-Mint Art
            Basel special offer:
          </h4>
        </div>
        <div className="membership--promoDiv flex justify-center">
          <ul className="membership--promoList list-disc">
            <li className="text-white">Promo price</li>
            <li className="text-white">Free vacation: 2 nights/3 days</li>
            <li className="text-white">Bee3summit Event Access</li>
          </ul>
        </div>

        {/* <div className="membership--title text-center pb-2 ">
          <h4>
            <span className=" font-bold">Offer 1 - </span> Enter
            <span className="text-amber-400 font-bold">
              &quot;BLACKFRIDAY&quot;{" "}
            </span>
            promo code for discounted prices
          </h4>
        </div> */}
        <div className="membership--form py-4  ">
          <form>
            <div className="membership--discountBox flex justify-center content-center items-center">
              <div className="membership--formName  gap-2 my-2 px-2">
                <input
                  type="text"
                  placeholder="Promo Code"
                  onChange={handleDiscountCodeChange}
                  value={discountCode}
                  disabled={showClearCode}
                  required
                />
              </div>
              <div className="membership--formBtn  justify-center">
                {!showClearCode ? (
                  <button type="submit" onClick={checkDiscountCode}>
                    Activate
                  </button>
                ) : (
                  <button type="submit" onClick={clearDiscountCode}>
                    Clear Promo Code
                  </button>
                )}
              </div>
            </div>
            {error && (
              <div className="membership--formTerms">
                <p className="text-red-600 pb-2 text-m  text-center">{error}</p>
              </div>
            )}
            {status && (
              <div className="membership--formTerms">
                <p
                  className="pb-2 text-m  text-center"
                  style={{ color: "#ffb800" }}
                >
                  {status}
                </p>
              </div>
            )}
          </form>
        </div>
        {/* <div className="membership--title text-center  pb-2">
          <p>OR</p>
          <h4>
            {" "}
            <span className="text-white font-bold">Offer 2 - </span> Pay regular
            price and get a{" "}
            <span className="text-amber-400 font-bold">3-4 day trip </span>{" "}
            included:
          </h4>
        </div> */}
        <div className="membership--cards    flex flex-wrap pb-5 gap-x-5  content-center    justify-center ">
          <div className="membership--box1">
            <h2 className="membership--cardTitle1 text-center ">Standard</h2>
            <div className="membership--standard max-w-sm rounded-3xl shadow">
              <div className="membership--passImage mx-auto ">
                <a href="#">
                  <Image
                    src={standard}
                    width={350}
                    height={50}
                    alt="Standard Vacabee"
                  />
                </a>
              </div>
              <div className="membership--cardPrice text-center ">
                {status && false ? (
                  <p>Black Friday price:</p>
                ) : (
                  <p>Pre-mint price:</p>
                )}
                <div className="membership--priceMore flex justify-center align-middle content-center items-center">
                  {/* <div>
                    <h1>{Number(tier1price).toFixed(2)} ETH</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 0.0035 ETH processing fee</p>
                    <p>+ 7% taxes</p>
                  </div> */}
                  <div>
                    <h1>{Number(tier1price).toFixed(2)} USDT</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 7 USDT processing fee</p>
                    <p>+ 7% taxes</p>
                  </div>
                </div>
              </div>

              <div className="membership--standardList ">
                <h2 className="bold">BENEFITS</h2>
                <p className="italic">Travel</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Hotels</p>
                  </li>

                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Flights</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Car rentals</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Activities</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>AI Travel Coach</p>
                  </li>
                </ul>
                <p className="italic">Share and Learn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      {" "}
                      Family members 2{" "}
                      <span className="italic font-normal">
                        (100% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Edu Hive</p>
                  </li>
                </ul>
                <p className="italic">Share and Earn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      Boomerang 50 links{" "}
                      <span className="italic font-normal">
                        (50% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on travel</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on flights</p>
                  </li>
                </ul>
                <div className="membership--buyBtn text-center mb-2 p-4">
                  {currentUser ? (
                    <Link
                      href={
                        isWeb3
                          ? "/checkout-crypto?tier=" +
                            0 +
                            `&type=MEMBERSHIP` +
                            `&currency=ETH` +
                            (discountCode === ""
                              ? ""
                              : `&discountCode=${discountCode}`) +
                            (referralId === "" ? "" : `&ref=${referralId}`)
                          : "/checkout-fiat?tier=" +
                            0 +
                            `&type=MEMBERSHIP` +
                            `&currency=ETH` +
                            (discountCode === ""
                              ? ""
                              : `&discountCode=${discountCode}`) +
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
                        `&currency=ETH` +
                        (discountCode === ""
                          ? ""
                          : `&discountCode=${discountCode}`) +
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
          </div>
          <div className="membership--box2">
            <h2 className="membership--cardTitle2 text-center ">Premium</h2>

            <div className="membership--premium max-w-sm bg-white rounded-3xl shadow">
              <div className="membership--passImage mx-auto">
                <a href="#">
                  <Image
                    src={premium}
                    width={350}
                    height={50}
                    alt="Premium Vacabee"
                  />
                </a>
              </div>
              <div className="membership--cardPrice text-center ">
                {status && false ? (
                  <p>Black Friday price:</p>
                ) : (
                  <p>Pre-mint price:</p>
                )}
                <div className="membership--priceMore flex justify-center align-middle content-center items-center">
                  {/* <div>
                    <h1>{Number(tier2price).toFixed(2)} ETH</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 0.0035 ETH processing fee</p>
                    <p>+ 7% taxes</p>
                  </div> */}                  
                  <div>
                    <h1>{Number(tier2price).toFixed(2)} USDT</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 7 USDT processing fee</p>
                    <p>+ 7% taxes</p>
                  </div>
                </div>
              </div>

              <div className="membership--premiumList ">
                <h2 className="bold">BENEFITS</h2>
                <p className="italic">Travel</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Hotels</p>
                  </li>

                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Flights</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Car rentals</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Activities</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>AI Travel Coach</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Worldwide Tours</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Ocean and River Cruises</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Sailing Yacht Cruises</p>
                  </li>

                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Lifestyle</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Interactive Inventory</p>
                  </li>
                </ul>
                <p className="italic">Share and Learn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      {" "}
                      Family members 4{" "}
                      <span className="italic font-normal">
                        (100% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Edu Hive</p>
                  </li>
                </ul>
                <p className="italic">Share and Earn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      Boomerang 250 links{" "}
                      <span className="italic font-normal">
                        (50% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on travel</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on flights</p>
                  </li>
                </ul>
                <div className="membership--buyBtn text-center mb-2 p-4">
                  {currentUser ? (
                    <Link
                      href={
                        isWeb3
                          ? "/checkout-crypto?tier=" +
                            1 +
                            `&type=MEMBERSHIP` +
                            `&currency=ETH` +
                            (discountCode === ""
                              ? ""
                              : `&discountCode=${discountCode}`) +
                            (referralId === "" ? "" : `&ref=${referralId}`)
                          : "/checkout-fiat?tier=" +
                            1 +
                            `&type=MEMBERSHIP` +
                            `&currency=ETH` +
                            (discountCode === ""
                              ? ""
                              : `&discountCode=${discountCode}`) +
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
                        `&currency=ETH` +
                        (discountCode === ""
                          ? ""
                          : `&discountCode=${discountCode}`) +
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
          </div>
          {/* <div className="membership--comingSoon ">
            <h1 className="absolute text-white z-20 text-center">
              Coming Soon
            </h1>
          </div> */}
          <div className="membership--box3">
            <h2 className="membership--cardTitle3 text-center ">FIRST</h2>
            <h1 className="membership--comingSoon">COMING SOON</h1>
            <div className="membership--first max-w-sm bg-white  rounded-3xl shadow">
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
              <div className="membership--cardPrice text-center ">
                <p>Pre-launch Price:</p>
                <div className="membership--priceMore flex justify-center align-middle content-center items-center">
                  {/* <div>
                    <h1>{Number(tier3price).toFixed(2)} ETH</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 0.0035 ETH processing fee</p>
                    <p>+ 7% taxes</p>
                  </div> */}
                  
                  <div>
                    <h1>{Number(tier3price).toFixed(2)} USDT</h1>
                  </div>
                  <div className="membership--priceTax">
                    <p>+ 7 USDT processing fee</p>
                    <p>+ 7% taxes</p>
                  </div>
                </div>
              </div>

              <div className="membership--firstList ">
                <h2 className="bold">BENEFITS</h2>
                <p className="italic">Travel</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Hotels</p>
                  </li>

                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Flights</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Car rentals</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Activities</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>AI Travel Coach</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Worldwide Tours</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Ocean and River Cruises</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Sailing Yacht Cruises</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Vacation Homes</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Vacation Homes</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Vacation Homes</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Lounges and Transportation</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Lifestyle</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#000000"
                      />
                    </svg>
                    <p>Interactive Inventory</p>
                  </li>
                </ul>
                <p className="italic">Share and Learn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      {" "}
                      Family members 4{" "}
                      <span className="italic font-normal">
                        (100% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Edu Hive</p>
                  </li>
                </ul>
                <p className="italic">Share and Earn</p>
                <ul role="list">
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>
                      Boomerang 250 links{" "}
                      <span className="italic font-normal">
                        (50% of benefits)
                      </span>
                    </p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on travel</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
                      />
                    </svg>
                    <p>Rewards on flights</p>
                  </li>
                  <li className="flex items-center content-center">
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 15 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.10262 11.8023C0.724005 10.575 -0.0325499 8.80966 0.00107475 6.96031C-0.0325499 5.07732 0.724005 3.2784 2.10262 2.00067C3.51485 0.672492 5.31378 0 7.533 0C9.70179 0 11.4839 0.672492 12.8961 2.00067C14.2747 3.2784 15.0481 5.07732 14.9977 6.96031C15.0313 8.80966 14.2579 10.575 12.8961 11.8023C11.4839 13.1136 9.70179 13.7693 7.533 13.7693C5.31378 13.7693 3.51485 13.1136 2.10262 11.8023Z"
                        fill="#7d7d7d"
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
                            `&type=MEMBERSHIP`
                            +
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
                      2 + `&type=MEMBERSHIP` +
                        (discountCode === ""
                          ? ""
                          : `&discountCode=${discountCode}`) +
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
