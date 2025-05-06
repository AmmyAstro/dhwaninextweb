"use client"
import { useParams } from "next/navigation";
import Inhoro from "@/components/Horoscope/Horoscope";
import Kundlimain from "@/components/Kundli/Kundlimain";
import Chatastro from "@/components/navbarcomp/Chatastro";
import Callastro from "@/components/talkto/Callastro";
import Dhservices from "@/components/Dhservice/Dhservices";
import Healing from "@/components/Healing/Healing";
import Kuninter from "@/components/Kundli/Kundliinter/Kuninter";
import Blogcomp from "@/components/Blogsec/Blogcomp";
import Panchangmain from "@/components/Panchang/Panchangmain";
import Tarot from "@/components/Tarot/Tarotmain";
import Tarotyesno from "@/components/Tarot/Tarotyesno";
import Tarotyesnoin from "@/components/Tarot/Tarotyesnoin";
import Tarotpred from "@/components/Tarot/Tarotpred";
import Tarotpredin from "@/components/Tarot/Tarotpredin";
import Tarotwish from "@/components/Tarot/Tarotwish";
import Tarotwishin from "@/components/Tarot/Tarotwishin";
import Astroprofile from "@/components/navbarcomp/Astroprofile";
import Numerohome from "@/components/navbarcomp/Numerohome";
import Inblog from "@/components/Inblog/Inblog";
import Formdcalc from "@/components/Homepagecomp/Formdcalc";
import Formscalc from "@/components/Homepagecomp/Formscalc";
import Muhurata from "@/components/Homepagecomp/Perastroserv/Muhurata";
import Yearlyy from "@/components/Homepagecomp/Perastroserv/Yearly";
import Child from "@/components/Homepagecomp/Perastroserv/Child";
import Health from "@/components/Homepagecomp/Perastroserv/Health";
import Property from "@/components/Homepagecomp/Perastroserv/Property";
import Legal from "@/components/Homepagecomp/Perastroserv/Legal";
import Business from "@/components/Homepagecomp/Perastroserv/Business";
import Marriage from "@/components/Homepagecomp/Perastroserv/Marriage";
import Matching from "@/components/Homepagecomp/Perastroserv/Matching";
import Loveproblem from "@/components/Homepagecomp/Probchallenge/Loveprob";
import Jobprob from "@/components/Homepagecomp/Probchallenge/Jobprob";
import Moneyprob from "@/components/Homepagecomp/Probchallenge/Money";
import Healthprob from "@/components/Homepagecomp/Probchallenge/Healthpr";
import Pregprob from "@/components/Homepagecomp/Probchallenge/Pregnancy";
import Education from "@/components/Homepagecomp/Probchallenge/Education";
import Marriageprob from "@/components/Homepagecomp/Probchallenge/Marriageprob";




export default function ServicePage() {
    const params = useParams();
    const path = params.main || [];

    const navmainComponent = {
        chatAstro: <Chatastro />,
        callAstro: <Callastro />,
        dhServices: <Dhservices />,
        inHealing: <Healing />,
        inHoroscope: <Inhoro />,
        inKundli: <Kundlimain />,
        blogComp: <Blogcomp />,
        problemLove: <Loveproblem />,
        panchangmain: <Panchangmain />,
        tarotmain: <Tarot />,
        numerohome : <Numerohome/>,
        formdcalc : <Formdcalc/>,
        formscalc : <Formscalc/>,
        muhurata : <Muhurata/>,
        yearlyy : <Yearlyy/>,
        child : <Child/>,
        health : <Health/>,
        property : <Property/>,
        legal : <Legal/>,
        business : <Business/>,
        marriage : <Marriage/>,
        matching: <Matching/>,
        jobprob :<Jobprob/>,
        moneyprob: <Moneyprob/>,
        health : <Healthprob/>,
        pregnancy : <Pregprob/>,
        education : <Education/>,
        marriage : <Marriageprob/>,
    };
    
    const getKundlibtn = {
        getKundlipage: <Kuninter />,
        tarotyesno: <Tarotyesno />,
        tarotpred: <Tarotpred/>,
        tarotwish : <Tarotwish/>,
        astroprofile : <Astroprofile/>,
        inblog : <Inblog/>
    };
    
    const tarotpredict = {
        tarotyesnoin: <Tarotyesnoin />,
        tarotpredin : <Tarotpredin/>,
        tarotwishin : <Tarotwishin/>,
    };
    
    let Componentrender = null;
    
    if (path.length === 1 && navmainComponent[path[0]]) {
        Componentrender = navmainComponent[path[0]];
    } 
    else if (path.length === 2 && path[0] === "inKundli" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "tarotmain" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "blogComp" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    }
    else if (path.length === 2 && path[0] === "chatAstro" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 

    else if (path.length === 3 && path[0] === "tarotmain" && path[1] === "tarotyesno" && tarotpredict[path[2]]) {
        Componentrender = tarotpredict[path[2]];
    }
    else if (path.length === 3 && path[0] === "tarotmain" && path[1] === "tarotpred" && tarotpredict[path[2]]) {
        Componentrender = tarotpredict[path[2]];
    }
    else if (path.length === 3 && path[0] === "tarotmain" && path[1] === "tarotwish" && tarotpredict[path[2]]) {
        Componentrender = tarotpredict[path[2]];
    }
 


    


    return (
        <>
            {Componentrender ? (
                Componentrender) : (
                <div>
                    Page not found
                </div>
            )}
        </>
    );
}


