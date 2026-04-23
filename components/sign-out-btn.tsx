"use client"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { signOut } from "../lib/auth/auth-client";

export default function SignOutButton() {
    const router = useRouter();

    const SignOut = async () => {
        const result = await signOut();
        console.log("Full response:", result);
        if (result.data) {
            router.push("/sign-in");
            router.refresh();
        } else {
            alert("Error signin out")
        }
    }

    return (
        <DropdownMenuItem onClick={SignOut}>
            <div>
                Log Out
            </div>
        </DropdownMenuItem>
    )
}