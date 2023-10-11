"use client";
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from "react";
import "../styles/components/_cookiebanner.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";

export const CookieBanner = () => {
  const [cookieConsent, setCookieConsent] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const storedCookieConsent =
      localStorage.getItem("cookie_consent") == "true";

    setCookieConsent(storedCookieConsent);
  }, [setCookieConsent]);

  return (
    <>
      {!cookieConsent && !showModal && (
        <div className="cookie--container">
          <div className="cookie--content flex flex-row gap-x-4 justify-center items-center content-center">
            <div className="cookie--text">
              <p className="text-white">
                We use{" "}
                <span className="font-bold text-yellow-400 hover:underline">
                  <button
                    className="hover:underline"
                    onClick={() => {
                      setShowModal(true);
                    }}
                  >
                    cookies
                  </button>
                </span>{" "}
                on our site.
              </p>
            </div>
            <div className="cookie--actions flex justify-between ">
              <button
                className="cookie--btnn "
                type="button"
                onClick={() => {
                  setCookieConsent(true);
                  localStorage.setItem("cookie_consent", "true");
                }}
              >
                Accept
              </button>
              <button
                className="cookie--btnn"
                type="button"
                onClick={() => {
                  setCookieConsent(true);
                  localStorage.setItem("cookie_consent", "false");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {showModal && (
        <div className="cookieModal--container justify-center mx-5 items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50">
          <div className="cookieModal--content flex flex-col justify-center items-center content-center">
            <div className="cookieModal--title">
              <h1>Cookies Policy for Vacabee</h1>
            </div>
            <div className="cookieModal--message py-6">
              <h4 className=" text-white">Last Updated: September, 2023</h4>

              <p className="text-white  py-4">
                This Cookies Policy explains how Vacabee ("we," "us," or "our")
                uses cookies and similar tracking technologies when you visit
                our booking website https://vacabee.com/ (the "Website"). This
                policy provides you with information about what cookies are, how
                we use them, and how you can manage them.
              </p>
              <br />
              <h3 className="text-white font-bold py-4 underline ">
                What are Cookies?
              </h3>
              <p className="text-white ">
                MSG reserves the right to suspend, discontinue, or terminate
                your Membership if MSG reasonably suspects that you do not or no
                longer satisfy the eligibility requirements, or of using your
                Membership and/or Member Benefits in a manner inconsistent with
                these Terms and Conditions.
              </p>
              <h3 className="text-white font-bold py-4 underline ">
                How We Use Cookies?{" "}
              </h3>
              <p className="text-white ">
                We use cookies on our booking website for the following
                purposes:
              </p>
              <br />
              <p className="text-white ">
                1. Essential Cookies: These cookies are necessary for the
                operation of our booking platform. They enable you to browse our
                Website, make reservations, and use its essential features.
                Without these cookies, the booking process may not function
                properly.
              </p>
              <br />
              <p className="text-white ">
                2. Performance and Analytics Cookies: These cookies help us
                understand how visitors use our booking platform. They collect
                information about which properties or services are viewed, how
                users navigate the site, and any error messages they encounter.
                We use this information to improve the performance and
                functionality of our booking platform.{" "}
              </p>
              <br />
              <p className="text-white ">
                3. Functionality Cookies: These cookies allow our Website to
                remember your preferences and choices, such as your preferred
                language or currency, to enhance your booking experience.
              </p>
              <br />
              <p className="text-white ">
                Advertising and Targeting Cookies: These cookies are used to
                deliver relevant advertisements to you and track the
                effectiveness of our advertising campaigns. They may also be
                used by third-party advertisers to display personalized ads
                based on your interests.
              </p>
              <h3 className="text-white font-bold py-4 underline ">
                Third-Party Cookies
              </h3>
              <p className="text-white pb-4 ">
                We may also use cookies and similar technologies provided by
                third-party partners, such as payment processors and analytics
                services. These third-party cookies may collect information
                about your online activities, and their use is governed by the
                privacy policies of the respective third parties. We do not
                control or have access to data collected by third-party cookies.
              </p>
              <h3 className="text-white font-bold py-4 underline ">
                Managing Cookies{" "}
              </h3>
              <p className="text-white pb-4 ">
                You can manage or delete cookies through your browser settings.
                The method for doing this varies depending on the browser you
                use. You can find more information on how to manage cookies in
                your browser's help documentation.
              </p>
              <h3 className="text-white font-bold py-4 underline ">
                Contact Us
              </h3>
              <p className="text-white pb-4 ">
                If you have any questions about our Cookies Policy or how we use
                cookies on our booking platform, please contact us at&nbsp;
                <a
                  href="mailto:support@vacabee.com"
                  className="underline hover:text-yellow-400"
                >
                  support@vacabee.com
                </a>
              </p>
              <h3 className="text-white font-bold py-4 underline ">
                Changes to this Cookies Policy
              </h3>
              <p className="text-white pb-4 ">
                We may update this Cookies Policy from time to time to reflect
                changes in our practices or for other operational, legal, or
                regulatory reasons. We encourage you to review this policy
                periodically for any updates.
              </p>
            </div>
            <div className="cookieModal--footer pt-4">
              <div className="cookieModal--actions flex justify-between gap-x-6 items-center content-center">
                <button
                  className="cookie--btnn "
                  type="button"
                  onClick={() => {
                    setCookieConsent(true);
                    localStorage.setItem("cookie_consent", "true");
                    setShowModal(false);
                  }}
                >
                  Accept
                </button>
                <button
                  className="cookie--btnn"
                  type="button"
                  onClick={() => {
                    setCookieConsent(true);
                    localStorage.setItem("cookie_consent", "false");
                    setShowModal(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
