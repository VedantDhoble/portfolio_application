import { Icons } from '../components/Icons'
import data from '../../data.json'

export default function Contact() {
    const { profile } = data;

    return (
        <div className="min-h-screen pt-20 flex flex-col lg:flex-row">
            <div className="lg:w-2/3 p-6 lg:p-20 flex flex-col justify-center border-r border-white/10">
                <div className="max-w-2xl w-full mx-auto">
                    <div className="mb-12">
                        <h1 className="text-6xl md:text-8xl font-black uppercase leading-none mb-4">
                        Project<br/><span className="text-primary">Request</span>
                        </h1>
                        <div className="font-mono text-gray-400 text-sm border-l-2 border-primary pl-4">
                        // Initialize communication protocol.<br/>
                        // Please fill out the required parameters below to transmit your query.
                        </div>
                    </div>

                    <form className="space-y-8">
                        <div className="space-y-2">
                            <label className="font-mono text-primary text-xs">&lt;input type="text" name="client_name" /&gt;</label>
                            <input 
                                type="text" 
                                placeholder="ENTER_NAME_" 
                                className="w-full bg-transparent border border-white/30 p-4 font-mono text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-mono text-primary text-xs">&lt;input type="email" name="contact_email" /&gt;</label>
                            <input 
                                type="email" 
                                placeholder="ENTER_EMAIL_" 
                                className="w-full bg-transparent border border-white/30 p-4 font-mono text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-mono text-primary text-xs">&lt;select name="project_budget"&gt;</label>
                            <div className="relative">
                                <select className="w-full bg-transparent border border-white/30 p-4 font-mono text-white appearance-none focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all">
                                <option className="bg-background-dark">SELECT_BUDGET_RANGE</option>
                                <option className="bg-background-dark">$5k - $10k</option>
                                <option className="bg-background-dark">$10k - $25k</option>
                                <option className="bg-background-dark">$25k+</option>
                                </select>
                                <Icons.arrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rotate-90 pointer-events-none" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="font-mono text-primary text-xs">&lt;textarea name="project_details"&gt;</label>
                            <textarea 
                                rows={5}
                                placeholder="DESCRIBE_PROJECT_SPECS..." 
                                className="w-full bg-transparent border border-white/30 p-4 font-mono text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all resize-none"
                            />
                        </div>

                        <button className="w-full bg-primary text-black font-bold font-mono text-lg py-5 border border-primary neo-shadow hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-3">
                            SEND_QUERY() <Icons.arrowRight className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>

            <div className="lg:w-1/3 bg-surface-dark border-t lg:border-t-0 p-6 lg:p-20 flex flex-col justify-between">
                <div>
                    <div className="font-mono text-primary text-xs mb-8">// CONNECT_VIA_NETWORK</div>
                
                <div className="space-y-8">
                    {Object.entries(profile.socials).map(([platform, url]) => (
                    <a key={platform} href={url} className="group flex items-center justify-between border-b border-white/10 pb-4 hover:border-primary transition-colors">
                        <span className="text-2xl font-bold uppercase">{platform}</span>
                        <Icons.arrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform text-primary" />
                    </a>
                    ))}
                </div>
                </div>

                <div className="mt-20">
                <div className="font-mono text-primary text-xs mb-4">// DIRECT_LINE</div>
                <a href={`mailto:${profile.email}`} className="text-3xl md:text-4xl font-mono hover:text-primary transition-colors break-all">
                    {profile.email}
                </a>
                <div className="mt-4 font-mono text-gray-500 text-sm">
                    Response time: &lt; 24h<br/>
                    Timezone: UTC-5
                </div>
                </div>

                <div className="mt-12 p-6 border border-primary/50 bg-black/50 flex gap-4 items-center">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-black">
                    <Icons.terminal className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs">
                    <div className="text-gray-400">Status: <span className="text-green-500">ACCEPTING_PROJECTS</span></div>
                    <div className="text-gray-400">Capacity: <span className="text-yellow-500">LIMITED</span></div>
                </div>
                </div>
            </div>
        </div>
    )
}