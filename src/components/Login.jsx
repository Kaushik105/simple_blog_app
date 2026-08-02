import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  
  const login = async (formData) => {
    setError("");
    try {
      const session = await authService.login(formData);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin({ userData }));
        }
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  };
  
  return (
    <div className="flex items-center justify-center w-full min-h-[70vh]">
      <div className="mx-auto w-full max-w-lg bg-[#111827]/80 backdrop-blur-md rounded-2xl p-10 border border-white/10 shadow-2xl shadow-indigo-500/10">
        <div className="mb-8 flex justify-center">
          <span className="inline-block">
            <Logo width="auto" />
          </span>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-white leading-tight mb-2">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-semibold text-indigo-400 transition-all duration-200 hover:text-indigo-300 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {error && <p className="text-red-400 mt-6 text-center text-sm bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-6">
            <Input
              label="Email"
              placeholder="Enter your email"
              type="email"
              className="bg-[#1f2937] border-white/10 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("email", {
                required: true,
                validate: {
                  matchPatern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
              })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              className="bg-[#1f2937] border-white/10 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("password", {
                required: true,
              })}
            />
            <Button type="submit" className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:shadow-indigo-500/50 hover:-translate-y-0.5">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
