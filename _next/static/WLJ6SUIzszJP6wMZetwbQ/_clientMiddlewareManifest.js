self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/National_Triage_Command_AI(?:\\/(_next\\/data\\/[^/]{1,}))?\\/command-center(?:\\/((?:[^\\/#\\?]+?)(?:\\/(?:[^\\/#\\?]+?))*))?(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/command-center/:path*"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()