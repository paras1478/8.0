import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import Button from "./Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface UserType {
  _id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

export const Users = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/v1/user/bulk?filter=${filter}`)
      .then((response) => {
        setUsers(response.data.user || []);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, [filter]);

  const handleFilterChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  };

  return (
    <>
      <div className="font-bold mt-6 text-lg">Users</div>

      {/* Search Box */}
      <div className="my-2">
        <input
          type="text"
          placeholder="Search users..."
          value={filter}
          onChange={handleFilterChange}
          className="w-full px-3 py-2 border rounded-md border-slate-300
                     focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* User List */}
      <div className="space-y-3">
        {users.length > 0 ? (
          users.map((user) => (
            <User key={user._id} user={user} navigate={navigate} />
          ))
        ) : (
          <div className="text-gray-500 text-sm text-center py-4">
            No users found
          </div>
        )}
      </div>
    </>
  );
};

interface SingleUserProps {
  user: UserType;
  navigate: ReturnType<typeof useNavigate>;
}

function User({ user, navigate }: SingleUserProps) {
  return (
    <div className="flex justify-between items-center p-2 border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center">
        <div className="rounded-full h-12 w-12 bg-green-200 flex justify-center items-center text-lg font-semibold text-green-800">
          {user.firstName ? user.firstName[0].toUpperCase() : "?"}
        </div>

        <div className="ml-3">
          <div className="font-medium">
            {user.firstName || ""} {user.lastName || ""}
          </div>
          <div className="text-sm text-gray-500">{user.email || ""}</div>
        </div>
      </div>

      <Button
        onClick={() =>
          navigate(`/send?id=${user._id}&name=${encodeURIComponent(user.firstName || "")}`)
        }
        label="Send Money"
      />
    </div>
  );
}
