import { motion } from "framer-motion";
import "./Hero.scss";
export default function Hero() {
    return (
        <section className="hero">
            <div className="container hero-content">
                <motion.div
                    className="text-side"
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}>
                    <p className="greeting">Salom! Men Madinabonu Qurbonovaman</p>
                    <h1>
                        Portfolio <br />
                        veb-saytimga <span>Xush kelibsiz</span>
                    </h1>
                    <h2 className="glitch-text">Teacher & Designer</h2>
                    <p className="desc">
                        Men bilan darslaringiz yanada oson va qiziqarli.
                    </p>
                    <div className="actions">
                        <button className="primary-btn">Explore Work</button>
                        <button className="secondary-btn">Download CV</button>
                    </div>
                </motion.div>
                <motion.div
                    className="avatar-side"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, type: "spring" }}>
                    <div className="glow-circle"></div>
                    <div className="avatar-frame">
                        <img src="./madina.jpg" alt="" />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}