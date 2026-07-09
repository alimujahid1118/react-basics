import { Link } from "react-router-dom"

export function Footer() {
    return (
        <div className="bg-gray-600 py-3 px-3 flex flex-row gap-80 justify-between">
            <Link className="bg-slate-400 py-3 px-4 ml-4 rounded-lg text-white font-bold" to="/">
                React Website
            </Link>
            <p className="text-white py-3">@copyright C Inc. reserved</p>
            <div className="flex flex-row gap-4 text-white mr-4 items-center">
                <p className="py-2 px-4 bg-slate-400">Useful Links:</p>
                <div className="flex flex-col">
                    <Link to="about" className="hover:text-gray-300">About</Link>
                    <Link to="contact-us" className="hover:text-gray-300">Contact us</Link>
                </div>
            </div>
        </div>
    )
}