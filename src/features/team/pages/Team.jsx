import { useState } from "react";
import toast from "react-hot-toast";

import MemberCard from "../components/MemberCard";
import MemberForm from "../components/MemberForm";
import { useTeam } from "../hooks/useTeam";

const Team = () => {
  const {
    loading,
    filteredMembers,
    addMember,
    editMember,
    removeMember,
    searchMembers,
    filterByRole,
  } = useTeam();

  const [editingMember, setEditingMember] = useState(null);

  const handleSubmit = async (memberData) => {
    try {
      if (editingMember) {
        await editMember(editingMember._id, memberData);

        toast.success("Member Updated Successfully");

        setEditingMember(null);
      } else {
        await addMember(memberData);

        toast.success("Member Added Successfully");
      }
    } catch (error) {
      console.error(error);

      toast.error("Operation Failed");
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
  };

  const handleDelete = async (id) => {
    try {
      await removeMember(id);

      toast.success("Member Deleted Successfully");

      if (editingMember?._id === id) {
        setEditingMember(null);
      }
    } catch (error) {
      console.error(error);

      toast.error("Delete Failed");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>Team Management</h1>

      <MemberForm onSubmit={handleSubmit} editingMember={editingMember} />

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Search Member..."
          onChange={(event) => searchMembers(event.target.value)}
          style={{
            flex: 1,
            padding: "10px",
          }}
        />

        <select
          onChange={(event) => filterByRole(event.target.value)}
          style={{
            padding: "10px",
          }}
        >
          <option value="All">All Roles</option>

          <option value="Admin">Admin</option>

          <option value="Manager">Manager</option>

          <option value="Member">Member</option>
        </select>
      </div>

      {loading ? (
        <h3>Loading Team...</h3>
      ) : filteredMembers.length === 0 ? (
        <h3>No Members Found</h3>
      ) : (
        filteredMembers.map((member) => (
          <MemberCard
            key={member._id}
            member={member}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
};

export default Team;
