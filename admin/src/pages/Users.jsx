import { useMemo, useState } from 'react';
import { useAdminUsers } from '../hooks/useAdminUsers';
import { formatDistanceToNow } from 'date-fns';

const formatCreatedAt = (value) => {
  if (!value) return '—';
  try {
    return formatDistanceToNow(new Date(value), { addSuffix: true });
  } catch (error) {
    return value;
  }
};

const badgeClass = (accountType = '') => {
  const value = accountType.toLowerCase();
  if (value === 'admin') return 'bg-indigo-100 text-indigo-700';
  if (value === 'owner') return 'bg-emerald-100 text-emerald-700';
  return 'bg-amber-100 text-amber-700';
};

export default function Users() {
  const { users, isLoading, error, refresh } = useAdminUsers();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const term = searchTerm.toLowerCase();
    return users.filter((user) => {
      const fields = [
        user.firstName,
        user.lastName,
        user.email,
        user.phoneNumber,
      ];
      return fields.some((field) =>
        field?.toLowerCase().includes(term)
      );
    });
  }, [users, searchTerm]);

  console.log(users)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#064F3B]">Users</h1>
          <p className="text-sm text-[#064F3B]/70">
            View and manage all registered users in the system.
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name, email, or phone"
            className="rounded-full border border-[#064F3B]/20 px-4 py-2 text-sm text-[#064F3B] shadow-sm focus:border-[#064F3B] focus:outline-none focus:ring-2 focus:ring-[#064F3B]/20"
          />
          <button
            type="button"
            onClick={() => refresh(1)}
            className="rounded-full border border-[#064F3B]/20 px-4 py-2 text-sm font-semibold text-[#064F3B] hover:bg-[#064F3B]/10"
          >
            Refresh
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B] shadow-sm">
          Loading users…
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-6 text-center text-red-600 shadow-sm">
          {error}
        </div>
      ) : !filteredUsers.length ? (
        <div className="rounded-2xl border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B] shadow-sm">
          No users found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#064F3B]/10 bg-white shadow-sm">
          <table className="w-full table-auto text-left text-sm text-[#064F3B]">
            <thead className="bg-[#064F3B] text-[#F5E7D9] uppercase">
              <tr>
                <th className="px-4 py-3">User Id</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-[#064F3B]/10 last:border-none hover:bg-[#064F3B]/5"
                >
					<td className="px-4 py-3 font-semibold">
                    {user.id}
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.phoneNumber || '—'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase ${badgeClass(
                        user.accountType
                      )}`}
                    >
                      {user.accountType || 'customer'}
                    </span>
                  </td>
                  <td className="px-4 py-3">{formatCreatedAt(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
