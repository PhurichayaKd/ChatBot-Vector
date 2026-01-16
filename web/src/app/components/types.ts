export type Role = "user" | "assistant";

export type Message = {
  id: number;
  role: Role;
  content: string;
};

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
};

export type Theme = "light" | "dark";
