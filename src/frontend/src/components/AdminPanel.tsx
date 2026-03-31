import { ArrowUpDown, Inbox, Loader2, LogIn, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import type { ContactSubmission } from "../backend.d.ts";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function AdminPanel() {
  const { identity, login, clear, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const { actor, isFetching } = useActor();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortByEmail, setSortByEmail] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !actor || isFetching) return;
    setLoading(true);
    setError(null);
    const fetchFn = sortByEmail
      ? actor.getAllContactSubmissionsByEmail()
      : actor.getAllContactSubmissions();
    fetchFn
      .then((data) => {
        const sorted = sortByEmail
          ? [...data]
          : [...data].sort((a, b) => Number(b.timestamp - a.timestamp));
        setSubmissions(sorted);
      })
      .catch(() => setError("Failed to load submissions."))
      .finally(() => setLoading(false));
  }, [isAuthenticated, actor, isFetching, sortByEmail]);

  const formatDate = (ts: bigint) => {
    const ms = Number(ts / 1_000_000n);
    return new Date(ms).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Back to site
          </a>
          <span className="text-gray-300">|</span>
          <h1 className="text-lg font-semibold text-gray-800">
            Contact Submissions
          </h1>
        </div>
        {isAuthenticated && (
          <button
            type="button"
            onClick={clear}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            data-ocid="admin.logout.button"
          >
            <LogOut size={16} />
            Logout
          </button>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {isInitializing ? (
          <div
            className="flex items-center justify-center py-24"
            data-ocid="admin.loading_state"
          >
            <Loader2 className="animate-spin text-gray-400" size={28} />
          </div>
        ) : !isAuthenticated ? (
          /* Login prompt */
          <div
            className="flex flex-col items-center justify-center py-24 gap-6"
            data-ocid="admin.panel"
          >
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
              <LogIn size={28} className="text-gray-400" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Admin Access Required
              </h2>
              <p className="text-gray-500 text-sm">
                Log in with Internet Identity to view contact submissions.
              </p>
            </div>
            <button
              type="button"
              onClick={login}
              disabled={isLoggingIn}
              className="flex items-center gap-2 bg-gray-900 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-700 transition-colors disabled:opacity-60"
              data-ocid="admin.login.button"
            >
              {isLoggingIn && <Loader2 size={15} className="animate-spin" />}
              {isLoggingIn ? "Logging in…" : "Admin Login"}
            </button>
          </div>
        ) : (
          /* Submissions table */
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">
                {submissions.length} submission
                {submissions.length !== 1 ? "s" : ""}
              </p>
              <button
                type="button"
                onClick={() => setSortByEmail((v) => !v)}
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 border border-gray-200 px-3 py-1.5 rounded-lg transition-colors"
                data-ocid="admin.sort.toggle"
              >
                <ArrowUpDown size={14} />
                Sort by {sortByEmail ? "newest" : "email"}
              </button>
            </div>

            {loading ? (
              <div
                className="flex items-center justify-center py-20"
                data-ocid="admin.loading_state"
              >
                <Loader2 className="animate-spin text-gray-400" size={24} />
              </div>
            ) : error ? (
              <div
                className="text-center py-20 text-red-500 text-sm"
                data-ocid="admin.error_state"
              >
                {error}
              </div>
            ) : submissions.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-20 gap-3 text-gray-400"
                data-ocid="admin.submissions.empty_state"
              >
                <Inbox size={36} />
                <p className="text-sm">No submissions yet.</p>
              </div>
            ) : (
              <div
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                data-ocid="admin.submissions.table"
              >
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-3 font-semibold text-gray-600">
                        Name
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600">
                        Email
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600">
                        Subject
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                        Message
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {submissions.map((sub, i) => (
                      <tr
                        key={`${sub.email}-${sub.timestamp}`}
                        className="hover:bg-gray-50 transition-colors"
                        data-ocid={`admin.submissions.row.${i + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {sub.name}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          <a
                            href={`mailto:${sub.email}`}
                            className="hover:underline"
                          >
                            {sub.email}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-gray-600 max-w-[160px] truncate">
                          {sub.subject}
                        </td>
                        <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-[200px]">
                          <span className="line-clamp-2">{sub.message}</span>
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                          {formatDate(sub.timestamp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
