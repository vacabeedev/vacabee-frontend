"use client";
import { saveToken } from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import React from "react";
import "../styles/pages/_sign-in.scss";
import "../styles/_button.scss";

import Image from "next/image";
import eyeIcon from "../public/icons/password_eye.svg";
import eyeCrossedIcon from "../public/icons/password_eye_crossed.svg";

import Turnstile, { useTurnstile } from "react-turnstile";

export const SignInWeb2 = () => {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [emailResend, setEmailResend] = useState("");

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

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }
  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!.@#$%^&*_=+-]).{8,}$/;
    return pw.test(event);
  }

  let turnstileId = "";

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
          timeout: 5000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));

        if (response.data.hasNft || response.data.isBoomerang) {
          router.push("/home");
        } else {
          router.push("/membership");
        }
      } else {
        setError("An error occured. Please check credentials and try again.");
        setLoginEnabled(true);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
        if(err.response?.data?.email){
          setEmailResend(err.response?.data?.email);
        }
      } else {
        setError("Unknown error occured.");
      }
      setLoginEnabled(true);
    }
  };

  function verifyCaptchaToken(e: any) {
    e.preventDefault();

    try{
      setLoginEnabled(false);
      setError("");
      turnstileId = turnstile.render('#captcha-container', {
        sitekey: `${process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY}`,
        theme: 'light',
        callback: async function(token: string) {
            console.log(`Challenge Success ${token}`);
  
            const captchaStatusResponse = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-captcha`,
              {token: token},
              {
                timeout: 5000,
              }
            );
  
            const captchaStatus = await captchaStatusResponse.data;
  
            if (captchaStatus.success) {
              console.log("verification ok")

              if(turnstileId){
                try{
                  turnstile.remove(turnstileId);
                }catch{}
              }

              loginFunction(e);
            } else {
              setError("Invalid captcha.")
              setLoginEnabled(true);
            }
        },
      });
    }catch{
      loginFunction(e);
    }

  }

  
  function captchaResendEmail(e: any) {
    e.preventDefault();

    try{
      setError("");
      turnstileId = turnstile.render('#captcha-container', {
        sitekey: `${process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY}`,
        theme: 'light',
        callback: async function(token: string) {
            console.log(`Challenge Success ${token}`);
  
            const captchaStatusResponse = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-captcha`,
              {token: token},
              {
                timeout: 5000,
              }
            );
  
            const captchaStatus = await captchaStatusResponse.data;
  
            if (captchaStatus.success) {              
              await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
                {email: emailResend},
                {
                  timeout: 5000,
                }
              );
              
              if(turnstileId){
                try{
                  turnstile.remove(turnstileId);
                }catch{}
              }
              setEmailResend("");
            } else {
              setError("Invalid captcha.");
            }
        },
      });
    }catch{
    }
  }

  const [loginEnabled, setLoginEnabled] = useState(true);

  const router = useRouter();

  return (
    <>
      <h2 className="pb-2">Login with email</h2>

      <form>
        <input
          type="email"
          id="email-address"
          onChange={handleChangeEmail}
          name="email"
          autoComplete="email"
          required
          placeholder="Your email"
          className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
        />
        <input
          type={passwordVisible ? "text" : "password"}
          id="password"
          onChange={handleChangePassword}
          name="password"
          autoComplete="password"
          required
          placeholder="Password"
          className="signin--inputPassword p-2 text-center border  rounded-3xl w-full placeholder-gray-500"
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
          className="btn "
        >
          Login
        </button>

      </form>
    </>
  );
};
