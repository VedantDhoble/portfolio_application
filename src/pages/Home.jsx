import { motion } from 'motion/react';
import { Icons } from '../components/Icons'
import data from '../../data.json'

function Home() {
    const { profile, hero, marquee, bento, projects } = data;

    return ( 
        <div className="w-full">
            <section className="border-b border-white/10 min-h-[calc(100vh)] grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 flex flex-col justify-center px-6 py-12 lg:py-0 border-r border-white/10 relative overflow-hidden bg-grid-pattern bg-[length:40px 40px]">
                    <div className="absolute top-4 left-6 font-mono text-xs text-primary opacity-70">
                        &lt;system status="online" /&gt;
                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0}}
                        transition={{ duration: 0.5 }}
                        className='pt-8 text-[clamp(4rem,10vw,8rem)] font-black leading-[0.85] tracking-tighter uppercase mb-6 mix-blend-exclusion'
                    >
                        {hero.title_line1}<br/>
                        <span className='text-primary'>{hero.title_line2}</span><br/>
                        {hero.title_line3}<br/>
                        <span className='text-outline'>{hero.title_line4}</span>
                    </motion.h1>

                    <div className='flex flex-col gap-6 max-w-xl'>
                        <p className='font-mono text-gray-400 text-sm md:text-base border-l-2 border-primary pl-4'>
                            {profile.tagline}
                        </p>
                        <div className='flex flex-wrap gap-4 mt-4'>
                            <button className='bg-primary text-black font-bold px-8 py-4 border border-white neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-2'>
                                <span>VIEW PROJECTS</span>
                                <Icons.arrowRight className='w-4 h-4' />
                            </button>
                            <button className='bg-primary text-black font-bold px-8 py-4 border border-white neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-2'>
                                <span>DOWNLOAD_CV</span>
                                <Icons.download className='w-4 h-4' />
                            </button>
                        </div>
                    </div>
                </div>

                    <div className='lg:col-span-6 mt-20 relative bg-surface-dark border-b lg:border-b-0 border-white/10 overflow-hidden flex items-center min-h-125 lg:min-h-auto'>
                        <div
                            className='absolute md:w-200 inset-0 bg-cover bg-center grayscale contrast-125 brightness-75'
                            style={{ backgroundImage: `url(${hero.image})`}}
                        ></div>
                        <div className='absollute inset-0 bg-grid-pattern opacity-30'></div>
                        <div className='absolute inset-0 border-20 border-background-dark/50'></div>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className='absolute bottom-10 right-10 bg-black border border-primary p-4 neo-shadow max-w-50'
                        >
                            <div className='flex items-center gap-2 mb-2 border-b border-white/20 pb-2'>
                                <div className='w-2 h-2 rounded-full bg-red-500'/>
                                <div className='w-2 h-2 rounded-full bg-yellow-500'/>
                                <div className='w-2 h-2 rounded-full bg-green-500'/>
                            </div>
                            <div className='font-mono text-xs text-primary'>
                                <span className='text-white'>class</span> {hero.code_badge.class} {'{'}<br/>
                                &nbsp;&nbsp;level:<span className='text-white'>{hero.code_badge.level}</span>;<br/>
                                &nbsp;&nbsp;stack:<span className='text-white'>{hero.code_badge.stack}</span>;<br/>
                                {'}'}
                            </div>
                        </motion.div>
                    </div>
            </section>


            <section className='bg-primary py-4 border-y border-black overflow-hidden relative'>
                <div className='whitespace-nowrap flex gap-8 items-center text-black font-black text-2xl uppercase tracking-wide animate-marquee'>
                    {[...marquee, ...marquee, ...marquee,].map((item, i) => (
                        <div key={i} className='flex items-center gap-8'>
                            <span>{item}</span>
                            <Icons.zap className='w-6 h-6 fill-black'/>
                        </div>
                    ))}
                </div>
            </section>

            <section className='py-20 px-6 max-w-[1400px] mx-auto'>
                <div className='flex flex-col md:flex-row justify-between items-end mb-12 gap-6'>
                    <div>
                        <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tight mb-2'>System<br/>Core</h2>
                        <div className='h-2 w-20 bg-primary'></div>
                    </div>
                    <p className='font-mono text-gray-400 max-w-md text-sm text-right'>
                        // INITIALIZING MODULES...<br/>
                        // LOADING CAPABILITIES...<br/>
                        // STATUS: READY
                    </p>
                </div>
                
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr'>
                    {bento.map((item) => {
                        const Icon = Icons[item.icon] || Icons.box;
                        return (
                            <div
                                key={item.id}
                                className={`bg-surface-dark border border-white/10 p-8 hover:border-primary transition-colors group relative overflow-hidden ${item.cols === 2 ? 'md:col-span-2' : 'col-span-1'}`}
                            >
                                <div className='absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity text-primary'>
                                    <Icon className='w-16 h-16'/>
                                </div>
                                <h3 className='text-2xl font-bold mb-4 flex items-center gap-2'>
                                    <span className='text-primary font-mono'>{item.id}.</span> {item.title}
                                </h3>
                                <p className='text-gray-400 font-mono text-sm leading-relaxed mb-6 max-w-[90%]'>
                                    {item.description}
                                </p>
                                {item.tags && (
                                    <div className='flex gap-2 flex-wrap'>
                                        {item.tags.map(tag => (
                                            <span key={tag} className='px-2 py-1 bg-white/5 border border-white/10 text-xs font-mono'>{tag}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}

                    <div className='col-span-1 md:col-span-2 lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10'>
                        {Object.entries(data.profile.stats).map(([key, value]) => (
                            <div key={key} className='bg-background-dark p-6 flex flex-col justify-center items-center hover:bg-white/5 transition-colors'>
                                <span className={`text-4xl font-black mb-1 ${key === 'years_exp' ? 'text-primary' : 'text-white'}`}>{value}</span>
                                <span className='text-xs font-mono text-gray-400 uppercase'>{key.replace('_', ' ')}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='py-20 border-t border-white/10 bg-surface-dark'>
                <div className='max-w-[1400px] mx-auto px-6'>
                    <div className='flex justify-between items-center mb-12'>
                        <h2 className='text-4xl font-black uppercase tracking-tight'>Selected<br/>Works</h2>
                        <a href="/work" className='hidden md:flex items-center gap-2 font-mono text-primary hover:underline'>
                            VIEW_ALL_PROJECTS() <Icons.arrowRight className='w-4 h-4'/>
                        </a>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        {projects.slice(0, 2).map((project) => (
                            <div key={project.id} className='group cursor-pointer'>
                                <div className='relative aspect-video overflow-hidden border border-white/10 mb-4'>
                                    <img src={project.image}
                                    alt={project.title}
                                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0'
                                    />
                                    <div className='absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay'></div>
                                    <div className='absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity'>
                                        <div className='bg-black text-primary p-2 border border-primary neo-shadow'>
                                            <Icons.arrowRight className='w-6 h-6'/>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex justify-between items-start'>
                                    <div>
                                        <h3 className='text-xl font-bold mb-1 group-hover:text-primary transition-colors'>{project.title}</h3>
                                        <p className='text-sm font-mono text-gray-500'>{project.description}</p>
                                    </div>
                                    <div className='flex gap-2'>
                                        {project.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className='text-xs font-mono border border-white/20 px-2 py-1 rounded-full text-gray-400'>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>
                {`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 20s linear infinite;
                }
                `}
            </style>
        </div>
     );
}

export default Home;