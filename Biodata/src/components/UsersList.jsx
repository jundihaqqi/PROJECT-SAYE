import { useState, useEffect } from "react";
import { getUsers, deleteUsers } from "../service/api";

const UsersList = ({ onEdit }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
            setLoading(false);
        } catch (error) {
            console.error("error fetching data:", error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin Mau Di Hapus King?")) {
            try {
                await deleteUsers(id);
                fetchUsers();
            } catch (error) {
                alert("gagal menghapus data");
            }
        }
    };

    if (loading) return <div className="text-center">Loading</div>;

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u, i) => (
                        <tr key={u.id}>
                            <td>{i + 1}</td>
                            <td>{u.nama}</td>
                            <td>{u.email}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-warning me-2"
                                    onClick={() => onEdit(u)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(u.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UsersList;
    