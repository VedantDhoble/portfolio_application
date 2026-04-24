import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Icons } from "./Icons";
import data from '../../data.json'
import { motion, AnimatePresence } from "motion/react";

function Navbar() {
    
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: '/WORK', path: '/work' },
        { name: '/ABOUT', path: '/about' },
        { name: '/STACK', path: '/stack' },
        { name: '/CONTACT', path: '/contact' },
    ];

    return ( 
        <header className="fixed top-0 w-full z-50 bg-background-dark/90 backdrop-blur-sm border-b border-white/10">
            <div className="max-w-350 mx-auto px-6 h-20 flex items-center justify-between">
                <NavLink to='/' className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center border border-white neo-shadow transition-transform group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
                        <Icons.terminal className="text-black font-bold w-6 h-6"/>
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white">{data.profile.profileName}</span>
                </NavLink>

                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) => 
                                `font-mono text-sm transition-colors ${isActive ? 'text-primary font-bold underline decoration-2 underline-offset-4' : 'text-gray-400 hover:text-primary'}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                <NavLink to="/contact" className="hidden md:flex bg-primary text-black font-bold font-mono text-sm px-6 py-3 border border-white neo-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    HIRE_ME_NOW()
                </NavLink>

                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <Icons.close /> : <Icons.menu />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-20 left-0 w-full bg-background-dark border-b border-white/10 p-6 flex flex-col gap-6"
                    >
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => `font-mono text-sm ${isActive ? 'text-primary font-bold underline decoration-2 underline-offset-4' : 'text-gray-400 hover:text-primary'}`}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <NavLink to="/contact" className="bg-primary text-black font-bold font-mono text-center px-4 border border-white neo-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            HIRE_ME_NOW()
                        </NavLink>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
     );
}

export default Navbar;