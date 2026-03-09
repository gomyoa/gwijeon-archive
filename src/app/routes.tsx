import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { PersonalInfo } from "./pages/PersonalInfo";
import { Organization } from "./pages/Organization";
import { Law } from "./pages/Law";
import { Search } from "./pages/Search";

import { GMHome } from "./pages/gm/GMHome";
import { GMCharacters } from "./pages/gm/GMCharacters";
import { GMCharacterNew } from "./pages/gm/GMCharacterNew";
import { GMCharacterEdit } from "./pages/gm/GMCharacterEdit";

import { Characters } from "./pages/Characters";
import { CharacterDetail } from "./pages/CharacterDetail";

import { GMLaws } from "./pages/gm/GMLaws";
import { GMLawNew } from "./pages/gm/GMLawNew";
import { Laws } from "./pages/Laws";
import { LawDetail } from "./pages/LawDetail";
import { GMLawEdit } from "./pages/gm/GMLawEdit";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/personal-info",
    Component: PersonalInfo,
  },
  {
    path: "/organization",
    Component: Organization,
  },
  {
    path: "/law",
    Component: Law,
  },
  {
    path: "/search",
    Component: Search,
  },
  {
    path: "/characters",
    Component: Characters,
  },
  {
    path: "/characters/:id",
    Component: CharacterDetail,
  },

  // GM
  {
    path: "/gm",
    Component: GMHome,
  },
  {
    path: "/gm/characters",
    Component: GMCharacters,
  },
  {
    path: "/gm/characters/new",
    Component: GMCharacterNew,
  },
  {
    path: "/gm/characters/edit/:id",
    Component: GMCharacterEdit,
  },

  // GM 법률
  {
    path: "/gm/laws",
    Component: GMLaws,
  },
  {
    path: "/gm/laws/new",
    Component: GMLawNew,
  },

  // PL 법률
  {
    path: "/laws",
    Component: Laws,
  },
  {
    path: "/laws/:id",
    Component: LawDetail,
  },
  {
  path: "/gm/laws/edit/:id",
  Component: GMLawEdit,
},
]);