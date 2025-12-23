import User from "./Usermongo.js";

interface UserInput {
  username: string;
  email: string;
  password: string;
}

async function UserExist(user: UserInput): Promise<any> {
  const existingUser = await User.findOne({
    email: user.email,
  });
  return existingUser;
}

async function CreateUser(user: UserInput): Promise<void> {
  await User.create({
    username: user.username,
    email: user.email,
    password: user.password,
  });
}

export { UserExist, CreateUser };
