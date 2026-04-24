import { Icons } from './Icons';

function Footer() {

    const date = new Date().getFullYear();

    return ( 
        <footer className='bg-background-dark border-t border-white/10 pt-20 pb-10'>
            <div className='max-w-350 mx-auto px-6'>
                <div className='flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20'>
                    <div className='max-w-xl'>
                        <h2 className='text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8'>
                            Let's Build<br/>
                            <span className='text-outline'>Something</span><br/>
                            <span className='text-primary'>Scalable</span>
                        </h2>
                        <a href="mailto:vedantdhoble04@gmail.com" className='inline-flex items-center justify-center bg-primary text-black font-bold font-mono text-lg px-8 py-4 border border-primary neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all'>
                            START_PROJECT_REQUEST()
                        </a>
                    </div>
                    <div className='flex flex-col gap-4 text-right'>
                        <a href="https://github.com/VedantDhoble" className='font-mono text-gray-400 hover:text-primary uppercase text-sm flex items-center justify-end gap-2'>Github <Icons.arrowRight className='w-4 h-4'/></a>
                        <a href="https://www.linkedin.com/in/vedantdhoble/" className='font-mono text-gray-400 hover:text-primary uppercase text-sm flex items-center justify-end gap-2'>LinkedIn <Icons.arrowRight className='w-4 h-4'/></a>
                        <a href="https://leetcode.com/u/vedantdhoble04/" className='font-mono text-gray-400 hover:text-primary uppercase text-sm flex items-center justify-end gap-2'>LeetCode <Icons.arrowRight className='w-4 h-4'/></a>
                    </div>
                </div>
                <div className='flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-4'>
                    <p className='font-mono text-xs text-gray-600'>
                        © {date} VEDANT_PORTFOLIO. All systemsoperational.
                    </p>
                    <div className='font-mono text-sm text-gray-600 flex items-center gap-2'>
                        <span>EST. {date}</span>
                        <div className='w-2 h-2 rounded-full bg-green-500 animate-pulse'></div>
                    </div>
                </div>
            </div>
        </footer>
     );
}

export default Footer;