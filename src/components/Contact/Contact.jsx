import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import "./Contact.scss";
export default function Contact() {
    return (
        <section className="contact-section">
            <motion.div
                className="contact-container"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}>
                <h2>Hamkorlik qilamizmi?</h2>
                <p>Loyihangizni yangi bosqichga olib chiqish vaqti keldi.</p>
                <div className="social-links">
                    <motion.a href="" whileHover={{ y: -5, color: "#0077b5" }}><Linkedin /></motion.a>
                    <motion.a href="#" whileHover={{ y: -5, color: "#333" }}><Github /></motion.a>
                    <motion.a href="https://t.me/KMadina_1101" whileHover={{ y: -5, color: "#1d9bf0" }}><Send /></motion.a>
                </div>
                <h3>Telefon raqam</h3>
                <p>+998 33 912-07-04</p>
                <h3>E-mail</h3>
                <p>madinabonuqurbonova620@gmail.com</p>
                <motion.button
                    className="email-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Mail size={20} />
                    Xabar yuborish
                </motion.button>
            </motion.div>
        </section>
    );
}