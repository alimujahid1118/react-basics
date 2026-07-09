import { Link } from "react-router-dom"

export function Header() {
    return (
        <div className="bg-gray-600 py-5 flex flex-row gap-80 justify-between">
            <Link className="bg-slate-400 py-2 px-4 ml-4 rounded-lg text-white font-bold" to="/">
                React Website
            </Link>
            <div className="flex flex-row gap-8">
                <Link className="bg-slate-400 py-2 px-4 ml-4 rounded-lg text-white font-bold" to="/about">
                    About
                </Link>
                <Link className="bg-slate-400 py-2 px-4 mr-4 rounded-lg text-white font-bold" to="/contact-us">
                    Contact Us
                </Link>
            </div>
        </div>
    )
}