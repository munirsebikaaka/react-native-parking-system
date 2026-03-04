import axios from "axios";

const API_KEY = "AIzaSyAX_Ks5qpM6i1efLZrh1q3HVGL0yXfZB38";
export async function postUser(userDetails) {
  const { email, password } = userDetails;
  try {
    await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}
`,
      {
        email: email.trim(),
        password: password.trim(),
        returnSecureToken: true,
      },
    );
  } catch (e) {
    console.log("base", e.response.data);
  }
}
