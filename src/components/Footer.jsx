import { Building2, Phone, Mail, Globe, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="mt-32 pt-32 pb-16 bg-dark border-t border-white/5 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-navy/10 to-transparent pointer-events-none" />

            <div className="container-comfort relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 pb-24 border-b border-white/5">
                    {/* Brand & Mission Anchor */}
                    <div className="lg:col-span-5 space-y-12">
                        <Link to="/" className="flex items-center gap-5 group">
                            <div className="flex h-14 w-14 items-center justify-center bg-navy text-accent-gold border border-white/10 group-hover:border-accent-gold/30 transition-all">
                                <Building2 size={28} strokeWidth={1} />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-3xl font-bold text-light tracking-tighter">آفاق النخبة</span>
                                <span className="text-[10px] font-black text-accent-gold tracking-[0.5em] uppercase mt-1">Elite Horizons</span>
                            </div>
                        </Link>
                        <p className="text-xl font-light text-light-muted leading-relaxed max-w-md">
                            الوجهة الاستثمارية الأكثر حصرية للعقارات في العراق. نصيغ فخر العيش بأعلى معايير الرفاهية العالمية.
                        </p>
                    </div>

                    {/* Links Grid - Absolute RTL alignment */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-16 text-right">
                        <div className="space-y-8">
                            <h4 className="text-accent-gold text-[10px] font-black uppercase tracking-[0.4em]">Navigation</h4>
                            <ul className="space-y-4">
                                {['الرئيسية', 'العقارات', 'خدماتنا', 'اتصل بنا'].map((item) => (
                                    <li key={item}>
                                        <Link to="/" className="text-light-muted/60 hover:text-accent-gold transition-colors text-sm font-bold tracking-tight">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-8">
                            <h4 className="text-accent-gold text-[10px] font-black uppercase tracking-[0.4em]">Prestige Zones</h4>
                            <ul className="space-y-4">
                                {['المنصور', 'إمباير', 'الجادرية', 'البصرة'].map((item) => (
                                    <li key={item}>
                                        <Link to="/properties" className="text-light-muted/60 hover:text-accent-gold transition-colors text-sm font-bold tracking-tight">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-8">
                            <h4 className="text-accent-gold text-[10px] font-black uppercase tracking-[0.4em]">Direct Line</h4>
                            <div className="space-y-6 pt-2">
                                <div className="flex items-center justify-end gap-3 text-light/80 cursor-default">
                                    <span dir="ltr" className="text-base font-black tracking-widest">0770 000 0000</span>
                                    <Phone size={14} className="text-accent-gold" />
                                </div>
                                <div className="flex items-center justify-end gap-3 text-light/80">
                                    <span className="text-sm font-bold">concierge@elitehorizons.iq</span>
                                    <Mail size={14} className="text-accent-gold" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Global Bottom Bar */}
                <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] font-black text-white/10 uppercase tracking-[0.4em]">
                    <p>© 2026 Elite Horizons Luxury Portfolio — Baghdad, Iraq</p>
                    <div className="flex gap-12">
                        <Link to="#" className="hover:text-accent-gold transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-accent-gold transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
