import axios from "axios";

const API_KEY = "AIzaSyAX_Ks5qpM6i1efLZrh1q3HVGL0yXfZB38";
export async function authenticateUser(email, password) {
  const response = await axios.post(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
    {
      email: email.trim(),
      password: password.trim(),
      returnSecureToken: true,
    },
  );

  return response.data;
}
