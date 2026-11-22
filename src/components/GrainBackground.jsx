const GrainBackground = () => {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">

            {/* gradient glow */}
            <div className="absolute inset-0
        dark:from-black
        dark:via-neutral-900
        dark:to-black
    "/>

            {/* grain texture */}``
            <div className="grain absolute inset-0 opacity-30"></div>

        </div>
    );
};

export default GrainBackground;