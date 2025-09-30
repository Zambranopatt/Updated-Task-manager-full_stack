import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username: input.username, password: input.password }
      );
      console.log(response.data);
      setError("");
      navigate("/");
    } catch (error) {
      if (error.response) {
        setError(error.response.data.error);
      } else {
        setError(error.message);
      }
    }
  };
  return (
    <section className="auth_section">
      <form onSubmit={submitForm} className="auth_form">
        <h1 className="auth_ttl">Login</h1>
        <div className="flex flex-col w-full space-y-3  ">
          <label htmlFor="message" className="text-lg">
            Username
          </label>

          <input
            value={input.username}
            type="text"
            placeholder="user101"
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
            value={input.password}
            className="bg-gray-100 w-full p-1 rounded-md"
            onChange={(e) =>
              setInput((i) => ({ ...i, password: e.target.value }))
            }
          />
        </div>
        <button className=" bg-green-500 w-full text-white p-1 rounded-md">
          Login
        </button>
        <p>
          Don't have an account?
          <Link to="/signup" className="text-blue-300 hover:text-blue-500">
            Signup
          </Link>
        </p>
        {error && (
          <p className="bg-red-200 w-full text-center text-red-400">{error}</p>
        )}
      </form>
    </section>
  );
};

export default Login;
