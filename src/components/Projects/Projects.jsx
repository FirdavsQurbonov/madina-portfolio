import { motion } from "framer-motion";
import "./Projects.scss";

const projects = [
    {
        id: 1,
        title: "Quyosh sistemasi",
        tags: ["React", "Sass", "Framer"],
        img: "/Solar-System.avif"
    },
    {
        id: 2,
        title: "Matematika",
        tags: ["Next.js", "Firebase", "PHP"],
        img: "/math.jpg"
    }
];

export default function Projects() {
    return (
        <section className="projects-section">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-title"
            >
                Mening Loyihalarim
            </motion.h2>

            <div className="projects-grid">
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        className="project-card"
                        whileHover={{ y: -10 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="image-container">
                            <img src={project.img} alt={project.title} />
                            <div className="overlay">
                                <button>Ko'rish</button>
                            </div>
                        </div>
                        <div className="project-info">
                            <div className="tags">
                                {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                            </div>
                            <h3>{project.title}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}