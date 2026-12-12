import { useState } from "react";
import { users as initialUsers } from "./data/users";

export default function App() {
  const [userList, setUserList] = useState(initialUsers);
  const [formData, setFormData] = useState(null);

  const handleDelete = (id) => {
    setUserList((prev) => prev.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
    setFormData({ ...user });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  // Saqlash va Bekor qilish tugmalari ataylab ishlamaydigan qilib qoldirilgan
  const handleSave = (e) => {
    e.preventDefault();
  };

  const handleCancel = () => {};

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Foydalanuvchilar jadvali</h1>
          <p className="subtitle">Jami foydalanuvchilar: {userList.length}</p>
        </div>
      </header>

      {formData && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Tahrirlash modali"
        >
          <div className="modal-card">
            <div className="edit-card-header">
              <h2>Foydalanuvchi ma&apos;lumotlari (ID: {formData.id})</h2>
            </div>

            <form className="edit-form" onSubmit={handleSave}>
              <div className="form-grid">
                <label className="form-field">
                  <span>Ism</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </label>

                <label className="form-field">
                  <span>Familiya</span>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleInputChange}
                  />
                </label>

                <label className="form-field">
                  <span>Kasbi</span>
                  <input
                    type="text"
                    name="job"
                    value={formData.job}
                    onChange={handleInputChange}
                  />
                </label>

                <label className="form-field">
                  <span>Yoshi</span>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                  />
                </label>

                <label className="form-field form-field-wide">
                  <span>Manzili</span>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </label>

                <label className="form-field">
                  <span>Roli</span>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                    <option value="moderator">moderator</option>
                  </select>
                </label>

                <label className="form-field form-field-wide">
                  <span>Rasm URL</span>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                  />
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-save">
                  Saqlash
                </button>
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={handleCancel}
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Rasm</th>
              <th>Ism</th>
              <th>Familiya</th>
              <th>Kasbi</th>
              <th>Yoshi</th>
              <th>Manzili</th>
              <th>Roli</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {userList.length === 0 ? (
              <tr>
                <td colSpan={9} className="empty-state">
                  Jadvalda foydalanuvchilar qolmadi.
                </td>
              </tr>
            ) : (
              userList.map((user) => (
                <tr
                  key={user.id}
                  className={formData?.id === user.id ? "row-selected" : ""}
                >
                  <td>{user.id}</td>
                  <td>
                    <img
                      src={user.image}
                      alt={`${user.name} ${user.lastname}`}
                      className="avatar"
                    />
                  </td>
                  <td className="font-medium">{user.name}</td>
                  <td className="font-medium">{user.lastname}</td>
                  <td>{user.job}</td>
                  <td>{user.age}</td>
                  <td className="address-cell">{user.address}</td>
                  <td>
                    <span className={`role-badge role-${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="btn btn-edit"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
