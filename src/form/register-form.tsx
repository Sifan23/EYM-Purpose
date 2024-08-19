"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import axios from 'axios';
import Snackbar from "@/components/snackbar/Snackbar";
import SubscriptionDialog from "@/components/modal/SubscriptionDialogProps";
import { useSearchParams } from "next/navigation";

interface FormData {
  userType: string;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  grade: string;
  school_code: string;
  phone_number: string;
  password: string;
  passwordConfirmation: string;
}

interface Errors {
  [key: string]: string;
}

const RegisterForm: React.FC = () => {
  const searchParams = useSearchParams();
  const planId = searchParams.get("planId");
  const [formData, setFormData] = useState<FormData>({
    userType: "",
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    grade: "",
    school_code: "",
    phone_number: "",
    password: "",
    passwordConfirmation: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);
  const [snackbar, setSnackbar] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSubscriptionDialog, setShowSubscriptionDialog] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = (): Errors => {
    const errors: Errors = {};
    if (!formData.firstname) errors.firstname = "First name is required";
    if (!formData.lastname) errors.lastname = "Last name is required";
    if (!formData.email) errors.email = "Email is required";
    if (!formData.grade) errors.grade = "Grade is required";
    if (!formData.phone_number) errors.phone_number = "Phone number is required";
    if (!formData.password) errors.password = "Password is required";
    if (formData.password !== formData.passwordConfirmation) {
      errors.passwordConfirmation = "Passwords do not match";
    }
    return errors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!formData.school_code) {
      const postData = {
        // userType: formData.userType,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        first_name: formData.firstname,
        last_name: formData.lastname,
        phone_number: formData.phone_number,
        grade: parseInt(formData.grade),
        plan_id:planId
      };
      setLoading(true)
      axios.post('https://ffn-backend.onrender.com/api/register-without-school/', postData)
      .then(response => {
        console.log('Response:', response.data);
        setSnackbar({ message: "Registration successful", type: "success" });
        setFormData({
          userType: "",
          username: "",
          firstname: "",
          lastname: "",
          email: "",
          grade: "",
          school_code: "",
          phone_number: "",
          password: "",
          passwordConfirmation: "",
        });
        setErrors({});
        setLoading(false)
  
        // redirect to the url
        window.location.href = response.data.url;
      })
    } else {

    const postData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      school_code: formData.school_code,
      first_name: formData.firstname,
      last_name: formData.lastname,
      phone_number: formData.phone_number,
      grade: parseInt(formData.grade),
      plan_id:planId
    };

    setLoading(true);
    axios.post('https://ffn-backend.onrender.com/api/register-via-school/', postData)
      .then(response => {
        console.log('Response:', response.data);
        setSnackbar({ message: "Registration successful", type: "success" });
        setFormData({
          userType: "",
          username: "",
          firstname: "",
          lastname: "",
          email: "",
          grade: "",
          school_code: "",
          phone_number: "",
          password: "",
          passwordConfirmation: "",
        });
        setErrors({});
        window.location.href = "https://purpose-frontend-0bqu.onrender.com/login"
      })
      .catch(error => {
        console.error('Error:', error);
        setSnackbar({ message: "Registration failed", type: "error" });
      })
      .finally(() => setLoading(false));
    }
  };

  const handleSubscriptionSelect = (plan: string) => {
    console.log(`Selected plan: ${plan}`);
    setShowSubscriptionDialog(false);
    // Handle subscription plan selection logic here
    const postData = {
      userType: formData.userType,
      username: formData.username,
      email: formData.email,
      password: formData.password,
      first_name: formData.firstname,
      last_name: formData.lastname,
      phone_number: formData.phone_number,
      grade: parseInt(formData.grade),
      plan_id:planId
    };
    setLoading(true)
    axios.post('https://ffn-backend.onrender.com/api/register-without-school/', postData)
    .then(response => {
      console.log('Response:', response.data);
      setSnackbar({ message: "Registration successful", type: "success" });
      setFormData({
        userType: "",
        username: "",
        firstname: "",
        lastname: "",
        email: "",
        grade: "",
        school_code: "",
        phone_number: "",
        password: "",
        passwordConfirmation: "",
      });
      setErrors({});
      setLoading(false)

      // redirect to the url
      window.location.href = response.data.url;
    })
  };

  return (
    <div>
      {snackbar && (
        <Snackbar
          message={snackbar.message}
          type={snackbar.type}
          onClose={() => setSnackbar(null)}
        />
      )}
      {showSubscriptionDialog && (
        <SubscriptionDialog
          onClose={() => setShowSubscriptionDialog(false)}
          onSelectPlan={handleSubscriptionSelect}
        />
      )}
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-md shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
        <label htmlFor="userType" className="block text-sm font-medium text-gray-700">
              User Type 
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-user text-gray-400"></i>
              </div>
              <select
                id="userType"
                name="userType"
                onChange={handleChange}
                value={formData.userType}
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="" label="Select user type" />
                <option value="Parent and Student" label="Parent and Student" />
                <option value="Young Adults" label="Young Adults" />
              </select>
            </div>
         </div>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-user text-gray-400"></i>
              </div>
              <input
                id="username"
                name="username"
                type="text"
                onChange={handleChange}
                value={formData.username}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Username"
              />
              {errors.username && <div className="text-red-600 text-sm">{errors.username}</div>}
            </div>
          </div>
          <div>
            <label htmlFor="firstname" className="block text-sm font-medium text-gray-700">
              First Name
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-user text-gray-400"></i>
              </div>
              <input
                id="firstname"
                name="firstname"
                type="text"
                onChange={handleChange}
                value={formData.firstname}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="First name"
              />
              {errors.firstname && <div className="text-red-600 text-sm">{errors.firstname}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="lastname" className="block text-sm font-medium text-gray-700">
              Last Name
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-user text-gray-400"></i>
              </div>
              <input
                id="lastname"
                name="lastname"
                type="text"
                onChange={handleChange}
                value={formData.lastname}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Last name"
              />
              {errors.lastname && <div className="text-red-600 text-sm">{errors.lastname}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-envelope text-gray-400"></i>
              </div>
              <input
                id="email"
                name="email"
                type="email"
                onChange={handleChange}
                value={formData.email}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your email"
              />
              {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-phone text-gray-400"></i>
              </div>
              <input
                id="phone_number"
                name="phone_number"
                type="text"
                onChange={handleChange}
                value={formData.phone_number}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your phone number"
              />
              {errors.phone_number && <div className="text-red-600 text-sm">{errors.phone_number}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="school_code" className="block text-sm font-medium text-gray-700">
              School Code (optional)
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-school text-gray-400"></i>
              </div>
              <input
                id="school_code"
                name="school_code"
                type="text"
                onChange={handleChange}
                value={formData.school_code}
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your school code"
              />
              {errors.school_code && <div className="text-red-600 text-sm">{errors.school_code}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="grade" className="block text-sm font-medium text-gray-700">
              Grade
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-graduation-cap text-gray-400"></i>
              </div>
              <select
                id="grade"
                name="grade"
                onChange={handleChange}
                value={formData.grade}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="" label="Select grade" />
                <option value="9" label="9" />
                <option value="10" label="10" />
                <option value="11" label="11" />
                <option value="12" label="12" />
              </select>
              {errors.grade && <div className="text-red-600 text-sm">{errors.grade}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-lock text-gray-400"></i>
              </div>
              <input
                id="password"
                name="password"
                type={showPass ? "text" : "password"}
                onChange={handleChange}
                value={formData.password}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Password"
              />
              {errors.password && <div className="text-red-600 text-sm">{errors.password}</div>}
            </div>
          </div>

          <div>
            <label htmlFor="passwordConfirmation" className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fal fa-lock text-gray-400"></i>
              </div>
              <input
                id="passwordConfirmation"
                name="passwordConfirmation"
                type={showConPass ? "text" : "password"}
                onChange={handleChange}
                value={formData.passwordConfirmation}
                required
                className="block w-full pl-11 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Confirm Password"
              />
              {errors.passwordConfirmation && (
                <div className="text-red-600 text-sm">{errors.passwordConfirmation}</div>
              )}
            </div>
          </div>
        </div>

        {/* <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="m-agree"
              name="m-agree"
              type="checkbox"
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
            />
            <label htmlFor="m-agree" className="ml-2 block text-sm text-gray-900">
              I agree to the <Link href="#" className="text-indigo-600">Terms & Conditions</Link>
            </label>
          </div>
        </div> */}

        <div>
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#59637E] hover:bg-indigo-700 disabled:bg-gray-400">
            {loading ? <i className="fas fa-circle-notch fa-spin fa-2x"></i> : "Sign Up"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p>
            Already in FFN? <Link href="https://purpose-frontend-0bqu.onrender.com/login" className="font-medium text-[#59637E] hover:text-[#59637E]">Sign In</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
