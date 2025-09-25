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
    <div className="w-full dawebnew">
      <div className="fixed top-0 left-0 head_nav_top_all z-333">
        {/* <Header />
    <Navbarmob/> */}
</div>
      <div className="flex flex-col gap-5 pt-0 main_body-content">
        <Banner />
        <Astronewcard />
     
        <Problembase />
        <Remecalc />
        {/* <Astroserv /> */}

        {/* <Pujahome/> */}
        {/* <Pujaupcom/> */}
          <Astrostore />
        <Downapp />
      
        {/* <Consulque /> */}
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
