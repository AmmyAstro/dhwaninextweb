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
import Luvpyra from "@/components/Homepagecomp/Probchallenge/Interpage/Luvpyra";
import Luvcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Luvcombo";
import Jobpendant from "@/components/Homepagecomp/Probchallenge/Interpage/Jobpendant";
import Jobcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Jobcombo";
import Jobring from "@/components/Homepagecomp/Probchallenge/Interpage/Jobring";
import Moneypen from "@/components/Homepagecomp/Probchallenge/Interpage/Moneypen";
import Moneypyra from "@/components/Homepagecomp/Probchallenge/Interpage/Moneypyra";
import Moneyidols from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyidols";
import Healthpen from "@/components/Homepagecomp/Probchallenge/Interpage/Healthpen";
import Healcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Healthcombo";
import Pregcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Pregcombo";
import Marrcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Marrcombo";
import Maryantra from "@/components/Homepagecomp/Probchallenge/Interpage/Maryantra";
import Luvzibu from "@/components/Homepagecomp/Probchallenge/Interpage/Luvzibu";
import Jobtree from "@/components/Homepagecomp/Probchallenge/Interpage/Jobtree";
import Moneyring from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyring";
import Moneytree from "@/components/Homepagecomp/Probchallenge/Interpage/Moneytree";
import Moneyzibu from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyzibu";
import Moneycombo from "@/components/Homepagecomp/Probchallenge/Interpage/Moneycomb";
import Moneycrystal from "@/components/Homepagecomp/Probchallenge/Interpage/Moneycrystal";
import Jobyantra from "@/components/Homepagecomp/Probchallenge/Interpage/Jobyantra";
import Jobidols from "@/components/Homepagecomp/Probchallenge/Interpage/Jobidol";
import Jobidol from "@/components/Homepagecomp/Probchallenge/Interpage/Jobidol";
import Healthring from "@/components/Homepagecomp/Probchallenge/Interpage/Healthring";
import Luvbrass from "@/components/Homepagecomp/Probchallenge/Interpage/Luvbrass";
import Healthtree from "@/components/Homepagecomp/Probchallenge/Interpage/Healthtree";
import Healthpyra from "@/components/Homepagecomp/Probchallenge/Interpage/Healthpyra";
import Pregring from "@/components/Homepagecomp/Probchallenge/Interpage/Pregring";
import Pregpen from "@/components/Homepagecomp/Probchallenge/Interpage/Pregpen";
import Pregtree from "@/components/Homepagecomp/Probchallenge/Interpage/Pregtree";
import Eduyantra from "@/components/Homepagecomp/Probchallenge/Interpage/Eduyantra";
import Edurings from "@/components/Homepagecomp/Probchallenge/Interpage/Edurings";
import Luvring from "@/components/Homepagecomp/Probchallenge/Interpage/Luvring";
import Martree from "@/components/Homepagecomp/Probchallenge/Interpage/Martree";
import Marrings from "@/components/Homepagecomp/Probchallenge/Interpage/Marrings";
import Luvmala from "@/components/Homepagecomp/Probchallenge/Interpage/Luvmala";
import Jobmala from "@/components/Homepagecomp/Probchallenge/Interpage/Jobmala";
import Moneymala from "@/components/Homepagecomp/Probchallenge/Interpage/Moneymala";
import Healthmala from "@/components/Homepagecomp/Probchallenge/Interpage/Healthmala";
import Pregmala from "@/components/Homepagecomp/Probchallenge/Interpage/Pregmala";
import Edumala from "@/components/Homepagecomp/Probchallenge/Interpage/Edumala";
import Edupro from "@/components/Homepagecomp/Probchallenge/Interpage/Edupro";




export default function ServicePage() {
    const params = useParams();
    const path = params.main || [];
    // {console.log(path);}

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
        inblog : <Inblog/>,
        luvpyra : <Luvpyra/>,
        luvcombo : <Luvcombo/>,
        jobpendant : <Jobpendant/>,
        jobcombo: <Jobcombo/>,
        jobyantra : <Jobyantra/>,
        jobring : <Jobring/>,
        moneypen : <Moneypen/>,
        moneypyra : <Moneypyra/>,
        moneyidol : <Moneyidols/>,
        healthpendant : <Healthpen/>,
        healcombo : <Healcombo/>,
        pregcombo : <Pregcombo/>,
        marcombo : <Marrcombo/>,
        marpyra: <Maryantra/>,
        luvzibu : <Luvzibu/>,
        jobtree : <Jobtree/>,
        moneyring: <Moneyring/>,
        moneytree: <Moneytree/>,
        moneyzibu : <Moneyzibu/>,
        moneycombo : <Moneycombo/>,
        moneycrystal: <Moneycrystal/>,
        jobidol : <Jobidol/>,
        healthring : <Healthring/>,
        luvbrass : <Luvbrass/>,
        healthtree : <Healthtree/>,
        healthpyra : <Healthpyra/>,
        pregring : <Pregring/>,
        pregpendant : <Pregpen/>,
        pregtree : <Pregtree/>,
        eduyantra : <Eduyantra/>,
        edurings : <Edurings/>,
        luvring : <Luvring/>,
        martree : <Martree/>,
        marrings : <Marrings/>,
        luvmala : <Luvmala/>,
        jobmala: <Jobmala/>,
        moneymala : <Moneymala/>,
        healthmala : <Healthmala/>,
        pregmala : <Pregmala/>,
        edumala : <Edumala/>,
        edupro : <Edupro/>,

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
    else if (path.length === 2 && path[0] === "problemLove" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "jobprob" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "moneyprob" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "health" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "marriage" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    }   
    else if (path.length === 2 && path[0] === "pregnancy" && getKundlibtn[path[1]]) {
        Componentrender = getKundlibtn[path[1]];
    } 
    else if (path.length === 2 && path[0] === "education" && getKundlibtn[path[1]]) {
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


