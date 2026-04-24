import { Icons } from '../components/Icons'
import data from '../../data.json'

export default function Work() {
    const { projects } = data;

    return(
        <div className="min-h-screen pt-20">
            <div className="max-w-[1400px] mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-white/10 pb-8">
                    <div>
                        <div className="font-mono text-primary mb-2 text-sm">// PORTFOLIO_V2.0</div>
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
                        Selected<br/>
                        <span className="text-outline">Projects</span>
                        </h1>
                    </div>
                    <div className="max-w-md text-right">
                        <p className="font-mono text-gray-400 text-sm md:text-base border-r-2 border-primary pr-4">
                        // ARCHIVE_ACCESS_GRANTED
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-0 border-t border-l border-white/10">
                    {projects.map((project, index) => {
                        const isLarge = index === 0;
                        const colSpan = isLarge ? 'lg:col-span-8' : 'lg:col-span-4';

                        return (
                            <div key={project.id} className={`${colSpan} border-r border-b border-white/10 group relative bg-surface-dark/50 hover:bg-surface-dark transition-colors duration-500`}>
                                <div className={`p-8 ${isLarge ? 'md:p-12' : ''} h-full flex flex-col justify-between min-h-[500px]`}>
                                    <div className="flex justify-between items-start mb-8">
                                        <span className="text-6xl md:text-8xl font-black text-outline group-hover:text-primary transition-colors duration-300 opacity-50">{project.id}</span>
                                        <div className="flex gap-2 flex-wrap justify-end">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1 border border-white/20 rounded-full font-mono text-xs uppercase bg-black/50 backdrop-blur">{tag}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="relative w-full aspect-video mb-8 overflow-hidden border border-white/10 bg-black">
                                        <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                                        />
                                        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                            {project.status && (
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <div className="bg-black/80 backdrop-blur border border-white/20 p-3 font-mono text-xs text-primary">
                                                &gt; {project.status}
                                                </div>
                                            </div>
                                            )}
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                                        <div>
                                            <h2 className={`${isLarge ? 'text-4xl' : 'text-2xl'} font-bold uppercase tracking-tight mb-2 group-hover:text-primary transition-colors`}>{project.title}</h2>
                                            <p className="font-mono text-gray-400 text-sm max-w-lg">{project.description}</p>
                                            {project.stats && (
                                                <div className="mt-4 grid grid-cols-2 gap-4 bg-black/50 p-4 border border-white/10">
                                                    {Object.entries(project.stats).map(([key, val]) => (
                                                        <div key={key} className="flex flex-col">
                                                        <span className="text-xs text-gray-500 uppercase">{key}</span>
                                                        <span className="text-primary font-mono">{val}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex gap-4">
                                            {Object.entries(project.links).map(([key, url]) => (
                                                <a 
                                                key={key} 
                                                href={url}
                                                className="bg-transparent text-white font-bold font-mono text-xs px-6 py-3 border border-white/30 hover:bg-white/10 transition-colors uppercase flex items-center gap-2"
                                                >
                                                {key.replace('_', ' ')} <Icons.arrowRight className="w-4 h-4" />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}