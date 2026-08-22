"use client";

import { useHealth } from "@/hooks/useHealth";
import { useAuthStore } from "@/store/auth.store";
import Can from "@/components/Can";

export default function Home() {
  const {
    data,
    isLoading,
    isError,
  } = useHealth();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const user = useAuthStore(
    (state) => state.user
  );

  if (isLoading) {
    return (
      <span>
        🟡 Checking...
      </span>
    );
  }

  if (isError) {
    return (
      <span>
        🔴 Backend Offline
      </span>
    );
  }

  return (
    <div className="space-y-6">

      {/* Backend */}
      <section>
        <h2 className="font-bold">
          Backend
        </h2>

        {data?.status === "UP" ? (
          <span>
            🟢 Backend Connected
          </span>
        ) : (
          <span>
            🔴 Backend Offline
          </span>
        )}
      </section>

      {/* Authentication */}
      <section>
        <h2 className="font-bold">
          Authentication
        </h2>

        {isAuthenticated ? (
          <span>
            🟢 Authenticated
          </span>
        ) : (
          <span>
            🔴 Not Authenticated
          </span>
        )}
      </section>

      {/* User */}
      {user && (
        <section>
          <h2 className="font-bold">
            User
          </h2>

          <div className="space-y-1">
            <p>
              User: {user.sub}
            </p>

            <p>
              Email: {user.email}
            </p>

            <p>
              Role: {user.role}
            </p>
          </div>
        </section>
      )}

      {/* Permissions */}
      <section>
        <h2 className="mb-3 font-bold">
          Permissions
        </h2>

        <div className="space-y-2">

          <Can
            permission="CREATE_POST"
            fallback={
              <p>CREATE_POST: ❌ Denied</p>
            }
          >
            <p>CREATE_POST: ✅ Allowed</p>
          </Can>

          <Can
            permission="EDIT_POST"
            fallback={
              <p>EDIT_POST: ❌ Denied</p>
            }
          >
            <p>EDIT_POST: ✅ Allowed</p>
          </Can>

          <Can
            permission="DELETE_POST"
            fallback={
              <p>DELETE_POST: ❌ Denied</p>
            }
          >
            <p>DELETE_POST: ✅ Allowed</p>
          </Can>

          <Can
            permission="CREATE_COMMENT"
            fallback={
              <p>CREATE_COMMENT: ❌ Denied</p>
            }
          >
            <p>CREATE_COMMENT: ✅ Allowed</p>
          </Can>

          <Can
            permission="EDIT_COMMENT"
            fallback={
              <p>EDIT_COMMENT: ❌ Denied</p>
            }
          >
            <p>EDIT_COMMENT: ✅ Allowed</p>
          </Can>

          <Can
            permission="DELETE_COMMENT"
            fallback={
              <p>DELETE_COMMENT: ❌ Denied</p>
            }
          >
            <p>DELETE_COMMENT: ✅ Allowed</p>
          </Can>

        </div>
      </section>

      {/* Actions */}
      <section>
        <h2 className="mb-3 font-bold">
          Actions
        </h2>

        <div className="flex gap-3">

          <Can permission="CREATE_POST">
            <button className="rounded bg-blue-500 px-4 py-2 text-white">
              Create Post
            </button>
          </Can>

          <Can permission="EDIT_POST">
            <button className="rounded bg-yellow-500 px-4 py-2 text-white">
              Edit Post
            </button>
          </Can>

          <Can permission="DELETE_POST">
            <button className="rounded bg-red-500 px-4 py-2 text-white">
              Delete Post
            </button>
          </Can>

        </div>
      </section>

      {/* Admin */}
      <section>
        <Can
          role="ADMIN"
          fallback={
            <p>
              ❌ Admin access required
            </p>
          }
        >
          <button className="rounded bg-purple-600 px-4 py-2 text-white">
            Admin Panel
          </button>
        </Can>
      </section>

    </div>
  );
}