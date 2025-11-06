import { useId, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const id = useId();

  const handleSubmit = (formData: FormData) => {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    console.log(username, password);
  };

  return (
    <>
      <form action={handleSubmit}>
        <label htmlFor={`${id}-username`}>
          Login
          <input type="text" name="username" id={`${id}-username`} />
        </label>
        <label htmlFor={`${id}-password`}>
          Password
          <input type="password" name="password" id={`${id}-password`} />
        </label>
        <fieldset>
          <legend>Delivery method:</legend>
          <label>
            <input type="radio" name="delivery" value="pickup" />
            Pick up
          </label>
          <label>
            <input type="radio" name="delivery" value="delivery" />
            Courier delivery
          </label>
        </fieldset>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default App;
