import Navbar from "../Navbar/Navbar";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Navbar />
            {children}
        </div>
    );
}