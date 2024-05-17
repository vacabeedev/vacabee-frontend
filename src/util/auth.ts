import { ConnectionType } from "@/app/web3-stuff/libs/connections";
import axios, { AxiosRequestConfig } from "axios";

export const saveToken = (token: string) => {
  try {
    localStorage.setItem("user", token);
  } catch (e: any) {
    alert(e.message);
  }
};

export const saveWalletConnectionType = (
  connectionType: ConnectionType | null
) => {
  if (connectionType) {
    localStorage.setItem("connectionType", connectionType);
  }
};

export const getPaymentUuid = async () => {
  if (localStorage && localStorage.getItem("paymentUuid")) {
    return localStorage.getItem("paymentUuid");
  }
  
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-new-payment-uuid`,
    getAxiosConfig(15000)
  );

  localStorage.setItem("paymentUuid", response.data.uuid);

  return response.data.uuid;
};

export const getPaymentUuidUpgrade = async () => {
  if (localStorage && localStorage.getItem("paymentUuidUpgrade")) {
    return localStorage.getItem("paymentUuidUpgrade");
  }
  
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-new-payment-uuid`,
    getAxiosConfig(15000)
  );

  localStorage.setItem("paymentUuidUpgrade", response.data.uuid);

  return response.data.uuid;
};

export const getPaymentUuidSpecial = async () => {
  if (localStorage && localStorage.getItem("paymentUuidSpecial")) {
    return localStorage.getItem("paymentUuidSpecial");
  }
  
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-new-payment-uuid`,
    getAxiosConfig(15000)
  );

  localStorage.setItem("paymentUuidSpecial", response.data.uuid);

  return response.data.uuid;
};


export const getWalletConnectionType = () => {
  if (localStorage && localStorage.getItem("connectionType")) {
    return localStorage.getItem("connectionType") as ConnectionType;
  }
  return null;
};

type UserBackendData = {

}

export const validateToken = async () => {
  if (localStorage && localStorage.getItem("user")) {
    const userDataFromBackend = await validateTokenOnBackend();
    if (userDataFromBackend && userDataFromBackend.tokenValid) {
      return userDataFromBackend;
    }
    return null;
  }

  return null;
};

/**
 * 
 * @returns A token from the local storage, or null, if the user item isn't present.
 */
export const getTokenLocalStorage = (): string | null => {
  if (localStorage && localStorage.getItem("user")) {
    let tmpUser = localStorage.getItem("user");
    let currentUserTmp = tmpUser ? JSON.parse(tmpUser) : null;
    return currentUserTmp ? currentUserTmp.jwt : null;
  }

  return null;
};

export const getTapfRefId = () => {
  if (localStorage && localStorage.getItem("tapf_ref_id")) {
    let tmpClick = localStorage.getItem("tapf_ref_id");
    return tmpClick ? tmpClick : null;
  }

  return null;
};

export const getTapfClickId = () => {
  if (localStorage && localStorage.getItem("tapf_click_id")) {
    let tmpClick = localStorage.getItem("tapf_click_id");
    return tmpClick ? tmpClick : null;
  }

  return null;
};

export const removeTapfClickId = () => {
  if (localStorage) {
    localStorage.removeItem("tapf_click_id");
  }
};

export const removeToken = () => {
  localStorage.removeItem("user");
  //localStorage.removeItem('isAuthenticated');
};

type UserTokenData = {
  tokenValid: boolean,
  isWeb3: boolean,
  walletAttached: boolean
  hasNft: boolean,
  email: string,
  fullname: string,
  phoneNumberVerified: boolean,
  phoneNumber: string,
  isWhitelisted: boolean,
  isBoomerang: boolean,
  isGuestPass: boolean
  referralId: number,
  tier: number
}

/**
 * Checks if the token that the user claims is valid is actually valid.
 * @returns Validated user data or null on error.
 */
const validateTokenOnBackend = async (): Promise<UserTokenData | null> => {
  try {
    if (getTokenLocalStorage()) {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
        getAxiosConfig(15000)
      );

      /*if (response.status == 200) {
        return response.data;
      }*/
      return response.data;
    }
    return null;
  } catch {
    removeToken();
    return null;
  }
};

/**
 * Sets the `x-access-token` header. 
 * 
 * Relies on the token being present in the local storage.
 * @param timeout Request timeout in ms.
 * @returns 
 */
export function getAxiosConfig(timeout: number): AxiosRequestConfig {
  return {
    timeout,
    headers: { "x-access-token": getTokenLocalStorage() },
  }
}

export const getTokenEmailOnBackend = async (): Promise<string | null> => {
  try {
    if (getTokenLocalStorage()) {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
        getAxiosConfig(15000)
      );

      if (response.status == 200) {
        return response.data.email;
      }
    }
    return null;
  } catch {
    removeToken();
    return null;
  }
};

export const getTierPrices = async (paymentType: string, currency: string) => {

  if (paymentType === "UPGRADE_TIER") {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/tier/upgrade-prices`,
        getAxiosConfig(15000)
      );

      if (response.status == 200) {
        return [response.data[0], response.data[1], response.data[2]];
      }
    } catch (error: any) {
      console.log(error);
    }
  }

  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/getPricesByTiers/${currency}`,
      {
        timeout: 13000,
      }
    );

    if (response.status == 200) {
      return [response.data.tier1, response.data.tier2, response.data.tier3, response.data.tier4];
    }
  } catch (error: any) {
    console.log(error);
  }

  return null;
};

export const getSpecialUsePrices = async (currency: string) => {

  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/getSpecialUsePrices/${currency}`,
      {
        timeout: 13000,
      }
    );

    if (response.status == 200) {
      return [response.data.tier1, response.data.tier2, response.data.tier3];
    }
  } catch (error: any) {
    console.log(error);
  }

  return null;
};

export const getSpecialOffers = async () => {

  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-special-events`,
      {
        timeout: 13000,
      }
    );

    if (response.status == 200) {
      return response.data.events;
    }
  } catch (error: any) {
    console.log(error);
  }

  return null;
};

// TODO: Create a type for token
export type AccessToken = {
  tokenValid: boolean,
  hasNft: boolean,
  isBoomerang: boolean
}

/**
 * 
 * @param token 
 */
export function shouldUserHaveAccess(token: any): boolean {
  if (!token) {
    console.log("ne valja token:" + token)
    return false;
  }
  const { tokenValid, hasNft, isBoomerang, isGuestPass } = token;

  return tokenValid && (hasNft || isBoomerang || isGuestPass)
}

export function shouldUserPay(token: any): boolean {
  if (!token) {
    return false;
  }

  const { tokenValid, hasNft, isBoomerang, isGuestPass, suspended } = token;
  return tokenValid && ((!hasNft && !suspended) && !isBoomerang && !isGuestPass);
}


export function shouldUserPayUpgrade(token: any): boolean {
  if (!token) {
    return false;
  }

  const { tokenValid, hasNft, isBoomerang, isGuestPass, suspended } = token;
  return tokenValid && ((!hasNft && suspended) && !isBoomerang && !isGuestPass);
}
