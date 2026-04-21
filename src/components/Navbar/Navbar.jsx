import { motion } from "framer-motion";
import "./Navbar.scss";
import { Link } from "react-router-dom";
export default function Navbar() {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Link to={"/"} style={{textDecoration:"none"}}>
                <div className="logo">Σ</div>
            </Link>
            <div className="links">
                {["Uy", "Haqida", "Aloqa"].map((item, index) => (
                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        whileHover={{ y: -2, color: "#a855f7" }}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                    >
                        {item}
                    </motion.a>
                ))}
            </div>
        </motion.nav>
    );
}