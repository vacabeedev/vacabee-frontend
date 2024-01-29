"use client";

import "./_guest-passes.scss";
import "../../styles/pages/_page-404.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeHome from "../../public/images/home-2.png";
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
        if(validateTokenData.isWeb3){
          router.push(`/checkout?${validateTokenData.isWeb3 ? 'isCrypto=true&' : ""}type=MEMBERSHIP&tier=0`);
        }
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

  const [showGuestModal, setShowGuestModal] = useState(false);

  const [sendEnabled, setSendEnabled] = useState(true);

  type GuestPassInvitation = {
    email: string;
    registered: boolean;
  };

  const [guestPassInvitations, setGuestPassInvitations] = useState<
    GuestPassInvitation[]
  >([]);
  const [guestPassInvitesRemaining, setGuestPassInvitesRemaining] = useState(0);

  async function getInvitations() {
    setError("");

    try {
      const resp = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/guest-passes`,
        getAxiosConfig(15000)
      );

      console.log(resp.data);

      const data = resp.data.guestPassInvites as Array<GuestPassInvitation>;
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
        getAxiosConfig(15000)
      );

      console.log(resp.data);

      const data: number = resp.data.remainingInvites;
      setGuestPassInvitesRemaining(data);
    } catch (e) {
      console.log(e);
    }
  }

  async function removeInvitation(email: string) {
    try {
      setSendEnabled(false);

      const resp = await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/remove-guest-pass-invite`,
        { inviteeEmail: email },
        getAxiosConfig(15000)
      );

      setSendEnabled(true);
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
    setShowGuestModal(false);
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
    <div className="guestPasses container h-full flex justify-center items-center content-center ">
      <div className="guestPasses--contentBox ">
        <div className="guestPasses--logo ">
          <Link href={"/"}>
            <Image
              src={vacabeeHome}
              width={50}
              height={30}
              alt="Logo Vacabee"
            />
          </Link>
        </div>
        <div className="guestPasses--content">
          <h1>Give a trial membership and earn Reward Credits!</h1>
          <hr />
          <div className="guestPasses--text">
            <p>
              Earn Reward Credits by sharing your membership with friends and
              family!{" "}
            </p>
            <p>
              By giving a Guest Pass to those you know and love, you will earn
              Reward Credits for all the travel and activities purchased and
              enjoyed through their Guest Pass.
            </p>
            <p>* Additional Guest Passes can be purchased for $99.00</p>
          </div>
          <div className="guestPasses--action">
            <button
              className="guestPasses--btn uppercase shadow hover:shadow-lg "
              type="button"
              //TODO: Ovo ce se pustiti kada se resi problem sa guestPassInvitesRemaining
              // disabled={!sendEnabled || !(guestPassInvitesRemaining > 0)}
              onClick={() => {
                setError("");
                setStatus("");
                setShowGuestModal(true);
              }}
            >
              Assign Guest Pass
            </button>
          </div>
          <h1 className="pt-2">
            Guest Pass Invitations ({guestPassInvitesRemaining} Available)
          </h1>
          <hr />
          <div className="guestPasses--text">
            <p>* Expired invitations have been removed from this list</p>
          </div>
          <ul>
            {guestPassInvitations.map((tmpGuestPass) => (
              <li key={tmpGuestPass.email}>
                <div className="guestPasses--list flex justify-between items-center ">
                  <div className="w-48">
                    {" "}
                    <p>{tmpGuestPass.email}</p>
                  </div>
                  <div>
                    <p>{tmpGuestPass.registered ? "Registered" : "Pending"}</p>
                  </div>
                  <div>
                    <button
                      className="guestPasses--btn"
                      disabled={!sendEnabled}
                      onClick={() => {
                        removeInvitation(tmpGuestPass.email);
                      }}
                    >
                      Remove invite
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <hr />
        <div className="guestPasses--total">
          <h3 className="py-2 ">Total Sent: {guestPassInvitations.length}</h3>
        </div>
      </div>

      {showGuestModal ? (
        <>
          <div className="guestPasses--modal justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className=" relative w-auto my-6 mx-auto ">
              <div className="guestPasses--modalBox border-0 rounded-lg shadow-lg relative flex justify-center flex-col  bg-gray-100  outline-none focus:outline-none">
                <div className="flex items-center justify-center ">
                  <button
                    className="p-1 ml-auto bg-transparent border-0 text-black  float-right  leading-none font-semibold outline-none focus:outline-none"
                    onClick={() => setShowGuestModal(false)}
                  >
                    <span className="guestPasses--xBtn bg-transparent  h-6 w-6  block outline-none focus:outline-none">
                      ×
                    </span>
                  </button>
                </div>
                <div className="guestPasses--formbox justify-center items-center content-center mx-auto">
                  <h3>Send an email. Invite friends to join for free.</h3>
                  <div className="guestPasses--form flex items-center content-center   justify-center">
                    <form>
                      <div className="guestPasses--formName grid grid-cols-2   gap-2 my-2 ">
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
                      <div className="guestPasses--formEmail grid grid-cols-2 gap-2 my-2 ">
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
                      <div className="guestPasses--formCountry grid grid-cols-1 gap-2 my-2 ">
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
                      <div className="guestPasses--formTerms">
                        <h4>
                          By inviting your friend, you agree to the{" "}
                          <Link href={"/"}>
                            <span>Guest Passes Terms and Conditions.</span>
                          </Link>
                        </h4>
                      </div>
                      {error && (
                        <div className="guestPasses--formTerms">
                          <p className="text-rose-600 pb-4 text-m font-bold text-center">
                            {error}
                          </p>
                        </div>
                      )}
                      {status && (
                        <div className="guestPasses--formTerms">
                          <p className="text-orange-600 pb-4 text-m font-bold text-center">
                            {status}
                          </p>
                        </div>
                      )}
                      <div className="guestPasses--formBtn flex justify-center">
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
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </div>
  );
}
