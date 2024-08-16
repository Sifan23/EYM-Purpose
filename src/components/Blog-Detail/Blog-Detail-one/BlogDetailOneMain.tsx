import React from "react";
import blogDetailOne from "./blogDetailOne";

const BlogDetailOneMain: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#E7BFAA] pt-150 pb-50 pr-200 pl-200">
      <div className="bg-white">
        <div className="border border-gray-300 p-12  rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6">{blogDetailOne.title}</h1>
      {blogDetailOne.sections.map((section, index) => {
        switch (section.type) {
          case "paragraph":
            return (
              <p key={index} className="mb-4">
                {section.content}
              </p>
            );
          case "sectionTitle":
            return (
              <h2 key={index} className="text-2xl font-semibold mb-4">
                {section.content}
              </h2>
            );
          case "list":
            return (
              <ul key={index} className="list-disc list-inside mb-4">
                {section.items?.map((item, i) => (
                  <li key={i}>&#8226; {item}</li>
                ))}
              </ul>
            );
          case "conclusion":
            return (
              <p key={index} className="mt-8 font-semibold">
                {section.content}
              </p>
            );
          default:
            return null;
        }
      })}
      </div>
      </div>
    </div>
  );
};

export default BlogDetailOneMain;
