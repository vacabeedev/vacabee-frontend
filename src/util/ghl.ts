import axios from "axios";
import { getToken } from "./auth";

export const createGhlContact = async (utm1: string, utm2: string, utm3: string, utm4: string, utm5: string) => {
  try{
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/create-ghl-opportunity`,
      {
        utm1, utm2, utm3, utm4, utm5
      },
      {
        timeout: 7000,
        headers: { "x-access-token": getToken() },
      }
    );
  }catch(error:any){console.log(error);}
};

export const priceGhlOpportunity = async (price:number) => {
  try{
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/set-price-ghl-opportunity`,
      {
        price
      },
      {
        timeout: 7000,
        headers: { "x-access-token": getToken() },
      }
    );
  }catch(error:any){console.log(error);}
};
