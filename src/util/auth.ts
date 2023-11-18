import { ConnectionType } from "@/app/web3-stuff/libs/connections";
import axios from "axios";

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

export const getWalletConnectionType = () => {
  if (localStorage && localStorage.getItem("connectionType")) {
    return localStorage.getItem("connectionType") as ConnectionType;
  }
  return null;
};

export const validateToken = async () => {
  // TODO: delete before production - Web2 user
  // return {
  //     tokenValid: true,
  //     isWeb3: false,
  //     walletAttached: true,
  //     hasNft: true,
  //     email: 'luka@luka.com',
  //     phoneNumberVerified: true,
  //     fullname: 'Luka Mejic',
  // };

  // TODO: delete before production - Web3 user
  // return {
  //     tokenValid: true,
  //     isWeb3: true,
  //     walletAttached: true,
  //     hasNft: true,
  //     email: 'luka@luka.com',
  //     phoneNumberVerified: true,
  //     fullname: 'Luka Mejic',
  // };

  // TODO: delete before production - Web2 Checkout
  // return {
  //     tokenValid: true,
  //     isWeb3: false,
  //     email: 'luka@luka.com',
  //     fullname: 'Luka Mejic',
  // };

  // TODO: delete before production - Web3 Checkout
  // return {
  //     tokenValid: true,
  //     isWeb3: true,
  //     email: 'luka@luka.com',
  //     fullname: 'Luka Mejic',
  // };

  if (localStorage && localStorage.getItem("user")) {
    const userDataFromBackend = await validateTokenOnBackend();
    if (userDataFromBackend && userDataFromBackend.tokenValid) {
      return userDataFromBackend;
    }
    return null;
  }

  return null;
};

export const getToken = () => {
  if (localStorage && localStorage.getItem("user")) {
    let tmpUser = localStorage.getItem("user");
    let currentUserTmp = tmpUser ? JSON.parse(tmpUser) : null;
    return currentUserTmp ? currentUserTmp.jwt : null;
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

const validateTokenOnBackend = async () => {
  try {
    if (getToken()) {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
        {
          timeout: 15000,
          headers: { "x-access-token": getToken() },
        }
      );

      /*if (response.status == 200) {
        return response.data;
      }*/
      return response.data;
    }
    return null;
  } catch {}

  removeToken();
  return null;
};

export const getTokenEmailOnBackend = async () => {
  try {
    if (getToken()) {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
        {
          timeout: 13000,
          headers: { "x-access-token": getToken() },
        }
      );

      if (response.status == 200) {
        return response.data.email;
      }
    }
    return null;
  } catch {}

  removeToken();
  return null;
};

export const getTierPrices = async (paymentType: string) => {

  if (paymentType === "UPGRADE_TIER") {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/tier/upgrade-prices`,
        {
          timeout: 13000,
          headers: { "x-access-token": getToken() },  // NOTE mogu da se dobiju cene i ako korisnik nije ulogovan?
        }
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
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/getPricesByTiers`,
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
  console.log("has nft: ??" + hasNft)
  return tokenValid && (hasNft || isBoomerang || isGuestPass)
}

export function shouldUserPay(token: any): boolean {
  if (!token) {
    return false;
  }

  const { tokenValid, hasNft, isBoomerang, isGuestPass } = token;
  return tokenValid && (!hasNft && !isBoomerang && !isGuestPass);
}
