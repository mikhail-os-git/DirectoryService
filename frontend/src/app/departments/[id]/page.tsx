import AppLoader from "@/shared/components/app/app-loader/app-loader";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string }>;
};

export default function DepartmentPage({ params }: Props) {
    return (
        <div className="container mx-auto py-8">
            <Suspense fallback={<AppLoader className="mx-auto" />}>
                <DepartmentContent params={params} />
            </Suspense>
        </div>
    );
}

async function DepartmentContent({ params }: Props) {
    const { id } = await params;
    return <h1 className="text-2xl font-bold">Department {id}</h1>;
}
