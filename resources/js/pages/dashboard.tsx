import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full w-full items-center justify-center-safe rounded-lg border border-dashed border-muted p-10 text-center">
                <div className="max-w-xs">
                    <h3 className="text-lg font-semibold text-muted-fg">
                        Dashboard
                    </h3>
                    <p className="mt-2 text-sm text-muted-fg">
                        This is a placeholder for the dashboard content.
                    </p>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
