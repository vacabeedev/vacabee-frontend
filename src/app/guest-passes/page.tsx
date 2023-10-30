'use client'

import "./_guest-passes.scss";
import "../../styles/pages/_page-404.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from "next/link";
import { shouldUserPay, validateToken, getAxiosConfig } from "@/util/auth";
import axios from "axios";
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";
import { useRouter } from "next/navigation";
import { getCopyLinkToClipboardFunction } from "@/util/clipboard";

import countriesJson from "../../public/countries.json";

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

  const [sendEnabled, setSendEnabled] = useState(true);

  type GuestPassInvitation = {
    email: string,
    registered: boolean
  }

  const [guestPassInvitations, setGuestPassInvitations] = useState(Array<GuestPassInvitation>);
  const [guestPassInvitesRemaining, setGuestPassInvitesRemaining] = useState(0);

  async function getInvitations() {
    setError("");

    try {
      const resp = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/guest-passes`,
        getAxiosConfig(5000)
      );

      console.log(resp.data);

      const data = resp.data as Array<GuestPassInvitation>;
      setGuestPassInvitations(data);
      console.log(data);
    } catch (e: any) {
      console.log(e);
      setError(e.error);
    }
  }

  async function getRemainingInvitations() {
    try {
      const resp = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/guest-pass-invites-remaining`,
        getAxiosConfig(5000)
      );

      console.log(resp.data);

      const data: number = resp.data.remainingInvites;
      setGuestPassInvitesRemaining(data);
    } catch (e) {
      console.log(e);
    }
  }

  async function removeInvitationButton(e: any) {
    await removeInvitation("jovan@vacabee.com");
  }

  async function removeInvitation(email: string) {
    try {
      const resp = await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/remove-guest-pass-invite`,
        { inviteeEmail: email },
        getAxiosConfig(5000)
      );
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getInvitations();
    getRemainingInvitations();
  }, [sendEnabled]);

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
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/guest-pass-invite`,
        data,
        getAxiosConfig(15000)
      );
      setStatus(`Invitation to ${inviteeEmail} sent.`);
      await getInvitations();
      await getRemainingInvitations();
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
    `${process.env.NEXT_PUBLIC_FRONTEND_URL}/guest-passes-sign-up?referringTravelEmail=${userEmail}`,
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
        <button
          onClick={removeInvitationButton}
        >remove invite</button>
        <div>
          <h1>Guest Pass Invites Remaining</h1>
          <h1>{guestPassInvitesRemaining}</h1>
        </div>
        <div>
          <h1>Guest Pass Invitations Sent</h1>
          <h1>{JSON.stringify(guestPassInvitations)}</h1>
        </div>
      </div>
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
