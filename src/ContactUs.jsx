import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export function ContactUs() {

    return (
        <>
            <Header />
            <div className="min-h-screen bg-slate-200 flex flex-row gap-10 text-3xl font-bold text-gray-600">
                <div className="flex flex-row items-center justify-center mx-10">
                    <div>Contact Us now by filling out the form</div>
                    <div className="px-28 py-28 flex flex-col gap-3 bg-white rounded-xl text-xl">
                        <h2 className="mb-10 text-3xl">Enter your credentials below:</h2>
                        <div className="flex flex-row items-center gap-11">
                            <p>Name: </p>
                            <input type="text" placeholder="Enter your name.." className="border-2 rounded-lg p-2"/>
                        </div>
                        <div className="flex flex-row items-center gap-16">
                            <p>Age: </p>
                            <input type="text" placeholder="Enter your age.." className="border-2 rounded-lg p-2"/>
                        </div>
                        <div className="flex flex-row items-center gap-8">
                            <p>Gender: </p>
                            <input type="text" placeholder="Enter your gender.." className="border-2 rounded-lg p-2"/>
                        </div>
                        <textarea className="border-2 rounded-lg p-2" placeholder="Tell us more about your inquiry.."></textarea>
                        <button className="bg-gray-600 text-white font-bold rounded-lg py-2">
                            Send
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}