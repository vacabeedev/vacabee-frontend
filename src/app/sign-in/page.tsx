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
import { validateToken } from "@/util/auth";
import Web3ContextProvider from "../web3-stuff/context/Web3Context";
import { Web3ContextProviderNsfw } from "../web3-stuff/libs/components/Web3ContextProviderNsfw";
import { SignInWeb2 } from "@/components/SignInWeb2";
import { SignInWeb3 } from "@/components/SignInWeb3";
import { Loading } from "@/components/Loading";
import { CookieBanner } from "@/components/CookieBanner";

export default function SignIn() {
  const router = useRouter();

  const [validated, setValidated] = useState(false);

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (
        validateTokenData &&
        validateTokenData.tokenValid &&
        validateTokenData.hasNft
      ) {
        router.push("/home");
      } else if (
        validateTokenData &&
        validateTokenData.tokenValid &&
        !validateTokenData.hasNft
      ) {
        router.push("/membership");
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
          timeout: 5000,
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
      <div className="container1 w-full h-full mx-auto flex bg-cover bg-center  ">
        <div className="signin w-full   pt-2 justify-center items-center  ">
          <div className="signin--header flex items-center justify-between p-8 ">
            <div className="signin--logo">
              <Image
                src={vacabeeLogo}
                width={200}
                height={70}
                alt="Logo Vacabee"
              />
            </div>
            <a
              className="signinn--back hover:text-amber-300 pr-6  pt-1 text-white"
              href="https://www.vacabee.com"
            >
              <Image
                src={landingIcon}
                width={40}
                height={40}
                alt="Logo Vacabee"
              />
            </a>
          </div>
          <div className="signin--content flex  justify-center  items-center ">
            <div className="signin--title">
              <h1 className="text-white text-center  font-bold text-6xl sm:text-6xl">
                Welcome to the{" "}
                <span className="text-amber-400 font-bold ">Vacabee</span>{" "}
                community!
              </h1>
            </div>
            <div className="signin--form bg-white p-12  rounded-3xl text-left ">
              {!forgotPassword ? (
                <>
                  <SignInWeb2 />
                  <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
                    <a
                      className="  hover:underline"
                      onClick={handleForgotPassword}
                      style={{ cursor: "pointer" }}
                    >
                      Forgot password?
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h2>Enter your email</h2>
                  <form>
                    <input
                      type="email"
                      id="email-address-password"
                      onChange={handleChangeEmailPassword}
                      name="email-password"
                      autoComplete="email"
                      required
                      placeholder="Your email"
                      className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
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
                      className="btn"
                    >
                      Reset Password
                    </button>
                  </form>
                  <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
                    <a
                      onClick={handleForgotPasswordOff}
                      style={{ cursor: "pointer" }}
                    >
                      Go back
                    </a>
                  </div>
                </>
              )}
              <h2>Other login options</h2>

              {/* <Web3ContextProvider>
								<SignInWeb3 />
							</Web3ContextProvider> */}

              {/* <Web3ContextProviderNsfw> */}
              <SignInWeb3 />
              {/* </Web3ContextProviderNsfw> */}

              <div className="signin--withoutAcc text-center  text-gray-800 text-sm mt-5">
                Don`t have an account? <br />
                <Link
                  href="/sign-up"
                  passHref={true}
                  className="font-bold text-base "
                  legacyBehavior
                >
                  <a className=" font-bold text-base hover:underline">
                    {" "}
                    Sign up{" "}
                  </a>
                </Link>
              </div>
              <div className="signin--support flex justify-center">
                <a
                  href="mailto:support@vacabee.com"
                  className="text-gray-900 text-center mt-2 pt-2 border-t-2 border-zinc-600 hover:underline"
                >
                  support@vacabee.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <CookieBanner />
      </div>
    </div>
  );
}
