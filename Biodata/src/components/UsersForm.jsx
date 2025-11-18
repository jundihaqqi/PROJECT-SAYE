import { useState, useEffect } from "react";
import { createUsers, updateUsers } from "../service/api";

const UsersForm = ({ users, onSuccess }) => {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState(""); // ← TAMBAH STATE BARU

    useEffect(() => {
        if (users) {
            setNama(users.nama);
            setEmail(users.email); // ← SET EMAIL SAAT EDIT
        } else {
            setNama("");
            setEmail(""); // ← RESET EMAIL SAAT TAMBAH
        }
    }, [users]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = { nama, email }; // ← KIRIM NAMA + EMAIL

            if (users) {
                await updateUsers(users.id, data);
            } else {
                await createUsers(data);
            }

            if (onSuccess) onSuccess();
        } catch (error) {
            alert("Gagal menyimpan data");
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {users ? "Edit" : "Tambah"} Users
                </h5>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Nama</label>
                        <input
                            type="text"
                            className="form-control"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            required
                        />
                    </div>

                    {/* INPUT EMAIL BARU */}
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button className="btn btn-primary">Simpan</button>

                    {users && (
                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() => {
                                setNama("");
                                setEmail(""); // ← RESET EMAIL
                                onSuccess();
                            }}
                        >
                            Batal
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default UsersForm;
