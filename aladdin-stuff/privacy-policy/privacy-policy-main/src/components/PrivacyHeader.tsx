const PrivacyHeader = () => {
    return (
        <header className="border-b border-border bg-card">
            <div className="container mx-auto px-4 py-6">
                <div className="flex items-center gap-3">
                    <div className="h-20 w-20">
                        <img src="icon.png" className="h-full w-full" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-heading">Aladdin Deals</h1>
                        <p className="text-sm text-text-light">Best deals on social media</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default PrivacyHeader;
