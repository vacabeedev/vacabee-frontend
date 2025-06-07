"use client";
import "../../styles/pages/_sign-in.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import landingIcon from "../../public/icons/landing-page.svg";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  shouldUserHaveAccess,
  shouldUserPay,
  shouldUserPayUpgrade,
  validateToken,
} from "@/util/auth";
import Web3ContextProvider from "../web3-stuff/context/Web3Context";
import { Web3ContextProviderNsfw } from "../web3-stuff/libs/components/Web3ContextProviderNsfw";
import { SignInWeb2 } from "@/components/SignInWeb2";
import { SignInWeb3 } from "@/components/SignInWeb3";
import { Loading } from "@/components/Loading";

export default function SignIn(params: any) {
  const router = useRouter();

  const returnUrl =
    params && params.searchParams && params.searchParams.returnUrl
      ? params.searchParams.returnUrl
      : undefined;

  const [validated, setValidated] = useState(false);

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (shouldUserHaveAccess(validateTokenData)) {
        router.push("/home");
      } else if (shouldUserPay(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=MEMBERSHIP&tier=0`
        );
      } else if (shouldUserPayUpgrade(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=UPGRADE_TIER`
        );
      } else {
        setValidated(true);
      }
    };
    validateTokenTemp();
  }, [router]);

  const [loginEnabled, setLoginEnabled] = useState(true);

  const [emailPassword, setEmailPassword] = useState("");
  const handleChangeEmailPassword = (event: any) => {
    setEmailPassword(event.target.value);
  };

  const [forgotPassword, setForgotPassword] = useState(false);
  const handleForgotPassword = (event: any) => {
    setForgotPassword(true);
  };
  const handleForgotPasswordOff = (event: any) => {
    setForgotPassword(false);
  };

  const [error, setError] = useState("");

  const resetPasswordFunction = async (e: any) => {
    e.preventDefault();

    try {
      if (!emailPassword) {
        return;
      }

      setError("");

      setLoginEnabled(false);
      const requestBody = {
        email: emailPassword,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/reset-password-request-web2`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      setLoginEnabled(true);
      setForgotPassword(false);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setLoginEnabled(true);
    }
  };

  if (!validated) {
    return <Loading />;
  }

  return (
    <div>
      <script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
      ></script>
      <div className="container1 w-full h-full mx-auto flex flex-col  ">
        <div className="signin--header flex items-center content-center justify-left ">
          <a href="https://www.vacabee.com">
            <Image
              src={vacabeeLogo}
              width={200}
              height={70}
              alt="Logo Vacabee"
            />
          </a>
        </div>
        <div className="signin w-full flex content-center  justify-beetween items-center  ">
          <div className="signin--content w-full flex justify-between  items-center content-center">
            <div className="signin--title">
              <h1>Hey there!</h1>
              <h2>
                Welcome to <br /> Vacabee Family!
              </h2>
              <p>Your Key to Next-Level Exploration!</p>
            </div>
            <div className="signin--form b text-left ">
              {!forgotPassword ? (
                <>
                  <SignInWeb2 returnUrl={returnUrl} />
                  <div className="signin--forgotPass">
                    <a
                      className="  hover:underline"
                      onClick={handleForgotPassword}
                      style={{ cursor: "pointer" }}
                    >
                      I forgot my password?
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="signin--formTitle">Enter your email</h2>
                  <form>
                    <input
                      type="email"
                      id="email-address-password"
                      onChange={handleChangeEmailPassword}
                      name="email-password"
                      autoComplete="nope"
                      required
                      placeholder="Your email"
                      className="signin--inputEmail  p-2 text-center w-full placeholder-gray-500 "
                    />
                    {error && (
                      <p className="text-rose-600 pt-2 text-sm text-center">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={!loginEnabled}
                      onClick={resetPasswordFunction}
                      className="signin--btn"
                    >
                      Reset Password
                    </button>
                  </form>
                  <div className="text-center text-white italic text-sm mt-3 mb-5 hover:underline">
                    <a
                      onClick={handleForgotPasswordOff}
                      style={{ cursor: "pointer" }}
                    >
                      Go back
                    </a>
                  </div>
                </>
              )}
              <h2 className="signin--otherTitle">Other Log In Options</h2>

              {/* <Web3ContextProvider>
								<SignInWeb3 />
							</Web3ContextProvider> */}

              {/* <Web3ContextProviderNsfw> */}
              <SignInWeb3 returnUrl={returnUrl} />
              {/* </Web3ContextProviderNsfw> */}

              {/* <div className="signin--withoutAcc text-center">
                <p>Don`t have an account? </p>
                <Link
                  href="/sign-up"
                  passHref={true}
                  className="font-bold"
                  legacyBehavior
                >
                  <a className=" font-bold hover:underline">
                    {" "}
                    Sign up{" "}
                  </a>
                </Link>
                <hr/>
              </div> */}
              <div className="signin--support flex justify-center">
                <a
                  href="mailto:support@vacabee.com"
                  className=" hover:underline"
                >
                  support@vacabee.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
