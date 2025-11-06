import React, { useEffect, useState } from 'react';

export default function ResultTable({ keyword, user, onAdded }) {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (user) {
      setUsers((prev) => [...prev, { ...user, id: prev.length ? prev[prev.length - 1].id + 1 : 1 }]);
      onAdded && onAdded();
    }
  }, [user]);

  const filteredUsers = users.filter((u) => {
    if (!keyword) return true;
    const k = keyword.toLowerCase();
    return (
      (u.name && u.name.toLowerCase().includes(k)) ||
      (u.username && u.username.toLowerCase().includes(k))
    );
  });

  function editUser(u) {
    setEditing({ ...u, address: { ...(u.address || {}) } });
  }

  function handleEditChange(id, value) {
    if (['street', 'suite', 'city'].includes(id)) {
      setEditing((e) => ({ ...e, address: { ...e.address, [id]: value } }));
    } else {
      setEditing((e) => ({ ...e, [id]: value }));
    }
  }

  function saveUser() {
    setUsers((prev) => prev.map((u) => (u.id === editing.id ? editing : u)));
    setEditing(null);
  }

  function removeUser(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  // always render the table; show a placeholder row when there are no users

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan={6} className="empty-row">
                Không có người dùng nào
              </td>
            </tr>
          ) : (
            filteredUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td className="col-name">{u.name}</td>
                <td className="col-username">{u.username}</td>
                <td className="col-email">{u.email}</td>
                <td className="col-city">{u.address?.city}</td>
                <td className="table-actions">
                  <button onClick={() => editUser(u)}>Sửa</button>
                  <button onClick={() => removeUser(u.id)}>Xóa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {editing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Chỉnh sửa người dùng</h4>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" value={editing.name} onChange={(e) => handleEditChange('name', e.target.value)} />

            <label htmlFor="username">Username</label>
            <input id="username" type="text" value={editing.username} onChange={(e) => handleEditChange('username', e.target.value)} />

            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={editing.email} onChange={(e) => handleEditChange('email', e.target.value)} />

            <label htmlFor="street">Street</label>
            <input id="street" type="text" value={editing.address?.street || ''} onChange={(e) => handleEditChange('street', e.target.value)} />

            <label htmlFor="city">City</label>
            <input id="city" type="text" value={editing.address?.city || ''} onChange={(e) => handleEditChange('city', e.target.value)} />

            <div className="modal-actions">
              <button onClick={saveUser}>Lưu</button>
              <button onClick={() => setEditing(null)}>Hủy</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
