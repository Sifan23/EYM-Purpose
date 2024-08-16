"use client";
import Link from "next/link";
import React,{useState} from "react";
import FooterLogo from "../../../public/assets/img/logo/eymhubscopy.png";
import Image from "next/image";
import CopyrightArea from "./copyright-area";
import { useForm, ValidationError } from '@formspree/react';
import { CircularProgress } from '@mui/material';
import Snackbar from "@/components/snackbar/Snackbar";

const Footer = () => {
  const [state, handleSubmit] = useForm("mblrklbn");
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);  

    
    await handleSubmit(e);  

    setLoading(false);  
    setSnackbar({ message: "Successfully Submitted", type: "success" }); 
    
    if (state.succeeded) {
      e.currentTarget.reset(); 
    }
  };

  return (
    <>
    {snackbar && (
        <Snackbar
          message={snackbar.message}
          type={snackbar.type}
          onClose={() => setSnackbar(null)}
        />
      )}
      <footer>
        <div className="bg-[#59637E]">
          <div className="pt-[190px] pb-10">
            <div className="container mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                <div className="mb-12">
                  <div className="mb-6">
                    <p
                      style={{
                        color: "#EEC09F",
                        fontFamily: "Avenir Light",
                        fontSize: "24px",
                      }}
                    >
                      MENU
                    </p>
                  </div>
                  <ul
                    className="text-gray-300"
                    style={{
                      color: "#EEC09F",
                      fontFamily: "Avenir Light",
                      fontSize: "16px",
                    }}
                  >
                    <li className="mb-2">
                      <Link href="/">Home</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/">OUR SERVICES</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/price-plan">PRICING</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/about-us">ABOUT US</Link>
                    </li>
                    {/* <li className="mb-2">
                      <Link href="/contact">Privacy Policy</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/contact">Terms and Condition</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/contact">Refund Policy</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/contact">Shipping Policy</Link>
                    </li>
                    <li className="mb-2">
                      <Link href="/contact">Accessibility Statement</Link>
                    </li> */}
                  </ul>
                </div>

                <div className="mb-12">
                  <div className="mb-6">
                    <p
                      style={{
                        fontFamily: "Avenir Light",
                        fontSize: "24px",
                        color: "#EEC09F",
                      }}
                    >
                      OUR ADDRESS
                    </p>
                  </div>
                  <ul
                    className="text-gray-300"
                    style={{
                      color: "#EEC09F",
                      fontFamily: "Avenir Light",
                      fontSize: "16px",
                    }}
                  >
                    <li className="mb-2">
                      <p style={{color: "#EEC09F"}}>1807 Crenshaw Blvd, Los Angeles</p>
                    </li>
                    <li className="mb-2">
                      <p style={{color: "#EEC09F"}}>CA 90019, United States</p>
                    </li>
                    <li className="mb-2">
                      <p style={{color: "#EEC09F"}}>+13238403556</p>
                    </li>
                    <li className="mb-2">
                      <p style={{color: "#EEC09F"}}>info@purposeify.com</p>
                    </li>
                  </ul>
                </div>

                <div className="mb-12">
                  <div className="mb-6">
                    <p
                      style={{
                        fontFamily: "Avenir Light",
                        fontSize: "24px",
                        color: "#EEC09F",
                      }}
                    >
                      OPEN HOURS
                    </p>
                  </div>
                  <ul
                    className="text-gray-300"
                    style={{
                      color: "#EEC09F",
                      fontFamily: "Avenir Light",
                      fontSize: "16px",
                    }}
                  >
                    <li className="mb-2">Mon - Fri: 3pm - 9pm</li>
                    <li className="mb-2">Saturday:  3pm - 9pm</li>
                  </ul>
                </div>

                <div className="col-span-2">
                  <div className="pl-0 md:pl-12">
                    <div className="mb-6">
                      <p
                        style={{
                          color: "#EEC09F",
                          fontFamily: "Avenir Light",
                          fontSize: "24px",
                        }}
                      >
                        LEAVE YOUR MESSAGE HERE
                      </p>
                    </div>
                    <form onSubmit={handleFormSubmit}>
                      <div className="flex flex-wrap -mx-2 mb-4">
                        <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                          <p
                            style={{
                              color: "#EEC09F",
                              fontFamily: "Avenir Light",
                              fontSize: "16px",
                            }}
                          >
                            First name *
                          </p>
                          <input
                           id="firstName"
                            type="text"

                            name="first-name"
                            required
                            className="w-full p-2 bg-transparent border-b border-[#EEC09F] text-[#EEC09F] focus:outline-none"
                          />
                        </div>
                        <div className="w-full md:w-1/2 px-2">
                          <p
                            style={{
                              color: "#EEC09F",
                              fontFamily: "Avenir Light",
                              fontSize: "16px",
                            }}
                          >
                            Last name *
                          </p>
                          <input
                          id="lastName"
                            type="text"
                            name="last-name"
                              required
                            className="w-full p-2 bg-transparent border-b border-[#EEC09F] text-[#EEC09F] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div className="mb-4">
                        <p
                          style={{
                            color: "#EEC09F",
                            fontFamily: "Avenir Light",
                            fontSize: "16px",
                          }}
                        >
                          Email *
                        </p>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          className="w-full p-2 bg-transparent border-b border-[#EEC09F] text-[#EEC09F] focus:outline-none"
                        />
                        <ValidationError 
                            prefix="Email" 
                            field="email"
                            errors={state.errors}
                          />
                      </div>
                      <div className="mb-4">
                        <p
                          style={{
                            color: "#EEC09F",
                            fontFamily: "Avenir Light",
                            fontSize: "16px",
                          }}
                        >
                          Enter your message here
                        </p>
                        <textarea
                        id="message"
                        name="message"
                        required
                         className="w-full p-2 bg-transparent border-b border-[#EEC09F] text-[#EEC09F] focus:outline-none h-32" />
                         <ValidationError 
                            prefix="Message" 
                            field="message"
                            errors={state.errors}
                          />
                      </div>
                      <button
                        type="submit"
                        disabled={loading || state.submitting}
                        className="py-2 px-4 relative overflow-hidden"
                        style={{
                          width: "50%",
                          border: "2px solid #EEC09F",
                          fontWeight: "40px",
                          borderRadius: "30px",
                          height: "50px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "Avenir Light",
                            color: "#EEC09F",
                          }}
                          className="flex items-center justify-center"
                        >
                          {loading ? (
          <CircularProgress size={24} style={{ color: "#EEC09F" }} />
        ) : (
          <span style={{ fontFamily: "Avenir Light", color: "#EEC09F" }}>
            Submit
          </span>
        )}
                        </span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              {/* Subscription Area */}
              {/* <div className="pt-10 mt-10 ">
                <h3
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "40px",
                    color: "#EEC09F",
                  }}
                >
                  DON'T MISS AN UPDATE
                </h3>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#EEC09F",
                  }}
                  className="mb-4"
                >
                  Describe the service and how customers or clients can benefit
                  from it.
                </p>
                <form className=" items-center">
                  <div className="w-full md:w-1/2 px-2">
                    <p
                      style={{
                        color: "#EEC09F",
                        fontFamily: "Avenir Light",
                        fontSize: "16px",
                      }}
                    >
                      Enter your message here
                    </p>

                    <input
                      type="email"
                      // placeholder="Your email address"
                      className="w-full sm:w-auto p-2 bg-transparent border-b border-[#EEC09F] text-[#EEC09F] mr-4 mb-4 sm:mb-0 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center mr-4">
                    <input type="checkbox" id="newsletter" className="mr-2" />
                    <label htmlFor="newsletter" className="text-[#EEC09F]">
                      Yes, subscribe me to your newsletter.
                    </label>

                    <button
                      type="submit"
                      className="py-2 px-4 relative overflow-hidden"
                      style={{
                        width: "250px",
                        border: "2px solid #EEC09F",
                        fontWeight: "40px",
                        borderRadius: "30px",
                        height: "50px",
                        marginLeft: '2rem'
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Avenir Light",
                          color: "#EEC09F",
                        }}
                        className="flex items-center justify-center"
                      >
                        Submit
                      </span>
                    </button>
                  </div>
                </form>
              </div> */}
            </div>
          </div>
          <CopyrightArea />
        </div>
      </footer>
    </>
  );
};

export default Footer;
