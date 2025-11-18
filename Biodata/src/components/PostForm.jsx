import { useState, useEffect } from "react";
import { getUsers, createPost, updatePost } from "../service/api";

const PostForm = ({ postData, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: "",
        content: "",
        userId: ""
    });

    const [users, setUsers] = useState([]);

    useEffect(() => {
        if (postData) {
            setFormData({
                title: postData.title,
                content: postData.content,
                userId: postData.userId
            });
        } else {
            setFormData({ title: "", content: "", userId: "" });
        }
    }, [postData]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            title: formData.title,
            content: formData.content,
            userId: parseInt(formData.userId)
        };

        try {
            if (postData) {
                await updatePost(postData.id, data);
            } else {
                await createPost(data);
            }

            setFormData({ title: "", content: "", userId: "" });
            onSuccess();
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan data");
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5>{postData ? "Edit Post" : "Tambah Post"}</h5>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Title</label>
                        <input type="text" name="title" className="form-control"
                            value={formData.title} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label>Content</label>
                        <input type="text" name="content" className="form-control"
                            value={formData.content} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label>User</label>
                        <select
                            name="userId"
                            className="form-select"
                            value={formData.userId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Pilih User</option>
                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.nama}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button className="btn btn-primary">Simpan</button>

                    {postData && (
                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() => {
                                setFormData({ title: "", content: "", userId: "" });
                                onSuccess();
                            }}
                        >Batal</button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default PostForm;
