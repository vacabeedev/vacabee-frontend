"use client";
import { saveToken } from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import React from "react";
import "../styles/pages/_sign-in.scss";

import Image from "next/image";
import eyeIcon from "../public/icons/password_eye.svg";
import eyeCrossedIcon from "../public/icons/password_eye_crossed.svg";

import Turnstile, { useTurnstile } from "react-turnstile";
import { TurnstileIdWrapper, getVerifyCaptchaToken } from "@/captcha";

export const SignInWeb2 = ({ returnUrl }
  : { returnUrl: any; }) => {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [emailResend, setEmailResend] = useState(false);

  const turnstile = useTurnstile();

  const handleChangeEmail = (event: any) => {
    setEmail(event.target.value);
  };

  const [password, setPassword] = useState("");
  const handleChangePassword = (event: any) => {
    setPassword(event.target.value);
  };
  const [passwordVisible, setPasswordVisible] = useState(false);
  const handleOnClickPassword = (event: any) => {
    setPasswordVisible(!passwordVisible);
  };

  const [loginEnabled, setLoginEnabled] = useState(true);

  const router = useRouter();

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }
  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!.@#$%^&*_=+-]).{8,}$/;
    return pw.test(event);
  }

  const turnstileWrapper: TurnstileIdWrapper = {
    turnstileId: ""
  }

  const loginFunction = async (e: any) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Email is invalid");
      setLoginEnabled(true);
      return;
    }

    if (!isValidPassword(password)) {
      setError("Password is invalid");
      setLoginEnabled(true);
      return;
    }
    setError("");

    try {
      if (!email || !password) {
        setLoginEnabled(true);
        return;
      }
      setLoginEnabled(false);

      const requestBody = {
        email: email,
        password: password,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/login-web2`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
        if(returnUrl){
          const tmpUrl = decodeURIComponent(returnUrl).split("/");
          router.push("/" + tmpUrl[tmpUrl.length-1]);
        }else{
          if (response.data.hasNft || response.data.isBoomerang) {
            router.push("/home");
          } else {
            router.push(`/checkout?type=MEMBERSHIP&${response.data.tier>-1 ? `tier=${response.data.tier}` : "tier=0"}`);
          }
        }
      } else {
        setError("An error occured. Please check credentials and try again.");
        setLoginEnabled(true);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
        if(err.response?.data?.email){
          setEmailResend(true);
        }
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setLoginEnabled(true);
    }
  };

  const resendEmailFunction = async (e: any) => {
    e.preventDefault();

    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
      {email: email},
      {
        timeout: 15000,
      }
    );
  }

  const implementationVerifyCaptchaToken = getVerifyCaptchaToken(
    setLoginEnabled, 
    setError, 
    loginFunction, 
    turnstile, 
    turnstileWrapper, 
    process.env.NEXT_PUBLIC_ENABLE_CAPTCHA == "true"
  );

  function verifyCaptchaToken(e: any) {
    implementationVerifyCaptchaToken(e);
  }

  const implementationCaptchaResendEmail = getVerifyCaptchaToken(
    setEmailResend,
    setError,
    resendEmailFunction,
    turnstile,
    turnstileWrapper,
    process.env.NEXT_PUBLIC_ENABLE_CAPTCHA == "true"
  );

  
  function captchaResendEmail(e: any) {
    implementationCaptchaResendEmail(e);
  }

  return (
    <>
      <h2 className="signin--formTitle">Log In With Email</h2>

      <form>
        <input
          type="email"
          id="email-address"
          onChange={handleChangeEmail}
          name="email"
          autoComplete="email"
          required
          placeholder="Your email"
          className="signin--inputEmail p-2 text-center w-full placeholder-gray-500 "
        />
        <input
          type={passwordVisible ? "text" : "password"}
          id="password"
          onChange={handleChangePassword}
          name="password"
          autoComplete="password"
          required
          placeholder="Password"
          className="signin--inputPassword p-2 text-center w-full placeholder-gray-500"
        />

        <i
          style={{ cursor: "pointer", marginLeft: "-35px" }}
          onClick={handleOnClickPassword}
        >
          <Image
            className="mx-auto"
            style={{ display: "inline-block" }}
            src={passwordVisible ? eyeIcon : eyeCrossedIcon}
            width={23}
            height={20}
            alt="eye"
          />
        </i>
       
        {error && (<>
          <p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
          {emailResend && (
            <p className="pt-1 text-sm text-center hover:cursor-pointer hover:underline"
            onClick={captchaResendEmail}>Resend email?</p>
          )}
          </>
        )}
        
        <div id="captcha-container" className="px-2 pt-2" >
        
        </div>

        <button
          type="submit"
          disabled={!loginEnabled}
          //onClick={loginFunction}
          onClick={verifyCaptchaToken}
          className="signin--btn "
        >
          Log in
        </button>

      </form>
    </>
  );
};
