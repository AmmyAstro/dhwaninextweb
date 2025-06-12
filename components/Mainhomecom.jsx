"use client";
import Header from "./Header";
import Banner from "./Banner";
import Astroserv from "./Astroserv";
import Remecalc from "./Remecalc";

import Downapp from "./Downapp";
import Astrostore from "./Astrostore";
import Consulque from "./Consulque";
import Aboutdirect from "./Aboutdirect";
import Credent from "./Credent";
import Blogsection from "./Blogsection";
import FAQue from "./FAQue";
import Testimon from "./Testimon";
import AboutUs from "./AboutUs";

import Navbarmob from "./Navbarmob";
import Astronewcard from "./Astronewcard";
import Problembase from "./Problembase";

export default function Mainhomecom() {
  return (
    <div className="dawebnew w-full">
      <div className="head_nav_top_all fixed top-0 left-0 z-333">
        {/* <Header />
    <Navbarmob/> */}
</div>
      <div className="main_body-content flex flex-col  pt-0">
        <Banner />
        <Astronewcard />
     
        <Problembase />
        <Remecalc />
        <Astroserv />

        {/* <Pujahome/> */}
        {/* <Pujaupcom/> */}
        <Downapp />
        <Astrostore />
        <Consulque />
        <Aboutdirect />
        <Credent />
        <Blogsection />
        <FAQue />
        <Testimon />
        <AboutUs />
      </div>
    </div>
  );
}
