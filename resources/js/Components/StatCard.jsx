import GlassCard from './GlassCard';

export default function StatCard({ label, value, icon, color = 'violet' }) {
    const colors = {
        violet: 'from-violet-500 to-fuchsia-500',
        emerald: 'from-emerald-500 to-teal-500',
        amber: 'from-amber-500 to-orange-500',
        blue: 'from-blue-500 to-cyan-500',
        rose: 'from-rose-500 to-pink-500',
    };

    return (
        <GlassCard hover={false} className="p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-400">{label}</p>
                    <p className="text-2xl font-bold mt-1">{value}</p>
                </div>
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center opacity-80`}>
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                    </svg>
                </div>
            </div>
        </GlassCard>
    );
}
