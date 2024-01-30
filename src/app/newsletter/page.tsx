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
  const [lastname, setLastName] = useState("");
  const [reffered, setReffered] = useState("");

  const [sendEnabled, setSendEnabled] = useState(true);
  const [isChecked, setIsChecked] = useState(false);

  const router = useRouter();

  const handleChangeEmail = (event: any) => {
    setEmail(event.target.value);
  };
  
  const handleChangeFullname = (event: any) => {
    setFullName(event.target.value);
  };
  const handleChangeLastname = (event: any) => {
    setLastName(event.target.value);
  };
  
  const handleChangeReferral= (event: any) => {
    setReffered(event.target.value);
  };

  const toggleIsChecked = (event: any) => {
    setIsChecked(!isChecked);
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
      if (!email || !fullname || !lastname) {
        setError("Fill all fields and try again.");
        setSendEnabled(true);
        return;
      }
      setSendEnabled(false);

      const requestBody = {
        firstname: fullname,
        lastname: lastname,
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
        setStatus("Your registration is submited. 🎉")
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
          <a href={"https://join.vacabee.com"}>
            <Image
              className="py-6"
              src={vacabeeLogo}
              width={196}
              height={54}
              alt="Logo Vacabee"
            />
          </a>
          <h2 className="newsletter--title">
          Welcome to <strong>Super Sweet Giveaway</strong> 
          </h2>
          {/* <h4  className="newsletter--subtitle">Crypto Megan x Vacabee</h4> */}
          <p className="newsletter--textH">Starts January 3 | Ends January 11, 2024 | We will announce the winner on January 12</p>
          <p className="newsletter--textI">Simply fill out the form below to secure your spot in the competition. Once you`re in, you`re one step closer to the thrilling possibility of being our next lucky winner.</p>
          <div className="newsletter--form flex justify-center items-center ">
            <form>
              <input
                type="text"
                id="fullname"
                name="fullname"
                onChange={handleChangeFullname}
                required
                placeholder="Your First Name"
                className="newsletter--fullname p-2 w-full "
              />
              <input
                type="text"
                id="fullname1"
                name="fullname"
                onChange={handleChangeLastname}
                required
                placeholder="Your Last Name"
                className="newsletter--fullname p-2 w-full "
              />
              <input
                type="email"
                id="email"
                name="email"
                onChange={handleChangeEmail}
                required
                placeholder="Your Email"
                className="newsletter--email p-2   w-full "
              />
              <PhoneInput
                className="newsletter--phone p-2   w-full"
                international
               
                placeholder="Your phone number (optional)"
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
                placeholder="Reffered by (optional)"
                className="newsletter--reffered p-2  w-full"
              />
              <p className="newsletter--downForm">Before you dive into the world of possibilities, make sure you`re connected with us on social media. Follow Vacabee on Instagram, X, TikTok & YouTube.</p>
              {error && (
                <>
                  <p className="text-rose-600 py-2 text-sm text-center">
                    {error}
                  </p>
                </>
              )}
              {status && (
                <>
                  <p className="py-2 text-sm text-center" style={{color:'#fed817'}}>
                    {status}
                  </p>
                </>
              )}
              <div className="flex items-start">
              <input type="checkbox" id="checkbox" className="newsletter--check  bg-transparent  mt-1" onClick={toggleIsChecked}/>
              <label className="newsletter--checkLabel pl-2"> High-five for responsibility! <br />  By checking the `I agree to Terms and Conditions` box, you`re not just hitting `OK,` you`re embarking on a journey of trust and understanding. Here`s to a harmonious agreement!</label>
              </div>
              <button
                type="submit"
                disabled={!(sendEnabled && isChecked)}
                onClick={sendFunction}
                className="newsletter--dugme mx-auto flex justify-center "
              >
                Let`s get this party started!
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
