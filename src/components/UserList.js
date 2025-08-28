import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { FaTable, FaThLarge } from "react-icons/fa"; // Icons for toggle
import "./UserList.css"; // We'll add animations in this CSS

function UserList({ initialUsers = [] }) {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("table"); // "table" or "card"

  // Fetch users from Firebase
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "users"));
      const userData = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setUsers(userData);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  // Filter users by search term
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort users
  const sortBy = (key) => {
    const sorted = [...users].sort((a, b) =>
      a[key].toLowerCase() > b[key].toLowerCase() ? 1 : -1
    );
    setUsers(sorted);
  };

  // Edit handlers
  const handleEdit = (user) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const userRef = doc(db, "users", editingUser.id);
      await updateDoc(userRef, { name, email, phone });
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, name, email, phone } : u)));
      setEditingUser(null);
      alert("User updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating user");
    }
  };

  // Delete handlers
  const handleDeleteConfirm = (user) => setDeletingUser(user);
  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "users", deletingUser.id));
      setUsers(users.filter((u) => u.id !== deletingUser.id));
      setDeletingUser(null);
      alert("User deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting user");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Registered Users</h2>
        <div className="btn-group" role="group">
          <button
            className={`btn btn-sm ${viewMode === "table" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setViewMode("table")}
            title="Table View"
          >
            <FaTable />
          </button>
          <button
            className={`btn btn-sm ${viewMode === "card" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setViewMode("card")}
            title="Card View"
          >
            <FaThLarge />
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search by name"
        className="form-control mb-4"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading ? (
        <div>Loading...</div>
      ) : filteredUsers.length === 0 ? (
        <p>No users found.</p>
      ) : viewMode === "table" ? (
        <table className="table table-bordered table-hover animate-fade">
          <thead>
            <tr>
              <th onClick={() => sortBy("name")}>Name ⬍</th>
              <th onClick={() => sortBy("email")}>Email ⬍</th>
              <th onClick={() => sortBy("phone")}>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <button className="btn btn-primary btn-sm me-2" onClick={() => handleEdit(user)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDeleteConfirm(user)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="row animate-fade">
          {filteredUsers.map((user) => (
            <div key={user.id} className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{user.name}</h5>
                  <p className="card-text"><strong>Email:</strong> {user.email}</p>
                  <p className="card-text"><strong>Phone:</strong> {user.phone}</p>
                  <div className="mt-auto">
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteConfirm(user)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingUser && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button type="button" className="btn-close" onClick={() => setEditingUser(null)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleUpdate}>
                  <input
                    type="text"
                    className="form-control mb-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    className="form-control mb-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    className="form-control mb-2"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-success me-2">Update</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deletingUser && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setDeletingUser(null)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete <strong>{deletingUser.name}</strong>?</p>
                <button className="btn btn-danger me-2" onClick={handleDelete}>Delete</button>
                <button className="btn btn-secondary" onClick={() => setDeletingUser(null)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserList;
