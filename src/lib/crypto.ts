/**
 * Web Crypto API Utility for AES-GCM Encryption
 * Provides basic string encryption/decryption using a master key.
 * Backwards compatible with legacy Base64 encoding.
 */

// A default robust fallback key if none is provided via environment variables.
// In production, ALWAYS use VITE_VAULT_MASTER_KEY set to a 32-character secure string.
const MASTER_KEY_STRING = import.meta.env.VITE_VAULT_MASTER_KEY || "CapybaraVaultMasterFallbackKey01";
const PREFIX = "aes:"; // Used to identify natively encrypted strings

/**
 * Derives a CryptoKey from a string passphrase using SHA-256 to ensure it's
 * the correct length/format for AES-GCM (256-bit).
 */
const deriveKey = async (secret: string): Promise<CryptoKey> => {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.digest("SHA-256", enc.encode(secret));

    return await window.crypto.subtle.importKey(
        "raw",
        keyMaterial,
        { name: "AES-GCM" },
        false,
        ["encrypt", "decrypt"]
    );
};

// Singleton key promise to avoid re-deriving on every call
let cachedKeyPromise: Promise<CryptoKey> | null = null;
const getKey = () => {
    if (!cachedKeyPromise) {
        cachedKeyPromise = deriveKey(MASTER_KEY_STRING);
    }
    return cachedKeyPromise;
};

/**
 * Encrypts a plaintext string using AES-256-GCM.
 * Returns a base64 string formatted as: `aes:base64(iv):base64(ciphertext)`
 */
export const encryptString = async (plaintext: string): Promise<string> => {
    try {
        const key = await getKey();
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const enc = new TextEncoder();

        const ciphertextBuffer = await window.crypto.subtle.encrypt(
            { name: "AES-GCM", iv },
            key,
            enc.encode(plaintext)
        );

        // Convert buffers to base64
        const ivBase64 = btoa(String.fromCharCode(...new Uint8Array(iv)));
        const cipherBase64 = btoa(String.fromCharCode(...new Uint8Array(ciphertextBuffer)));

        return `${PREFIX}${ivBase64}:${cipherBase64}`;
    } catch (e) {
        console.error("Encryption failed:", e);
        throw new Error("Failed to encrypt data");
    }
};

/**
 * Decrypts a previously encrypted string.
 * Automatically handles backwards compatibility for strings encoded with simple Base64.
 */
export const decryptString = async (encryptedText: string): Promise<string> => {
    if (!encryptedText) return "";

    // 1. Check if it's the new AES format
    if (encryptedText.startsWith(PREFIX)) {
        try {
            const key = await getKey();
            const parts = encryptedText.substring(PREFIX.length).split(":");
            if (parts.length !== 2) throw new Error("Invalid cipher format");

            const [ivBase64, cipherBase64] = parts;

            // Decode base64 to Uint8Array
            const ivStr = atob(ivBase64);
            const iv = new Uint8Array(ivStr.length);
            for (let i = 0; i < ivStr.length; i++) iv[i] = ivStr.charCodeAt(i);

            const cipherStr = atob(cipherBase64);
            const ciphertext = new Uint8Array(cipherStr.length);
            for (let i = 0; i < cipherStr.length; i++) ciphertext[i] = cipherStr.charCodeAt(i);

            // Decrypt
            const decryptedBuffer = await window.crypto.subtle.decrypt(
                { name: "AES-GCM", iv },
                key,
                ciphertext
            );

            const dec = new TextDecoder();
            return dec.decode(decryptedBuffer);
        } catch (e) {
            console.error("Decryption failed:", e);
            return "--- ERRO AO DESCRIPTOGRAFAR ---";
        }
    }

    // 2. Legacy Base64 Fallback
    try {
        return decodeURIComponent(atob(encryptedText));
    } catch {
        // If it wasn't even base64 encoded, just return it as is
        return encryptedText;
    }
};
