import React from "react";
import Banner from "../Componentes/Banner";
import Apps from "./Apps";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);
  return (
    <div className="container mx-auto text-center items-center justify-center-safe">
      <Banner />
      <Apps data={data}/>
    </div>
  );
};

export default Home;
