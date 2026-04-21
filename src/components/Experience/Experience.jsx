import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Experience.scss";
const experiences = [
    { company: "Quyosh", id: "quyosh" },
    { company: "Merkury", id: "merkury" },
    { company: "Venera", id: "venera" },
    { company: "Yer", id: "yer" },
    { company: "Mars", id: "mars" },
    { company: "Yupiter", id: "yupiter" },
    { company: "Saturn", id: "saturn" },
    { company: "Uran", id: "uran" },
    { company: "Neptun", id: "neptun" },
];
export default function Experience() {
    const navigate = useNavigate();

    return (
        <section className="experience">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}>
                Quyosh sistemasi
            </motion.h2>
            <div className="exp-grid">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        className="exp-card"
                        onClick={() => navigate(`/solar-system/${exp.id}`)}
                        style={{ cursor: 'pointer' }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}>
                        <div className="dot"></div>
                        <h3>{exp.company}</h3>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}