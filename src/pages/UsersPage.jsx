import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import UserFormModal from "../components/UserFormModal";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  async function fetchUsers() {
    try {
      setLoading(true);
      const res = await api.get("/users");

      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      setUsers([]);
      setMessage("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  function openCreateModal() {
    setEditUser(null);
    setIsModalOpen(true);
  }

  function openEditModal(user) {
    setEditUser(user);
    setIsModalOpen(true);
  }

  async function handleSubmit(formData) {
    try {
      if (editUser) {
        await api.put(`/user/${editUser._id}`, formData);
        setMessage("User updated successfully");
      } else {
        await api.post("/register", formData);
        setMessage("User created successfully");
      }

      setIsModalOpen(false);
      setEditUser(null);
      fetchUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || "Operation failed");
    }
  }

  async function deleteUser(id) {
    const ok = window.confirm("Delete this user?");
    if (!ok) return;

    try {
      await api.delete(`/user/${id}`);
      setMessage("User deleted successfully");
      fetchUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  }

  function downloadUsersPDF() {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("User Details Report", 14, 20);

    doc.setFontSize(11);
    doc.text(`Generated Date: ${new Date().toLocaleString()}`, 14, 28);

    const tableColumn = ["No", "Email", "Password", "Created Date"];
    const tableRows = users.map((user, index) => [
      index + 1,
      user.email || "",
      user.password || "",
      user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A",
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 35,
      theme: "grid",
      styles: { fontSize: 10 },
      headStyles: { fillColor: [37, 99, 235] },
    });

    doc.save("user-details.pdf");
  }

  function downloadSingleUserPDF(user) {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("User Detail", 14, 20);

    doc.setFontSize(12);
    doc.text(`Email: ${user.email || "N/A"}`, 14, 35);
    doc.text(`Password: ${user.password || "N/A"}`, 14, 45);
    doc.text(
      `Created Date: ${
        user.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"
      }`,
      14,
      55
    );

    doc.save(`${user.email || "user"}-detail.pdf`);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">User Management</h1>
            <p className="text-gray-500 mt-2">Manage all users easily</p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={downloadUsersPDF}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-md"
            >
              Download PDF
            </button>

            <button
              onClick={openCreateModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-md"
            >
              + Add User
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-6 bg-green-100 text-green-700 px-5 py-3 rounded-2xl">
            {message}
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="px-6 py-5 border-b">
            <h2 className="text-2xl font-bold text-gray-800">Users Table</h2>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">Loading...</div>
          ) : users.length === 0 ? (
            <div className="p-10 text-center text-gray-500">No users found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 text-gray-700">
                  <tr>
                    <th className="p-4 text-left">No</th>
                    <th className="p-4 text-left">Email</th>
                    <th className="p-4 text-left">Password</th>
                    <th className="p-4 text-left">Created</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user, index) => (
                    <tr key={user._id} className="border-t hover:bg-gray-50">
                      <td className="p-4">{index + 1}</td>
                      <td className="p-4">{user.email}</td>
                      <td className="p-4">{user.password}</td>
                      <td className="p-4">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2 flex-wrap">
                          <button
                            onClick={() => openEditModal(user)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteUser(user._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                          >
                            Delete
                          </button>

                          <button
                            onClick={() => downloadSingleUserPDF(user)}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl"
                          >
                            PDF
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <UserFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        editUser={editUser}
      />
    </div>
  );
}