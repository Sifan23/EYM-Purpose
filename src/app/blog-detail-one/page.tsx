import BlogDetailOneMain from "@/components/Blog-Detail/Blog-Detail-one/BlogDetailOneMain";
import BlogMain from "@/components/Blog/BlogMain";
import Wrapper from "@/layout/DefaultWrapper";
import React from "react";

const BlogPage = () => {
  return (
    <Wrapper>
      <main>
        <BlogDetailOneMain />
      </main>
    </Wrapper>
  );
};

export default BlogPage;
