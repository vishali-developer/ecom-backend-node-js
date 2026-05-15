import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    axios.post("http://localhost:2100/user/login", formData, {
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((response) => {
      console.log(response.data);
      localStorage.setItem("token", response.data.token);
    })
    .catch((error) => {
      console.error("There was an error logging in!", error);
    });
  };
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <form className="flex flex-col gap-4 w-1/3" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 rounded px-4 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 rounded px-4 py-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 transition duration-200"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
