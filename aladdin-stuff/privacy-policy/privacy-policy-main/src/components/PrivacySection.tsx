import type { ReactNode } from "react"
import { Card } from "./ui/Card";

interface PrivacySectionProps {
    id: string;
    title: string;
    children: ReactNode;
}

const PrivacySection = ({ id, title, children }: PrivacySectionProps) => {
    return (
        <Card id={id} className="p-8 scroll-mt-6">
            <h2 className="text-2xl font-bold mb-4 text-heading">{title}</h2>
            <div className="prose prose-slate max-w-none text-foreground">
                {children}
            </div>
        </Card>
    );
};

export default PrivacySection;
