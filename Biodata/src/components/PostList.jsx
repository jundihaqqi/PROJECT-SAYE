import { useState, useEffect } from "react";
import { getPosts, deletePost } from "../service/api";

const PostList = ({ onEdit }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await getPosts();
            setPosts(response.data);
        } catch (error) {
            console.error("error fetching data:", error);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin Mau Di Hapus King?")) {
            try {
                await deletePost(id);
                fetchPosts();
            } catch {
                alert("Gagal menghapus data");
            }
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <table className="table table-striped">
            <thead>
                <tr>
                    <th>No</th>
                    <th>Title</th>
                    <th>Content</th>
                    <th>User</th>
                    <th>Aksi</th>
                </tr>
            </thead>

            <tbody>
                {posts.length === 0 ? (
                    <tr><td colSpan={5} className="text-center">Tidak ada data</td></tr>
                ) : (
                    posts.map((p, i) => (
                        <tr key={p.id}>
                            <td>{i + 1}</td>
                            <td>{p.title}</td>
                            <td>{p.content}</td>
                            <td>{p.user?.nama}</td>
                            <td>
                                <button className="btn btn-warning me-2"
                                    onClick={() => onEdit(p)}>
                                    Edit
                                </button>
                                <button className="btn btn-danger"
                                    onClick={() => handleDelete(p.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
};

export default PostList;
