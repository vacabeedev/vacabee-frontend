"use client";
import React, { useState } from "react";
import "./_newsletter.scss";
import Link from "next/link";
import axios from "axios";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabee-logo-bckg.png";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "../../styles/_button.scss";
import { useRouter } from "next/navigation";

export default function Newsletter() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [email, setEmail] = useState("");
  const [fullname, setFullName] = useState("");
  const [reffered, setReffered] = useState("");

  const [sendEnabled, setSendEnabled] = useState(true);

  const router = useRouter();

  const handleChangeEmail = (event: any) => {
    setEmail(event.target.value);
  };
  
  const handleChangeFullname = (event: any) => {
    setFullName(event.target.value);
  };
  
  const handleChangeReferral= (event: any) => {
    setReffered(event.target.value);
  };

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }

  const sendFunction = async (e: any) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Email is invalid");
      setSendEnabled(true);
      return;
    }

    setError("");

    try {
      if (!email || !fullname || !phoneNumber) {
        setError("Fill all fields and try again.");
        setSendEnabled(true);
        return;
      }
      setSendEnabled(false);

      const requestBody = {
        fullname: fullname,
        email: email,
        phoneNumber: phoneNumber,
        reffered: reffered,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/newsletter-subscribe`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        setStatus("Thank you for subscribing to Vacabee newsletter 🎉")
      } else {
        setError("An error occured. Please try again.");
        setSendEnabled(true);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
        if (err.response?.data?.email) {
        }
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setSendEnabled(true);
    }
  };

  return (
    <div className="container w-full   h-full  mx-auto flex bg-cover  ">
      <div className="newsletter flex  items-center justify-center content-center  w-full">
        <div className="newsletter-content ">
          <Link href={"/"}>
            <Image
              className="py-6"
              src={vacabeeLogo}
              width={180}
              height={90}
              alt="Logo Vacabee"
            />
          </Link>
          <h2 className="newsletter--title">
            Register now for a golden opportunity to win a complimentary ticket
            to the Bee3Summit in Cancun!
          </h2>
          <div className="newsletter--form flex justify-center items-center pt-8">
            <form>
              <input
                type="text"
                id="fullname"
                name="fullname"
                onChange={handleChangeFullname}
                required
                placeholder="Enter full name"
                className="newsletter--fullname p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
              />
              <input
                type="email"
                id="email"
                name="email"
                onChange={handleChangeEmail}
                required
                placeholder="Enter email"
                className="newsletter--email p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
              />
              <PhoneInput
                className="newsletter--phone p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
                international
                defaultCountry="US"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(ev) => {
                  setPhoneNumber(ev?.toString() ? ev?.toString() : "");
                }}
              />
              <input
                type="text"
                id="reffered"
                name="reffered"
                onChange={handleChangeReferral}
                placeholder="Referred by"
                className="newsletter--reffered p-2 text-center border   rounded-3xl w-full placeholder-gray-500 mb-6"
              />
              {error && (
                <>
                  <p className="text-rose-600 pt-2 text-sm text-center">
                    {error}
                  </p>
                </>
              )}
              {status && (
                <>
                  <p className="pt-2 text-sm text-center" style={{color:'#fed817'}}>
                    {status}
                  </p>
                </>
              )}
              <button
                type="submit"
                disabled={!sendEnabled}
                onClick={sendFunction}
                className="btn mx-auto flex justify-center "
              >
                Register now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
