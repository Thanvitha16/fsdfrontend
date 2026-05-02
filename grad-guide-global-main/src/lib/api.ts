import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

const VERIFIED_EMAILS = new Set([
  "student@campus.edu",
  "employer@techcorp.com",
  "officer@campus.edu",
  "admin@campus.edu",
]);

const OTP_STORE: Record<string, string> = {};

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

export default API;

export const sendOtp = async (email: string) => {
  OTP_STORE[email] = generateOtp();
  return "OTP sent to your email";
};

export const verifyOtp = async (email: string, otp: string) => {
  const expectedOtp = OTP_STORE[email];

  if (!expectedOtp) {
    return "OTP not found";
  }

  if (otp !== expectedOtp) {
    return "Invalid OTP";
  }

  VERIFIED_EMAILS.add(email);
  delete OTP_STORE[email];
  return "Verified";
};

export const checkEmailVerified = async (email: string) => {
  return VERIFIED_EMAILS.has(email) ? "VERIFIED" : "NOT VERIFIED";
};

export const createApplication = async (data: any) => {
  const response = await API.post("/applications", data);
  return response.data;
};