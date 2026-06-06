export interface ProfileData {
  fullName: string;
  phone: string;
  address: string;
  avatar: string;
  email: string;
  roles: [];
}

export interface ProfileState {
  data: ProfileData | null;
  loading: {
    fetch: boolean;
    update: boolean;
    avatar: boolean;
  };
  error: string | null;
}
