"use client";

import { getToken } from "@/util/auth";
import axios from "axios";

export const getCoinbaseChargeCode = async (
  usdAmount: number
): Promise<string> => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-coinbase-charge`,
    {
      usdAmount,
    },
    {
      timeout: 5000,
      headers: { "x-access-token": getToken() },
    }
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
    {
      timeout: 5000,
      headers: { "x-access-token": getToken() },
    }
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
    {
      timeout: 5000,
      headers: { "x-access-token": getToken() },
    }
  );
  return response.data.code;
};
