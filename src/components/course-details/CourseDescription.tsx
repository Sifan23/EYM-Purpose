import Link from "next/link";
import React from "react";
import AuthorImgOne from "../../../public/assets/img/course/teacher/teacher-3.jpg";
import AuthorImgTwo from "../../../public/assets/img/course/teacher/teacher-2.jpg";
import AuthorImgThree from "../../../public/assets/img/course/teacher/teacher-1.jpg";
import Image from "next/image";

const CourseDescription = ({ description } :any ) => {
  return (
    <>
      <div className="course__description">
        <h3>Career Overview</h3>
        <p>
         {description}
        </p>

        <div className="course__tag-2 mb-35 mt-35">
          <i className="fa-solid fa-tag"></i>
          <Link href="#">Education,</Link>
          <Link href="#">Example,</Link>
          {/* <Link href="#">Data modeling</Link> */}
        </div>
        <div className="course__description-list mb-45">
          <h4>Fields employing this career</h4>
          <ul>
            <li>
              {" "}
              <i className="icon_check"></i> {`Business's`} field 1
            </li>
            <li>
              {" "}
              <i className="icon_check"></i> Field 2
            </li>
            <li>
              {" "}
              <i className="icon_check"></i> Field 3
            </li>
          </ul>
        </div>
        {/* <div className="course__instructor mb-45">
          <h3>Other Instructors</h3>
          <div className="course__instructor-wrapper d-md-flex align-items-center">
            <div className="course__instructor-item d-flex align-items-center mr-70">
              <div className="course__instructor-thumb mr-20">
                <Image
                  src={AuthorImgOne}
                  style={{ width: "auto", height: "auto" }}
                  alt="image not found"
                />
              </div>
              <div className="course__instructor-content">
                <h3>Eleanor Fant</h3>
                <p>Instructor</p>
              </div>
            </div>
            <div className="course__instructor-item d-flex align-items-center mr-70">
              <div className="course__instructor-thumb mr-20">
                <Image
                  src={AuthorImgTwo}
                  style={{ width: "auto", height: "auto" }}
                  alt="image not found"
                />
              </div>
              <div className="course__instructor-content">
                <h3>Lauren Stamps</h3>
                <p>Teacher</p>
              </div>
            </div>
            <div className="course__instructor-item d-flex align-items-center mr-70">
              <div className="course__instructor-thumb mr-20">
                <Image
                  src={AuthorImgThree}
                  style={{ width: "auto", height: "auto" }}
                  alt="image not found"
                />
              </div>
              <div className="course__instructor-content">
                <h3>Jonquil Von</h3>
                <p>Associate</p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </>
  );
};

export default CourseDescription;
