"use client";

import { getAxiosConfig } from "@/util/auth";
import axios from "axios";

export const getCoinbaseChargeCode = async (
  usdAmount: number
): Promise<string> => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-coinbase-charge`,
    {
      usdAmount,
    },
    getAxiosConfig(15000)
  );
  return response.data.code;
};

export const getCoinbaseChargeCodeCourse = async (
  courseId: string
): Promise<string> => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-course-crypto-purchase`,
    {
      courseId,
    },
    getAxiosConfig(15000)
  );
  return response.data.code;
};

export const getCoinbaseChargeCodeMembership = async (
  tier: number, type: string, discountCode?: string
): Promise<string> => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-membership-coinbase-purchase`,
    {
      tier,
      type,
      discountCode
    },
    getAxiosConfig(15000)
  );
  return response.data.code;
};
