export const WareHouseConfiguration = {
  restrictedLocations: ['/profile'],
  discordScopes: ['identify', 'email', 'guilds', 'guilds.members.read'],
  supportedScreens: {
    mobile: 430,
  },
  routes: {
    home: '/',
    profile: '/profile',
  },

  apis: {
    // account: {
    //   me: "user/my-profile",
    //   login: "auth/login",
    // },
    auth: {
      login: '/login',
      refreshToken: '/refresh-token',
    },
  },
};
