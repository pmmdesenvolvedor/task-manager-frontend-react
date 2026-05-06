export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  email: string;
  password: string;
};

export type AuthToken = {
  token: string;
};

export type AuthUser = {
  id: string;
  email: string;
};
