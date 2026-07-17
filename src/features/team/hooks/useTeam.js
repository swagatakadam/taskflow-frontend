import { useCallback, useEffect, useState } from "react";

import {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
} from "../services/teamService";

export const useTeam = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMembers = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getMembers();

      setMembers(data);
      setFilteredMembers(data);
    } catch (error) {
      console.error("Failed to fetch team:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addMember = async (member) => {
    const newMember = await createMember(member);

    const updatedMembers = [...members, newMember];

    setMembers(updatedMembers);
    setFilteredMembers(updatedMembers);
  };

  const editMember = async (id, member) => {
    const updatedMember = await updateMember(id, member);

    const updatedMembers = members.map((item) =>
      item._id === id ? updatedMember : item,
    );

    setMembers(updatedMembers);
    setFilteredMembers(updatedMembers);
  };

  const removeMember = async (id) => {
    await deleteMember(id);

    const updatedMembers = members.filter((member) => member._id !== id);

    setMembers(updatedMembers);
    setFilteredMembers(updatedMembers);
  };

  const searchMembers = (keyword = "") => {
    if (!keyword.trim()) {
      setFilteredMembers(members);
      return;
    }

    const filtered = members.filter((member) =>
      member.name.toLowerCase().includes(keyword.toLowerCase()),
    );

    setFilteredMembers(filtered);
  };

  const filterByRole = (role) => {
    if (!role || role === "All") {
      setFilteredMembers(members);
      return;
    }

    const filtered = members.filter((member) => member.role === role);

    setFilteredMembers(filtered);
  };

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  return {
    loading,
    members,
    filteredMembers,
    fetchMembers,
    addMember,
    editMember,
    removeMember,
    searchMembers,
    filterByRole,
    setMembers,
    setFilteredMembers,
  };
};
