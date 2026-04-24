import { Icons } from '../components/Icons'
import data from '../../data.json'

export default function Stack() {
    const { stack } = data;

    return (
        <div className="min-h-screen pt-20">
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 bg-primary animate-pulse"></span>
                            <span className="font-mono text-xs text-primary">SYSTEM_ARCHITECTURE_V3.0</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                        Tech<br/><span className="text-primary">Stack</span>
                        </h2>
                    </div>
                    <div className="md:text-right mt-8 md:mt-0 max-w-md">
                        <p className="font-mono text-gray-400 text-sm border-l-2 border-primary pl-4 md:border-l-0 md:border-r-2 md:pl-0 md:pr-4">
                        // CORE TECHNOLOGIES<br/>
                        High-performance, scalable solutions built on robust open-source foundations. 
                        Optimized for distributed systems.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 mb-20">
                    {stack.categories.map((cat) => {
                        const Icon = Icons[cat.icon] || Icons.box;
                        return (
                        <div key={cat.name} className="bg-background-dark p-8 group hover:bg-surface-dark transition-all duration-300 relative overflow-hidden h-full min-h-[320px] flex flex-col justify-between">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity text-primary font-mono text-xs">
                            {cat.version}
                            </div>
                            <div>
                            <Icon className="w-12 h-12 mb-6 text-white group-hover:text-primary transition-colors" />
                            <h3 className="text-3xl font-bold mb-2">{cat.name}</h3>
                            <div className="h-0.5 w-8 bg-primary mb-4 group-hover:w-full transition-all duration-500"></div>
                            </div>
                            <div className="font-mono text-xs text-gray-400 space-y-2">
                            {cat.items.map(item => (
                                <p key={item} className="border-l border-white/20 pl-2">{item}</p>
                            ))}
                            </div>
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Icons.arrowRight className="text-primary w-6 h-6" />
                            </div>
                        </div>
                        );
                    })}
                </div>

                <div className="border border-white/20 bg-surface-dark p-6 max-w-4xl mx-auto neo-shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border border-white/20 flex items-center justify-center bg-black">
                        <Icons.activity className="text-primary animate-pulse w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg uppercase mb-1">System Health</h4>
                        <div className="flex gap-4 font-mono text-xs text-gray-400">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> UPTIME: {stack.system_health.uptime}</span>
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> LEARNING: {stack.system_health.learning}</span>
                        </div>
                    </div>
                    </div>
                    <div className="w-full md:w-auto flex-grow md:max-w-md">
                    <div className="flex justify-between font-mono text-xs text-gray-400 mb-2">
                        <span>CURRENT_GOAL: {stack.system_health.current_goal}</span>
                        <span>{stack.system_health.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 overflow-hidden">
                        <div className="h-full bg-primary relative" style={{ width: `${stack.system_health.progress}%` }}>
                        <div className="absolute top-0 right-0 h-full w-2 bg-white animate-pulse"></div>
                        </div>
                    </div>
                    <div className="mt-2 font-mono text-[10px] text-gray-500 text-right">
                        // COMPILING NEW KNOWLEDGE MODULES...
                    </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}