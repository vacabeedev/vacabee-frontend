"use client";
import "./_boomerang.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import linkIcon from "../../public/images/copycb.png";
import carIcon from "../../public/icons/electric-car.svg";
import hotelIcon from "../../public/icons/review.svg";
import surfIcon from "../../public/icons/surfing.svg";

import Image from "next/image";
import Link from "next/link";

import { getTokenLocalStorage, getTokenEmailOnBackend, shouldUserPay, validateToken, getAxiosConfig } from "@/util/auth";
import axios from "axios";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";

const countriesJson = require("../../public/countries.json");

type BoomerangInvite = {
  firstName: string;
  lastName: string;
  inviteeEmail: string;
  country: string;
};

export default function Boomerang() {
  const router = useRouter();

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (shouldUserPay(validateTokenData)) {
        if(validateTokenData.isWeb3){
          router.push("/membership-crypto");
        }else{
          router.push("/membership");
        }
      } else {
        setValidated(true);
      }
    };
    validateTokenTemp();
  }, [router]);

  const [validated, setValidated] = useState(false);

  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [inviteeEmail, setInviteeEmail] = useState("");
  const [emailConfirmed, setEmailConfirmed] = useState(false);
  const [country, setCountry] = useState("");
  const handleCountryChange = (e: any) => setCountry(e.target.value);

  const [learnMoreTop, setLearnMoreTop] = useState(false);
  const [learnMoreBottom, setLearnMoreBottom] = useState(false);

  const [sendEnabled, setSendEnabled] = useState(true);

  async function sendInvite(event: React.FormEvent) {
    event.preventDefault();
    setSendEnabled(false);
    setError("");
    setStatus("");

    const data: BoomerangInvite = {
      firstName,
      lastName,
      inviteeEmail,
      country,
    };

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/boomerang-invite`,
        data,
        getAxiosConfig(15000)
      );
      setStatus(`Invitation to ${inviteeEmail} sent.`);
    } catch (e: any) {
      if (e.response?.data?.errors) {
        setError(e.response?.data?.errors[0]);
      } else {
        setError(e.message || "Unknown error occured.");
      }
      setError(e.message);
    }

    setSendEnabled(true);
  }

  function handleChangeFirstName(event: any) {
    setFirstName(event.target.value);
  }

  function handleChangeLastName(event: any) {
    setLastName(event.target.value);
  }

  function handleChangeInviteeEmail(event: any) {
    setInviteeEmail(event.target.value);
  }

  function handleChangeCountry(event: any) {
    setCountry(event.target.value);
  }

  function handleConfirmEmail(event: any) {
    setEmailConfirmed(
      inviteeEmail.toLowerCase() === event.target.value.toLowerCase()
    );
  }

  const [copied, setCopied] = useState(false);

  async function copyLinkToClipboardFunction(event: any) {
    event?.preventDefault?.();

    let copiedTemp = false;
    try {
      const clipboardItem = new ClipboardItem({
        "text/plain": getTokenEmailOnBackend().then((result) => {
          /**
           * We have to return an empty string to the clipboard if something bad happens, otherwise the
           * return type for the ClipBoardItem is incorrect.
           */
          if (!result) {
            return new Promise(async (resolve) => {
              resolve(new Blob([], { type: "text/plain" }));
            });
          }

          const copyText = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/boomerang-sign-up?referringTravelEmail=${result}`;
          return new Promise(async (resolve) => {
            resolve(new Blob([copyText], { type: "text/plain" }));
          });
        }),
      });
      // Now, we can write to the clipboard in Safari
      await navigator.clipboard.write([clipboardItem]);
      copiedTemp = true;
    } catch {
      try {
        getTokenEmailOnBackend().then((result) => {
          navigator.clipboard.writeText(
            `${process.env.NEXT_PUBLIC_FRONTEND_URL}/boomerang-sign-up?referringTravelEmail=${result}`
          );
        });
        copiedTemp = true;
      } catch {}
    }

    setCopied(copiedTemp);
  }

  // async function health() {
  //   const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/`);
  //   console.log(res.data);
  // }

  if (!validated) {
    return <Loading />;
  }

  return (
    <div className="boomerang py-10">
      <div className="boomerang-content flex flex-col gap-y-4 justify-center content-center items-center">
        <div className="boomerang--logo mx-auto">
          <Link href={"/"}>
            <Image
              className="mx-auto"
              src={vacabeeLogo}
              width={200}
              height={70}
              alt="Logo Vacabee"
            />
          </Link>
        </div>
        <div className="boomerang--title">
          <h1>BOOMERANG REWARDS</h1>
          <h3>Send savings. Receive Rewards.</h3>
        </div>
        <div className="boomerang--box1 flex flex-row  justify-center">
          <div className="boomerang--listbox ">
            <h3>
              Invite your <span>friends</span> and earn rewards!
            </h3>
            <ul>
              <li>Send invite to your friends</li>
              <li>Friends create free account</li>
              <li>Friends can book discounted travel</li>
              <li>You earn Reward Credits</li>
            </ul>
            <div className="boomerang--copyClip flex mt-4 justify-center">
              <Image
                className="hover:scale-105"
                src={linkIcon}
                width={190}
                height={60}
                alt="link icon"
                onClick={copyLinkToClipboardFunction}
                style={{ cursor: "pointer" }}
              />
              {copied && (
                <p className="text-green-600 text-sm font-bold text-center">
                  Copied!
                </p>
              )}
            </div>
          </div>
          <div className="boomerang--formbox  ">
            <h3>Send an email. Invite friends to join for free.</h3>
            <div className="boomerang--form py-4 grid grid-cols-1   justify-center">
              <form>
                <div className="boomerang--formName grid grid-cols-2 gap-2 my-2 px-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    onChange={handleChangeFirstName}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    onChange={handleChangeLastName}
                    required
                  />
                </div>
                <div className="boomerang--formEmail grid grid-cols-2 gap-2 my-2 px-4">
                  <input
                    type="email"
                    placeholder="Email"
                    onChange={handleChangeInviteeEmail}
                    autoComplete="email"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Confirm Email"
                    onChange={handleConfirmEmail}
                    required
                  />
                </div>
                <div className="boomerang--formCountry grid grid-cols-1 gap-2 my-2 px-4">
                  <select
                    id="default"
                    onChange={handleCountryChange}
                    placeholder="Country of Residence"
                  >
                    <option value="" disabled selected>
                      Choose country
                    </option>
                    {countriesJson.map((item: any) => {
                      return (
                        <option key={item.value} value={item.label}>
                          {item.label}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="boomerang--formTerms">
                  <h4>
                    By inviting your friend, you agree to the{" "}
                    <Link href={"/"}>
                      <span>Boomerang Rewards Terms and Conditions.</span>
                    </Link>
                  </h4>
                </div>
                {error && (
                  <div className="boomerang--formTerms">
                    <p className="text-rose-600 pb-4 text-m font-bold text-center">
                      {error}
                    </p>
                  </div>
                )}
                {status && (
                  <div className="boomerang--formTerms">
                    <p className="text-orange-600 pb-4 text-m font-bold text-center">
                      {status}
                    </p>
                  </div>
                )}
                <div className="boomerang--formBtn flex justify-center">
                  <button
                    type="submit"
                    disabled={!(emailConfirmed && sendEnabled)}
                    onClick={sendInvite}
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="boomerang--box2">
          <h2>
            <span>50%</span> For You
          </h2>
          <h4>
            Earn 50% of the saving in Reward Credits when friends book hotels.
          </h4>
          <h3>How it works</h3>
          <div className="boomerang--saving">
            <h3>Sample Hotel Savings : $500</h3>
            <div className="flex flex-row justify-evenly items-center my-4">
              <div className="boomerang--saving1">
                <h4>Friends save : $250</h4>
              </div>
              <div className="boomerang--saving2">
                <h4>
                  You earn : <span>$250</span>
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div className="boomerang--box3">
          <h2>
            <span>50%</span> For Friends
          </h2>
          <h4>
            Friends receive 50% of your savings on top hotels and resorts
            worldwide.
          </h4>
          <h3>Friends Will Have Access to Book</h3>
          <div className="boomerang--access">
            <div className="flex flex-row justify-evenly items-center my-4">
              <div className="boomerang--access1 justify-center">
                <Image
                  className="hover:scale-105  mx-auto"
                  src={carIcon}
                  width={90}
                  height={90}
                  alt="car icon"
                />
                <h4 className="text-center">Cars</h4>
              </div>
              <div className="boomerang--access2">
                <Image
                  className="hover:scale-105  mx-auto"
                  src={hotelIcon}
                  width={90}
                  height={90}
                  alt="hotel icon"
                />
                <h4 className="text-center">Hotels</h4>
              </div>
              <div className="boomerang--access3">
                <Image
                  className="hover:scale-105 mx-auto"
                  src={surfIcon}
                  width={90}
                  height={90}
                  alt="surf icon"
                />
                <h4 className="text-center">Activities</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="boomerang--box4">
          <h2>Learn More About Boomerang Rewards</h2>
        </div>
        <div className="boomerang--videoBox flex justify-center">
          <iframe
            src="https://player.vimeo.com/video/838146233?h=2e6dd669d7"
            allow="autoplay; fullscreen"
            style={{ width: "100%", height: "600px" }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}
