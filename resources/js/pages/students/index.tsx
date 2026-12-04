import Layout from '@/layouts/app-layout'
import {Head, Link, router} from '@inertiajs/react'
import {dashboard} from "@/routes";
import student from "@/routes/student";
import React, {FormEvent, useState} from "react";
import {Pencil, Plus, Trash2, X} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {SearchField} from "@/components/ui/search";
import CreateModal from "@/pages/students/create-modal";
import EditStudentModal from "@/pages/students/edit-modal";
import DeleteStudentModal from "@/pages/students/delete-student";


interface Student {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    created_at: string;
    updated_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface StudentProps {
    data: Student[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: PaginationLink[];
}

interface Props {
    students: StudentProps;
    filters: {
        search: string | null;
    };
}

export default function Students({ students, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        router.get(
            '/student',
            { search },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const clearSearch = () => {
        setSearch('');

        router.get(
            '/student',
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };


    return (
        <>
            <Head title="index"/>

            <div className="flex flex-col gap-6 p-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Students
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage your student data.
                        </p>
                    </div>

                    <CreateModal/>
                </div>

                {/* Search */}
                <SearchField
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onSearch={(value) => {
                        router.get(
                            '/student',
                            { search: value },
                            {
                                preserveState: true,
                                preserveScroll: true,
                                replace: true,
                            },
                        );
                    }}
                    onClear={() => {
                        setSearch('');

                        router.get(
                            '/student',
                            {},
                            {
                                preserveState: true,
                                preserveScroll: true,
                                replace: true,
                            },
                        );
                    }}
                    placeholder="Search students..."
                    containerClassName="max-w-md"
                />


                {/* Table */}
                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-16">No</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Phone</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {students.data.length > 0 ? (
                                students.data.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            {(students.current_page - 1) * 10 + index + 1}
                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {item.name}
                                        </TableCell>

                                        <TableCell>
                                            {item.email}
                                        </TableCell>

                                        <TableCell>
                                            {item.phone ?? '-'}
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex justify-end gap-2">
                                                <EditStudentModal student={item}/>
                                                <DeleteStudentModal student={item} />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-24 text-center"
                                    >
                                        No students found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                        Showing {students.from ?? 0} to {students.to ?? 0}
                        {' '}of {students.total} students
                    </p>

                    <div className="flex gap-1">
                        {students.links.map((link, index) => (
                            link.url ? (
                                <Button
                                    key={index}
                                    variant={link.active ? 'default' : 'outline'}
                                    size="sm"
                                    asChild
                                >
                                    <Link
                                        href={link.url}
                                        preserveScroll
                                    >
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    </Link>
                                </Button>
                            ) : (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    disabled
                                >
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                </Button>
                            )
                        ))}
                    </div>
                </div>

            </div>
        </>
    )
}

Students.layout = (page: React.ReactNode) => (
    <Layout
        breadcrumbs={[
            {
                title: 'Dashboard',
                href: dashboard(),
            },
            {
                title: 'Student List',
                href: student.index(),
            },
        ]}
    >
        {page}
    </Layout>
);
