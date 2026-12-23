export default interface IDepartment {
    id: string;
    name: string;
    identifier: string;
    parentId: string;
    path: string;
    depth: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
