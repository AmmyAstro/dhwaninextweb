"useState";
"use client";
import Image from "next/image";

const percentage = [
  {
      "ashtakoota_percentage": 58,
      "manglik_match_percentage": 85,
      "rajju_match_percentage": 100,
      "vedha_match_percentage": 100,
      "match_percentage": 79,
      "is_match_good": true
  }
]
const loverep = [
  {
    "love_report": [
      "An adventuresome bent is the focus between you two. That experimental flair isn't just confined to your sexual expression, either; any project you work on together is touched by creative magic. You are the idea person and your partner is the one to take them and run with them, making them become real.",
      "This relationship makes you both feel just wonderful, due to a very real and deep sense of love and understanding that has existed between you almost from the start. You instinctively respond to them in a positive way, supporting and protecting them and quickly offering them the precious gift of devotion.They feel as if they're completely accepted and well-loved by you. Essentially, you could be your lover's biggest fan you support their goals and causes in life, and cheer them on as they meet with success in their life.",
      "If you're attracted to each other, that fact alone indicates that there are plenty of positive aspects between you, because this one makes things pretty difficult when it comes to relating naturally as a couple. There is an element of control coming from you to your partner that makes it hard to get along. When you're together, they feel restricted in their romantic expression toward you, and it could come out cold or just stilted.You try to restrain their natural way of being in a relationship.",
      "There is a strong sexual pull between you, which could be quite compelling and it could make you think there's more between you that's worth holding on to than there really is. This aspect is a really difficult one for either of you to handle, as it brings up so much anger, resistance, rebellion and aggression between you. Even if you're ordinarily quite placid, you're provoked more than you might think possible in this relationship!Unless other aspects between you can help create a feeling of understanding and commonality, you have a really hard time getting along together for long except when you're being physically intimate, of course, and even that could take on a dimension of control and aggression that you should try to avoid.",
      "You naturally take a practical view of life; you trust in the things that you can see, touch, feel and otherwise count on in a tangible way. You believe in hard work and responsibility, and anything more abstract than that seems untrustworthy or out-and-out silly to you. But there's a whole other side of things the intangible, the instinctive, even the psychic and your partner has a good grasp on these concepts.They lead with their gut, acting on instinct and reaching out as often with their mind as they do with their hands.",
      "Even if you didn't start out being overly traditional in your values regarding commitment, duty and so on, you became more so in this relationship, in part because of your lover's rebellious insistence on independence. Over time it's become apparent that you need a lot more security within the relationship than your partner does. Neither of these characterizations is exactly fair; it's just that you bring out these qualities in each other, because you're both naturally looking out for yourselves and your own interests in the relationship.",
      "Jealousy, emotional manipulation, possessiveness and control could become major components of this relationship if you're not careful to sort out your feelings right from the get-go. That's when the trouble starts. This kind of emotional extreme can lead the best of us toward urges of possession and manipulation, although dominating each other never brings real satisfaction for either partner."
    ]
  }
]
export default function Lovecal() {


  return (
    <div className="flex flex-col gap-5">
      <h5 className="py-3 text-center text-xl font-semibold text-black">Love Percentage Between </h5>
      <div className="flex items-center justify-center gap-5 md:gap-20 text-[#000]">
        <Image src="/ds-img/newmatchboy.png" alt="weds image" width={50} height={50} className="md:w-20 w-13 h-auto" />
        <Image src="/ds-img/Couple.png" alt="weds image" width={50} height={50} />
        <Image src="/ds-img/newmatchgrl.png" alt="weds image" width={50} height={50} className="md:w-20 w-13 h-auto" />
      </div>

      <div className="grid grid-cols-2 gap-5 md:gap-10 text-[#000]  w-full">
        <div className="basicboy bg-purple-200 rounded-lg text-xs md:text-sm shadow-lg flex flex-col gap-2 px-2 md:px-8 py-4">
          <div className="flex items-center gap-1"><span className="font-semibold">Name : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Date & Time : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Place : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Janam Rashi : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Rashi Lord : </span> <span></span></div>
        </div>
        <div className="basicgrl bg-purple-200 text-xs md:text-sm rounded-lg shadow-lg flex flex-col gap-2 px-2 md:px-8 py-4">
          <div className="flex items-center gap-1"><span className="font-semibold">Name : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Date & Time : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Place : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Janam Rashi : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Rashi Lord : </span> <span></span></div>
        </div>
      </div>




      <div className="w-full">
        <div className="w-full">
          {percentage.map((percent, index) => (
            <div key={index} className="w-full grid-cols-2 grid md:grid-cols-2 md:gap-4 gap-2 md:p-5 p-3 shadow-xl rounded-lg bg-gradient-to-r from-[#c54e5a76] to-[#7042ac81]">
              <div className="flex flex-col items-center justify-center gap-2">
                <span className="md:text-3xl text-xl text-[#2f1254] font-extrabold">{percent.match_percentage}%</span>
                <span className="text-xs md:text-base md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Match Percentage</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2">
                <span className="md:text-3xl text-xl text-[#2f1254] font-extrabold">{percent.ashtakoota_percentage}%</span>
                <span className="text-xs md:text-base md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Ashtakoota Percentage</span>
              </div>

            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:gap-4 gap-2 p-4">
        <h5 className="py-2 text-center text-base md:text-xl font-semibold text-black">Love Reports According to your details :</h5>
        <div className="md:p-4 p-0 space-y-4 text-black text-sm">
      {loverep[0].love_report.map((item, index) => (
        <div key={index} className="p-4 rounded-xl shadow bg-purple-100 ">
          {/* <h3 className="font-semibold text-lg mb-1">Point {index + 1}</h3> */}
          <p>{item}</p>
        </div>
      ))}
    </div>
      </div>
    </div>
  );
}
