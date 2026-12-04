import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Props {
    student: {
        id: number;
        name: string;
    };
}

export default function DeleteStudentModal({ student }: Props) {
    const [processing, setProcessing] = useState(false);

    const handleDelete = () => {
        router.delete(`/student/${student.id}`, {
            preserveScroll: true,

            onStart: () => setProcessing(true),

            onSuccess: () => {
                toast.success('Student successfully deleted!', {
                    description: `${student.name} has been removed.`,
                });
            },

            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    size="icon"
                    aria-label="Delete student"
                >
                    <Trash2 className="size-4" />
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Are you absolutely sure?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This action cannot be undone. Student{' '}
                        <strong>{student.name}</strong> will be permanently
                        deleted from the database.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={processing}>
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={processing}
                        className="bg-destructive text-white hover:bg-destructive/90"
                    >
                        {processing ? 'Deleting...' : 'Delete Student'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
