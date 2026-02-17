import { Card } from "./ui/Card";

const TableOfContents = () => {
    const sections = [
        { id: "introduction", title: "Introduction" },
        { id: "information-collection", title: "Information We Collect" },
        { id: "how-we-use", title: "How We Use Your Information" },
        { id: "data-sharing", title: "Data Sharing and Third Parties" },
        { id: "user-rights", title: "Your Rights" },
        { id: "security", title: "Data Security" },
        { id: "children", title: "Children's Privacy" },
        { id: "changes", title: "Changes to Privacy Policy" },
    ];

    const handleClick = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <Card className="p-6 sticky top-6">
            <h2 className="text-lg font-semibold mb-4 text-heading">Table of Contents</h2>
            <nav className="space-y-2">
                {sections.map((section) => (
                    <button
                        key={section.id}
                        onClick={() => handleClick(section.id)}
                        className="block text-left text-sm text-text-light hover:text-primary transition-colors w-full"
                    >
                        {section.title}
                    </button>
                ))}
            </nav>
        </Card>
    );
};

export default TableOfContents;
