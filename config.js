const CONFIG = {
  profile: {
    name: "Max",
    bio: "certified linux user",
    avatar: "profiles/profile.jpg",
    location: "Turkey",
  },

  sections: [
    {
      title: "About",
      type: "text",
      body: "Design engineer building fast, expressive interfaces where design and code meet.",
    },
    {
      title: "Projects",
      type: "list",
      items: [
        {
          title: "My Shells",
          url: "https://github.com/maxisover/shells",
          linkLabel: "github.com/maxisover/shells →",
        },
        {
          title: "My Wallpapers",
          url: "https://github.com/maxisover/juliaisover",
          linkLabel: "github.com/maxisover/juliaisover →",
        },
      ],
    },
    {
      title: "Writing",
      type: "list",
      items: [
        {
          title: "My wiki",
          url: "https://github.com/maxisover/wikiisover",
          linkLabel: "github.com/maxisover/wikiisover →",
        },
      ],
    },
  ],

  socialMedia: {},

  background: {
    image: "assets/background.jpeg",
    overlay: 0.75,
    parallax: false,
    strength: 1,
  },

  footerText: "",
};

if (typeof module !== "undefined" && module.exports) module.exports = CONFIG;
else if (typeof window !== "undefined") window.CONFIG = CONFIG;