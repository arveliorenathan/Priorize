import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  // data yang direturn dari authorize() di credentials provider (lib/auth.ts)
  interface User extends DefaultUser {
    id: string;
    username: string;
  }
  // data yang akan muncul saat akses session, baik di server maupun client
  interface Session extends DefaultSession {
    user: {
      id: string;
      username: string;
    };
  }
}
