import axios from "axios";
import Cookies from "js-cookie";
import {
  SuccessAlert,
  WarningAlert,
} from "../Reusable Funcations/ReusableFuncation";

export const getData = async (url: string) => {
  const alldata: any = Cookies.get("HCM_User_Role");
  if (!alldata) {
    window.location.reload();
  }
  const tokens = JSON.parse(alldata).token;
  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${tokens}`,
      },
    });
    if (response?.data) {
      return response?.data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

export const postData = async (
  url: string,
  data: any,
  send: boolean = false
) => {
  const alldata: any = Cookies.get("HCM_User_Role");

  if (!alldata) {
    window.location.reload();
  }

  const tokens = JSON.parse(alldata).token;

  try {
    const response = await axios.post(url, data, {
      headers: {
        Authorization: ` Bearer ${tokens}`,
      },
    });
    if (response.status == 201 || response.status == 200) {
      return response;
    }
  } catch (error: any) {
    if (send) {
      if (error?.response?.data?.message) return error?.response?.data?.message;
      return error?.response?.data?.error;
    }
  }
};

export const patchData = async (
  url: string,
  data: any,
  send: boolean = false
) => {
  const alldata: any = Cookies.get("HCM_User_Role");
  if (!alldata) {
    window.location.reload();
  }
  const tokens = JSON.parse(alldata).token;
  try {
    const response = await axios.patch(url, data, {
      headers: {
        Authorization: ` Bearer ${tokens}`,
      },
    });
    if (response.status == 201 || response.status == 200) {
      return response;
    }
  } catch (error: any) {
    if (send) {
      if (error?.response?.data?.message) return error?.response?.data?.message;
      return error?.response?.data?.error;
    }
  }
};

export const putData = async (
  url: string,
  data: any,
  showMessage: boolean = true,
  send: boolean = false
) => {
  const alldata: any = Cookies.get("HCM_User_Role");
  if (!alldata) {
    window.location.reload();
  }
  const tokens = JSON.parse(alldata).token;
  try {
    const response = await axios.put(url, data, {
      headers: {
        Authorization: ` Bearer ${tokens}`,
      },
    });
    if (response) {
      return response;
    }
  } catch (error: any) {
    if (send) {
      if (error?.response?.data?.message) return error?.response?.data?.message;
      return error?.response?.data?.error;
    }
  }
};

export const deleteData = async (url: string, messageid: string) => {
  const alldata: any = Cookies.get("HCM_User_Role");
  if (!alldata) {
    window.location.reload();
  }
  const tokens = JSON.parse(alldata).token;
  try {
    const response = await axios.delete(url, {
      headers: {
        Authorization: `Bearer ${tokens}`,
      },
    });
    if (response.status == 200) {
      SuccessAlert("Saved Successfully", messageid);
    }
  } catch (error: any) {
    const message = error?.response?.data?.error || "Something went wrong";
    WarningAlert(message, messageid, null, true);
    return error;
  }
};

export const deleteDataNoMessage = async (url: string) => {
  const alldata: any = Cookies.get("HCM_User_Role");
  if (!alldata) {
    window.location.reload();
  }
  const tokens = JSON.parse(alldata).token;
  try {
    const response = await axios.delete(url, {
      headers: {
        Authorization: `Bearer ${tokens}`,
      },
    });
    if (response.status == 200) {
      // message.success("Delete Successfully");
    }
  } catch (error) {
    return error;
  }
};
