export default function LightweightBackground() {
    return (
        <div className="fixed inset-0 z-[-10] w-full h-full bg-[#0b111a] overflow-hidden pointer-events-none">
            {/* Ambient Nebula 1 (Top-Left) */}
            <div
                className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-30"
                style={{
                    background: 'radial-gradient(circle, #1d3557 0%, transparent 70%)'
                }}
            />
            {/* Ambient Nebula 2 (Bottom-Right) */}
            <div
                className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20"
                style={{
                    background: 'radial-gradient(circle, #c5a35d 0%, transparent 70%)'
                }}
            />
        </div>
    );
}
