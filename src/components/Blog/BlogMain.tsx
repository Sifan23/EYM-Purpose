import React from "react";
import Wrapper from "@/layout/DefaultWrapper";

interface BlogCardProps {
  title: string;
  introduction: string;
  slug: string; // This will now represent the specific file name for routing
}

const blogData: BlogCardProps[] = [
  {
    title: "Exploring Careers in Arts and Entertainment",
    introduction:
      "The arts and entertainment industry is a vibrant and dynamic field that encompasses a wide range of creative expressions. From visual arts and performing arts to film and digital media, this industry plays a significant role in shaping culture and society. If you have a passion for creativity and storytelling, there are numerous career opportunities awaiting you in this exciting field.",
    slug: "blog-detail-one",
  },
  {
    title: "Exploring Careers in Health and Wellness",
    introduction:
      "The health and wellness industry is dedicated to improving people's physical, mental, and emotional well-being. From healthcare providers and fitness trainers to nutritionists and mental health professionals, this industry offers a wide range of career opportunities for those passionate about helping others lead healthier lives.",
    slug: "blog-detail-two",
  },
  {
    title:
      "Exploring Careers in Science: Your Guide to a Diverse and Impactful Field",
    introduction:
      "The field of science is vast and encompasses a wide range of disciplines dedicated to understanding the natural world and solving complex problems. From research and development to applied sciences, careers in science play a crucial role in advancing knowledge and improving our quality of life. If you're curious, analytical, and passionate about discovery, a career in science might be your ideal path.",
    slug: "blog-detail-three",
  },
  {
    title: "Exploring Careers in Technology: Your Guide to a Future of Innovation",
    introduction:
      "The technology sector is a driving force behind innovation and transformation across nearly every industry. From software development and cybersecurity to data science and IT support, careers in technology offer diverse opportunities to shape the future. If you're passionate about solving complex problems and working with cutting-edge technology, a career in tech might be your ideal path.",
    slug: "blog-detail-four", 
  },
  {
    title: "Exploring Careers in International Trade (Import/Export)",
    introduction:
      "The international trade sector is integral to the global economy, facilitating the exchange of goods and services across borders. Careers in import and export involve navigating complex regulations, managing logistics, and fostering international business relationships. If you're interested in global commerce, trade regulations, and cross-cultural interactions, a career in international trade might be your ideal path.",
    slug: "blog-detail-five", 
  },
  {
    title: "Exploring Careers in Education",
    introduction:
      "The education sector is fundamental to personal and societal development, shaping the future through teaching, mentoring, and administration. Careers in education span a wide range of roles, from classroom teaching and educational administration to counseling and curriculum development. If you’re passionate about fostering learning and making a difference in people’s lives, a career in education might be your ideal path.",
    slug: "blog-detail-six", 
  },
  {
    title: "Exploring Careers in Government, Politics, and Law",
    introduction:
      "Careers in government, politics, and law offer the opportunity to impact society by shaping policies, enforcing laws, and advocating for justice. Whether you are interested in public service, legal practice, or political strategy, this field provides diverse paths for those committed to civic engagement and the rule of law. If you’re passionate about governance, advocacy, and legal systems, a career in this sector might be your ideal path.",
    slug: "blog-detail-seven", 
  },
  {
    title: "Exploring Careers in Farming and Agriculture",
    introduction:
      "The farming and agriculture sector is fundamental to food production, environmental stewardship, and rural development. Careers in this field encompass a broad range of roles, from managing farms and agricultural operations to innovating sustainable practices and advancing agricultural technology. If you’re passionate about agriculture, environmental sustainability, and rural economies, a career in farming and agriculture might be your ideal path.",
    slug: "blog-detail-eight", 
  },
  {
    title: "Exploring Careers in Green Careers",
    introduction:
      "Green careers focus on promoting environmental sustainability and addressing climate change through various professions. As global awareness of environmental issues increases, so does the demand for green jobs that contribute to a healthier planet. Careers in this sector range from environmental science and engineering to renewable energy and sustainability consulting. If you're passionate about protecting the environment and creating sustainable solutions, a green career might be the perfect fit for you.",
    slug: "blog-detail-nine", 
  },
  {
    title: "Exploring Careers in Music",
    introduction:
      "The music industry is a vibrant and multifaceted field that encompasses a wide range of careers, from performing and composing to producing and managing. Whether you're drawn to creating music, performing live, or working behind the scenes, a career in music offers numerous opportunities for those with a passion for artistry and creativity. If you’re enthusiastic about music and want to explore the diverse career paths within this industry, this guide is for you.",
    slug: "blog-detail-ten", 
  },
  {
    title: "Exploring Careers in Entrepreneurship",
    introduction:
      "Entrepreneurship is the driving force behind innovation, economic growth, and the creation of new opportunities. Careers in this dynamic field involve starting and managing businesses, developing new products or services, and leading teams to achieve business goals. If you have a passion for innovation, risk-taking, and business development, a career in entrepreneurship might be your ideal path.",
    slug: "blog-detail-eleven", 
  },
  {
    title: "Understanding the MBTI: A Clear Guide to Personality Assessment",
    introduction:
      "The Myers-Briggs Type Indicator (MBTI) is one of the most popular and widely used personality assessments in the world. It provides individuals with valuable insights into their personality preferences, helping them understand themselves better and improve their interactions with others. Whether you're looking to enhance your personal growth, improve your career prospects, or simply understand your own behaviors and tendencies, the MBTI can offer meaningful insights. This blog aims to give you a clear overview of the MBTI, how it works, and how it can benefit you.",
    slug: "blog-detail-twelve", 
  },
];

const TestMain: React.FC = () => {
  return (

    <div className="min-h-screen bg-[#E7BFAA]  pt-150 pb-50 pr-25 pl-25 ">
        {/* <h3 className="text-xl font-semibold mb-2 text-[#441c00]" style={{fontFamily: "Cormorant Garamond Light",}}>Career Paths</h3> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {blogData.map((blog) => (
          <div
            key={blog.slug}
            className="bg-[#E7BFAA] shadow-md rounded-lg overflow-hidden flex flex-col justify-between h-full border border-[#441c00]"
          >
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#441c00]" style={{fontFamily: "Cormorant Garamond Light"}}>{blog.title}</h2>
              <p className="text-[#441c00] line-clamp-3 mb-4" style={{fontFamily: "Cormorant Garamond Light"}}>
                {blog.introduction}
              </p>
            </div>
            <div className="p-6 pt-0">
              <a
                href={`/${blog?.slug}`}
                className="text-blue-500 hover:text-blue-700"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    
  );
};

export default TestMain;
