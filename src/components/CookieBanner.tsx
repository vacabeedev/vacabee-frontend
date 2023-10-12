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
                Accept all Cookies
              </button>
              <button
                className="cookie--btnn"
                type="button"
                onClick={() => {
                  setCookieConsent(true);
                  localStorage.setItem("cookie_consent", "true");
                }}
              >
                Accept only Essential Cookies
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

              <p className="text-white  pt-4">
                This Cookies Policy explains how MSG Solutions USA, LLC ("we,"
                "us," or "our") uses cookies and similar tracking technologies
                when you visit our website https://vacabee.com/ (the "Website")
                and any of its related products and services. This policy
                provides you with information about what cookies are, how we use
                them, and how you can manage them.
              </p>
              <br />
              <h3 className="text-white font-bold py-4 underline ">
                What are Cookies?
              </h3>
              <p className="text-white py-2">
                Like many websites, our Website uses cookies. Cookies are small
                text files that are placed on your computer or other devices
                when websites are loaded in a web browser. They are widely used
                to make websites work efficiently, improve user experience, and
                provide information to website owners, either for a single visit
                (through a “session cookie”) or for multiple, repeat visits
                (through a “persistent cookie”).
              </p>
              <p className="text-white py-2">
                Session cookies are temporary cookies that are used during the
                course of your visit to our Website, and they expire when you
                close your web browser.
              </p>
              <p className="text-white py-2">
                Persistent cookies are used to remember your preferences within
                our Website and remain on your desktop or mobile device even
                after you close your web browser or restart your device. They
                ensure a consistent and efficient experience for you while
                visiting the Website.{" "}
              </p>
              <p className="text-white py-2">
                Cookies may be set by the Website (“first-party cookies”), or by
                third parties, such as those who serve content or provide
                advertising or analytics services on the Website (third-party
                cookies”). These third parties can recognize you when you visit
                our Website, and also when you visit certain other websites.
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
                1. Essential Cookies: These cookies are necessary for us to
                offer you the best possible experience when accessing and
                navigating through our Website and using its essential features.
                Without these cookies, certain essential features of our Website
                would not be available, and you would not be able to use certain
                services. For example, we use essential cookies and similar
                technologies to recognize that you have created an account and
                have logged into that account to access the Website content or
                make travel reservations through the Website; provide
                functionality such as trip planning based on bookings made
                through our Website; remember information that is essential to
                determining how your search results are displayed, such as your
                language and currency preferences; provide login functionality
                and customer support services; and gather important information
                about how our products and services are used, which influence
                vital product decisions, updates, and changes.
              </p>
              <br />
              <p className="text-white ">
                2. Performance and Analytics Cookies: These cookies are used to
                monitor and improve the function and service of our Website, and
                enable us to understand how visitors use our Website. They can
                also help us track down problems you may encounter when using
                our Website. For example, these cookies collect information
                about which travel-related properties or services are viewed on
                the Website, how users navigate the Website, and any error
                messages users encounter on the Website.
              </p>
              <br />
              <p className="text-white ">
                3. Functionality Cookies: These cookies allow us to operate our
                Website in accordance with your preferences and choices. For
                example, we will recognize your username and remember how you
                customized the Website during future visits to enhance your
                booking experience, such as by using your preferred language or
                currency.
              </p>
              <br />
              <p className="text-white ">
                4. Advertising and Targeting Cookies: These cookies are used to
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
                If you don’t like the idea of cookies or certain types of
                cookies, you can change your browser’s settings to delete
                cookies that have already been set and to not accept new
                cookies. The method for doing this varies depending on the
                browser you use. You can find more information on how to manage
                cookies by viewing your browser's help documentation. Please be
                aware that if you do not configure your browser you will accept
                cookies provided by our Website.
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
                We may update this Cookie Policy from time to time to reflect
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
                  Accept all Cookies
                </button>
                <button
                  className="cookie--btnn"
                  type="button"
                  onClick={() => {
                    setCookieConsent(true);
                    localStorage.setItem("cookie_consent", "true");
                    setShowModal(false);
                  }}
                >
                  Accept only Essential Cookies
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
