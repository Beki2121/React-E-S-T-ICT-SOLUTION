import React from "react";
import Banner from "./HomeComponents/Banner";
import Services from "./HomeComponents/Services";
import Testimonials from "./HomeComponents/Testimonials";
import Partners from "./HomeComponents/Partners";
import { Helmet } from "react-helmet";
import IndustriesWeServe from "./HomeComponents/IndustriesWeServe";
function Home() {
  return (
    <>
      <Helmet>
        <title>
          E S T ICT SOLUTION PLC | ICT Consulting & Solutions in Ethiopia
        </title>
        <meta
          name="description"
          content="E S T ICT SOLUTION PLC offers comprehensive ICT services in Ethiopia, including expert consulting, enterprise networking, data center infrastructure, and managed solutions to optimize your business."
        />
        <meta
          property="og:title"
          content="E S T ICT SOLUTION PLC: Your Partner for ICT Consulting & Solutions in Ethiopia"
        />
        <meta
          property="og:description"
          content="Providing expert ICT consulting, high-performance networking, data center solutions, and managed services to drive business growth in Ethiopia."
        />
        <meta
          property="og:image"
          content="https://www.estictsolution.com/images/1.jpg"
        />
        <meta property="og:url" content="https://www.estictsolution.com/" />
        <meta property="og:site_name" content="E S T ICT SOLUTION PLC" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="E S T ICT SOLUTION PLC" />
        <meta
          name="twitter:description"
          content="Expert ICT consulting and comprehensive solutions in Ethiopia: networking, data centers, managed services, and strategic guidance."
        />
        <meta
          name="twitter:image"
          content="https://www.estictsolution.com/images/1.jpg"
        />
        <link rel="canonical" href="https://www.estictsolution.com/" />
      </Helmet>
      <Banner />
      <Services />
      <Partners />
      <IndustriesWeServe />
      <Testimonials />
    </>
  );
}

export default Home;
