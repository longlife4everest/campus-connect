import { CreateListingForm } from '@/components/marketplace/CreateListingForm'

export default function CreateListingPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Listing</h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Sell your items to other students on campus.
                </p>
            </div>

            <CreateListingForm />
        </div>
    )
}
