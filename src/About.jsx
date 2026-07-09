import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export function About() {

    return (
        <>
            <Header />
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-300">
                <div className="flex flex-row justify-between items-center">
                    <h1 className="mx-24 font-bold text-3xl">About Our Company</h1>
                    <p className="mx-16">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, laborum hic est reprehenderit ullam voluptate ab laboriosam libero officia dolorem aliquam odit consequatur a ipsum odio eveniet veritatis? Fuga, eos.</p>
                </div>
            </div>
            <Footer />
        </>
    )
}