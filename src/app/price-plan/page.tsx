"use client";
import Wrapper from "@/layout/DefaultWrapper";
import React from "react";
import { useRouter } from "next/navigation";

const PricingPage: React.FC = () => {
  const router = useRouter();
  const handleSelect = (planId: string) => {
    router.push(`/sign-up?planId=${planId}`);
  };

  return (
    <Wrapper>
      <main>
        <div className="bg-[#E7BFAA] pt-150 pb-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* <h2 className="text-3xl font-bold text-center sm:text-5xl">
              Pricing
            </h2> */}
            <div className="flex flex-col items-center justify-center h-[calc(100vh-XXpx)]">
              <h3
                className="text-center"
                style={{
                  color: "#441c00",
                  fontSize: "100px",
                  fontFamily: "Cormorant Garamond Light",
                }}
              >
                Choose your pricing
                <br />
                plan
              </h3>
            </div>

            <div className="mt-12 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-8">
              <div className="bg-white relative p-8 border border-[#441c00] shadow-sm flex flex-col items-center text-center ">
                <div className="flex-1">
                  <h3
                    className="text-xl text=[#441c00] font-semibold"
                    style={{ paddingTop: "3rem" }}
                  >
                    Free
                  </h3>
                  <p className="mt-4 flex items-baseline justify-center">
                    <span
                      className="text-5xl font-extrabold tracking-tight"
                      style={{ color: "#441c00" }}
                    >
                      $0
                    </span>
                    <span
                      className="ml-1 text-xl font-semibold"
                      style={{ color: "#441c00" }}
                    >
                      /month
                    </span>
                  </p>
                  {/* <p className="mt-6" style={{ color: "#441c00" }}>
                    Free Plan
                  </p> */}
                  <button
                     onClick={() =>
                      handleSelect("price_1Pf0GgHKxOHMgrA9SfhXdUsJ")
                    }
                    className="bg-[#374558] text-[#E7BFAA]  mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium"
                    style={{ width: "130%" }}
                  >
                    Select
                  </button>
                  <ul role="list" className="mt-6 space-y-6">
                    {/* <li
                      className="flex items-center justify-center w-full max-w-xs"
                      style={{ marginLeft: "-1.8rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        Online Tutorial
                      </span>
                    </li> */}
                    <li
                      className="flex items-center justify-center w-full max-w-xs"
                      style={{ marginLeft: "-2rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        3 Tier Assessments
                      </span>
                    </li>
                    <li
                      className="flex items-center justify-center w-full max-w-xs"
                      // style={{ marginLeft: "-1.8rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        AI Career Recommendation
                      </span>
                    </li>
                    <li className="flex items-center justify-center w-full max-w-xs" style={{ marginLeft: "-4rem" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        Resources 
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white relative p-8 border border-[#441c00]  shadow-sm flex flex-col items-center text-center ">
                <div className="flex-1">
                  <h3
                    className="text-xl text=[#441c00] font-semibold"
                    style={{ paddingTop: "3rem" }}
                  >
                    Paid
                  </h3>
                  {/* <p className="absolute top-0 py-1.5 px-4 bg-emerald-500 text-white rounded-full text-xs font-semibold uppercase tracking-wide transform -translate-y-1/2">
        Most popular
      </p> */}
                  <p
                    className="mt-4 flex items-baseline justify-center"
                    style={{ color: "#441c00" }}
                  >
                    <span className="text-5xl font-extrabold tracking-tight">
                      $19.9
                    </span>
                    <span className="ml-1 text-xl font-semibold">/month</span>
                  </p>
                  {/* <p className="mt-6" style={{ color: "#441c00" }}>
                    Every Month
                  </p> */}
                  <button
                    onClick={() =>
                      handleSelect("price_1Op7dKHKxOHMgrA9AdM0H4X8")
                    }
                    className="bg-[#374558] text-[#E7BFAA]  mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium"
                    style={{ width: "130%" }}
                  >
                    Select
                  </button>
                  <ul role="list" className="mt-6 space-y-6">
                    <li
                      className="flex justify-center items-center"
                      style={{ marginLeft: "-6rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        Online Tutorial
                      </span>
                    </li>
                    <li className="flex justify-center items-center" style={{ marginLeft: "-4rem" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        3 Tier Assessments
                      </span>
                    </li>
                    <li className="flex justify-center items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        AI Career Recommendation
                      </span>
                    </li>
                    <li
                      className="flex justify-center items-center"
                      style={{ marginLeft: "-7.8rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        12 Hubs
                      </span>
                    </li>
                    <li
                      className="flex justify-center items-center"
                      style={{ marginLeft: "-7.2rem" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0 w-6 h-6 text-emerald-500"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="ml-3" style={{ color: "#441c00" }}>
                        Resources 
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Wrapper>
  );
};

export default PricingPage;
