import AppLoader from "@/shared/components/app/app-loader/app-loader";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string }>;
};

export default function LocationPage({ params }: Props) {
    return (
        <div className="container mx-auto py-8">
            <Suspense fallback={<AppLoader className="mx-auto" />}>
                <LocationContent params={params} />
            </Suspense>
        </div>
    );
}

async function LocationContent({ params }: Props) {
    const { id } = await params;
    return <h1 className="text-2xl font-bold">Location {id}</h1>;
}
