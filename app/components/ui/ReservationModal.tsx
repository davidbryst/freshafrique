import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useReservation } from '../../context/ReservationContext';

interface FormData {
    nom: string;
    date: string;
    heure: string;
    invites: string;
}

interface FormErrors {
    nom?: string;
    date?: string;
    heure?: string;
}

export default function ReservationModal() {
    const { isOpen, closeReservation } = useReservation();

    const [formData, setFormData] = useState<FormData>({
        nom: '',
        date: '',
        heure: '',
        invites: '2 Personnes',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setFormData({ nom: '', date: '', heure: '', invites: '2 Personnes' });
            setErrors({});
            setSubmitted(false);
        }
    }, [isOpen]);

    const validate = (): FormErrors => {
        const newErrors: FormErrors = {};
        if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
        if (!formData.date) newErrors.date = 'La date est requise';
        if (!formData.heure) newErrors.heure = "L'heure est requise";
        return newErrors;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setSubmitted(true);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeReservation}
                        className="fixed inset-0 bg-fresh-forest/80 backdrop-blur-sm z-[100] cursor-pointer"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.95 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-fresh-cream p-8 md:p-12 z-[101] shadow-2xl rounded-sm border border-fresh-forest/10"
                    >
                        <button
                            onClick={closeReservation}
                            aria-label="Fermer"
                            className="absolute top-4 right-4 text-fresh-forest hover:text-fresh-terra transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="text-center mb-8">
                            <span className="text-fresh-terra font-mono text-xs tracking-widest uppercase mb-2 block">Réserver une table</span>
                            <h2 className="text-4xl font-display font-medium text-fresh-forest">Babi Experience</h2>
                        </div>

                        <AnimatePresence mode="wait">
                            {submitted ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center py-8 space-y-4"
                                >
                                    <div className="w-14 h-14 rounded-full bg-fresh-forest/10 flex items-center justify-center mx-auto">
                                        <svg className="w-7 h-7 text-fresh-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className="font-display text-xl text-fresh-forest">Demande envoyée !</p>
                                    <p className="font-body text-sm text-fresh-forest/60 max-w-xs mx-auto">
                                        Merci <span className="font-medium text-fresh-forest">{formData.nom}</span>. Nous vous confirmons votre table pour le <span className="font-medium text-fresh-forest">{formData.date}</span> à <span className="font-medium text-fresh-forest">{formData.heure}</span>.
                                    </p>
                                    <button
                                        onClick={closeReservation}
                                        className="mt-4 text-fresh-forest border-b border-fresh-forest hover:text-fresh-terra hover:border-fresh-terra transition-colors font-mono text-xs uppercase tracking-widest pb-0.5"
                                    >
                                        Fermer
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="space-y-6"
                                    onSubmit={handleSubmit}
                                    noValidate
                                >
                                    <div className="space-y-1">
                                        <label htmlFor="nom" className="text-xs font-mono uppercase tracking-widest text-fresh-forest/60">Nom</label>
                                        <input
                                            id="nom"
                                            name="nom"
                                            type="text"
                                            value={formData.nom}
                                            onChange={handleChange}
                                            className={`w-full bg-white border-b py-2 focus:outline-none transition-colors font-body ${errors.nom ? 'border-red-400' : 'border-fresh-forest/20 focus:border-fresh-olive'}`}
                                            placeholder="Votre nom"
                                        />
                                        {errors.nom && <p className="text-red-500 text-[11px] font-mono mt-1">{errors.nom}</p>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label htmlFor="date" className="text-xs font-mono uppercase tracking-widest text-fresh-forest/60">Date</label>
                                            <input
                                                id="date"
                                                name="date"
                                                type="date"
                                                value={formData.date}
                                                onChange={handleChange}
                                                min={new Date().toISOString().split('T')[0]}
                                                className={`w-full bg-white border-b py-2 focus:outline-none transition-colors font-body ${errors.date ? 'border-red-400' : 'border-fresh-forest/20 focus:border-fresh-olive'}`}
                                            />
                                            {errors.date && <p className="text-red-500 text-[11px] font-mono mt-1">{errors.date}</p>}
                                        </div>
                                        <div className="space-y-1">
                                            <label htmlFor="heure" className="text-xs font-mono uppercase tracking-widest text-fresh-forest/60">Heure</label>
                                            <input
                                                id="heure"
                                                name="heure"
                                                type="time"
                                                value={formData.heure}
                                                onChange={handleChange}
                                                className={`w-full bg-white border-b py-2 focus:outline-none transition-colors font-body ${errors.heure ? 'border-red-400' : 'border-fresh-forest/20 focus:border-fresh-olive'}`}
                                            />
                                            {errors.heure && <p className="text-red-500 text-[11px] font-mono mt-1">{errors.heure}</p>}
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label htmlFor="invites" className="text-xs font-mono uppercase tracking-widest text-fresh-forest/60">Invités</label>
                                        <select
                                            id="invites"
                                            name="invites"
                                            value={formData.invites}
                                            onChange={handleChange}
                                            className="w-full bg-white border-b border-fresh-forest/20 py-2 focus:outline-none focus:border-fresh-olive transition-colors font-body"
                                        >
                                            <option>2 Personnes</option>
                                            <option>4 Personnes</option>
                                            <option>6+ Personnes (Groupe)</option>
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-fresh-forest text-fresh-cream py-4 mt-8 hover:bg-fresh-olive transition-colors duration-300 font-medium tracking-wide uppercase shadow-lg"
                                    >
                                        Confirmer
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
