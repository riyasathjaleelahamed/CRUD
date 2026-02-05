import { deleteUserApi } from "../api/api";

export default function UserTable({ users, onEdit, localUpdate }) {

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    await deleteUserApi(id); // dummyjson delete always fails → mock success
    localUpdate("delete", id);
  };


  return (
    <table className="table table-bordered mt-3">
      <thead className="table-light">
        <tr>
          <th>Name</th><th>Email</th><th>Phone</th><th width="160px">Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.firstName} {u.lastName}</td>
            <td>{u.email}</td>
            <td>{u.phone}</td>

            <td>
              <button
                className="btn btn-sm btn-primary me-2"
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
  );
}

