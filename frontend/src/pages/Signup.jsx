import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";

const Signup = () => {
  const userRef = useRef();
  const navigate = useNavigate();
  const [input, setInput] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();
    setInput({ username: "", password: "" });
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        { username: input.username, password: input.password }
      );
      console.log(response.data);
      navigate("/login");
      setInput({ username: "", password: "" });
    } catch (error) {
      if (error.response) {
        setError(error.response.data.error);
        userRef.current.style.border = "1px solid red";
      } else {
        setError(error.message);
      }
    }
  };
  return (
    <section className="auth_section">
      <form onSubmit={submitForm} className="auth_form">
        <h1 className="auth_ttl">Signup</h1>
        <div className="flex flex-col w-full space-y-3  ">
          <label htmlFor="username" className="text-lg">
            Username
          </label>
          <input
            type="text"
            ref={userRef}
            value={input.username}
            className="p-1 w-full bg-gray-100 rounded-md outline-none"
            onChange={(e) =>
              setInput((i) => ({ ...i, username: e.target.value }))
            }
          />
        </div>
        <div className="flex flex-col items-start w-full space-y-3  ">
          <label htmlFor="username" className="text-lg  ">
            Password
          </label>
          <input
            type="password"
            placeholder="********"
            ref={userRef}
            value={input.password}
            onChange={(e) =>
              setInput((i) => ({ ...i, password: e.target.value }))
            }
            className="bg-gray-100 w-full p-1 rounded-md"
          />
        </div>
        <button className="cursor-pointer bg-green-500 w-full text-white p-1 rounded-md">
          Submit
        </button>
        <p>
          Already have an account?
          <Link to="/login" className="text-blue-300 hover:text-blue-500">
            Login
          </Link>
        </p>
        {error && (
          <p className="text-red-400 bg-red-200 p-1 text-sm w-full text-center">
            {error}
          </p>
        )}
      </form>
    </section>
  );
};

export default Signup;
