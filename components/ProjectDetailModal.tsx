import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { JodamoCompany } from '../types';

interface Props {
    company: JodamoCompany | null;
    isOpen: boolean;
    onClose: () => void;
}

export const ProjectDetailModal: React.FC<Props> = ({ company, isOpen, onClose }) => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        setCurrentImage(0);
    }, [company]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!company || !isOpen) return null;

    const images = company.galleryImages || [];
    const hasImages = images.length > 0;

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn" />

            {/* Modal */}
            <div
                className="relative z-10 bg-white w-full max-w-3xl mx-3 sm:mx-4 max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center bg-white/80 sm:bg-transparent rounded-full sm:rounded-none text-slate-500 hover:text-slate-900 transition-colors"
                >
                    <X size={20} />
                </button>

                {/* Gallery */}
                {hasImages && (
                    <div className="relative w-full aspect-[16/9] bg-slate-100 overflow-hidden">
                        <img
                            src={images[currentImage]}
                            alt={`${company.name} — ${currentImage + 1}`}
                            className="w-full h-full object-cover"
                        />

                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={prevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors"
                                >
                                    <ChevronLeft size={18} className="text-slate-700" />
                                </button>
                                <button
                                    onClick={nextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors"
                                >
                                    <ChevronRight size={18} className="text-slate-700" />
                                </button>

                                {/* Dots */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                    {images.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                                            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentImage ? 'bg-white w-5' : 'bg-white/50'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Content */}
                <div className="p-5 sm:p-8 lg:p-10">
                    {/* Logo + Category */}
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
                        {company.logo && (
                            <img
                                src={company.logo}
                                alt={company.name}
                                className="h-8 w-auto object-contain"
                            />
                        )}
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                            {company.category}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">{company.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-8">{company.description}</p>

                    {/* Assets */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {company.assets.map((asset, i) => (
                            <span
                                key={i}
                                className="text-[11px] font-medium text-slate-600 bg-slate-50 px-3 py-1.5 border border-slate-100"
                            >
                                {asset}
                            </span>
                        ))}
                    </div>

                    {/* Partner Groups */}
                    {company.partnerGroups?.map((group, gi) => (
                        <div key={gi} className="border-t border-slate-100 pt-5 mt-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.18em] mb-3">
                                {group.title}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item, ii) => (
                                    <span
                                        key={ii}
                                        className="text-[11px] font-medium text-slate-700 bg-slate-50 px-3 py-1.5 border border-slate-100"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
