// src/utils/crypto.ts
import crypto from "crypto";

export function decryptIbanOAEP(encryptedBase64: string) {
  if (!encryptedBase64) return "";

  // normalize private key from env (replace escaped \n with actual newline)
  const privateKey = (process.env.RSA_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  if (!privateKey) throw new Error("RSA_PRIVATE_KEY missing");

  const buffer = Buffer.from(encryptedBase64, "base64");
  const uint8Array = new Uint8Array(buffer);

  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    uint8Array
  );

  return decrypted.toString("utf8");
}
