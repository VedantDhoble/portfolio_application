import { Icons } from '../components/Icons'
import data from '../../data.json'

export default function About() {
    const { about, stack } = data;

    return (
        <div className="min-h-screen pt-20">
            <section className="border-b border-white/10 relative overflow-hidden">
                <div className="absolute top-20 right-0 font-mono text-8xl text-white/5 font-bold pointer-events-none select-none -z-10 overflow-hidden">
                01010011<br/>10101010
                </div>
                <div className="max-w-[1400px] mx-auto px-6 pt-24 pb-12">
                <div className="flex flex-col mb-12">
                    <div className="font-mono text-primary text-sm mb-4 tracking-widest">// SYSTEM_IDENTITY</div>
                    <h1 className="text-[clamp(4rem,11vw,9rem)] font-black leading-[0.8] tracking-tighter uppercase mb-2">
                    <span className="text-outline block">Think</span>
                    <span className="text-white block">_Architect</span>
                    </h1>
                </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
                    <div className="lg:col-span-7 border-r border-white/10 p-8 md:p-12 lg:p-16 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold uppercase mb-8 flex items-center gap-3">
                                <span className="w-3 h-3 bg-primary"></span>
                                Bio_Log
                            </h2>
                            <div className="font-mono text-gray-300 space-y-6 text-sm md:text-base leading-relaxed max-w-2xl">
                                {about.bio.map((paragraph, i) => (
                                    <p key={i}>
                                        <span className="text-primary">&gt;</span> {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                        
                        <div className="mt-12 p-6 bg-surface-dark border border-white/10 relative group">
                            <div className="absolute -top-3 -left-3 bg-black border border-primary px-2 py-1 text-xs font-mono text-primary">Terminal</div>
                            <code className="font-mono text-xs md:text-sm text-gray-400 block">
                                {about.terminal.commands.map((cmd, i) => (
                                <div key={i} className="mb-4">
                                    <span className="text-primary">{about.terminal.user}</span> {cmd.cmd}<br/>
                                    <span className="whitespace-pre-wrap">{cmd.output}</span>
                                </div>
                                ))}
                            </code>
                        </div>
                    </div>

                    <div className="lg:col-span-5 bg-surface-dark p-8 md:p-12 lg:p-16 flex flex-col">
                        <h2 className="text-3xl font-bold uppercase mb-8 flex items-center gap-3">
                            <Icons.cpu className="text-primary w-8 h-8" />
                            Tech_Specs
                        </h2>
                        <div className="space-y-8 font-mono text-sm">
                            {stack.categories.slice(0, 4).map((cat) => (
                                <div key={cat.name}>
                                    <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-1">
                                        <span className="text-gray-400">{cat.name}_CORE</span>
                                        <span className="text-primary">READY</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {cat.items.map(item => (
                                        <span key={item} className="bg-white/5 px-2 py-1 border border-white/10">{item}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-auto pt-8">
                            <div className="w-full bg-white/5 h-1 mb-2">
                                <div className="bg-primary h-full w-[85%]"></div>
                            </div>
                            <div className="flex justify-between text-xs font-mono text-gray-500">
                                <span>SYSTEM_CAPACITY</span>
                                <span>85% LOADED</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 max-w-[1400px] mx-auto px-6 relative">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 relative z-10">
                <div>
                    <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-2">Version<br/>History</h2>
                    <div className="h-2 w-20 bg-primary"></div>
                </div>
                <p className="font-mono text-gray-400 max-w-md text-sm text-right">
                    // TRACING EXECUTION PATH...<br/>
                    // CAREER MILESTONES LOADED
                </p>
                </div>

                <div className="relative">
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2"></div>
                
                {about.timeline.map((item, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 mb-16 relative group">
                    <div className="hidden md:block absolute left-1/2 top-0 w-4 h-4 bg-black border-2 border-primary rounded-full -translate-x-1/2 z-10 group-hover:bg-primary group-hover:scale-125 transition-all"></div>
                    
                    <div className={`${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'} order-1`}>
                        <h3 className="text-4xl font-black text-outline group-hover:text-primary transition-colors duration-300">{item.year}</h3>
                        <div className="font-mono text-sm text-primary mt-1">{item.label}</div>
                    </div>
                    
                    <div className={`${index % 2 === 0 ? 'md:pl-12' : 'md:order-1 md:text-right md:pr-12'} order-2 pt-2`}>
                        <h4 className="text-xl font-bold uppercase mb-2">{item.role}</h4>
                        <p className="text-gray-400 font-mono text-sm mb-4">{item.company}</p>
                        <ul className={`text-gray-400 text-sm list-disc space-y-1 font-mono ${index % 2 === 0 ? 'pl-4' : 'md:pr-4 md:pl-0 pl-4 md:list-none'}`}>
                        {item.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                        ))}
                        </ul>
                    </div>
                    </div>
                ))}
                </div>
            </section>
        </div>
    )
}