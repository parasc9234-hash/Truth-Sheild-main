declare module "ibmcloud-appid-js" {
  export interface AppIdTokenPayload {
    exp?: number;
    email?: string;
    name?: string;
    [key: string]: unknown;
  }

  export interface AppIdTokens {
    accessToken: string;
    accessTokenPayload?: AppIdTokenPayload;
    idToken: string;
    idTokenPayload?: AppIdTokenPayload;
  }

  export default class AppID {
    init(config: {
      clientId: string;
      discoveryEndpoint: string;
      popup?: { height?: number; width?: number };
    }): Promise<void>;
    signin(): Promise<AppIdTokens>;
    silentSignin(): Promise<AppIdTokens | undefined>;
    getUserInfo(accessToken: string): Promise<Record<string, unknown>>;
  }
}
