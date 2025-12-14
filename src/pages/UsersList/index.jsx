import { useFetchUser } from "@/services/user";

function UsersList() {
    const {isLoading, data, error } = useFetchUser();
    return (
        <div className="max-w-3xl mx-auto p-4">
            <h1 className="text-4xl mb-6 font-bold text-gray-800">Users List</h1>
        {isLoading && (        
            <div className="flex items-center justify-center space-y-3 py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-600"></div>
                <span className="ml-3 text-amber-600 font-bold text-2xl">Loading Users...</span>
            </div>
        )}

        {!isLoading && error && (
            <div className="text-center py-6 bg-red-50 border border-red-200 rounded-xl text-red-500 font-bold text-2xl">
                {error}
            </div>
        )}

        {!isLoading && !error && (
            <div className="space-y-4">
                {data.map(user=>(
                <div key={user.id}
                className="p-5 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 border-t-4 border-t-amber-500">
                    <h2 className="text-2xl font-semibold text-amber-500 mb-3 capitalize text-center">{user.name}</h2>
                    <div className="grid grid-cols-3 gap-3 ">
                        <div className="bg-gray-100 px-4 py-2.5 rounded-xl flex flex-col text-center justify-center">
                            <span className="text-amber-500">Email: </span>
                            <span className="text-gray-600">{user.email}</span>
                        </div>
                        <div className="bg-gray-100 px-4 py-2.5 rounded-xl flex flex-col text-center justify-center">
                            <span className="text-amber-500">Phone: </span>
                            <span className="text-gray-600">{user.phone}</span>
                        </div>
                        <div className="bg-gray-100 px-4 py-2.5 rounded-xl flex flex-col text-center justify-center">
                            <span className="text-amber-500">Website: </span>
                            <span className="text-gray-600">{user.website}</span>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        )}
        </div>
    )    
}

export default UsersList;
