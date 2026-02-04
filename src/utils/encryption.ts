import CryptoJS from "crypto-js";

const ENCRYPTION_KEY =
  process.env.ENCRYPTION_KEY || "default-key-change-in-production";

export const encryptSecret = (content: string, password: string): string => {
  // First encrypt with user's password
  const firstEncryption = CryptoJS.AES.encrypt(content, password).toString();

  // Then encrypt with system key for double security
  const finalEncryption = CryptoJS.AES.encrypt(
    firstEncryption,
    ENCRYPTION_KEY,
  ).toString();

  return finalEncryption;
};

export const decryptSecret = (
  encryptedContent: string,
  password: string,
): string | null => {
  try {
    // First decrypt with system key
    const firstDecryption = CryptoJS.AES.decrypt(
      encryptedContent,
      ENCRYPTION_KEY,
    ).toString(CryptoJS.enc.Utf8);

    if (!firstDecryption) return null;

    // Then decrypt with user's password
    const finalDecryption = CryptoJS.AES.decrypt(
      firstDecryption,
      password,
    ).toString(CryptoJS.enc.Utf8);

    return finalDecryption || null;
  } catch (error) {
    return null;
  }
};
