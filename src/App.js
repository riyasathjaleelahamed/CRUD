import { useEffect, useState } from "react";
import UserTable from "./components/UserTable";
import { getUsers } from "./api/api";
import UserModal from "./components/Usermodal";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);              // DummyJSON returns array → SAFE
    } catch (err) {
      console.error(err);
      setUsers([]);                // Prevent map() crash
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const localUpdate = (type, data) => {
    if (type === "add") {
      setUsers(prev => [...prev, data]);
    }

    if (type === "edit") {
      setUsers(prev => prev.map(u =>
        u.id === data.id ? data : u
      ));
    }

    if (type === "delete") {
      setUsers(prev => prev.filter(u => u.id !== data));
    }
  };


  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>User Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingUser(null);
            setModalOpen(true);
          }}
        >
          + Add User
        </button>
      </div>

      {loading ? (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading users...</p>
        </div>
      ) : (
        <UserTable
          users={users}
          onEdit={(u) => {
            setEditingUser(u);
            setModalOpen(true);
          }}
          localUpdate={localUpdate}
        />
      )}

      {modalOpen && (
        <UserModal
          editingUser={editingUser}
          closeModal={() => setModalOpen(false)}
          localUpdate={localUpdate}
        />
      )}
    </div>
  );
}
