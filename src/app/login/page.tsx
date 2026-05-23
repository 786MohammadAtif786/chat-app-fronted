"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import api from "@/lib/axios";

export default function LoginPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    // validation
    if (!formData.email) {
      return toast.error("Email is required");
    }

    if (!formData.password) {
      return toast.error("Password is required");
    }

    try {

      setLoading(true);

      const res = await api.post(
        "/auth/login",
        formData
      );

      // save token
      localStorage.setItem(
        "token",
        res.data.token
      );

      // save user
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Login successful");

      // reset form
      setFormData({
        email: "",
        password: ""
      });

      // redirect
      router.push("/chat");

    } catch (error: any) {

      console.log(error);

      toast.error(
        error?.response?.data?.message ||
        "Invalid credentials"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="flex items-center justify-center h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md flex flex-col gap-4 w-[350px]"
      >

        <h1 className="text-2xl font-bold text-center">
          Login
        </h1>

        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Enter email"
          className="border p-3 rounded-md outline-none"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          placeholder="Enter password"
          className="border p-3 rounded-md outline-none"
          onChange={handleChange}
        />

        <button
          disabled={loading}
          className="bg-black text-white p-3 rounded-md cursor-pointer hover:opacity-90"
        >

          {
            loading
            ? "Loading..."
            : "Login"
          }

        </button>

      </form>

    </div>
  );
}