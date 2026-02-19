import React, { useEffect, useRef } from 'react';
import { Mail, Linkedin, ArrowRight, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';
import ProfilePic from '../aseet/Profle Photo/Hadi PP1.webp';

export const HeroSection: React.FC = () => {
    const data = PORTFOLIO_DATA;
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        requestAnimationFrame(() => {
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, []);

    return (
        <section ref={sectionRef} className="w-full max-w-5xl mx-auto pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-36 lg:pb-28 px-5 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                {/* LEFT COLUMN: Executive Identity */}
                <div className="lg:col-span-7 flex flex-col gap-5 order-2 lg:order-1">

                    {/* Accent line */}
                    <div className="w-10 h-[3px] bg-slate-900 mb-1" />

                    {/* Name & Title */}
                    <div className="space-y-3">
                        <h1 className="text-2xl sm:text-3xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-slate-900 leading-[1.15]">
                            {data.name}
                        </h1>
                        <p className="text-base lg:text-lg text-slate-500 font-medium tracking-wide">
                            {data.title}
                        </p>
                    </div>

                    {/* Positioning Statement */}
                    <div className="max-w-xl pt-1">
                        <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed" style={{ fontWeight: 300 }}>
                            {data.summary}
                        </p>
                    </div>

                    {/* Supporting Line — visually separated */}
                    <div className="max-w-xl border-l-2 border-slate-300 pl-4 py-1">
                        <p className="text-[12px] sm:text-[13px] font-semibold text-slate-400 leading-relaxed tracking-wide uppercase">
                            {data.supportingLine}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
                        {data.heroTagline.split(' • ').map((tag, i) => (
                            <span
                                key={i}
                                className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.12em] px-3 py-1.5 border border-slate-200 bg-white hover:border-slate-400 hover:text-slate-700 transition-all duration-300 cursor-default"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-5">
                        <a
                            href={`mailto:${data.contact.email}`}
                            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-slate-900 text-white text-sm font-semibold tracking-wide hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
                        >
                            Let's Talk
                            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </a>
                        <a
                            href="#experience"
                            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 border border-slate-300 text-slate-700 text-sm font-medium hover:bg-white hover:border-slate-400 hover:shadow-sm transition-all duration-300"
                        >
                            Explore
                            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-5 pt-3">
                        <a
                            href={`https://${data.contact.linkedin}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-[#0077B5] transition-colors duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={18} />
                        </a>
                        <span className="w-px h-4 bg-slate-200" />
                        <a
                            href={`mailto:${data.contact.email}`}
                            className="text-slate-400 hover:text-slate-800 transition-colors duration-300"
                            aria-label="Email"
                        >
                            <Mail size={18} />
                        </a>
                    </div>

                </div>

                {/* RIGHT COLUMN: Portrait */}
                <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
                    <div className="relative group">
                        {/* Subtle accent frame */}
                        <div className="absolute -inset-3 border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="w-40 h-52 sm:w-52 sm:h-64 lg:w-64 lg:h-80 overflow-hidden shadow-lg shadow-slate-200/50">
                            <img
                                src={ProfilePic}
                                alt={data.name}
                                className="w-full h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
