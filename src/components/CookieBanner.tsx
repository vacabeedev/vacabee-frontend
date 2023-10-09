"use client";
import { useEffect, useState } from "react";
import "../styles/components/_cookiebanner.scss";

export const CookieBanner = () => {
  const [cookieConsent, setCookieConsent] = useState(true);

  useEffect(() => {
    const storedCookieConsent =
      localStorage.getItem("cookie_consent") == "true";

    setCookieConsent(storedCookieConsent);
  }, [setCookieConsent]);

  return (
    <>
      {!cookieConsent && (
        <div className="cookie--container">
          <div className="cookie--content flex flex-row gap-x-4 justify-center items-center content-center">
            <div className="cookie--text">
              <p className="text-white">
                We use{" "}
                <span className="font-bold text-yellow-400">cookies</span> on
                our site.
              </p>
            </div>
            <div className="cookie--actions">
              <button
                className="cookie--btnn "
                type="button"
                onClick={() => {
                  setCookieConsent(true);
                  localStorage.setItem("cookie_consent", "true");
                }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
