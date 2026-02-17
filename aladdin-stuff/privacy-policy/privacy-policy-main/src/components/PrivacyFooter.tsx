
const PrivacyFooter = () => {
    return (
        <footer className="border-t border-border bg-card mt-12">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-12 w-12">
                            <img src="icon.png" className="h-full w-full" />
                        </div>
                        <span className="font-semibold text-heading">Aladdin Deals</span>
                    </div>
                    <p className="text-sm text-text-light">
                        © {new Date().getFullYear()} Aladdin Deals. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default PrivacyFooter;
