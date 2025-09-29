import Login from "@/components/agent/Login";
import { Suspense } from "react";

export default function Page() {
    return (
        <>
          <Suspense>
            <Login />
          </Suspense>  
        </>
    )
}