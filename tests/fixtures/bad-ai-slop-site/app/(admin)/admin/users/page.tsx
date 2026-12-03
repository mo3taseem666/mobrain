"use client";

export default function BadAdminUsersPage() {
  function onDelete() {
    alert("Deleted user");
  }

  return (
    <div className="p-6">
      <form className="mb-6">
        <input name="email" />
        <button type="submit">Create User</button>
      </form>
      <table>
        <thead>
          <tr><th>Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Admin</td>
            <td><button onClick={onDelete}>Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
