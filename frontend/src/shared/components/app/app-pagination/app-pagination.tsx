import { IPageSettings } from "@/shared/api";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/shared/ui/pagination";
const SPACE: number = 3;

interface AppPaginationProps {
    page: number;
    totalPages: number;
    changePage: (num: number) => void;
}

export default function AppPagination({ page, totalPages, changePage }: AppPaginationProps) {
    const start: number = findStart(page);
    const end: number = Math.min(start + SPACE - 1, totalPages);
    const pages: number[] = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    const ellipsisShow: boolean = end < totalPages;
    const prevShow: boolean = page > 1;
    const nextShow: boolean = page < totalPages;
    return (
        <section title="pagination section">
            <Pagination>
                <PaginationContent>
                    {prevShow && (
                        <PaginationItem>
                            <PaginationPrevious onClick={() => changePage(page - 1)} />
                        </PaginationItem>
                    )}
                    {pages.map((p) => (
                        <PaginationItem key={p}>
                            <PaginationLink isActive={p === page} onClick={() => changePage(p)}>
                                {p}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    {ellipsisShow && (
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                    )}
                    {nextShow && (
                        <PaginationItem>
                            <PaginationNext onClick={() => changePage(page + 1)} />
                        </PaginationItem>
                    )}
                </PaginationContent>
            </Pagination>
        </section>
    );
}

function findStart(page: number): number {
    return page - ((page - 1) % SPACE);
}
