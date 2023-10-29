'use client'

import "../../styles/pages/_page-404.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from "next/link";
import { shouldUserPay, validateToken, getAxiosConfig } from "@/util/auth";
import axios from "axios";
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";
import { useRouter } from "next/router";
import { getCopyLinkToClipboardFunction } from "@/util/clipboard";

type GuestPassInvite = {
  firstName: string;
  lastName: string;
  inviteeEmail: string;
  country: string;
};

export default function GuestPasses() {
  const router = useRouter();

  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (shouldUserPay(validateTokenData)) {
        router.push("/membership");
      } else {
        setValidated(true);
        setUserEmail(validateTokenData.email);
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

    const data: GuestPassInvite = {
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

  const copyLinkToClipboardFunction = getCopyLinkToClipboardFunction(
    `${process.env.NEXT_PUBLIC_FRONTEND_URL}/boomerang-sign-up?referringTravelEmail=${userEmail}`,
    setCopied
  );

  // async function health() {
  //   const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/`);
  //   console.log(res.data);
  // }

  if (!validated) {
    return <Loading />;
  }
  
  return (
    <div className="container h-full  ">
      <div className="page404 flex gap-7 h-screen  flex-col justify-center item-center ">
        <div className="page404--logo  justify-center  item-center ">
          <Image
            className="mx-auto"
            src={vacabeeLogo}
            width={200}
            height={70}
            alt="Logo Vacabee"
          />
        </div>
        <div className="page404--text">
          <h1 className="page404--404 text-8xl font-bold py-10">Work in progress!</h1>
          <h2 className="page404--title text-6xl font-bold py-5">
            We are currently working on this.
          </h2>
          <h3 className="page404--subtitle text-4xl py-4 ">
            We are excited to go live with this benefit soon.
          </h3>
        </div>
        <div className="page404--cta mx-auto">
          <Link href={"/"} className="btn">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
