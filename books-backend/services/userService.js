import { user, role } from "../models/index.js";
import bcrypt from "bcryptjs";

export const getUserById = async (id) => {
  const userData = await user.findByPk(id, {
    attributes: { exclude: ["password"] },
    include: { model: role, attributes: ["name"] },
  });
  return userData;
};

export const updateUser = async (id, data) => {
  const userData = await user.findByPk(id);
  if (!userData) throw new Error("User not found");

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  await userData.update(data);

  // Exclude password before returning
  const { password, ...rest } = userData.toJSON();
  return rest;
};

export const getAllUsers = async () => {
  return await user.findAll({
    attributes: { exclude: ["password"] },
    include: { model: role, attributes: ["name"] },
  });
};

export const updateUserRole = async (id, roleId) => {
  const userData = await user.findByPk(id);
  if (!userData) throw new Error("User not found");

  // Optionally, check if roleId exists
  const roleData = await role.findByPk(roleId);
  if (!roleData) throw new Error("Role not found");

  await userData.update({ roleId });

  const { password, ...rest } = userData.toJSON();
  return rest;
};

export const deleteUserById = async (id) => {
  const userData = await user.findByPk(id);
  if (!userData) throw new Error("User not found");
  await userData.destroy();
};
