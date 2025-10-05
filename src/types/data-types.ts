export interface MainApiResponse {
  title: string;
  subtitle: string;
  videoUrl: string;
  buttons: {
    ios: ButtonInfo;
    android: ButtonInfo;
    apk: ButtonInfo;
  };
  sidebar: {
    download_app: ButtonInfo;
    watch_video: ButtonInfo;
    qr_code: ButtonInfo;
  };
  socials: {
    vk: ButtonInfo;
    telegram: ButtonInfo;
    dzen: ButtonInfo;
    vkVideo: ButtonInfo;
  };
}

export interface SliderApiResponse {
  enabled: boolean;
  title: string;
  description: string;
  count: number;
  data: Review[];
}

export interface NavigationApiResponse {
  logo: {
    text: string;
    link: string;
  };
  menu: MenuItem[];
}

export interface Review {
  id: number;
  photo: string;
  name: string;
  text: string;
  date: string;
}

export interface MenuItem {
  id: number;
  label: string;
  link: string;
}

export interface ButtonInfo {
  enabled: boolean;
  label?: string;
  url?: string;
}
