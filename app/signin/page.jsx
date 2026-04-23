import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import { auth, signIn } from "@/auth"
import { redirect } from "next/navigation";


export default async function Signin() {

    const session = await auth()

    if (session) {
        redirect("/")
    }

    const handleEmailSignIn = async (formData) => {
        "use server"
        // TODO: Implement email/password authentication
        console.log("Email sign-in not yet implemented");
    }

    const handleGithubSignIn = async () => {
        "use server"
        await signIn("github")
    }

    const handleAppleSignIn = async () => {
        "use server"
        await signIn("apple")
    }
    
    return (
        <main className="min-h-dvh flex items-center justify-center p-3">
            <section className="p-8 rounded-lg shadow-lg max-md:w-full md:w-1/2 lg:w-2/5 flex flex-col items-center gap-6 bg-white">
                <h1 className="text-4xl font-bold mb-2 text-center text-gray-800">Welcome Back</h1>
                <p className="text-gray-500 text-center mb-6">Sign in to your account to continue</p>
                
                <div className="w-full flex items-center justify-center gap-4">
                    <form
                        action={async () => {
                            "use server"
                            await signIn("google")
                        }}
                    >      
                        <button type="submit" className="border-2 border-purple-600 p-4 text-3xl rounded-lg hover:bg-purple-50 transition-all duration-200 cursor-pointer"><FcGoogle /></button>
                    </form>
                    <form action={handleGithubSignIn}>
                        <button type="submit" className="border-2 border-purple-600 p-4 text-3xl rounded-lg hover:bg-purple-50 transition-all duration-200 cursor-pointer"><FaGithub /></button>
                    </form>
                    <form action={handleAppleSignIn}>
                        <button type="submit" className="border-2 border-purple-600 p-4 text-3xl rounded-lg hover:bg-purple-50 transition-all duration-200 cursor-pointer"><FaApple /></button>
                    </form>
                </div>

                <div className="w-full flex items-center gap-3 my-4">
                    <div className="border-t flex-1 border-gray-300"></div>
                    <p className="text-gray-400 text-sm">or continue with email</p>
                    <div className="border-t flex-1 border-gray-300"></div>
                </div>

                <form action={handleEmailSignIn} className="flex flex-col gap-4 w-full">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="w-full outline-none border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-purple-600 transition-colors" 
                        required
                    />
                    <button type="submit" className="w-full bg-purple-600 text-white font-semibold p-3 rounded-lg hover:bg-purple-700 transition-all duration-200">
                        Sign In with Email
                    </button>
                </form>

                <p className="text-sm text-gray-600 mt-4">
                    Don't have an account? <span className="text-purple-600 font-semibold">Contact us</span>
                </p>
            </section>
        </main>
    )
}