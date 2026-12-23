// Gesla ne shranimo, shranimo samo njegov zgoščeni zapis (SHA-256), iz katerega
// gesla ne moremo prebrati. Ob prijavi zgostimo vneseno geslo in primerjamo zapisa.
// E-pošto dodamo zato, da imata uporabnika z enakim geslom različen zapis.
// V pravi aplikaciji bi to delal strežnik s počasnejšim algoritmom (npr. bcrypt).
export async function zgostiGeslo(email, geslo) {
  const bajti = new TextEncoder().encode(email + geslo)
  const zgoscenka = await crypto.subtle.digest('SHA-256', bajti)
  return [...new Uint8Array(zgoscenka)].map((bajt) => bajt.toString(16).padStart(2, '0')).join('')
}
