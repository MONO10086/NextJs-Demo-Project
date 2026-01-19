import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SignIn } from "@stackframe/stack"
import Link from "next/link";


export default async function SignInPage() {
    const user = await getCurrentUser();

    // ✅ 已登录，直接跳转
    if (user) {
        redirect("/main/dashboard");
    }

    // ❌ 未登录，才显示 SignIn
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="max-w-md w-full space-y-8">
                <SignIn />
                <Link href="/">Go Back Home</Link>
            </div>
        </div>
    )
}