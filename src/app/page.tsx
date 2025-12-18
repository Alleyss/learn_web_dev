import Link from "next/link";

export default function Home() {
    return (
        <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-background to-secondary/5">
            <h1 className="text-6xl font-black mb-6 tracking-tight">
                Master Web Dev <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    One Keystroke at a Time
                </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mb-10">
                Type real HTML, CSS, and JavaScript code to build muscle memory.
                Execute code live in your browser. Level up your skills.
            </p>

            <div className="flex gap-4">
                <Link href="/learn" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:transform hover:scale-105 transition shadow-lg shadow-primary/25">
                    Start Coding Now
                </Link>
                {/* <Link href="/demo" className="border border-input bg-background px-8 py-4 rounded-xl font-bold text-lg hover:bg-accent transition">
            Try Demo
        </Link> */}
            </div>
        </div>
    );
}
