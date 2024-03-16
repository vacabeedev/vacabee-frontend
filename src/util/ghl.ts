import axios from "axios";
import { getAxiosConfig, getTokenLocalStorage } from "./auth";

export const createGhlContact = async (utm1: string, utm2: string, utm3: string, utm4: string, utm5: string) => {
  return true;
  try{
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/create-ghl-opportunity`,
      {
        utm1, utm2, utm3, utm4, utm5
      },
      getAxiosConfig(17000)
    );
  }catch(error:any){console.log(error);}
};

export const priceGhlOpportunity = async (price:number) => {
  return true;
  try{
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/set-price-ghl-opportunity`,
      {
        price
      },
      getAxiosConfig(17000)
    );
  }catch(error:any){console.log(error);}
};
