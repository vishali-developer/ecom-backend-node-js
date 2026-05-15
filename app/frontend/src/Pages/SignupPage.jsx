import { useState } from "react";
import axios from "axios";
export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileimage, setProfileImage] = useState(null);
  
  const handleFileChange = (e) => {
    setProfileImage(e.target.files[0]);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("profileimage", profileimage);
    axios.post("http://localhost:2100/user/signup", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((response) => {
      console.log(response.data);
    })
    .catch((error) => {
      console.error("There was an error signing up!", error);
    });
  };
 
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <form className="flex flex-col gap-4 w-1/3" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-300 rounded px-4 py-2"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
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
          type="button"
          className="bg-gray-200 text-gray-700 rounded px-4 py-2 hover:bg-gray-300 transition duration-200"
        >
          <label htmlFor="fileInput" className="cursor-pointer">
            {profileimage ? profileimage.name : "Upload Profile Image"}
          </label>
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </button>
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
