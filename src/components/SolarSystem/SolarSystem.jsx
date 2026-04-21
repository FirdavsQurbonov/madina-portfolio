import Navbar from "../Navbar/Navbar";
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Orbit } from "lucide-react";
import "./SolarSystem.scss";
const planetData = {
  quyosh: { 
    title: "Quyosh", 
    type: "Yulduz", 
    temp: "5,505°C", 
    desc: "Quyosh sistemasining markaziy yulduzi. U butun tizim massasining 99.8% qismini tashkil qiladi va barcha hayot uchun asosiy energiya manbai hisoblanadi." 
  },
  merkury: { 
    title: "Merkuriy", 
    type: "Sayyora", 
    temp: "167°C", 
    desc: "Quyoshga eng yaqin va eng kichik sayyora. Uning atmosferasi deyarli yo'q, shuning uchun kunduzi juda issiq, kechasi esa o'ta sovuq bo'ladi." 
  },
  venera: { 
    title: "Venera", 
    type: "Sayyora", 
    temp: "464°C", 
    desc: "Quyosh sistemasidagi eng issiq sayyora. Qalin karbonat angidrid atmosferasi tufayli unda kuchli issiqxona effekti mavjud." 
  },
  yer: { 
    title: "Yer", 
    type: "Sayyora", 
    temp: "15°C", 
    desc: "Bizning uyimiz. Hayot mavjud bo'lgan yagona ma'lum osmon jismi. Uning yuzasining katta qismi okeanlar bilan qoplangan." 
  },
  mars: { 
    title: "Mars", 
    type: "Sayyora", 
    temp: "-65°C", 
    desc: "Qizil sayyora deb ataladi. Unda quyosh sistemasidagi eng baland tog' — Olimpus vulqoni va ulkan kanyonlar mavjud." 
  },
  yupiter: { 
    title: "Yupiter", 
    type: "Gigant Sayyora", 
    temp: "-110°C", 
    desc: "Eng ulkan sayyora. U asosan gazlardan tashkil topgan. Uning mashhur 'Katta qizil dog'' deb atalgan ulkan bo'roni bir necha asrlardan beri to'xtamaydi." 
  },
  saturn: { 
    title: "Saturn", 
    type: "Gigant Sayyora", 
    temp: "-140°C", 
    desc: "O'zining ajoyib halqalari bilan mashhur bo'lgan gaz giganti. Agar Saturnni ulkan suv havzasiga qo'ya olsak, u suv yuzida suzib yurgan bo'lar edi (zichligi pastligi uchun)." 
  },
  uran: { 
    title: "Uran", 
    type: "Muzli Gigant", 
    temp: "-195°C", 
    desc: "Bu sayyora o'z o'qi atrofida 'yonboshlab' aylanadi. U moviy rangga ega va quyosh sistemasidagi eng sovuq atmosferaga ega sayyoradir." 
  },
  neptun: { 
    title: "Neptun", 
    type: "Muzli Gigant", 
    temp: "-201°C", 
    desc: "Quyoshdan eng uzoqda joylashgan sayyora. Unda quyosh sistemasidagi eng kuchli shamollar esadi, ularning tezligi soatiga 2000 km dan oshishi mumkin." 
  }
};

function SolarSystem() {
    useEffect(() => {
        document.title = planetData[planetName.toLowerCase()].title
    },[planetData])
    const { planetName } = useParams();
    const navigate = useNavigate();
    const planet = planetData[planetName.toLowerCase()];
    if (!planet) return <div className="error-msg"><h2>Ma'lumot topilmadi</h2></div>;
    return (
        <>
        <Navbar/>
        <div className="solar-details-container">
            <motion.button
                className="back-btn"
                onClick={() => navigate(-1)}
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.9 }}
            >
                <ArrowLeft size={20} /> Orqaga qaytish
            </motion.button>

            <div className="content-wrapper">
                <motion.div
                    className="visual-section"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={`planet-glow ${planetName}`}></div>
                    <Orbit className="orbit-icon" size={200} strokeWidth={0.5} />
                </motion.div>
                <motion.div
                    className="info-section"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className="planet-type">{planet.type}</span>
                    <h1>{planet.title}</h1>
                    <div className="divider"></div>
                    <p className="description">{planet.desc}</p>

                    <div className="stats-grid">
                        <div className="stat-item">
                            <span>O'rtacha harorat</span>
                            <p>{planet.temp}</p>
                        </div>
                        <div className="stat-item">
                            <span>Holati</span>
                            <p>Faol</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
        </>
    );
}

export default SolarSystem;