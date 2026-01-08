import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Edit, Share2, TrendingUp } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      title: "ראש שקט",
      desc: "את עובדת, אני דואגת לתיעוד. בלי לעצור את העבודה בשביל 'סלפי'. אני הופכת לצל ביום העבודה שלך.",
      color: "bg-stone-100",
      num: "01"
    },
    {
      title: "חיבור ואמון",
      desc: "לקוחות קונים מאנשים. הם רואים אותך, את המקצועיות שלך, ומרגישים בטוחים יותר לשכור את שירותייך.",
      color: "bg-white",
      num: "02"
    },
    {
      title: "בידול מיידי",
      desc: "אצלך רואים תהליך חי ונושם מהשטח. זה מה שמפריד בינך לבין כל התמונות הסטריליות בפינטרסט.",
      color: "bg-stone-100",
      num: "03"
    }
  ];

  const features = [
    { icon: <TrendingUp />, text: "פגישת אפיון ותסריט" },
    { icon: <Camera />, text: "יום צילום ותיעוד בשטח" },
    { icon: <Edit />, text: "עריכת רילס/טיקטוק מותאמים" },
    { icon: <Share2 />, text: "חומרים מוכנים לפרסום" },
  ];

  return (
    <section id="process" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        
        {/* The "What does it give you" part */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-stone-900 mb-16"
          >
            מה זה נותן לך?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-stone-200">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`p-10 border-r border-l border-stone-200 ${step.color} relative overflow-hidden group hover:bg-stone-800 hover:text-white transition-colors duration-500`}
              >
                <span className="text-6xl font-black text-stone-200 absolute top-4 left-4 group-hover:text-stone-700 transition-colors duration-500">{step.num}</span>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="relative z-10 opacity-80 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* The "Included" part */}
        <div className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-100 transform skew-x-12 translate-x-20 hidden md:block"></div>
          
          <div className="flex flex-col md:flex-row items-center relative z-10">
            <div className="w-full md:w-1/2 mb-10 md:mb-0">
               <h3 className="text-3xl md:text-4xl font-bold mb-8">אני בונה לך יום צילום</h3>
               <p className="text-xl text-stone-600 mb-8 max-w-md">
                 תוכן אותנטי מתהליך העבודה - מקצועיות, אמון, תהליך. נהפוך את חומרי הגלם לסרטונים ותמונות שבונים לך נוכחות חזקה.
               </p>
               <div className="grid grid-cols-1 gap-4">
                 {features.map((f, i) => (
                   <div key={i} className="flex items-center gap-4 bg-stone-50 p-4 rounded-xl border border-stone-100">
                     <div className="bg-gold-500 text-white p-2 rounded-full shadow-lg">
                       {f.icon}
                     </div>
                     <span className="font-medium text-lg">{f.text}</span>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gold-500 rounded-[2rem] rotate-6 opacity-20"></div>
                <img 
                  src="https://picsum.photos/500/700?random=3" 
                  alt="Process Filming" 
                  className="rounded-[2rem] shadow-2xl relative z-10 w-full max-w-sm mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;