import { useLoadMore } from "@/hooks/useLoadMore";
import { useFetchPost } from "@/services/post";

function PostsList() {
    const {isLoading, data, error } = useFetchPost();
    const { visibleData, canLoadMore, loadMore } = useLoadMore(data, 10);
    return (
        <div className="max-w-3xl mx-auto p-4">
            <h1 className="text-4xl mb-6 font-bold text-gray-800">Posts List</h1>
        {isLoading && (        
            <div className="flex justify-center items-center space-y-3 py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
                <span className="ml-3 text-emerald-600 font-bold text-2xl">Loading Posts...</span>
            </div>
        )}

        {!isLoading && error && (
            <div className="text-center py-6 bg-red-50 border border-red-200 rounded-xl text-red-500 font-bold text-2xl">
                {error}
            </div>
        )}

        {!isLoading && !error && (
            <div className="space-y-4">
                {visibleData.map(post=>(
                <div key={post.id}
                className="p-5 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-l-emerald-500">
                    <h2 className="text-xl font-semibold text-emerald-600 mb-2 capitalize">{post.title}</h2>
                    <p className="text-gray-600 line-clamp-3">{post.body}</p>
                    <p className="text-sm mt-3 font-medium text-emerald-600">UserID: {post.userId}</p>
                </div>
            ))}
            </div>
        )}

        {canLoadMore && (
            <div className="flex justify-center pt-6">
                <button
                onClick={loadMore}
                className="px-6 py-2 rounded-full bg-emerald-400 text-white font-medium hover:bg-emerald-600 transition cursor-pointer">
                    Load More
                </button>
            </div>
        )}
        </div>
    )    
 
}

export default PostsList;