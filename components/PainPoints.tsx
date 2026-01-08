import React from 'react';
import { motion } from 'framer-motion';
import { Clock, EyeOff, Video } from 'lucide-react';

const PainPoints: React.FC = () => {
  const points = [
    {
      icon: <Clock size={40} />,
      title: "אין לך זמן לצלם?",
      desc: "תוך כדי עבודה, פוסטים מעוצבים מדי לא באמת מייצגים אותך."
    },
    {
      icon: <EyeOff size={40} />,
      title: "לא רואים מה את נותנת!",
      desc: "את משקיעה את הנשמה, אבל הערך המטורף שלך נשאר סוד."
    },
    {
      icon: <Video size={40} />,
      title: "לא יודעת לשחק מול מצלמה?",
      desc: "איך להפוך את העשייה היומיומית למשהו שמוכר - בלי להרגיש מוזר."
    }
  ];

  return (
    <section id="pain-points" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4">את מבינה שאת צריכה יותר!</h2>
          <p className="text-xl text-stone-500">אבל איך?</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-stone-50 p-10 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100 group"
            >
              <div className="mb-6 text-stone-400 group-hover:text-gold-500 transition-colors duration-300">
                {point.icon}
              </div>
              <h3 className="text-2xl font-bold text-stone-800 mb-3">{point.title}</h3>
              <p className="text-stone-600 leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;