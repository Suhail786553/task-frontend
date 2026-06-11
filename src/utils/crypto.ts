import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY_LEVEL1 = import.meta.env.VITE_ENCRYPTION_KEY_LEVEL1 || 'default-key-change-in-production';
const ENCRYPTION_KEY_LEVEL2 = import.meta.env.VITE_ENCRYPTION_KEY_LEVEL2 || 'default-key-change-in-production';

export const encryptLevel1 = (data: string): string => {
  return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY_LEVEL1).toString();
};

export const decryptLevel1 = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY_LEVEL1);
  return bytes.toString(CryptoJS.enc.Utf8);
};

export const encryptLevel2 = (data: string): string => {
  return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY_LEVEL2).toString();
};

export const decryptLevel2 = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY_LEVEL2);
  return bytes.toString(CryptoJS.enc.Utf8);
};
