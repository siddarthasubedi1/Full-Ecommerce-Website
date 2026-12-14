import { Link } from "react-router-dom";
import bag from "../../assets/store-bag.png";

import {
    ChevronRight,
    BadgeCheck,
    Wallet,
    RotateCcw,
    Headset,
    Truck,
    ShieldCheck,
} from "lucide-react";

const benefits = [
    {
        icon: BadgeCheck,
        title: "Premium Quality",
        desc: "Carefully selected",
    },
    {
        icon: Wallet,
        title: "Secure Payments",
        desc: "100% safe & secure",
    },
    {
        icon: RotateCcw,
        title: "Easy Returns",
        desc: "Hassle-free returns",
    },
    {
        icon: Headset,
        title: "Customer Support",
        desc: "Friendly assistance",
    },
];

export default function Top() {
    return (
        <section className="overflow-hidden bg-[#f7f3ef]">

            {/* Hero Section */}
            <div className="mx-auto flex min-h-[530px] max-w-[1600px] flex-col lg:flex-row">

                {/* Left Content */}
                <div className="relative z-10 flex w-full flex-col justify-center px-6 py-16 sm:px-12 lg:w-[55%] lg:px-20">

                    <span className="mb-6 w-fit rounded-md border border-slate-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#102342] shadow-sm">
                        Welcome to{" "}
                        <span className="text-[#f97316]">
                            Pajji Store
                        </span>
                    </span>

                    <h1 className="max-w-2xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-[#0b1e3b] sm:text-5xl xl:text-6xl">
                        Quality Products.
                        <span className="mt-2 block text-[#f97316]">
                            Trusted by Thousands.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
                        Discover a wide range of high-quality products
                        carefully selected for your lifestyle.
                    </p>

                    {/* Buttons */}
                    <div className="mt-9 flex flex-wrap gap-4">

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-3 rounded-md bg-[#f97316] px-7 py-4 text-sm font-bold uppercase text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#ea580c]"
                        >
                            Shop Now
                            <ChevronRight size={19} />
                        </Link>

                        <Link
                            to="/product"
                            className="inline-flex items-center rounded-md border-2 border-[#f97316] px-7 py-4 text-sm font-bold uppercase text-[#102342] transition hover:bg-[#f97316] hover:text-white"
                        >
                            Explore Collection
                        </Link>

                    </div>
                </div>

                {/* Right Image Section */}
                <div className="relative flex min-h-[360px] w-full items-center justify-center px-6 py-12 lg:w-[45%] lg:px-8">

                    {/* Orange Background Circle */}
                    <div
                        className="absolute right-0 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-[#fb8500] sm:h-[480px] sm:w-[480px] lg:right-[-20px]"
                    />

                    {/* Shopping Image */}
                    <div className="relative z-10 w-full max-w-[650px] overflow-hidden rounded-2xl shadow-2xl">

                        <img
                            src={bag}
                            alt="Pajji Store shopping collection"
                            className="block h-auto w-full object-cover"
                        />

                    </div>

                </div>
            </div>

            {/* Benefits Section */}
            <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-6 border-t border-slate-200 px-6 py-9 sm:px-12 lg:grid-cols-4 lg:px-20">

                {benefits.map(({ icon: Icon, title, desc }) => (
                    <div
                        key={title}
                        className="flex items-start gap-3"
                    >
                        <Icon
                            size={29}
                            className="shrink-0 text-[#f97316]"
                        />

                        <div>
                            <h3 className="text-sm font-bold text-[#102342] sm:text-base">
                                {title}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                {desc}
                            </p>
                        </div>
                    </div>
                ))}

            </div>

            {/* Shipping Information */}
            <div className="border-t border-slate-300 bg-slate-200/70 px-6 py-4">

                <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-4 text-xs font-bold uppercase text-[#102342] sm:grid-cols-4 sm:text-sm">

                    <span className="flex items-center gap-2">
                        <Truck size={22} className="text-[#f97316]" />
                        Free shipping over $50
                    </span>

                    <span className="flex items-center gap-2">
                        <RotateCcw size={22} className="text-[#f97316]" />
                        30-day returns
                    </span>

                    <span className="flex items-center gap-2">
                        <ShieldCheck size={22} className="text-[#f97316]" />
                        Secure checkout
                    </span>

                    <span className="flex items-center gap-2">
                        <Headset size={22} className="text-[#f97316]" />
                        Customer support
                    </span>

                </div>
            </div>

        </section>
    );
}
