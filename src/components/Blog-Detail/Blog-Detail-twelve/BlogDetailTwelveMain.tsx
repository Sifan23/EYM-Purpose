import React from "react";
import { blogDetailTwelveData, BlogSection } from "./blogDetailTwelveData";

const BlogDetailTwelveMain: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#E7BFAA] pt-150 pb-50 pr-200 pl-200">
      <div className="bg-white">
        <div className="border border-gray-300 p-12  rounded-lg shadow-lg">
          {blogDetailTwelveData.map((section: BlogSection, index: number) => (
            <div key={index} className="mb-6">
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              {section.content.map((paragraph, pIndex) => (
                <p key={pIndex} className="mb-2">
                  {paragraph}
                </p>
              ))}
              {section.listItems && (
                <ul className="list-disc ml-8">
                  {section.listItems.map((item, liIndex) => (
                    <li key={liIndex} className="mb-2">
                      &#8226; {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogDetailTwelveMain;
