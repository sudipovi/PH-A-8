import React from "react";
import errorImg from "../assets/error-404.png";

const ErrorPage = () => {
  return (
    <div className="container mx-auto flex text-center items-center justify-center-safe flex-col my-20">
      <figure className="mb-9">
        <img src={errorImg} alt="" />
      </figure>
      <h1 className="font-bold text-6xl mb-5">Oops, page not found!</h1>
      <p>The page you are looking for is not available.</p>
      <button className="btn btn-primary mt-9">Go Back</button>
    </div>
  );
};

export default ErrorPage;
