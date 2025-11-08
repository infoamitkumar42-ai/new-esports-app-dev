
import React from 'react';
import { FEATURES_DATA } from '../constants';

const FeatureCard = ({ icon, title, description, tags }: { icon: React.ReactNode, title: string, description: string, tags: string[] }) => (
    <div className="col-span-12 md:col-span-6 lg:col-span-4 feature-card">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center mb-4" aria-hidden="true">
            {icon}
        </div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="subtitle mt-2">{description}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
            {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
    </div>
);

const Features = () => {
    return (
        <section id="features" className="relative py-16">
            <div className="max-w-site mx-auto">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="title text-3xl sm:text-4xl font-bold">Built for Competitive Excellence</h2>
                        <p className="subtitle mt-2">Skill-based matchmaking, transparent tournaments, and real cash rewards.</p>
                    </div>
                    <a href="#pricing" className="text-sm text-violet-300 hover:text-violet-200 transition" aria-label="See pricing">See Pricing →</a>
                </div>

                <div className="grid-auto">
                    {FEATURES_DATA.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
