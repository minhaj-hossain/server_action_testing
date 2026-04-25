

import { myAction } from '@/server/ServerData';

const FormComponent = () => {
    
    return (
        <form
            action={myAction}
            className="flex w-96 flex-col gap-4 mx-auto my-10 border border-gray-200 rounded-xl p-10 bg-white shadow-sm"
        >
            {/* Company Name Field */}
            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                    Company Name
                </label>
                <input
                    required
                    name="name"
                    type="text"
                    placeholder="Company name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
            </div>

            {/* Description Field */}
            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                    Description
                </label>
                <input
                    required
                    name="desc"
                    type="text"
                    placeholder="Enter description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
            </div>

            {/* Category Field */}
            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                    Category
                </label>
                <input
                    required
                    name="category"
                    type="text"
                    placeholder="Enter Category"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-2">
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                >
                    Submit
                </button>
                <button
                    type="reset"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
                >
                    Reset
                </button>
            </div>
        </form>
    );
};

export default FormComponent;