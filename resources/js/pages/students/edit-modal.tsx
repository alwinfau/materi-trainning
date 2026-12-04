import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

interface Student {
    id: number;
    name: string;
    email: string;
    phone: string | null;
}

interface Props {
    student: Student;
}

interface StudentForm {
    name: string;
    email: string;
    phone: string;
}

export default function EditStudentModal({ student }: Props) {
    const [open, setOpen] = useState(false);

    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm<StudentForm>({
            name: student.name,
            email: student.email,
            phone: student.phone ?? '',
        });

    const handleOpenChange = (value: boolean) => {
        setOpen(value);

        if (value) {
            setData({
                name: student.name,
                email: student.email,
                phone: student.phone ?? '',
            });

            clearErrors();
        } else {
            reset();
            clearErrors();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        put(`/student/${student.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setOpen(false);
                reset();

                toast.success('Student successfully updated!', {
                    description: 'Student information has been updated.',
                });
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                    <Pencil className="h-4 w-4" />
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Student</DialogTitle>
                    <DialogDescription>
                        Update the student information below.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor={`name-${student.id}`}>Name</Label>

                        <Input
                            id={`name-${student.id}`}
                            value={data.name}
                            placeholder="Enter student name"
                            onChange={(e) =>
                                setData('name', e.target.value)
                            }
                        />

                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`email-${student.id}`}>Email</Label>

                        <Input
                            id={`email-${student.id}`}
                            type="email"
                            value={data.email}
                            placeholder="Enter student email"
                            onChange={(e) =>
                                setData('email', e.target.value)
                            }
                        />

                        {errors.email && (
                            <p className="text-sm text-destructive">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`phone-${student.id}`}>Phone</Label>

                        <Input
                            id={`phone-${student.id}`}
                            value={data.phone}
                            placeholder="Enter phone number"
                            onChange={(e) =>
                                setData('phone', e.target.value)
                            }
                        />

                        {errors.phone && (
                            <p className="text-sm text-destructive">
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update Student'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
