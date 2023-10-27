import axios from "axios";
import React from "react";
import { TurnstileObject } from "turnstile-types";

export type StateSetter<T> = (value: React.SetStateAction<T>) => void;
export type PromiseFunction = (e: any) => Promise<void>;
export type TurnstileIdeWrapper = {
  turnstileId: string
}
/**
 * Prevents default. If @param shouldVerify is false, calls the protected function and returns.
 * 
 * Big Boy Abstraction. Happy refactoring, motherfucker. 
 * 
 * Let me know how it goes at: damir@vacabee.com
 * 
 * @param setField Setter for whichever field you're protecting with this function. Choose wisely! It will disable, and afterwards enable the field.
 * @param setError Setter for the error. If it errs, it will set it.
 * @param protectedFunction Whatever function call you want to protect with the captcha code.
 * @param turnstile Renders the captcha element.
 * @param tunrstileIdWrapper You have to wrap the turnstileId in an object so you can pass it as a reference.
 * @param shouldVerify Turns this function on or off. If it's false, this function will return right away. Happy localhost development.
 * @returns 
 */
export function getVerifyCaptchaToken(
  setField: StateSetter<boolean>, 
  setError: StateSetter<string>, 
  protectedFunction: PromiseFunction,
  turnstile: TurnstileObject,
  tunrstileIdWrapper: TurnstileIdeWrapper,
  shouldVerify: boolean
  ) {
  return function verifyCaptchaToken(e: any) {
    e.preventDefault();
    console.log("CALLED VERIFY CAPTCHA TOKEN");
    console.log("SHOULD VERIFY", shouldVerify);
    console.log(setField.name);
    console.log(setError.name);
    console.log(protectedFunction.name);

    if (!shouldVerify) {
      protectedFunction(e);
      return;
    }

    try {
      setField(false);
      setError("");
      tunrstileIdWrapper.turnstileId = turnstile.render('#captcha-container', {
        sitekey: `${process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY}`,
        theme: 'light',
        callback: async function (token: string) {
          console.log(`Challenge Success ${token}`);

          const captchaStatusResponse = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-captcha`,
            { token: token },
            {
              timeout: 5000,
            }
          );

          const captchaStatus = captchaStatusResponse.data;

          if (captchaStatus.success) {
            console.log("verification ok")

            if (tunrstileIdWrapper.turnstileId) {
              try {
                turnstile.remove(tunrstileIdWrapper.turnstileId);
              } catch { }
            }

            protectedFunction(e);
          } else {
            setError("Invalid captcha.")
            setField(true);
          }
        },
      });
    } catch {
      protectedFunction(e);
    }
  }
}
