"use client"
import { useParams } from "next/navigation";
import Inhoro from "@/components/Horoscope/Horoscope";
import Kundlimain from "@/components/Kundli/Kundlimain";
import Chatastro from "@/components/navbarcomp/Chatastro";
import Callastro from "@/components/talkto/Callastro";
import Dhservices from "@/components/navbarcomp/Dhservices";
import Healing from "@/components/Healing/Healing";
import Kuninter from "@/components/Kundli/Kundliinter/Kuninter";
import Blogcomp from "@/components/navbarcomp/Blogcomp";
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
import Inblog from "@/components/navbarcomp/Inblog";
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
// import Luvpyra from "@/components/Homepagecomp/Probchallenge/Interpage/Luvpyra";
// import Luvcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Luvcombo";
// import Jobpendant from "@/components/Homepagecomp/Probchallenge/Interpage/Jobpendant";
// import Jobcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Jobcombo";
// import Jobring from "@/components/Homepagecomp/Probchallenge/Interpage/Jobring";
// import Moneypen from "@/components/Homepagecomp/Probchallenge/Interpage/Moneypen";
// import Moneypyra from "@/components/Homepagecomp/Probchallenge/Interpage/Moneypyra";
// import Moneyidols from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyidols";
// import Healthpen from "@/components/Homepagecomp/Probchallenge/Interpage/Healthpen";
// import Healcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Healthcombo";
// import Pregcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Pregcombo";
// import Marrcombo from "@/components/Homepagecomp/Probchallenge/Interpage/Marrcombo";
// import Maryantra from "@/components/Homepagecomp/Probchallenge/Interpage/Maryantra";
// import Luvzibu from "@/components/Homepagecomp/Probchallenge/Interpage/Luvzibu";
// import Jobtree from "@/components/Homepagecomp/Probchallenge/Interpage/Jobtree";
// import Moneyring from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyring";
// import Moneytree from "@/components/Homepagecomp/Probchallenge/Interpage/Moneytree";
// import Moneyzibu from "@/components/Homepagecomp/Probchallenge/Interpage/Moneyzibu";
// import Moneycombo from "@/components/Homepagecomp/Probchallenge/Interpage/Moneycomb";
// import Moneycrystal from "@/components/Homepagecomp/Probchallenge/Interpage/Moneycrystal";
// import Jobyantra from "@/components/Homepagecomp/Probchallenge/Interpage/Jobyantra";
// import Jobidols from "@/components/Homepagecomp/Probchallenge/Interpage/Jobidol";
// import Jobidol from "@/components/Homepagecomp/Probchallenge/Interpage/Jobidol";
// import Healthring from "@/components/Homepagecomp/Probchallenge/Interpage/Healthring";
// import Luvbrass from "@/components/Homepagecomp/Probchallenge/Interpage/Luvbrass";
// import Healthtree from "@/components/Homepagecomp/Probchallenge/Interpage/Healthtree";
// import Healthpyra from "@/components/Homepagecomp/Probchallenge/Interpage/Healthpyra";
// import Pregring from "@/components/Homepagecomp/Probchallenge/Interpage/Pregring";
// import Pregpen from "@/components/Homepagecomp/Probchallenge/Interpage/Pregpen";
// import Pregtree from "@/components/Homepagecomp/Probchallenge/Interpage/Pregtree";
// import Eduyantra from "@/components/Homepagecomp/Probchallenge/Interpage/Eduyantra";
// import Edurings from "@/components/Homepagecomp/Probchallenge/Interpage/Edurings";
// import Luvring from "@/components/Homepagecomp/Probchallenge/Interpage/Luvring";
// import Martree from "@/components/Homepagecomp/Probchallenge/Interpage/Martree";
// import Marrings from "@/components/Homepagecomp/Probchallenge/Interpage/Marrings";
// import Luvmala from "@/components/Homepagecomp/Probchallenge/Interpage/Luvmala";
// import Jobmala from "@/components/Homepagecomp/Probchallenge/Interpage/Jobmala";
// import Moneymala from "@/components/Homepagecomp/Probchallenge/Interpage/Moneymala";
// import Healthmala from "@/components/Homepagecomp/Probchallenge/Interpage/Healthmala";
// import Pregmala from "@/components/Homepagecomp/Probchallenge/Interpage/Pregmala";
// import Edumala from "@/components/Homepagecomp/Probchallenge/Interpage/Edumala";
// import Edupro from "@/components/Homepagecomp/Probchallenge/Interpage/Edupro";
import Index from "@/components/Homepagecomp/Probchallenge/Renderpage/Intercompo";
import Marriageconsult from "@/components/Homepagecomp/Perastroserv/Marriage";
import Healthcon from "@/components/Homepagecomp/Perastroserv/Health";
import Astrology from "@/components/Homepagecomp/Consultations/Astrologyy/Astrology";
import Medical from "@/components/Homepagecomp/Consultations/Astrologyy/Medical";
import Premium from "@/components/Homepagecomp/Consultations/Astrologyy/Premium";
import Businesscon from "@/components/Homepagecomp/Consultations/Astrologyy/Business";
import Pastlife from "@/components/Homepagecomp/Consultations/Astrologyy/Pastlife";
import Devotional from "@/components/Homepagecomp/Consultations/Astrologyy/Devotional";
import Happy from "@/components/Healing/Healcompo/Index";
import Selectastro from "@/components/Healing/Selectastro";
import CartPage from "@/components/Healing/Payservice";



export default function ServicePage() {

    const params = useParams();
    const path = params.main || "";
    { console.log(path); }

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
        numerohome: <Numerohome />,
        formdcalc: <Formdcalc />,
        formscalc: <Formscalc />,
        muhurata: <Muhurata />,
        yearlyy: <Yearlyy />,
        child: <Child />,
        healthcon: <Healthcon />,
        property: <Property />,
        legal: <Legal />,
        business: <Business />,
        marriagecon: <Marriageconsult />,
        matching: <Matching />,
        jobprob: <Jobprob />,
        moneyprob: <Moneyprob />,
        health: <Healthprob />,
        pregnancy: <Pregprob />,
        education: <Education />,
        marriage: <Marriageprob />,
        astrology: <Astrology />,
        medical: <Medical />,
        premium: <Premium />,
        businesscon: <Businesscon />,
        pastlife: <Pastlife />,
        devotional: <Devotional />,




    };

    const getKundlibtn = {
        getKundlipage: <Kuninter />,
        tarotyesno: <Tarotyesno />,
        tarotpred: <Tarotpred />,
        tarotwish: <Tarotwish />,
        astroprofile: <Astroprofile />,
        inblog: <Inblog />,
        pranic: <Happy pageName="pranic" />,
        child: <Happy pageName="child" />,
        legalmatter: <Happy pageName="legalmatter" />,
        prosperity: <Happy pageName="prosperity" />,
        career: <Happy pageName="career" />,
        medical: <Happy pageName="medical" />,
        angel: <Happy pageName="angel" />,
        reiki: <Happy pageName="reiki" />,
        relation: <Happy pageName="relation" />,
        chakra: <Happy pageName="chakra" />,


        jobpendant: <Index pageName="job" subcategoryName="pendant" />,
        jobcombo: <Index pageName="job" subcategoryName="combo" />,
        jobyantra: <Index pageName="job" subcategoryName="yantra" />,
        jobring: <Index pageName="job" subcategoryName="ring" />,
        jobtree: <Index pageName="job" subcategoryName="tree" />,
        jobidol: <Index pageName="job" subcategoryName="idol" />,
        jobmala: <Index pageName="job" subcategoryName="mala" />,

        moneypen: <Index pageName="money" subcategoryName="pendant" />,
        moneypyra: <Index pageName="money" subcategoryName="yantra" />,
        moneyidol: <Index pageName="money" subcategoryName="idol" />,
        moneyring: <Index pageName="money" subcategoryName="ring" />,
        moneytree: <Index pageName="money" subcategoryName="tree" />,
        moneyzibu: <Index pageName="money" subcategoryName="zibu" />,
        moneycombo: <Index pageName="money" subcategoryName="combo" />,
        moneycrystal: <Index pageName="money" subcategoryName="crystal" />,
        moneymala: <Index pageName="money" subcategoryName="mala" />,

        healthpendant: <Index pageName="health" subcategoryName="pendant" />,
        healthring: <Index pageName="health" subcategoryName="ring" />,
        healthtree: <Index pageName="health" subcategoryName="tree" />,
        healthpyra: <Index pageName="health" subcategoryName="pyramid" />,
        healthmala: <Index pageName="health" subcategoryName="mala" />,
        healthcombo: <Index pageName="health" subcategoryName="combo" />,

        pregcombo: <Index pageName="pregnancy" subcategoryName="combo" />,
        pregring: <Index pageName="pregnancy" subcategoryName="ring" />,
        pregpendant: <Index pageName="pregnancy" subcategoryName="pendant" />,
        pregmala: <Index pageName="pregnancy" subcategoryName="mala" />,
        pregtree: <Index pageName="pregnancy" subcategoryName="tree" />,

        luvzibu: <Index pageName="love" subcategoryName="zibu" />,
        luvbrass: <Index pageName="love" subcategoryName="brass" />,
        luvring: <Index pageName="love" subcategoryName="ring" />,
        luvmala: <Index pageName="love" subcategoryName="mala" />,
        luvcombo: <Index pageName="love" subcategoryName="combo" />,
        luvpyra: <Index pageName="love" subcategoryName="yantra" />,

        eduyantra: <Index pageName="education" subcategoryName="yantra" />,
        edurings: <Index pageName="education" subcategoryName="ring" />,
        edumala: <Index pageName="education" subcategoryName="mala" />,
        eduidol: <Index pageName="education" subcategoryName="idol" />,
        edutree: <Index pageName="education" subcategoryName="tree" />,
        edupro: <Index pageName="education" subcategoryName="pen" />,
        edupendant: <Index pageName="education" subcategoryName="pendant" />,

        martree: <Index pageName="marriage" subcategoryName="tree" />,
        marrings: <Index pageName="marriage" subcategoryName="ring" />,
        marcombo: <Index pageName="marriage" subcategoryName="combo" />,
        marpyra: <Index pageName="marriage" subcategoryName="yantra" />,
    };

    const tarotpredict = {
        tarotyesnoin: <Tarotyesnoin />,
        tarotpredin: <Tarotpredin />,
        tarotwishin: <Tarotwishin />,
        selectastro: <Selectastro />,

    };

    const paynow = {
        paynow : <CartPage/>,
    }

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
    else if (path.length === 2 && path[0] === "inHealing" && getKundlibtn[path[1]]) {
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
    //   else if (path.length === 3 && path[0] === "inHealing" && path[1] === "pranic" && tarotpredict[path[2]]) {
    //     Componentrender = tarotpredict[path[2]];
    // }
else if (path.length === 3 && path[0] === "inHealing" && getKundlibtn[path[1]] && tarotpredict[path[2]]) {
    Componentrender = tarotpredict[path[2]];
}

else if (path.length === 4 && path[0] === "inHealing" && getKundlibtn[path[1]] && tarotpredict[path[2]] && paynow[path[3]]) {
    // Componentrender = paynow[path[3]];
    <CartPage/>
}



    return (
        <>
            {Componentrender ? (
                Componentrender) : (
                <div className="text-orange-500">
                    Page not found
                </div>
            )}
        </>
    );
}


