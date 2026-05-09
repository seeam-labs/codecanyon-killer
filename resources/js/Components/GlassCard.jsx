export default function GlassCard({ children, className = '', hover = true }) {
    return (
        <div className={`rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 ${hover ? 'hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300' : ''} ${className}`}>
            {children}
        </div>
    );
}
