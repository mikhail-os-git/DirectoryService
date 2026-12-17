export default async function LocationPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <div className="container mx-auto py-8">
            <h1 className="text-2xl font-bold">Location {id}</h1>
        </div>
    );
}
