export const isUserDetailsValid = (inputValues, setInputValues, setError) => {
  const { email, password } = inputValues;
  const userEmail = email?.trim();
  const userPassword = password?.trim();
  const userEmailHasImportParts = userEmail.includes("@gmail.com");
  const userEmailLengthIsCorrect = userEmail?.length > 10;
  const userPasswordLegthIsCorrect = userPassword.length > 5;
  const userPasswordHasSpaces = userPassword.includes(" ");

  const isUserEmailValid = userEmailHasImportParts && userEmailLengthIsCorrect;
  const isUserPasswordValid =
    userPasswordLegthIsCorrect && !userPasswordHasSpaces;

  if (!isUserEmailValid) {
    setError("Please check your email missing some data.");
    return;
  } else if (!isUserPasswordValid) {
    setError("Password must be greater than 5 with no spaces.");
    return;
  }

  setInputValues((values) => {
    return { ...values, email: "", password: "" };
  });
  setError("");
  return true;
};
