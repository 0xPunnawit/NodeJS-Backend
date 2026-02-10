const fs = require("fs");
const crypto = require("crypto");

// อ่านไฟล์ private key และ public key
const publicKey = fs.readFileSync("public.key", "utf8");
const privateKey = fs.readFileSync("private.key", "utf8");

// ข้อมูลที่ต้องการเข้ารหัส เช่น เลขบัตรประชาชน
const personalData = "2004168780682"; // ตัวอย่างเลขบัตรประชาชน

// การเข้ารหัสข้อมูล (ใช้ public key)
const encryptedData = crypto.publicEncrypt(
  publicKey,
  Buffer.from(personalData),
);
console.log("Encrypted Data (RSA):", encryptedData.toString("base64"));

// การถอดรหัสข้อมูล (ใช้ private key)
const decryptedData = crypto.privateDecrypt(privateKey, encryptedData);
console.log("Decrypted Data (RSA):", decryptedData.toString());

// การเข้ารหัสข้อมูลด้วย AES (Symmetric Key Encryption)
const secretKey = crypto.randomBytes(32); // คีย์ AES 256-bit
const iv = crypto.randomBytes(16); // IV สำหรับ AES

// การเข้ารหัสด้วย AES
const cipher = crypto.createCipheriv("aes-256-cbc", secretKey, iv);
let encryptedAesData = cipher.update(personalData, "utf8", "hex");
encryptedAesData += cipher.final("hex");
console.log("Encrypted Data (AES):", encryptedAesData);

// การถอดรหัสข้อมูลด้วย AES
const decipher = crypto.createDecipheriv("aes-256-cbc", secretKey, iv);
let decryptedAesData = decipher.update(encryptedAesData, "hex", "utf8");
decryptedAesData += decipher.final("utf8");
console.log("Decrypted Data (AES):", decryptedAesData);
