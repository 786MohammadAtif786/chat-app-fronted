
"use client";

import { useState } from "react";

import toast from "react-hot-toast";

import api from "@/lib/axios";

import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [loading,
    setLoading] =
      useState(false);

  const [formData,
    setFormData] =
      useState({

        name: "",

        email: "",

        password: ""
      });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    // VALIDATION
    if (!formData.name) {

      return toast.error(
        "User name is required"
      );
    }

    if (!formData.email) {

      return toast.error(
        "Email is required"
      );
    }

    if (!formData.password) {

      return toast.error(
        "Password is required"
      );
    }

    try {

      setLoading(true);

      const res =
        await api.post(

          "/auth/register",

          formData
        );

      console.log(
        res.data
      );

      toast.success(
        "Register successful"
      );

      // RESET FORM
      setFormData({

        name: "",

        email: "",

        password: ""
      });

      // REDIRECT LOGIN
      router.push("/login");

    } catch (error: any) {

      console.log(error);

      toast.error(

        error?.response?.data?.message ||

        "Something went wrong"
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

          Register

        </h1>

        <input
          type="text"

          name="name"

          value={formData.name}

          placeholder="Enter name"

          className="border p-3 rounded-md outline-none"

          onChange={handleChange}
        />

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

          className="bg-black text-white p-3 rounded-md cursor-pointer hover:opacity-90 disabled:opacity-50"
        >

          {

            loading

              ? "Loading..."

              : "Register"
          }

        </button>

      </form>

    </div>
  );
}