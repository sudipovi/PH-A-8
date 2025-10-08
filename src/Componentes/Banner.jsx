import React from "react";
import bannerImg from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="space-y-6 my-20 container mx-auto flex flex-col items-center justify-center">
      <div>
        <h1 className="text-5xl font-bold">
          We Build
          <br />
          <span className="text-purple-500">Productive</span> Apps
        </h1>
        <p className="text-center mt-2">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
      </div>
      <div className="mb-9">
        <button className="btn border-1 w-60 bg-none mr-5">Google Play</button>
        <button className="btn border-1 w-60 bg-none ">App Store</button>
      </div>
      <figure mb-0>
        <img src={bannerImg} alt="" />
      </figure>
      <div className="bg-purple-600 w-[100%] h-[280px] mt-[-25px] py-10 text-white">
        <p className="text-5xl font-bold">Trusted by Millions, Built for You</p>
        <div className="flex justify-around mt-10">
          <div>
            <p>Total Downloads</p>
            <h1 className="font-bold text-5xl">29.6M</h1>
            <p>21% more than last month</p>
          </div>

          <div>
            <p>Total Downloads</p>
            <h1 className="font-bold text-5xl">29.6M</h1>
            <p>21% more than last month</p>
          </div>

          <div>
            <p>Total Downloads</p>
            <h1 className="font-bold text-5xl">29.6M</h1>
            <p>21% more than last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
