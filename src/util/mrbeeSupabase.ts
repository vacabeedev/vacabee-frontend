import axios from "axios";

const BASE_URL = process.env.REACT_APP_SUPABASE_URL;
const API_KEY = process.env.REACT_APP_SUPABASE_API_KEY;

export async function getTableData(table: any) {
  const res = await axios.get(`${BASE_URL}/supaGetData?table=${table}`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });
  return res.data;
}

export async function postData(table: any, data: any) {
  const res = await axios.post(
    `${BASE_URL}/supaPostData`,
    { table, data },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );
  return res.data;
}

export async function putData(table: any, data: any, match: any) {
  const res = await axios.put(
    `${BASE_URL}/supaPutData`,
    { table, data, match },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );
  return res.data;
}

export async function deleteData(table: any, match: any) {
  const res = await axios.delete(`${BASE_URL}/supaDeleteData`, {
    data: { table, match },
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });
  return res.data;
}
